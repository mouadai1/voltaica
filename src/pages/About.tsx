import { useState } from 'react'
import { LESSONS, SCHOOLS, TOTAL_XP, WRITTEN_COUNT } from '../curriculum'
import { useProgress } from '../engine/store'
import { resetAll } from '../engine/progress'

export function About() {
  const { store, apply } = useProgress()
  const [confirm, setConfirm] = useState(false)

  const exportData = () => {
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `voltaica-progress-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  return (
    <div style={{ maxWidth: 760 }}>
      <header style={{ marginBottom: '1.4rem' }}>
        <span className="eyebrow">About</span>
        <h1>How this platform works</h1>
      </header>

      <section className="prose">
        <p>
          Voltaica is a single-page application with no backend. The curriculum is data; the
          lessons are typed content files; your progress lives in your browser&rsquo;s local
          storage on this device only. Nothing is uploaded anywhere.
        </p>
        <h3>The rules the progression follows</h3>
        <ul className="mk-list">
          <li>XP comes from demonstrated work — passed checks, solved problems, completed missions. Reading earns 15 % of a lesson&rsquo;s value, once, and only after every stage has been opened.</li>
          <li>A lesson is mastered when all ten pedagogy stages present in it have been read <em>and</em> its check is passed at 80 % or better.</li>
          <li>A lesson unlocks when every one of its prerequisites is mastered. Locked lessons stay readable, because hiding the map is not the same as teaching the material.</li>
          <li>Weaknesses are only reported when they have been demonstrated. The dashboard will not guess at what you do not know.</li>
          <li>Trials are gated on mastery of the lessons they test, and pay XP per stage cleared. A wrong attempt costs nothing but is explained rather than simply marked wrong.</li>
          <li>A prerequisite that has not been written yet cannot gate anything, and becomes a real gate the moment it is written.</li>
        </ul>
        <h3>Scale</h3>
        <ul className="mk-list">
          <li>{LESSONS.length} lessons mapped across {SCHOOLS.length} schools, with full prerequisite relationships</li>
          <li>{WRITTEN_COUNT} written in depth so far, each following all ten teaching stages</li>
          <li>{TOTAL_XP.toLocaleString()} XP available from lessons, plus missions</li>
        </ul>
        <h3>On accuracy</h3>
        <p>
          Historical claims are limited to what is well established, and the models in the
          simulations are labelled as models where they are approximations. Where a lesson
          simplifies, it says so in a Rigour or Limitation note rather than quietly leaving the
          caveat out.
        </p>
      </section>

      <section className="panel" style={{ padding: '1.1rem', marginTop: '1.6rem' }}>
        <span className="eyebrow">Your progress data</span>
        <p className="small muted" style={{ margin: '.4rem 0 .9rem' }}>
          Stored locally in this browser. Export it before clearing site data or switching device.
        </p>
        <div className="row gap-2 wrap">
          <button className="btn btn-sm" onClick={exportData}>Export as JSON</button>
          {!confirm ? (
            <button className="btn btn-sm" onClick={() => setConfirm(true)}>Reset all progress</button>
          ) : (
            <>
              <button className="btn btn-sm" style={{ borderColor: 'var(--fault)', color: 'var(--fault)' }}
                onClick={() => { apply(resetAll()); setConfirm(false) }}>
                Yes, erase everything
              </button>
              <button className="btn btn-sm btn-ghost" onClick={() => setConfirm(false)}>Cancel</button>
            </>
          )}
        </div>
      </section>
    </div>
  )
}
