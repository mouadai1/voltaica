import { useEffect, useMemo, useRef, useState } from 'react'
import { Readout, Segmented, Slider } from '../ui/Control'
import { begin, curve, grid, marker, ticks, vline } from '../../lib/plot'

type Load = 'fan' | 'constant'

/* An induction motor on the bench: per-phase equivalent circuit with the
   stator reduced to its Thevenin equivalent, torque from the air-gap power.
   Four-pole, 400 V line (230 V phase) at 50 Hz. Reactances scale with
   frequency; with "V/f" on, the voltage scales with frequency too, as a
   variable-frequency drive does. The operating point is where the motor
   curve meets the load curve on the stable side of breakdown. */

const P = 4
const R1 = 0.3, X1_50 = 0.8, X2_50 = 0.8, XM_50 = 25

function model(V: number, f: number, R2: number) {
  const k = f / 50
  const X1 = X1_50 * k, X2 = X2_50 * k, Xm = XM_50 * k
  const ws = (4 * Math.PI * f) / P
  // Thevenin of the stator seen from the rotor: jXm || (R1 + jX1)
  const den = R1 * R1 + (X1 + Xm) ** 2
  const Vth = V * Xm / Math.sqrt(den)
  const Rth = (Xm * Xm * R1) / den
  const Xth = (Xm * (R1 * R1 + X1 * (X1 + Xm))) / den
  const T = (s: number) => {
    const r = R2 / Math.max(s, 1e-6)
    return (3 * Vth * Vth * r) / (ws * ((Rth + r) ** 2 + (Xth + X2) ** 2))
  }
  const I = (s: number) => {
    // full circuit: Z1 + jXm || (R2/s + jX2)
    const r = R2 / Math.max(s, 1e-6)
    const zr = { re: r, im: X2 }
    const zm = { re: 0, im: Xm }
    const num = mul(zm, zr), sum = { re: zr.re + zm.re, im: zr.im + zm.im }
    const par = div(num, sum)
    const z = { re: R1 + par.re, im: X1 + par.im }
    return V / Math.hypot(z.re, z.im)
  }
  const Zx = Math.sqrt(Rth * Rth + (Xth + X2) ** 2)
  const sMax = R2 / Zx
  const Tmax = (3 * Vth * Vth) / (2 * ws * (Rth + Zx))
  return { ws, ns: (120 * f) / P, T, I, sMax, Tmax }
}
const mul = (a: { re: number; im: number }, b: { re: number; im: number }) => ({ re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re })
const div = (a: { re: number; im: number }, b: { re: number; im: number }) => { const d = b.re * b.re + b.im * b.im; return { re: (a.re * b.re + a.im * b.im) / d, im: (a.im * b.re - a.re * b.im) / d } }

export function TorqueLab() {
  const [R2, setR2] = useState(0.3)
  const [volt, setVolt] = useState(100)    // % of rated
  const [freq, setFreq] = useState(50)
  const [vf, setVf] = useState(true)
  const [load, setLoad] = useState<Load>('fan')
  const [TL, setTL] = useState(90)         // load torque at 1500 rpm, N·m
  const cv = useRef<HTMLCanvasElement>(null)

  const V = 230 * (volt / 100) * (vf ? freq / 50 : 1)
  const m = useMemo(() => model(V, freq, R2), [V, freq, R2])
  const loadT = (n: number) => (load === 'fan' ? TL * (Math.max(n, 0) / 1500) ** 2 : TL)

  // Operating point: bisection on the stable branch, s in (0, sMax].
  const op = useMemo(() => {
    const g = (s: number) => m.T(s) - loadT(m.ns * (1 - s))
    const hi = Math.min(1, m.sMax)
    if (g(hi) < 0) return null // load exceeds breakdown torque: stalls
    let a = 1e-5, b = hi
    for (let i = 0; i < 60; i++) { const c = (a + b) / 2; if (g(c) > 0) b = c; else a = c }
    const s = (a + b) / 2
    return { s, n: m.ns * (1 - s), T: m.T(s), I: m.I(s) }
  }, [m, TL, load])

  const Tstart = m.T(1), Istart = m.I(1)
  const eff = op ? (1 - op.s) * (op.T * m.ws) / (op.T * m.ws + 3 * op.I * op.I * R1) : 0

  useEffect(() => {
    const el = cv.current; if (!el) return
    const nMax = 1800
    const yMax = Math.max(300, m.Tmax * 1.15, Tstart * 1.15)
    const f = begin(el, { x0: 0, x1: nMax, y0: 0, y1: yMax, padL: 46 })
    grid(f, { xTicks: ticks(0, nMax, 6), yTicks: ticks(0, yMax, 4), xFmt: v => v.toFixed(0), yFmt: v => v.toFixed(0), xLabel: 'speed  [rpm]', yLabel: 'torque  [N·m]' })
    const pts: [number, number][] = [], lp: [number, number][] = [], ip: [number, number][] = []
    const Iscale = yMax / Math.max(Istart * 1.1, 1)
    for (let i = 0; i <= 400; i++) {
      const n = (i / 400) * Math.min(m.ns * 0.9995, nMax)
      const s = 1 - n / m.ns
      pts.push([n, m.T(s)])
      ip.push([n, m.I(s) * Iscale])
    }
    for (let i = 0; i <= 100; i++) { const n = (i / 100) * nMax; lp.push([n, loadT(n)]) }
    curve(f, ip, { colour: '#64748b', width: 1.2, dash: [4, 4] })
    curve(f, lp, { colour: '#fbbf24', width: 1.8 })
    curve(f, pts, { colour: '#f472b6', width: 2.6, fill: 'rgba(244,114,182,0.07)' })
    vline(f, m.ns, '#34d399', 'nₛ')
    marker(f, m.ns * (1 - m.sMax), m.Tmax, '#f472b6', 'breakdown')
    if (op) marker(f, op.n, op.T, '#38bdf8', 'running')
  }, [m, op, TL, load, Tstart, Istart])

  return (
    <div className="sim">
      <div className="sim-stage sim-stage-tall">
        <div className="row gap-2 wrap" style={{ marginBottom: '.7rem' }}>
          <Segmented<Load> value={load} onChange={setLoad} options={[{ id: 'fan', label: 'Fan load (T ∝ n²)' }, { id: 'constant', label: 'Constant torque' }]} />
          <Segmented<'vf' | 'fixed'> value={vf ? 'vf' : 'fixed'} onChange={v => setVf(v === 'vf')} options={[{ id: 'vf', label: 'V/f drive' }, { id: 'fixed', label: 'Fixed voltage' }]} />
          <span className={`chip mono ${op ? '' : 'chip-warn'}`}>{op ? `running · s = ${(op.s * 100).toFixed(1)} %` : 'STALLED — load exceeds breakdown torque'}</span>
        </div>
        <canvas ref={cv} className="sim-plot" style={{ height: 260 }} />
        <p className="tiny dim" style={{ margin: '.4rem 0 0' }}>Pink: motor torque. Yellow: load. Dashed grey: stator current (scaled). Four-pole, 400 V, per-phase model.</p>
      </div>
      <div className="sim-panel">
        <Slider label="Rotor resistance R₂′" value={R2} min={0.1} max={2} step={0.05} unit=" Ω" onChange={setR2} format={v => v.toFixed(2)} />
        <Slider label="Supply voltage" value={volt} min={60} max={110} step={1} unit=" %" onChange={setVolt} format={v => v.toFixed(0)} />
        <Slider label="Frequency" value={freq} min={10} max={60} step={1} unit=" Hz" onChange={setFreq} format={v => v.toFixed(0)} />
        <Slider label="Load torque at 1500 rpm" value={TL} min={0} max={320} step={5} unit=" N·m" onChange={setTL} format={v => v.toFixed(0)} />
        <div className="readouts">
          <Readout label="speed" value={op ? op.n.toFixed(0) : '0'} unit=" rpm" tone="var(--flux)" />
          <Readout label="current" value={op ? op.I.toFixed(1) : Istart.toFixed(1)} unit=" A" tone="var(--ember)" />
          <Readout label="breakdown" value={m.Tmax.toFixed(0)} unit=" N·m" tone="var(--plasma)" />
          <Readout label="start torque" value={Tstart.toFixed(0)} unit=" N·m" tone="var(--arc)" />
          <Readout label="start current" value={Istart.toFixed(0)} unit=" A" tone="var(--ember)" />
          <Readout label="η (rotor+stator Cu)" value={op ? (eff * 100).toFixed(1) : '—'} unit=" %" tone="var(--flux)" />
        </div>
      </div>
    </div>
  )
}
