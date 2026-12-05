import { Link } from 'react-router-dom'
import { SCHOOL_BY_ID } from '../curriculum'
import { TRIALS } from '../trials'
import { TrialFrame } from '../components/trials/TrialFrame'
import { useProgress } from '../engine/store'
import { trialState } from '../engine/progress'

export function Trials() {
  const { store } = useProgress()
  return (
    <div style={{ maxWidth: 920 }}>
      <header style={{ marginBottom: '1.4rem' }}>
        <span className="eyebrow">Applied challenge</span>
        <h1>Trials</h1>
        <p className="muted" style={{ maxWidth: '68ch' }}>
          A trial is not a quiz. There is no multiple choice and nothing to recognise: you are given a
          situation and you have to act in it, using what the lessons taught. They are gated on mastery
          because without the material you would simply be guessing, and guessing teaches nothing.
        </p>
      </header>

      <div className="trial-index">
        {TRIALS.map(t => {
          const sc = SCHOOL_BY_ID[t.school]
          const st = trialState(store, t.id)
          return (
            <a key={t.id} href={`#/trials#${t.id}`} className="trial-card" style={{ ['--sc' as string]: sc.colour }}
              onClick={e => { e.preventDefault(); document.getElementById(t.id)?.scrollIntoView({ behavior: 'smooth' }) }}>
              <span className="mono tiny" style={{ color: sc.colour }}>School {sc.numeral}</span>
              <strong>{t.title}</strong>
              <span className="small muted">{t.tagline}</span>
              <span className="bar" style={{ marginTop: '.5rem' }}>
                <i style={{ width: `${(Math.min(st.stage, t.stages) / t.stages) * 100}%`, background: sc.colour }} />
              </span>
              <span className="tiny dim">{Math.min(st.stage, t.stages)} of {t.stages} stages</span>
            </a>
          )
        })}
      </div>

      <div className="stack gap-5" style={{ marginTop: '2rem' }}>
        {TRIALS.map(t => (
          <div key={t.id} id={t.id} style={{ scrollMarginTop: 'calc(var(--topbar) + 20px)' }}>
            <TrialFrame id={t.id} />
          </div>
        ))}
      </div>

      <p className="small muted" style={{ marginTop: '2rem', maxWidth: '68ch' }}>
        Trials cover the first schools, where acting on a bench teaches most. For every school, the{' '}
        <Link to="/arena">wardens of the Arena</Link> test the whole school at once, and{' '}
        <Link to="/missions">the engineering missions</Link> hold the longer-form work.
      </p>
    </div>
  )
}
