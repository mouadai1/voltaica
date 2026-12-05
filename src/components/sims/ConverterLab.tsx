import { useEffect, useMemo, useRef, useState } from 'react'
import { Readout, Segmented, Slider } from '../ui/Control'
import { begin, curve, grid, ticks } from '../../lib/plot'

type Mode = 'buck' | 'boost'

/* Ideal buck and boost converters in steady state, continuous or
   discontinuous conduction, from volt-second and charge balance.
   K = 2L/(RT). Buck is in CCM when K > 1 − D; boost when K > D(1 − D)².
   The inductor current is drawn exactly (piecewise linear); the output
   ripple is found by integrating the capacitor current over one period
   (ideal capacitor, no ESR). */

function solve(mode: Mode, vin: number, D: number, L: number, C: number, f: number, R: number) {
  const T = 1 / f, K = (2 * L) / (R * T)
  let M: number, ccm: boolean
  if (mode === 'buck') {
    ccm = K > 1 - D
    M = ccm ? D : 2 / (1 + Math.sqrt(1 + (4 * K) / (D * D)))
  } else {
    ccm = K > D * (1 - D) ** 2
    M = ccm ? 1 / (1 - D) : (1 + Math.sqrt(1 + (4 * D * D) / K)) / 2
  }
  const vo = M * vin, io = vo / R
  // Inductor current waveform over one period: [t, i] breakpoints
  const up = (mode === 'buck' ? vin - vo : vin) / L         // slope while switch on
  const dn = (mode === 'buck' ? -vo : vin - vo) / L         // slope while off (negative)
  let pts: [number, number][]
  if (ccm) {
    const dI = up * D * T
    const iavg = mode === 'buck' ? io : io / (1 - D)
    const imin = iavg - dI / 2
    pts = [[0, imin], [D * T, imin + dI], [T, imin]]
  } else {
    const ipk = up * D * T
    const t2 = ipk / -dn
    pts = [[0, 0], [D * T, ipk], [D * T + t2, 0], [T, 0]]
  }
  const iAt = (t: number) => {
    for (let k = 0; k < pts.length - 1; k++) {
      const [t0, i0] = pts[k], [t1, i1] = pts[k + 1]
      if (t <= t1) return i0 + ((i1 - i0) * (t - t0)) / Math.max(t1 - t0, 1e-15)
    }
    return pts[pts.length - 1][1]
  }
  // Capacitor current: buck — iL − io always; boost — (off) iL − io, (on) −io
  const N = 600
  let q = 0, qmin = 0, qmax = 0
  const vrip: [number, number][] = []
  for (let k = 0; k <= N; k++) {
    const t = (k / N) * T
    const iC = (mode === 'buck' || t > D * T ? iAt(t) : 0) - io
    if (k > 0) q += (iC * T) / N
    qmin = Math.min(qmin, q); qmax = Math.max(qmax, q)
    vrip.push([t, q / C])
  }
  const dV = (qmax - qmin) / C
  const mean = vrip.reduce((s, p) => s + p[1], 0) / vrip.length
  const ipeak = Math.max(...pts.map(p => p[1]))
  const imin = Math.min(...pts.map(p => p[1]))
  const vsw = mode === 'buck' ? vin : vo
  return { vo, io, ccm, K, pts, iAt, vrip: vrip.map(([t, v]) => [t, v - mean] as [number, number]), dV, ipeak, imin, vsw, T }
}

export function ConverterLab() {
  const [mode, setMode] = useState<Mode>('buck')
  const [vin, setVin] = useState(48)
  const [D, setD] = useState(0.25)
  const [L, setL] = useState(30)        // µH
  const [C, setC] = useState(100)       // µF
  const [f, setF] = useState(100)       // kHz
  const [R, setR] = useState(1.2)       // Ω
  const iv = useRef<HTMLCanvasElement>(null)
  const vv = useRef<HTMLCanvasElement>(null)

  const s = useMemo(() => solve(mode, vin, D, L * 1e-6, C * 1e-6, f * 1e3, R), [mode, vin, D, L, C, f, R])

  useEffect(() => {
    const el = iv.current; if (!el) return
    const T = s.T, tMax = 2 * T
    const yMax = Math.max(s.ipeak * 1.2, 0.1)
    const fr = begin(el, { x0: 0, x1: tMax * 1e6, y0: 0, y1: yMax, padL: 46 })
    grid(fr, { xTicks: ticks(0, tMax * 1e6, 4), yTicks: ticks(0, yMax, 4), xFmt: v => v.toFixed(1), yFmt: v => v.toFixed(1), xLabel: 'time  [µs]', yLabel: 'inductor current  [A]' })
    const pts: [number, number][] = []
    for (const cyc of [0, 1]) for (const [t, i] of s.pts) pts.push([(t + cyc * T) * 1e6, i])
    curve(fr, [[0, s.io], [tMax * 1e6, s.io]], { colour: '#64748b', width: 1, dash: [4, 4] })
    curve(fr, pts, { colour: '#fbbf24', width: 2.4 })
  }, [s])

  useEffect(() => {
    const el = vv.current; if (!el) return
    const T = s.T
    const a = Math.max(s.dV * 0.7, 1e-6)
    const fr = begin(el, { x0: 0, x1: 2 * T * 1e6, y0: -a * 1000, y1: a * 1000, padL: 46 })
    grid(fr, { xTicks: ticks(0, 2 * T * 1e6, 4), yTicks: ticks(-a * 1000, a * 1000, 4), xFmt: v => v.toFixed(1), yFmt: v => (Math.abs(v) >= 10 ? v.toFixed(0) : v.toPrecision(2)), xLabel: 'time  [µs]', yLabel: 'output ripple  [mV]' })
    const pts: [number, number][] = []
    for (const cyc of [0, 1]) for (const [t, v] of s.vrip) pts.push([(t + cyc * T) * 1e6, v * 1000])
    curve(fr, pts, { colour: '#38bdf8', width: 2.2 })
  }, [s])

  return (
    <div className="sim">
      <div className="sim-stage sim-stage-tall">
        <div className="row gap-2 wrap" style={{ marginBottom: '.6rem' }}>
          <Segmented<Mode> value={mode} onChange={m => { setMode(m); if (m === 'boost') { setVin(24); setD(0.5); setL(40); setR(9.6) } else { setVin(48); setD(0.25); setL(30); setR(1.2) } }}
            options={[{ id: 'buck', label: 'Buck (step-down)' }, { id: 'boost', label: 'Boost (step-up)' }]} />
          <span className={`chip mono ${s.ccm ? '' : 'chip-warn'}`}>{s.ccm ? 'CCM' : 'DCM — inductor current reaches zero'}</span>
        </div>
        <canvas ref={iv} className="sim-plot" style={{ height: 170 }} />
        <canvas ref={vv} className="sim-plot" style={{ height: 130, marginTop: '.4rem' }} />
        <p className="tiny dim" style={{ margin: '.4rem 0 0' }}>Ideal switches, diode and capacitor. Two switching periods. Dashed grey: load current.</p>
      </div>
      <div className="sim-panel">
        <Slider label="Input voltage" value={vin} min={5} max={100} step={1} unit=" V" onChange={setVin} format={v => v.toFixed(0)} />
        <Slider label="Duty cycle D" value={D} min={0.05} max={0.95} step={0.01} unit="" onChange={setD} format={v => v.toFixed(2)} />
        <Slider label="Inductance" value={L} min={2} max={200} step={1} unit=" µH" onChange={setL} format={v => v.toFixed(0)} />
        <Slider label="Output capacitance" value={C} min={10} max={1000} step={10} unit=" µF" onChange={setC} format={v => v.toFixed(0)} />
        <Slider label="Switching frequency" value={f} min={20} max={500} step={5} unit=" kHz" onChange={setF} format={v => v.toFixed(0)} />
        <Slider label="Load resistance" value={R} min={0.5} max={50} step={0.1} unit=" Ω" onChange={setR} format={v => v.toFixed(1)} />
        <div className="readouts">
          <Readout label="V out" value={s.vo.toFixed(2)} unit=" V" tone="var(--flux)" />
          <Readout label="I out" value={s.io.toFixed(2)} unit=" A" tone="var(--ember)" />
          <Readout label="ΔI_L p-p" value={(s.ipeak - s.imin).toFixed(2)} unit=" A" tone="var(--arc)" />
          <Readout label="I_L peak" value={s.ipeak.toFixed(2)} unit=" A" tone="var(--ember)" />
          <Readout label="ΔV out" value={(s.dV * 1000).toFixed(1)} unit=" mV" tone="var(--plasma)" />
          <Readout label="switch V" value={s.vsw.toFixed(1)} unit=" V" tone="var(--arc)" />
        </div>
      </div>
    </div>
  )
}
