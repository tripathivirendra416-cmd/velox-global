'use client'

import 'leaflet/dist/leaflet.css'
import { useEffect, useRef, useState } from 'react'
import type * as Leaflet from 'leaflet'

const TILES = {
  dark: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
  light: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
}

interface Props {
  route: [number, number][]
  routeLength: number
  theme: 'dark' | 'light'
  className?: string
}

export function RouteMap({ route, routeLength, theme, className }: Props) {
  const el = useRef<HTMLDivElement>(null)
  const refs = useRef<{
    L: typeof Leaflet
    map: Leaflet.Map
    tiles: Leaflet.TileLayer
    glow: Leaflet.Polyline
    line: Leaflet.Polyline
    head: Leaflet.CircleMarker
  } | null>(null)
  const [ready, setReady] = useState(false)
  const initial = useRef({ route, theme })

  useEffect(() => {
    let cancelled = false
    let map: Leaflet.Map | null = null
    import('leaflet').then((mod) => {
      const L = mod.default ?? mod
      if (cancelled || !el.current) return
      const { route: r, theme: th } = initial.current
      map = L.map(el.current, { zoomControl: false, attributionControl: true })
      const last = r[r.length - 1]
      map.setView(last ?? [22.5, 79], last ? 16 : 4)
      const tiles = L.tileLayer(TILES[th], {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap &copy; CARTO',
      }).addTo(map)
      const glow = L.polyline(r, { color: '#00F0FF', weight: 14, opacity: 0.18, lineCap: 'round' }).addTo(map)
      const line = L.polyline(r, { color: '#00F0FF', weight: 4, opacity: 1, lineCap: 'round' }).addTo(map)
      const head = L.circleMarker(last ?? [0, 0], {
        radius: 7,
        color: '#FFFFFF',
        weight: 3,
        fillColor: '#00F0FF',
        fillOpacity: 1,
        opacity: last ? 1 : 0,
        fill: !!last,
      }).addTo(map)
      refs.current = { L, map, tiles, glow, line, head }
      setReady(true)
    })
    return () => {
      cancelled = true
      map?.remove()
      refs.current = null
    }
  }, [])

  useEffect(() => {
    const r = refs.current
    if (!r) return
    r.glow.setLatLngs(route)
    r.line.setLatLngs(route)
    const last = route[route.length - 1]
    if (last) {
      r.head.setLatLng(last)
      r.head.setStyle({ opacity: 1, fill: true })
      if (r.map.getZoom() < 14) r.map.setView(last, 16)
      else r.map.panTo(last, { animate: true })
    }
    // routeLength drives updates because the route array is mutated in place by the tracker.
  }, [route, routeLength, ready])

  useEffect(() => {
    refs.current?.tiles.setUrl(TILES[theme])
  }, [theme, ready])

  return <div ref={el} className={className} role="img" aria-label="Live route map" />
}
