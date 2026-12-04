import type { SchoolId } from '../curriculum/types'
import type { TrialId } from '../registry'

/** A trial is a playable challenge that can only be passed by applying
 *  what the lessons taught. It is gated on mastery, pays XP per stage,
 *  and reports honestly when a design merely looks right. */
export interface TrialDef {
  id: TrialId
  title: string
  tagline: string
  school: SchoolId
  /** Lessons that must be mastered first. */
  requires: string[]
  stages: number
  xpPerStage: number
  brief: string
  skills: string[]
}

export const TRIALS: TrialDef[] = [
  {
    id: 'workbench-1800',
    title: 'The Workbench of 1800',
    tagline: 'Reconstruct the experiments that found electricity',
    school: 'origins',
    requires: ['org-05'],
    stages: 6,
    xpPerStage: 60,
    brief:
      'You have the apparatus available to a natural philosopher around 1800, and a sequence of objectives in the order history actually met them. Choose the instruments that achieve each one. Wrong combinations are not simply marked wrong — they are explained, usually with the name of someone who tried exactly that.',
    skills: ['historical reasoning', 'apparatus', 'what each instrument can and cannot do'],
  },
  {
    id: 'capacitor-bench',
    title: 'The Capacitor Bench',
    tagline: 'Specify a capacitor from the dielectric up',
    school: 'physics',
    requires: ['phys-08'],
    stages: 3,
    xpPerStage: 100,
    brief:
      'Three contracts written the way real ones are: a value, a working voltage, a safety factor on the dielectric field, and a size limit. You choose the material, the layer thickness and the area. The model knows what datasheets bury in a footnote — that some ceramics lose most of their capacitance at their rated voltage.',
    skills: ['capacitance', 'dielectric strength', 'energy density', 'DC-bias derating'],
  },
  {
    id: 'circuit-forge',
    title: 'The Circuit Forge',
    tagline: 'Design to a specification, not to an answer',
    school: 'circuits',
    requires: ['circ-01'],
    stages: 4,
    xpPerStage: 110,
    brief:
      'Four contracts, each a specification rather than a question. Choose real components from an E12 inventory and meet the target — within tolerance, within the power rating of every part, and across the supply range you are given. A design that hits the number and cooks a resistor does not pass.',
    skills: ['Ohm’s law', 'series and parallel', 'power rating', 'design margin'],
  },
  {
    id: 'pf-contracts',
    title: 'Power-Factor Contracts',
    tagline: 'Specify a capacitor bank that survives the real site',
    school: 'circuits',
    requires: ['circ-15'],
    stages: 3,
    xpPerStage: 120,
    brief:
      'Three sites, each with a day and a night load, a transformer, a short-circuit level and sometimes a hall full of drives. Choose the bank size, fixed or automatic switching, the step size and whether to detune. The tariff, the transformer and the harmonics all get a vote: a bank that hits the power factor and resonates at the 7th does not pass.',
    skills: ['Q = P(tanφ1 − tanφ2)', 'over-compensation', 'harmonic resonance', 'step sizing'],
  },
  {
    id: 'fault-hunt',
    title: 'Fault Hunt',
    tagline: 'Diagnose a feeder with a limited number of probes',
    school: 'power-systems',
    requires: ['circ-01', 'circ-03'],
    stages: 5,
    xpPerStage: 130,
    brief:
      'A radial feeder has developed a fault. You may take a limited number of measurements before committing to a diagnosis: what the fault is, and where. Every probe costs you, so the skill being tested is not measurement — it is choosing which measurement actually separates the hypotheses.',
    skills: ['network reasoning', 'fault signatures', 'measurement strategy', 'diagnosis'],
  },
]

export const TRIAL_BY_ID: Record<string, TrialDef> =
  Object.fromEntries(TRIALS.map(t => [t.id, t]))
