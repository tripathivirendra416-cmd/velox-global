'use client'

import { useCallback, useEffect, useReducer, useRef } from 'react'
import type { Mode } from './modes'
import type { Session } from './types'
import { haversine, offsetLatLng } from './format'

interface Fix {
  lat: number
  lng: number
  alt: number | null
  speedMs: number | null
  accuracy: number
  t: number
}

export type TrackerStatus = 'idle' | 'running' | 'paused'

const MAX_ACCURACY_M = 40
const DEFAULT_ORIGIN: [number, number] = [28.6139, 77.209]

function freshState() {
  return {
    status: 'idle' as TrackerStatus,
    simulated: false,
    startTs: 0,
    sessionStart: 0,
    accMs: 0,
    distanceM: 0,
    speedKmh: 0,
    topKmh: 0,
    elevGain: 0,
    maxElev: null as number | null,
    lastAlt: null as number | null,
    last: null as Fix | null,
    route: [] as [number, number][],
    splits: [] as number[],
    lastSplitElapsed: 0,
    accuracy: null as number | null,
    error: null as string | null,
    sim: { lat: DEFAULT_ORIGIN[0], lng: DEFAULT_ORIGIN[1], alt: 215, speed: 0, bearing: 45 },
  }
}

export function useTracker(mode: Mode, weightKg: number, onSplit: (n: number, splitMs: number) => void) {
  const s = useRef(freshState())
  const [, rerender] = useReducer((x: number) => x + 1, 0)
  const modeRef = useRef(mode)
  const onSplitRef = useRef(onSplit)
  const watchId = useRef<number | null>(null)
  const tickId = useRef<number | null>(null)
  const simId = useRef<number | null>(null)
  const wake = useRef<WakeLockSentinel | null>(null)
  const lastKnown = useRef<[number, number] | null>(null)

  useEffect(() => {
    modeRef.current = mode
    onSplitRef.current = onSplit
  })

  const elapsed = () => {
    const st = s.current
    return st.status === 'running' ? Date.now() - st.startTs + st.accMs : st.accMs
  }

  const acquireWake = async () => {
    try {
      if ('wakeLock' in navigator && !wake.current) {
        wake.current = await navigator.wakeLock.request('screen')
        wake.current.addEventListener('release', () => {
          wake.current = null
        })
      }
    } catch {
      // Wake Lock can be refused (battery saver); timing stays accurate via timestamps.
    }
  }

  const releaseWake = () => {
    wake.current?.release().catch(() => {})
    wake.current = null
  }

  const ingest = useCallback((fix: Fix) => {
    const st = s.current
    if (st.status !== 'running') return
    const m = modeRef.current
    st.accuracy = fix.accuracy
    lastKnown.current = [fix.lat, fix.lng]
    if (fix.accuracy > MAX_ACCURACY_M) {
      rerender()
      return
    }

    const prev = st.last
    if (!prev) {
      st.last = fix
      st.route.push([fix.lat, fix.lng])
      if (fix.alt != null) {
        st.lastAlt = fix.alt
        st.maxElev = fix.alt
      }
      rerender()
      return
    }

    const d = haversine(prev.lat, prev.lng, fix.lat, fix.lng)
    const dt = Math.max(0.5, (fix.t - prev.t) / 1000)
    const derivedKmh = (d / dt) * 3.6
    if (derivedKmh > m.maxKmh * 1.5) return

    const kmh = fix.speedMs != null && fix.speedMs >= 0 ? fix.speedMs * 3.6 : derivedKmh
    st.speedKmh = Math.min(kmh, m.maxKmh * 1.2)

    if (d < 2 && st.speedKmh < 1.5) {
      st.speedKmh = 0
      rerender()
      return
    }

    st.distanceM += d
    st.route.push([fix.lat, fix.lng])
    if (fix.accuracy <= 25) st.topKmh = Math.max(st.topKmh, st.speedKmh)

    if (fix.alt != null) {
      if (st.lastAlt == null) st.lastAlt = fix.alt
      const diff = fix.alt - st.lastAlt
      if (Math.abs(diff) >= 1.5) {
        if (diff > 0) st.elevGain += diff
        st.lastAlt = fix.alt
      }
      st.maxElev = st.maxElev == null ? fix.alt : Math.max(st.maxElev, fix.alt)
    }
    st.last = fix

    if (m.splitM > 0) {
      while (st.distanceM >= (st.splits.length + 1) * m.splitM) {
        const now = elapsed()
        const splitMs = now - st.lastSplitElapsed
        st.splits.push(splitMs)
        st.lastSplitElapsed = now
        onSplitRef.current(st.splits.length, splitMs)
      }
    }
    rerender()
  }, [])

  const stopSources = () => {
    if (watchId.current != null) navigator.geolocation.clearWatch(watchId.current)
    if (simId.current != null) window.clearInterval(simId.current)
    watchId.current = null
    simId.current = null
  }

  const startSources = useCallback(() => {
    const st = s.current
    const m = modeRef.current
    if (!m.gps) return
    if (st.simulated) {
      simId.current = window.setInterval(() => {
        const sim = s.current.sim
        const target = m.sim[0] + Math.random() * (m.sim[1] - m.sim[0])
        sim.speed += (target - sim.speed) * 0.35
        sim.bearing += (Math.random() - 0.5) * 24
        sim.alt += (Math.random() - 0.42) * 1.6
        const [lat, lng] = offsetLatLng(sim.lat, sim.lng, sim.speed / 3.6, sim.bearing)
        sim.lat = lat
        sim.lng = lng
        ingest({ lat, lng, alt: sim.alt, speedMs: sim.speed / 3.6, accuracy: 5, t: Date.now() })
      }, 1000)
      return
    }
    if (!('geolocation' in navigator)) {
      st.error = 'GPS is not available on this device.'
      return
    }
    watchId.current = navigator.geolocation.watchPosition(
      (pos) =>
        ingest({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          alt: pos.coords.altitude,
          speedMs: pos.coords.speed,
          accuracy: pos.coords.accuracy,
          t: pos.timestamp || Date.now(),
        }),
      (err) => {
        s.current.error =
          err.code === err.PERMISSION_DENIED
            ? 'Location permission denied. Enable it in browser settings.'
            : 'Searching for GPS signal…'
        rerender()
      },
      { enableHighAccuracy: true, maximumAge: 0, timeout: 20000 },
    )
  }, [ingest])

  const start = useCallback(
    (simulated: boolean) => {
      const origin = lastKnown.current ?? DEFAULT_ORIGIN
      s.current = freshState()
      const st = s.current
      st.sim.lat = origin[0]
      st.sim.lng = origin[1]
      st.status = 'running'
      st.simulated = simulated
      st.startTs = Date.now()
      st.sessionStart = st.startTs
      startSources()
      acquireWake()
      tickId.current = window.setInterval(() => {
        const cur = s.current
        if (!cur.simulated && cur.last && Date.now() - cur.last.t > 8000) cur.speedKmh = 0
        rerender()
      }, 1000)
      rerender()
    },
    [startSources],
  )

  const pause = useCallback(() => {
    const st = s.current
    if (st.status !== 'running') return
    st.accMs += Date.now() - st.startTs
    st.status = 'paused'
    st.speedKmh = 0
    st.last = null
    stopSources()
    rerender()
  }, [])

  const resume = useCallback(() => {
    const st = s.current
    if (st.status !== 'paused') return
    st.status = 'running'
    st.startTs = Date.now()
    startSources()
    acquireWake()
    rerender()
  }, [startSources])

  const stop = useCallback((): Session | null => {
    const st = s.current
    if (st.status === 'idle') return null
    const durationMs = elapsed()
    stopSources()
    if (tickId.current != null) window.clearInterval(tickId.current)
    tickId.current = null
    releaseWake()

    const m = modeRef.current
    const km = st.distanceM / 1000
    const hours = durationMs / 3_600_000
    const step = Math.max(1, Math.ceil(st.route.length / 600))
    const session: Session = {
      id: `${st.sessionStart}-${Math.random().toString(36).slice(2, 8)}`,
      modeId: m.id,
      startedAt: st.sessionStart,
      distanceKm: km,
      durationMs,
      topSpeed: st.topKmh,
      avgSpeed: hours > 0 ? km / hours : 0,
      avgPace: km > 0.01 ? durationMs / 1000 / km : null,
      elevGain: st.elevGain,
      maxElev: st.maxElev,
      steps: m.strideM ? Math.round(st.distanceM / m.strideM) : null,
      calories: Math.round(m.met * weightKg * hours),
      splits: st.splits,
      route: st.route.filter((_, i) => i % step === 0),
      simulated: st.simulated,
    }
    s.current = freshState()
    rerender()
    return durationMs >= 3000 ? session : null
  }, [weightKg])

  useEffect(() => {
    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        if (s.current.status === 'running') acquireWake()
        rerender()
      }
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => document.removeEventListener('visibilitychange', onVisible)
  }, [])

  useEffect(
    () => () => {
      stopSources()
      if (tickId.current != null) window.clearInterval(tickId.current)
      releaseWake()
    },
    [],
  )

  const st = s.current
  const elapsedMs = elapsed()
  const m = mode
  const km = st.distanceM / 1000
  return {
    status: st.status,
    simulated: st.simulated,
    elapsedMs,
    distanceKm: km,
    speedKmh: st.speedKmh,
    topSpeedKmh: st.topKmh,
    elevGainM: st.elevGain,
    maxElevM: st.maxElev,
    avgPace: km > 0.01 ? elapsedMs / 1000 / km : null,
    steps: m.strideM ? Math.round(st.distanceM / m.strideM) : null,
    calories: Math.round(m.met * weightKg * (elapsedMs / 3_600_000)),
    route: st.route,
    routeLength: st.route.length,
    splits: st.splits,
    accuracy: st.accuracy,
    error: st.error,
    start,
    pause,
    resume,
    stop,
  }
}

export type Tracker = ReturnType<typeof useTracker>
