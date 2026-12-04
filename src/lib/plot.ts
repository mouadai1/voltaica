/** Minimal canvas plotting helpers shared by the simulations.
 *  Deliberately not a charting library: these plots are instruments,
 *  with fixed axes and a measurement cursor, not presentation graphics. */

export interface Axes {
  x0: number; x1: number; y0: number; y1: number
  padL?: number; padR?: number; padT?: number; padB?: number
}

export interface Frame {
  ctx: CanvasRenderingContext2D
  w: number; h: number
  ax: Required<Axes>
  X: (x: number) => number
  Y: (y: number) => number
}

export function begin(canvas: HTMLCanvasElement, axes: Axes): Frame {
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const w = canvas.clientWidth, h = canvas.clientHeight
  if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
    canvas.width = Math.max(1, Math.round(w * dpr))
    canvas.height = Math.max(1, Math.round(h * dpr))
  }
  const ctx = canvas.getContext('2d')!
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, w, h)
  const ax = { padL: 48, padR: 14, padT: 12, padB: 28, ...axes } as Required<Axes>
  const X = (x: number) => ax.padL + ((x - ax.x0) / (ax.x1 - ax.x0)) * (w - ax.padL - ax.padR)
  const Y = (y: number) => ax.padT + (1 - (y - ax.y0) / (ax.y1 - ax.y0)) * (h - ax.padT - ax.padB)
  return { ctx, w, h, ax, X, Y }
}

export function grid(f: Frame, opts: { xTicks: number[]; yTicks: number[]; xFmt?: (v: number) => string; yFmt?: (v: number) => string; xLabel?: string; yLabel?: string }) {
  const { ctx, w, h, ax, X, Y } = f
  ctx.save()
  ctx.font = '10px ui-monospace, monospace'
  ctx.strokeStyle = '#172034'
  // plot frame
  ctx.strokeStyle = '#1c2740'
  ctx.lineWidth = 1
  ctx.strokeRect(ax.padL, ax.padT, w - ax.padL - ax.padR, h - ax.padT - ax.padB)
  // gridlines
  ctx.textAlign = 'right'; ctx.textBaseline = 'middle'
  for (const t of opts.yTicks) {
    const y = Y(t)
    ctx.strokeStyle = Math.abs(t) < 1e-12 ? '#283552' : '#141d2f'
    ctx.beginPath(); ctx.moveTo(ax.padL, y); ctx.lineTo(w - ax.padR, y); ctx.stroke()
    ctx.fillStyle = '#566279'
    ctx.fillText(opts.yFmt ? opts.yFmt(t) : String(t), ax.padL - 6, y)
  }
  ctx.textAlign = 'center'; ctx.textBaseline = 'top'
  for (const t of opts.xTicks) {
    const x = X(t)
    ctx.strokeStyle = '#141d2f'
    ctx.beginPath(); ctx.moveTo(x, ax.padT); ctx.lineTo(x, h - ax.padB); ctx.stroke()
    ctx.fillStyle = '#566279'
    ctx.fillText(opts.xFmt ? opts.xFmt(t) : String(t), x, h - ax.padB + 6)
  }
  if (opts.xLabel) {
    ctx.fillStyle = '#7b8aa6'; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom'
    ctx.fillText(opts.xLabel, w - ax.padR, h - 2)
  }
  if (opts.yLabel) {
    ctx.save(); ctx.translate(10, ax.padT + 2)
    ctx.fillStyle = '#7b8aa6'; ctx.textAlign = 'left'; ctx.textBaseline = 'top'
    ctx.fillText(opts.yLabel, 0, 0); ctx.restore()
  }
  ctx.restore()
}

export function curve(
  f: Frame, pts: [number, number][],
  o: { colour: string; width?: number; dash?: number[]; fill?: string } = { colour: '#38bdf8' },
) {
  if (pts.length < 2) return
  const { ctx, X, Y } = f
  ctx.save()
  ctx.lineJoin = 'round'; ctx.lineCap = 'round'
  if (o.fill) {
    ctx.beginPath()
    ctx.moveTo(X(pts[0][0]), Y(0))
    for (const [x, y] of pts) ctx.lineTo(X(x), Y(y))
    ctx.lineTo(X(pts[pts.length - 1][0]), Y(0))
    ctx.closePath(); ctx.fillStyle = o.fill; ctx.fill()
  }
  ctx.beginPath()
  ctx.moveTo(X(pts[0][0]), Y(pts[0][1]))
  for (const [x, y] of pts) ctx.lineTo(X(x), Y(y))
  ctx.strokeStyle = o.colour
  ctx.lineWidth = o.width ?? 2
  if (o.dash) ctx.setLineDash(o.dash)
  ctx.shadowColor = o.colour; ctx.shadowBlur = 8
  ctx.stroke()
  ctx.restore()
}

export function marker(f: Frame, x: number, y: number, colour: string, label?: string) {
  const { ctx, X, Y } = f
  ctx.save()
  ctx.beginPath(); ctx.arc(X(x), Y(y), 3.5, 0, Math.PI * 2)
  ctx.fillStyle = colour; ctx.shadowColor = colour; ctx.shadowBlur = 10; ctx.fill()
  if (label) {
    ctx.shadowBlur = 0; ctx.fillStyle = '#aebad2'
    ctx.font = '10px ui-monospace, monospace'
    ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'
    ctx.fillText(label, X(x) + 6, Y(y) - 4)
  }
  ctx.restore()
}

export function vline(f: Frame, x: number, colour: string, label?: string) {
  const { ctx, h, ax, X } = f
  ctx.save()
  ctx.beginPath(); ctx.moveTo(X(x), ax.padT); ctx.lineTo(X(x), h - ax.padB)
  ctx.strokeStyle = colour; ctx.setLineDash([3, 4]); ctx.lineWidth = 1; ctx.stroke()
  if (label) {
    ctx.setLineDash([])
    ctx.fillStyle = colour; ctx.font = '10px ui-monospace, monospace'
    ctx.textAlign = 'left'; ctx.textBaseline = 'top'
    ctx.fillText(label, X(x) + 4, ax.padT + 2)
  }
  ctx.restore()
}

export function ticks(a: number, b: number, n: number): number[] {
  const out: number[] = []
  for (let i = 0; i <= n; i++) out.push(a + (b - a) * (i / n))
  return out
}
