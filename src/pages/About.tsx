import { useState } from 'react'
import { LESSONS, SCHOOLS, TOTAL_XP, WRITTEN_COUNT } from '../curriculum'
import { useProgress } from '../engine/store'
import { EMPTY, resetAll } from '../engine/progress'

const JOURNEY_KEY = 'voltaica.journey.v1'

export function About() {
  const { store, apply } = useProgress()
  const [confirm, setConfirm] = useState(false)

  const [msg, setMsg] = useState('')
  const exportData = () => {
    let journey: unknown = null
    try { journey = JSON.parse(localStorage.getItem(JOURNEY_KEY) ?? 'null') } catch { /* */ }
    const blob = new Blob([JSON.stringify({ voltaica: 1, progress: store, journey }, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `voltaica-progress-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const importData = async (f: File | undefined) => {
    if (!f) return
    try {
      const j = JSON.parse(await f.text())
      const progress = j?.voltaica ? j.progress : j      // older exports were the progress object alone
      if (!progress || progress.version !== 1 || typeof progress.xp !== 'number') throw new Error('not a Voltaica progress file')
      apply(() => ({ ...EMPTY, ...progress }))
      if (j?.journey) localStorage.setItem(JOURNEY_KEY, JSON.stringify(j.journey))
      setMsg(`Imported: ${progress.xp.toLocaleString()} XP${j?.journey ? ' and your Journey saves' : ''}. Reloading…`)
      setTimeout(() => location.reload(), 900)
    } catch (e) {
      setMsg(`Could not import that file: ${e instanceof Error ? e.message : e}`)
    }
  }

  return (
    <div style={{ maxWidth: 760 }}>
      <header style={{ marginBottom: '1.4rem' }}>
        <span className="eyebrow">About</span>
        <h1>How this platform works</h1>
      </header>

      <section className="prose">
        <p>
          Voltaica is a single-page application with no backend of its own. The curriculum is data; the
          lessons are typed content files; your progress lives in your browser&rsquo;s local
          storage on this device only. Nothing is uploaded anywhere — the only exception is a question you choose to send to the Instructor with your own API key, which goes straight to Anthropic.
        </p>
        <h3>The rules the progression follows</h3>
        <ul className="mk-list">
          <li>XP comes from demonstrated work — passed checks, solved problems, completed missions. Reading earns 15 % of a lesson&rsquo;s value, once, and only after every stage has been opened.</li>
          <li>A lesson is mastered when all ten pedagogy stages present in it have been read <em>and</em> its check is passed at 80 % or better.</li>
          <li>A lesson unlocks when every one of its prerequisites is mastered. Locked lessons stay readable, because hiding the map is not the same as teaching the material.</li>
          <li>Weaknesses are only reported when they have been demonstrated. The dashboard will not guess at what you do not know.</li>
          <li>Trials are gated on mastery of the lessons they test, and pay XP per stage cleared. A wrong attempt costs nothing but is explained rather than simply marked wrong.</li>
          <li>The Daily Spark pays once a day and brings back the questions you missed until you answer them. The wardens of the Arena fight with a school’s own questions and wake when half the school is mastered.</li>
          <li>Ask the Instructor (the <kbd>?</kbd> button, or the <kbd>/</kbd> key) searches the Codex offline. With your own Anthropic API key, saved only in this browser, it answers in words and cites the lessons it used.</li>
        </ul>
        <h3>Scale</h3>
        <ul className="mk-list">
          <li>{LESSONS.length} lessons mapped across {SCHOOLS.length} schools, with full prerequisite relationships</li>
          <li>{WRITTEN_COUNT} written in depth, each following all ten teaching stages</li>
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
          Stored locally in this browser: lessons, XP, achievements and your Journey saves. Export it before clearing site data, and import it on another device to carry on there.
        </p>
        <div className="row gap-2 wrap">
          <button className="btn btn-sm" onClick={exportData}>Export as JSON</button>
          <label className="btn btn-sm" style={{ cursor: 'pointer' }}>
            Import a file
            <input type="file" accept="application/json,.json" hidden onChange={e => void importData(e.target.files?.[0])} />
          </label>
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
        {msg && <p className="small" style={{ marginTop: '.7rem' }}>{msg}</p>}
      </section>
    </div>
  )
}
