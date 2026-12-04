import { Link } from 'react-router-dom'
import { LESSON_BY_ID, TIMELINE } from '../curriculum'

/** The historical journey, read as a causal chain rather than a list of
 *  dates: each entry states what became possible and what new problem
 *  it created. */
export function Timeline() {
  return (
    <div style={{ maxWidth: 880 }}>
      <header style={{ marginBottom: '1.6rem' }}>
        <span className="eyebrow">Chronological spine</span>
        <h1>The historical journey</h1>
        <p className="muted" style={{ maxWidth: '68ch' }}>
          Electricity was not discovered in the order it is taught. This is the order it actually
          happened in — and, more usefully, the chain of consequences: what each discovery made
          possible, and what new engineering problem it created for the next generation.
        </p>
      </header>

      <ol className="tl">
        {TIMELINE.map((e, i) => (
          <li key={i} className="tl-item reveal">
            <div className="tl-year mono">{e.year}</div>
            <div className="tl-body">
              <h3>{e.title}</h3>
              <div className="tl-who small">{e.who}</div>
              <p className="small">{e.what}</p>
              <div className="tl-conseq">
                <span className="eyebrow">What it made possible</span>
                <p className="small">{e.consequence}</p>
              </div>
              {e.lesson && LESSON_BY_ID[e.lesson] && (
                <Link to={`/lesson/${e.lesson}`} className="small">
                  → {LESSON_BY_ID[e.lesson].title}
                </Link>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
