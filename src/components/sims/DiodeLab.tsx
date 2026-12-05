import { useEffect, useMemo, useRef, useState } from 'react'
import { Readout, Segmented, Slider } from '../ui/Control'
import { begin, curve, grid, marker, ticks } from '../../lib/plot'

/* A silicon diode in series with a resistor across a supply.
   I = Is(T)·(exp(V/(n·VT)) − 1), with Is(T) = Is25·(T/T0)^3·exp(Eg/k·(1/T0 − 1/T))
   (the standard SPICE temperature law, XTI = 3, Eg = 1.11 eV).
   The operating point is where the diode curve meets the load line
   I = (Vs − V)/R, found by bisection. Linear or log current axis. */

const q = 1.602176634e-19, kB = 1.380649e-23, EG = 1.11

function isat(is25: number, Tc: number) {
  const T = Tc + 273.15, T0 = 298.15
  return is25 * (T / T0) ** 3 * Math.exp((EG * q / kB) * (1 / T0 - 1 / T))
}

export function DiodeLab() {
  const [vs, setVs] = useState(5)
  const [r, setR] = useState(1000)
  const [tc, setTc] = useState(25)
  const [logIs, setLogIs] = useState(-14)
  const [n, setN] = useState(1)
  const [axis, setAxis] = useState<'lin' | 'log'>('lin')
  const cv = useRef<HTMLCanvasElement>(null)

  const VT = (kB * (tc + 273.15)) / q
  const Is = isat(10 ** logIs, tc)
  const id = (v: number) => Is * (Math.exp(v / (n * VT)) - 1)

  const op = useMemo(() => {
    // f(v) = id(v) − (vs − v)/r, increasing in v
    let a = -1, b = Math.max(vs, 0.01)
    for (let i = 0; i < 80; i++) { const c = (a + b) / 2; if (id(c) - (vs - c) / r > 0) b = c; else a = c }
    const v = (a + b) / 2
    return { v, i: (vs - v) / r }
  }, [vs, r, Is, n, VT])

  // Temperature coefficient of forward voltage at this current, numerically.
  const dvdt = useMemo(() => {
    const at = (Tc: number) => { const vt = (kB * (Tc + 273.15)) / q; return n * vt * Math.log(op.i / isat(10 ** logIs, Tc) + 1) }
    return op.i > 0 ? (at(tc + 1) - at(tc - 1)) / 2 : 0
  }, [op.i, logIs, n, tc])

  useEffect(() => {
    const el = cv.current; if (!el) return
    const iMax = Math.max(vs / r * 1.25, 1e-3)
    const vMax = Math.max(1.0, Math.min(vs, 2) + 0.1)
    if (axis === 'lin') {
      const f = begin(el, { x0: 0, x1: vMax, y0: 0, y1: iMax * 1000, padL: 48 })
      grid(f, { xTicks: ticks(0, vMax, 5), yTicks: ticks(0, iMax * 1000, 4), xFmt: v => v.toFixed(1), yFmt: v => v.toPrecision(2), xLabel: 'diode voltage  [V]', yLabel: 'current  [mA]' })
      const pts: [number, number][] = []
      for (let k = 0; k <= 400; k++) { const v = (k / 400) * vMax; const i = id(v) * 1000; if (i > iMax * 1500) break; pts.push([v, i]) }
      curve(f, [[0, (vs / r) * 1000], [Math.min(vs, vMax), ((vs - Math.min(vs, vMax)) / r) * 1000]], { colour: '#fbbf24', width: 1.6, dash: [6, 4] })
      curve(f, pts, { colour: '#38bdf8', width: 2.6 })
      marker(f, op.v, op.i * 1000, '#f472b6', 'Q')
    } else {
      const y0 = -12, y1 = Math.log10(iMax) + 0.5
      const f = begin(el, { x0: 0, x1: vMax, y0, y1, padL: 48 })
      grid(f, { xTicks: ticks(0, vMax, 5), yTicks: [-12, -10, -8, -6, -4, -2, 0].filter(t => t <= y1), xFmt: v => v.toFixed(1), yFmt: v => `1e${v}`, xLabel: 'diode voltage  [V]', yLabel: 'current  [A, log]' })
      const pts: [number, number][] = []
      for (let k = 1; k <= 400; k++) { const v = (k / 400) * vMax; const i = id(v); if (i <= 0) continue; const y = Math.log10(i); if (y > y1) break; pts.push([v, Math.max(y, y0)]) }
      curve(f, pts, { colour: '#38bdf8', width: 2.6 })
      if (op.i > 0) marker(f, op.v, Math.log10(op.i), '#f472b6', 'Q')
    }
  }, [vs, r, Is, n, VT, op, axis])

  const decade = n * VT * Math.log(10) * 1000

  return (
    <div className="sim">
      <div className="sim-stage sim-stage-tall">
        <div className="row gap-2 wrap" style={{ marginBottom: '.7rem' }}>
          <Segmented<'lin' | 'log'> value={axis} onChange={setAxis} options={[{ id: 'lin', label: 'Linear current' }, { id: 'log', label: 'Log current' }]} />
          <span className="chip mono">{decade.toFixed(1)} mV per decade</span>
        </div>
        <canvas ref={cv} className="sim-plot" style={{ height: 250 }} />
        <p className="tiny dim" style={{ margin: '.4rem 0 0' }}>Blue: the diode’s I–V law. Yellow dashed: the load line of the supply and resistor. Q: where they agree. On the log axis the exponential law is a straight line.</p>
      </div>
      <div className="sim-panel">
        <Slider label="Supply" value={vs} min={0.2} max={12} step={0.1} unit=" V" onChange={setVs} format={v => v.toFixed(1)} />
        <Slider label="Series resistor" value={r} min={100} max={10000} step={100} unit=" Ω" onChange={setR} format={v => v.toFixed(0)} />
        <Slider label="Junction temperature" value={tc} min={-40} max={150} step={1} unit=" °C" onChange={setTc} format={v => v.toFixed(0)} />
        <Slider label="Saturation current Is at 25 °C" value={logIs} min={-16} max={-9} step={0.5} unit="" onChange={setLogIs} format={v => `1e${v} A`} />
        <Slider label="Ideality factor n" value={n} min={1} max={2} step={0.05} unit="" onChange={setN} format={v => v.toFixed(2)} />
        <div className="readouts">
          <Readout label="V diode" value={op.v.toFixed(3)} unit=" V" tone="var(--flux)" />
          <Readout label="I" value={(op.i * 1000).toFixed(2)} unit=" mA" tone="var(--ember)" />
          <Readout label="P diode" value={(op.v * op.i * 1000).toFixed(1)} unit=" mW" tone="var(--plasma)" />
          <Readout label="dV/dT" value={(dvdt * 1000).toFixed(2)} unit=" mV/K" tone="var(--arc)" />
        </div>
      </div>
    </div>
  )
}
