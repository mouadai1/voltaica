import { useMemo, useState } from 'react'
import { Markup } from '../../lib/Markup'

/* The Circuit Forge.
   Four contracts. Each is a specification, not a question: hit the target
   within tolerance, keep every component inside half its rating, and
   survive the whole supply range you are given. */

const E12 = [1.0, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2]
const VALUES: number[] = []
for (const d of [10, 100, 1000, 10000]) for (const m of E12) VALUES.push(Math.round(m * d))

const fmtR = (r: number) =>
  r >= 1000 ? `${(r / 1000).toFixed(r % 1000 ? 1 : 0)} kΩ` : `${r} Ω`

interface Check { label: string; ok: boolean; detail: string }
interface Pick { r1: number; r2: number; rating: number; count: number }

interface Contract {
  title: string
  brief: string
  fields: ('r1' | 'r2' | 'rating' | 'count')[]
  labels?: Partial<Record<'r1' | 'r2' | 'count', string>>
  init: Pick
  evaluate: (p: Pick) => { readouts: [string, string][]; checks: Check[] }
  debrief: string
}

const RATINGS = [0.25, 0.5, 1, 2]

const CONTRACTS: Contract[] = [
  {
    title: 'Contract I — indicator ballast',
    brief: `A 12 V supply must drive a single LED with a forward drop of $2.0\\ \\text{V}$ at $20\\ \\text{mA} \\pm 10\\ \\%$. Choose the series resistor **and its power rating**. House rule: no component may run above half its rated dissipation.`,
    fields: ['r1', 'rating'],
    labels: { r1: 'series resistor' },
    init: { r1: 1000, r2: 1000, rating: 0.25, count: 1 },
    evaluate: p => {
      const I = (12 - 2.0) / p.r1
      const P = I * I * p.r1
      return {
        readouts: [['current', `${(I * 1000).toFixed(1)} mA`], ['error', `${(((I - 0.02) / 0.02) * 100).toFixed(1)} %`], ['dissipation', `${P.toFixed(3)} W`]],
        checks: [
          { label: 'current within ±10 %', ok: Math.abs(I - 0.02) <= 0.002, detail: `${(I * 1000).toFixed(1)} mA against a 20 mA target` },
          { label: 'below half the rating', ok: P <= p.rating / 2, detail: `${P.toFixed(3)} W in a ${p.rating} W part — limit ${(p.rating / 2).toFixed(3)} W` },
        ],
      }
    },
    debrief: `The nearest E12 value to the ideal $500\\ \\Omega$ is $470\\ \\Omega$, which lands at $21.3\\ \\text{mA}$ — inside tolerance. But it dissipates $0.21\\ \\text{W}$, so a quarter-watt part is already past the house limit and a half-watt part is required. Choosing the value and choosing the rating are two decisions, and the second one is the one people skip.`,
  },
  {
    title: 'Contract II — a divider that is actually loaded',
    brief: `From $15\\ \\text{V}$, produce $5.0\\ \\text{V} \\pm 3\\ \\%$ across a load of $10\\ \\text{k}\\Omega$. Choose the upper and lower divider resistors. The divider must draw no more than $5\\ \\text{mA}$ from the supply, because this is a battery-powered instrument.`,
    fields: ['r1', 'r2'],
    labels: { r1: 'upper resistor', r2: 'lower resistor' },
    init: { r1: 10000, r2: 4700, rating: 0.25, count: 1 },
    evaluate: p => {
      const RL = 10000
      const lower = (p.r2 * RL) / (p.r2 + RL)
      const V = 15 * lower / (p.r1 + lower)
      const Isup = 15 / (p.r1 + lower)
      const P1 = Isup * Isup * p.r1
      return {
        readouts: [['output', `${V.toFixed(2)} V`], ['error', `${(((V - 5) / 5) * 100).toFixed(1)} %`], ['supply current', `${(Isup * 1000).toFixed(2)} mA`]],
        checks: [
          { label: 'output within ±3 %', ok: Math.abs(V - 5) <= 0.15, detail: `${V.toFixed(2)} V against a 5.00 V target` },
          { label: 'supply current ≤ 5 mA', ok: Isup <= 0.005, detail: `${(Isup * 1000).toFixed(2)} mA drawn` },
          { label: 'upper resistor inside rating', ok: P1 <= 0.125, detail: `${P1.toFixed(4)} W in a 0.25 W part` },
        ],
      }
    },
    debrief: `The unloaded answer — any pair with $R_1 = 2R_2$ — fails, because the $10\\ \\text{k}\\Omega$ load sits in parallel with the lower resistor and drags the output down. Work with the *parallel combination*: $10\\ \\text{k}\\Omega \\parallel 10\\ \\text{k}\\Omega = 5\\ \\text{k}\\Omega$, and $R_1 = 10\\ \\text{k}\\Omega$ then gives exactly 5.00 V at 1 mA. A divider is only a divider until you connect something to it.`,
  },
  {
    title: 'Contract III — a heater bank',
    brief: `Dissipate $10\\ \\text{W} \\pm 5\\ \\%$ from a $24\\ \\text{V}$ supply using identical resistors in parallel, each rated $2\\ \\text{W}$. Choose the resistor value and how many. No part above half its rating.`,
    fields: ['r1', 'count'],
    labels: { r1: 'each resistor', count: 'how many in parallel' },
    init: { r1: 1000, r2: 1000, rating: 2, count: 4 },
    evaluate: p => {
      const Rt = p.r1 / p.count
      const Ptot = (24 * 24) / Rt
      const Peach = (24 * 24) / p.r1
      return {
        readouts: [['bank resistance', fmtR(Math.round(Rt))], ['total power', `${Ptot.toFixed(2)} W`], ['per resistor', `${Peach.toFixed(2)} W`]],
        checks: [
          { label: 'total within ±5 %', ok: Math.abs(Ptot - 10) <= 0.5, detail: `${Ptot.toFixed(2)} W against 10 W` },
          { label: 'each part below half its 2 W rating', ok: Peach <= 1.0, detail: `${Peach.toFixed(2)} W each — limit 1.00 W` },
          { label: 'buildable count (2 to 24)', ok: p.count >= 2 && p.count <= 24, detail: `${p.count} parts` },
        ],
      }
    },
    debrief: `Two constraints pull against each other. The total needs $R_{\\text{bank}} = 24^2/10 = 57.6\\ \\Omega$; the per-part limit of 1 W needs each resistor to be at least $24^2/1 = 576\\ \\Omega$. Twelve $680\\ \\Omega$ parts give $56.7\\ \\Omega$ — 10.2 W total, 0.85 W each. This is why a high-power resistive load is a bank rather than one large part: dissipation per component, not total resistance, decides the count.`,
  },
  {
    title: 'Contract IV — automotive supply',
    brief: `A vehicle rail varies from $10\\ \\text{V}$ to $14\\ \\text{V}$. Drive an indicator of forward drop $2.0\\ \\text{V}$ at $25\\ \\text{mA} \\pm 25\\ \\%$ **across the whole range**, with the resistor below half its rating at the worst case.`,
    fields: ['r1', 'rating'],
    labels: { r1: 'series resistor' },
    init: { r1: 1000, r2: 1000, rating: 0.25, count: 1 },
    evaluate: p => {
      const Ilo = (10 - 2) / p.r1, Ihi = (14 - 2) / p.r1
      const Pworst = Ihi * Ihi * p.r1
      const within = (i: number) => Math.abs(i - 0.025) <= 0.025 * 0.25
      return {
        readouts: [['at 10 V', `${(Ilo * 1000).toFixed(1)} mA`], ['at 14 V', `${(Ihi * 1000).toFixed(1)} mA`], ['worst-case power', `${Pworst.toFixed(3)} W`]],
        checks: [
          { label: 'in tolerance at 10 V', ok: within(Ilo), detail: `${(Ilo * 1000).toFixed(1)} mA (${(((Ilo - 0.025) / 0.025) * 100).toFixed(0)} %)` },
          { label: 'in tolerance at 14 V', ok: within(Ihi), detail: `${(Ihi * 1000).toFixed(1)} mA (${(((Ihi - 0.025) / 0.025) * 100).toFixed(0)} %)` },
          { label: 'below half the rating at 14 V', ok: Pworst <= p.rating / 2, detail: `${Pworst.toFixed(3)} W in a ${p.rating} W part` },
        ],
      }
    },
    debrief: `Designing at the nominal 12 V gives $400\\ \\Omega$, and the nearest E12 value, $390\\ \\Omega$, is the only one that holds tolerance at both extremes: $20.5\\ \\text{mA}$ at 10 V and $30.8\\ \\text{mA}$ at 14 V. The rating must be chosen for the 14 V case, not the nominal one. A specification that names a range is naming the two conditions your design has to pass — the midpoint is not one of them.`,
  },
]

export function CircuitForge({ stage, onResult }: {
  stage: number
  onResult: (cleared: boolean, stage: number) => void
}) {
  const [cursor, setCursor] = useState(Math.min(stage, CONTRACTS.length - 1))
  const idx = cursor
  const c = CONTRACTS[idx]
  const [pick, setPick] = useState<Pick>(c.init)
  const [submitted, setSubmitted] = useState(false)
  const [passedHere, setPassedHere] = useState(false)

  const result = useMemo(() => c.evaluate(pick), [c, pick])
  const allOk = result.checks.every(k => k.ok)

  const set = (k: keyof Pick, v: number) => { setPick(p => ({ ...p, [k]: v })); setSubmitted(false) }

  const submit = () => {
    setSubmitted(true)
    if (allOk) { setPassedHere(true); onResult(true, idx + 1) }
  }
  const next = () => {
    const n = Math.min(idx + 1, CONTRACTS.length - 1)
    setCursor(n); setPick(CONTRACTS[n].init); setSubmitted(false); setPassedHere(false)
  }

  return (
    <div className="trial">
      <header className="trial-obj">
        <div className="trial-pips">
          {CONTRACTS.map((_, i) => (
            <span key={i} className={`pip ${i < stage ? 'pip-done' : i === idx ? 'pip-now' : ''}`} />
          ))}
        </div>
        <h4>{c.title}</h4>
        <Markup text={c.brief} className="small" />
      </header>

      <div className="forge-grid">
        <div className="forge-controls">
          {c.fields.includes('r1') && (
            <label className="ctl">
              <div className="ctl-head"><span className="ctl-label">{c.labels?.r1 ?? 'resistor'}</span>
                <output className="ctl-value mono">{fmtR(pick.r1)}</output></div>
              <select className="forge-select mono" value={pick.r1} onChange={e => set('r1', +e.target.value)}>
                {VALUES.map(v => <option key={v} value={v}>{fmtR(v)}</option>)}
              </select>
            </label>
          )}
          {c.fields.includes('r2') && (
            <label className="ctl">
              <div className="ctl-head"><span className="ctl-label">{c.labels?.r2 ?? 'second resistor'}</span>
                <output className="ctl-value mono">{fmtR(pick.r2)}</output></div>
              <select className="forge-select mono" value={pick.r2} onChange={e => set('r2', +e.target.value)}>
                {VALUES.map(v => <option key={v} value={v}>{fmtR(v)}</option>)}
              </select>
            </label>
          )}
          {c.fields.includes('rating') && (
            <div className="ctl">
              <div className="ctl-head"><span className="ctl-label">power rating</span>
                <output className="ctl-value mono">{pick.rating} W</output></div>
              <div className="seg" style={{ width: '100%' }}>
                {RATINGS.map(r => (
                  <button key={r} className={r === pick.rating ? 'seg-on' : ''}
                    style={{ flex: 1 }} onClick={() => set('rating', r)}>{r} W</button>
                ))}
              </div>
            </div>
          )}
          {c.fields.includes('count') && (
            <label className="ctl">
              <div className="ctl-head"><span className="ctl-label">{c.labels?.count ?? 'count'}</span>
                <output className="ctl-value mono">{pick.count}</output></div>
              <input type="range" min={1} max={24} step={1} value={pick.count}
                onChange={e => set('count', +e.target.value)} />
            </label>
          )}
        </div>

        <div className="forge-readout">
          <div className="readouts">
            {result.readouts.map(([k, v]) => (
              <div key={k} className="readout">
                <div className="readout-label">{k}</div>
                <div className="readout-value mono">{v}</div>
              </div>
            ))}
          </div>
          <ul className="forge-checks">
            {result.checks.map((k, i) => (
              <li key={i} className={submitted ? (k.ok ? 'ck-ok' : 'ck-no') : 'ck-idle'}>
                <span className="ck-mark">{submitted ? (k.ok ? '✓' : '✕') : '·'}</span>
                <span className="grow">{k.label}<span className="tiny dim" style={{ display: 'block' }}>{k.detail}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="row gap-2 wrap" style={{ marginTop: '.9rem' }}>
        {!passedHere ? (
          <button className="btn btn-primary" onClick={submit}>Submit the design</button>
        ) : idx + 1 < CONTRACTS.length ? (
          <button className="btn btn-primary" onClick={next}>Next contract →</button>
        ) : (
          <span className="chip" style={{ color: 'var(--flux)', borderColor: '#1d4d41' }}>
            All four contracts met
          </span>
        )}
        {submitted && !allOk && <span className="small" style={{ color: 'var(--fault)' }}>Not accepted — see which check failed.</span>}
      </div>

      {passedHere && (
        <div className="trial-verdict ok">
          <span className="eyebrow">Accepted</span>
          <Markup text={c.debrief} className="small" />
        </div>
      )}
    </div>
  )
}
