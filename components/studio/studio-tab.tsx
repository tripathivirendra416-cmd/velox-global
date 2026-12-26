use client'

import { useEffect, useRef, useState } from 'react'
import { Download, ImagePlus, Share2, X } from 'lucide-react'
import { useApp } from '@/components/velox-provider'
import { fmtDate } from '@/lib/format'
import { getMode } from '@/lib/modes'
import { drawPoster, STAT_KEYS, STAT_LABELS, type PosterOptions, type StatKey } from '@/lib/poster'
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
  const [show, setShow] = useState(DEFAULT_SHOW)
  const [fontsReady, setFontsReady] = useState(false)

  useEffect(() => {
    if (posterId) setSelectedId(posterId)
  }, [posterId])

  useEffect(() => {
    document.fonts.ready.then(() => setFontsReady(true))
  }, [])

  const session = sessions.find((s) => s.id === selectedId) ?? sessions[0] ?? null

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
      show,
      display: fontVar('--font-display', 'system-ui, sans-serif'),
      mono: fontVar('--font-numeric', 'ui-monospace, monospace'),
    })
 
