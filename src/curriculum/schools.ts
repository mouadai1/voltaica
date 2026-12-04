import type { School, SchoolId } from './types'

export const SCHOOLS: School[] = [
  {
    id: 'origins', numeral: '0', title: 'Origins and First Experiments',
    subtitle: 'How it all began',
    description:
      'Before any theory: why humanity wanted electricity at all, and how it was coaxed into existence one experiment at a time. Amber and lodestone, friction machines, the Leyden jar, Galvani\u2019s frog and Volta\u2019s pile, \u00d8rsted\u2019s deflected needle and the first electromagnet, Faraday\u2019s ring and disc \u2014 and the motor, which is the generator run backwards. Ends with the classic experiments rebuilt on a kitchen table.',
    colour: '#fbbf24', icon: 'spark', after: [],
  },
  {
    id: 'physics', numeral: 'I', title: 'Fundamental Physics',
    subtitle: 'Charge, field, potential',
    description:
      'Where electricity actually comes from. Matter and electrons, the nature of charge, the electric field as a physical object, potential and capacitance. Everything later in the curriculum is a consequence of this school.',
    colour: '#38bdf8', icon: 'atom', after: [],
  },
  {
    id: 'circuits', numeral: 'II', title: 'Circuit Theory',
    subtitle: 'The engineer’s algebra',
    description:
      'Field theory compressed into a usable language. Ohm and Kirchhoff, systematic nodal and mesh analysis, equivalent sources, transients in RC, RL and RLC networks, then the whole of AC analysis through phasors and three-phase power.',
    colour: '#22d3ee', icon: 'circuit', after: ['physics'],
  },
  {
    id: 'em', numeral: 'III', title: 'Electromagnetism',
    subtitle: 'Fields in motion',
    description:
      'The unification. Magnetic fields and flux, Ampère and Faraday, Lenz’s sign, magnetic materials and the magnetic circuit, and finally Maxwell’s four equations and the waves they predict.',
    colour: '#818cf8', icon: 'wave', after: ['physics', 'circuits'],
  },
  {
    id: 'machines', numeral: 'IV', title: 'Electrical Machines',
    subtitle: 'Energy conversion',
    description:
      'Turning electromagnetism into torque and torque into electricity. Transformers, DC machines, induction and synchronous machines, equivalent circuits, torque–speed behaviour, losses, efficiency and protection.',
    colour: '#f472b6', icon: 'rotor', after: ['em'],
  },
  {
    id: 'electronics', numeral: 'V', title: 'Electronics',
    subtitle: 'Controlling electrons',
    description:
      'Semiconductor physics through to working instruments. Junctions and diodes, BJTs, MOSFETs and IGBTs, operational amplifiers, analogue and digital building blocks, sensors and microcontrollers.',
    colour: '#34d399', icon: 'chip', after: ['circuits'],
  },
  {
    id: 'power-electronics', numeral: 'VI', title: 'Power Electronics',
    subtitle: 'Switching power',
    description:
      'Processing kilowatts with devices that are only ever fully on or fully off. Rectifiers, buck and boost converters, inverters, PWM and modulation, multilevel topologies, harmonics, switching losses, closed-loop and grid-connected control.',
    colour: '#fbbf24', icon: 'switch', after: ['electronics', 'circuits'],
  },
  {
    id: 'power-systems', numeral: 'VII', title: 'Electrical Power Systems',
    subtitle: 'The grid',
    description:
      'Generation to consumer. Per-unit modelling, transmission lines, substations and switchgear, load flow, short-circuit calculation, protection coordination, earthing, stability, power quality and grid integration.',
    colour: '#fb923c', icon: 'grid', after: ['machines', 'circuits'],
  },
  {
    id: 'renewables', numeral: 'VIII', title: 'Renewable Energy',
    subtitle: 'Generation without fuel',
    description:
      'PV cell physics, I–V and P–V characteristics and MPPT, wind conversion, batteries and storage, hydrogen, hybrid systems, microgrids and energy management.',
    colour: '#a3e635', icon: 'sun', after: ['power-electronics', 'power-systems'],
  },
  {
    id: 'advanced', numeral: 'IX', title: 'Advanced Engineering',
    subtitle: 'Modelling, control, intelligence',
    description:
      'Automatic control and state-space modelling, numerical methods and optimisation, simulation in MATLAB/Simulink and Python, fault detection and diagnosis, smart grids, predictive maintenance and digital twins.',
    colour: '#c084fc', icon: 'brain', after: ['renewables', 'power-systems'],
  },
  {
    id: 'power-quality', numeral: 'X', title: 'Power Quality and Diagnosis',
    subtitle: 'From observation to action',
    description:
      'The complete diagnostic chain for a converter-dominated grid, in six blocks: observe and estimate, detect, classify, locate, decide, act. Events and variations, the magnitude\u2013duration map, the measurement standards, and \u2014 the part that matters most \u2014 where the chain breaks at the interfaces between blocks.',
    colour: '#2dd4bf', icon: 'pulse', after: ['power-systems', 'advanced'],
  },
]

export const SCHOOL_BY_ID: Record<SchoolId, School> =
  Object.fromEntries(SCHOOLS.map(s => [s.id, s])) as Record<SchoolId, School>
