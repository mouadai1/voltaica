import type { Save } from '../../story/save'
import type { Store } from '../../engine/progress'
import { MYSTERIES, solved } from '../../story/mysteries'

/** The mysteries log: every open question, the clues found so far, and a
 *  hint for each one still missing. */
export function Mysteries({ save, store, onClose }: { save: Save; store: Store; onClose: () => void }) {
  return (
    <div className="pm" onClick={onClose}>
      <div className="pm-box myst-box" onClick={e => e.stopPropagation()}>
        <span className="pm-kicker">Mysteries of Kaelmar</span>
        <h2 className="pm-name">What you know, and what you don’t</h2>
        {MYSTERIES.filter(m => m.clues.some(c => c.got(save, store))).map(m => {
          const got = m.clues.filter(c => c.got(save, store))
          const done = solved(m, save, store)
          return (
            <div key={m.id} className={`myst ${done ? 'is-solved' : ''}`}>
              <div className="row gap-2"><strong className="grow">{m.title}</strong><span className="tiny mono dim">{got.length}/{m.clues.length}</span></div>
              <p className="myst-q">{m.question}</p>
              <ul className="myst-clues">
                {m.clues.map(c => c.got(save, store)
                  ? <li key={c.id}>{c.text}</li>
                  : <li key={c.id} className="is-missing">◌ {c.hint}</li>)}
              </ul>
              {done && <p className="myst-a"><span className="pm-kicker">Solved</span><br />{m.answer}</p>}
            </div>
          )
        })}
        {(() => { const n = MYSTERIES.filter(m => !m.clues.some(c => c.got(save, store))).length
          return n > 0 && <div className="myst myst-hidden"><strong>{'?'.repeat(3)}</strong><span className="tiny dim">{n} more {n === 1 ? 'mystery waits' : 'mysteries wait'} in the valley and the Hall, not yet stumbled on.</span></div> })()}
        <button className="ts-btn" style={{ marginTop: '.8rem' }} onClick={onClose}>Close</button>
      </div>
    </div>
  )
}
