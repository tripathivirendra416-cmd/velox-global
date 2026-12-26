'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { sessionsStore, settingsStore } from '@/lib/local-store'
import { getLanguage, translate, type Language, type TKey } from '@/lib/i18n'
import { getMode, type Mode } from '@/lib/modes'
import { fmtSplit } from '@/lib/format'
import { useTracker, type Tracker } from '@/lib/use-tracker'
import type { Session, Settings } from '@/lib/types'

export type Tab = 'live' | 'analytics' | 'studio'

interface AppContextValue {
  settings: Settings
  updateSettings: (patch: Partial<Settings>) => void
  language: Language
  t: (key: TKey, vars?: Record<string, string>) => string
  speak: (text: string) => void
  sessions: Session[]
  saveSession: (s: Session) => void
  deleteSession: (id: string) => void
  tab: Tab
  setTab: (t: Tab) => void
  posterId: string | null
  openPoster: (id: string) => void
  proOpen: boolean
  setProOpen: (open: boolean) => void
  notify: (msg: string) => void
}

const AppContext = createContext<AppContextValue | null>(null)
const TrackerContext = createContext<{ tracker: Tracker; mode: Mode } | null>(null)

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside VeloxProvider')
  return ctx
}

export function useLive() {
  const ctx = useContext(TrackerContext)
  if (!ctx) throw new Error('useLive must be used inside VeloxProvider')
  return ctx
}

export function VeloxProvider({ children }: { children: ReactNode }) {
  const settings = settingsStore.useValue()
  const sessions = sessionsStore.useValue()
  const [tab, setTabState] = useState<Tab>('live')
  const [posterId, setPosterId] = useState<string | null>(null)
  const [proOpen, setProOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const toastTimer = useRef<number | null>(null)
  const language = getLanguage(settings.lang)

  useEffect(() => {
    const el = document.documentElement
    el.classList.toggle('dark', settings.theme === 'dark')
    el.classList.toggle('light', settings.theme === 'light')
    el.lang = language.code
    el.dir = language.rtl ? 'rtl' : 'ltr'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', settings.theme === 'dark' ? '#05080F' : '#EEF2F8')
  }, [settings.theme, language])

  useEffect(() => {
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {})
    }
  }, [])

  const updateSettings = useCallback((patch: Partial<Settings>) => settingsStore.set((prev) => ({ ...prev, ...patch })), [])

  const t = useCallback((key: TKey, vars?: Record<string, string>) => translate(language.code, key, vars), [language.code])

  const speak = useCallback(
    (text: string) => {
      if (!settings.voice || !('speechSynthesis' in window)) return
      const u = new SpeechSynthesisUtterance(text)
      u.lang = language.voice
      const prefix = language.voice.slice(0, 2).toLowerCase()
      const voice = window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith(prefix))
      if (voice) u.voice = voice
      window.speechSynthesis.cancel()
      window.speechSynthesis.speak(u)
    },
    [settings.voice, language.voice],
  )

  const notify = useCallback((msg: string) => {
    setToast(msg)
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 3200)
  }, [])

  const saveSession = useCallback((s: Session) => sessionsStore.set((prev) => [s, ...prev]), [])
  const deleteSession = useCallback((id: string) => sessionsStore.set((prev) => prev.filter((s) => s.id !== id)), [])

  const setTab = useCallback((next: Tab) => {
    setTabState(next)
    window.scrollTo({ top: 0 })
  }, [])

  const openPoster = useCallback(
    (id: string) => {
      setPosterId(id)
      setTab('studio')
    },
    [setTab],
  )

  const value = useMemo<AppContextValue>(
    () => ({ settings, updateSettings, language, t, speak, sessions, saveSession, deleteSession, tab, setTab, posterId, openPoster, proOpen, setProOpen, notify }),
    [settings, updateSettings, language, t, speak, sessions, saveSession, deleteSession, tab, setTab, posterId, openPoster, proOpen, notify],
  )

  return (
    <AppContext.Provider value={value}>
      <TrackerProvider>{children}</TrackerProvider>
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4">
        {toast && (
          <p className="pointer-events-auto rounded-full border border-primary/40 bg-card px-4 py-2 text-sm font-medium text-card-foreground shadow-lg glow-edge animate-in fade-in slide-in-from-bottom-2">
            {toast}
          </p>
        )}
      </div>
    </AppContext.Provider>
  )
}

function TrackerProvider({ children }: { children: ReactNode }) {
  const { settings, t, speak } = useApp()
  const mode = getMode(settings.modeId)
  const tracker = useTracker(mode, settings.weightKg, (n, ms) => speak(t('split', { n: String(n), p: fmtSplit(ms) })))
  return <TrackerContext.Provider value={{ tracker, mode }}>{children}</TrackerContext.Provider>
}
