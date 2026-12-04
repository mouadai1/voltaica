import { Suspense, lazy } from 'react'
import { Link } from 'react-router-dom'
import type { TrialId } from '../../registry'
import { LESSON_BY_ID } from '../../curriculum'
import { TRIAL_BY_ID } from '../../trials'
import { useProgress } from '../../engine/store'
import { clearTrialStage, isMastered, trialState } from '../../engine/progress'
import { Markup } from '../../lib/Markup'
import { Glyph } from '../ui/Glyph'

interface Props { stage: number; onResult: (cleared: boolean, stage: number) => void }

const REGISTRY: Record<TrialId, React.LazyExoticComponent<React.ComponentType<Props>>> = {
  'workbench-1800': lazy(() => import('./Workbench1800').then(m => ({ default: m.Workbench1800 }))),
  'circuit-forge': lazy(() => import('./CircuitForge').then(m => ({ default: m.CircuitForge }))),
  'fault-hunt': lazy(() => import('./FaultHunt').then(m => ({ default: m.FaultHunt }))),
  'capacitor-bench': lazy(() => import('./CapacitorBench').then(m => ({ default: m.CapacitorBench }))),
  'pf-contracts': lazy(() => import('./PfContracts').then(m => ({ default: m.PfContracts }))),
}

export function TrialFrame({ id, note, compact }: { id: TrialId; note?: string; compact?: boolean }) {
  const def = TRIAL_BY_ID[id]
  const { store, apply } = useProgress()
  const st = trialState(store, id)
  const locked = def.requires.filter(r => !isMastered(store, r))
  const Comp = REGISTRY[id]
  const done = st.stage >= def.stages

  const onResult = (cleared: boolean, stage: number) => {
    if (cleared) apply(clearTrialStage(id, def.title, stage, def.stages, def.xpPerStage))
  }

  return (
    <section className={`trialframe ${done ? 'trialframe-done' : ''}`}>
      <header className="trialframe-head">
        <div className="row gap-2 wrap">
          <span className="eyebrow" style={{ color: 'var(--ember)' }}>Trial</span>
          <span className="grow" />
          <span className="chip mono">{def.xpPerStage} XP per stage</span>
          {done && <span className="chip" style={{ color: 'var(--flux)', borderColor: '#1d4d41' }}>
            <Glyph name="check" size={12} /> complete
          </span>}
        </div>
        <h3>{def.title}</h3>
        <p className="small muted">{def.tagline}</p>
        {!compact && <Markup text={def.brief} className="small muted" />}
        {note && <p className="small" style={{ color: 'var(--ember)' }}>{note}</p>}
        <div className="row gap-2 wrap" style={{ marginTop: '.5rem' }}>
          {def.skills.map(s => <span key={s} className="chip tiny">{s}</span>)}
        </div>
      </header>

      <div className="trialframe-body">
        {locked.length ? (
          <div className="notice notice-lock" style={{ margin: 0 }}>
            <Glyph name="lock" />
            <div className="grow small">
              <strong>Locked.</strong> This trial expects you to have mastered{' '}
              {locked.map((l, i) => (
                <span key={l}>
                  {i > 0 && (i === locked.length - 1 ? ' and ' : ', ')}
                  <Link to={`/lesson/${l}`}>{LESSON_BY_ID[l]?.title ?? l}</Link>
                </span>
              ))}. It is not a quiz — without that material you would be guessing.
            </div>
          </div>
        ) : (
          <Suspense fallback={<div className="sim-loading muted small">preparing the bench…</div>}>
            <Comp stage={Math.min(st.stage, def.stages - 1)} onResult={onResult} />
          </Suspense>
        )}
      </div>

      {!locked.length && (
        <footer className="trialframe-foot tiny dim">
          Progress: stage {Math.min(st.stage, def.stages)} of {def.stages}
          {st.attempts > 0 && ` · ${st.attempts} attempt${st.attempts > 1 ? 's' : ''}`}
        </footer>
      )}
    </section>
  )
}
