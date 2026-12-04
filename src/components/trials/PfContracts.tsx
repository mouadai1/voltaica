import { useMemo, useState } from 'react'
import { Markup } from '../../lib/Markup'

/* Power-factor contracts.
   Three sites, each specified the way a compensation tender is: a load at
   day and at night, a transformer, a short-circuit level, and whether drives
   are present. The player chooses the bank size, fixed or automatic with a
   step size, and whether to detune. The model is the one the lesson uses:
   Qc = P(tan φ1 − tan φ2), resonance at h = √(Ssc/Qc), a controller that
   switches the most steps it can without going leading. */

type Mode = 'fixed' | 'auto'
interface Pick { total: number; mode: Mode; step: 25 | 50 | 100; detuned: boolean }
interface Check { label: string; ok: boolean; detail: string }

interface Site {
  title: string
  brief: string
  day: { P: number; Q: number }      // kW, kvar
  night: { P: number; Q: number }
  sTx: number                          // transformer kVA
  ssc: number                          // MVA at the busbar
  drives: boolean
  pfDay: number
  pfNight?: number
  init: Pick
  debrief: string
}

const HARM = [5, 7, 11, 13]
const pf = (P: number, Q: number) => P / Math.hypot(P, Q)

/** Steps switched by an automatic controller: as many as possible without going leading. */
const stepsOn = (Q: number, p: Pick) => {
  if (p.mode === 'fixed') return p.total
  const n = Math.floor(p.total / p.step)
  const k = Math.min(n, Math.floor((Q + 1e-6) / p.step))
  return Math.max(0, k) * p.step
}

const SITES: Site[] = [
  {
    title: 'Site I — a packaging plant',
    brief: `$400\\ \\text{kW}$ at power factor $0.75$ by day, $250\\ \\text{kW}$ with $240\\ \\text{kvar}$ at night. Reach $\\text{PF} \\ge 0.95$ by day, **never lead** at night, $630\\ \\text{kVA}$ transformer. No drives. The client asks for the simplest bank that does the job.`,
    day: { P: 400, Q: 352.8 }, night: { P: 250, Q: 240 }, sTx: 630, ssc: 12, drives: false, pfDay: 0.95,
    init: { total: 100, mode: 'fixed', step: 50, detuned: false },
    debrief: `$Q_C = 400(\\tan\\phi_1 - \\tan\\phi_2) = 221\\ \\text{kvar}$, so a fixed bank must be at least $225$ kvar — and at most $240$, or it leads at night. A fixed **225 kvar** bank is the whole answer. An automatic bank also passes, but costs more for nothing here. Knowing when the simple solution is enough is part of the job.`,
  },
  {
    title: 'Site II — a plant full of drives',
    brief: `$900\\ \\text{kW}$ with $600\\ \\text{kvar}$ by day; $400\\ \\text{kW}$ with $250\\ \\text{kvar}$ at night. The $1000\\ \\text{kVA}$ transformer is **overloaded** as things stand. Busbar short-circuit level $26.7\\ \\text{MVA}$. Six-pulse drives produce the 5th, 7th, 11th and 13th harmonics. $\\text{PF} \\ge 0.95$ by day, never leading.`,
    day: { P: 900, Q: 600 }, night: { P: 400, Q: 250 }, sTx: 1000, ssc: 26.7, drives: true, pfDay: 0.95,
    init: { total: 325, mode: 'fixed', step: 50, detuned: false },
    debrief: `About $304\\ \\text{kvar}$ is needed by day, so $325$ kvar both reaches $0.95$ and brings the transformer back under $1000\\ \\text{kVA}$. A fixed bank leads by $75$ kvar at night. An automatic bank fixes that — but then the in-service capacitance changes, and the resonance $h = \\sqrt{S_{sc}/Q_C}$ sweeps from about $33$ down to $9$, straight through the 13th and 11th harmonics. **Automatic and detuned** is the only design that passes, which is why it is the standard specification wherever drives are present.`,
  },
  {
    title: 'Site III — a remote pumping station',
    brief: `A weak supply: busbar short-circuit level only $5\\ \\text{MVA}$, $400\\ \\text{kVA}$ transformer, drives present. By day $300\\ \\text{kW}$ with $260\\ \\text{kvar}$; at night $80\\ \\text{kW}$ with $50\\ \\text{kvar}$. The tariff now demands $\\text{PF} \\ge 0.97$ by day **and** $\\ge 0.90$ at night. Never lead.`,
    day: { P: 300, Q: 260 }, night: { P: 80, Q: 50 }, sTx: 400, ssc: 5, drives: true, pfDay: 0.97, pfNight: 0.90,
    init: { total: 200, mode: 'auto', step: 100, detuned: true },
    debrief: `By day, $0.97$ needs at least $185\\ \\text{kvar}$. At night the load has only $50$ kvar, and $0.90$ requires leaving no more than $39$ of it: the bank must switch in something between $11$ and $50$ kvar. A $100$ kvar step cannot — one step leads, no step falls short. **Step size is a specification, not a detail:** $25$ or $50$ kvar steps pass. And with only $5$ MVA of short-circuit level, an undetuned bank resonates near the 5th harmonic at full output. Weak networks make every compensation problem harder.`,
  },
]

function evaluate(s: Site, p: Pick): { checks: Check[]; dayOn: number; nightOn: number } {
  const dayOn = stepsOn(s.day.Q, p)
  const nightOn = stepsOn(s.night.Q, p)
  const qd = s.day.Q - dayOn, qn = s.night.Q - nightOn
  const pfd = pf(s.day.P, qd), pfn = pf(s.night.P, qn)
  const sDay = Math.hypot(s.day.P, qd)
  const checks: Check[] = [
    { label: `day PF ≥ ${s.pfDay} lagging`, ok: qd >= -0.5 && pfd >= s.pfDay - 1e-4,
      detail: `${dayOn} kvar in service → PF ${pfd.toFixed(3)} ${qd < -0.5 ? 'leading' : 'lagging'}` },
    { label: 'never leading at night', ok: qn >= -0.5,
      detail: `${nightOn} kvar in service against ${s.night.Q} kvar of load → ${qn >= -0.5 ? 'lagging' : `${(-qn).toFixed(0)} kvar leading`}` },
  ]
  if (s.pfNight) checks.push({ label: `night PF ≥ ${s.pfNight}`, ok: qn >= -0.5 && pfn >= s.pfNight - 1e-4, detail: `PF ${pfn.toFixed(3)}` })
  checks.push({ label: `transformer ≤ ${s.sTx} kVA`, ok: sDay <= s.sTx + 0.5, detail: `${sDay.toFixed(0)} kVA by day` })
  if (s.drives) {
    if (p.detuned) {
      checks.push({ label: 'no resonance near a drive harmonic', ok: true, detail: '7 % reactors tune every step to 189 Hz: inductive at all characteristic harmonics' })
    } else {
      const sizes = p.mode === 'fixed' ? [p.total] : Array.from({ length: Math.floor(p.total / p.step) }, (_, i) => (i + 1) * p.step)
      let worst = { h: 0, n: 0, d: 99 }
      for (const q of sizes) {
        if (q <= 0) continue
        const h = Math.sqrt(s.ssc * 1000 / q)
        for (const n of HARM) { const d = Math.abs(h - n); if (d < worst.d) worst = { h, n, d } }
      }
      checks.push({ label: 'no resonance near a drive harmonic', ok: worst.d > 0.6,
        detail: worst.n ? `closest: h = ${worst.h.toFixed(2)} beside the ${worst.n}th` : 'no capacitance in service' })
    }
  }
  return { checks, dayOn, nightOn }
}

export function PfContracts({ stage, onResult }: { stage: number; onResult: (cleared: boolean, stage: number) => void }) {
  const [cursor, setCursor] = useState(Math.min(stage, SITES.length - 1))
  const s = SITES[cursor]
  const [pick, setPick] = useState<Pick>(s.init)
  const [submitted, setSubmitted] = useState(false)
  const [passed, setPassed] = useState(false)
  const { checks } = useMemo(() => evaluate(s, pick), [s, pick])
  const allOk = checks.every(k => k.ok)

  const set = (patch: Partial<Pick>) => { setPick(p => ({ ...p, ...patch })); setSubmitted(false) }
  const submit = () => { setSubmitted(true); if (allOk) { setPassed(true); onResult(true, cursor + 1) } }
  const next = () => {
    const n = Math.min(cursor + 1, SITES.length - 1)
    setCursor(n); setPick(SITES[n].init); setSubmitted(false); setPassed(false)
  }

  const uncompPf = pf(s.day.P, s.day.Q)

  return (
    <div className="trial">
      <header className="trial-obj">
        <div className="trial-pips">
          {SITES.map((_, i) => <span key={i} className={`pip ${i < stage ? 'pip-done' : i === cursor ? 'pip-now' : ''}`} />)}
        </div>
        <h4>{s.title}</h4>
        <Markup text={s.brief} className="small" />
      </header>

      <div className="forge-grid">
        <div className="forge-controls">
          <label className="ctl">
            <div className="ctl-head"><span className="ctl-label">bank size</span>
              <output className="ctl-value mono">{pick.total} kvar</output></div>
            <input type="range" min={0} max={600} step={25} value={pick.total} onChange={e => set({ total: +e.target.value })} />
          </label>
          <label className="ctl">
            <div className="ctl-head"><span className="ctl-label">switching</span></div>
            <select className="forge-select" value={pick.mode} onChange={e => set({ mode: e.target.value as Mode })}>
              <option value="fixed">Fixed — always fully connected</option>
              <option value="auto">Automatic — stepped, PF controller</option>
            </select>
          </label>
          {pick.mode === 'auto' && (
            <label className="ctl">
              <div className="ctl-head"><span className="ctl-label">step size</span></div>
              <select className="forge-select" value={pick.step} onChange={e => set({ step: +e.target.value as 25 | 50 | 100 })}>
                <option value={25}>25 kvar</option><option value={50}>50 kvar</option><option value={100}>100 kvar</option>
              </select>
            </label>
          )}
          <label className="row gap-2 small muted" style={{ cursor: 'pointer' }}>
            <input type="checkbox" checked={pick.detuned} onChange={e => set({ detuned: e.target.checked })} />
            detuning reactors (7 %)
          </label>
          <p className="tiny dim" style={{ margin: 0 }}>
            Uncompensated by day: PF {uncompPf.toFixed(3)}, {Math.hypot(s.day.P, s.day.Q).toFixed(0)} kVA. The controller switches as many steps as it can without leading.
          </p>
        </div>

        <div className="forge-readout">
          <ul className="forge-checks">
            {checks.map((k, i) => (
              <li key={i} className={submitted ? (k.ok ? 'ck-ok' : 'ck-no') : 'ck-idle'}>
                <span className="ck-mark">{submitted ? (k.ok ? '✓' : '✕') : '·'}</span>
                <span className="grow">{k.label}<span className="tiny dim" style={{ display: 'block' }}>{k.detail}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="row gap-2 wrap" style={{ marginTop: '.9rem' }}>
        {!passed ? (
          <button className="btn btn-primary" onClick={submit}>Submit the specification</button>
        ) : cursor + 1 < SITES.length ? (
          <button className="btn btn-primary" onClick={next}>Next site →</button>
        ) : (
          <span className="chip" style={{ color: 'var(--flux)', borderColor: '#1d4d41' }}>All three sites compensated</span>
        )}
        {submitted && !allOk && <span className="small" style={{ color: 'var(--fault)' }}>Not accepted — see which check failed.</span>}
      </div>

      {passed && (
        <div className="trial-verdict ok">
          <span className="eyebrow">Accepted</span>
          <Markup text={s.debrief} className="small" />
        </div>
      )}
    </div>
  )
}
