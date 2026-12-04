import { Link } from 'react-router-dom'
import { PROJECTS, SCHOOL_BY_ID } from '../curriculum'
import { useProgress } from '../engine/store'
import { submitProject } from '../engine/progress'
import { Markup } from '../lib/Markup'

export function Missions() {
  const { store, apply } = useProgress()
  return (
    <div style={{ maxWidth: 900 }}>
      <header style={{ marginBottom: '1.6rem' }}>
        <span className="eyebrow">Practical work</span>
        <h1>Engineering missions</h1>
        <p className="muted" style={{ maxWidth: '68ch' }}>
          One per school, each a deliverable that cannot be produced by reading. The criteria are
          stated up front, as they would be in a real design review — a mission is complete when
          the work would survive that review, not when you have read about it.
        </p>
      </header>

      <div className="stack gap-4">
        {PROJECTS.map(p => {
          const sc = SCHOOL_BY_ID[p.school]
          const done = !!store.projects[p.id]
          return (
            <section key={p.id} className={`mission panel ${done ? 'mission-done' : ''}`} style={{ ['--sc' as string]: sc.colour }}>
              <div className="row gap-2 wrap">
                <Link to={`/school/${sc.id}`} className="eyebrow" style={{ color: sc.colour }}>
                  School {sc.numeral} · {sc.title}
                </Link>
                <span className="grow" />
                <span className="chip mono">{p.xp} XP</span>
              </div>
              <h2 style={{ margin: '.35rem 0 .55rem' }}>{p.title}</h2>
              <Markup text={p.brief} className="prose" />
              <div className="mission-grid">
                <div>
                  <span className="eyebrow">Deliverables</span>
                  <ul className="mk-list small muted">{p.deliverables.map(d => <li key={d}>{d}</li>)}</ul>
                </div>
                <div>
                  <span className="eyebrow">Judged on</span>
                  <ul className="mk-list small muted">{p.criteria.map(d => <li key={d}>{d}</li>)}</ul>
                </div>
                <div>
                  <span className="eyebrow">Tools</span>
                  <div className="row gap-1 wrap" style={{ marginTop: '.3rem' }}>
                    {p.tools.map(t => <span key={t} className="chip tiny">{t}</span>)}
                  </div>
                </div>
              </div>
              {done ? (
                <span className="chip" style={{ color: 'var(--flux)', borderColor: '#1d4d41' }}>
                  completed {new Date(store.projects[p.id].submittedAt).toLocaleDateString()}
                </span>
              ) : (
                <button className="btn btn-sm" onClick={() => apply(submitProject(p.id, p.title, p.xp))}>
                  Mark this mission complete
                </button>
              )}
            </section>
          )
        })}
      </div>
    </div>
  )
}
