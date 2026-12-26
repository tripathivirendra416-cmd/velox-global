'use client'

import { useEffect, useRef } from 'react'
import { Check, Crown, X } from 'lucide-react'
import { useApp } from '@/components/velox-provider'

const PERKS = [
  'Unlimited poster templates & HD exports',
  'Advanced AI coach with weekly load reports',
  'Full 42K marathon & Army prep plans',
  'Cloud backup across devices',
]

export function ProModal() {
  const { proOpen, setProOpen } = useApp()
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (proOpen && !d.open) d.showModal()
    if (!proOpen && d.open) d.close()
  }, [proOpen])

  return (
    <dialog
      ref={ref}
      onClose={() => setProOpen(false)}
      onClick={(e) => e.target === ref.current && setProOpen(false)}
      className="m-auto w-[min(92vw,26rem)] rounded-3xl border border-gold/40 bg-card p-0 text-card-foreground backdrop:bg-background/80 backdrop:backdrop-blur-sm"
      aria-labelledby="pro-title"
    >
      <div className="flex flex-col gap-4 p-6">
        <div className="flex items-start justify-between">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-gold text-gold-foreground">
            <Crown className="size-6" aria-hidden />
          </span>
          <button type="button" onClick={() => setProOpen(false)} className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground" aria-label="Close">
            <X className="size-4" aria-hidden />
          </button>
        </div>
        <div>
          <h2 id="pro-title" className="text-2xl font-bold tracking-wide">
            VELOX <span className="text-gold">PRO</span>
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Train like a professional. Everything in VELOX stays free—PRO adds more.</p>
        </div>
        <ul className="flex flex-col gap-2">
          {PERKS.map((p) => (
            <li key={p} className="flex items-start gap-2 text-sm">
              <Check className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
              {p}
            </li>
          ))}
        </ul>
        <button type="button" disabled className="h-12 rounded-2xl bg-gold text-sm font-bold text-gold-foreground opacity-80">
          Coming soon
        </button>
      </div>
    </dialog>
  )
}
