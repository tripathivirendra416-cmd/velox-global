'use client'

import { Clapperboard, Trash2 } from 'lucide-react'
import { useApp } from '@/components/velox-provider'
import { fmtDate, fmtDuration, fmtPace } from '@/lib/format'
import { getMode } from '@/lib/modes'
import type { Session } from '@/lib/types'

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <dt className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</dt>
      <dd className="font-mono text-sm font-semibold tabular-nums text-card-foreground">{value}</dd>
    </div>
  )
}

export function HistoryCard({ session: s }: { session: Session }) {
  const { t, openPoster, deleteSession } = useApp()
  const mode = getMode(s.modeId)
  const Icon = mode.icon

  return (
    <article className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-4 glow-edge">
      <header className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Icon className="size-5" aria-hidden />
          </span>
          <div className="flex flex-col">
            <h3 className="font-semibold text-card-foreground">
              {mode.label}
              {s.simulated && <span className="ms-2 rounded-full border border-violet/50 px-2 py-0.5 text-[10px] font-bold tracking-wider text-violet">SIMULATED</span>}
            </h3>
            <time dateTime={new Date(s.startedAt).toISOString()} className="text-xs text-muted-foreground">
              {fmtDate(s.startedAt)}
            </time>
          </div>
        </div>
        <span className="font-mono text-xl font-bold text-primary">
          {s.distanceKm.toFixed(2)}
          <span className="ms-0.5 text-xs text-muted-foreground">km</span>
        </span>
      </header>
      <dl className="grid grid-cols-3 gap-x-3 gap-y-2">
        <Stat label={t('duration')} value={fmtDuration(s.durationMs)} />
        <Stat label={t('topSpeed')} value={`${s.topSpeed.toFixed(1)} km/h`} />
        <Stat label="Avg speed" value={`${s.avgSpeed.toFixed(1)} km/h`} />
        <Stat label={t('avgPace')} value={`${fmtPace(s.avgPace)}/km`} />
        <Stat label={t('elevation')} value={`${Math.round(s.elevGain)} m`} />
        <Stat label="Max elev" value={s.maxElev != null ? `${Math.round(s.maxElev)} m` : '—'} />
        <Stat label={t('steps')} value={s.steps != null ? s.steps.toLocaleString() : '—'} />
        <Stat label={t('calories')} value={`${s.calories} kcal`} />
        <Stat label="Splits" value={String(s.splits.length)} />
      </dl>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => openPoster(s.id)}
          className="flex h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-primary text-sm font-bold text-primary-foreground"
        >
          <Clapperboard className="size-4" aria-hidden />
          {t('poster')}
        </button>
        <button
          type="button"
          onClick={() => {
            if (window.confirm('Delete this session permanently?')) deleteSession(s.id)
          }}
          className="flex size-10 items-center justify-center rounded-xl border border-border text-muted-foreground"
          aria-label="Delete session"
        >
          <Trash2 className="size-4" aria-hidden />
        </button>
      </div>
    </article>
  )
}
