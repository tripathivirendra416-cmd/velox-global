import { fmtPace, fmtSplit } from './format'
import { getMode } from './modes'
import type { Session } from './types'

export interface Insight {
  tone: 'good' | 'warn' | 'info'
  title: string
  body: string
}

const DAY = 86_400_000
const FOOT = new Set(['running', 'army'])

export function best1600(sessions: Session[]): number | null {
  const runs = sessions.filter((s) => getMode(s.modeId).category === 'army' && s.distanceKm >= 1.55)
  if (!runs.length) return null
  return Math.min(...runs.map((s) => (s.durationMs / s.distanceKm) * 1.6))
}

export function coachInsights(all: Session[]): Insight[] {
  const sessions = all.filter((s) => !s.simulated).sort((a, b) => b.startedAt - a.startedAt)
  if (!sessions.length) {
    return [{ tone: 'info', title: 'Waiting for your first session', body: 'Record a real GPS session and your coach will analyse load, recovery and pace trends here.' }]
  }
  const out: Insight[] = []
  const now = Date.now()
  const last = sessions[0]
  const lastMode = getMode(last.modeId)

  if (now - last.startedAt < DAY && (last.durationMs > 45 * 60_000 || (FOOT.has(lastMode.category) && last.distanceKm > 12))) {
    out.push({ tone: 'warn', title: 'Recovery window open', body: `Your last ${lastMode.label.toLowerCase()} was demanding. Keep the next 24h easy: hydrate, sleep 8h, and do mobility instead of intensity.` })
  }

  const footRuns = sessions.filter((s) => FOOT.has(getMode(s.modeId).category))
  const week = (from: number, to: number) => footRuns.filter((s) => s.startedAt >= from && s.startedAt < to).reduce((a, s) => a + s.distanceKm, 0)
  const thisWeek = week(now - 7 * DAY, now + 1)
  const prevWeek = week(now - 14 * DAY, now - 7 * DAY)
  if (prevWeek > 0 && thisWeek > prevWeek * 1.1) {
    out.push({ tone: 'warn', title: '10% rule exceeded', body: `This week ${thisWeek.toFixed(1)} km vs ${prevWeek.toFixed(1)} km last week. Increase load gradually to avoid shin splints.` })
  } else if (thisWeek > 0) {
    out.push({ tone: 'good', title: 'Load is controlled', body: `${thisWeek.toFixed(1)} km on foot in the last 7 days. Steady progression builds durable speed.` })
  }

  const days = new Set(sessions.filter((s) => now - s.startedAt < 5 * DAY).map((s) => new Date(s.startedAt).toDateString()))
  if (days.size >= 4) {
    out.push({ tone: 'warn', title: 'Schedule a rest day', body: `You trained on ${days.size} of the last 5 days. Adaptation happens during rest—take one full day off.` })
  }

  const paced = footRuns.filter((s) => s.avgPace && s.distanceKm >= 1)
  if (paced.length >= 4) {
    const avg = (xs: Session[]) => xs.reduce((a, s) => a + (s.avgPace ?? 0), 0) / xs.length
    const recent = avg(paced.slice(0, 2))
    const before = avg(paced.slice(2, 4))
    const delta = before - recent
    out.push(
      delta > 3
        ? { tone: 'good', title: 'Pace trending faster', body: `Recent average ${fmtPace(recent)}/km vs ${fmtPace(before)}/km before. Your training is working.` }
        : delta < -5
          ? { tone: 'info', title: 'Pace dipped slightly', body: `Recent ${fmtPace(recent)}/km vs ${fmtPace(before)}/km. Could be fatigue—check sleep and hydration.` }
          : { tone: 'info', title: 'Pace is stable', body: `Holding around ${fmtPace(recent)}/km. Add one interval session per week to break the plateau.` },
    )
  }

  const b = best1600(sessions)
  if (b != null) {
    const target = 330_000
    out.push(
      b <= target
        ? { tone: 'good', title: '1600m recruitment standard met', body: `Best estimated 1600m: ${fmtSplit(b)}. You are inside the 5:30 target—now aim for 5:00.` }
        : { tone: 'info', title: '1600m gap to target', body: `Best estimated 1600m: ${fmtSplit(b)}. You need ${Math.ceil((b - target) / 1000)}s more speed to hit 5:30.` },
    )
  }

  return out
}
