import { useMemo, useState } from 'react'
import { Markup } from '../../lib/Markup'

/* The Workbench of 1800.
   Objectives in the order history met them. Each wrong instrument has a
   note attached, usually naming somebody who tried exactly that. */

interface Item { id: string; name: string; era: string; from?: number }

const ITEMS: Item[] = [
  { id: 'amber', name: 'Amber rod and silk', era: 'ancient' },
  { id: 'leaf', name: 'Gold-leaf electroscope', era: '1787' },
  { id: 'machine', name: 'Friction machine', era: '1663' },
  { id: 'jar', name: 'Leyden jar', era: '1745' },
  { id: 'frog', name: 'Prepared frog leg', era: '1780s' },
  { id: 'zinc', name: 'Zinc discs', era: '1800' },
  { id: 'copper', name: 'Copper discs', era: '1800' },
  { id: 'brine', name: 'Brine-soaked card', era: '1800' },
  { id: 'pile', name: 'The assembled pile', era: '1800', from: 3 },
  { id: 'bath', name: 'Water bath with two wires', era: '1800' },
  { id: 'compass', name: 'Compass needle', era: 'ancient' },
  { id: 'wire', name: 'Insulated copper wire', era: '1820s' },
  { id: 'magnet', name: 'Bar magnet', era: 'ancient' },
  { id: 'galv', name: 'Galvanometer', era: '1820s' },
  { id: 'ring', name: 'Soft iron ring', era: '1831' },
]

interface Objective {
  title: string
  prompt: string
  need: { id: string; role: string }[]
  /** Notes attached to instruments that are a plausible wrong choice here. */
  notes: Record<string, string>
  verdict: string
}

const OBJECTIVES: Objective[] = [
  {
    title: 'Objective I — detect it at all',
    prompt: 'Show that a body can be put into the electrified state, and that the state is detectable without touching it.',
    need: [
      { id: 'amber', role: 'something to electrify by friction' },
      { id: 'leaf', role: 'an instrument that responds without contact' },
    ],
    notes: {
      machine: 'A friction machine would work, but it is overkill: the question is whether the state exists, not how much of it you can make. Gilbert established this in 1600 with rubbed materials alone.',
      jar: 'Nothing needs storing yet. You are trying to detect a state, not accumulate one.',
      frog: 'A frog leg does detect electricity, with great sensitivity — but nobody knew that until Galvani, ninety years after this question was settled.',
      compass: 'A compass responds to magnetism. Gilbert’s whole point in 1600 was that this is a different phenomenon from the amber effect.',
    },
    verdict: 'Gilbert’s programme, and the first real instrument: the electroscope’s leaves diverge because both carry the same sign and repel. A detector that reads without touching is the beginning of measurement.',
  },
  {
    title: 'Objective II — store it',
    prompt: 'Accumulate enough electricity in one place to deliver a single, unmistakable shock.',
    need: [
      { id: 'machine', role: 'a source that produces charge continuously' },
      { id: 'jar', role: 'something that accumulates it' },
    ],
    notes: {
      amber: 'A rubbed rod carries a few nanocoulombs. You would be rubbing it for a very long time, and it leaks as fast as you charge it.',
      leaf: 'The electroscope detects charge; it cannot hold a useful quantity. You need a reservoir.',
      brine: 'Brine conducts. Putting it in the path would discharge your reservoir as fast as you filled it.',
      zinc: 'Metals are conductors, not stores. What makes the Leyden jar work is the insulating glass between two conductors.',
    },
    verdict: 'The Leyden jar, 1745 — the first capacitor, and the first time experimenters had a reservoir rather than a trickle. Musschenbroek, who took the shock, wrote that he would not repeat it for the whole kingdom of France.',
  },
  {
    title: 'Objective III — make it last',
    prompt: 'Produce a current that flows steadily for minutes, not for microseconds. This is the one that had defeated everybody.',
    need: [
      { id: 'zinc', role: 'one metal, willing to dissolve' },
      { id: 'copper', role: 'a second, different metal' },
      { id: 'brine', role: 'an electrolyte so ions can move inside the cell' },
    ],
    notes: {
      jar: 'A jar discharges in microseconds. Larger jars give a bigger bang, never a longer one — which is exactly why this problem resisted for fifty years.',
      machine: 'A friction machine delivers charge in bursts, and its current is measured in microamperes. It cannot sustain anything.',
      frog: 'Galvani’s detector, and it is what started the argument — but Volta’s decisive move was removing the animal entirely and showing the metals were the source.',
      amber: 'Static again. The whole point of this objective is to escape electrostatics.',
    },
    verdict: 'Volta’s pile, March 1800. Two dissimilar metals and an electrolyte, repeated: the first continuous source of electricity, and the instrument that begins electrical engineering. The pile is now in your inventory.',
  },
  {
    title: 'Objective IV — make it do chemistry',
    prompt: 'Use your new current to pull a compound apart into its elements.',
    need: [
      { id: 'pile', role: 'a sustained source' },
      { id: 'bath', role: 'the compound, with electrodes in it' },
    ],
    notes: {
      jar: 'A jar’s discharge is over before any measurable quantity of gas can be evolved. Decomposition needs charge delivered over time, which is precisely what the pile added.',
      machine: 'Far too little current. Electrolysis is a charge-per-second problem.',
      brine: 'You already have an electrolyte inside the pile; what you need now is a separate cell containing the compound you want to split.',
    },
    verdict: 'Nicholson and Carlisle, within six weeks of Volta’s letter reaching London: hydrogen at one wire, oxygen at the other, in the ratio two to one. Electrochemistry existed by May 1800, and Davy used it to isolate six new elements within seven years.',
  },
  {
    title: 'Objective V — connect it to magnetism',
    prompt: 'Demonstrate that an electric current and a magnet are related. Several people have failed at this; the reason is that they looked for the wrong geometry.',
    need: [
      { id: 'pile', role: 'a steady current' },
      { id: 'wire', role: 'a conductor to carry it' },
      { id: 'compass', role: 'a magnetic detector placed beside, not in line with, the wire' },
    ],
    notes: {
      magnet: 'A bar magnet is a source, not a detector. You need something free to turn.',
      jar: 'A momentary discharge gives a momentary deflection that is easy to miss. The pile’s steady current is what made the effect unambiguous.',
      galv: 'The galvanometer is this experiment’s descendant, not its ingredient — it was built after Ørsted showed the effect.',
      ring: 'The iron ring belongs to a later experiment, and using it here would obscure what you are trying to see.',
    },
    verdict: 'Ørsted, 1820. The needle sets itself at right angles to the wire, which is why earlier searchers — looking for an attraction along the wire — found nothing. Ampère had quantified the forces between currents within months, and the two fields separated in 1600 were rejoined.',
  },
  {
    title: 'Objective VI — run it backwards',
    prompt: 'If a current makes magnetism, make magnetism give you a current. There is one condition, and missing it is what defeated a decade of attempts.',
    need: [
      { id: 'wire', role: 'a coil to develop the EMF in' },
      { id: 'magnet', role: 'a source of flux' },
      { id: 'galv', role: 'a detector sensitive enough for a transient' },
    ],
    notes: {
      pile: 'No source is needed, and that is the entire point — you are about to generate electricity rather than consume it.',
      compass: 'A compass will twitch, but it is slow and badly damped. The induced pulse is brief, and a galvanometer is what makes it readable.',
      jar: 'Nothing is being stored or discharged here.',
      ring: 'Faraday’s ring works and is the famous version — but it needs a second winding and a battery. With a magnet you can do it more directly, as Faraday himself did weeks later.',
    },
    verdict: 'Faraday, 1831 — and the condition is **motion**. A magnet held still inside the coil produces nothing at all. Within weeks he had built the first generator, and electricity stopped being something you consume zinc to make.',
  },
]

export function Workbench1800({ stage, onResult }: {
  stage: number
  onResult: (cleared: boolean, stage: number) => void
}) {
  const [cursor, setCursor] = useState(Math.min(stage, OBJECTIVES.length - 1))
  const idx = cursor
  const obj = OBJECTIVES[idx]
  const [picked, setPicked] = useState<string[]>([])
  const [verdict, setVerdict] = useState<null | { ok: boolean; lines: string[] }>(null)

  const available = useMemo(
    () => ITEMS.filter(i => i.from === undefined || stage >= i.from),
    [stage],
  )

  const toggle = (id: string) => {
    if (verdict?.ok) return
    setVerdict(null)
    setPicked(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id])
  }

  const attempt = () => {
    const need = obj.need.map(n => n.id)
    const extra = picked.filter(p => !need.includes(p))
    const missing = obj.need.filter(n => !picked.includes(n.id))
    const ok = extra.length === 0 && missing.length === 0
    const lines: string[] = []
    if (ok) {
      lines.push(obj.verdict)
    } else {
      for (const e of extra) {
        const note = obj.notes[e]
        const item = ITEMS.find(i => i.id === e)!
        lines.push(`**${item.name}** — ${note ?? 'not what this objective needs. Ask what role it would play, and whether anything else already plays it.'}`)
      }
      for (const m of missing) {
        lines.push(`You have **${m.role}**? Nothing you selected does that job.`)
      }
    }
    setVerdict({ ok, lines })
    if (ok) onResult(true, idx + 1)
  }

  const next = () => {
    setPicked([]); setVerdict(null)
    setCursor(c => Math.min(c + 1, OBJECTIVES.length - 1))
  }

  return (
    <div className="trial">
      <header className="trial-obj">
        <div className="trial-pips">
          {OBJECTIVES.map((_, i) => (
            <span key={i} className={`pip ${i < stage ? 'pip-done' : i === idx ? 'pip-now' : ''}`} />
          ))}
        </div>
        <h4>{obj.title}</h4>
        <p className="small">{obj.prompt}</p>
      </header>

      <div className="bench-grid">
        {available.map(i => (
          <button key={i.id} onClick={() => toggle(i.id)}
            className={`bench-item ${picked.includes(i.id) ? 'on' : ''}`}>
            <span className="bench-name">{i.name}</span>
            <span className="tiny dim">{i.era}</span>
          </button>
        ))}
      </div>

      <div className="row gap-2 wrap" style={{ marginTop: '.9rem' }}>
        {!verdict?.ok ? (
          <button className="btn btn-primary" disabled={!picked.length} onClick={attempt}>
            {picked.length ? `Attempt with ${picked.length} instrument${picked.length > 1 ? 's' : ''}` : 'Select your apparatus'}
          </button>
        ) : idx + 1 < OBJECTIVES.length ? (
          <button className="btn btn-primary" onClick={next}>Next objective →</button>
        ) : (
          <span className="chip" style={{ color: 'var(--flux)', borderColor: '#1d4d41' }}>
            Trial complete — you have rebuilt the chain from amber to the generator
          </span>
        )}
        {picked.length > 0 && !verdict?.ok && (
          <button className="btn btn-ghost btn-sm" onClick={() => { setPicked([]); setVerdict(null) }}>Clear bench</button>
        )}
      </div>

      {verdict && (
        <div className={`trial-verdict ${verdict.ok ? 'ok' : 'no'}`}>
          <span className="eyebrow">{verdict.ok ? 'It works' : 'It does not work'}</span>
          {verdict.lines.map((l, i) => <Markup key={i} text={l} className="small" />)}
        </div>
      )}
    </div>
  )
}
