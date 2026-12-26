'use client'

import { useSyncExternalStore } from 'react'
import type { Hydration, Session, Settings } from './types'

type Updater<T> = T | ((prev: T) => T)

function createLocalStore<T>(key: string, initial: T) {
  let cache: T | undefined
  const listeners = new Set<() => void>()

  const read = (): T => {
    if (cache !== undefined) return cache
    try {
      const raw = window.localStorage.getItem(key)
      if (!raw) {
        cache = initial
      } else {
        const parsed = JSON.parse(raw)
        cache = (Array.isArray(initial) ? parsed : { ...initial, ...parsed }) as T
      }
    } catch {
      cache = initial
    }
    return cache
  }

  const set = (next: Updater<T>) => {
    const value = typeof next === 'function' ? (next as (prev: T) => T)(read()) : next
    cache = value
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage may be full or blocked (private mode); keep the in-memory value.
    }
    listeners.forEach((l) => l())
  }

  const subscribe = (listener: () => void) => {
    listeners.add(listener)
    const onStorage = (e: StorageEvent) => {
      if (e.key === key) {
        cache = undefined
        listener()
      }
    }
    window.addEventListener('storage', onStorage)
    return () => {
      listeners.delete(listener)
      window.removeEventListener('storage', onStorage)
    }
  }

  const useValue = () => useSyncExternalStore(subscribe, read, () => initial)

  return { read, set, useValue }
}

export const DEFAULT_SETTINGS: Settings = {
  lang: 'en',
  theme: 'dark',
  athlete: '',
  voice: true,
  modeId: 'running',
  weightKg: 70,
}

const EMPTY_SESSIONS: Session[] = []

export const sessionsStore = createLocalStore<Session[]>('velox:sessions', EMPTY_SESSIONS)
export const settingsStore = createLocalStore<Settings>('velox:settings', DEFAULT_SETTINGS)
export const hydrationStore = createLocalStore<Hydration>('velox:hydration', { date: '', glasses: 0 })
