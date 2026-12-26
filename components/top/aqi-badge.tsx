'use client'

import { useState } from 'react'
import useSWR from 'swr'
import { Wind } from 'lucide-react'
import { cn } from '@/lib/utils'

function getPosition(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) =>
    navigator.geolocation.getCurrentPosition(resolve, reject, { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 }),
  )
}

async function fetchAqi(): Promise<number> {
  const pos = await getPosition()
  const lat = pos.coords.latitude.toFixed(2)
  const lng = pos.coords.longitude.toFixed(2)
  const res = await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lng}&current=us_aqi`)
  if (!res.ok) throw new Error('AQI unavailable')
  const json = await res.json()
  return Math.round(json.current?.us_aqi ?? 0)
}

function aqiTone(v: number) {
  if (v <= 50) return { label: 'Good', cls: 'text-primary border-primary/40' }
  if (v <= 100) return { label: 'Moderate', cls: 'text-gold border-gold/40' }
  return { label: 'Unhealthy', cls: 'text-sos border-sos/50' }
}

export function AqiBadge() {
  const [enabled, setEnabled] = useState(false)
  const { data, error, isLoading } = useSWR(enabled ? 'aqi' : null, fetchAqi, {
    refreshInterval: 15 * 60_000,
    revalidateOnFocus: false,
  })

  if (!enabled || error) {
    return (
      <button
        type="button"
        onClick={() => setEnabled(true)}
        className="flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs font-medium text-muted-foreground"
      >
        <Wind className="size-3.5" aria-hidden />
        {error ? 'AQI retry' : 'AQI'}
      </button>
    )
  }

  if (isLoading || data == null) {
    return (
      <span className="flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-3 text-xs text-muted-foreground">
        <Wind className="size-3.5 animate-pulse" aria-hidden />
        AQI…
      </span>
    )
  }

  const tone = aqiTone(data)
  return (
    <span className={cn('flex h-8 shrink-0 items-center gap-1.5 rounded-full border bg-card px-3 text-xs font-semibold', tone.cls)}>
      <Wind className="size-3.5" aria-hidden />
      <span className="font-mono">AQI {data}</span>
      <span className="sr-only">{tone.label}</span>
    </span>
  )
}
