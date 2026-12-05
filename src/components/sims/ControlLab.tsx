import { useEffect, useMemo, useRef, useState } from 'react'
import { Readout, Segmented, Slider } from '../ui/Control'
import { begin, curve, grid, ticks, vline } from '../../lib/plot'

type View = 'step' | 'bode'

/* A unity-feedback loop: PID controller C(s) = Kp + Ki/s + Kd·s/(1 + s·Kd/(N·Kp))
   (derivative filtered, N = 10) driving a plant G(s) = K/(τs + 1)² · e^(−sT).
   Step response by Euler integration (dt = 1 ms) with a delay buffer;
   open-loop L(jω) = C·G evaluated on a log grid for gain and phase margins.
   Defaults are a well-damped PI-D design for the adv-01 task. */

const DT = 0.001, TEND = 12, N = 10

function stepResponse(K: number, tau: number, T: number, kp: number, ki: number, kd: number) {
  const nDelay = Math.max(0, Math.round(T / DT))
  const buf = new Array(nDelay + 1).fill(0)
  let x1 = 0, x2 = 0, integ = 0, dState = 0, yPrev = 0
  const Tf = kd > 0 && kp > 0 ? kd / (N * kp) : 0.001
  const pts: [number, number][] = []
  const u: [number, number][] = []
  let peak = 0, settle = 0, umax = 0
  for (let k = 0; k * DT <= TEND; k++) {
    const t = k * DT
    const y = x2
    const e = 1 - y
    integ += ki * e * DT
    // filtered derivative on measurement (avoids derivative kick)
    const dRaw = -(y - yPrev) / DT
    dState += (DT / (Tf + DT)) * (dRaw - dState)
    yPrev = y
    let uc = kp * e + integ + kd * dState
    uc = Math.max(-50, Math.min(50, uc))
    buf.push(uc); const ud = buf.shift() as number
    x1 += (DT / tau) * (K * ud - x1)
    x2 += (DT / tau) * (x1 - x2)
    if (k % 10 === 0) { pts.push([t, y]); u.push([t, uc]) }
    if (y > peak) peak = y
    if (Math.abs(y - 1) > 0.02) settle = t
    umax = Math.max(umax, Math.abs(uc))
  }
  return { pts, u, peak, settle, final: x2, umax }
}

function loop(w: number, K: number, tau: number, T: number, kp: number, ki: number, kd: number) {
  // complex arithmetic by hand: C = kp + ki/(jw) + kd jw /(1 + jw Tf)
  const Tf = kd > 0 && kp > 0 ? kd / (N * kp) : 0
  const dRe = (kd * w * w * Tf) / (1 + (w * Tf) ** 2), dIm = (kd * w) / (1 + (w * Tf) ** 2)
  const cRe = kp + dRe, cIm = -ki / w + dIm
  const gMag = K / (1 + (w * tau) ** 2), gPh = -2 * Math.atan(w * tau) - w * T
  const cMag = Math.hypot(cRe, cIm), cPh = Math.atan2(cIm, cRe)
  return { mag: cMag * gMag, ph: cPh + gPh }
}

export function ControlLab() {
  const [K, setK] = useState(1)
  const [tau, setTau] = useState(1)
  const [T, setT] = useState(0.1)
  const [kp, setKp] = useState(2)
  const [ki, setKi] = useState(1)
  const [kd, setKd] = useState(0.5)
  const [view, setView] = useState<View>('step')
  const cv = useRef<HTMLCanvasElement>(null)

  const sr = useMemo(() => stepResponse(K, tau, T, kp, ki, kd), [K, tau, T, kp, ki, kd])
  const bode = useMemo(() => {
    const pts: { lw: number; db: number; deg: number }[] = []
    let prev = 0, unwrap = 0
    for (let i = 0; i <= 400; i++) {
      const lw = -2 + (i / 400) * 4
      const r = loop(10 ** lw, K, tau, T, kp, ki, kd)
      let ph = (r.ph * 180) / Math.PI
      if (i > 0) { while (ph + unwrap - prev > 180) unwrap -= 360; while (ph + unwrap - prev < -180) unwrap += 360 }
      ph += unwrap; prev = ph
      pts.push({ lw, db: 20 * Math.log10(r.mag), deg: ph })
    }
    let wc: number | null = null, pm: number | null = null, w180: number | null = null, gm: number | null = null
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i]
      if (wc === null && a.db >= 0 && b.db < 0) { const t = a.db / (a.db - b.db); wc = a.lw + t * (b.lw - a.lw); pm = 180 + a.deg + t * (b.deg - a.deg) }
      if (w180 === null && a.deg > -180 && b.deg <= -180) { const t = (a.deg + 180) / (a.deg - b.deg); w180 = a.lw + t * (b.lw - a.lw); gm = -(a.db + t * (b.db - a.db)) }
    }
    return { pts, wc, pm, w180, gm }
  }, [K, tau, T, kp, ki, kd])

  const unstable = !isFinite(sr.final) || Math.abs(sr.final) > 5 || (bode.pm !== null && bode.pm < 0)

  useEffect(() => {
    const el = cv.current; if (!el) return
    if (view === 'step') {
      const f = begin(el, { x0: 0, x1: TEND, y0: 0, y1: 2, padL: 44 })
      grid(f, { xTicks: ticks(0, TEND, 6), yTicks: ticks(0, 2, 4), xFmt: v => v.toFixed(0), yFmt: v => v.toFixed(1), xLabel: 'time  [s]', yLabel: 'output y  (setpoint 1)' })
      curve(f, [[0, 1], [TEND, 1]], { colour: '#64748b', width: 1, dash: [4, 4] })
      curve(f, sr.pts.map(([t, y]) => [t, Math.max(-0.1, Math.min(2.1, y))] as [number, number]), { colour: unstable ? '#f87171' : '#38bdf8', width: 2.4 })
    } else {
      const f = begin(el, { x0: -2, x1: 2, y0: -60, y1: 40, padL: 44 })
      grid(f, { xTicks: [-2, -1, 0, 1, 2], yTicks: [-60, -40, -20, 0, 20, 40], xFmt: v => `10^${v}`, yFmt: v => v.toFixed(0), xLabel: 'ω  [rad/s]', yLabel: '|L| [dB]  ·  phase ÷ 5 [°]' })
      curve(f, [[-2, 0], [2, 0]], { colour: '#64748b', width: 1, dash: [4, 4] })
      curve(f, bode.pts.map(p => [p.lw, Math.max(-60, Math.min(40, p.db))] as [number, number]), { colour: '#fbbf24', width: 2.2 })
      // phase scaled by 1/5 so −180° sits at −36 on the same axis
      curve(f, bode.pts.map(p => [p.lw, Math.max(-60, Math.min(40, p.deg / 5))] as [number, number]), { colour: '#f472b6', width: 1.8 })
      curve(f, [[-2, -36], [2, -36]], { colour: '#f472b6', width: 1, dash: [2, 4] })
      if (bode.wc !== null) vline(f, bode.wc, '#34d399', 'ωc')
    }
  }, [sr, bode, view, unstable])

  const os = Math.max(0, (sr.peak - 1) * 100)
  return (
    <div className="sim">
      <div className="sim-stage sim-stage-tall">
        <div className="row gap-2 wrap" style={{ marginBottom: '.7rem' }}>
          <Segmented<View> value={view} onChange={setView} options={[{ id: 'step', label: 'Step response' }, { id: 'bode', label: 'Bode (open loop)' }]} />
          <span className={`chip mono ${unstable ? 'chip-warn' : ''}`}>{unstable ? 'UNSTABLE closed loop' : `stable · PM ${bode.pm?.toFixed(0) ?? '∞'}°`}</span>
        </div>
        <canvas ref={cv} className="sim-plot" style={{ height: 260 }} />
        <p className="tiny dim" style={{ margin: '.4rem 0 0' }}>
          {view === 'step' ? 'Unity feedback; PID with filtered derivative on the measurement; actuator limited to ±50.' : 'Gold: open-loop gain in dB. Pink: phase divided by 5 (the dotted line is −180°). Phase margin is read where gold crosses 0 dB.'}
        </p>
      </div>
      <div className="sim-panel">
        <Slider label="Plant gain K" value={K} min={0.2} max={5} step={0.1} unit="" onChange={setK} format={v => v.toFixed(1)} />
        <Slider label="Plant time constant τ (×2 lags)" value={tau} min={0.1} max={3} step={0.05} unit=" s" onChange={setTau} format={v => v.toFixed(2)} />
        <Slider label="Dead time T" value={T} min={0} max={2} step={0.01} unit=" s" onChange={setT} format={v => v.toFixed(2)} />
        <Slider label="Kp" value={kp} min={0} max={10} step={0.1} unit="" onChange={setKp} format={v => v.toFixed(1)} />
        <Slider label="Ki" value={ki} min={0} max={5} step={0.05} unit=" /s" onChange={setKi} format={v => v.toFixed(2)} />
        <Slider label="Kd" value={kd} min={0} max={3} step={0.05} unit=" s" onChange={setKd} format={v => v.toFixed(2)} />
        <div className="readouts">
          <Readout label="overshoot" value={unstable ? '—' : os.toFixed(1)} unit=" %" tone="var(--ember)" />
          <Readout label="settling (2 %)" value={unstable ? '—' : sr.settle.toFixed(2)} unit=" s" tone="var(--flux)" />
          <Readout label="phase margin" value={bode.pm !== null ? bode.pm.toFixed(1) : '—'} unit="°" tone="var(--plasma)" />
          <Readout label="gain margin" value={bode.gm !== null ? bode.gm.toFixed(1) : '∞'} unit=" dB" tone="var(--plasma)" />
          <Readout label="crossover ωc" value={bode.wc !== null ? (10 ** bode.wc).toFixed(2) : '—'} unit=" rad/s" tone="var(--arc)" />
          <Readout label="peak actuator |u|" value={sr.umax.toFixed(1)} unit="" tone="var(--arc)" />
        </div>
      </div>
    </div>
  )
}
