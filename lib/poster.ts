import { drawLogo } from './logo'
import { fmtDuration, fmtPace } from './format'
import { getMode } from './modes'
import type { Session } from './types'

export const POSTER_W = 1080
export const POSTER_H = 1920

export type StatKey = 'distance' | 'pace' | 'time' | 'elev' | 'steps' | 'maxElev' | 'topSpeed'
export const STAT_KEYS: StatKey[] = ['distance', 'pace', 'time', 'elev', 'steps', 'maxElev', 'topSpeed']

export const STAT_LABELS: Record<StatKey, string> = {
  distance: 'Distance',
  pace: 'Pace',
  time: 'Time',
  elev: 'Elev Gain',
  steps: 'Steps',
  maxElev: 'Max Elev',
  topSpeed: 'Top Speed',
}

export type TemplateId =

  | 'peak' | 'stack' | 'glass' | 'minimal' | 'army1600' | 'speedo' | 'midnight' | 'sunset'
  | 'cinematic' | 'marathon' | 'elevation' | 'cyber' | 'magazine' | 'topo' | 'carbon' | 'telemetry'

export interface TemplateMeta {
  id: TemplateId
  name: string
  category: 'Free' | 'PRO'
  tag: string
  accent: string
}

export const TEMPLATES: TemplateMeta[] = [
  { id: 'peak', name: 'Neon Peak', category: 'Free', tag: 'Classic', accent: '#00F0FF' },
  { id: 'stack', name: 'Photo Stack', category: 'Free', tag: 'Overlay', accent: '#FFFFFF' },
  { id: 'glass', name: 'Strava Glass', category: 'Free', tag: 'Social', accent: '#FC4C02' },
  { id: 'minimal', name: 'Minimal Split', category: 'Free', tag: 'Clean', accent: '#E2E8F0' },
  { id: 'army1600', name: '1600m Army', category: 'Free', tag: 'Army Prep', accent: '#84CC16' },
  { id: 'speedo', name: 'Speedometer', category: 'Free', tag: 'Speed', accent: '#38BDF8' },
  { id: 'midnight', name: 'Midnight Grid', category: 'Free', tag: 'Dark', accent: '#A855F7' },
  { id: 'sunset', name: 'Sunset Warm', category: 'Free', tag: 'Vibe', accent: '#FB923C' },
  { id: 'cinematic', name: 'Cinematic Gold', category: 'PRO', tag: 'Premium', accent: '#FACC15' },
  { id: 'marathon', name: 'Marathon Hero', category: 'PRO', tag: 'Race', accent: '#F43F5E' },
  { id: 'elevation', name: 'Elevation Pro', category: 'PRO', tag: 'Climb', accent: '#10B981' },
  { id: 'cyber', name: 'Cyber Pulse', category: 'PRO', tag: 'Neon', accent: '#EC4899' },
  { id: 'magazine', name: 'Magazine Cover', category: 'PRO', tag: 'Editorial', accent: '#FBBF24' },
  { id: 'topo', name: 'Trail Topo', category: 'PRO', tag: 'Outdoor', accent: '#2DD4BF' },
  { id: 'carbon', name: 'Sprint Carbon', category: 'PRO', tag: 'Track', accent: '#EF4444' },
  { id: 'telemetry', name: 'Elite Telemetry', category: 'PRO', tag: 'Data', accent: '#00F0FF' },
]

export function statValue(key: StatKey, s: Session | null): string {
  switch (key) {
    case 'distance': return `${(s?.distanceKm ?? 0).toFixed(2)} km`
    case 'pace': return `${fmtPace(s?.avgPace)} /km`
    case 'time': return fmtDuration(s?.durationMs ?? 0)
    case 'elev': return `${Math.round(s?.elevGain ?? 0)} m`
    case 'steps': return s?.steps != null ? s.steps.toLocaleString('en-US') : '—'
    case 'maxElev': return s?.maxElev != null ? `${Math.round(s.maxElev)} m` : '—'
    case 'topSpeed': return `${(s?.topSpeed ?? 0).toFixed(1)} km/h`
  }
}

export interface PosterOptions {
  template: TemplateId
  session: Session | null
  athlete: string
  badge: string
  photo: HTMLImageElement | null
  zoom: number
  posY: number
  bw: boolean
  showBrand: boolean
  show: Record<StatKey, boolean>
  display: string
  mono: string
}

const THEMES: Record<TemplateId, { bg: string; accent: string; badgeBg: string; card: string; hero: boolean }> = {
  peak: { bg: '#05080F', accent: '#00F0FF', badgeBg: '#FACC15', card: 'rgba(12,18,32,0.88)', hero: true },
  stack: { bg: '#090D16', accent: '#FFFFFF', badgeBg: '#00F0FF', card: 'rgba(15,23,42,0.82)', hero: false },
  glass: { bg: '#0D0B0A', accent: '#FC4C02', badgeBg: '#FC4C02', card: 'rgba(15,18,28,0.78)', hero: false },
  minimal: { bg: '#090D16', accent: '#E2E8F0', badgeBg: '#E2E8F0', card: 'rgba(30,41,59,0.75)', hero: false },
  army1600: { bg: '#081008', accent: '#84CC16', badgeBg: '#84CC16', card: 'rgba(15,26,14,0.88)', hero: true },
  speedo: { bg: '#061220', accent: '#38BDF8', badgeBg: '#38BDF8', card: 'rgba(10,22,40,0.88)', hero: false },
  midnight: { bg: '#0B0614', accent: '#A855F7', badgeBg: '#E9D5FF', card: 'rgba(22,12,38,0.88)', hero: true },
  sunset: { bg: '#140A06', accent: '#FB923C', badgeBg: '#FDBA74', card: 'rgba(32,16,10,0.85)', hero: false },
  cinematic: { bg: '#0A0906', accent: '#FACC15', badgeBg: '#FEF08A', card: 'rgba(24,20,10,0.88)', hero: true },
  marathon: { bg: '#14060B', accent: '#F43F5E', badgeBg: '#FDA4AF', card: 'rgba(32,10,18,0.88)', hero: false },
  elevation: { bg: '#05120E', accent: '#10B981', badgeBg: '#A7F3D0', card: 'rgba(10,28,22,0.88)', hero: true },
  cyber: { bg: '#120510', accent: '#EC4899', badgeBg: '#FBCFE8', card: 'rgba(28,10,24,0.88)', hero: true },
  magazine: { bg: '#0C0A09', accent: '#FBBF24', badgeBg: '#FBBF24', card: 'rgba(24,20,18,0.85)', hero: false },
  topo: { bg: '#041212', accent: '#2DD4BF', badgeBg: '#99F6E4', card: 'rgba(8,26,26,0.88)', hero: false },
  carbon: { bg: '#120606', accent: '#EF4444', badgeBg: '#FECACA', card: 'rgba(28,12,12,0.88)', hero: true },
  telemetry: { bg: '#05080F', accent: '#00F0FF', badgeBg: '#FFFFFF', card: 'rgba(10,16,28,0.90)', hero: false },
}

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  if (typeof ctx.roundRect === 'function') ctx.roundRect(x, y, w, h, r)
  else ctx.rect(x, y, w, h)
}

export function drawPoster(canvas: HTMLCanvasElement, o: PosterOptions) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const W = POSTER_W
  const H = POSTER_H
  const t = THEMES[o.template] ?? THEMES.peak
  const s = o.session
  const vehicle = !!s && !!getMode(s.modeId).vehicle

  ctx.save()
  ctx.fillStyle = t.bg
  ctx.fillRect(0, 0, W, H)

  if (o.photo) {
    const scale = Math.max(W / o.photo.naturalWidth, H / o.photo.naturalHeight) * o.zoom
    const dw = o.photo.naturalWidth * scale
    const dh = o.photo.naturalHeight * scale
    ctx.save()
    if (o.bw) ctx.filter = 'grayscale(100%) contrast(125%)'
    ctx.drawImage(o.photo, (W - dw) / 2, (H - dh) * (o.posY / 100), dw, dh)
    ctx.restore()
    const fade = ctx.createLinearGradient(0, 0, 0, H)
    fade.addColorStop(0, 'rgba(5,8,15,0.42)')
    fade.addColorStop(0.55, 'rgba(5,8,15,0.75)')
    fade.addColorStop(1, 'rgba(5,8,15,0.96)')
    ctx.fillStyle = fade
    ctx.fillRect(0, 0, W, H)
  }

  if (o.showBrand) {
    if (t.hero) {
      drawLogo(ctx, W / 2 - 80, 100, 160)
      ctx.textAlign = 'center'
      ctx.font = `700 108px ${o.display}`
      ctx.fillStyle = t.accent
      ctx.fillText('VELOX', W / 2, 385)
      ctx.font = `500 28px ${o.display}`
      ctx.fillStyle = 'rgba(255,255,255,0.65)'
      ctx.fillText('BEYOND EVERY LIMIT', W / 2, 435)
    } else {
      drawLogo(ctx, 84, 96, 72)
      ctx.textAlign = 'left'
      ctx.font = `700 42px ${o.display}`
      ctx.fillStyle = t.accent
      ctx.fillText('VELOX', 172, 138)
      ctx.font = `500 22px ${o.display}`
      ctx.fillStyle = 'rgba(255,255,255,0.65)'
      ctx.fillText('BEYOND EVERY LIMIT', 172, 168)
    }
  }

  const x0 = 84
  ctx.textAlign = 'left'
  ctx.font = `700 36px ${o.display}`
  const badge = (o.badge || 'PEAK PR ZONE').toUpperCase()
  const bw = ctx.measureText(badge).width + 64
  rr(ctx, x0, 920, bw, 74, 37)
  ctx.fillStyle = t.badgeBg
  ctx.fill()
  ctx.fillStyle = '#05080F'
  ctx.fillText(badge, x0 + 32, 969)

  ctx.font = `600 46px ${o.display}`
  ctx.fillStyle = t.accent
  ctx.fillText((s ? getMode(s.modeId).label : 'Running').toUpperCase(), x0, 1075)

  const mainVal = vehicle ? (s?.topSpeed ?? 0).toFixed(0) : (s?.distanceKm ?? 0).toFixed(2)
  const mainUnit = vehicle ? 'km/h' : 'km'
  ctx.font = `700 220px ${o.mono}`
  ctx.fillStyle = '#FFFFFF'
  ctx.fillText(mainVal, x0 - 6, 1295)
  const mw = ctx.measureText(mainVal).width
  ctx.font = `600 76px ${o.display}`
  ctx.fillStyle = t.accent
  ctx.fillText(mainUnit, x0 + mw + 18, 1295)

  const order: StatKey[] = ['distance', vehicle ? 'topSpeed' : 'pace', 'time', 'elev', 'steps', 'maxElev', vehicle ? 'pace' : 'topSpeed']
  const picked = order.filter((k, i, a) => o.show[k] && a.indexOf(k) === i)
  const keys = (picked.length > 0 ? picked : ['distance', 'pace', 'time']).slice(0, 4)

  const gap = 26
  const cw = (W - x0 * 2 - gap) / 2
  const ch = 172
  keys.forEach((k, i) => {
    const cx = x0 + (i % 2) * (cw + gap)
    const cy = 1385 + Math.floor(i / 2) * (ch + gap)
    rr(ctx, cx, cy, cw, ch, 28)
    ctx.fillStyle = t.card
    ctx.fill()
    ctx.strokeStyle = t.accent
    ctx.globalAlpha = 0.45
    ctx.lineWidth = 2
    ctx.stroke()
    ctx.globalAlpha = 1
    ctx.font = `600 28px ${o.display}`
    ctx.fillStyle = 'rgba(255,255,255,0.65)'
    ctx.fillText(STAT_LABELS[k].toUpperCase(), cx + 34, cy + 58)
    ctx.font = `700 58px ${o.mono}`
    ctx.fillStyle = '#FFFFFF'
    ctx.fillText(statValue(k, s), cx + 34, cy + 132)
  })

  ctx.textAlign = 'left'
  ctx.font = `700 40px ${o.display}`
  ctx.fillStyle = '#FFFFFF'
  ctx.fillText(o.athlete || 'VELOX Athlete', x0, 1858)
  if (o.showBrand) {
    ctx.textAlign = 'right'
    ctx.font = `600 26px ${o.display}`
    ctx.fillStyle = t.accent
    ctx.fillText('VELOX • BEYOND EVERY LIMIT', W - x0, 1856)
  }

  ctx.restore()
}
