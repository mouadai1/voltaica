import { useEffect, useRef, useState } from 'react'
import { Readout, Slider } from '../ui/Control'

/** A single-phase load on a 230 V, 50 Hz supply. The load is R in series
 *  with a reactance X (positive: inductive, negative: capacitive); a shunt
 *  capacitor bank can be added at the load for power-factor correction.
 *  Left: the phasors, rotating slowly. Right: v(t), i(t) and p(t). */
const V = 230, F = 50, W = 2 * Math.PI * F

export function PhasorLab() {
  const [R, setR] = useState(8)        // Ω
  const [X, setX] = useState(6)        // Ω (+L, −C)
  const [Qc, setQc] = useState(0)      // kvar of shunt capacitors
  const [spin, setSpin] = useState(true)
  const ph = useRef<HTMLCanvasElement>(null)
  const wf = useRef<HTMLCanvasElement>(null)
  const raf = useRef(0)

  // load branch
  const Z2 = R * R + X * X
  const IlRe = V * R / Z2, IlIm = -V * X / Z2          // I = V / (R + jX)
  // capacitor branch: Ic = jωC V, with Qc = V²ωC
  const IcIm = (Qc * 1000) / V
  const IRe = IlRe, IIm = IlIm + IcIm
  const Imag = Math.hypot(IRe, IIm)
  const phi = Math.atan2(-IIm, IRe)                    // angle by which I lags V
  const P = V * IRe, Qn = -V * IIm, S = V * Imag
  const pf = S > 0 ? P / S : 1
  const IlMag = Math.hypot(IlRe, IlIm)

  const params = useRef({ IRe, IIm, Imag, phi, P, S, spin })
  params.current = { IRe, IIm, Imag, phi, P, S, spin }

  useEffect(() => {
    let theta = 0, last = performance.now()
    const draw = (now: number) => {
      const p = params.current
      const dt = (now - last) / 1000; last = now
      if (p.spin) theta = (theta + dt * 2 * Math.PI * 0.25) % (2 * Math.PI)   // 50 Hz shown at 0.25 Hz
      drawPhasors(ph.current, theta, p.Imag, p.phi)
      drawWaves(wf.current, theta, p.Imag, p.phi, p.P)
      raf.current = requestAnimationFrame(draw)
    }
    raf.current = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf.current)
  }, [])

  const kind = Math.abs(Qn) < 1 ? 'unity power factor' : Qn > 0 ? 'lagging (inductive)' : 'leading (capacitive)'

  return (
    <div className="sim">
      <div className="sim-stage sim-stage-tall">
        <div className="row gap-2 wrap" style={{ marginBottom: '.6rem' }}>
          <span className="chip mono">{kind}</span>
          <label className="row gap-2 small muted" style={{ cursor: 'pointer' }}>
            <input type="checkbox" checked={spin} onChange={e => setSpin(e.target.checked)} /> rotate
          </label>
        </div>
        <div className="phasor-grid">
          <canvas ref={ph} className="sim-plot" style={{ height: 230 }} aria-label="Phasor diagram" />
          <canvas ref={wf} className="sim-plot" style={{ height: 230 }} aria-label="Waveforms" />
        </div>
        <div className="row gap-3 wrap tiny" style={{ marginTop: '.4rem' }}>
          <span><i className="swatch" style={{ background: '#38bdf8' }} />v — 230 V rms</span>
          <span><i className="swatch" style={{ background: '#fbbf24' }} />i — supply current</span>
          <span><i className="swatch" style={{ background: '#34d399' }} />p(t) and its average P</span>
        </div>
      </div>
      <div className="sim-panel">
        <Slider tex="R" value={R} min={1} max={40} step={0.5} unit=" Ω" onChange={setR} format={v => v.toFixed(1)} />
        <Slider label="reactance (+L / −C)" tex="X" value={X} min={-30} max={30} step={0.5} unit=" Ω" onChange={setX} format={v => v.toFixed(1)} />
        <Slider label="shunt capacitors" tex="Q_C" value={Qc} min={0} max={6} step={0.1} unit=" kvar" onChange={setQc} format={v => v.toFixed(1)} />
        <div className="readouts">
          <Readout label="supply current" value={Imag.toFixed(1)} unit=" A" tone="var(--ember)" />
          <Readout label="power factor" value={pf.toFixed(3)} unit="" tone="var(--flux)" />
          <Readout tex="P" value={(P / 1000).toFixed(2)} unit=" kW" tone="var(--flux)" />
          <Readout tex="Q" value={(Qn / 1000).toFixed(2)} unit=" kvar" tone="var(--plasma)" />
          <Readout tex="S" value={(S / 1000).toFixed(2)} unit=" kVA" tone="var(--arc)" />
          <Readout label="load current" value={IlMag.toFixed(1)} unit=" A" tone="var(--ink-2)" />
        </div>
        <p className="tiny dim" style={{ margin: 0 }}>
          Add capacitors and watch the supply current fall while the load current and the real
          power stay exactly where they were. Overdo it and the power factor falls again, now leading.
        </p>
      </div>
    </div>
  )
}

function setup(c: HTMLCanvasElement | null) {
  if (!c) return null
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const w = c.clientWidth, h = c.clientHeight
  if (c.width !== Math.round(w * dpr) || c.height !== Math.round(h * dpr)) {
    c.width = Math.max(1, Math.round(w * dpr)); c.height = Math.max(1, Math.round(h * dpr))
  }
  const ctx = c.getContext('2d')!
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h)
  return { ctx, w, h }
}

function arrow(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, col: string, wdt = 2.4) {
  const a = Math.atan2(y1 - y0, x1 - x0), len = Math.hypot(x1 - x0, y1 - y0)
  ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = wdt
  ctx.shadowColor = col; ctx.shadowBlur = 8
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke()
  if (len > 8) {
    ctx.beginPath(); ctx.moveTo(x1, y1)
    ctx.lineTo(x1 - 9 * Math.cos(a - 0.4), y1 - 9 * Math.sin(a - 0.4))
    ctx.lineTo(x1 - 9 * Math.cos(a + 0.4), y1 - 9 * Math.sin(a + 0.4))
    ctx.closePath(); ctx.fill()
  }
  ctx.restore()
}

function drawPhasors(c: HTMLCanvasElement | null, theta: number, Imag: number, phi: number) {
  const s = setup(c); if (!s) return
  const { ctx, w, h } = s
  const cx = w / 2, cy = h / 2, r = Math.min(w, h) * 0.4
  ctx.strokeStyle = '#141d2f'; ctx.lineWidth = 1
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke()
  ctx.beginPath(); ctx.moveTo(cx - r - 8, cy); ctx.lineTo(cx + r + 8, cy); ctx.moveTo(cx, cy - r - 8); ctx.lineTo(cx, cy + r + 8); ctx.stroke()
  // projection axis label: the real axis is what a scope sees
  ctx.fillStyle = '#566279'; ctx.font = '10px ui-monospace, monospace'; ctx.textAlign = 'right'
  ctx.fillText('Re', cx + r + 6, cy - 4)
  const Iscale = r / Math.max(Imag, 40) * 0.95
  const vx = cx + r * Math.cos(theta), vy = cy - r * Math.sin(theta)
  const ia = theta - phi, il = Imag * Iscale
  const ix = cx + il * Math.cos(ia), iy = cy - il * Math.sin(ia)
  // angle arc
  if (Math.abs(phi) > 0.02) {
    ctx.save(); ctx.strokeStyle = '#34d399'; ctx.lineWidth = 1.2
    ctx.beginPath(); ctx.arc(cx, cy, r * 0.28, -theta, -ia, phi < 0); ctx.stroke()
    ctx.fillStyle = '#34d399'; ctx.textAlign = 'left'
    ctx.fillText(`φ ${(phi * 180 / Math.PI).toFixed(1)}°`, cx + 8, cy + r * 0.28 + 14); ctx.restore()
  }
  arrow(ctx, cx, cy, vx, vy, '#38bdf8', 2.6)
  arrow(ctx, cx, cy, ix, iy, '#fbbf24', 2.4)
  // projections onto the real axis
  ctx.save(); ctx.setLineDash([2, 3]); ctx.strokeStyle = 'rgba(56,189,248,.35)'
  ctx.beginPath(); ctx.moveTo(vx, vy); ctx.lineTo(vx, cy); ctx.stroke()
  ctx.strokeStyle = 'rgba(251,191,36,.35)'; ctx.beginPath(); ctx.moveTo(ix, iy); ctx.lineTo(ix, cy); ctx.stroke(); ctx.restore()
}

function drawWaves(c: HTMLCanvasElement | null, theta: number, Imag: number, phi: number, P: number) {
  const s = setup(c); if (!s) return
  const { ctx, w, h } = s
  const padL = 8, padR = 8, mid = h * 0.42
  const Vp = V * Math.SQRT2, Ip = Imag * Math.SQRT2
  const Pmax = Math.max(V * Math.max(Imag, 40) * 2, 1)
  const yV = (v: number) => mid - (v / Vp) * h * 0.3
  const yI = (i: number) => mid - (i / (Math.SQRT2 * Math.max(Imag, 40))) * h * 0.3
  const yP = (p: number) => h * 0.92 - (p / Pmax) * h * 0.42
  ctx.strokeStyle = '#141d2f'; ctx.lineWidth = 1
  ctx.beginPath(); ctx.moveTo(padL, mid); ctx.lineTo(w - padR, mid); ctx.moveTo(padL, yP(0)); ctx.lineTo(w - padR, yP(0)); ctx.stroke()
  const N = 260, cyc = 2
  const pts = (fn: (a: number) => number, col: string, wdt: number) => {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = wdt; ctx.shadowColor = col; ctx.shadowBlur = 6
    ctx.beginPath()
    for (let i = 0; i <= N; i++) {
      const a = theta - (1 - i / N) * cyc * 2 * Math.PI   // time runs left to right; newest sample at the right
      const x = padL + (i / N) * (w - padL - padR)
      const y = fn(a)
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y)
    }
    ctx.stroke(); ctx.restore()
  }
  pts(a => yV(Vp * Math.cos(a)), '#38bdf8', 2)
  pts(a => yI(Ip * Math.cos(a - phi)), '#fbbf24', 2)
  pts(a => yP(Vp * Math.cos(a) * Ip * Math.cos(a - phi)), '#34d399', 1.6)
  ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = '#34d399'
  ctx.beginPath(); ctx.moveTo(padL, yP(P)); ctx.lineTo(w - padR, yP(P)); ctx.stroke(); ctx.restore()
  ctx.fillStyle = '#7b8aa6'; ctx.font = '10px ui-monospace, monospace'; ctx.textAlign = 'right'
  ctx.fillText('p(t)', w - padR, yP(0) - 4)
  ctx.fillText(`${W.toFixed(0)} rad/s, slowed`, w - padR, 12)
}
