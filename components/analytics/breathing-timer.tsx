'use client'

import { useEffect, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'

const PHASES = ['Inhale', 'Hold', 'Exhale', 'Hold'] as const
const PHASE_S = 4

export function BreathingTimer() {
  const [running, setRunning] = useState(false)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => setTick((x) => x + 1), 1000)
    return () => window.clearInterval(id)
  }, [running])

  const phaseIndex = Math.floor(tick / PHASE_S) % 4
  const remaining = PHASE_S - (tick % PHASE_S)
  const cycles = Math.floor(tick / (PHASE_S * 4))
  const expanded = running && (phaseIndex === 0 ? true : phaseIndex === 1)

  return (
    <div className="flex items-center gap-5 rounded-3xl border border-border bg-card p-4">
      <div className="flex size-24 shrink-0 items-center justify-center">
        <div
          className={cn(
            'flex items-center justify-center rounded-2xl border-2 border-primary bg-primary/10 transition-all ease-in-out',
            expanded ? 'size-24' : 'size-14',
          )}
          style={{ transitionDuration: `${PHASE_S}s` }}
        >
          <span className="font-mono text-lg font-bold text-primary">{running ? remaining : '4'}</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1">
        <h3 className="font-semibold text-card-foreground">Box Breathing 4·4·4·4</h3>
        <p className="text-sm text-muted-foreground" aria-live="polite">
          {running ? `${PHASES[phaseIndex]} · cycle ${cycles + 1}` : 'Calm your heart rate before or after a session.'}
        </p>
        <button
          type="button"
          onClick={() => {
            if (running) setTick(0)
            setRunning(!running)
          }}
          className="mt-1 flex h-9 w-fit items-center gap-1.5 rounded-full border border-primary/50 px-4 text-sm font-semibold text-primary"
        >
          {running ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
          {running ? 'Stop' : 'Start'}
        </button>
      </div>
    </div>
  )
}
