import { useEffect, useMemo, useRef, useState } from 'react'
import { Readout, Segmented, Slider } from '../ui/Control'
import { begin, curve, grid, marker, ticks } from '../../lib/plot'

type View = 'wave' | 'map'

/* A single-phase voltage dip, measured the IEC 61000-4-30 way.
   50 Hz, 128 samples per cycle, 1 s. The dip starts at 0.2 s plus the chosen
   point-on-wave angle, lasts the chosen duration, holds the chosen residual
   voltage and may jump in phase. A 5th harmonic can be added throughout.
   Urms(1/2): RMS over one cycle, refreshed every half cycle. Detection with
   a 90 % start threshold and 2 % hysteresis (end at 92 %). The event is then
   placed on the magnitude–duration map against the ITIC (CBEMA) and SEMI F47
   undervoltage ride-through curves. */

const F = 50, NC = 128, FS = F * NC, T = 1, N = FS * T

function waveform(res: number, durMs: number, pow: number, jump: number, h5: number) {
  const t0 = 0.2 + pow / 360 / F
  const t1 = t0 + durMs / 1000
  const v = new Float64Array(N)
  for (let k = 0; k < N; k++) {
    const t = k / FS
    const inDip = t >= t0 && t < t1
    const a = inDip ? res : 1
    const ph = inDip ? (jump * Math.PI) / 180 : 0
    v[k] = Math.SQRT2 * (a * Math.sin(2 * Math.PI * F * t + ph) + h5 * Math.sin(2 * Math.PI * 5 * F * t))
  }
  return { v, t0, t1 }
}

function halfCycleRms(v: Float64Array) {
  const out: [number, number][] = []
  const half = NC / 2
  for (let end = NC; end <= v.length; end += half) {
    let s = 0
    for (let k = end - NC; k < end; k++) s += v[k] * v[k]
    out.push([end / FS, Math.sqrt(s / NC)])
  }
  return out
}

function detect(rms: [number, number][], h5: number) {
  const ref = Math.sqrt(1 + h5 * h5) // declared input voltage equivalent incl. harmonic
  let start: number | null = null, end: number | null = null, min = Infinity
  for (const [t, u] of rms) {
    const pu = u / ref
    if (start === null) { if (pu < 0.9) { start = t; min = pu } }
    else if (end === null) { min = Math.min(min, pu); if (pu > 0.92) end = t }
  }
  return { start, end, min, dur: start !== null && end !== null ? end - start : null }
}

// Undervoltage boundaries [duration s, residual pu] as step functions
const ITIC: [number, number][] = [[0.001, 0], [0.02, 0], [0.02, 0.7], [0.5, 0.7], [0.5, 0.8], [10, 0.8], [10, 0.9], [100, 0.9]]
const SEMI: [number, number][] = [[0.02, 0.5], [0.2, 0.5], [0.2, 0.7], [0.5, 0.7], [0.5, 0.8], [1, 0.8]]
function limitAt(curveDef: [number, number][], d: number) {
  let lim = 0
  for (let i = 0; i < curveDef.length; i++) if (curveDef[i][0] <= d) lim = curveDef[i][1]
  return lim
}

export function DipLab() {
  const [res, setRes] = useState(0.6)
  const [dur, setDur] = useState(100)
  const [pow, setPow] = useState(0)
  const [jump, setJump] = useState(0)
  const [h5, setH5] = useState(0)
  const [view, setView] = useState<View>('wave')
  const cv = useRef<HTMLCanvasElement>(null)

  const wf = useMemo(() => waveform(res, dur, pow, jump, h5 / 100), [res, dur, pow, jump, h5])
  const rms = useMemo(() => halfCycleRms(wf.v), [wf])
  const det = useMemo(() => detect(rms, h5 / 100), [rms, h5])

  useEffect(() => {
    const el = cv.current; if (!el) return
    if (view === 'wave') {
      const x0 = 0.15, x1 = Math.min(1, 0.25 + dur / 1000 + 0.08)
      const f = begin(el, { x0, x1, y0: -1.8, y1: 1.8, padL: 44 })
      grid(f, { xTicks: ticks(x0, x1, 5), yTicks: [-1.5, -1, -0.5, 0, 0.5, 1, 1.5], xFmt: v => (v * 1000).toFixed(0), yFmt: v => v.toFixed(1), xLabel: 'time  [ms]', yLabel: 'voltage  [pu]' })
      const pts: [number, number][] = []
      for (let k = Math.floor(x0 * FS); k < Math.min(N, x1 * FS); k += 2) pts.push([k / FS, wf.v[k]])
      curve(f, pts, { colour: '#64748b', width: 1 })
      curve(f, rms.filter(([t]) => t >= x0 && t <= x1), { colour: '#fbbf24', width: 2.4 })
      curve(f, [[x0, 0.9], [x1, 0.9]], { colour: '#f472b6', width: 1, dash: [5, 4] })
    } else {
      // log10 duration axis from 1 ms to 100 s
      const f = begin(el, { x0: -3, x1: 2, y0: 0, y1: 1.1, padL: 44 })
      grid(f, { xTicks: [-3, -2, -1, 0, 1, 2], yTicks: [0, 0.2, 0.4, 0.6, 0.8, 1.0], xFmt: v => ['1 ms', '10 ms', '0.1 s', '1 s', '10 s', '100 s'][v + 3], yFmt: v => (v * 100).toFixed(0), xLabel: 'duration (log)', yLabel: 'residual voltage  [%]' })
      const lg = (c: [number, number][]) => c.map(([d, u]) => [Math.log10(d), u] as [number, number])
      curve(f, lg(ITIC), { colour: '#38bdf8', width: 2 })
      curve(f, lg(SEMI), { colour: '#34d399', width: 2, dash: [5, 4] })
      if (det.dur !== null) marker(f, Math.log10(Math.max(det.dur, 0.001)), det.min, '#fbbf24', 'event')
    }
  }, [wf, rms, det, view, dur])

  const iticOk = det.dur === null ? null : det.min >= limitAt(ITIC, det.dur)
  const semiOk = det.dur === null ? null : det.dur > 1 ? null : det.min >= limitAt(SEMI, det.dur)
  return (
    <div className="sim">
      <div className="sim-stage sim-stage-tall">
        <div className="row gap-2 wrap" style={{ marginBottom: '.7rem' }}>
          <Segmented<View> value={view} onChange={setView} options={[{ id: 'wave', label: 'Waveform & Urms(½)' }, { id: 'map', label: 'Magnitude–duration map' }]} />
          <span className={`chip mono ${iticOk === false ? 'chip-warn' : ''}`}>{det.dur === null ? 'no dip detected' : iticOk ? 'inside ITIC ride-through' : 'outside ITIC: equipment may trip'}</span>
        </div>
        <canvas ref={cv} className="sim-plot" style={{ height: 250 }} />
        <p className="tiny dim" style={{ margin: '.4rem 0 0' }}>
          {view === 'wave' ? 'Grey: waveform. Gold: one-cycle RMS refreshed every half cycle (IEC 61000-4-30). Dashed: 90 % dip threshold.' : 'Blue: ITIC undervoltage boundary. Green dashed: SEMI F47. Equipment should ride through events above the curve.'}
        </p>
      </div>
      <div className="sim-panel">
        <Slider label="Residual voltage" value={res} min={0} max={0.95} step={0.01} unit=" pu" onChange={setRes} format={v => v.toFixed(2)} />
        <Slider label="True duration" value={dur} min={5} max={600} step={5} unit=" ms" onChange={setDur} format={v => v.toFixed(0)} />
        <Slider label="Point on wave at start" value={pow} min={0} max={180} step={5} unit="°" onChange={setPow} format={v => v.toFixed(0)} />
        <Slider label="Phase-angle jump" value={jump} min={-45} max={45} step={5} unit="°" onChange={setJump} format={v => v.toFixed(0)} />
        <Slider label="5th harmonic" value={h5} min={0} max={10} step={0.5} unit=" %" onChange={setH5} format={v => v.toFixed(1)} />
        <div className="readouts">
          <Readout label="measured residual" value={det.dur === null ? '—' : (det.min * 100).toFixed(1)} unit=" %" tone="var(--arc)" />
          <Readout label="measured duration" value={det.dur === null ? '—' : (det.dur * 1000).toFixed(0)} unit=" ms" tone="var(--arc)" />
          <Readout label="duration error" value={det.dur === null ? '—' : (det.dur * 1000 - dur).toFixed(0)} unit=" ms" tone="var(--ember)" />
          <Readout label="SEMI F47" value={semiOk === null ? '—' : semiOk ? 'pass' : 'fail'} unit="" tone={semiOk === false ? 'var(--ember)' : 'var(--flux)'} />
        </div>
      </div>
    </div>
  )
}
