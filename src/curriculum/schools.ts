import type { School, SchoolId } from './types'

export const SCHOOLS: School[] = [
  {
    id: 'origins', numeral: '0', title: 'Origins and First Experiments',
    subtitle: 'How it all began',
    description:
      'Before any theory: why humanity wanted electricity at all, and how it was coaxed into existence one experiment at a time. Amber and lodestone, friction machines, the Leyden jar, Galvani\u2019s frog and Volta\u2019s pile, \u00d8rsted\u2019s deflected needle and the first electromagnet, Faraday\u2019s ring and disc \u2014 and the motor, which is the generator run backwards. Ends with the classic experiments rebuilt on a kitchen table.',
    colour: '#fbbf24', icon: 'spark', after: [],
    prologue:
      'You begin with nothing. No instrument reads what you are looking for, no word exists for it, and the only evidence is that a rubbed stone picks up a feather. Everything that follows — every machine, every grid, every converter — is downstream of people who kept going anyway.',
    charge: 'Explain where electricity came from, and reproduce the experiments that found it.',
  },
  {
    id: 'physics', numeral: 'I', title: 'Fundamental Physics',
    subtitle: 'Charge, field, potential',
    description:
      'Where electricity actually comes from. Matter and electrons, the nature of charge, the electric field as a physical object, potential and capacitance. Everything later in the curriculum is a consequence of this school.',
    colour: '#38bdf8', icon: 'atom', after: [],
    prologue:
      'The phenomenon has a name now, and a source that runs continuously. What it does not have is a mechanism. This chapter opens the material and asks what is actually moving.',
    charge: 'Say what charge, field and potential physically are, and calculate with them.',
  },
  {
    id: 'circuits', numeral: 'II', title: 'Circuit Theory',
    subtitle: 'The engineer’s algebra',
    description:
      'Field theory compressed into a usable language. Ohm and Kirchhoff, systematic nodal and mesh analysis, equivalent sources, transients in RC, RL and RLC networks, then the whole of AC analysis through phasors and three-phase power.',
    colour: '#22d3ee', icon: 'circuit', after: ['physics'],
    prologue:
      'Field theory is correct and unusable for design. This chapter compresses it into an algebra you can hold in your head — and then shows you exactly what the compression threw away.',
    charge: 'Analyse any linear network, in steady state, in transient, and in AC.',
  },
  {
    id: 'em', numeral: 'III', title: 'Electromagnetism',
    subtitle: 'Fields in motion',
    description:
      'The unification. Magnetic fields and flux, Ampère and Faraday, Lenz’s sign, magnetic materials and the magnetic circuit, and finally Maxwell’s four equations and the waves they predict.',
    colour: '#818cf8', icon: 'wave', after: ['physics', 'circuits'],
    prologue:
      'Two phenomena studied separately for two hundred years turn out to be one thing seen from two angles. The unification is the most consequential result in the subject, and it ends with a prediction nobody asked for: light.',
    charge: 'Work with fields in motion, and read Maxwell\'s equations one term at a time.',
  },
  {
    id: 'machines', numeral: 'IV', title: 'Electrical Machines',
    subtitle: 'Energy conversion',
    description:
      'Turning electromagnetism into torque and torque into electricity. Transformers, DC machines, induction and synchronous machines, equivalent circuits, torque–speed behaviour, losses, efficiency and protection.',
    colour: '#f472b6', icon: 'rotor', after: ['em'],
    prologue:
      'Now the subject stops being about knowledge and starts being about torque. Everything in this chapter converts energy between the electrical and mechanical worlds, and every one of them is Faraday\'s law with iron around it.',
    charge: 'Model transformers and machines, and predict what they do under load.',
  },
  {
    id: 'electronics', numeral: 'V', title: 'Electronics',
    subtitle: 'Controlling electrons',
    description:
      'Semiconductor physics through to working instruments. Junctions and diodes, BJTs, MOSFETs and IGBTs, operational amplifiers, analogue and digital building blocks, sensors and microcontrollers.',
    colour: '#34d399', icon: 'chip', after: ['circuits'],
    prologue:
      'A new class of material arrives — neither conductor nor insulator, and controllable. The consequence is that electricity can now compute, and can switch itself.',
    charge: 'Design with junctions, transistors and amplifiers, and know their limits.',
  },
  {
    id: 'power-electronics', numeral: 'VI', title: 'Power Electronics',
    subtitle: 'Switching power',
    description:
      'Processing kilowatts with devices that are only ever fully on or fully off. Rectifiers, buck and boost converters, inverters, PWM and modulation, multilevel topologies, harmonics, switching losses, closed-loop and grid-connected control.',
    colour: '#fbbf24', icon: 'switch', after: ['electronics', 'circuits'],
    prologue:
      'A switch that is only ever fully on or fully off wastes almost nothing. That single observation lets a thumbnail-sized device control a locomotive. The price is a waveform full of harmonics and a thermal problem that never goes away.',
    charge: 'Design and control converters, with a defensible loss and thermal budget.',
  },
  {
    id: 'power-systems', numeral: 'VII', title: 'Electrical Power Systems',
    subtitle: 'The grid',
    description:
      'Generation to consumer. Per-unit modelling, transmission lines, substations and switchgear, load flow, short-circuit calculation, protection coordination, earthing, stability, power quality and grid integration.',
    colour: '#fb923c', icon: 'grid', after: ['machines', 'circuits'],
    prologue:
      'Scale changes the questions. A fault that is an inconvenience on a bench is a regional blackout here, and the margin between the two is a protection setting someone chose. This chapter is about systems that must not fail.',
    charge: 'Model, study and protect a network — load flow, fault levels, coordination.',
  },
  {
    id: 'renewables', numeral: 'VIII', title: 'Renewable Energy',
    subtitle: 'Generation without fuel',
    description:
      'PV cell physics, I–V and P–V characteristics and MPPT, wind conversion, batteries and storage, hydrogen, hybrid systems, microgrids and energy management.',
    colour: '#a3e635', icon: 'sun', after: ['power-electronics', 'power-systems'],
    prologue:
      'The energy source stops being a controllable fuel and becomes weather. Everything built on the assumption of dispatchable generation has to be reconsidered, and that reconsideration is the current engineering agenda.',
    charge: 'Size and control generation that you do not command.',
  },
  {
    id: 'advanced', numeral: 'IX', title: 'Advanced Engineering',
    subtitle: 'Modelling, control, intelligence',
    description:
      'Automatic control and state-space modelling, numerical methods and optimisation, simulation in MATLAB/Simulink and Python, fault detection and diagnosis, smart grids, predictive maintenance and digital twins.',
    colour: '#c084fc', icon: 'brain', after: ['renewables', 'power-systems'],
    prologue:
      'Models, control, and inference. From here on the work is not deriving equations but deciding which model to trust, how much, and what to do when the measurement and the model disagree.',
    charge: 'Model, simulate, control and diagnose complete energy systems.',
  },
  {
    id: 'power-quality', numeral: 'X', title: 'Power Quality and Diagnosis',
    subtitle: 'From observation to action',
    description:
      'The complete diagnostic chain for a converter-dominated grid, in six blocks: observe and estimate, detect, classify, locate, decide, act. Events and variations, the magnitude\u2013duration map, the measurement standards, and \u2014 the part that matters most \u2014 where the chain breaks at the interfaces between blocks.',
    colour: '#2dd4bf', icon: 'pulse', after: ['power-systems', 'advanced'],
    prologue:
      'The final chapter is a chain: observe, detect, classify, locate, decide, act. Each link has a mature literature. The system fails at the joints between them, and that is where the work now is.',
    charge: 'Run a diagnostic chain end to end, and say honestly where it breaks.',
  },
]

export const SCHOOL_BY_ID: Record<SchoolId, School> =
  Object.fromEntries(SCHOOLS.map(s => [s.id, s])) as Record<SchoolId, School>
