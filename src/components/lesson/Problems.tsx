import { useState } from 'react'
import type { Lesson } from '../../curriculum/types'
import { Markup } from '../../lib/Markup'
import { useProgress } from '../../engine/store'
import { lessonState, solveProblem } from '../../engine/progress'
import { sfx } from '../../lib/sfx'

const LEVEL = {
  1: { label: 'Drill', colour: 'var(--cyan)' },
  2: { label: 'Engineering', colour: 'var(--ember)' },
  3: { label: 'Challenge', colour: 'var(--fault)' },
} as const

export function Problems({ lesson }: { lesson: Lesson }) {
  const ps = lesson.problems ?? []
  const { store, apply } = useProgress()
  const st = lessonState(store, lesson.id)
  const [open, setOpen] = useState<string[]>([])
  if (!ps.length) return null

  return (
    <section className="problems panel">
      <header className="quiz-head">
        <div>
          <span className="eyebrow" style={{ color: 'var(--ember)' }}>Problem set</span>
          <h3>Engineering problems</h3>
          <p className="small muted" style={{ margin: '.3rem 0 0' }}>
            Work each one on paper first. Marking a problem solved is on your honour — and the
            dashboard is only useful if you are honest with it.
          </p>
        </div>
      </header>

      <ol className="prob-list">
        {ps.map(p => {
          const shown = open.includes(p.id)
          const done = st.problems.includes(p.id)
          const meta = LEVEL[p.level]
          return (
            <li key={p.id} className={done ? 'prob-done' : ''}>
              <div className="row gap-2" style={{ marginBottom: '.4rem' }}>
                <span className="chip" style={{ color: meta.colour, borderColor: meta.colour + '55' }}>
                  {meta.label}
                </span>
                {done && <span className="chip" style={{ color: 'var(--flux)', borderColor: '#1d4d41' }}>solved</span>}
              </div>
              <Markup text={p.statement} className="prose" />
              <div className="row gap-2 wrap">
                <button className="btn btn-sm" onClick={() => setOpen(o => shown ? o.filter(x => x !== p.id) : [...o, p.id])}>
                  {shown ? 'Hide solution' : 'Show full solution'}
                </button>
                {!done && (
                  <button className="btn btn-sm btn-primary" onClick={() => { apply(solveProblem(lesson, p.id, p.level)); sfx.right() }}>
                    I solved this
                  </button>
                )}
              </div>
              {shown && (
                <div className="prob-solution">
                  <span className="eyebrow">Solution</span>
                  <Markup text={p.solution} className="prose" />
                  {p.answer && (
                    <div className="wex-answer" style={{ marginTop: '.6rem' }}>
                      <span className="eyebrow">Answer</span><Markup text={p.answer} />
                    </div>
                  )}
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
