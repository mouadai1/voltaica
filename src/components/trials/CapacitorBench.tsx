import { useMemo, useState } from 'react'
import { Markup } from '../../lib/Markup'
import { DIELECTRICS, DIELECTRIC_BY_ID, type DielectricId, EPS0, capacitance, erEffective } from '../../lib/dielectrics'

/* The Capacitor Bench.
   Three contracts, each specified the way a real one is: a value, a
   working voltage, a safety factor on the dielectric field, and a size
   limit. The model is the same one the capacitor instrument uses, so the
   trial cannot pass a design the physics would not. */

interface Pick { mat: DielectricId; dLog: number; aLog: number }   // d in µm, A in cm², both log10
interface Check { label: string; ok: boolean; detail: string }

const SF = 4

const fmtC = (c: number) => c >= 1e-6 ? `${(c * 1e6).toPrecision(4)} µF` : c >= 1e-9 ? `${(c * 1e9).toPrecision(4)} nF` : `${(c * 1e12).toPrecision(4)} pF`
const fmtA = (cm2: number) => cm2 >= 1e4 ? `${(cm2 / 1e4).toPrecision(3)} m²` : `${cm2.toPrecision(3)} cm²`
const fmtD = (um: number) => um >= 1000 ? `${(um / 1000).toPrecision(3)} mm` : `${um.toPrecision(3)} µm`

interface Contract {
  title: string
  brief: string
  target: number            // farads
  tol: number               // fractional
  V: number                 // working volts
  init: Pick
  evaluate: (p: Pick, dUm: number, aCm2: number) => Check[]
  debrief: string
}

const common = (p: Pick, dUm: number, V: number): Check[] => {
  const d = DIELECTRIC_BY_ID[p.mat]
  const field = V / (dUm * 1e-6) / 1e6
  const margin = d.ebd / Math.max(field, 1e-9)
  return [
    { label: `safety factor ≥ ${SF} on breakdown`, ok: margin >= SF, detail: `${field.toFixed(2)} MV/m against ${d.ebd} MV/m — ${margin > 99 ? '>99' : margin.toFixed(1)}×` },
    { label: 'manufacturable layer', ok: dUm >= d.minUm, detail: `${fmtD(dUm)}; ${d.label} is not made thinner than ${d.minUm} µm` },
  ]
}

const CONTRACTS: Contract[] = [
  {
    title: 'Contract I — a snubber capacitor',
    brief: `A switching converter needs $10\\ \\text{nF} \\pm 10\\ \\%$ across a device that sees $400\\ \\text{V}$. The dielectric field must stay below a quarter of breakdown, and the active area may not exceed $100\\ \\text{cm}^2$.`,
    target: 10e-9, tol: 0.10, V: 400,
    init: { mat: 'paper', dLog: Math.log10(50), aLog: Math.log10(20) },
    evaluate: (p, dUm, aCm2) => {
      const c = capacitance(DIELECTRIC_BY_ID[p.mat], aCm2 * 1e-4, dUm * 1e-6, 400)
      return [
        { label: 'capacitance within ±10 % at 400 V', ok: Math.abs(c / 10e-9 - 1) <= 0.10, detail: `${fmtC(c)} against 10 nF` },
        ...common(p, dUm, 400),
        { label: 'area ≤ 100 cm²', ok: aCm2 <= 100, detail: fmtA(aCm2) },
      ]
    },
    debrief: `The safety factor decides the thickness first: at 400 V with a factor of 4, polypropylene needs at least $3.2\\ \\mu\\text{m}$, and the area then follows from the capacitance — about $20\\ \\text{cm}^2$ at $4\\ \\mu\\text{m}$, which rolls into a small film part. Design always runs in that order: **voltage sets thickness, capacitance sets area.**`,
  },
  {
    title: 'Contract II — an energy store',
    brief: `Store $50\\ \\text{J}$ at $800\\ \\text{V}$ — that is $156\\ \\mu\\text{F} \\pm 10\\ \\%$ **at the working voltage**. Safety factor 4, and the volume of dielectric may not exceed $400\\ \\text{cm}^3$.`,
    target: 156.25e-6, tol: 0.10, V: 800,
    init: { mat: 'x7r', dLog: Math.log10(250), aLog: Math.log10(20000) },
    evaluate: (p, dUm, aCm2) => {
      const c = capacitance(DIELECTRIC_BY_ID[p.mat], aCm2 * 1e-4, dUm * 1e-6, 800)
      const vol = aCm2 * dUm * 1e-4      // cm³
      return [
        { label: 'capacitance within ±10 % at 800 V', ok: Math.abs(c / 156.25e-6 - 1) <= 0.10, detail: `${fmtC(c)} against 156 µF` },
        ...common(p, dUm, 800),
        { label: 'dielectric volume ≤ 400 cm³', ok: vol <= 400, detail: `${vol.toPrecision(3)} cm³` },
      ]
    },
    debrief: `The energy a dielectric can hold per unit volume is $\\tfrac{1}{2}\\varepsilon E^2$ — and with the field fixed by the safety factor, **geometry cannot change it; only the material can.** Polypropylene at $125\\ \\text{MV/m}$ holds about $0.15\\ \\text{MJ/m}^3$, so 50 J needs roughly $330\\ \\text{cm}^3$: some fifty square metres of $6.5\\ \\mu\\text{m}$ film, which is exactly what a DC-link capacitor is. X7R looks better on paper — about $270\\ \\text{cm}^3$ at its nominal permittivity — but at $3.75\\ \\text{MV/m}$ it has lost over a third of it, and the real volume exceeds $420\\ \\text{cm}^3$. That DC-bias loss is the most common capacitor mistake in power electronics.`,
  },
  {
    title: 'Contract III — a timing capacitor',
    brief: `$100\\ \\text{nF} \\pm 5\\ \\%$ that **stays** within tolerance with $0$ to $50\\ \\text{V}$ across it and from $25$ to $70\\ ^{\\circ}\\text{C}$. Safety factor 4 at 50 V. Area at most $50\\ \\text{cm}^2$.`,
    target: 100e-9, tol: 0.05, V: 50,
    init: { mat: 'x7r', dLog: Math.log10(20), aLog: Math.log10(1) },
    evaluate: (p, dUm, aCm2) => {
      const d = DIELECTRIC_BY_ID[p.mat]
      const A = aCm2 * 1e-4, g = dUm * 1e-6
      const c0 = capacitance(d, A, g, 0, 25), cV = capacitance(d, A, g, 50, 25), cT = capacitance(d, A, g, 0, 70)
      const ok = (c: number) => Math.abs(c / 100e-9 - 1) <= 0.05
      return [
        { label: '±5 % at 0 V, 25 °C', ok: ok(c0), detail: fmtC(c0) },
        { label: '±5 % at 50 V', ok: ok(cV), detail: fmtC(cV) },
        { label: '±5 % at 70 °C', ok: ok(cT), detail: fmtC(cT) },
        ...common(p, dUm, 50),
        { label: 'area ≤ 50 cm²', ok: aCm2 <= 50, detail: fmtA(aCm2) },
      ]
    },
    debrief: `X7R drifts by about $10\\ \\%$ between $25$ and $70\\ ^{\\circ}\\text{C}$ on its own, so no thickness can hold $\\pm 5\\ \\%$. Polypropylene is stable but its low permittivity needs more area than allowed. C0G is stable to tens of ppm and gives 100 nF in under $20\\ \\text{cm}^2$ of $10\\ \\mu\\text{m}$ layers — stacked, that is a multilayer chip capacitor. **Timing and filter capacitors are C0G or film for exactly this reason**, and a design that uses X7R there works on the bench and drifts in the field.`,
  },
]

export function CapacitorBench({ stage, onResult }: { stage: number; onResult: (cleared: boolean, stage: number) => void }) {
  const [cursor, setCursor] = useState(Math.min(stage, CONTRACTS.length - 1))
  const c = CONTRACTS[cursor]
  const [pick, setPick] = useState<Pick>(c.init)
  const [submitted, setSubmitted] = useState(false)
  const [passed, setPassed] = useState(false)

  const dUm = Math.pow(10, pick.dLog)
  const aCm2 = Math.pow(10, pick.aLog)
  const checks = useMemo(() => c.evaluate(pick, dUm, aCm2), [c, pick, dUm, aCm2])
  const allOk = checks.every(k => k.ok)
  const d = DIELECTRIC_BY_ID[pick.mat]

  const set = (patch: Partial<Pick>) => { setPick(p => ({ ...p, ...patch })); setSubmitted(false) }

  // The area that would hit the target exactly at this material and thickness.
  const solveArea = () => {
    const er = erEffective(d, c.V / (dUm * 1e-6) / 1e6)
    const A = c.target * (dUm * 1e-6) / (EPS0 * er)
    set({ aLog: Math.log10(A * 1e4) })
  }

  const submit = () => { setSubmitted(true); if (allOk) { setPassed(true); onResult(true, cursor + 1) } }
  const next = () => {
    const n = Math.min(cursor + 1, CONTRACTS.length - 1)
    setCursor(n); setPick(CONTRACTS[n].init); setSubmitted(false); setPassed(false)
  }

  return (
    <div className="trial">
      <header className="trial-obj">
        <div className="trial-pips">
          {CONTRACTS.map((_, i) => <span key={i} className={`pip ${i < stage ? 'pip-done' : i === cursor ? 'pip-now' : ''}`} />)}
        </div>
        <h4>{c.title}</h4>
        <Markup text={c.brief} className="small" />
      </header>

      <div className="forge-grid">
        <div className="forge-controls">
          <label className="ctl">
            <div className="ctl-head"><span className="ctl-label">dielectric</span>
              <output className="ctl-value mono">εr {d.er < 10 ? d.er : d.er}</output></div>
            <select className="forge-select" value={pick.mat} onChange={e => set({ mat: e.target.value as DielectricId })}>
              {DIELECTRICS.map(x => <option key={x.id} value={x.id}>{x.label} — {x.ebd} MV/m</option>)}
            </select>
          </label>
          <label className="ctl">
            <div className="ctl-head"><span className="ctl-label">dielectric thickness</span>
              <output className="ctl-value mono">{fmtD(dUm)}</output></div>
            <input type="range" min={0} max={Math.log10(3000)} step={0.002} value={pick.dLog} onChange={e => set({ dLog: +e.target.value })} />
          </label>
          <label className="ctl">
            <div className="ctl-head"><span className="ctl-label">active area</span>
              <output className="ctl-value mono">{fmtA(aCm2)}</output></div>
            <input type="range" min={-1} max={6} step={0.002} value={pick.aLog} onChange={e => set({ aLog: +e.target.value })} />
          </label>
          <button className="btn btn-sm" onClick={solveArea}>Set the area for the target at this thickness</button>
          <p className="tiny dim" style={{ margin: 0 }}>{d.note}</p>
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
          <button className="btn btn-primary" onClick={submit}>Submit the design</button>
        ) : cursor + 1 < CONTRACTS.length ? (
          <button className="btn btn-primary" onClick={next}>Next contract →</button>
        ) : (
          <span className="chip" style={{ color: 'var(--flux)', borderColor: '#1d4d41' }}>All three contracts met</span>
        )}
        {submitted && !allOk && <span className="small" style={{ color: 'var(--fault)' }}>Not accepted — see which check failed.</span>}
      </div>

      {passed && (
        <div className="trial-verdict ok">
          <span className="eyebrow">Accepted</span>
          <Markup text={c.debrief} className="small" />
        </div>
      )}
    </div>
  )
}
