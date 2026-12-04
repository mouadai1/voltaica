import type { WrittenLesson } from './index'

export const em01: WrittenLesson = {
  id: 'em-01',
  story: 'There is a force in nature that ignores a charge at rest and seizes it the moment it moves \u2014 always sideways, never along its path. It cannot speed a particle up or slow it down; it can only bend it. Out of that strange rule come every motor, every loudspeaker and the aurora.',
  sections: [
    {
      stage: 'history',
      title: 'From lodestone to the Lorentz force',
      blocks: [
        { kind: 'prose', text: `Magnetism was known long before electricity was understood: lodestone attracting iron, and by the eleventh century in China and the twelfth in Europe, the magnetised needle that points north. In 1600 William Gilbert's *De Magnete* reported years of experiments and concluded that the Earth itself is a great magnet.

For two centuries magnetism and electricity were thought unrelated. Then in 1820 Hans Christian Ørsted saw a compass needle swing when a current flowed in a nearby wire ([[org-06|the coil]]). Within months, Jean-Baptiste Biot and Félix Savart measured how the field of a wire falls with distance, and André-Marie Ampère showed that two current-carrying wires exert forces on each other. Faraday made a wire rotate continuously around a magnet in 1821 \u2014 the first electric motor.

The force on an individual moving charge came later, once there were charged particles to think about. Oliver Heaviside derived its correct form in 1889, and Hendrik Lorentz in 1895 combined it with the electric force into the single law that bears his name. In 1879 Edwin Hall, a graduate student, had already shown that a magnetic field pushes the charge carriers in a conductor sideways, producing a measurable voltage across it \u2014 the Hall effect, now inside billions of sensors.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why a second kind of field',
      blocks: [
        { kind: 'prose', text: `The electric field explains forces on charges whether they move or not. But currents push on currents, magnets push on wires, and a coil carrying current behaves exactly like a bar magnet. None of this is explained by electrostatics: two neutral wires carrying current have no net charge, yet they attract or repel.

The magnetic field $\\vec{B}$ is the quantity that describes this. It is produced by moving charges (currents) and acts only on moving charges. It is what makes electricity do mechanical work: every motor, actuator, relay, loudspeaker and generator works by the force of a magnetic field on currents, or by the voltage induced when conductors move through a field ([[em-04|Faraday's law]]).

It also guides charged particles: in particle accelerators, mass spectrometers, the old cathode-ray tubes and the Earth's magnetosphere, which steers the solar wind towards the poles and produces auroras.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Measuring the field by its force',
      blocks: [
        { kind: 'prose', text: `Defining $\\vec{B}$ follows the same logic as defining $\\vec{E}$ in [[phys-05|the electric field]]: measure the force on a test object and divide out the properties of the object.

Fire a charge $q$ through a region at various velocities. Experiment shows:

- At rest, no magnetic force.
- Moving, a force proportional to $q$ and to its speed.
- The force is always **perpendicular to the velocity**.
- There is one direction of motion that produces no force at all; that direction is the field's line.
- The force is greatest when the charge moves perpendicular to that line, and is proportional to $\\sin\\theta$ in between.

All of this is captured by a cross product: $\\vec{F} = q\\vec{v} \\times \\vec{B}$. The field's magnitude is defined by the force on a charge moving perpendicular to it: $B = F/(qv)$, in teslas (newton-seconds per coulomb-metre).

For a straight wire carrying current $I$ along a length $L$, the moving charges in it feel this force and transfer it to the wire: $\\vec{F} = I\\vec{L} \\times \\vec{B}$. That is the motor force.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Sideways, always sideways',
      blocks: [
        { kind: 'prose', text: `Point the fingers of your right hand along the velocity of a positive charge, curl them towards the field, and your thumb gives the direction of the force (for a negative charge, the opposite). The force is perpendicular to both.

Because it is always perpendicular to the motion, the magnetic force **does no work**. It changes the direction of a charged particle but never its speed or kinetic energy. A charge moving across a uniform field therefore goes round in a circle at constant speed; one with some velocity along the field spirals around the field lines like a bead on a corkscrew.

Scale check. The Earth's field is about 50 µT. A fridge magnet, around 5\u201310 mT at its surface. The air gap of an electric motor, 0.5\u20131 T. A neodymium magnet's surface, up to about 1.4 T. An MRI scanner, 1.5\u20133 T or more. Laboratory superconducting magnets reach tens of teslas.` },
        { kind: 'figure', figure: 'homopolar-motor', caption: 'The Lorentz force made visible: radial current in a disc crossing an axial magnetic field produces a tangential force, and the disc turns. Barlow\u2019s wheel of 1822, and the homopolar motor, work exactly this way.' },
      ],
    },
    {
      stage: 'physics',
      title: 'Where the magnetic field comes from, and what it is',
      blocks: [
        { kind: 'prose', text: `Every magnetic field is produced by moving charge: currents in wires, or the intrinsic magnetic moments of electrons (their spin), which in iron and other ferromagnets line up in domains to produce strong permanent fields. There are no magnetic "charges": field lines never start or end, they form closed loops. A bar magnet's field lines continue through the magnet from south to north.

**Electric and magnetic are two faces of one field.** A charge at rest produces only an electric field. Move past it, and you observe a current \u2014 and a magnetic field. Which part of the force is "electric" and which "magnetic" depends on the observer's motion. Einstein's 1905 paper on special relativity begins precisely with this observation, about a magnet and a conductor in relative motion. The complete, observer-independent statement is the Lorentz force law together with [[em-07|Maxwell's equations]].

**Why the force is so large in practice.** Magnetic forces between currents arise from a tiny relativistic imbalance in the electric forces of enormous numbers of charges. But because a conductor contains so many moving electrons, the result is very large: two busbars carrying fault current can bend steel supports.

**The Hall effect.** In a conductor carrying current across a magnetic field, the carriers are pushed to one side, building up charge until the resulting transverse electric field balances the magnetic force. The transverse voltage is inversely proportional to the carrier density, so it is tiny in metals and large in lightly doped semiconductors. Its sign reveals the sign of the carriers.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The force laws',
      blocks: [
        { kind: 'equation',
          tex: '\\vec{F} = q\\left(\\vec{E} + \\vec{v}\\times\\vec{B}\\right)',
          name: 'The Lorentz force',
          meaning: `The complete electromagnetic force on a point charge. The electric part acts whether or not the charge moves; the magnetic part acts only on motion and is perpendicular to it. Together with Maxwell\u2019s equations, it is the whole of classical electromagnetism.`,
          symbols: [
            { sym: '\\vec{B}', desc: 'magnetic flux density', unit: 'T' },
            { sym: '\\vec{v}', desc: 'velocity of the charge', unit: 'm/s' },
          ] },
        { kind: 'equation',
          tex: '\\vec{F} = I\\,\\vec{L}\\times\\vec{B}, \\qquad |F| = BIL\\sin\\theta',
          name: 'Force on a current-carrying conductor',
          meaning: `The sum of the forces on all the moving charges in a straight conductor of length $L$. Maximum when the wire is perpendicular to the field. This is the force that turns every motor.`,
          symbols: [
            { sym: 'I', desc: 'current', unit: 'A' },
            { sym: '\\vec{L}', desc: 'conductor length, in the direction of the current', unit: 'm' },
          ] },
        { kind: 'derivation',
          title: 'Circular motion in a uniform field',
          steps: [
            { tex: 'qvB = \\frac{mv^2}{r}', why: 'For motion perpendicular to the field, the magnetic force is constant in size and always perpendicular to the velocity: exactly the centripetal force for uniform circular motion.' },
            { tex: 'r = \\frac{mv}{qB}', why: 'Solve for the radius. Faster or heavier particles curve less; stronger fields curve them more.' },
            { tex: '\\omega_c = \\frac{v}{r} = \\frac{qB}{m}', why: 'The angular frequency of the orbit \u2014 the cyclotron frequency \u2014 does not depend on the speed.' },
          ],
          result: `The radius gives momentum per charge, which is how mass spectrometers separate isotopes and how particle detectors measure momentum. The speed-independent cyclotron frequency made Lawrence\u2019s cyclotron (1932) possible: particles spiral outward but stay in step with a fixed-frequency accelerating voltage.` },
        { kind: 'equation',
          tex: 'V_H = \\frac{IB}{n\\,e\\,t}',
          name: 'Hall voltage',
          meaning: `The transverse voltage across a conducting strip of thickness $t$ (along the field) carrying current $I$ in a field $B$, with carrier density $n$. Proportional to the field, so a Hall element is a magnetic-field sensor; inversely proportional to $n$, so semiconductors are used.`,
          symbols: [
            { sym: 'n', desc: 'carrier density', unit: 'm\u207b\u00b3' },
            { sym: 't', desc: 'strip thickness', unit: 'm' },
          ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Forces of everyday size',
      blocks: [
        { kind: 'example',
          title: 'A conductor in a motor\u2019s air gap',
          given: `A rotor conductor 0.20 m long carries 10 A at right angles to an air-gap field of 0.80 T. The rotor radius is 0.05 m.`,
          find: `The force on the conductor and the torque it contributes.`,
          steps: [
            { text: `**Force:**`, tex: 'F = BIL = 0.80\\times10\\times0.20 = 1.6\\ \\mathrm{N}' },
            { text: `**Torque about the shaft:**`, tex: '\\tau = Fr = 1.6\\times0.05 = 0.08\\ \\mathrm{N\\,m}' },
          ],
          answer: `1.6 N per conductor, 0.08 N\u00b7m of torque. A machine with a hundred such conductors under the poles at any instant gives about 8 N\u00b7m.`,
          check: `The force does not depend on the conductor\u2019s material or cross-section, only on the current and the field. That is why motor design focuses on two things: the field in the air gap (limited by iron saturation, around 1 T) and the current loading of the rotor surface (limited by heat). Torque scales with both, and with rotor volume.` },
      ],
    },
    {
      stage: 'applications',
      title: 'The Lorentz force at work',
      blocks: [
        { kind: 'prose', text: `**Motors and actuators.** DC, induction, synchronous and brushless motors; linear motors in maglev trains and machine tools; voice-coil actuators in hard drives and loudspeakers.

**Current sensing.** Hall-effect sensors measure the field around a conductor to measure its current without contact \u2014 in nearly every inverter, battery management system and electric vehicle. Closed-loop Hall sensors null the field with a compensating winding for high accuracy.

**Position and speed sensing.** Hall switches detect rotor position in brushless motors, wheel speed in cars, and the lid of your laptop.

**Particle beams.** Electron microscopes, mass spectrometers, cyclotrons and medical proton therapy use magnetic fields to steer and focus.

**Electromagnetic braking and launching.** Eddy-current brakes on trains and roller coasters; electromagnetic aircraft launch systems on modern carriers.

**Magnetohydrodynamics.** Electromagnetic pumps move liquid metals in foundries and fast-reactor cooling circuits by the Lorentz force on current through the fluid.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Forces you must design for',
      blocks: [
        { kind: 'prose', text: `**Short-circuit forces.** Forces between conductors scale with the product of their currents. Under a fault, currents can be twenty times normal and the forces four hundred times larger; busbar supports, transformer windings and cable cleats are designed to survive the peak fault current, not the rated one. ([[em-02|Ampère's law]] gives the numbers.)

**Winding forces.** In transformers, the leakage field pushes windings apart radially and axially; poorly braced windings deform during faults, which SFRA testing can detect.

**Hall sensor errors.** Offset drift with temperature, sensitivity to external fields from nearby conductors, and hysteresis in flux-concentrating cores. Differential sensors and shielding reduce them.

**Stray fields.** Large currents produce fields that affect nearby instruments, monitors and medical equipment. Keeping go and return conductors close cancels most of the field at a distance.

**Magnetic forces on people and tools.** Strong permanent magnets and MRI fields pull ferromagnetic objects with great force; MRI rooms have strict exclusion procedures.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where the simple laws stop',
      blocks: [
        { kind: 'prose', text: `**Relativistic speeds.** The force law holds exactly, but momentum must be the relativistic momentum; cyclotron frequency then falls as particles speed up, which is why synchrotrons replaced cyclotrons for high energies.

**Fields inside materials.** In iron, the relevant field and its relation to current depend on magnetisation, saturation and hysteresis ([[em-09|magnetic materials]]). The simple $B$ in free space is a starting point.

**Not the whole story of torque.** In real machines much of the torque acts on the iron teeth rather than the conductors, because the field is concentrated in the iron. Energy methods \u2014 torque as the rate of change of stored magnetic energy with angle \u2014 give the correct total.

**Quantum magnetism.** Ferromagnetism, the Hall effect in two-dimensional systems at low temperature (the quantum Hall effect, now used to define resistance standards), and electron spin are quantum phenomena that the classical force law does not explain.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'e1q1', type: 'numeric',
      prompt: `A 0.50 m wire carrying 20 A lies perpendicular to a 0.30 T field. What force acts on it?`,
      answer: 3.0, unit: 'N', tolerance: 0.01,
      solution: `$F = BIL = 0.30 \\times 20 \\times 0.50 = 3.0$ N, perpendicular to both the wire and the field.`,
      hint: `$F = BIL$ when perpendicular.`,
    },
    {
      id: 'e1q2', type: 'mcq',
      prompt: `How much work does a static magnetic field do on a moving charged particle?`,
      choices: [
        { text: `$qvBd$, where $d$ is the distance travelled`, why: 'The force is perpendicular to the motion, so it does no work.' },
        { text: `None: the force is always perpendicular to the velocity`, correct: true, why: 'Correct.' },
        { text: `It depends on the angle between $\\vec{v}$ and $\\vec{B}$`, why: 'At any angle, the force is perpendicular to $\\vec{v}$.' },
        { text: `It doubles the kinetic energy every revolution`, why: 'Kinetic energy is constant.' },
      ],
      solution: `$\\vec{F} = q\\vec{v}\\times\\vec{B}$ is always perpendicular to $\\vec{v}$, so $\\vec{F}\\cdot\\vec{v} = 0$: no power is delivered, and the speed is constant. A magnetic field can bend a path but cannot speed a particle up. Accelerators use electric fields to add energy and magnetic fields to steer.`,
    },
    {
      id: 'e1q3', type: 'mcq',
      prompt: `An electron and a proton enter the same uniform magnetic field with the same speed, perpendicular to it. Which statement is true?`,
      choices: [
        { text: `They curve in the same direction with the same radius`, why: 'Opposite charges curve opposite ways; their masses differ greatly.' },
        { text: `They curve in opposite directions; the proton\u2019s radius is about 1836 times larger`, correct: true, why: 'Correct. $r = mv/qB$, same $|q|$ and $v$.' },
        { text: `The electron is not deflected`, why: 'Any moving charge is deflected.' },
        { text: `They curve oppositely with equal radii`, why: 'Radius depends on mass.' },
      ],
      solution: `$r = mv/(|q|B)$: with equal speed and charge magnitude, radius is proportional to mass, so the proton's orbit is 1836 times larger. Opposite charges experience opposite forces, so they curve in opposite directions. This is the principle of the mass spectrometer.`,
    },
    {
      id: 'e1q4', type: 'mcq',
      prompt: `Why are Hall sensors made from semiconductors rather than copper?`,
      choices: [
        { text: `Copper is not affected by magnetic fields`, why: 'Copper shows the Hall effect, just weakly.' },
        { text: `The Hall voltage is inversely proportional to carrier density, which is millions of times lower in a semiconductor`, correct: true, why: 'Correct.' },
        { text: `Semiconductors are cheaper`, why: 'Cost is not the reason.' },
        { text: `Copper oxidises`, why: 'Not the reason.' },
      ],
      solution: `$V_H = IB/(net)$. Copper has about $8.5\\times10^{28}$ carriers per cubic metre; a doped semiconductor might have $10^{21}$\u2013$10^{22}$. The Hall voltage is correspondingly larger by a factor of $10^6$ or more, giving millivolts instead of nanovolts.`,
    },
    {
      id: 'e1q5', type: 'mcq',
      prompt: `Two neutral wires carrying currents in the same direction attract each other. What produces this force?`,
      choices: [
        { text: `Electrostatic attraction between their net charges`, why: 'The wires are neutral.' },
        { text: `The magnetic field of each current acting on the moving charges in the other`, correct: true, why: 'Correct.' },
        { text: `Gravity`, why: 'Far too weak.' },
        { text: `Induced EMF`, why: 'Steady currents induce nothing; the force is present with DC.' },
      ],
      solution: `Each current produces a magnetic field around it; the other wire's moving charges feel $q\\vec{v}\\times\\vec{B}$, transmitted to the wire. Parallel currents attract, antiparallel currents repel. Until 2019, this force defined the ampere. [[em-02|The next lesson]] computes it.`,
    },
  ],

  problems: [
    {
      id: 'e1p1', level: 1,
      statement: `An electron with kinetic energy 100 eV moves perpendicular to the Earth\u2019s field of 50 \u00b5T. Find its speed, the radius of its orbit and its cyclotron frequency.`,
      solution: `**Speed:** $v = \\sqrt{2eV/m_e} = \\sqrt{2 \\times 1.602\\times10^{-17}/9.109\\times10^{-31}} = 5.93\\times10^{6}$ m/s.

**Radius:** $r = m_ev/(eB) = 9.109\\times10^{-31} \\times 5.93\\times10^{6}/(1.602\\times10^{-19} \\times 5\\times10^{-5}) = 0.674$ m.

**Cyclotron frequency:** $f_c = eB/(2\\pi m_e) = 1.602\\times10^{-19} \\times 5\\times10^{-5}/(2\\pi \\times 9.109\\times10^{-31}) = 1.40$ MHz.

A 67 cm radius from the Earth's weak field. Old cathode-ray tube displays had to be adjusted (degaussed and oriented) because the Earth's field visibly bent the beam over its path of tens of centimetres.`,
      answer: `$v = 5.9\\times10^6$ m/s, $r \\approx 0.67$ m, $f_c \\approx 1.4$ MHz.`,
    },
    {
      id: 'e1p2', level: 2,
      statement: `A Hall element of doped semiconductor has carrier density $1.0\\times10^{21}\\ \\text{m}^{-3}$ and thickness 10 \u00b5m, with a bias current of 1.0 mA. Find the Hall voltage in a 0.10 T field. Compare with a copper strip 0.1 mm thick carrying 1 A in the same field. How would you use the element to measure a 500 A busbar current?`,
      solution: `**Semiconductor:**

$$V_H = \\frac{IB}{net} = \\frac{10^{-3} \\times 0.10}{10^{21} \\times 1.602\\times10^{-19} \\times 10^{-5}} = \\frac{10^{-4}}{1.602\\times10^{-3}} = 62\\ \\text{mV}$$

**Copper:**

$$V_H = \\frac{1 \\times 0.10}{8.49\\times10^{28} \\times 1.602\\times10^{-19} \\times 10^{-4}} = \\frac{0.1}{1.36\\times10^{6}} = 74\\ \\text{nV}$$

A thousand times more bias current, yet a million times less signal.

**Measuring 500 A.** The field of a straight conductor at a few centimetres is only milliteslas (next lesson: at 2 cm, about 5 mT for 500 A). Practical sensors:

1. Wrap a slotted ferrite or laminated **core** around the busbar to concentrate the flux, with the Hall element in a narrow gap. The gap field is then roughly $\\mu_0 I/g$: for $g = 2$ mm, $B \\approx 0.31$ T at 500 A. ([[em-03|Magnetic circuits]] explain why.)
2. **Open loop**: amplify and scale the Hall voltage. Simple, but offset drift, core hysteresis and saturation limit accuracy to around 1\u20132 %.
3. **Closed loop**: add a secondary winding driven to null the core flux; the secondary current is then the primary current divided by the turns ratio, and the Hall element only detects the error. Accuracy better than 0.5 %, wide bandwidth, at higher cost and power.

These are the sensors in almost every inverter and battery system, and their errors propagate directly into any diagnosis built on the measured currents.`,
      answer: `About 62 mV from the semiconductor element versus 74 nV from copper. For 500 A, use a flux-concentrating core with the element in a small gap (open-loop) or with a compensating winding (closed-loop) for accuracy.`,
    },
    {
      id: 'e1p3', level: 3,
      statement: `A small DC motor has 200 active rotor conductors of length 0.10 m at radius 0.05 m, of which 70 % lie under the poles at any time in a 0.70 T field. Each carries 5.0 A.

Estimate the torque. The magnetic force on a moving charge does no work, yet the motor delivers mechanical power. Resolve the paradox, and show that the electrical power absorbed equals the mechanical power when the rotor turns at 1500 rpm.`,
      solution: `**Torque.** Conductors under the poles: $0.7 \\times 200 = 140$.

Force per conductor: $BIL = 0.70 \\times 5.0 \\times 0.10 = 0.35$ N. Total tangential force $140 \\times 0.35 = 49$ N; torque $49 \\times 0.05 = 2.45$ N\u00b7m.

**The paradox.** The Lorentz force $q\\vec{v}\\times\\vec{B}$ is perpendicular to each charge's total velocity, so it does no work on the charges. Yet the rotor turns and delivers work.

**Resolution.** Each electron's velocity has two components: its drift along the conductor (the current) and the conductor's motion as the rotor turns. The magnetic force has two corresponding components:

1. From the drift velocity: a force *across* the conductor, in the direction of rotation. Transferred to the conductor's lattice, it pushes the rotor round \u2014 this is the force we computed. It does positive work on the rotor.
2. From the conductor's motion: a force *along* the conductor, opposing the current. This is the motional EMF \u2014 the **back-EMF**. To keep the current flowing, the external supply must push the charges against it, doing work.

The magnetic force does no net work: component 1 does positive mechanical work on the rotor, component 2 does exactly equal negative work on the current. Energy flows from the supply, through the electric field driving the current against the back-EMF, into mechanical work. The magnetic field acts as the intermediary, not the source.

**Numbers at 1500 rpm.** $\\omega = 157.1$ rad/s; conductor speed $v = \\omega r = 7.85$ m/s.

Back-EMF per conductor: $BLv = 0.70 \\times 0.10 \\times 7.85 = 0.550$ V. Electrical power absorbed against back-EMF by the 140 active conductors: $140 \\times 0.550 \\times 5.0 = 385$ W.

Mechanical power: $\\tau\\omega = 2.45 \\times 157.1 = 385$ W. \u2713

They are equal, as they must be. This exact balance \u2014 $EI = \\tau\\omega$ \u2014 is the energy-conversion equation of every electrical machine, and the reason a motor draws more current when loaded: more torque needs more current, and the supply delivers more power against the back-EMF. It is [[em-05|Lenz's law]] seen from the motor's side.`,
      answer: `Torque \u2248 2.45 N\u00b7m. The magnetic force does no net work: its drift-velocity component pushes the rotor (positive work), while its rotation component creates a back-EMF opposing the current (equal negative work). At 1500 rpm: back-EMF power $140 \\times 0.55 \\times 5 = 385$ W equals $\\tau\\omega = 385$ W.`,
    },
  ],
}
