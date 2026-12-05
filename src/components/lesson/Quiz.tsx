import { useMemo, useState } from 'react'
import type { Lesson, Question } from '../../curriculum/types'
import { Inline, Markup } from '../../lib/Markup'
import { sfx } from '../../lib/sfx'
import { useProgress } from '../../engine/store'
import { PASS_MARK, lessonState, recordQuiz } from '../../engine/progress'

type Answers = Record<string, number | string | undefined>

export function Quiz({ lesson }: { lesson: Lesson }) {
  const qs = lesson.quiz ?? []
  const { store, apply } = useProgress()
  const st = lessonState(store, lesson.id)
  const [answers, setAnswers] = useState<Answers>({})
  const [graded, setGraded] = useState(false)
  const [hints, setHints] = useState<string[]>([])

  const result = useMemo(() => {
    const correct: string[] = [], wrong: string[] = []
    for (const q of qs) (isRight(q, answers[q.id]) ? correct : wrong).push(q.id)
    return { correct, wrong, score: qs.length ? correct.length / qs.length : 0 }
  }, [answers, qs])

  if (!qs.length) return null
  const answeredAll = qs.every(q => answers[q.id] !== undefined && answers[q.id] !== '')

  const submit = () => {
    setGraded(true)
    apply(recordQuiz(lesson, result.score, result.correct, result.wrong))
    result.score >= PASS_MARK ? sfx.win() : sfx.lose()
  }

  const retry = () => { setAnswers({}); setGraded(false); setHints([]) }

  return (
    <section className="quiz panel" id="check">
      <header className="quiz-head">
        <div>
          <span className="eyebrow" style={{ color: 'var(--arc)' }}>Mastery check</span>
          <h3>Demonstrate it</h3>
          <p className="small muted" style={{ margin: '.3rem 0 0' }}>
            {Math.round(PASS_MARK * 100)} % or better marks this lesson mastered and unlocks what depends on it.
            {st.quizBest !== undefined && ` Your best so far: ${Math.round(st.quizBest * 100)} %.`}
          </p>
        </div>
      </header>

      <ol className="quiz-list">
        {qs.map((q, i) => {
          const given = answers[q.id]
          const right = isRight(q, given)
          return (
            <li key={q.id} className={graded ? (right ? 'q-right' : 'q-wrong') : ''}>
              <div className="q-prompt"><Markup text={`${i + 1}. ${q.prompt}`} /></div>

              {q.type === 'mcq' && (
                <div className="q-choices">
                  {q.choices!.map((c, ci) => {
                    const picked = given === ci
                    const cls = [
                      'q-choice',
                      picked ? 'picked' : '',
                      graded && c.correct ? 'is-correct' : '',
                      graded && picked && !c.correct ? 'is-wrong' : '',
                    ].join(' ')
                    return (
                      <button key={ci} className={cls} disabled={graded}
                        onClick={() => setAnswers(a => ({ ...a, [q.id]: ci }))}>
                        <span className="q-key mono">{String.fromCharCode(65 + ci)}</span>
                        <span className="grow"><Markup text={c.text} /></span>
                        {graded && (picked || c.correct) && (
                          <span className="q-why small"><Inline text={c.why} /></span>
                        )}
                      </button>
                    )
                  })}
                </div>
              )}

              {q.type === 'numeric' && (
                <div className="q-numeric">
                  <input className="q-input mono" type="text" inputMode="decimal"
                    placeholder="value" disabled={graded}
                    value={(given as string) ?? ''}
                    onChange={e => setAnswers(a => ({ ...a, [q.id]: e.target.value }))} />
                  <span className="muted small">{q.unit}</span>
                  {graded && (
                    <span className="small" style={{ color: right ? 'var(--flux)' : 'var(--fault)' }}>
                      {right ? 'correct' : `expected ${q.answer} ${q.unit ?? ''}`}
                    </span>
                  )}
                </div>
              )}

              {!graded && q.hint && !hints.includes(q.id) && (
                <button className="btn btn-ghost btn-sm" onClick={() => setHints(h => [...h, q.id])}>
                  Need a nudge?
                </button>
              )}
              {!graded && q.hint && hints.includes(q.id) && (
                <div className="q-hint small"><Markup text={q.hint} /></div>
              )}
              {graded && (
                <div className="q-solution">
                  <span className="eyebrow">Reasoning</span>
                  <Markup text={q.solution} />
                </div>
              )}
            </li>
          )
        })}
      </ol>

      <footer className="quiz-foot">
        {!graded ? (
          <button className="btn btn-primary" disabled={!answeredAll} onClick={submit}>
            {answeredAll ? 'Submit check' : `Answer all ${qs.length} questions`}
          </button>
        ) : (
          <div className="row gap-3 wrap">
            <div className={`quiz-score ${result.score >= PASS_MARK ? 'pass' : 'fail'}`}>
              {Math.round(result.score * 100)} %
              <span className="small"> · {result.correct.length}/{qs.length} correct</span>
            </div>
            <span className="small muted grow">
              {result.score >= PASS_MARK
                ? 'Passed. Mastery is granted once every stage above has also been opened.'
                : 'Not passed yet. Read the reasoning above, then try again — repeats cost nothing.'}
            </span>
            <button className="btn" onClick={retry}>Try again</button>
          </div>
        )}
      </footer>
    </section>
  )
}

export function isRight(q: Question, given: number | string | undefined): boolean {
  if (given === undefined || given === '') return false
  if (q.type === 'mcq') return !!q.choices?.[given as number]?.correct
  const v = parseFloat(String(given).replace(',', '.'))
  if (!isFinite(v) || q.answer === undefined) return false
  const tol = q.tolerance ?? 0.02
  return Math.abs(v - q.answer) <= Math.abs(q.answer) * tol + 1e-12
}
