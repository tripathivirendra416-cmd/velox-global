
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
  | 'peak'
  | 'stack'
  | 'glass'
  | 'minimal'
  | 'army1600'
  | 'speedo'
  | 'midnight'
  | 'sunset'
  | 'cinematic'
  | 'marathon'
  | 'elevation'
  | 'cyber'
  | 'magazine'
  | 'topo'
  | 'carbon'
  | 'telemetry'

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
    case 'distance':
      return `${(s?.distanceKm ?? 0).toFixed(2)} km`
    case 'pace':
      return `${fmtPace(s?.avgPace)} /km`
    case 'time':
      return fmtDuration(s?.durationMs ?? 0)
    case 'elev':
      return `${Math.round(s?.elevGain ?? 0)} m`
    case 'steps':
      return s?.steps != null ? s.steps.toLocaleString('en-US') : '—'
    case 'maxElev':
      return s?.maxElev != null ? `${Math.round(s.maxElev)} m` : '—'
    case 'topSpeed':
      return `${(s?.topSpeed ?? 0).toFixed(1)} km/h`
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

const BG = '#05080F'
const CYAN = '#00F0FF'
const GOLD = '#FACC15'

let photoCache: { key: string; canvas: HTMLCanvasElement } | null = null

function photoLayer(o: PosterOptions): HTMLCanvasElement | null {
  const img = o.photo
  if (!img) return null
  const key = `${img.src.length}:${img.src.slice(-32)}|${o.zoom}|${o.posY}|${o.bw}`
  if (photoCache?.key === key) return photoCache.canvas
  const c = document.createElement('canvas')
  c.width = POSTER_W
  c.height = POSTER_H
  const ctx = c.getContext('2d')!
  const scale = Math.max(POSTER_W / img.naturalWidth, POSTER_H / img.naturalHeight) * o.zoom
  const dw = img.naturalWidth * scale
  const dh = img.naturalHeight * scale
  ctx.drawImage(img, (POSTER_W - dw) / 2, (POSTER_H - dh) * (o.posY / 100), dw, dh)
  if (o.bw) {
    const data = ctx.getImageData(0, 0, POSTER_W, POSTER_H)
    const p = data.data
    for (let i = 0; i < p.length; i += 4) {
      const g = 0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2]
      const v = Math.max(0, Math.min(255, (g - 128) * 1.4 + 128))
      p[i] = p[i + 1] = p[i + 2] = v
    }
    ctx.putImageData(data, 0, 0)
  }
  photoCache = { key, canvas: c }
  return c
}

function spacing(ctx: CanvasRenderingContext2D, px: number) {
  if ('letterSpacing' in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${px}px`
}

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  if (typeof ctx.roundRect === 'function') ctx.roundRect(x, y, w, h, r)
  else ctx.rect(x, y, w, h)
}

function isVehicle(s: Session | null) {
  return !!s && !!getMode(s.modeId).vehicle
}

function drawFooter(ctx: CanvasRenderingContext2D, o: PosterOptions, accent = '#FFFFFF') {
  const W = POSTER_W
  const x0 = 84
  ctx.shadowBlur = 0
  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'
  spacing(ctx, 2)
  ctx.font = `700 40px ${o.display}`
  ctx.fillStyle = '#FFFFFF'
  ctx.fillText(o.athlete || 'VELOX Athlete', x0, 1858)

  if (o.showBrand) {
    ctx.textAlign = 'right'
    ctx.font = `600 28px ${o.display}`
    ctx.fillStyle = accent
    ctx.fillText('VELOX • BEYOND EVERY LIMIT', W - x0, 1856)
  }
}

function drawBasePhoto(ctx: CanvasRenderingContext2D, o: PosterOptions, topDim = 0.45, botDim = 0.92, fallbackA = '#0C1220', fallbackB = BG) {
  const W = POSTER_W
  const H = POSTER_H
  const photo = photoLayer(o)
  if (photo) {
    ctx.drawImage(photo, 0, 0)
    const fade = ctx.createLinearGradient(0, 0, 0, H)
    fade.addColorStop(0, `rgba(5,8,15,${topDim})`)
    fade.addColorStop(0.5, `rgba(5,8,15,${(topDim + botDim) / 2})`)
    fade.addColorStop(1, `rgba(5,8,15,${botDim})`)
    ctx.fillStyle = fade
    ctx.fillRect(0, 0, W, H)
  } else {
    const g = ctx.createLinearGradient(0, 0, W, H)
    g.addColorStop(0, fallbackA)
    g.addColorStop(1, fallbackB)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, W, H)
  }
}

function drawPeak(ctx: CanvasRenderingContext2D, o: PosterOptions, accent = CYAN, badgeBg = GOLD) {
  const W = POSTER_W
  const H = POSTER_H
  ctx.fillStyle = BG
  ctx.fillRect(0, 0, W, H)

  const photo = photoLayer(o)
  if (photo) {
    ctx.globalAlpha = 0.48
    ctx.drawImage(photo, 0, 0)
    ctx.globalAlpha = 1
    const fade = ctx.createLinearGradient(0, 0, 0, H)
    fade.addColorStop(0, 'rgba(5,8,15,0.55)')
    fade.addColorStop(0.5, 'rgba(5,8,15,0.72)')
    fade.addColorStop(1, 'rgba(5,8,15,1)')
    ctx.fillStyle = fade
    ctx.fillRect(0, 0, W, H)
  }

  ctx.strokeStyle = 'rgba(255,255,255,0.06)'
  ctx.lineWidth = 1
  for (let x = 0; x <= W; x += 72) {
    ctx.beginPath()
    ctx.moveTo(x + 0.5, 0)
    ctx.lineTo(x + 0.5, H)
    ctx.stroke()
  }
  for (let y = 0; y <= H; y += 72) {
    ctx.beginPath()
    ctx.moveTo(0, y + 0.5)
    ctx.lineTo(W, y + 0.5)
    ctx.stroke()
  }

  if (o.showBrand) {
    drawLogo(ctx, W / 2 - 95, 110, 190)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'alphabetic'
    spacing(ctx, 22)
    ctx.font = `700 124px ${o.display}`
    ctx.shadowColor = accent
    ctx.shadowBlur = 44
    ctx.fillStyle = accent
    ctx.fillText('VELOX', W / 2 + 11, 440)
    ctx.shadowBlur = 0
    spacing(ctx, 10)
    ctx.font = `500 32px ${o.display}`
    ctx.fillStyle = 'rgba(255,255,255,0.65)'
    ctx.fillText('BEYOND EVERY LIMIT', W / 2 + 5, 500)
  }

  const s = o.session
  const vehicle = isVehicle(s)
  const x0 = 90
  ctx.textAlign = 'left'

  spacing(ctx, 4)
  ctx.font = `700 40px ${o.display}`
  const badge = (o.badge || 'PEAK PR ZONE').toUpperCase()
  const bw = ctx.measureText(badge).width + 76
  rr(ctx, x0, 930, bw, 80, 40)
  ctx.fillStyle = badgeBg
  ctx.fill()
  ctx.fillStyle = BG
  ctx.textBaseline = 'middle'
  ctx.fillText(badge, x0 + 38, 972)

  ctx.textBaseline = 'alphabetic'
  spacing(ctx, 10)
  ctx.font = `600 52px ${o.display}`
  ctx.fillStyle = accent
  ctx.fillText((s ? getMode(s.modeId).label : 'Running').toUpperCase(), x0, 1100)

  const main = vehicle ? (s?.topSpeed ?? 0).toFixed(0) : (s?.distanceKm ?? 0).toFixed(2)
  const unit = vehicle ? 'km/h' : 'km'
  spacing(ctx, -6)
  ctx.font = `700 250px ${o.mono}`
  ctx.fillStyle = '#FFFFFF'
  ctx.shadowColor = accent
  ctx.shadowBlur = 50
  ctx.fillText(main, x0 - 8, 1340)
  const mw = ctx.measureText(main).width
  ctx.shadowBlur = 0
  spacing(ctx, 2)
  ctx.font = `600 84px ${o.display}`
  ctx.fillStyle = accent
  ctx.fillText(unit, x0 + mw + 20, 1340)

  const order: StatKey[] = ['distance', vehicle ? 'topSpeed' : 'pace', 'time', 'elev', 'steps', 'maxElev', vehicle ? 'pace' : 'topSpeed']
  const keys = order.filter((k, i, a) => o.show[k] && a.indexOf(k) === i).slice(0, 4)
  const gap = 28
  const cw = (W - x0 * 2 - gap) / 2
  const ch = 170
  keys.forEach((k, i) => {
    const cx = x0 + (i % 2) * (cw + gap)
    const cy = 1420 + Math.floor(i / 2) * (ch + gap)
    rr(ctx, cx, cy, cw, ch, 28)
    ctx.fillStyle = 'rgba(12,18,32,0.88)'
    ctx.fill()
    ctx.strokeStyle = accent
    ctx.globalAlpha = 0.45
    ctx.lineWidth = 2
    ctx.stroke()
    ctx.globalAlpha = 1
    spacing(ctx, 6)
    ctx.font = `600 28px ${o.display}`
    ctx.fillStyle = 'rgba(255,255,255,0.6)'
    ctx.fillText(STAT_LABELS[k].toUpperCase(), cx + 36, cy + 60)
    spacing(ctx, 0)
    ctx.font = `700 60px ${o.mono}`
    ctx.fillStyle = '#FFFFFF'
    ctx.fillText(statValue(k, s), cx + 36, cy + 134)
  })

  drawFooter(ctx, o, accent)
}

function drawStack(ctx: CanvasRenderingContext2D, o: PosterOptions) {
  const W = POSTER_W
  const H = POSTER_H
  const photo = photoLayer(o)
  if (photo) {
    ctx.drawImage(photo, 0, 0)
