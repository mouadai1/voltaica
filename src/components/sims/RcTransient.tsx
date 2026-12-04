import { useEffect, useRef, useState } from 'react'
import { Readout, Segmented, Slider } from '../ui/Control'
import { begin, curve, grid, marker, ticks, vline } from '../../lib/plot'

type Kind = 'rc' | 'rl'

/** First-order transients, RC and RL side by side.
 *  The same exponential, with voltage and current swapping roles —
 *  which is the whole content of duality. */
export function RcTransient() {
  const [kind, setKind] = useState<Kind>('rc')
  const [R, setR] = useState(1000)       // Ω
  const [C, setC] = useState(100)        // µF
  const [L, setL] = useState(100)        // mH
  const [Vs, setVs] = useState(10)       // V
  const [cursor, setCursor] = useState(1) // in units of τ

  const tau = kind === 'rc' ? R * C * 1e-6 : (L * 1e-3) / R      // s
  const Ifinal = Vs / R

  const cv = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = cv.current; if (!el) return
    const tEnd = 5 * tau
    const f = begin(el, { x0: 0, x1: tEnd, y0: 0, y1: 1.15, padL: 46 })

    const toMs = (t: number) => t * 1000
    grid(f, {
      xTicks: ticks(0, tEnd, 5),
      yTicks: [0, 0.25, 0.5, 0.632, 0.75, 1],
      xFmt: v => `${toMs(v) >= 100 ? toMs(v).toFixed(0) : toMs(v).toFixed(1)}`,
      yFmt: v => v === 0.632 ? '63%' : `${(v * 100).toFixed(0)}%`,
      xLabel: 't  [ms]', yLabel: 'fraction of final value',
    })

    const N = 320
    const rising: [number, number][] = []
    const falling: [number, number][] = []
    for (let i = 0; i <= N; i++) {
      const t = (i / N) * tEnd
      rising.push([t, 1 - Math.exp(-t / tau)])
      falling.push([t, Math.exp(-t / tau)])
    }

    // In RC the capacitor VOLTAGE rises and the current decays;
    // in RL the inductor CURRENT rises and the voltage across it decays.
    curve(f, rising, { colour: '#38bdf8', width: 2.4, fill: 'rgba(56,189,248,0.07)' })
    curve(f, falling, { colour: '#fbbf24', width: 2 })

    vline(f, tau, '#34d399', 'τ')
    marker(f, tau, 0.632, '#34d399')
    const tc = cursor * tau
    if (tc <= tEnd) {
      vline(f, tc, '#818cf8')
      marker(f, tc, 1 - Math.exp(-cursor), '#38bdf8')
      marker(f, tc, Math.exp(-cursor), '#fbbf24')
    }
  }, [kind, R, C, L, Vs, tau, cursor])

  const riseFrac = 1 - Math.exp(-cursor)
  const decayFrac = Math.exp(-cursor)

  return (
    <div className="sim">
      <div className="sim-stage sim-stage-tall">
        <div className="row gap-2 wrap" style={{ marginBottom: '.7rem' }}>
          <Segmented<Kind>
            value={kind} onChange={setKind}
            options={[{ id: 'rc', label: 'RC · series' }, { id: 'rl', label: 'RL · series' }]}
          />
          <span className="chip mono">τ = {fmtTime(tau)}</span>
        </div>
        <svg viewBox="0 0 470 150" className="sim-svg" role="img" aria-label="First-order circuit schematic">
          <path d="M 50 35 H 370 V 115 H 50 Z" fill="none" stroke="#223049" strokeWidth="3" strokeLinejoin="round" />
          {/* switch closing at t = 0 */}
          <g>
            <circle cx="150" cy="35" r="3" fill="#9fb4d8" />
            <circle cx="186" cy="35" r="3" fill="#9fb4d8" />
            <line x1="150" y1="35" x2="184" y2="24" stroke="#67e8f9" strokeWidth="2.5" />
            <text x="146" y="18" className="sim-lbl" fill="#7b8aa6">t = 0</text>
          </g>
          {/* resistor */}
          <g>
            <path d="M 236 35 l 7 -9 l 9 18 l 9 -18 l 9 18 l 9 -18 l 7 9"
              fill="none" stroke="#9fb4d8" strokeWidth="2.5" />
            <text x="258" y="20" className="sim-lbl" fill="#aebad2" textAnchor="middle">{R} Ω</text>
          </g>
          {/* source */}
          <g>
            <line x1="36" y1="66" x2="64" y2="66" stroke="#9fb4d8" strokeWidth="4" />
            <line x1="43" y1="84" x2="57" y2="84" stroke="#9fb4d8" strokeWidth="7" />
            <text x="4" y="79" className="sim-lbl" fill="#aebad2">{Vs} V</text>
          </g>
          {/* reactive element */}
          {kind === 'rc' ? (
            <g>
              <line x1="370" y1="62" x2="370" y2="68" stroke="#223049" strokeWidth="3" />
              <line x1="352" y1="68" x2="388" y2="68" stroke="#67e8f9" strokeWidth="4" />
              <line x1="352" y1="80" x2="388" y2="80" stroke="#67e8f9" strokeWidth="4" />
              <line x1="370" y1="80" x2="370" y2="86" stroke="#223049" strokeWidth="3" />
              <text x="396" y="78" className="sim-lbl" fill="#aebad2">{C} µF</text>
            </g>
          ) : (
            <g>
              <path d="M 370 58 c 12 0 12 10 0 10 c -12 0 -12 10 0 10 c 12 0 12 10 0 10"
                fill="none" stroke="#818cf8" strokeWidth="2.5" />
              <text x="396" y="78" className="sim-lbl" fill="#aebad2">{L} mH</text>
            </g>
          )}
        </svg>
        <canvas ref={cv} className="sim-plot" style={{ height: 210 }} />
        <div className="row gap-3 wrap tiny" style={{ marginTop: '.4rem' }}>
          <span><i className="swatch" style={{ background: '#38bdf8' }} />
            {kind === 'rc' ? 'v_C — capacitor voltage' : 'i_L — inductor current'}</span>
          <span><i className="swatch" style={{ background: '#fbbf24' }} />
            {kind === 'rc' ? 'i — circuit current' : 'v_L — inductor voltage'}</span>
          <span><i className="swatch" style={{ background: '#34d399' }} />one time constant</span>
        </div>
      </div>

      <div className="sim-panel">
        <Slider tex="V_s" value={Vs} min={1} max={24} step={0.5} unit=" V" onChange={setVs} />
        <Slider tex="R" value={R} min={100} max={10000} step={100} unit=" Ω" onChange={setR} format={v => v.toFixed(0)} />
        {kind === 'rc'
          ? <Slider tex="C" value={C} min={1} max={1000} step={1} unit=" µF" onChange={setC} format={v => v.toFixed(0)} />
          : <Slider tex="L" value={L} min={1} max={1000} step={1} unit=" mH" onChange={setL} format={v => v.toFixed(0)} />}
        <Slider label="cursor" tex="t/\tau" value={cursor} min={0} max={5} step={0.05} unit=" τ" onChange={setCursor} />
        <div className="readouts">
          <Readout label={kind === 'rc' ? 'v_C at cursor' : 'i_L at cursor'}
            value={kind === 'rc' ? (riseFrac * Vs).toFixed(2) : (riseFrac * Ifinal * 1000).toFixed(2)}
            unit={kind === 'rc' ? ' V' : ' mA'} tone="var(--arc)" />
          <Readout label={kind === 'rc' ? 'i at cursor' : 'v_L at cursor'}
            value={kind === 'rc' ? (decayFrac * Ifinal * 1000).toFixed(2) : (decayFrac * Vs).toFixed(2)}
            unit={kind === 'rc' ? ' mA' : ' V'} tone="var(--ember)" />
          <Readout label="settled to" value={(riseFrac * 100).toFixed(1)} unit=" %" tone="var(--flux)" />
        </div>
        <p className="tiny dim" style={{ margin: 0 }}>
          Note what τ does and does not depend on. Change the source voltage and the curve
          rescales but its shape and timing are untouched: τ is a property of the network, not of the drive.
        </p>
      </div>
    </div>
  )
}

function fmtTime(t: number) {
  if (t >= 1) return `${t.toFixed(2)} s`
  if (t >= 1e-3) return `${(t * 1e3).toFixed(2)} ms`
  return `${(t * 1e6).toFixed(1)} µs`
}
