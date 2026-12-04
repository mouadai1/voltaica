import { useEffect, useRef, useState } from 'react'
import { Readout, Slider } from '../ui/Control'
import { begin, curve, grid, marker, ticks } from '../../lib/plot'

/** Ohm's law bench: a source, a resistor, and the three quantities that
 *  are locked together. Carrier animation speed is proportional to
 *  current, which is the point students most often get wrong. */
export function OhmLab() {
  const [V, setV] = useState(12)
  const [R, setR] = useState(220)

  const I = V / R                    // A
  const P = V * I                    // W
  const dots = useRef<SVGCircleElement[]>([])
  const path = useRef<SVGPathElement>(null)
  const raf = useRef(0)
  const phase = useRef(0)
  const last = useRef(0)

  // Carriers drift round the loop at a rate set by the current.
  useEffect(() => {
    const step = (t: number) => {
      const dt = last.current ? Math.min((t - last.current) / 1000, 0.05) : 0
      last.current = t
      const p = path.current
      if (p) {
        const len = p.getTotalLength()
        // 60 px/s per 10 mA, clipped so 1 A does not become a blur
        const speed = Math.min(Math.sqrt(I) * 190, 420)
        phase.current = (phase.current + speed * dt) % len
        const n = dots.current.length
        for (let k = 0; k < n; k++) {
          const c = dots.current[k]
          if (!c) continue
          const pt = p.getPointAtLength((phase.current + (len * k) / n) % len)
          c.setAttribute('cx', String(pt.x))
          c.setAttribute('cy', String(pt.y))
        }
      }
      raf.current = requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf.current)
  }, [I])

  // I–V characteristic: a straight line of slope 1/R, with the operating point.
  const cv = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const el = cv.current; if (!el) return
    const Imax = Math.max(24 / R, I) * 1000
    const f = begin(el, { x0: 0, x1: 24, y0: 0, y1: Imax * 1.12 })
    grid(f, {
      xTicks: ticks(0, 24, 6), yTicks: ticks(0, Imax * 1.12, 4),
      xFmt: v => v.toFixed(0), yFmt: v => v >= 100 ? v.toFixed(0) : v.toFixed(1),
      xLabel: 'V  [V]', yLabel: 'I  [mA]',
    })
    curve(f, [[0, 0], [24, (24 / R) * 1000]], { colour: '#38bdf8', width: 2 })
    marker(f, V, I * 1000, '#22d3ee', `${fmtI(I)}`)
  }, [V, R, I])

  const glow = Math.min(P / 2, 1)

  return (
    <div className="sim">
      <div className="sim-stage">
        <svg viewBox="0 0 420 220" className="sim-svg" role="img" aria-label="Series circuit of a source and a resistor">
          <path ref={path} d="M 60 40 H 360 V 180 H 60 Z" fill="none" stroke="#223049" strokeWidth="3" strokeLinejoin="round" />
          {/* source */}
          <g>
            <line x1="60" y1="95" x2="60" y2="112" stroke="#475a7d" strokeWidth="3" />
            <line x1="46" y1="95" x2="74" y2="95" stroke="#9fb4d8" strokeWidth="4" />
            <line x1="53" y1="112" x2="67" y2="112" stroke="#9fb4d8" strokeWidth="7" />
            <text x="26" y="104" className="sim-lbl" fill="#aebad2">{V.toFixed(1)} V</text>
          </g>
          {/* resistor, heating with dissipated power */}
          <g>
            <rect x="330" y="88" width="60" height="44" rx="6"
              fill={`rgba(248,113,113,${0.08 + glow * 0.5})`} stroke="#5a6b8c" strokeWidth="2"
              transform="translate(-30 0)" />
            <path d="M 306 110 l 8 -11 l 10 22 l 10 -22 l 10 22 l 10 -22 l 8 11"
              fill="none" stroke={glow > 0.5 ? '#fca5a5' : '#9fb4d8'} strokeWidth="2.5" />
            <text x="368" y="78" className="sim-lbl" fill="#aebad2">{fmtR(R)}</text>
          </g>
          {/* current direction (conventional) */}
          <g>
            <path d="M 196 32 l 14 8 l -14 8 z" fill="#38bdf8" opacity={I > 0 ? 0.95 : 0.2} />
            <text x="150" y="26" className="sim-lbl" fill="#38bdf8">conventional I</text>
          </g>
          {Array.from({ length: 14 }).map((_, k) => (
            <circle key={k} r="3.2" fill="#67e8f9"
              ref={el => { if (el) dots.current[k] = el }}
              style={{ filter: 'drop-shadow(0 0 4px #22d3ee)' }} />
          ))}
        </svg>
      </div>

      <div className="sim-panel">
        <Slider tex="V" value={V} min={0.5} max={24} step={0.1} unit=" V" onChange={setV} />
        <Slider tex="R" value={R} min={1} max={1000} step={1} unit=" Ω" onChange={setR} format={v => v.toFixed(0)} />
        <div className="readouts">
          <Readout tex="I = V/R" value={fmtI(I).split(' ')[0]} unit={' ' + fmtI(I).split(' ')[1]} tone="var(--cyan)" />
          <Readout tex="P = VI" value={P >= 1 ? P.toFixed(2) : (P * 1000).toFixed(0)} unit={P >= 1 ? ' W' : ' mW'} tone="var(--ember)" />
        </div>
        <canvas ref={cv} className="sim-plot" style={{ height: 150 }} />
        <p className="tiny dim" style={{ margin: 0 }}>
          The characteristic is a straight line through the origin — that straightness is Ohm&rsquo;s law.
          Changing R changes the slope of the line, never its shape.
        </p>
      </div>
    </div>
  )
}

function fmtI(I: number) {
  if (I >= 1) return `${I.toFixed(2)} A`
  if (I >= 1e-3) return `${(I * 1e3).toFixed(1)} mA`
  return `${(I * 1e6).toFixed(0)} µA`
}
function fmtR(R: number) {
  return R >= 1000 ? `${(R / 1000).toFixed(2)} kΩ` : `${R.toFixed(0)} Ω`
}
