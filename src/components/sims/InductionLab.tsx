import { useCallback, useEffect, useRef, useState } from 'react'
import { Readout, Slider } from '../ui/Control'
import { begin, curve, grid, ticks } from '../../lib/plot'

/* Faraday's law, felt rather than read.
   Flux linkage is modelled with the on-axis dipole falloff
       Φ(x) = Φ₀ · a³ / (x² + a²)^{3/2}
   which is a model, not the exact field of a real bar magnet: it has
   the right shape and the right limits, which is what the lesson needs.
   The EMF is then  e = −N dΦ/dt,  evaluated from the magnet's measured
   velocity, so a stationary magnet produces exactly nothing. */

const A = 46          // softening length in svg units — the coil "reach"
const PHI0 = 1.0      // peak flux density, normalised
const COIL_X = 210

export function InductionLab() {
  const [N, setN] = useState(200)
  const [strength, setStrength] = useState(1)
  const [flipped, setFlipped] = useState(false)
  const [x, setX] = useState(60)
  const [auto, setAuto] = useState(false)
  const [emf, setEmf] = useState(0)

  const trace = useRef<{ t: number; e: number }[]>([])
  const xRef = useRef(x)
  const prev = useRef({ t: 0, x: 60 })
  const raf = useRef(0)
  const cv = useRef<HTMLCanvasElement>(null)
  const t0 = useRef(performance.now())
  const dragging = useRef(false)
  const svgRef = useRef<SVGSVGElement>(null)

  xRef.current = x

  const fluxAt = useCallback(
    (px: number) => {
      const d = px - COIL_X
      const sign = flipped ? -1 : 1
      return sign * strength * PHI0 * Math.pow(A, 3) / Math.pow(d * d + A * A, 1.5)
    },
    [flipped, strength],
  )

  useEffect(() => {
    const loop = (now: number) => {
      const t = (now - t0.current) / 1000

      if (auto && !dragging.current) {
        // 0.55 Hz sweep: slow enough to watch, fast enough to generate
        const sweep = COIL_X - 150 * Math.cos(2 * Math.PI * 0.55 * t)
        setX(sweep)
        xRef.current = sweep
      }

      const dt = t - prev.current.t
      if (dt > 0.008) {
        const dPhi = fluxAt(xRef.current) - fluxAt(prev.current.x)
        // e = -N dΦ/dt. The scale factor turns normalised flux into
        // a readable millivolt figure; the physics is in the shape.
        const e = -N * (dPhi / dt) * 0.42
        prev.current = { t, x: xRef.current }
        setEmf(e)
        trace.current.push({ t, e })
        const cutoff = t - 4
        while (trace.current.length && trace.current[0].t < cutoff) trace.current.shift()
      }

      const el = cv.current
      if (el) {
        const span = 4
        const peak = Math.max(40, ...trace.current.map(p => Math.abs(p.e)))
        const f = begin(el, { x0: t - span, x1: t, y0: -peak * 1.15, y1: peak * 1.15, padL: 50 })
        grid(f, {
          xTicks: ticks(t - span, t, 4), yTicks: [-peak, -peak / 2, 0, peak / 2, peak],
          xFmt: v => (v - t).toFixed(1), yFmt: v => v.toFixed(0),
          xLabel: 't  [s]', yLabel: 'induced EMF  [mV]',
        })
        if (trace.current.length > 1) {
          curve(f, trace.current.map(p => [p.t, p.e] as [number, number]),
            { colour: '#38bdf8', width: 2, fill: 'rgba(56,189,248,0.06)' })
        }
      }
      raf.current = requestAnimationFrame(loop)
    }
    raf.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf.current)
  }, [auto, N, fluxAt])

  const pointer = (e: React.PointerEvent) => {
    if (!dragging.current) return
    const svg = svgRef.current!
    const r = svg.getBoundingClientRect()
    const px = ((e.clientX - r.left) / r.width) * 440
    setX(Math.max(20, Math.min(400, px)))
  }

  const phi = fluxAt(x)
  const needle = Math.max(-45, Math.min(45, emf * 0.35))
  const polarity = flipped ? -1 : 1

  return (
    <div className="sim">
      <div className="sim-stage sim-stage-tall">
        <svg ref={svgRef} viewBox="0 0 440 190" className="sim-svg sim-grab"
          onPointerDown={e => { dragging.current = true; setAuto(false); (e.target as Element).setPointerCapture?.(e.pointerId); pointer(e) }}
          onPointerMove={pointer}
          onPointerUp={() => { dragging.current = false }}
          onPointerLeave={() => { dragging.current = false }}
          role="img" aria-label="Bar magnet and coil connected to a galvanometer">

          {/* coil */}
          <g>
            {Array.from({ length: 7 }).map((_, k) => (
              <ellipse key={k} cx={COIL_X - 36 + k * 12} cy={86} rx={7} ry={34}
                fill="none" stroke="#b47b3f" strokeWidth="3.4" opacity={0.9} />
            ))}
            <text x={COIL_X} y={146} className="sim-lbl" fill="#aebad2" textAnchor="middle">
              coil · {N} turns
            </text>
          </g>

          {/* leads to the galvanometer */}
          <path d={`M ${COIL_X - 42} 86 H 60 V 168 H 380 V 86 H ${COIL_X + 42}`}
            fill="none" stroke="#223049" strokeWidth="2.5" />
          <g transform="translate(360 150)">
            <circle r="20" fill="#0b1322" stroke="#36486b" strokeWidth="2" />
            <line x1="0" y1="0" x2={18 * Math.sin((needle * Math.PI) / 180)}
              y2={-18 * Math.cos((needle * Math.PI) / 180)}
              stroke={Math.abs(emf) > 2 ? '#67e8f9' : '#55637d'} strokeWidth="2" />
            <circle r="2" fill="#9fb4d8" />
          </g>

          {/* field suggestion: a few flux arcs that grow near the coil */}
          <g opacity={Math.min(1, Math.abs(phi) * 1.6)}>
            {[18, 30, 42].map(r => (
              <ellipse key={r} cx={x} cy={86} rx={r * 1.5} ry={r}
                fill="none" stroke={polarity > 0 ? '#818cf8' : '#f472b6'} strokeWidth="1" opacity={0.35} />
            ))}
          </g>

          {/* magnet */}
          <g transform={`translate(${x} 86)`} style={{ cursor: 'grab' }}>
            <rect x={-34} y={-13} width={34} height={26} rx={3}
              fill={polarity > 0 ? '#2b4a8f' : '#8f2b4a'} stroke="#5b76b5" strokeWidth="1.5" />
            <rect x={0} y={-13} width={34} height={26} rx={3}
              fill={polarity > 0 ? '#8f2b4a' : '#2b4a8f'} stroke="#b55b76" strokeWidth="1.5" />
            <text x={-17} y={5} className="sim-lbl" fill="#dbe6ff" textAnchor="middle">{polarity > 0 ? 'N' : 'S'}</text>
            <text x={17} y={5} className="sim-lbl" fill="#ffdbe6" textAnchor="middle">{polarity > 0 ? 'S' : 'N'}</text>
          </g>
          <text x={x} y={40} className="sim-lbl" fill="#566279" textAnchor="middle">drag me</text>
        </svg>

        <canvas ref={cv} className="sim-plot" style={{ height: 170 }} />
      </div>

      <div className="sim-panel">
        <div className="row gap-2 wrap">
          <button className={auto ? 'btn btn-sm btn-primary' : 'btn btn-sm'} onClick={() => setAuto(a => !a)}>
            {auto ? 'Stop sweep' : 'Oscillate the magnet'}
          </button>
          <button className="btn btn-sm" onClick={() => setFlipped(f => !f)}>Reverse poles</button>
        </div>
        <Slider tex="N" value={N} min={10} max={600} step={10} unit=" turns" onChange={setN} format={v => v.toFixed(0)} />
        <Slider label="magnet strength" value={strength} min={0.2} max={2} step={0.05} unit="×" onChange={setStrength} />
        <div className="readouts">
          <Readout label="flux linkage Φ" value={(phi * 1000).toFixed(1)} unit=" mWb*" tone="var(--plasma)" />
          <Readout label="induced EMF" value={emf.toFixed(1)} unit=" mV" tone="var(--arc)" />
        </div>
        <p className="tiny dim" style={{ margin: 0 }}>
          Hold the magnet perfectly still inside the coil: the flux is at its maximum and the EMF
          is zero. Induction responds to the <em>rate of change</em> of flux, never to its value.
          Reverse the poles and the trace inverts — that sign is Lenz&rsquo;s law.
        </p>
        <p className="tiny dim" style={{ margin: 0 }}>
          *Flux is shown in normalised units: the dipole model has the right shape and limits,
          not a calibrated magnitude.
        </p>
      </div>
    </div>
  )
}
