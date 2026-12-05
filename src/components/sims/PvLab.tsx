import { useEffect, useMemo, useRef, useState } from 'react'
import { Readout, Segmented, Slider } from '../ui/Control'
import { begin, curve, grid, marker, ticks, vline } from '../../lib/plot'

type View = 'iv' | 'pv'

/* A 72-cell crystalline-silicon module from the single-diode model, as
   three substrings of 24 cells, each with its own bypass diode. Reference
   (STC, 1000 W/m², 25 °C): Isc 13.2 A, Voc 49.4 V, n = 1.1, Rs 0.25 Ω,
   Rsh 400 Ω for the module (split equally across substrings). I0 follows
   the T³·exp(−Eg/nkT) law; Iph scales with irradiance and +0.05 %/K.
   Substring 3 can be shaded. Optionally a perturb-and-observe tracker walks
   the P–V curve from a starting voltage, as ren-04 describes. */

const K = 1.380649e-23, Q = 1.602176634e-19, EG = 1.12
const NS = 72, SUB = 3, NSUB = NS / SUB
const ISC = 13.2, VOC = 49.4, N = 1.1, RS = 0.25, RSH = 400, ALPHA = 0.0005
const AREA = 72 * 0.0331 // m², cell area
const T0 = 298.15
const VT0 = (K * T0) / Q
const I0REF = ISC / (Math.exp(VOC / (NS * N * VT0)) - 1)

function i0(T: number) {
  return I0REF * (T / T0) ** 3 * Math.exp(((Q * EG) / (N * K)) * (1 / T0 - 1 / T))
}

/* Voltage of one substring carrying current I (bisection; bypass at −0.5 V). */
function vSub(I: number, Iph: number, I0: number, T: number) {
  const a = NSUB * N * (K * T) / Q, rs = RS / SUB, rsh = RSH / SUB
  const f = (V: number) => Iph - I0 * (Math.exp((V + I * rs) / a) - 1) - (V + I * rs) / rsh - I
  let lo = -30, hi = VOC / SUB + 5
  if (f(lo) < 0) return -0.5
  for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m }
  return Math.max((lo + hi) / 2, -0.5)
}

function moduleCurve(G: number, Tc: number, shade: number) {
  const T = Tc + 273.15
  const I0 = i0(T)
  const base = ISC * (G / 1000) * (1 + ALPHA * (Tc - 25))
  const iph = [base, base, base * shade]
  const iMax = Math.max(...iph) * 1.0005
  const vOf = (I: number) => { let V = 0; for (let s = 0; s < SUB; s++) V += vSub(I, iph[s], I0, T); return V }
  // Module short-circuit current: V(I) = 0, by bisection.
  let lo = 0, hi = iMax
  for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2; if (vOf(m) > 0) lo = m; else hi = m }
  const iSc = lo
  const pts: { V: number; I: number; P: number }[] = []
  // Uniform in current, plus a dense set just below Isc where the knee is steep.
  const currents: number[] = []
  for (let k = 0; k <= 300; k++) currents.push((k / 300) * iSc)
  for (let k = 1; k <= 60; k++) currents.push(iSc * (1 - 0.06 * (k / 60) ** 2))
  for (const I of currents) {
    const V = vOf(I)
    if (V >= 0) pts.push({ V, I, P: V * I })
  }
  pts.push({ V: 0, I: iSc, P: 0 })
  pts.sort((a, b) => a.V - b.V)
  return pts
}

function pAt(pts: { V: number; P: number }[], V: number) {
  if (V <= pts[0].V) return pts[0].P
  for (let k = 1; k < pts.length; k++) {
    if (pts[k].V >= V) {
      const a = pts[k - 1], b = pts[k], t = (V - a.V) / Math.max(b.V - a.V, 1e-9)
      return a.P + t * (b.P - a.P)
    }
  }
  return 0
}

export function PvLab() {
  const [G, setG] = useState(1000)
  const [Tc, setTc] = useState(25)
  const [shade, setShade] = useState(100) // % irradiance on substring 3
  const [view, setView] = useState<View>('pv')
  const [track, setTrack] = useState(false)
  const [step, setStep] = useState(1.0)
  const [v0, setV0] = useState(40)
  const cv = useRef<HTMLCanvasElement>(null)

  const pts = useMemo(() => moduleCurve(G, Tc, shade / 100), [G, Tc, shade])
  const mpp = useMemo(() => pts.reduce((m, p) => (p.P > m.P ? p : m), pts[0]), [pts])
  const voc = pts[pts.length - 1]?.V ?? 0
  const isc = pts[0]?.I ?? 0
  const ff = mpp.P / Math.max(voc * isc, 1e-9)

  // Perturb and observe from v0 with fixed step; 60 iterations.
  const po = useMemo(() => {
    if (!track) return null
    const path: [number, number][] = []
    let V = v0, dir = 1, P = pAt(pts, V)
    path.push([V, P])
    for (let k = 0; k < 60; k++) {
      const Vn = Math.min(Math.max(V + dir * step, 0), voc)
      const Pn = pAt(pts, Vn)
      if (Pn < P) dir = -dir
      V = Vn; P = Pn; path.push([V, P])
    }
    const tail = path.slice(-10)
    const avg = tail.reduce((s, p) => s + p[1], 0) / tail.length
    return { path, avg, V }
  }, [track, pts, step, v0, voc])

  useEffect(() => {
    const el = cv.current; if (!el) return
    const xMax = 55
    if (view === 'iv') {
      const yMax = 15
      const f = begin(el, { x0: 0, x1: xMax, y0: 0, y1: yMax, padL: 44 })
      grid(f, { xTicks: ticks(0, 50, 5), yTicks: ticks(0, yMax, 3), xFmt: v => v.toFixed(0), yFmt: v => v.toFixed(0), xLabel: 'module voltage  [V]', yLabel: 'current  [A]' })
      curve(f, pts.map(p => [p.V, p.I] as [number, number]), { colour: '#fbbf24', width: 2.4, fill: 'rgba(251,191,36,0.07)' })
      marker(f, mpp.V, mpp.I, '#34d399', 'MPP')
    } else {
      const yMax = 600
      const f = begin(el, { x0: 0, x1: xMax, y0: 0, y1: yMax, padL: 44 })
      grid(f, { xTicks: ticks(0, 50, 5), yTicks: ticks(0, yMax, 3), xFmt: v => v.toFixed(0), yFmt: v => v.toFixed(0), xLabel: 'module voltage  [V]', yLabel: 'power  [W]' })
      curve(f, pts.map(p => [p.V, p.P] as [number, number]), { colour: '#f472b6', width: 2.4, fill: 'rgba(244,114,182,0.07)' })
      marker(f, mpp.V, mpp.P, '#34d399', 'global MPP')
      if (po) {
        curve(f, po.path, { colour: '#38bdf8', width: 1, dash: [2, 3] })
        vline(f, v0, '#64748b', 'start')
        marker(f, po.V, pAt(pts, po.V), '#38bdf8', 'P&O')
      }
    }
  }, [pts, mpp, view, po, v0])

  const eff = (mpp.P / Math.max(G * AREA, 1e-9)) * 100
  return (
    <div className="sim">
      <div className="sim-stage sim-stage-tall">
        <div className="row gap-2 wrap" style={{ marginBottom: '.7rem' }}>
          <Segmented<View> value={view} onChange={setView} options={[{ id: 'pv', label: 'P–V' }, { id: 'iv', label: 'I–V' }]} />
          <Segmented<'off' | 'on'> value={track ? 'on' : 'off'} onChange={v => setTrack(v === 'on')} options={[{ id: 'off', label: 'Tracker off' }, { id: 'on', label: 'P&O tracker' }]} />
          {po && <span className={`chip mono ${po.avg < mpp.P * 0.95 ? 'chip-warn' : ''}`}>{`tracking ${((po.avg / mpp.P) * 100).toFixed(1)} % of global MPP`}</span>}
        </div>
        <canvas ref={cv} className="sim-plot" style={{ height: 260 }} />
        <p className="tiny dim" style={{ margin: '.4rem 0 0' }}>72 cells in three bypassed substrings; single-diode model. Shading substring 3 makes its bypass diode conduct and puts a second hump on the P–V curve.</p>
      </div>
      <div className="sim-panel">
        <Slider label="Irradiance" value={G} min={100} max={1200} step={10} unit=" W/m²" onChange={setG} format={v => v.toFixed(0)} />
        <Slider label="Cell temperature" value={Tc} min={-10} max={75} step={1} unit=" °C" onChange={setTc} format={v => v.toFixed(0)} />
        <Slider label="Light on substring 3" value={shade} min={0} max={100} step={5} unit=" %" onChange={setShade} format={v => v.toFixed(0)} />
        {track && <Slider label="P&O step" value={step} min={0.2} max={4} step={0.1} unit=" V" onChange={setStep} format={v => v.toFixed(1)} />}
        {track && <Slider label="Tracker start" value={v0} min={5} max={48} step={1} unit=" V" onChange={setV0} format={v => v.toFixed(0)} />}
        <div className="readouts">
          <Readout label="Voc" value={voc.toFixed(1)} unit=" V" tone="var(--arc)" />
          <Readout label="Isc" value={isc.toFixed(2)} unit=" A" tone="var(--ember)" />
          <Readout label="Pmp" value={mpp.P.toFixed(0)} unit=" W" tone="var(--flux)" />
          <Readout label="Vmp · Imp" value={`${mpp.V.toFixed(1)} · ${mpp.I.toFixed(2)}`} unit="" tone="var(--plasma)" />
          <Readout label="fill factor" value={(ff * 100).toFixed(1)} unit=" %" tone="var(--flux)" />
          <Readout label="cell efficiency" value={eff.toFixed(1)} unit=" %" tone="var(--flux)" />
        </div>
      </div>
    </div>
  )
}
