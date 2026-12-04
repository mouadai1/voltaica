import { useCallback, useEffect, useRef, useState } from 'react'
import { Readout, Segmented, Slider } from '../ui/Control'

/* Coulomb's law and the field it produces.
   The canvas is 40 cm wide, charges are in nanocoulombs, and every
   number shown is computed from  F = k q₁q₂ / r²  and  E = k q / r²
   with k = 8.9875 × 10⁹ N·m²/C². Arrow length is a logarithmic
   function of |E| so the whole field stays visible at once; the
   colour carries the magnitude. */

const K = 8.9875e9
const CM_PER_PX = 40 / 520      // canvas is 520 units ≡ 40 cm

interface Chg { x: number; y: number; q: number }

export function CoulombField() {
  const [q1, setQ1] = useState(12)        // nC
  const [q2, setQ2] = useState(-12)       // nC
  const [charges, setCharges] = useState<Chg[]>([
    { x: 170, y: 140, q: 12 }, { x: 350, y: 140, q: -12 },
  ])
  const [showLines, setShowLines] = useState(true)
  const [view, setView] = useState<'field' | 'potential'>('field')
  const [hover, setHover] = useState<{ x: number; y: number } | null>(null)
  const cv = useRef<HTMLCanvasElement>(null)
  const drag = useRef<number | null>(null)

  const cs: Chg[] = [{ ...charges[0], q: q1 }, { ...charges[1], q: q2 }]

  const potential = useCallback((px: number, py: number, list: Chg[]) => {
    let v = 0
    for (const c of list) {
      const r = Math.max(0.004, Math.hypot(px - c.x, py - c.y) * CM_PER_PX / 100)
      v += K * (c.q * 1e-9) / r
    }
    return v
  }, [])

  const field = useCallback((px: number, py: number, list: Chg[]) => {
    let ex = 0, ey = 0
    for (const c of list) {
      const dx = (px - c.x) * CM_PER_PX / 100      // m
      const dy = (py - c.y) * CM_PER_PX / 100
      const r2 = dx * dx + dy * dy
      const r = Math.sqrt(r2)
      if (r < 0.004) continue
      const e = K * (c.q * 1e-9) / r2
      ex += e * dx / r
      ey += e * dy / r
    }
    return { ex, ey, mag: Math.hypot(ex, ey) }
  }, [])

  useEffect(() => {
    const el = cv.current; if (!el) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = el.clientWidth, h = el.clientHeight
    el.width = w * dpr; el.height = h * dpr
    const ctx = el.getContext('2d')!
    ctx.setTransform(dpr * (w / 520), 0, 0, dpr * (w / 520), 0, 0)
    const H = 280
    ctx.clearRect(0, 0, 520, H)

    if (view === 'potential') {
      // Potential terrain at half resolution, on a signed log scale so both
      // the steep wells near the charges and the gentle far field are legible.
      // Where the banded level changes between neighbouring pixels, an
      // equipotential line is drawn.
      const GW = 260, GH = 140
      const off = document.createElement('canvas'); off.width = GW; off.height = GH
      const octx = off.getContext('2d')!
      const img = octx.createImageData(GW, GH)
      const VREF = 60, VMAX = 8000
      const norm = (v: number) => Math.sign(v) * Math.log10(1 + Math.abs(v) / VREF) / Math.log10(1 + VMAX / VREF)
      const level = new Int16Array(GW * GH)
      const vals = new Float32Array(GW * GH)
      for (let gy = 0; gy < GH; gy++) for (let gx = 0; gx < GW; gx++) {
        const n = Math.max(-1, Math.min(1, norm(potential(gx * 2 + 1, gy * 2 + 1, cs))))
        vals[gy * GW + gx] = n
        level[gy * GW + gx] = Math.floor(n * 12)
      }
      for (let gy = 0; gy < GH; gy++) for (let gx = 0; gx < GW; gx++) {
        const i = gy * GW + gx, n = vals[i], k = i * 4
        const a = Math.abs(n)
        let r = 8 + a * 20, g = 12 + a * 14, b = 26 + a * 22
        if (n > 0) { r = 18 + a * 210; g = 22 + a * 70; b = 40 + a * 60 }
        if (n < 0) { r = 20 + a * 60; g = 30 + a * 110; b = 50 + a * 200 }
        const edge = (gx > 0 && level[i - 1] !== level[i]) || (gy > 0 && level[i - GW] !== level[i])
        if (edge) { r = Math.min(255, r + 70); g = Math.min(255, g + 70); b = Math.min(255, b + 70) }
        img.data[k] = r; img.data[k + 1] = g; img.data[k + 2] = b; img.data[k + 3] = 255
      }
      octx.putImageData(img, 0, 0)
      ctx.imageSmoothingEnabled = true
      ctx.drawImage(off, 0, 0, 520, 280)
    }

    // field arrows on a staggered lattice
    const step = 26
    if (view === 'field') for (let gy = step / 2; gy < H; gy += step) {
      for (let gx = step / 2 + ((Math.round(gy / step) % 2) * step) / 2; gx < 520; gx += step) {
        const { ex, ey, mag } = field(gx, gy, cs)
        if (mag < 1) continue
        const norm = Math.min(1, Math.log10(1 + mag) / 5.2)
        const len = 6 + norm * 15
        const ux = ex / mag, uy = ey / mag
        const a = 0.18 + norm * 0.8
        ctx.strokeStyle = `rgba(${Math.round(90 + norm * 70)},${Math.round(170 + norm * 40)},248,${a})`
        ctx.lineWidth = 1 + norm * 1.2
        ctx.beginPath()
        ctx.moveTo(gx - ux * len / 2, gy - uy * len / 2)
        ctx.lineTo(gx + ux * len / 2, gy + uy * len / 2)
        ctx.stroke()
        // arrowhead
        ctx.beginPath()
        const hx = gx + ux * len / 2, hy = gy + uy * len / 2
        ctx.moveTo(hx, hy)
        ctx.lineTo(hx - ux * 4 - uy * 2.6, hy - uy * 4 + ux * 2.6)
        ctx.lineTo(hx - ux * 4 + uy * 2.6, hy - uy * 4 - ux * 2.6)
        ctx.closePath()
        ctx.fillStyle = `rgba(${Math.round(90 + norm * 70)},${Math.round(170 + norm * 40)},248,${a})`
        ctx.fill()
      }
    }

    // field lines traced outward from each positive charge
    if (showLines && view === 'field') {
      ctx.lineWidth = 1.2
      for (const c of cs) {
        if (c.q === 0) continue
        const n = 14
        for (let i = 0; i < n; i++) {
          const th = (i / n) * Math.PI * 2
          let px = c.x + Math.cos(th) * 9
          let py = c.y + Math.sin(th) * 9
          ctx.beginPath(); ctx.moveTo(px, py)
          ctx.strokeStyle = c.q > 0 ? 'rgba(248,113,113,0.33)' : 'rgba(129,140,248,0.33)'
          for (let s = 0; s < 260; s++) {
            const { ex, ey, mag } = field(px, py, cs)
            if (mag < 0.5) break
            const dir = c.q > 0 ? 1 : -1
            px += (dir * ex / mag) * 2.4
            py += (dir * ey / mag) * 2.4
            if (px < -20 || px > 540 || py < -20 || py > H + 20) break
            if (cs.some(o => o !== c && Math.hypot(px - o.x, py - o.y) < 9)) break
            ctx.lineTo(px, py)
          }
          ctx.stroke()
        }
      }
    }

    // charges
    for (const c of cs) {
      const r = 9 + Math.min(9, Math.abs(c.q) * 0.28)
      ctx.beginPath(); ctx.arc(c.x, c.y, r, 0, Math.PI * 2)
      ctx.fillStyle = c.q >= 0 ? '#ef5f5f' : '#6f7bf0'
      ctx.shadowColor = c.q >= 0 ? '#ef5f5f' : '#6f7bf0'; ctx.shadowBlur = 16
      ctx.fill(); ctx.shadowBlur = 0
      ctx.strokeStyle = '#0b1020'; ctx.lineWidth = 2; ctx.stroke()
      ctx.fillStyle = '#fff'; ctx.font = 'bold 13px ui-sans-serif, system-ui'
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
      ctx.fillText(c.q >= 0 ? '+' : '−', c.x, c.y + 0.5)
    }
  }, [cs, field, potential, showLines, view])

  const pointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const el = cv.current!; const r = el.getBoundingClientRect()
    const px = ((e.clientX - r.left) / r.width) * 520
    const py = ((e.clientY - r.top) / r.height) * 280
    if (drag.current === null) {
      const hit = cs.findIndex(c => Math.hypot(px - c.x, py - c.y) < 22)
      if (hit < 0) return
      drag.current = hit
    }
    const i = drag.current
    setCharges(prev => prev.map((c, k) => k === i
      ? { ...c, x: Math.max(22, Math.min(498, px)), y: Math.max(22, Math.min(258, py)) }
      : c))
  }

  const dx = (cs[1].x - cs[0].x) * CM_PER_PX
  const dy = (cs[1].y - cs[0].y) * CM_PER_PX
  const rcm = Math.hypot(dx, dy)
  const F = K * Math.abs(q1 * 1e-9 * q2 * 1e-9) / Math.pow(rcm / 100, 2)
  const attract = q1 * q2 < 0

  return (
    <div className="sim">
      <div className="sim-stage sim-stage-tall">
        <canvas ref={cv} className="sim-canvas sim-grab" style={{ height: 280 }}
          onPointerDown={e => { (e.target as Element).setPointerCapture?.(e.pointerId); pointer(e) }}
          onPointerMove={e => {
            if (drag.current !== null) { pointer(e); return }
            const r = cv.current!.getBoundingClientRect()
            setHover({ x: ((e.clientX - r.left) / r.width) * 520, y: ((e.clientY - r.top) / r.height) * 280 })
          }}
          onPointerUp={() => { drag.current = null }}
          onPointerLeave={() => { drag.current = null; setHover(null) }} />
        <p className="tiny dim" style={{ margin: '.4rem 0 0' }}>
          Drag either charge. The frame is 40 cm across.
        </p>
      </div>

      <div className="sim-panel">
        <Slider tex="q_1" value={q1} min={-30} max={30} step={1} unit=" nC" onChange={setQ1} format={v => v.toFixed(0)} />
        <Slider tex="q_2" value={q2} min={-30} max={30} step={1} unit=" nC" onChange={setQ2} format={v => v.toFixed(0)} />
        <Segmented<'field' | 'potential'> value={view} onChange={setView}
          options={[{ id: 'field', label: 'Field' }, { id: 'potential', label: 'Potential' }]} />
        {view === 'field' && (
          <label className="row gap-2 small muted" style={{ cursor: 'pointer' }}>
          <input type="checkbox" checked={showLines} onChange={e => setShowLines(e.target.checked)} />
          trace field lines
        </label>
        )}
        <div className="readouts">
          <Readout tex="r" value={rcm.toFixed(1)} unit=" cm" tone="var(--ink-2)" />
          {hover && (() => {
            const v = potential(hover.x, hover.y, cs)
            return <Readout label="V at cursor" value={Math.abs(v) >= 1000 ? (v / 1000).toFixed(2) : v.toFixed(0)} unit={Math.abs(v) >= 1000 ? ' kV' : ' V'} tone={v >= 0 ? 'var(--fault)' : 'var(--arc)'} />
          })()}
          <Readout tex="|F|" value={F >= 1e-3 ? (F * 1e3).toFixed(2) : (F * 1e6).toFixed(1)}
            unit={F >= 1e-3 ? ' mN' : ' µN'} tone={attract ? 'var(--flux)' : 'var(--fault)'} />
        </div>
        <p className="tiny" style={{ margin: 0, color: attract ? 'var(--flux)' : 'var(--fault)' }}>
          {q1 === 0 || q2 === 0 ? 'No force: one charge is zero.' : attract ? 'Opposite signs → attraction.' : 'Like signs → repulsion.'}
        </p>
        <p className="tiny dim" style={{ margin: 0 }}>
          Halve the separation and watch the force quadruple. That factor of four, and not the
          attraction itself, is what Coulomb had to build a torsion balance to measure.
        </p>
      </div>
    </div>
  )
}
