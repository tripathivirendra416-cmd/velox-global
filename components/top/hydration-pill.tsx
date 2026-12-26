'use client'

import { Droplet, Minus, Plus } from 'lucide-react'
import { hydrationStore } from '@/lib/local-store'
import { todayKey } from '@/lib/format'

const GOAL = 8

export function HydrationPill() {
  const raw = hydrationStore.useValue()
  const today = todayKey()
  const glasses = raw.date === today ? raw.glasses : 0
  const pct = Math.min(100, Math.round((glasses / GOAL) * 100))

  const change = (delta: number) =>
    hydrationStore.set((prev) => {
      const base = prev.date === today ? prev.glasses : 0
      return { date: today, glasses: Math.max(0, Math.min(20, base + delta)) }
    })

  return (
    <div className="flex h-8 shrink-0 items-center overflow-hidden rounded-full border border-border bg-card text-xs font-semibold">
      <button type="button" onClick={() => change(-1)} className="flex h-full items-center px-2 text-muted-foreground" aria-label="Remove a glass of water">
        <Minus className="size-3" aria-hidden />
      </button>
      <span className="relative flex h-full items-center gap-1 px-1 font-mono text-royal dark:text-primary">
        <Droplet className="size-3.5" aria-hidden />
        {pct}%<span className="sr-only">{` hydration, ${glasses} of ${GOAL} glasses`}</span>
      </span>
      <button type="button" onClick={() => change(1)} className="flex h-full items-center px-2 text-muted-foreground" aria-label="Add a glass of water">
        <Plus className="size-3" aria-hidden />
      </button>
    </div>
  )
}
