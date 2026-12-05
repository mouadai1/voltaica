import { useEffect, useMemo, useRef, useState } from 'react'
import { Readout, Segmented, Slider } from '../ui/Control'
import { begin, curve, grid, marker, ticks, vline } from '../../lib/plot'
import type { Frame } from '../../lib/plot'

type View = 'angle' | 'area'

/* A generator on an infinite bus, classical model (constant EMF behind
   transient reactance, no damping, no governor). A fault changes the
   power–angle curve from Pmax·sin δ (pre-fault) to P2·sin δ (during) and,
   once cleared, to P3·sin δ (post-fault: one line lost). The swing equation
   (2H/ωs) δ'' = Pm − Pe is integrated with RK4; the equal-area criterion
   gives the critical clearing angle in closed form for comparison.
   Defaults match ps-10: Pm 0.8, Pmax 2.0, during 0, post 1.6, H 5 s, 50 Hz. */

const F = 50, WS = 2 * Math.PI * F
const PMAX1 = 2.0

function simulate(Pm: number, H: number, P2: number, P3: number, tc: number, T = 3) {
  const d0 = Math.asin(Math.min(1, Pm / PMAX1))
  const k = WS / (2 * H)
  const f = (t: number, d: number, w: number): [number, number] => {
    const Pmax = t < tc ? P2 : P3
    return [w, k * (Pm - Pmax * Math.sin(d))]
  }
  const dt = 0.001
  let d = d0, w = 0, t = 0
  const pts: [number, number][] = [[0, d]]
  let dPeak = d, lost = false, dClear = d0
  while (t < T) {
    if (t < tc && t + dt >= tc) dClear = d
    const [a1, b1] = f(t, d, w)
    const [a2, b2] = f(t + dt / 2, d + a1 * dt / 2, w + b1 * dt / 2)
    const [a3, b3] = f(t + dt / 2, d + a2 * dt / 2, w + b2 * dt / 2)
    const [a4, b4] = f(t + dt, d + a3 * dt, w + b3 * dt)
    d += (dt / 6) * (a1 + 2 * a2 + 2 * a3 + a4)
    w += (dt / 6) * (b1 + 2 * b2 + 2 * b3 + b4)
    t += dt
    if (Math.round(t / dt) % 5 === 0) pts.push([t, d])
    if (d > dPeak) dPeak = d
    if (d > Math.PI * 1.25) { lost = true; break }
  }
  if (tc >= T) dClear = d
  return { d0, pts, dPeak, lost, dClear }
}

/* Equal-area critical clearing angle for during-fault P2 < Pm. */
function critical(Pm: number, P2: number, P3: number, H: number) {
  const d0 = Math.asin(Math.min(1, Pm / PMAX1))
  if (Pm >= P3) return null
  const dmax = Math.PI - Math.asin(Pm / P3)
  const c = (Pm * (dmax - d0) + P3 * Math.cos(dmax) - P2 * Math.cos(d0)) / (P3 - P2)
  if (c > 1 || c < -1) return null
  const dc = Math.acos(c)
  // time to reach dc during the fault (numerical; exact when P2 = 0)
  const k = WS / (2 * H)
  let d = d0, w = 0, t = 0
  const dt = 0.0005
  while (d < dc && t < 5) {
    const acc = k * (Pm - P2 * Math.sin(d))
    w += acc * dt; d += w * dt; t += dt
    if (acc <= 0 && w <= 0) return { dc, dmax, tc: Infinity }
  }
  return { dc, dmax, tc: t }
}

const deg = (r: number) => (r * 180) / Math.PI

function shade(f: Frame, pts: [number, number][], base: number, fill: string) {
  if (pts.length < 2) return
  const { ctx, X, Y } = f
  ctx.save(); ctx.beginPath()
  ctx.moveTo(X(pts[0][0]), Y(base))
  for (const [x, y] of pts) ctx.lineTo(X(x), Y(y))
  ctx.lineTo(X(pts[pts.length - 1][0]), Y(base))
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.restore()
}

export function SwingLab() {
  const [tcMs, setTcMs] = useState(200)
  const [Pm, setPm] = useState(0.8)
  const [H, setH] = useState(5)
  const [P2, setP2] = useState(0)
  const [P3, setP3] = useState(1.6)
  const [view, setView] = useState<View>('angle')
  const cv = useRef<HTMLCanvasElement>(null)

  const tc = tcMs / 1000
  const run = useMemo(() => simulate(Pm, H, P2, P3, tc), [Pm, H, P2, P3, tc])
  const crit = useMemo(() => critical(Pm, P2, P3, H), [Pm, P2, P3, H])

  useEffect(() => {
    const el = cv.current; if (!el) return
    if (view === 'angle') {
      const yMax = 200
      const f = begin(el, { x0: 0, x1: 3, y0: 0, y1: yMax, padL: 46 })
      grid(f, { xTicks: ticks(0, 3, 6), yTicks: ticks(0, yMax, 4), xFmt: v => v.toFixed(1), yFmt: v => v.toFixed(0), xLabel: 'time  [s]', yLabel: 'rotor angle δ  [°]' })
      vline(f, Math.min(tc, 3), '#fbbf24', 'cleared')
      if (crit && isFinite(crit.tc) && crit.tc < 3) vline(f, crit.tc, '#f472b6', 'critical')
      curve(f, run.pts.map(([t, d]) => [t, Math.min(deg(d), yMax)]), { colour: run.lost ? '#f87171' : '#38bdf8', width: 2.4 })
    } else {
      const f = begin(el, { x0: 0, x1: 180, y0: 0, y1: 2.2, padL: 46 })
      grid(f, { xTicks: ticks(0, 180, 6), yTicks: ticks(0, 2.2, 4), xFmt: v => v.toFixed(0), yFmt: v => v.toFixed(1), xLabel: 'δ  [°]', yLabel: 'electrical power  [pu]' })
      const pc = (P: number) => Array.from({ length: 181 }, (_, i) => [i, P * Math.sin((i * Math.PI) / 180)] as [number, number])
      const dc = Math.min(deg(run.dClear), 180), d0 = deg(run.d0)
      // accelerating area: between Pm and the during-fault curve, d0 → δ at clearing
      const acc: [number, number][] = []
      for (let x = d0; x <= dc; x += 0.5) acc.push([x, P2 * Math.sin((x * Math.PI) / 180)])
      shade(f, acc, Pm, 'rgba(248,113,113,0.28)')
      // decelerating area actually used: post-fault curve above Pm, clearing → peak
      const dp = Math.min(deg(run.dPeak), 180), dec: [number, number][] = []
      for (let x = dc; x <= dp; x += 0.5) dec.push([x, Math.max(Pm, P3 * Math.sin((x * Math.PI) / 180))])
      shade(f, dec, Pm, 'rgba(52,211,153,0.28)')
      curve(f, pc(PMAX1), { colour: '#64748b', width: 1.4, dash: [4, 4] })
      curve(f, pc(P2), { colour: '#f87171', width: 1.6 })
      curve(f, pc(P3), { colour: '#34d399', width: 2 })
      curve(f, [[0, Pm], [180, Pm]], { colour: '#fbbf24', width: 1.6 })
      marker(f, d0, Pm, '#38bdf8', 'δ₀')
      if (crit) vline(f, deg(crit.dc), '#f472b6', 'δ_crit')
      vline(f, dc, '#fbbf24', 'cleared')
    }
  }, [run, crit, view, Pm, P2, P3, tc])

  const status = run.lost ? 'LOSS OF SYNCHRONISM — pole slip' : `stable · peak swing ${deg(run.dPeak).toFixed(0)}°`
  return (
    <div className="sim">
      <div className="sim-stage sim-stage-tall">
        <div className="row gap-2 wrap" style={{ marginBottom: '.7rem' }}>
          <Segmented<View> value={view} onChange={setView} options={[{ id: 'angle', label: 'Rotor angle vs time' }, { id: 'area', label: 'Equal areas' }]} />
          <span className={`chip mono ${run.lost ? 'chip-warn' : ''}`}>{status}</span>
        </div>
        <canvas ref={cv} className="sim-plot" style={{ height: 260 }} />
        <p className="tiny dim" style={{ margin: '.4rem 0 0' }}>
          {view === 'angle'
            ? 'Classical model, no damping: a stable swing oscillates indefinitely. Red trace: the machine has slipped a pole.'
            : 'Grey dashed: pre-fault. Red: during fault. Green: post-fault. Red area accelerates the rotor; green area brakes it. Stable if green can match red before the post-fault curve falls back to Pm.'}
        </p>
      </div>
      <div className="sim-panel">
        <Slider label="Fault clearing time" value={tcMs} min={20} max={600} step={5} unit=" ms" onChange={setTcMs} format={v => v.toFixed(0)} />
        <Slider label="Mechanical power Pm" value={Pm} min={0.2} max={1.4} step={0.05} unit=" pu" onChange={setPm} format={v => v.toFixed(2)} />
        <Slider label="Inertia constant H" value={H} min={1} max={10} step={0.5} unit=" s" onChange={setH} format={v => v.toFixed(1)} />
        <Slider label="Pmax during fault" value={P2} min={0} max={1.0} step={0.05} unit=" pu" onChange={setP2} format={v => v.toFixed(2)} />
        <Slider label="Pmax after clearing" value={P3} min={0.8} max={2.0} step={0.05} unit=" pu" onChange={setP3} format={v => v.toFixed(2)} />
        <div className="readouts">
          <Readout label="initial angle δ₀" value={deg(run.d0).toFixed(1)} unit="°" tone="var(--flux)" />
          <Readout label="critical angle" value={crit ? deg(crit.dc).toFixed(1) : '—'} unit="°" tone="var(--plasma)" />
          <Readout label="critical time" value={crit && isFinite(crit.tc) ? (crit.tc * 1000).toFixed(0) : '—'} unit=" ms" tone="var(--plasma)" />
          <Readout label="angle at clearing" value={deg(run.dClear).toFixed(1)} unit="°" tone="var(--arc)" />
          <Readout label="peak angle" value={run.lost ? '>180' : deg(run.dPeak).toFixed(1)} unit="°" tone={run.lost ? 'var(--ember)' : 'var(--flux)'} />
        </div>
      </div>
    </div>
  )
}
