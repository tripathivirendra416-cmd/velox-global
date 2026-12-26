'use client'

import { useState } from 'react'
import { useApp } from '@/components/velox-provider'
import { FILTERS, getMode, type Category } from '@/lib/modes'
import { cn } from '@/lib/utils'
import { HistoryCard } from './history-card'
import { TrainingHub } from './training-hub'

export function AnalyticsTab() {
  const { t, sessions } = useApp()
  const [filter, setFilter] = useState<'all' | Category>('all')

  const verified = sessions.filter((s) => !s.simulated)
  const totals = {
    sessions: verified.length,
    km: verified.reduce((a, s) => a + s.distanceKm, 0),
    hours: verified.reduce((a, s) => a + s.durationMs, 0) / 3_600_000,
    peak: verified.reduce((a, s) => Math.max(a, s.topSpeed), 0),
  }
  const list = filter === 'all' ? sessions : sessions.filter((s) => getMode(s.modeId).category === filter)

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 pt-4 pb-28">
      <section aria-labelledby="totals-title" className="flex flex-col gap-3">
        <h2 id="totals-title" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Lifetime verified totals
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: t('sessions'), value: String(totals.sessions), unit: '' },
            { label: t('totalDistance'), value: totals.km.toFixed(2), unit: 'km' },
            { label: t('hours'), value: totals.hours.toFixed(1), unit: 'h' },
            { label: t('peak'), value: totals.peak.toFixed(1), unit: 'km/h' },
          ].map((m) => (
            <div key={m.label} className="flex flex-col gap-1 rounded-3xl border border-border bg-card p-4 glow-edge">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{m.label}</span>
              <span className="font-mono text-2xl font-bold tabular-nums text-card-foreground">
                {m.value}
                {m.unit && <span className="ms-1 text-xs font-medium text-muted-foreground">{m.unit}</span>}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="history-title" className="flex flex-col gap-3">
        <h2 id="history-title" className="text-lg font-bold text-foreground">
          {t('history')}
        </h2>
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4" role="tablist" aria-label="Filter history">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={cn(
                'h-9 shrink-0 rounded-full border px-4 text-sm font-medium',
                filter === f.id ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card text-card-foreground',
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        {list.length === 0 ? (
          <p className="rounded-3xl border border-dashed border-border p-8 text-center text-sm leading-relaxed text-muted-foreground">{t('empty')}</p>
        ) : (
          <div className="flex flex-col gap-3">
            {list.map((s) => (
              <HistoryCard key={s.id} session={s} />
            ))}
          </div>
        )}
      </section>

      <TrainingHub sessions={sessions} />
    </div>
  )
}
