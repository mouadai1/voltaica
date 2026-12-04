import { Link } from 'react-router-dom'
import type { Lesson } from '../../curriculum/types'
import { LESSONS, LESSON_BY_ID, SCHOOL_BY_ID } from '../../curriculum'
import { SCHOOLS } from '../../curriculum/schools'
import { TRIALS } from '../../trials'
import type { Store } from '../../engine/progress'
import { PASS_MARK, blockedBy, isMastered, lessonState, stageCoverage } from '../../engine/progress'

/** Written lessons in campaign order: school by school, lesson by lesson. */
const CAMPAIGN: Lesson[] = [...LESSONS]
  .filter(l => l.status === 'complete')
  .sort((a, b) =>
    SCHOOLS.findIndex(s => s.id === a.school) - SCHOOLS.findIndex(s => s.id === b.school)
    || a.order - b.order)

/**
 * The end-of-lesson card: where you stand on this lesson, and the next step
 * on the road. It never points at an unwritten lesson, and it says plainly
 * what still blocks the next one.
 */
export function CampaignNext({ lesson, store }: { lesson: Lesson; store: Store }) {
  const at = CAMPAIGN.findIndex(l => l.id === lesson.id)
  if (at < 0) return null

  const mastered = isMastered(store, lesson.id)
  const coverage = stageCoverage(store, lesson)
  const st = lessonState(store, lesson.id)
  const best = st.quizBest ?? 0
  const totalStages = lesson.stages?.length ?? 10
  const unread = Math.round((1 - coverage) * totalStages)

  const next = CAMPAIGN.slice(at + 1).find(l => !isMastered(store, l.id)) ?? null
  const nextBlocked = next ? blockedBy(store, next) : []
  const crossesSchool = next && next.school !== lesson.school
  const schoolDone = CAMPAIGN.filter(l => l.school === lesson.school).every(l => isMastered(store, l.id))
  const trial = TRIALS.find(t => t.requires.includes(lesson.id)
    && t.requires.every(r => isMastered(store, r)))

  const todo: string[] = []
  if (unread > 0) todo.push(`${unread} stage${unread === 1 ? '' : 's'} still to open`)
  if (best < PASS_MARK) todo.push(st.quizAttempts
    ? `quiz best ${Math.round(best * 100)} % — ${Math.round(PASS_MARK * 100)} % to pass`
    : `the quiz, ${Math.round(PASS_MARK * 100)} % to pass`)

  return (
    <section className="campaign-next reveal" aria-label="Next on your path">
      <div className="campaign-status">
        <span className="eyebrow">{mastered ? 'Mastered' : 'This lesson'}</span>
        {mastered
          ? <p className="small">Every stage read and the check passed. It now counts towards everything that depends on it.</p>
          : <p className="small">To master it: {todo.join('; ')}.</p>}
      </div>

      {trial && (
        <Link to="/trials" className="campaign-card campaign-trial">
          <span className="eyebrow" style={{ color: 'var(--ember)' }}>Trial open</span>
          <strong>{trial.title}</strong>
          <span className="tiny dim">{trial.tagline}</span>
        </Link>
      )}

      {next ? (
        <Link to={`/lesson/${next.id}`} className={`campaign-card${nextBlocked.length ? ' is-locked' : ''}`}>
          <span className="eyebrow" style={{ color: SCHOOL_BY_ID[next.school].colour }}>
            {crossesSchool ? `Onward to School ${SCHOOL_BY_ID[next.school].numeral} · ${SCHOOL_BY_ID[next.school].title}` : 'Next on the road'}
          </span>
          <strong>{next.title}</strong>
          <span className="tiny dim">{next.summary}</span>
          {!!nextBlocked.length && (
            <span className="tiny" style={{ color: 'var(--fault)' }}>
              Opens after mastering {nextBlocked.map(id => LESSON_BY_ID[id]?.title).filter(Boolean).join(', ')}
            </span>
          )}
        </Link>
      ) : (
        <div className="campaign-card">
          <span className="eyebrow">{schoolDone ? 'School complete' : 'End of the written road'}</span>
          <strong>{schoolDone ? 'Every written lesson here is mastered.' : 'You have reached the last written lesson.'}</strong>
          <span className="tiny dim">New lessons are added school by school; your progress carries over.</span>
        </div>
      )}
    </section>
  )
}
