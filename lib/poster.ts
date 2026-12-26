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
  template: 'peak' | 'stack'
  session: Session | null
  athlete: string
  badge: string
  photo: HTMLImageElement | null
  zoom: number
  posY: number
  bw: boolean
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
    // Manual pixel pass: iOS Safari lacks CanvasRenderingContext2D.filter.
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

function drawPeak(ctx: CanvasRenderingContext2D, o: PosterOptions) {
  const W = POSTER_W
  const H = POSTER_H
  ctx.fillStyle = BG
  ctx.fillRect(0, 0, W, H)

  const photo = photoLayer(o)
  if (photo) {
    ctx.globalAlpha = 0.45
    ctx.drawImage(photo, 0, 0)
    ctx.globalAlpha = 1
    const fade = ctx.createLinearGradient(0, 0, 0, H)
    fade.addColorStop(0, 'rgba(5,8,15,0.55)')
    fade.addColorStop(0.5, 'rgba(5,8,15,0.7)')
    fade.addColorStop(1, 'rgba(5,8,15,1)')
    ctx.fillStyle = fade
    ctx.fillRect(0, 0, W, H)
  }

  ctx.strokeStyle = 'rgba(0,240,255,0.07)'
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

  const halo = ctx.createRadialGradient(W / 2, 250, 0, W / 2, 250, 720)
  halo.addColorStop(0, 'rgba(0,240,255,0.2)')
  halo.addColorStop(1, 'rgba(0,240,255,0)')
  ctx.fillStyle = halo
  ctx.fillRect(0, 0, W, 1000)

  drawLogo(ctx, W / 2 - 95, 110, 190)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  spacing(ctx, 22)
  ctx.font = `700 124px ${o.display}`
  ctx.shadowColor = CYAN
  ctx.shadowBlur = 48
  ctx.fillStyle = CYAN
  ctx.fillText('VELOX', W / 2 + 11, 440)
  ctx.shadowBlur = 0
  spacing(ctx, 10)
  ctx.font = `500 32px ${o.display}`
  ctx.fillStyle = 'rgba(255,255,255,0.6)'
  ctx.fillText('BEYOND EVERY LIMIT', W / 2 + 5, 500)

  const s = o.session
  const vehicle = isVehicle(s)
  const x0 = 90
  ctx.textAlign = 'left'

  spacing(ctx, 4)
  ctx.font = `700 40px ${o.display}`
  const badge = (o.badge || 'PEAK PR ZONE').toUpperCase()
  const bw = ctx.measureText(badge).width + 76
  rr(ctx, x0, 930, bw, 80, 40)
  ctx.shadowColor = 'rgba(250,204,21,0.6)'
  ctx.shadowBlur = 30
  ctx.fillStyle = GOLD
  ctx.fill()
  ctx.shadowBlur = 0
  ctx.fillStyle = BG
  ctx.textBaseline = 'middle'
  ctx.fillText(badge, x0 + 38, 972)

  ctx.textBaseline = 'alphabetic'
  spacing(ctx, 10)
  ctx.font = `600 52px ${o.display}`
  ctx.fillStyle = CYAN
  ctx.fillText((s ? getMode(s.modeId).label : 'Running').toUpperCase(), x0, 1100)

  const main = vehicle ? (s?.topSpeed ?? 0).toFixed(0) : (s?.distanceKm ?? 0).toFixed(2)
  const unit = vehicle ? 'km/h' : 'km'
  spacing(ctx, -6)
  ctx.font = `700 250px ${o.mono}`
  ctx.fillStyle = '#FFFFFF'
  ctx.shadowColor = CYAN
  ctx.shadowBlur = 70
  ctx.fillText(main, x0 - 8, 1340)
  const mw = ctx.measureText(main).width
  ctx.shadowBlur = 30
  spacing(ctx, 2)
  ctx.font = `600 84px ${o.display}`
  ctx.fillStyle = CYAN
  ctx.fillText(unit, x0 + mw + 20, 1340)
  ctx.shadowBlur = 0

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
    ctx.strokeStyle = 'rgba(0,240,255,0.38)'
    ctx.lineWidth = 2
    ctx.stroke()
    spacing(ctx, 6)
    ctx.font = `600 28px ${o.display}`
    ctx.fillStyle = 'rgba(255,255,255,0.55)'
    ctx.fillText(STAT_LABELS[k].toUpperCase(), cx + 36, cy + 60)
    spacing(ctx, 0)
    ctx.font = `700 60px ${o.mono}`
    ctx.fillStyle = '#FFFFFF'
    ctx.fillText(statValue(k, s), cx + 36, cy + 134)
  })

  spacing(ctx, 2)
  ctx.font = `700 40px ${o.display}`
  ctx.fillStyle = '#FFFFFF'
  ctx.fillText(o.athlete || 'VELOX Athlete', x0, 1858)
  ctx.textAlign = 'right'
  ctx.font = `500 28px ${o.display}`
  ctx.fillStyle = 'rgba(255,255,255,0.55)'
  ctx.fillText('© VELOX Global', W - x0, 1856)
}

function drawStack(ctx: CanvasRenderingContext2D, o: PosterOptions) {
  const W = POSTER_W
  const H = POSTER_H
  const photo = photoLayer(o)
  if (photo) {
    ctx.drawImage(photo, 0, 0)
  } else {
    const g = ctx.createLinearGradient(0, 0, W, H)
    g.addColorStop(0, '#0C1220')
    g.addColorStop(1, BG)
    ctx.fillStyle = g
    ctx.fillRect(0, 0, W, H)
  }

  const left = ctx.createLinearGradient(0, 0, W * 0.78, 0)
  left.addColorStop(0, 'rgba(5,8,15,0.82)')
  left.addColorStop(0.55, 'rgba(5,8,15,0.35)')
  left.addColorStop(1, 'rgba(5,8,15,0)')
  ctx.fillStyle = left
  ctx.fillRect(0, 0, W, H)
  const bottom = ctx.createLinearGradient(0, H - 420, 0, H)
  bottom.addColorStop(0, 'rgba(5,8,15,0)')
  bottom.addColorStop(1, 'rgba(5,8,15,0.75)')
  ctx.fillStyle = bottom
  ctx.fillRect(0, H - 420, W, 420)

  const x0 = 84
  drawLogo(ctx, x0, 96, 120)
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  spacing(ctx, 14)
  ctx.font = `700 76px ${o.display}`
  ctx.fillStyle = '#FFFFFF'
  ctx.shadowColor = 'rgba(0,0,0,0.5)'
  ctx.shadowBlur = 20
  ctx.fillText('VELOX', x0 + 146, 158)

  const s = o.session
  const keys = STAT_KEYS.filter((k) => o.show[k])
  const top = 400
  const step = keys.length ? Math.min(220, (1680 - top) / keys.length) : 0
  ctx.textBaseline = 'alphabetic'
  keys.forEach((k, i) => {
    const y = top + i * step
    spacing(ctx, 2)
    ctx.font = `500 40px ${o.display}`
    ctx.fillStyle = 'rgba(255,255,255,0.78)'
    ctx.fillText(STAT_LABELS[k], x0, y + 40)
    spacing(ctx, -2)
    ctx.font = `700 ${step < 190 ? 88 : 104}px ${o.display}`
    ctx.fillStyle = '#FFFFFF'
    ctx.fillText(statValue(k, s), x0 - 4, y + 40 + (step < 190 ? 92 : 110))
  })

  ctx.shadowBlur = 0
  spacing(ctx, 6)
  ctx.font = `700 34px ${o.display}`
  ctx.fillStyle = GOLD
  if (o.badge) ctx.fillText(o.badge.toUpperCase(), x0, 1780)
  spacing(ctx, 1)
  ctx.font = `700 42px ${o.display}`
  ctx.fillStyle = '#FFFFFF'
  ctx.fillText(o.athlete || 'VELOX Athlete', x0, 1846)
  ctx.textAlign = 'right'
  ctx.font = `500 28px ${o.display}`
  ctx.fillStyle = 'rgba(255,255,255,0.7)'
  ctx.fillText('© VELOX Global', W - x0, 1846)
}

export function drawPoster(canvas: HTMLCanvasElement, o: PosterOptions) {
  canvas.width = POSTER_W
  canvas.height = POSTER_H
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.save()
  if (o.template === 'peak') drawPeak(ctx, o)
  else drawStack(ctx, o)
  ctx.restore()
}
