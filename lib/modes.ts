import type { LucideIcon } from 'lucide-react'
import {
  Bike,
  Car,
  CircleDot,
  Dumbbell,
  Flower2,
  Footprints,
  Gauge,
  Medal,
  Mountain,
  Shield,
  Target,
  TrainFront,
  Waves,
  Wind,
} from 'lucide-react'

export type Category = 'running' | 'army' | 'drive' | 'moto' | 'cycling' | 'gym' | 'other'

export interface Mode {
  id: string
  label: string
  category: Category
  icon: LucideIcon
  gps: boolean
  maxKmh: number
  sim: [number, number]
  splitM: number
  strideM: number | null
  met: number
  zones: [number, number]
  vehicle?: boolean
  targetKm?: number
}

// Add new activities here; every screen reads from this list.
export const MODES: Mode[] = [
  { id: 'running', label: 'Running', category: 'running', icon: Footprints, gps: true, maxKmh: 30, sim: [8, 14], splitM: 1000, strideM: 1.05, met: 9.8, zones: [8, 13] },
  { id: 'army1600', label: '1600m Army Prep', category: 'army', icon: Shield, gps: true, maxKmh: 30, sim: [14, 19], splitM: 400, strideM: 1.2, met: 11.5, zones: [11, 16], targetKm: 1.6 },
  { id: 'run5k', label: '5K Marathon', category: 'running', icon: Medal, gps: true, maxKmh: 30, sim: [9, 14], splitM: 1000, strideM: 1.05, met: 10, zones: [8, 13], targetKm: 5 },
  { id: 'run10k', label: '10K Marathon', category: 'running', icon: Medal, gps: true, maxKmh: 30, sim: [9, 13], splitM: 1000, strideM: 1.05, met: 10, zones: [8, 12], targetKm: 10 },
  { id: 'run21k', label: '21K Half Marathon', category: 'running', icon: Medal, gps: true, maxKmh: 30, sim: [9, 12], splitM: 1000, strideM: 1.0, met: 9.8, zones: [8, 12], targetKm: 21.1 },
  { id: 'run42k', label: '42K Marathon', category: 'running', icon: Medal, gps: true, maxKmh: 30, sim: [8, 11], splitM: 1000, strideM: 1.0, met: 9.5, zones: [7, 11], targetKm: 42.2 },
  { id: 'cycling', label: 'Cycling', category: 'cycling', icon: Bike, gps: true, maxKmh: 80, sim: [18, 32], splitM: 1000, strideM: null, met: 7.5, zones: [15, 28] },
  { id: 'car', label: 'Car / Highway Drive', category: 'drive', icon: Car, gps: true, maxKmh: 250, sim: [50, 120], splitM: 5000, strideM: null, met: 1.5, zones: [60, 110], vehicle: true },
  { id: 'moto', label: 'Bike / Moto', category: 'moto', icon: Gauge, gps: true, maxKmh: 200, sim: [30, 85], splitM: 5000, strideM: null, met: 2.5, zones: [40, 90], vehicle: true },
  { id: 'train', label: 'Train', category: 'other', icon: TrainFront, gps: true, maxKmh: 350, sim: [60, 140], splitM: 10000, strideM: null, met: 1.3, zones: [60, 120], vehicle: true },
  { id: 'hiking', label: 'Hiking', category: 'other', icon: Mountain, gps: true, maxKmh: 15, sim: [3, 6], splitM: 1000, strideM: 0.7, met: 6, zones: [3, 5] },
  { id: 'swimming', label: 'Swimming', category: 'other', icon: Waves, gps: true, maxKmh: 10, sim: [2, 4], splitM: 500, strideM: null, met: 8, zones: [2, 3.5] },
  { id: 'football', label: 'Football', category: 'other', icon: CircleDot, gps: true, maxKmh: 36, sim: [5, 20], splitM: 1000, strideM: 1.0, met: 8, zones: [8, 18] },
  { id: 'cricket', label: 'Cricket', category: 'other', icon: Target, gps: true, maxKmh: 36, sim: [3, 16], splitM: 1000, strideM: 1.0, met: 5, zones: [8, 18] },
  { id: 'gym', label: 'Gym', category: 'gym', icon: Dumbbell, gps: false, maxKmh: 1, sim: [0, 0], splitM: 0, strideM: null, met: 5, zones: [0, 0] },
  { id: 'yoga', label: 'Yoga', category: 'gym', icon: Flower2, gps: false, maxKmh: 1, sim: [0, 0], splitM: 0, strideM: null, met: 3, zones: [0, 0] },
  { id: 'breathing', label: 'Breathing', category: 'other', icon: Wind, gps: false, maxKmh: 1, sim: [0, 0], splitM: 0, strideM: null, met: 1.3, zones: [0, 0] },
]

export function getMode(id: string): Mode {
  return MODES.find((m) => m.id === id) ?? MODES[0]
}

export type Zone = 'FAT BURN' | 'ENDURANCE' | 'PEAK PR ZONE' | 'IDLE'

export function zoneFor(mode: Mode, kmh: number): Zone {
  if (!mode.gps || kmh < 0.5) return 'IDLE'
  if (kmh < mode.zones[0]) return 'FAT BURN'
  if (kmh < mode.zones[1]) return 'ENDURANCE'
  return 'PEAK PR ZONE'
}

export const FILTERS: { id: 'all' | Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'running', label: 'Running' },
  { id: 'army', label: '1600m Army' },
  { id: 'drive', label: 'Car / Drive' },
  { id: 'moto', label: 'Bike / Moto' },
  { id: 'cycling', label: 'Cycling' },
  { id: 'gym', label: 'Gym' },
]
