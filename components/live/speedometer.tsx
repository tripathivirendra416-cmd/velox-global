import { useId } from 'react'
import type { Zone } from '@/lib/modes'
import { cn } from '@/lib/utils'

const R = 88
const C = 2 * Math.PI * R
const SWEEP = 0.75

const ZONE_STYLE: Record<Zone, string> = {
  IDLE: 'border-border text-muted-foreground',
  'FAT BURN': 'border-royal/50 text-royal dark:text-primary',
  ENDURANCE: 'border-violet/50 text-violet',
  'PEAK PR ZONE': 'border-gold bg-gold text-gold-foreground',
}

export function Speedometer({ speed, max, zone }: { speed: number; max: number; zone: Zone }) {
  const id = useId().replace(/:/g, '')
  const frac = Math.max(0, Math.min(1, speed / max))
  const track = C * SWEEP
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-72 items-center justify-center">
      <svg viewBox="0 0 220 220" className="absolute inset-0 size-full -rotate-[225deg]" aria-hidden>
        <defs>
          <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2563EB" />
            <stop offset="0.55" stopColor="#00F0FF" />
            <stop offset="1" stopColor="#9333EA" />
          </linearGradient>
        </defs>
        <circle cx="110" cy="110" r={R} fill="none" stroke="var(--muted)" strokeWidth="12" strokeLinecap="round" strokeDasharray={`${track} ${C}`} />
        <circle
          cx="110"
          cy="110"
          r={R}
          fill="none"
          stroke={`url(#${id}s)`}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={`${track * frac} ${C}`}
          className="transition-[stroke-dasharray] duration-700 ease-out"
          style={{ filter: 'drop-shadow(0 0 6px var(--glow))' }}
        />
      </svg>
      <div className="flex flex-col items-center gap-1">
        <span className="font-mono text-6xl font-bold tabular-nums text-foreground text-glow">{speed.toFixed(1)}</span>
        <span className="text-xs font-semibold tracking-[0.3em] text-muted-foreground">KM/H</span>
        <span className={cn('mt-2 rounded-full border px-3 py-1 text-[11px] font-bold tracking-widest', ZONE_STYLE[zone])}>{zone}</span>
      </div>
      <span className="absolute bottom-6 start-10 font-mono text-[10px] text-muted-foreground">0</span>
      <span className="absolute bottom-6 end-8 font-mono text-[10px] text-muted-foreground">{max}</span>
    </div>
  )
}
