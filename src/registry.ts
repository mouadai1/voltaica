/* Every id that lesson content may reference, in one place.
   Lesson blocks are typed against these, so a lesson that names an
   instrument, figure or trial that does not exist fails typecheck. */

export const SIM_IDS = [
  'ohm-lab', 'rc-transient', 'induction-lab', 'coulomb-field', 'voltaic-pile',
] as const

export const FIGURE_IDS = [
  'torsion-balance', 'drift-velocity', 'faraday-ring', 'ohmic-vs-nonohmic',
  'oersted-needle', 'faraday-disc',
] as const

export const TRIAL_IDS = ['workbench-1800', 'circuit-forge', 'fault-hunt'] as const

export type SimId = typeof SIM_IDS[number]
export type FigureId = typeof FIGURE_IDS[number]
export type TrialId = typeof TRIAL_IDS[number]
