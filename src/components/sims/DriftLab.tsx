import { useEffect, useRef, useState } from 'react'
import { Readout, Slider } from '../ui/Control'

/* Inside a copper conductor.
   Electrons move at roughly the Fermi velocity, 1.6×10⁶ m/s, in random
   directions, scattering every few tens of femtoseconds. An applied field
   adds a tiny systematic drift. On screen the drift is exaggerated about
   ten-billion-fold relative to the random motion — otherwise it could not
   be seen at all, which is precisely the point the instrument makes.
   All numbers in the readouts are the real ones for copper. */

const N_CU = 8.49e28          // free electrons per m³ (one per atom)
const E_CH = 1.602e-19
const M_E = 9.109e-31
const MU_300 = 4.38e-3        // mobility at 300 K, m²/V·s, from σ = 5.96×10⁷ S/m
const V_F = 1.57e6            // Fermi velocity, m/s

interface P { x: number; y: number; vx: number; vy: number; tx: number[]; ty: number[] }

export function DriftLab() {
  const [field, setField] = useState(0.02)      // V/m
  const [T, setT] = useState(300)               // K
  const cv = useRef<HTMLCanvasElement>(null)
  const raf = useRef(0)
  const parts = useRef<P[]>([])
  const flow = useRef({ net: 0, rate: 0 })
  const params = useRef({ field, T })
  params.current = { field, T }

  const mu = MU_300 * 300 / T                    // phonon-limited, ∝ 1/T
  const vd = mu * field                          // m/s
  const tau = mu * M_E / E_CH                    // s
  const rho = 1 / (N_CU * E_CH * mu)             // Ω·m
  const I1mm = N_CU * E_CH * 1e-6 * vd           // A in a 1 mm² wire

  useEffect(() => {
    const W = 480, H = 190, SPEED = 110
    if (!parts.current.length) {
      for (let i = 0; i < 70; i++) {
        const a = Math.random() * Math.PI * 2
        const x = Math.random() * W, y = 20 + Math.random() * (H - 40)
        parts.current.push({ x, y, vx: Math.cos(a) * SPEED, vy: Math.sin(a) * SPEED, tx: [x], ty: [y] })
      }
    }
    let last = 0, acc = 0
    const loop = (t: number) => {
      const dt = last ? Math.min((t - last) / 1000, 0.05) : 0
      last = t
      const { field: Ef, T: Tk } = params.current
      const muNow = MU_300 * 300 / Tk
      // on-screen drift: proportional to the real drift, scaled to be visible
      const drift = -muNow * Ef * 1.1e4            // px/s, leftward: electrons move against E
      const collideRate = 4 * Tk / 300               // visual scattering rate rises with T

      const el = cv.current
      if (el) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2)
        const cw = el.clientWidth
        if (el.width !== Math.round(cw * dpr)) { el.width = Math.round(cw * dpr); el.height = Math.round(cw * H / W * dpr) }
        const ctx = el.getContext('2d')!
        ctx.setTransform(dpr * cw / W, 0, 0, dpr * cw / W, 0, 0)
        ctx.clearRect(0, 0, W, H)

        // lattice ions, vibrating with temperature
        const amp = 0.6 * Math.sqrt(Tk / 300)
        ctx.fillStyle = '#c2703c55'
        for (let gx = 16; gx < W; gx += 32) for (let gy = 22; gy < H - 10; gy += 30) {
          ctx.beginPath()
          ctx.arc(gx + (Math.random() - .5) * amp * 2, gy + (Math.random() - .5) * amp * 2, 3.2, 0, Math.PI * 2)
          ctx.fill()
        }
        // conductor walls
        ctx.strokeStyle = '#27354f'; ctx.lineWidth = 2
        ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(W, 8); ctx.moveTo(0, H - 8); ctx.lineTo(W, H - 8); ctx.stroke()
        // counting gate
        ctx.setLineDash([4, 5]); ctx.strokeStyle = '#fbbf2477'; ctx.lineWidth = 1
        ctx.beginPath(); ctx.moveTo(W / 2, 10); ctx.lineTo(W / 2, H - 10); ctx.stroke(); ctx.setLineDash([])

        for (const p of parts.current) {
          if (Math.random() < collideRate * dt) {
            const a = Math.random() * Math.PI * 2
            p.vx = Math.cos(a) * SPEED; p.vy = Math.sin(a) * SPEED
          }
          const ox = p.x
          p.x += (p.vx + drift) * dt
          p.y += p.vy * dt
          if (p.y < 14) { p.y = 14; p.vy = Math.abs(p.vy) }
          if (p.y > H - 14) { p.y = H - 14; p.vy = -Math.abs(p.vy) }
          if (ox < W / 2 && p.x >= W / 2) flow.current.net += 1
          if (ox >= W / 2 && p.x < W / 2) flow.current.net -= 1
          let wrapped = false
          if (p.x < 0) { p.x += W; wrapped = true }
          if (p.x > W) { p.x -= W; wrapped = true }
          if (wrapped) { p.tx = []; p.ty = [] }
          p.tx.push(p.x); p.ty.push(p.y)
          if (p.tx.length > 7) { p.tx.shift(); p.ty.shift() }
          ctx.strokeStyle = '#22d3ee44'; ctx.lineWidth = 1.2
          ctx.beginPath(); p.tx.forEach((x, i) => i ? ctx.lineTo(x, p.ty[i]) : ctx.moveTo(x, p.ty[i])); ctx.stroke()
          ctx.fillStyle = '#67e8f9'
          ctx.beginPath(); ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2); ctx.fill()
        }

        // field arrow
        if (Ef > 0) {
          ctx.fillStyle = '#818cf8'; ctx.font = '11px ui-monospace, monospace'
          ctx.fillText('E →', W - 44, 22)
          ctx.fillStyle = '#38bdf8'
          ctx.fillText('conventional I →', W - 120, H - 14)
        }
      }

      acc += dt
      if (acc > 0.5) { flow.current.rate = flow.current.rate * 0.6 + (flow.current.net / acc) * 0.4; flow.current.net = 0; acc = 0 }
      raf.current = requestAnimationFrame(loop)
    }
    raf.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf.current)
  }, [])

  const [netShown, setNetShown] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setNetShown(flow.current.rate), 500)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="sim">
      <div className="sim-stage">
        <canvas ref={cv} className="sim-canvas" style={{ aspectRatio: '480 / 190' }} />
        <p className="tiny dim" style={{ margin: '.4rem 0 0' }}>
          Copper ion cores (amber) and free electrons (cyan). The dashed line counts net crossings.
          With no field the count hovers around zero however fast the electrons move — motion is not current.
        </p>
      </div>
      <div className="sim-panel">
        <Slider tex="E" value={field} min={0} max={0.1} step={0.001} unit=" V/m" onChange={setField} format={v => v.toFixed(3)} />
        <Slider tex="T" value={T} min={100} max={600} step={10} unit=" K" onChange={setT} format={v => v.toFixed(0)} />
        <div className="readouts">
          <Readout label="real drift speed" value={vd >= 1e-3 ? (vd * 1e3).toFixed(3) : (vd * 1e6).toFixed(1)} unit={vd >= 1e-3 ? ' mm/s' : ' µm/s'} tone="var(--cyan)" />
          <Readout label="random (Fermi) speed" value="1.57" unit=" ×10⁶ m/s" tone="var(--ink-2)" />
          <Readout label="ratio" value={vd > 0 ? (V_F / vd).toExponential(1) : '∞'} unit="" tone="var(--plasma)" />
          <Readout label="mean free time" value={(tau * 1e15).toFixed(0)} unit=" fs" tone="var(--ember)" />
          <Readout label="resistivity" value={(rho * 1e8).toFixed(2)} unit=" ×10⁻⁸ Ω·m" tone="var(--fault)" />
          <Readout label="current, 1 mm² wire" value={I1mm.toFixed(2)} unit=" A" tone="var(--flux)" />
        </div>
        <p className="tiny dim" style={{ margin: 0 }}>
          Net flow across the gate: <span className="mono" style={{ color: 'var(--cyan)' }}>{netShown.toFixed(1)}</span> /s on screen
          {field > 0 ? ' (negative: electrons drift against the field)' : ''}.
          Raise the temperature: scattering gets more frequent, mobility falls, and the same field gives less current —
          that is why a metal&rsquo;s resistance rises when it is hot.
        </p>
        <p className="tiny dim" style={{ margin: 0 }}>
          Drift is drawn roughly 10¹⁰ times exaggerated relative to the random motion. Shown honestly to scale,
          the electrons would appear not to drift at all.
        </p>
      </div>
    </div>
  )
}
