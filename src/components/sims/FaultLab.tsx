import { useEffect, useMemo, useRef, useState } from 'react'
import { Readout, Segmented, Slider } from '../ui/Control'
import { begin, curve, grid, ticks, vline } from '../../lib/plot'

type Method = 'threshold' | 'cusum'
type Fault = 'sensor' | 'actuator'

/* Observer-based residual generation and detection.
   Plant (sampled at 10 ms): x[k+1] = a x[k] + b u[k] + w,  y = x + v,
   a = 0.95, b = 0.05, u a slow square wave between 0.5 and 1.5.
   A steady-state Kalman-gain observer (gain L) produces the innovation
   residual r = y − x̂⁻. σ_r is estimated from samples 100–600 ("training").
   A fault starts at t = 12 s: a sensor bias added to y, or an actuator
   losing part of its gain. Detection by a fixed |r| > h·σ_r threshold or by
   a two-sided CUSUM with drift ν = 0.5 σ_r. Noise is seeded and repeatable. */

const A = 0.95, B = 0.05, DT = 0.01, N = 2000, KF = 1200, TRAIN0 = 100, TRAIN1 = 600

function rng(seed: number) {
  let s = seed >>> 0
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296 }
}
function gauss(r: () => number) {
  const u = Math.max(r(), 1e-12), v = r()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
}

function run(sigV: number, size: number, fault: Fault, seed: number) {
  const sigW = 0.01
  // steady-state Kalman gain for scalar system
  let P = 1
  const Rv = sigV * sigV, Qw = sigW * sigW
  for (let i = 0; i < 500; i++) P = (A * A * P * Rv) / (P + Rv) + Qw
  const L = P / (P + Rv)
  const r = rng(seed)
  let x = 1, xh = 1
  const res: number[] = []
  for (let k = 0; k < N; k++) {
    const u = Math.floor(k / 400) % 2 === 0 ? 1.5 : 0.5
    const faulty = k >= KF
    let y = x + sigV * gauss(r)
    if (faulty && fault === 'sensor') y += size * sigV
    const rk = y - xh
    res.push(rk)
    xh = xh + L * rk // measurement update
    const ue = faulty && fault === 'actuator' ? u * (1 - Math.min(0.9, size * 0.1)) : u
    x = A * x + B * ue + sigW * gauss(r)
    xh = A * xh + B * u // model assumes the healthy actuator
  }
  let m = 0, s2 = 0
  for (let k = TRAIN0; k < TRAIN1; k++) m += res[k]
  m /= TRAIN1 - TRAIN0
  for (let k = TRAIN0; k < TRAIN1; k++) s2 += (res[k] - m) ** 2
  const sig = Math.sqrt(s2 / (TRAIN1 - TRAIN0 - 1))
  return { res, sig, L }
}

function detect(res: number[], sig: number, method: Method, h: number) {
  const alarm: boolean[] = []
  let gp = 0, gn = 0
  const stat: number[] = []
  for (let k = 0; k < res.length; k++) {
    const z = res[k] / sig
    if (method === 'threshold') { alarm.push(Math.abs(z) > h); stat.push(z) }
    else {
      gp = Math.max(0, gp + z - 0.5); gn = Math.max(0, gn - z - 0.5)
      const a = gp > h || gn > h
      alarm.push(a); stat.push(Math.max(gp, gn))
      if (a) { gp = 0; gn = 0 }
    }
  }
  let fa = 0
  for (let k = TRAIN1; k < KF; k++) if (alarm[k] && !alarm[k - 1]) fa++
  let first = -1
  for (let k = KF; k < res.length; k++) if (alarm[k]) { first = k; break }
  return { alarm, stat, fa, delay: first < 0 ? null : (first - KF) * DT }
}

// Two-sided Gaussian tail probability 2·Q(h)
function tail2(h: number) {
  const t = 1 / (1 + 0.2316419 * h)
  const d = 0.3989423 * Math.exp((-h * h) / 2)
  const q = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))))
  return 2 * q
}

export function FaultLab() {
  const [sigV, setSigV] = useState(0.05)
  const [size, setSize] = useState(1.5)
  const [fault, setFault] = useState<Fault>('sensor')
  const [method, setMethod] = useState<Method>('threshold')
  const [h, setH] = useState(3)
  const [hc, setHc] = useState(5)
  const [seed, setSeed] = useState(1)
  const cv = useRef<HTMLCanvasElement>(null)

  const sim = useMemo(() => run(sigV, size, fault, seed), [sigV, size, fault, seed])
  const thr = method === 'threshold' ? h : hc
  const det = useMemo(() => detect(sim.res, sim.sig, method, thr), [sim, method, thr])

  useEffect(() => {
    const el = cv.current; if (!el) return
    const tEnd = N * DT
    if (method === 'threshold') {
      const yr = 8
      const f = begin(el, { x0: 0, x1: tEnd, y0: -yr, y1: yr, padL: 44 })
      grid(f, { xTicks: ticks(0, tEnd, 5), yTicks: ticks(-yr, yr, 4), xFmt: v => v.toFixed(0), yFmt: v => v.toFixed(0), xLabel: 'time  [s]', yLabel: 'residual  r / σ_r' })
      curve(f, det.stat.map((z, k) => [k * DT, Math.max(-yr, Math.min(yr, z))] as [number, number]), { colour: '#38bdf8', width: 1 })
      curve(f, [[0, h], [tEnd, h]], { colour: '#f472b6', width: 1.4, dash: [5, 4] })
      curve(f, [[0, -h], [tEnd, -h]], { colour: '#f472b6', width: 1.4, dash: [5, 4] })
      vline(f, KF * DT, '#fbbf24', 'fault')
    } else {
      const yMax = Math.max(hc * 1.6, 4)
      const f = begin(el, { x0: 0, x1: tEnd, y0: 0, y1: yMax, padL: 44 })
      grid(f, { xTicks: ticks(0, tEnd, 5), yTicks: ticks(0, yMax, 4), xFmt: v => v.toFixed(0), yFmt: v => v.toFixed(0), xLabel: 'time  [s]', yLabel: 'CUSUM statistic' })
      curve(f, det.stat.map((g, k) => [k * DT, Math.min(yMax, g)] as [number, number]), { colour: '#38bdf8', width: 1.2 })
      curve(f, [[0, hc], [tEnd, hc]], { colour: '#f472b6', width: 1.4, dash: [5, 4] })
      vline(f, KF * DT, '#fbbf24', 'fault')
    }
  }, [det, method, h, hc])

  const pfa = method === 'threshold' ? tail2(h) : null
  return (
    <div className="sim">
      <div className="sim-stage sim-stage-tall">
        <div className="row gap-2 wrap" style={{ marginBottom: '.7rem' }}>
          <Segmented<Method> value={method} onChange={setMethod} options={[{ id: 'threshold', label: 'Fixed threshold' }, { id: 'cusum', label: 'CUSUM' }]} />
          <Segmented<Fault> value={fault} onChange={setFault} options={[{ id: 'sensor', label: 'Sensor bias' }, { id: 'actuator', label: 'Actuator loss' }]} />
          <Segmented<string> value={String(seed)} onChange={v => setSeed(Number(v))} options={[{ id: '1', label: 'noise A' }, { id: '2', label: 'noise B' }, { id: '3', label: 'noise C' }]} />
        </div>
        <canvas ref={cv} className="sim-plot" style={{ height: 250 }} />
        <p className="tiny dim" style={{ margin: '.4rem 0 0' }}>Observer residual normalised by σ_r estimated on 1–6 s (fault-free). The fault starts at 12 s (gold line). False alarms are counted between 6 and 12 s.</p>
      </div>
      <div className="sim-panel">
        <Slider label="Measurement noise σ_v" value={sigV} min={0.01} max={0.2} step={0.01} unit="" onChange={setSigV} format={v => v.toFixed(2)} />
        <Slider label={fault === 'sensor' ? 'Fault size (bias, × σ_v)' : 'Fault size (×10 % gain lost)'} value={size} min={0} max={5} step={0.1} unit="" onChange={setSize} format={v => v.toFixed(1)} />
        {method === 'threshold'
          ? <Slider label="Threshold h (× σ_r)" value={h} min={1} max={6} step={0.1} unit="" onChange={setH} format={v => v.toFixed(1)} />
          : <Slider label="CUSUM threshold h" value={hc} min={1} max={20} step={0.5} unit="" onChange={setHc} format={v => v.toFixed(1)} />}
        <div className="readouts">
          <Readout label="residual σ_r" value={sim.sig.toFixed(4)} unit="" tone="var(--flux)" />
          <Readout label="false alarms (6 s)" value={String(det.fa)} unit="" tone={det.fa > 0 ? 'var(--ember)' : 'var(--flux)'} />
          <Readout label="detection delay" value={det.delay === null ? 'missed' : det.delay.toFixed(2)} unit={det.delay === null ? '' : ' s'} tone={det.delay === null ? 'var(--ember)' : 'var(--plasma)'} />
          <Readout label="Gaussian P(false alarm)/sample" value={pfa === null ? '—' : pfa.toExponential(1)} unit="" tone="var(--arc)" />
        </div>
      </div>
    </div>
  )
}
