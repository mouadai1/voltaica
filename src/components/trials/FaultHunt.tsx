import { useMemo, useState } from 'react'
import { Markup } from '../../lib/Markup'

/* Fault Hunt.
   A four-bus radial feeder with a fault somewhere on it. Probes are
   limited, so the skill is choosing the measurement that separates the
   hypotheses rather than the one that is easiest to take. */

const VS = 230
const R_SEG = [0.5, 0.8, 0.6, 0.7]        // feeding each bus from the one before
const R_LOAD = [46, 38, 58, 42]           // nominal load at each bus
const BIG = 1e9

type FaultKind = 'open' | 'short' | 'resistive' | 'overload' | 'loadloss'

const KIND_LABEL: Record<FaultKind, string> = {
  open: 'Open circuit in a segment',
  short: 'Short to earth at a bus',
  resistive: 'High-resistance joint in a segment',
  overload: 'Overloaded load at a bus',
  loadloss: 'Load lost (open) at a bus',
}

interface Scenario {
  kind: FaultKind
  /** 1-based index: a segment for open/resistive, a bus for the rest. */
  where: number
  probes: number
  hint: string
  debrief: string
}

const SCENARIOS: Scenario[] = [
  {
    kind: 'open', where: 3, probes: 3,
    hint: 'Customers on the far end of the feeder report no supply at all. Nothing has tripped.',
    debrief: `An open segment is the easiest signature to read: everything upstream is **normal**, everything downstream is **dead** — zero volts and zero current, not merely low. The boundary between the last healthy bus and the first dead one is the broken segment. Note what made it unambiguous: a dead bus reads exactly zero, whereas a fault that merely restricts current leaves a reduced but non-zero reading.`,
  },
  {
    kind: 'short', where: 2, probes: 3,
    hint: 'A protection relay at the head of the feeder is picking up heavily. Voltage across the whole feeder is depressed.',
    debrief: `A short draws current far above anything the loads can explain, and collapses voltage *from the fault outwards*. The giveaway is the current profile: segments upstream of the fault carry the enormous fault current, segments downstream carry almost nothing because there is no voltage left to drive them. The fault sits exactly where the current falls off a cliff.`,
  },
  {
    kind: 'resistive', where: 2, probes: 2,
    hint: 'No protection operation. Customers downstream report dim lights and equipment dropping out at peak times. A thermographic survey has been requested but not yet done.',
    debrief: `A high-resistance joint is the dangerous one, because nothing trips. Current through the feeder is close to normal — slightly *reduced*, since the extra resistance limits it — but the voltage drop across the affected segment is several times what the commissioning data says it should be. Compare measured drop per segment against the healthy reference: the bad joint is the segment whose drop has grown. Left alone, this is the mechanism behind a large share of electrical fires.`,
  },
  {
    kind: 'overload', where: 4, probes: 2,
    hint: 'Slightly low voltage reported at the end of the feeder. Nothing has tripped. A customer has recently installed new plant.',
    debrief: `An overload raises current in **every segment upstream** of the offending bus and in none downstream of it, while voltages sag mildly and progressively. It looks superficially like a resistive fault, and the way to tell them apart is the current: a resistive joint *reduces* feeder current, an overload *increases* it. That single sign difference is the whole diagnosis.`,
  },
  {
    kind: 'resistive', where: 4, probes: 2,
    hint: 'End-of-feeder voltage is low. The customer at the last bus insists their load has not changed. Two probes only — the crew is on another job.',
    debrief: `This is the discriminating case, and it is why the previous two scenarios came first. Low end-of-feeder voltage has two very different causes with the same symptom. Probing the voltage alone cannot separate them; probing the **current** can, immediately. Current up means the load grew; current down means the path resistance grew. Choosing the measurement that splits the hypotheses, rather than the one that confirms the obvious, is the entire skill this trial is testing.`,
  },
]

function solve(kind: FaultKind | null, where: number) {
  const r = [...R_SEG]
  const L = [...R_LOAD]
  if (kind === 'open') r[where - 1] = BIG
  if (kind === 'resistive') r[where - 1] = R_SEG[where - 1] * 14
  if (kind === 'short') L[where - 1] = 0.35
  if (kind === 'overload') L[where - 1] = R_LOAD[where - 1] / 4.2
  if (kind === 'loadloss') L[where - 1] = BIG

  const par = (a: number, b: number) => (a >= BIG ? b : b >= BIG ? a : (a * b) / (a + b))
  const req: number[] = new Array(4)
  req[3] = L[3]
  for (let i = 2; i >= 0; i--) req[i] = par(L[i], r[i + 1] + req[i + 1])

  const V: number[] = [], I: number[] = []
  let vUp = VS
  for (let i = 0; i < 4; i++) {
    const seg = r[i] + req[i]
    const iSeg = seg >= BIG ? 0 : vUp / seg
    const v = vUp - iSeg * r[i] * (r[i] >= BIG ? 0 : 1)
    I.push(iSeg)
    V.push(r[i] >= BIG ? 0 : v)
    vUp = V[i]
  }
  return { V, I }
}

const HEALTHY = solve(null, 0)

export function FaultHunt({ stage, onResult }: {
  stage: number
  onResult: (cleared: boolean, stage: number) => void
}) {
  const [cursor, setCursor] = useState(Math.min(stage, SCENARIOS.length - 1))
  const idx = cursor
  const sc = SCENARIOS[idx]
  const truth = useMemo(() => solve(sc.kind, sc.where), [sc])

  const [probed, setProbed] = useState<number[]>([])
  const [kind, setKind] = useState<FaultKind | ''>('')
  const [where, setWhere] = useState(0)
  const [verdict, setVerdict] = useState<null | { ok: boolean; msg: string }>(null)

  const left = sc.probes - probed.length

  const probe = (i: number) => {
    if (verdict?.ok || probed.includes(i) || left <= 0) return
    setProbed(p => [...p, i])
  }

  const commit = () => {
    if (!kind || !where) return
    const ok = kind === sc.kind && where === sc.where
    const near = kind === sc.kind
    setVerdict({
      ok,
      msg: ok
        ? sc.debrief
        : near
          ? `The **type** is right but the **location** is not. A correct classification pointed at the wrong element still sends a crew to the wrong place.`
          : `Not this fault. Re-read the readings you took: ask whether current went **up** or **down** relative to the healthy reference, and whether any bus reads exactly zero.`,
    })
    if (ok) onResult(true, idx + 1)
  }

  const next = () => {
    setProbed([]); setKind(''); setWhere(0); setVerdict(null)
    setCursor(c => Math.min(c + 1, SCENARIOS.length - 1))
  }
  const retry = () => { setVerdict(null) }

  const isSegment = kind === 'open' || kind === 'resistive'

  return (
    <div className="trial">
      <header className="trial-obj">
        <div className="trial-pips">
          {SCENARIOS.map((_, i) => (
            <span key={i} className={`pip ${i < stage ? 'pip-done' : i === idx ? 'pip-now' : ''}`} />
          ))}
        </div>
        <h4>Call-out {idx + 1} of {SCENARIOS.length}</h4>
        <p className="small">{sc.hint}</p>
        <div className="row gap-2 wrap" style={{ marginTop: '.5rem' }}>
          <span className="chip mono" style={{ color: left > 0 ? 'var(--cyan)' : 'var(--fault)' }}>
            {left} probe{left === 1 ? '' : 's'} remaining
          </span>
          <span className="chip tiny">source 230 V</span>
        </div>
      </header>

      <div className="feeder">
        <svg viewBox="0 0 640 96" className="feeder-svg" role="img" aria-label="Radial feeder with four buses">
          <line x1="22" y1="34" x2="618" y2="34" stroke="#223049" strokeWidth="3" />
          <rect x="6" y="20" width="12" height="28" rx="2" fill="#2b3c5c" />
          <text x="12" y="62" className="sim-lbl" fill="#7b8aa6" textAnchor="middle">src</text>
          {[0, 1, 2, 3].map(i => {
            const x = 150 + i * 150
            const on = probed.includes(i)
            return (
              <g key={i}>
                <text x={x - 75} y="24" className="sim-lbl" fill="#566279" textAnchor="middle">seg {i + 1}</text>
                <line x1={x} y1="34" x2={x} y2="56" stroke="#223049" strokeWidth="2" />
                <circle cx={x} cy="34" r="6" fill={on ? '#38bdf8' : '#1b2740'} stroke="#36486b" strokeWidth="2" />
                <text x={x} y="74" className="sim-lbl" fill={on ? '#e8eefb' : '#7b8aa6'} textAnchor="middle">bus {i + 1}</text>
              </g>
            )
          })}
        </svg>
        <div className="feeder-probes">
          {[0, 1, 2, 3].map(i => {
            const on = probed.includes(i)
            return (
              <div key={i} className={`probe ${on ? 'probe-on' : ''}`}>
                <div className="tiny dim">bus {i + 1}</div>
                {on ? (
                  <>
                    <div className="mono probe-v">{truth.V[i].toFixed(1)} V</div>
                    <div className="mono probe-i">{truth.I[i].toFixed(1)} A</div>
                    <div className="tiny dim">healthy: {HEALTHY.V[i].toFixed(1)} V · {HEALTHY.I[i].toFixed(1)} A</div>
                  </>
                ) : (
                  <button className="btn btn-sm" disabled={left <= 0 || !!verdict?.ok} onClick={() => probe(i)}>
                    Probe
                  </button>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <div className="hunt-call">
        <label className="ctl">
          <div className="ctl-head"><span className="ctl-label">diagnosis</span></div>
          <select className="forge-select" value={kind} onChange={e => { setKind(e.target.value as FaultKind); setWhere(0); setVerdict(null) }}>
            <option value="">— choose a fault type —</option>
            {(Object.keys(KIND_LABEL) as FaultKind[]).map(k => (
              <option key={k} value={k}>{KIND_LABEL[k]}</option>
            ))}
          </select>
        </label>
        <label className="ctl">
          <div className="ctl-head"><span className="ctl-label">{isSegment ? 'which segment' : 'which bus'}</span></div>
          <select className="forge-select" value={where} disabled={!kind}
            onChange={e => { setWhere(+e.target.value); setVerdict(null) }}>
            <option value={0}>— choose —</option>
            {[1, 2, 3, 4].map(n => (
              <option key={n} value={n}>{isSegment ? `segment ${n}` : `bus ${n}`}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="row gap-2 wrap" style={{ marginTop: '.8rem' }}>
        {!verdict?.ok ? (
          <button className="btn btn-primary" disabled={!kind || !where} onClick={commit}>Commit the diagnosis</button>
        ) : idx + 1 < SCENARIOS.length ? (
          <button className="btn btn-primary" onClick={next}>Next call-out →</button>
        ) : (
          <span className="chip" style={{ color: 'var(--flux)', borderColor: '#1d4d41' }}>
            Every call-out diagnosed
          </span>
        )}
        {verdict && !verdict.ok && <button className="btn" onClick={retry}>Think again</button>}
      </div>

      {verdict && (
        <div className={`trial-verdict ${verdict.ok ? 'ok' : 'no'}`}>
          <span className="eyebrow">{verdict.ok ? 'Correct diagnosis' : 'Wrong call'}</span>
          <Markup text={verdict.msg} className="small" />
        </div>
      )}
    </div>
  )
}
