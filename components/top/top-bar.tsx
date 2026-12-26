'use client'

import { Crown, Languages, Moon, Sun, Volume2, VolumeX } from 'lucide-react'
import { VeloxLogo } from '@/components/velox-logo'
import { useApp } from '@/components/velox-provider'
import { LANGUAGES } from '@/lib/i18n'
import { AqiBadge } from './aqi-badge'
import { HydrationPill } from './hydration-pill'
import { SosButton } from './sos-button'

export function TopBar() {
  const { settings, updateSettings, setProOpen } = useApp()
  const dark = settings.theme === 'dark'

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex max-w-2xl flex-col gap-2 px-4 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <VeloxLogo className="size-9" />
            <div className="flex flex-col leading-none">
              <span className="text-lg font-bold tracking-[0.3em] text-foreground">VELOX</span>
              <span className="text-[10px] font-medium tracking-[0.2em] text-muted-foreground">BEYOND EVERY LIMIT</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setProOpen(true)}
              className="flex size-9 items-center justify-center rounded-full border border-gold/40 text-gold"
              aria-label="VELOX PRO"
            >
              <Crown className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => updateSettings({ theme: dark ? 'light' : 'dark' })}
              className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground"
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {dark ? <Sun className="size-4" aria-hidden /> : <Moon className="size-4" aria-hidden />}
            </button>
            <SosButton />
          </div>
        </div>
        <div className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4">
          <AqiBadge />
          <HydrationPill />
          <button
            type="button"
            onClick={() => updateSettings({ voice: !settings.voice })}
            className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border bg-card text-muted-foreground"
            aria-label={settings.voice ? 'Mute voice coach' : 'Enable voice coach'}
            aria-pressed={settings.voice}
          >
            {settings.voice ? <Volume2 className="size-3.5" aria-hidden /> : <VolumeX className="size-3.5" aria-hidden />}
          </button>
          <label className="relative flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-border bg-card ps-3 pe-2 text-xs font-medium">
            <Languages className="size-3.5 text-primary" aria-hidden />
            <span className="sr-only">Language</span>
            <select
              value={settings.lang}
              onChange={(e) => updateSettings({ lang: e.target.value })}
              className="h-full max-w-36 appearance-none bg-transparent pe-1 text-foreground outline-none"
            >
              {(['India', 'Global'] as const).map((group) => (
                <optgroup key={group} label={group}>
                  {LANGUAGES.filter((l) => l.group === group).map((l) => (
                    <option key={l.code} value={l.code} className="bg-card text-card-foreground">
                      {l.native}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
        </div>
      </div>
    </header>
  )
}
