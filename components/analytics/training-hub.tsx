'use client'

import { useState } from 'react'
import { Info, ShieldCheck, Sparkles, TriangleAlert } from 'lucide-react'
import { best1600, coachInsights } from '@/lib/coach'
import { fmtSplit } from '@/lib/format'
import { PLANS } from '@/lib/plans'
import type { Session } from '@/lib/types'
import { cn } from '@/lib/utils'
import { BreathingTimer } from './breathing-timer'

const TONE = {
  good: { icon: ShieldCheck, cls: 'text-primary' },
  warn: { icon: TriangleAlert, cls: 'text-gold' },
  info: { icon: Info, cls: 'text-violet' },
}

export function TrainingHub({ sessions }: { sessions: Session[] }) {
  const [planId, setPlanId] = useState('army')
  const plan = PLANS.find((p) => p.id === planId) ?? PLANS[0]
  const insights = coachInsights(sessions)
  const best = best1600(sessions.filter((s) => !s.simulated))
  const target = 330_000
  const progress = best ? Math.max(4, Math.min(100, (target / best) * 100)) : 0

  return (
    <section aria-labelledby="hub-title" className="flex flex-col gap-4">
      <h2 id="hub-title" className="flex items-center gap-2 text-lg font-bold text-foreground">
        <Sparkles className="size-5 text-violet" aria-hidden />
        Training & AI Coach
      </h2>

      <div className="flex flex-col gap-2 rounded-3xl border border-border bg-card p-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Coach insights · from your saved sessions</h3>
        <ul className="flex flex-col gap-3">
          {insights.map((ins, i) => {
            const { icon: Icon, cls } = TONE[ins.tone]
            return (
              <li key={i} className="flex gap-3">
                <Icon className={cn('mt-0.5 size-5 shrink-0', cls)} aria-hidden />
                <div>
                  <p className="font-semibold text-card-foreground">{ins.title}</p>
                  <p className="text-sm leading-relaxed text-muted-foreground">{ins.body}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-4">
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4" role="tablist" aria-label="Training plans">
          {PLANS.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={p.id === planId}
              onClick={() => setPlanId(p.id)}
              className={cn(
                'h-8 shrink-0 rounded-full border px-3 text-xs font-semibold',
                p.id === planId ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-muted-foreground',
              )}
            >
              {p.id === 'army' ? '1600m Army' : p.id.toUpperCase()}
            </button>
          ))}
        </div>
        <div>
          <h3 className="font-bold text-card-foreground">{plan.name}</h3>
          <p className="text-sm text-gold">{plan.goal}</p>
        </div>
        {plan.id === 'army' && (
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Your best 1600m (Army mode)</span>
              <span className="font-mono font-semibold text-card-foreground">{best ? fmtSplit(best) : '—'} / 5:30</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100} aria-label="Progress toward 5:30 target">
              <div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}
        <ol className="flex flex-col gap-2">
          {plan.weeks.map((w) => (
            <li key={w.label} className="flex gap-3 rounded-2xl bg-muted/60 p-3">
              <span className="w-20 shrink-0 text-xs font-bold text-primary">{w.label}</span>
              <span className="text-sm leading-relaxed text-card-foreground">{w.work}</span>
            </li>
          ))}
        </ol>
      </div>

      <BreathingTimer />
    </section>
  )
}
