import { Link, useParams } from 'react-router-dom'
import { PROJECTS, SCHOOL_BY_ID, lessonsOf } from '../curriculum'
import type { SchoolId } from '../curriculum/types'
import { useProgress } from '../engine/store'
import { blockedBy, isMastered, isUnlocked, lessonState, stageCoverage } from '../engine/progress'
import { Glyph } from '../components/ui/Glyph'
import { Markup } from '../lib/Markup'

export function SchoolPage() {
  const { id = '' } = useParams()
  const sc = SCHOOL_BY_ID[id as SchoolId]
  const { store } = useProgress()
  if (!sc) return <div className="panel" style={{ padding: '2rem' }}><h1>Unknown school</h1></div>

  const ls = lessonsOf(sc.id)
  const mastered = ls.filter(l => isMastered(store, l.id)).length
  const project = PROJECTS.find(p => p.school === sc.id)
  const done = project ? !!store.projects[project.id] : false

  return (
    <div style={{ maxWidth: 940 }}>
      <header className="school-head" style={{ ['--sc' as string]: sc.colour }}>
        <span className="school-head-num mono">{sc.numeral}</span>
        <div>
          <span className="eyebrow" style={{ color: sc.colour }}>School {sc.numeral} · {sc.subtitle}</span>
          <h1>{sc.title}</h1>
          <p className="muted" style={{ maxWidth: '66ch' }}>{sc.description}</p>
          <div className="row gap-2 wrap" style={{ marginTop: '.7rem' }}>
            <span className="chip mono">{mastered}/{ls.length} mastered</span>
            <span className="chip mono">{ls.reduce((a, l) => a + l.minutes, 0)} min of material</span>
            {!!sc.after.length && (
              <span className="chip">
                after {sc.after.map(a => SCHOOL_BY_ID[a].title).join(' + ')}
              </span>
            )}
          </div>
        </div>
      </header>

      {sc.prologue && (
        <section className="prologue" style={{ ['--sc' as string]: sc.colour }}>
          <span className="eyebrow">Chapter {sc.numeral}</span>
          <p>{sc.prologue}</p>
          {sc.charge && (
            <div className="charge">
              <strong>By the end of this chapter:</strong> {sc.charge}
            </div>
          )}
        </section>
      )}

      <ol className="ladder">
        {ls.map(l => {
          const open = isUnlocked(store, l)
          const done = isMastered(store, l.id)
          const cov = stageCoverage(store, l)
          const st = lessonState(store, l.id)
          const blocked = blockedBy(store, l)
          return (
            <li key={l.id} className={`rung reveal ${done ? 'rung-done' : open ? '' : 'rung-lock'}`}>
              <Link to={`/lesson/${l.id}`} className="rung-link">
                <span className="rung-n mono" style={{ color: done ? 'var(--flux)' : open ? sc.colour : 'var(--ink-4)' }}>
                  {done ? <Glyph name="check" size={13} /> : open ? String(l.order).padStart(2, '0') : <Glyph name="lock" size={12} />}
                </span>
                <span className="grow">
                  <span className="row gap-2 wrap">
                    <strong>{l.title}</strong>
                    {l.status !== 'complete' && <span className="chip tiny">planned</span>}
                    {l.era && <span className="chip tiny" style={{ color: 'var(--ember)' }}>{l.era}</span>}
                  </span>
                  <span className="small muted" style={{ display: 'block', marginTop: '.15rem' }}>{l.summary}</span>
                  {!!blocked.length && (
                    <span className="tiny" style={{ color: 'var(--ember)', display: 'block', marginTop: '.2rem' }}>
                      needs {blocked.length} prerequisite{blocked.length > 1 ? 's' : ''}
                    </span>
                  )}
                  {cov > 0 && !done && (
                    <span className="bar" style={{ height: 3, marginTop: '.4rem', maxWidth: 240 }}>
                      <i style={{ width: `${cov * 100}%`, background: sc.colour }} />
                    </span>
                  )}
                </span>
                <span className="rung-meta tiny dim">
                  {l.minutes}m · {l.xp} XP
                  {st.quizBest !== undefined && <><br />best {Math.round(st.quizBest * 100)} %</>}
                </span>
              </Link>
            </li>
          )
        })}
      </ol>

      {project && (
        <section className="mission panel" style={{ ['--sc' as string]: sc.colour }}>
          <span className="eyebrow" style={{ color: sc.colour }}>Engineering mission · {project.xp} XP</span>
          <h2 style={{ margin: '.3rem 0 .5rem' }}>{project.title}</h2>
          <Markup text={project.brief} className="prose" />
          <div className="mission-grid">
            <div>
              <span className="eyebrow">Deliverables</span>
              <ul className="mk-list small muted">{project.deliverables.map(d => <li key={d}>{d}</li>)}</ul>
            </div>
            <div>
              <span className="eyebrow">Judged on</span>
              <ul className="mk-list small muted">{project.criteria.map(d => <li key={d}>{d}</li>)}</ul>
            </div>
          </div>
          <div className="row gap-2 wrap">
            <Link className="btn" to="/missions">All missions</Link>
            {done && <span className="chip" style={{ color: 'var(--flux)', borderColor: '#1d4d41' }}>submitted</span>}
          </div>
        </section>
      )}
    </div>
  )
}
