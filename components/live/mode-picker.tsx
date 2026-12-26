'use client'

import { MODES } from '@/lib/modes'
import { cn } from '@/lib/utils'

export function ModePicker({ value, onChange, disabled }: { value: string; onChange: (id: string) => void; disabled: boolean }) {
  return (
    <div role="radiogroup" aria-label="Activity mode" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
      {MODES.map((m) => {
        const active = m.id === value
        const Icon = m.icon
        return (
          <button
            key={m.id}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={disabled && !active}
            onClick={() => onChange(m.id)}
            className={cn(
              'flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors disabled:opacity-40',
              active ? 'border-primary bg-primary text-primary-foreground shadow-[0_0_18px_-4px_var(--glow)]' : 'border-border bg-card text-card-foreground',
            )}
          >
            <Icon className="size-4" aria-hidden />
            {m.label}
          </button>
        )
      })}
    </div>
  )
}
