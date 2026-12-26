// Shared geometry for the VELOX emblem (64×64 grid) so the SVG and canvas posters match exactly.
export const LOGO = {
  leftBlade: 'M4 10 H19.5 L31 43 V56 Z',
  rightBlade: 'M60 10 H44.5 L33 43 V56 Z',
  innerLeft: 'M12 10 H16 L29 46 V50 Z',
  innerRight: 'M52 10 H48 L35 46 V50 Z',
  arc: 'M5 41 C 16 26, 44 15, 59 21',
  core: { cx: 32, cy: 30, r: 3.4 },
}

export function drawLogo(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  const s = size / 64
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(s, s)

  const blade = ctx.createLinearGradient(0, 10, 0, 56)
  blade.addColorStop(0, '#00F0FF')
  blade.addColorStop(1, '#2563EB')
  ctx.shadowColor = 'rgba(0,240,255,0.55)'
  ctx.shadowBlur = 10 * s
  ctx.fillStyle = blade
  ctx.fill(new Path2D(LOGO.leftBlade))
  ctx.fill(new Path2D(LOGO.rightBlade))

  ctx.shadowBlur = 0
  ctx.fillStyle = 'rgba(5,8,15,0.55)'
  ctx.fill(new Path2D(LOGO.innerLeft))
  ctx.fill(new Path2D(LOGO.innerRight))

  const arc = ctx.createLinearGradient(5, 0, 59, 0)
  arc.addColorStop(0, '#00F0FF')
  arc.addColorStop(1, '#9333EA')
  ctx.strokeStyle = arc
  ctx.lineWidth = 2.6
  ctx.lineCap = 'round'
  ctx.shadowColor = 'rgba(147,51,234,0.8)'
  ctx.shadowBlur = 8 * s
  ctx.stroke(new Path2D(LOGO.arc))

  ctx.shadowColor = 'rgba(255,255,255,0.95)'
  ctx.shadowBlur = 16 * s
  ctx.fillStyle = '#FFFFFF'
  ctx.beginPath()
  ctx.arc(LOGO.core.cx, LOGO.core.cy, LOGO.core.r, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}
