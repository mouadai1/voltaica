import { useEffect, useRef, useState } from 'react'
import { Readout, Segmented, Slider } from '../ui/Control'
import { begin, curve, grid, marker, ticks, vline } from '../../lib/plot'

type View = 'step' | 'freq'

/** Series RLC: step response of the capacitor voltage, and the resonance
 *  curve of the current. Both computed in closed form from ω0 and ζ —
 *  the same two numbers govern the time and the frequency picture. */
export function RlcLab() {
  const [view, setView] = useState<View>('step')
  const [R, setR] = useState(20)        // Ω
  const [L, setL] = useState(10)        // mH
  const [C, setC] = useState(10)        // µF
  const cv = useRef<HTMLCanvasElement>(null)

  const Lh = L * 1e-3, Cf = C * 1e-6
  const w0 = 1 / Math.sqrt(Lh * Cf)
  const f0 = w0 / (2 * Math.PI)
  const zeta = (R / 2) * Math.sqrt(Cf / Lh)
  const Q = 1 / (2 * zeta)
  const regime = zeta < 0.999 ? 'underdamped' : zeta <= 1.001 ? 'critically damped' : 'overdamped'
  const overshoot = zeta < 1 ? Math.exp(-Math.PI * zeta / Math.sqrt(1 - zeta * zeta)) : 0
  const wd = zeta < 1 ? w0 * Math.sqrt(1 - zeta * zeta) : 0

  useEffect(() => {
    const el = cv.current; if (!el) return
    if (view === 'step') {
      // time window: enough to settle (≈ 4/(ζω0)) but cap for very light damping
      const settle = 4 / (Math.min(zeta, 1) * w0)
      const tEnd = Math.min(Math.max(settle * 1.3, 6 / w0), 40 * 2 * Math.PI / w0)
      const yMax = Math.max(1.2, 1 + overshoot + 0.1)
      const f = begin(el, { x0: 0, x1: tEnd, y0: 0, y1: yMax, padL: 46 })
      grid(f, {
        xTicks: ticks(0, tEnd, 5), yTicks: [0, 0.5, 1, ...(yMax > 1.6 ? [1.5] : [])],
        xFmt: v => (v * 1000).toFixed(v * 1000 >= 10 ? 0 : 1),
        yFmt: v => `${(v * 100).toFixed(0)}%`, xLabel: 't  [ms]', yLabel: 'v_C / V_step',
      })
      const N = 600, pts: [number, number][] = []
      for (let i = 0; i <= N; i++) {
        const t = (i / N) * tEnd
        pts.push([t, stepResp(t, w0, zeta)])
      }
      curve(f, [[0, 1], [tEnd, 1]], { colour: '#34d399', width: 1, dash: [4, 4] })
      curve(f, pts, { colour: '#38bdf8', width: 2.4, fill: 'rgba(56,189,248,0.06)' })
      if (zeta < 1) {
        const tp = Math.PI / wd
        if (tp < tEnd) { vline(f, tp, '#fbbf24', 'peak'); marker(f, tp, 1 + overshoot, '#fbbf24') }
      }
    } else {
      // resonance curve: |I|/I_max versus f, log axis in f
      const lo = Math.log10(f0 / 10), hi = Math.log10(f0 * 10)
      const f = begin(el, { x0: lo, x1: hi, y0: 0, y1: 1.1, padL: 46 })
      grid(f, {
        xTicks: ticks(lo, hi, 4), yTicks: [0, 0.5, 0.707, 1],
        xFmt: v => fmtHz(Math.pow(10, v)), yFmt: v => v === 0.707 ? '−3 dB' : `${(v * 100).toFixed(0)}%`,
        xLabel: 'f  [log]', yLabel: '|I| / I_max',
      })
      const N = 500, pts: [number, number][] = []
      for (let i = 0; i <= N; i++) {
        const lf = lo + (hi - lo) * (i / N), w = 2 * Math.PI * Math.pow(10, lf)
        const X = w * Lh - 1 / (w * Cf)
        pts.push([lf, R / Math.sqrt(R * R + X * X)])
      }
      curve(f, pts, { colour: '#818cf8', width: 2.4, fill: 'rgba(129,140,248,0.07)' })
      vline(f, Math.log10(f0), '#34d399', 'f₀')
      // half-power points
      const bw = f0 / Q
      const fl = Math.sqrt(f0 * f0 + bw * bw / 4) - bw / 2, fh = fl + bw
      if (fl > Math.pow(10, lo)) marker(f, Math.log10(fl), 0.707, '#fbbf24')
      if (fh < Math.pow(10, hi)) marker(f, Math.log10(fh), 0.707, '#fbbf24')
    }
  }, [view, R, L, C, w0, zeta, overshoot, wd, f0, Q, Lh, Cf])

  return (
    <div className="sim">
      <div className="sim-stage sim-stage-tall">
        <div className="row gap-2 wrap" style={{ marginBottom: '.7rem' }}>
          <Segmented<View> value={view} onChange={setView}
            options={[{ id: 'step', label: 'Step response' }, { id: 'freq', label: 'Resonance' }]} />
          <span className="chip mono">{regime}</span>
        </div>
        <svg viewBox="0 0 470 110" className="sim-svg" role="img" aria-label="Series RLC circuit">
          <path d="M 40 25 H 430 V 90 H 40 Z" fill="none" stroke="#223049" strokeWidth="3" strokeLinejoin="round" />
          <g><line x1="26" y1="50" x2="54" y2="50" stroke="#9fb4d8" strokeWidth="4" />
            <line x1="33" y1="64" x2="47" y2="64" stroke="#9fb4d8" strokeWidth="7" /></g>
          <path d="M 120 25 l 7 -9 l 9 18 l 9 -18 l 9 18 l 9 -18 l 7 9" fill="none" stroke="#9fb4d8" strokeWidth="2.5" />
          <text x="143" y="52" className="sim-lbl" fill="#aebad2" textAnchor="middle">{R} Ω</text>
          <path d="M 220 25 c 0 -12 12 -12 12 0 c 0 -12 12 -12 12 0 c 0 -12 12 -12 12 0 c 0 -12 12 -12 12 0" fill="none" stroke="#818cf8" strokeWidth="2.5" />
          <text x="244" y="52" className="sim-lbl" fill="#aebad2" textAnchor="middle">{L} mH</text>
          <line x1="340" y1="13" x2="340" y2="37" stroke="#67e8f9" strokeWidth="4" />
          <line x1="352" y1="13" x2="352" y2="37" stroke="#67e8f9" strokeWidth="4" />
          <text x="346" y="52" className="sim-lbl" fill="#aebad2" textAnchor="middle">{C} µF</text>
        </svg>
        <canvas ref={cv} className="sim-plot" style={{ height: 220 }} />
      </div>
      <div className="sim-panel">
        <Slider tex="R" value={R} min={0.5} max={300} step={0.5} unit=" Ω" onChange={setR} format={v => v.toFixed(1)} />
        <Slider tex="L" value={L} min={1} max={200} step={1} unit=" mH" onChange={setL} format={v => v.toFixed(0)} />
        <Slider tex="C" value={C} min={1} max={200} step={1} unit=" µF" onChange={setC} format={v => v.toFixed(0)} />
        <div className="readouts">
          <Readout tex="f_0" value={fmtHz(f0)} unit="" tone="var(--flux)" />
          <Readout tex="\zeta" value={zeta.toFixed(3)} unit="" tone="var(--arc)" />
          <Readout tex="Q" value={Q.toFixed(2)} unit="" tone="var(--plasma)" />
          <Readout label="overshoot" value={(overshoot * 100).toFixed(1)} unit=" %" tone="var(--ember)" />
        </div>
        <p className="tiny dim" style={{ margin: 0 }}>
          The step response and the resonance curve are two views of the same circuit. A sharp
          resonance (high Q) and a long ringing tail (small ζ) are one fact, seen twice.
        </p>
      </div>
    </div>
  )
}

function stepResp(t: number, w0: number, z: number): number {
  if (z < 0.999) {
    const wd = w0 * Math.sqrt(1 - z * z)
    return 1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + (z / Math.sqrt(1 - z * z)) * Math.sin(wd * t))
  }
  if (z <= 1.001) return 1 - Math.exp(-w0 * t) * (1 + w0 * t)
  const s = Math.sqrt(z * z - 1)
  const p1 = -w0 * (z - s), p2 = -w0 * (z + s)
  return 1 + (p2 * Math.exp(p1 * t) - p1 * Math.exp(p2 * t)) / (p1 - p2)
}

function fmtHz(f: number) {
  return f >= 1000 ? `${(f / 1000).toFixed(f >= 10000 ? 0 : 2)} kHz` : `${f.toFixed(f >= 100 ? 0 : 1)} Hz`
}
