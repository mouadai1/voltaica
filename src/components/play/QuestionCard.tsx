import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import type { Card } from '../../engine/review'
import { isRight } from '../lesson/Quiz'
import { Inline, Markup } from '../../lib/Markup'
import { SCHOOL_BY_ID } from '../../curriculum'

/** One question, answered once. Choices are shuffled so position is never
 *  the cue; keys 1–9 pick a choice, Enter submits a number. */
export function QuestionCard({ card, onAnswer, onNext, nextLabel = 'Next ▸' }: {
  card: Card
  onAnswer: (ok: boolean) => void
  onNext: () => void
  nextLabel?: string
}) {
  const { lesson, q } = card
  const order = useMemo(() => {
    const idx = (q.choices ?? []).map((_, i) => i)
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]] }
    return idx
  }, [q])
  const [given, setGiven] = useState<number | string | undefined>(undefined)
  const [val, setVal] = useState('')
  const [hint, setHint] = useState(false)
  const done = given !== undefined
  const ok = done && isRight(q, given)

  useEffect(() => { setGiven(undefined); setVal(''); setHint(false) }, [q])

  const answer = (g: number | string) => {
    if (done) return
    setGiven(g)
    onAnswer(isRight(q, g))
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) return
      if (done && e.key === 'Enter') { e.preventDefault(); onNext(); return }
      if (!done && q.type === 'mcq' && /^[1-9]$/.test(e.key)) {
        const k = +e.key - 1
        if (k < order.length) answer(order[k])
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const sc = SCHOOL_BY_ID[lesson.school]
  return (
    <div className={`qc ${done ? (ok ? 'qc-ok' : 'qc-bad') : ''}`}>
      <div className="qc-src tiny">
        <span className="mono" style={{ color: sc.colour }}>{sc.numeral}</span>
        <Link to={`/lesson/${lesson.id}`} className="dim">{lesson.title}</Link>
      </div>
      <div className="q-prompt"><Markup text={q.prompt} /></div>

      {q.type === 'mcq' ? (
        <div className="q-choices">
          {order.map((ci, k) => {
            const c = q.choices![ci]
            const cls = !done ? '' : c.correct ? 'is-correct' : ci === given ? 'is-wrong' : ''
            return (
              <button key={ci} className={`q-choice ${cls}`} disabled={done} onClick={() => answer(ci)}>
                <span className="q-key mono">{k + 1}</span>
                <span className="grow">
                  <Markup text={c.text} />
                  {done && (c.correct || ci === given) && c.why && <span className="q-why small"><Inline text={c.why} /></span>}
                </span>
              </button>
            )
          })}
        </div>
      ) : (
        <form className="q-numeric" onSubmit={e => { e.preventDefault(); if (val.trim()) answer(val.trim()) }}>
          <input className="q-input mono" inputMode="decimal" autoFocus value={val} disabled={done}
            onChange={e => setVal(e.target.value)} placeholder="value" aria-label="answer" />
          <span className="muted small">{q.unit}</span>
          {!done && <button className="btn btn-sm btn-primary" disabled={!val.trim()}>Answer</button>}
          {done && <span className={`small mono ${ok ? 'ok' : 'bad'}`}>{ok ? 'correct' : `expected ${q.answer} ${q.unit ?? ''}`}</span>}
        </form>
      )}

      {!done && q.hint && (hint
        ? <div className="q-hint small"><Markup text={q.hint} /></div>
        : <button className="btn btn-ghost btn-sm" style={{ marginTop: '.6rem' }} onClick={() => setHint(true)}>Hint</button>)}

      {done && (
        <>
          <div className="q-solution small">
            <span className="eyebrow">{ok ? 'Right — and here is why' : 'The reasoning'}</span>
            <Markup text={q.solution} />
          </div>
          <div className="row gap-2" style={{ marginTop: '.8rem' }}>
            <button className="btn btn-primary" autoFocus onClick={onNext}>{nextLabel}</button>
            {!ok && <Link className="btn btn-sm btn-ghost" to={`/lesson/${lesson.id}`}>Revisit the lesson</Link>}
          </div>
        </>
      )}
    </div>
  )
}
