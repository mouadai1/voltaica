/* Every id that lesson content may reference, in one place.
   Lesson blocks are typed against these, so a lesson that names an
   instrument, figure or trial that does not exist fails typecheck. */

export const SIM_IDS = [
  'ohm-lab', 'rc-transient', 'induction-lab', 'coulomb-field', 'voltaic-pile',
  'capacitor-lab', 'drift-lab', 'rlc-lab', 'phasor-lab', 'torque-lab', 'diode-lab', 'converter-lab', 'swing-lab', 'pv-lab', 'control-lab', 'fault-lab', 'dip-lab',
] as const

export const FIGURE_IDS = [
  'torsion-balance', 'drift-velocity', 'faraday-ring', 'ohmic-vs-nonohmic',
  'oersted-needle', 'faraday-disc',
  'atom-shells', 'band-diagram', 'gauss-surfaces', 'thomson-tube', 'homopolar-motor',
] as const

export const TRIAL_IDS = ['workbench-1800', 'circuit-forge', 'fault-hunt', 'capacitor-bench', 'pf-contracts'] as const

export type SimId = typeof SIM_IDS[number]
export type FigureId = typeof FIGURE_IDS[number]
export type TrialId = typeof TRIAL_IDS[number]
