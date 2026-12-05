import { Inline } from '../../lib/Markup'
import { Suspense, lazy, useEffect } from 'react'
import type { SimId } from '../../curriculum/types'
import { useProgress } from '../../engine/store'
import { useSim } from '../../engine/progress'

const REGISTRY: Record<SimId, React.LazyExoticComponent<React.ComponentType>> = {
  'ohm-lab': lazy(() => import('./OhmLab').then(m => ({ default: m.OhmLab }))),
  'rc-transient': lazy(() => import('./RcTransient').then(m => ({ default: m.RcTransient }))),
  'induction-lab': lazy(() => import('./InductionLab').then(m => ({ default: m.InductionLab }))),
  'coulomb-field': lazy(() => import('./CoulombField').then(m => ({ default: m.CoulombField }))),
  'voltaic-pile': lazy(() => import('./VoltaicPile').then(m => ({ default: m.VoltaicPile }))),
  'capacitor-lab': lazy(() => import('./CapacitorLab').then(m => ({ default: m.CapacitorLab }))),
  'drift-lab': lazy(() => import('./DriftLab').then(m => ({ default: m.DriftLab }))),
  'rlc-lab': lazy(() => import('./RlcLab').then(m => ({ default: m.RlcLab }))),
  'torque-lab': lazy(() => import('./TorqueLab').then(m => ({ default: m.TorqueLab }))),
  'swing-lab': lazy(() => import('./SwingLab').then(m => ({ default: m.SwingLab }))),
  'pv-lab': lazy(() => import('./PvLab').then(m => ({ default: m.PvLab }))),
  'control-lab': lazy(() => import('./ControlLab').then(m => ({ default: m.ControlLab }))),
  'fault-lab': lazy(() => import('./FaultLab').then(m => ({ default: m.FaultLab }))),
  'dip-lab': lazy(() => import('./DipLab').then(m => ({ default: m.DipLab }))),
  'diode-lab': lazy(() => import('./DiodeLab').then(m => ({ default: m.DiodeLab }))),
  'converter-lab': lazy(() => import('./ConverterLab').then(m => ({ default: m.ConverterLab }))),
  'phasor-lab': lazy(() => import('./PhasorLab').then(m => ({ default: m.PhasorLab }))),
}

export function SimFrame({
  sim, title, caption, task,
}: { sim: SimId; title: string; caption?: string; task?: string }) {
  const { apply } = useProgress()
  const Sim = REGISTRY[sim]

  useEffect(() => { apply(useSim(sim)) }, [sim]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="simframe">
      <header className="simframe-head">
        <span className="eyebrow" style={{ color: 'var(--cyan)' }}>Instrument</span>
        <h4>{title}</h4>
        {caption && <p className="small muted"><Inline text={caption} /></p>}
      </header>
      <div className="simframe-body">
        <Suspense fallback={<div className="sim-loading muted small">loading instrument…</div>}>
          {Sim ? <Sim /> : <div className="muted small">Instrument “{sim}” is not registered.</div>}
        </Suspense>
      </div>
      {task && (
        <footer className="simframe-task">
          <span className="eyebrow" style={{ color: 'var(--ember)' }}>Try this</span>
          <p className="small"><Inline text={task} /></p>
        </footer>
      )}
    </section>
  )
}
