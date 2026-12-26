'use client'

import { useState } from 'react'
import { Siren } from 'lucide-react'
import { useApp } from '@/components/velox-provider'

export function SosButton() {
  const { notify, settings } = useApp()
  const [busy, setBusy] = useState(false)

  const send = () => {
    if (!('geolocation' in navigator)) {
      notify('GPS unavailable on this device')
      return
    }
    setBusy(true)
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude, accuracy } = pos.coords
        const url = `https://maps.google.com/?q=${latitude.toFixed(6)},${longitude.toFixed(6)}`
        const name = settings.athlete ? ` (${settings.athlete})` : ''
        const text = `SOS! I need help${name}. My live location (±${Math.round(accuracy)} m): ${url}`
        try {
          await navigator.clipboard?.writeText(text)
        } catch {}
        try {
          if (navigator.share) {
            await navigator.share({ title: 'VELOX SOS', text })
          } else {
            window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
          }
          notify('SOS location shared & copied')
        } catch {
          notify('SOS location copied to clipboard')
        }
        setBusy(false)
      },
      () => {
        setBusy(false)
        notify('Allow location access to send SOS')
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 },
    )
  }

  return (
    <button
      type="button"
      onClick={send}
      disabled={busy}
      className="flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-sos px-3 text-xs font-bold tracking-wider text-primary-foreground shadow-[0_0_20px_-4px_var(--sos)] disabled:opacity-70 dark:text-foreground"
    >
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-background/80" />
        <span className="relative inline-flex size-2 rounded-full bg-background" />
      </span>
      <Siren className="size-4" aria-hidden />
      {busy ? 'Locating…' : 'SOS LIVE'}
    </button>
  )
}
