'use client'

import dynamic from 'next/dynamic'
import { FlaskConical, MapPin, Pause, Play, Square } from 'lucide-react'
import { useApp, useLive } from '@/components/velox-provider'
import { fmtDuration, fmtPace, fmtSplit } from '@/lib/format'
import { zoneFor } from '@/lib/modes'
import { ModePicker } from './mode-picker'
import { Speedometer } from './speedometer'

const RouteMap = dynamic(() => import('./route-map').then((m) => m.RouteMap), {
  ssr: false,
  loading: () => <div className="size-full animate-pulse bg-muted" />,
})

function Metric({ label, value, unit }: { label: string; value: string; unit?: string }) {
  return (
    <div className="flex flex-col gap-1 rounded-2xl border border-border bg-card p-3 glow-edge">
      <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</span>
      <span className="font-mono text-xl font-bold tabular-nums text-card-foreground">
        {value}
        {unit && <span className="ms-1 text-xs font-medium text-muted-foreground">{unit}</span>}
      </span>
    </div>
  )
}

export function LiveTab() {
  const { t, settings, updateSettings, speak, saveSession, notify } = useApp()
  const { tracker, mode } = useLive()
  const idle = tracker.status === 'idle'
  const zone = zoneFor(mode, tracker.speedKmh)

  const begin = (sim: boolean) => {
    tracker.start(sim)
    speak(t('started'))
  }

  const finish = () => {
    const session = tracker.stop()
    if (session) {
      saveSession(session)
      speak(t('saved'))
      notify(session.simulated ? 'Simulated session saved (excluded from verified totals)' : t('saved'))
    } else {
      notify('Session too short to save')
    }
  }

  const splitLabel = mode.splitM >= 1000 ? `${mode.splitM / 1000} km` : `${mode.splitM} m`

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4 px-4 pt-4 pb-28">
      <ModePicker value={settings.modeId} onChange={(id) => updateSettings({ modeId: id })} disabled={!idle} />

      {mode.gps ? (
        <div className="relative h-56 overflow-hidden rounded-3xl border border-border glow-edge">
          <RouteMap route={tracker.route} routeLength={tracker.routeLength} theme={settings.theme} className="size-full" />
          <div className="pointer-events-none absolute start-3 top-3 z-[500] flex items-center gap-1.5 rounded-full bg-background/85 px-3 py-1 text-[11px] font-semibold backdrop-blur">
            <MapPin className="size-3 text-primary" aria-hidden />
            {idle
              ? 'GPS standby'
              : tracker.simulated
                ? 'SIMULATION'
                : tracker.error && tracker.accuracy == null
                  ? tracker.error
                  : tracker.accuracy != null
                    ? `GPS ±${Math.round(tracker.accuracy)} m`
                    : 'Acquiring GPS…'}
          </div>
          {tracker.status === 'running' && (
            <div className="pointer-events-none absolute end-3 top-3 z-[500] flex items-center gap-1.5 rounded-full bg-sos px-3 py-1 text-[11px] font-bold tracking-wider text-primary-foreground dark:text-foreground">
              <span className="size-1.5 animate-pulse rounded-full bg-background" />
              REC
            </div>
          )}
        </div>
      ) : (
        <div className="flex h-24 items-center justify-center rounded-3xl border border-border bg-card px-6 text-center text-sm text-muted-foreground">
          {mode.label} tracks duration and calories — no GPS needed.
        </div>
      )}

      {mode.gps && <Speedometer speed={tracker.speedKmh} max={mode.maxKmh} zone={zone} />}

      <section aria-label="Live metrics" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Metric label={t('distance')} value={tracker.distanceKm.toFixed(2)} unit="km" />
        <Metric label={t('duration')} value={fmtDuration(tracker.elapsedMs)} />
        <Metric label={t('topSpeed')} value={tracker.topSpeedKmh.toFixed(1)} unit="km/h" />
        <Metric label={t('avgPace')} value={fmtPace(tracker.avgPace)} unit="/km" />
        <Metric label={t('elevation')} value={String(Math.round(tracker.elevGainM))} unit="m" />
        {tracker.steps != null ? (
          <Metric label={t('steps')} value={tracker.steps.toLocaleString()} />
        ) : (
          <Metric label={t('calories')} value={String(tracker.calories)} unit="kcal" />
        )}
      </section>

      {tracker.splits.length > 0 && (
        <section aria-label="Splits" className="rounded-3xl border border-border bg-card p-4">
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Auto splits · {splitLabel}</h2>
          <ol className="flex flex-col gap-1.5">
            {tracker.splits.map((ms, i) => (
              <li key={i} className="flex items-center justify-between font-mono text-sm">
                <span className="text-muted-foreground">#{i + 1}</span>
                <span className="font-semibold text-card-foreground">{fmtSplit(ms)}</span>
              </li>
            ))}
          </ol>
        </section>
      )}

      <div className="flex flex-col gap-3">
        {idle ? (
          <div className="grid grid-cols-[1fr_auto] gap-3">
            <button
              type="button"
              onClick={() => begin(false)}
              className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-primary text-base font-bold tracking-wide text-primary-foreground shadow-[0_0_28px_-6px_var(--glow)]"
            >
              <Play className="size-5" aria-hidden />
              {mode.gps ? t('start') : `Start ${mode.label}`}
            </button>
            <button
              type="button"
              onClick={() => begin(true)}
              disabled={!mode.gps}
              className="flex h-14 items-center justify-center gap-2 rounded-2xl border border-violet/60 px-4 text-sm font-semibold text-violet disabled:opacity-40"
            >
              <FlaskConical className="size-4" aria-hidden />
              {t('test')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-[auto_1fr] gap-3">
            <button
              type="button"
              onClick={tracker.status === 'running' ? tracker.pause : tracker.resume}
              className="flex h-14 items-center justify-center gap-2 rounded-2xl border border-border bg-card px-5 text-sm font-semibold text-card-foreground"
            >
              {tracker.status === 'running' ? <Pause className="size-5" aria-hidden /> : <Play className="size-5" aria-hidden />}
              {tracker.status === 'running' ? 'Pause' : 'Resume'}
            </button>
            <button
              type="button"
              onClick={finish}
              className="flex h-14 items-center justify-center gap-2 rounded-2xl bg-sos text-base font-bold tracking-wide text-primary-foreground dark:text-foreground"
            >
              <Square className="size-4 fill-current" aria-hidden />
              {t('stop')}
            </button>
          </div>
        )}
        <p className="text-pretty text-center text-xs leading-relaxed text-muted-foreground">
          Keep VELOX open in the foreground for continuous GPS. Duration stays exact through screen locks; distance resumes from the next GPS fix.
        </p>
      </div>
    </div>
  )
}
