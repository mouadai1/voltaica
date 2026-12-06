import { useEffect, useState } from 'react'
import { doorSound, sfx } from '../../lib/sfx'
import { COLD_OPEN } from '../../story/dreams'
import { DreamView } from './Dream'

/* The opening: a stone door grinds open onto the valley, the old story is
   told in a few cards, and the first quest is given. Skippable at any point. */

const LORE = [
  { kicker: 'Many lifetimes later · Kaelmar', text: 'A valley between the hills and the river. Its people live by fire, flint and the turning of the seasons.' },
  { text: 'They know a great deal. How to keep a fire alive through the night. How to read the sky for rain. How to set a bone.' },
  { text: 'They do not know what lightning is. Nobody ever has.' },
  { kicker: 'The stone', text: 'On the hill above the village stands a black stone. It is warm even under snow. On still nights, it hums.' },
  { text: 'The oldest songs say that people once lived in this valley who could call the sky’s fire down into their houses — and that one day they were gone, and their knowing with them.' },
  { text: '“It has hummed since before my grandmother,” says Ossa, the elder. “Most people learn not to sleep near it.” Nobody lies down beside the stone. Nobody has, for as long as anyone remembers.' },
  { text: 'Sometimes, on the stillest nights, people dream beside it anyway: a room of glass, a map of light, a woman in a grey coat. Nobody talks about those dreams.' },
  { kicker: 'Tonight', text: 'Tiv, who is nine and afraid of nothing, has dared you to.' },
]

export function Intro({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<'vision' | 'door' | 'lore' | 'quest'>('vision')
  const [open, setOpen] = useState(false)
  const [i, setI] = useState(0)

  useEffect(() => {
    if (phase !== 'door') return
    const t1 = window.setTimeout(() => { setOpen(true); doorSound() }, 700)
    const t2 = window.setTimeout(() => setPhase('lore'), 3600)
    return () => { window.clearTimeout(t1); window.clearTimeout(t2) }
  }, [phase])

  const next = () => {
    if (phase === 'door') { setOpen(true); setPhase('lore'); return }
    if (phase === 'lore') {
      if (i + 1 < LORE.length) { setI(i + 1); sfx.tap() } else { setPhase('quest'); sfx.quest() }
      return
    }
    onDone()
  }

  useEffect(() => {
    if (phase === 'vision') return
    const h = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); next() }
      if (e.key === 'Escape') onDone()
    }
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h)
  })

  if (phase === 'vision') return (
    <DreamView kicker="A vision · long ago" title="The last night of the lightning-callers" lines={COLD_OPEN}
      cta="…" onDone={() => setPhase('door')} />
  )

  return (
    <div className={`intro intro-${phase}`} onClick={next}>
      {phase === 'door' && (
        <div className={`door ${open ? 'is-open' : ''}`} aria-hidden="true">
          <div className="door-light" />
          <div className="door-half door-l"><span className="door-rune">ϟ</span></div>
          <div className="door-half door-r"><span className="door-rune">ϟ</span></div>
          <div className="door-seam" />
        </div>
      )}

      {phase === 'lore' && (
        <div key={i} className="intro-card">
          {LORE[i].kicker && <span className="intro-kicker">{LORE[i].kicker}</span>}
          <p className="intro-text">{LORE[i].text}</p>
          <span className="intro-dots" aria-hidden="true">{LORE.map((_, k) => <i key={k} className={k <= i ? 'on' : ''} />)}</span>
        </div>
      )}

      {phase === 'quest' && (
        <div className="intro-quest">
          <span className="intro-kicker">Main quest</span>
          <h2>The humming stone</h2>
          <p>Lie down beside the stone, and find out what it is.</p>
          <ul className="intro-goals">
            <li>Climb the hill above the village at nightfall</li>
            <li>Lie down beside the stone</li>
            <li>Find out what it is — and who left it</li>
          </ul>
          <button className="ts-btn" onClick={e => { e.stopPropagation(); onDone() }}>Begin ▸</button>
        </div>
      )}

      <button className="intro-skip" onClick={e => { e.stopPropagation(); onDone() }}>Skip ▸▸</button>
      {phase !== 'quest' && <span className="intro-hint tiny">click or press space</span>}
    </div>
  )
}
