'use client'

import { Clapperboard, Radio, TrendingUp } from 'lucide-react'
import { useApp, useLive, type Tab } from '@/components/velox-provider'
import { cn } from '@/lib/utils'

export function BottomNav() {
  const { tab, setTab, t } = useApp()
  const { tracker } = useLive()
  const items: { id: Tab; label: string; icon: typeof Radio }[] = [
    { id: 'live', label: t('live'), icon: Radio },
    { id: 'analytics', label: t('analytics'), icon: TrendingUp },
    { id: 'studio', label: t('studio'), icon: Clapperboard },
  ]

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/92 pb-[env(safe-area-inset-bottom)] backdrop-blur-md"
    >
      <ul className="mx-auto flex max-w-2xl items-stretch justify-around px-2">
        {items.map(({ id, label, icon: Icon }) => {
          const active = tab === id
          return (
            <li key={id} className="flex-1">
              <button
                type="button"
                onClick={() => setTab(id)}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'relative flex h-16 w-full flex-col items-center justify-center gap-1 text-[11px] font-semibold tracking-wide transition-colors',
                  active ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                {active && <span className="absolute inset-x-8 top-0 h-0.5 rounded-full bg-primary shadow-[0_0_12px_var(--glow)]" />}
                <span className="relative">
                  <Icon className="size-5" aria-hidden />
                  {id === 'live' && tracker.status === 'running' && (
                    <span className="absolute -end-1 -top-1 size-2 rounded-full bg-sos" aria-label="Recording" />
                  )}
                </span>
                {label}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
