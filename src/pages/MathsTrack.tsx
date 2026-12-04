import { Link } from 'react-router-dom'
import { LESSON_BY_ID, MATHS, SCHOOL_BY_ID } from '../curriculum'

/** Mathematics is introduced at the point of need, never as a
 *  prerequisite wall. Each tool names the lesson that creates the need. */
export function MathsTrack() {
  return (
    <div style={{ maxWidth: 880 }}>
      <header style={{ marginBottom: '1.6rem' }}>
        <span className="eyebrow">Mathematics track</span>
        <h1>Mathematics, when it is needed</h1>
        <p className="muted" style={{ maxWidth: '68ch' }}>
          No mathematics is taught here for its own sake. Each tool appears at the exact point an
          electrical problem makes it unavoidable, which is the only moment it is actually
          memorable. The column on the right names the lesson that creates the need.
        </p>
      </header>

      <div className="mtrack">
        {MATHS.map((m, i) => {
          const l = LESSON_BY_ID[m.neededFor]
          const sc = l ? SCHOOL_BY_ID[l.school] : undefined
          return (
            <section key={m.id} className="mrow">
              <div className="mrow-n mono">{String(i + 1).padStart(2, '0')}</div>
              <div className="mrow-main">
                <h3>{m.title}</h3>
                <p className="small muted">{m.because}</p>
                <div className="row gap-1 wrap" style={{ marginTop: '.4rem' }}>
                  {m.covers.map(c => <span key={c} className="chip tiny">{c}</span>)}
                </div>
              </div>
              <div className="mrow-need">
                <span className="eyebrow">First needed in</span>
                {l ? (
                  <Link to={`/lesson/${l.id}`} className="small" style={{ color: sc?.colour }}>
                    {l.title}
                  </Link>
                ) : <span className="small dim">{m.neededFor}</span>}
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}
