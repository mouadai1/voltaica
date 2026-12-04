import type { SchoolId } from './types'

/** Each school ends in an engineering mission: a deliverable that
 *  cannot be produced by reading, only by designing. */
export interface Project {
  id: string
  school: SchoolId
  title: string
  xp: number
  brief: string
  deliverables: string[]
  tools: string[]
  /** How the work is judged — stated up front, as in real review. */
  criteria: string[]
}

export const PROJECTS: Project[] = [
  { id: 'proj-i', school: 'physics', title: 'Characterise a capacitor from first principles', xp: 600,
    brief: 'Given a parallel-plate geometry and a dielectric, predict capacitance, stored energy and breakdown voltage, then show how each scales with geometry.',
    deliverables: ['Derivation of C from geometry', 'Energy and field-strength calculation', 'Breakdown margin and a safe working voltage'],
    tools: ['Hand analysis', 'Python or a spreadsheet'],
    criteria: ['Units correct throughout', 'Assumptions stated', 'Field strength compared against dielectric strength'] },

  { id: 'proj-ii', school: 'circuits', title: 'Design and analyse an RLC network', xp: 900,
    brief: 'Specify an RLC circuit to meet a given damping ratio and natural frequency, predict its step and frequency response, then verify against simulation.',
    deliverables: ['Component values with derivation', 'Analytical step response', 'Bode plot', 'Simulation agreement within a stated tolerance'],
    tools: ['Hand analysis', 'LTspice or Python'],
    criteria: ['Damping regime justified', 'Analytical and simulated results reconciled', 'Component tolerance effects discussed'] },

  { id: 'proj-iii', school: 'em', title: 'Design a magnetic circuit', xp: 1000,
    brief: 'Size a core and winding to produce a specified flux density without saturating, accounting for the air gap and leakage.',
    deliverables: ['Reluctance model', 'Turns and current calculation', 'Saturation margin', 'Estimated core and copper loss'],
    tools: ['Hand analysis', 'Manufacturer B–H data'],
    criteria: ['Air gap handled correctly', 'Real material data used', 'Loss estimate separated into hysteresis and eddy components'] },

  { id: 'proj-iv', school: 'machines', title: 'Model an induction motor from nameplate data', xp: 1200,
    brief: 'Derive the per-phase equivalent circuit of a real motor from its nameplate and test data, then predict its torque–speed curve and starting current.',
    deliverables: ['Parameter extraction from OC and SC tests', 'Torque–slip curve', 'Starting current and starter selection', 'Efficiency at rated load'],
    tools: ['Hand analysis', 'MATLAB or Python'],
    criteria: ['Parameters physically plausible', 'Breakdown torque located correctly', 'Starting method justified against the supply'] },

  { id: 'proj-v', school: 'electronics', title: 'Build a regulated DC power supply', xp: 1100,
    brief: 'Design a supply from mains input to regulated output: rectification, filtering, regulation, protection and thermal design.',
    deliverables: ['Full schematic', 'Ripple and regulation calculations', 'Thermal calculation for the pass device', 'Protection scheme'],
    tools: ['LTspice', 'Datasheets'],
    criteria: ['Ripple meets specification under worst-case load', 'Junction temperature within limits', 'Fault conditions considered'] },

  { id: 'proj-vi', school: 'power-electronics', title: 'Design a closed-loop buck converter', xp: 1400,
    brief: 'Specify, design and compensate a buck converter to a given ripple and transient specification, with a measured stability margin.',
    deliverables: ['Inductor and capacitor sizing with derivation', 'Loss budget and efficiency estimate', 'Small-signal model', 'Compensator design with phase margin', 'Simulated load-step response'],
    tools: ['MATLAB/Simulink or Python', 'LTspice'],
    criteria: ['Operation in CCM verified across the load range', 'Phase margin above 45°', 'Predicted and simulated efficiency within 3 %'] },

  { id: 'proj-vii', school: 'power-systems', title: 'Protection scheme for a distribution feeder', xp: 1500,
    brief: 'Model a feeder, run load flow and fault calculations, then grade a selective overcurrent and earth-fault protection scheme.',
    deliverables: ['Single-line diagram', 'Per-unit model', 'Load flow results', 'Fault levels at each bus', 'Relay settings with a grading diagram'],
    tools: ['Python/pandapower or MATLAB'],
    criteria: ['Selectivity demonstrated for every fault location', 'Equipment ratings exceed calculated fault levels', 'Earthing system stated and consistent'] },

  { id: 'proj-viii', school: 'renewables', title: 'Design a PV plant with storage', xp: 1600,
    brief: 'Size a grid-connected PV installation with battery storage for a given load profile and site, including MPPT, protection and yield.',
    deliverables: ['Irradiance and yield assessment', 'String and inverter sizing', 'Battery sizing against the load profile', 'MPPT strategy', 'Protection and earthing', 'Energy and economic summary'],
    tools: ['PVsyst or Python', 'MATLAB/Simulink'],
    criteria: ['String voltages inside the inverter window at temperature extremes', 'Storage sized from an explicit criterion', 'Losses itemised rather than lumped'] },

  { id: 'proj-ix', school: 'advanced', title: 'Fault diagnosis in a hybrid microgrid', xp: 2000,
    brief: 'Build a simulated hybrid microgrid, inject a catalogue of faults, and develop a diagnostic scheme that detects, isolates and identifies each one.',
    deliverables: ['Validated microgrid model', 'Fault catalogue with signatures', 'Feature extraction and a detection method', 'Confusion matrix on unseen cases', 'Honest discussion of false alarms and missed detections'],
    tools: ['MATLAB/Simulink', 'Python'],
    criteria: ['Test data genuinely held out', 'Detection latency reported', 'Performance compared against a model-based baseline'] },
]
