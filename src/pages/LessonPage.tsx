import { useEffect, useMemo, useRef, useState } from 'react'
import type { Lesson } from '../curriculum/types'
import { Link, useParams } from 'react-router-dom'
import {
  LESSON_BY_ID, MATHS, SCHOOL_BY_ID, STAGE_META, dependentsOf, lessonsOf, loadLesson, prereqChain,
} from '../curriculum'
import { BlockView } from '../components/lesson/Blocks'
import { Quiz } from '../components/lesson/Quiz'
import { Problems } from '../components/lesson/Problems'
import { CampaignNext } from '../components/lesson/CampaignNext'
import { useProgress } from '../engine/store'
import { blockedBy, isMastered, lessonState, markStage, stageCoverage } from '../engine/progress'
import { Glyph } from '../components/ui/Glyph'
import { setAskContext } from '../lib/ask'

export function LessonPage() {
  const { id = '' } = useParams()
  const meta = LESSON_BY_ID[id]
  const { store, apply } = useProgress()
  const refs = useRef<(HTMLElement | null)[]>([])
  const [full, setFull] = useState<Lesson | null>(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)

  // The header renders from metadata at once; the body is a separate chunk.
  useEffect(() => {
    setFull(null); setFailed(false)
    if (!meta) return
    let live = true
    loadLesson(id)
      .then(l => { if (live) setFull(l) })
      .catch(() => { if (live) setFailed(true) })
    return () => { live = false }
  }, [id, attempt]) // eslint-disable-line react-hooks/exhaustive-deps

  const maths = useMemo(() => MATHS.filter(m => meta?.maths?.includes(m.id)), [meta])

  // A stage counts as read once it has been on screen; this is what the
  // dashboard uses to say "intuition read, mathematics skipped".
  useEffect(() => {
    if (!full?.sections?.length) return
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        const idx = Number((e.target as HTMLElement).dataset.idx)
        const stage = full.sections![idx]?.stage
        if (stage) apply(markStage(full, stage))
      }
    }, { threshold: 0.35 })
    refs.current.forEach(el => el && io.observe(el))
    return () => io.disconnect()
  }, [full]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { window.scrollTo(0, 0) }, [id])
  useEffect(() => { setAskContext(meta ? id : undefined); return () => setAskContext(undefined) }, [id]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!meta) return (
    <div className="panel" style={{ padding: '2rem' }}>
      <h1>Unknown lesson</h1>
      <p className="muted">No lesson has the id <code className="code-inline">{id}</code>.</p>
      <Link className="btn" to="/tree">Back to the knowledge tree</Link>
    </div>
  )

  const lesson: Lesson = full ?? meta
  const loading = meta.status === 'complete' && !full && !failed
  const sc = SCHOOL_BY_ID[lesson.school]
  const st = lessonState(store, lesson.id)
  const blocked = blockedBy(store, lesson)
  const mastered = isMastered(store, lesson.id)
  const coverage = stageCoverage(store, lesson)
  const siblings = lessonsOf(lesson.school)
  const idx = siblings.findIndex(l => l.id === lesson.id)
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

      {loading && (
        <div className="lesson-loading" aria-busy="true">
          {Array.from({ length: 4 }).map((_, i) => <div key={i} className="skel" style={{ width: `${92 - i * 9}%` }} />)}
        </div>
      )}

      {failed && (
        <div className="notice notice-lock">
          <div className="grow small">
            <strong>This lesson could not be loaded.</strong> If you are offline and have not opened it before,
            it has not been saved to this device yet.
          </div>
          <button className="btn btn-sm" onClick={() => setAttempt(a => a + 1)}>Try again</button>
        </div>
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

      {full && <Quiz lesson={full} />}
      {full && <Problems lesson={full} />}

      {full && <CampaignNext lesson={full} store={store} />}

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
          <Link className="btn" to={`/lesson/${siblings[idx + 1].id}`}>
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
