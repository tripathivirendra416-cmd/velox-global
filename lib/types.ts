export interface Session {
  id: string
  modeId: string
  startedAt: number
  distanceKm: number
  durationMs: number
  topSpeed: number
  avgSpeed: number
  avgPace: number | null
  elevGain: number
  maxElev: number | null
  steps: number | null
  calories: number
  splits: number[]
  route: [number, number][]
  simulated: boolean
}

export type Theme = 'dark' | 'light'

export interface Settings {
  lang: string
  theme: Theme
  athlete: string
  voice: boolean
  modeId: string
  weightKg: number
}

export interface Hydration {
  date: string
  glasses: number
}
