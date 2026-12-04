import { useEffect, useMemo, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  LESSON_BY_ID, MATHS, SCHOOL_BY_ID, STAGE_META, dependentsOf, lessonsOf, prereqChain,
} from '../curriculum'
import { BlockView } from '../components/lesson/Blocks'
import { Quiz } from '../components/lesson/Quiz'
import { Problems } from '../components/lesson/Problems'
import { useProgress } from '../engine/store'
import { blockedBy, isMastered, lessonState, markStage, stageCoverage } from '../engine/progress'
import { Glyph } from '../components/ui/Glyph'

export function LessonPage() {
  const { id = '' } = useParams()
  const lesson = LESSON_BY_ID[id]
  const { store, apply } = useProgress()
  const refs = useRef<(HTMLElement | null)[]>([])

  // A stage counts as read once it has been on screen; this is what the
  // dashboard uses to say "intuition read, mathematics skipped".
  useEffect(() => {
    if (!lesson?.sections?.length) return
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        const idx = Number((e.target as HTMLElement).dataset.idx)
        const stage = lesson.sections![idx]?.stage
        if (stage) apply(markStage(lesson, stage))
      }
    }, { threshold: 0.35 })
    refs.current.forEach(el => el && io.observe(el))
    return () => io.disconnect()
  }, [lesson?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { window.scrollTo(0, 0) }, [id])

  if (!lesson) return (
    <div className="panel" style={{ padding: '2rem' }}>
      <h1>Unknown lesson</h1>
      <p className="muted">No lesson has the id <code className="code-inline">{id}</code>.</p>
      <Link className="btn" to="/tree">Back to the knowledge tree</Link>
    </div>
  )

  const sc = SCHOOL_BY_ID[lesson.school]
  const st = lessonState(store, lesson.id)
  const blocked = blockedBy(store, lesson)
  const mastered = isMastered(store, lesson.id)
  const coverage = stageCoverage(store, lesson)
  const siblings = lessonsOf(lesson.school)
  const idx = siblings.findIndex(l => l.id === lesson.id)
  const maths = useMemo(() => MATHS.filter(m => lesson.maths?.includes(m.id)), [lesson])
  const unlocks = dependentsOf(lesson.id)

  return (
    <article className="lesson">
      <nav className="crumbs small">
        <Link to={`/school/${sc.id}`} style={{ color: sc.colour }}>
          School {sc.numeral} · {sc.title}
        </Link>
        <span className="dim"> / </span>
        <span className="muted">Lesson {lesson.order}</span>
      </nav>

      <header className="lesson-head">
        <h1>{lesson.title}</h1>
        <p className="lesson-summary">{lesson.summary}</p>
        <div className="row gap-2 wrap" style={{ marginTop: '.8rem' }}>
          {mastered && <span className="chip" style={{ color: 'var(--flux)', borderColor: '#1d4d41' }}><Glyph name="check" size={12} /> mastered</span>}
          <span className="chip mono">{lesson.minutes} min</span>
          <span className="chip mono">{lesson.xp} XP</span>
          {lesson.era && <span className="chip" style={{ color: 'var(--ember)' }}>{lesson.era}</span>}
          {lesson.tags.slice(0, 4).map(t => <span key={t} className="chip">{t}</span>)}
        </div>
      </header>

      {lesson.story && (
        <aside className="story" style={{ marginTop: '1.3rem' }}>
          <span className="story-voice eyebrow">The bench</span>
          <div className="story-body"><p>{lesson.story}</p></div>
        </aside>
      )}

      {!!blocked.length && (
        <div className="notice notice-lock">
          <Glyph name="lock" />
          <div className="grow">
            <strong>Prerequisites not yet mastered.</strong>{' '}
            <span className="small">
              This lesson assumes{' '}
              {blocked.map((b, i) => (
                <span key={b}>
                  {i > 0 && (i === blocked.length - 1 ? ' and ' : ', ')}
                  <Link to={`/lesson/${b}`}>{LESSON_BY_ID[b]?.title ?? b}</Link>
                </span>
              ))}. You can read on regardless — but the check below is calibrated
              as though you had done them.
            </span>
          </div>
        </div>
      )}

      {lesson.status !== 'complete' && (
        <div className="notice notice-plan">
          <Glyph name="book" />
          <div className="grow">
            <strong>This lesson is mapped but not yet written.</strong>
            <div className="small muted" style={{ marginTop: '.2rem' }}>
              Its place, prerequisites and weight are fixed; the content is next.
              {maths.length > 0 && ' The mathematics it will need is listed below.'}
            </div>
          </div>
        </div>
      )}

      {!!maths.length && (
        <section className="maths-needed">
          <span className="eyebrow">Mathematics this lesson uses</span>
          <div className="maths-chips">
            {maths.map(m => (
              <Link key={m.id} to="/mathematics" className="maths-chip">
                <strong>{m.title}</strong>
                <span className="tiny dim">{m.because}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {!!lesson.sections?.length && (
        <>
          <div className="stage-strip" aria-label="Pedagogy stages covered">
            {lesson.sections.map((s, i) => {
              const seen = st.stages.includes(s.stage)
              return (
                <a key={i} href={`#stage-${i}`} className={`stage-pip ${seen ? 'seen' : ''}`}
                  title={`${STAGE_META[s.stage].label} — ${STAGE_META[s.stage].question}`}
                  style={{ ['--pip' as string]: STAGE_META[s.stage].tone }}>
                  <span>{i + 1}</span>
                </a>
              )
            })}
            <span className="tiny dim" style={{ marginLeft: '.5rem' }}>
              {Math.round(coverage * 100)} % read
            </span>
          </div>

          {lesson.sections.map((section, i) => {
            const meta = STAGE_META[section.stage]
            return (
              <section key={i} id={`stage-${i}`} data-idx={i}
                ref={el => { refs.current[i] = el }} className="stage reveal">
                <header className="stage-head" style={{ ['--tone' as string]: meta.tone }}>
                  <span className="stage-n mono">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <div className="eyebrow" style={{ color: meta.tone }}>{meta.label}</div>
                    <h2>{section.title ?? meta.question}</h2>
                    {section.title && <p className="tiny dim" style={{ margin: '.15rem 0 0' }}>{meta.question}</p>}
                  </div>
                </header>
                <div className="stage-body">
                  {section.blocks.map((b, k) => <BlockView key={k} block={b} />)}
                </div>
              </section>
            )
          })}
        </>
      )}

      <Quiz lesson={lesson} />
      <Problems lesson={lesson} />

      {!!unlocks.length && (
        <section className="unlocks">
          <span className="eyebrow">Mastering this opens</span>
          <div className="unlock-grid">
            {unlocks.map(u => (
              <Link key={u.id} to={`/lesson/${u.id}`} className="unlock-card reveal">
                <span className="mono tiny" style={{ color: SCHOOL_BY_ID[u.school].colour }}>
                  {SCHOOL_BY_ID[u.school].numeral}
                </span>
                <strong>{u.title}</strong>
                <span className="tiny dim">{u.summary}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <nav className="lesson-nav">
        {idx > 0 ? (
          <Link className="btn" to={`/lesson/${siblings[idx - 1].id}`}>← {siblings[idx - 1].title}</Link>
        ) : <span />}
        {idx < siblings.length - 1 && (
          <Link className="btn btn-primary" to={`/lesson/${siblings[idx + 1].id}`}>
            {siblings[idx + 1].title} →
          </Link>
        )}
      </nav>

      {!!lesson.prereqs.length && (
        <p className="tiny dim" style={{ marginTop: '1.5rem' }}>
          Full prerequisite chain: {prereqChain(lesson.id).map(p => LESSON_BY_ID[p]?.title).filter(Boolean).join(' → ')}
        </p>
      )}
    </article>
  )
}
