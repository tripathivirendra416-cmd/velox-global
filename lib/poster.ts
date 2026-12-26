
import { useEffect, useRef, useState } from 'react'
import { Crown, Download, ImagePlus, Lock, Share2, X } from 'lucide-react'
import { useApp } from '@/components/velox-provider'
import { fmtDate } from '@/lib/format'
import { getMode } from '@/lib/modes'
import {
  drawPoster,
  STAT_KEYS,
  STAT_LABELS,
  TEMPLATES,
  type PosterOptions,
  type StatKey,
} from '@/lib/poster'
import { cn } from '@/lib/utils'

const DEFAULT_SHOW: Record<StatKey, boolean> = {
  distance: true,
  pace: true,
  time: true,
  elev: true,
  steps: false,
  maxElev: false,
  topSpeed: true,
}

function fontVar(name: string, fallback: string) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  return v ? `${v}, ${fallback}` : fallback
}

export function StudioTab() {
  const { sessions, posterId, settings, updateSettings, notify } = useApp()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [selectedId, setSelectedId] = useState<string | null>(posterId)
  const [template, setTemplate] = useState<PosterOptions['template']>('peak')
  const [badge, setBadge] = useState('PEAK PR ZONE')
  const [photo, setPhoto] = useState<HTMLImageElement | null>(null)
  const [zoom, setZoom] = useState(1)
  const [posY, setPosY] = useState(50)
  const [bw, setBw] = useState(false)
  const [showBrand, setShowBrand] = useState(true)
  const [show, setShow] = useState(DEFAULT_SHOW)
  const [fontsReady, setFontsReady] = useState(false)

  useEffect(() => {
    if (posterId) setSelectedId(posterId)
  }, [posterId])

  useEffect(() => {
    document.fonts.ready.then(() => setFontsReady(true))
  }, [])

  const session = sessions.find((s) => s.id === selectedId) ?? sessions[0] ?? null
  const activeMeta = TEMPLATES.find((t) => t.id === template) ?? TEMPLATES[0]
  const isProLocked = activeMeta.category === 'PRO'

  useEffect(() => {
    if (!canvasRef.current || !fontsReady) return
    drawPoster(canvasRef.current, {
      template,
      session,
      athlete: settings.athlete,
      badge,
      photo,
      zoom,
      posY,
      bw,
      showBrand,
      show,
      display: fontVar('--font-display', 'system-ui, sans-serif'),
      mono: fontVar('--font-numeric', 'ui-monospace, monospace'),
    })
  }, [template, session, settings.athlete, badge, photo, zoom, posY, bw, showBrand, show, fontsReady])

  const onFile = (file: File | undefined) => {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const img = new Image()
      img.onload = () => setPhoto(img)
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  }

  const toBlob = () => new Promise<Blob | null>((res) => canvasRef.current?.toBlob(res, 'image/png'))
  const fileName = `velox-${session ? getMode(session.modeId).id : 'poster'}-${Date.now()}.png`

  const download = async () => {
    if (isProLocked) {
      notify('PRO Template — Unlock VELOX PRO to export HD posters')
      return
    }
    const blob = await toBlob()
    if (!blob) return
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = fileName
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 2000)
    notify('Poster saved (1080×1920)')
  }

  const share = async () => {
    if (isProLocked) {
      notify('PRO Template — Unlock VELOX PRO to share HD posters')
      return
    }
    const blob = await toBlob()
    if (!blob) return
    const file = new File([blob], fileName, { type: 'image/png' })
    if (navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: 'VELOX', text: 'Beyond every limit. #VELOX' })
      } catch {}
    } else {
      download()
    }
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-5 px-4 pt-4 pb-28 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-start">
      <div className="flex flex-col gap-3 md:sticky md:top-32">
        <div className="relative mx-auto w-full max-w-xs overflow-hidden rounded-3xl border border-border bg-card shadow-[0_0_40px_-12px_var(--glow)]">
          <canvas
            ref={canvasRef}
            width={1080}
            height={1920}
            className="block aspect-[9/16] w-full"
            aria-label="Story poster preview"
            role="img"
          />
          {isProLocked && (
            <div className="absolute top-3 right-3 flex items-center gap-1 rounded-full border border-amber-400/50 bg-black/80 px-3 py-1 text-[11px] font-bold tracking-wider text-amber-300 backdrop-blur-md">
              <Crown className="size-3.5" aria-hidden />
              PRO PREVIEW
            </div>
          )}
        </div>

        <div className="mx-auto grid w-full max-w-xs grid-cols-2 gap-2">
          <button
            type="button"
            onClick={download}
            className={cn(
              'flex h-12 items-center justify-center gap-2 rounded-2xl text-sm font-bold',
              isProLocked
                ? 'border border-amber-400/40 bg-amber-400/15 text-amber-300'
                : 'bg-primary text-primary-foreground',
            )}
          >
            {isProLocked ? <Lock className="size-4" aria-hidden /> : <Download className="size-4" aria-hidden />}
            {isProLocked ? 'PRO Lock' : 'Download'}
          </button>
          <button
            type="button"
            onClick={share}
            className={cn(
              'flex h-12 items-center justify-center gap-2 rounded-2xl border text-sm font-bold',
              isProLocked
                ? 'border-amber-400/40 text-amber-300'
                : 'border-primary/50 text-primary',
            )}
          >
            <Share2 className="size-4" aria-hidden />
            Share
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <fieldset className="flex flex-col gap-2">
          <div className="mb-1 flex items-center justify-between">
            <legend className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Templates (16)
            </legend>
            <span className="text-[11px] font-medium text-muted-foreground">8 Free · 8 PRO</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {TEMPLATES.map((t) => {
              const selected = template === t.id
              const isPro = t.category === 'PRO'
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setTemplate(t.id)}
                  className={cn(
                    'flex h-14 flex-col justify-center rounded-2xl border px-3 text-left transition-colors',
                    selected
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-card text-card-foreground',
                  )}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="truncate text-xs font-bold">{t.name}</span>
                    {isPro ? (
                      <span
                        className={cn(
                          'inline-flex shrink-0 items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-extrabold',
                          selected
                            ? 'bg-black/25 text-primary-foreground'
                            : 'bg-amber-400/15 text-amber-400',
                        )}
                      >
                        <Lock className="size-2.5" aria-hidden />
                        PRO
                      </span>
                    ) : (
                      <span
                        className={cn(
                          'shrink-0 text-[10px] font-semibold uppercase',
                          selected ? 'text-primary-foreground/80' : 'text-muted-foreground',
                        )}
                      >
                        {t.tag}
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex items-center gap-1.5">
                    <span
                      className="size-2 rounded-full"
                      style={{ backgroundColor: t.accent }}
                      aria-hidden
                    />
                    <span
                      className={cn(
                        'text-[10px]',
                        selected ? 'text-primary-foreground/80' : 'text-muted-foreground',
                      )}
                    >
                      {isPro ? t.tag : 'Free'}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </fieldset>

        <div className="flex items-center justify-between rounded-2xl border border-border bg-card px-4 py-3">
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-card-foreground">VELOX Watermark</span>
            <span className="text-xs text-muted-foreground">Show logo & tagline on poster</span>
          </div>
          <input
            type="checkbox"
            checked={showBrand}
            onChange={(e) => setShowBrand(e.target.checked)}
            className="size-5 accent-primary"
            aria-label="Toggle VELOX watermark"
          />
        </div>

        <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Session
          <select
            value={session?.id ?? ''}
            onChange={(e) => setSelectedId(e.target.value)}
            className="h-11 rounded-2xl border border-border bg-card px-3 text-sm font-medium normal-case tracking-normal text-card-foreground"
          >
            {sessions.length === 0 && <option value="">No sessions — showing blank stats</option>}
            {sessions.length === 0 ? (
              <option value="">No sessions — showing blank stats</option>
            ) : null}
            {sessions.map((s) => (
              <option key={s.id} value={s.id}>
                {`${getMode(s.modeId).label} · ${s.distanceKm.toFixed(2)} km · ${fmtDate(s.startedAt)}${s.simulated ? ' (sim)' : ''}`}
              </option>
            ))}
          </select>
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Athlete name
            <input
              type="text"
              value={settings.athlete}
              onChange={(e) => updateSettings({ athlete: e.target.value.slice(0, 28) })}
              placeholder="Your name"
              className="h-11 rounded-2xl border border-border bg-card px-3 text-sm font-medium normal-case tracking-normal text-card-foreground"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Badge
            <input
              type="text"
              value={badge}
              onChange={(e) => setBadge(e.target.value.slice(0, 22))}
              className="h-11 rounded-2xl border border-border bg-card px-3 text-sm font-medium normal-case tracking-normal text-card-foreground"
            />
          </label>
        </div>

        <div className="flex flex-col gap-3 rounded-3xl border border-border bg-card p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-card-foreground">Background photo</span>
            <div className="flex gap-2">
              {photo && (
                <button
                  type="button"
                  onClick={() => setPhoto(null)}
                  className="flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground"
                  aria-label="Remove photo"
                >
                  <X className="size-4" aria-hidden />
                </button>
              )}
              <label className="flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-primary/50 px-3 text-xs font-semibold text-primary">
                <ImagePlus className="size-4" aria-hidden />
                Upload
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => onFile(e.target.files?.[0])}
                />
              </label>
            </div>
          </div>
          <label className="flex flex-col gap-1 text-xs text-muted-foreground">
            {`Zoom ${zoom.toFixed(2)}×`}
            <input
              type="range"
              min={1}
              max={2.5}
              step={0.05}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              disabled={!photo}
              className="accent-primary"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs text-muted-foreground">
            {`Vertical position ${posY}%`}
            <input
              type="range"
              min={0}
              max={100}
              value={posY}
              onChange={(e) => setPosY(Number(e.target.value))}
              disabled={!photo}
              className="accent-primary"
            />
          </label>
          <label className="flex items-center justify-between text-sm text-card-foreground">
            Black & white filter
            <input
              type="checkbox"
              checked={bw}
              onChange={(e) => setBw(e.target.checked)}
              disabled={!photo}
              className="size-5 accent-primary"
            />
          </label>
        </div>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Stats on poster
          </legend>
          <div className="flex flex-wrap gap-2">
            {STAT_KEYS.map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={show[k]}
                onClick={() => setShow((p) => ({ ...p, [k]: !p[k] }))}
                className={cn(
                  'h-9 rounded-full border px-3 text-xs font-semibold',
                  show[k]
                    ? 'border-primary bg-primary/15 text-primary'
                    : 'border-border text-muted-foreground',
                )}
              >
                {STAT_LABELS[k]}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
    </div>
  )
}
