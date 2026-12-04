import type { WrittenLesson } from './index'

export const em02: WrittenLesson = {
  id: 'em-02',
  story: 'In the autumn of 1820 a news report reached Paris that a current could turn a compass needle. Within a week, Ampère had begun the experiments that would show currents attracting and repelling each other, and within six years he had written the laws that let you calculate the field of any arrangement of wires.',
  sections: [
    {
      stage: 'history',
      title: 'Ampère\u2019s six years',
      blocks: [
        { kind: 'prose', text: `Ørsted's discovery was announced in July 1820 and demonstrated to the French Academy in September. André-Marie Ampère, a mathematician, reported new results to the Academy one week later: two parallel wires attract when their currents flow the same way and repel when opposite. Over the following weeks he showed that a coil of wire behaves like a magnet, and proposed that all magnetism arises from electric currents \u2014 in permanent magnets, from tiny currents circulating inside the material. That was a startling idea a century before anyone knew about electron spin, and essentially right.

Jean-Baptiste Biot and Félix Savart, measuring the oscillation of a magnetised needle near a long wire in October 1820, found that the field falls inversely with distance; the general law for the contribution of a short element of current carries their names. Ampère's *Mémoire* of 1826 summarised the mathematical theory of forces between currents.

The law now called **Ampère's circuital law** \u2014 that the circulation of the magnetic field around any closed path equals the current threading it \u2014 was put into its modern form by Maxwell, who in 1861\u201365 added the "displacement current" term without which it fails for changing fields. The force between parallel wires defined the ampere itself from 1948 until 2019.` },
      ],
    },
    {
      stage: 'need',
      title: 'Computing the field of real conductors',
      blocks: [
        { kind: 'prose', text: `To design a motor, a transformer, an inductor or a busbar system, you need the magnetic field that the currents produce: how strong, where, and in which direction. The Biot\u2013Savart law can compute it for any shape by summing contributions from every element of current, but the integrals are hard.

Ampère's law plays the role for magnetism that [[phys-06|Gauss's law]] plays for electrostatics: when the arrangement is symmetrical \u2014 a long straight wire, a coaxial cable, a long solenoid, a toroid \u2014 it gives the field in one line. And the shapes it handles are exactly the shapes engineers build: conductors, cables, coils and cores.

It also gives the forces between conductors, which decide how strongly busbars, windings and cable runs must be braced against short-circuit currents.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Circulation equals enclosed current',
      blocks: [
        { kind: 'figure', figure: 'oersted-needle', caption: 'The field lines of a straight current are circles around it. A compass needle aligns with them \u2014 which is why Ørsted\u2019s needle swung across the wire rather than towards it.' },
        { kind: 'prose', text: `Around a long straight wire, the field lines are circles. Walk once around a circle of radius $r$, adding up the component of $\\vec{B}$ along your path: the field is constant in size and always along the path, so the total is $B \\times 2\\pi r$. Biot and Savart's measurement says $B$ falls as $1/r$, so this product is the same for every circle: it depends only on the current. With SI units, it is $\\mu_0 I$.

Ampère's law generalises this: for **any** closed path, the line integral of $\\vec{B}$ around it \u2014 the **circulation** \u2014 equals $\\mu_0$ times the net current passing through any surface bounded by the path. The path's shape does not matter, nor does the position of the current inside it. Currents outside the path contribute nothing net: their field adds on one side and subtracts on the other.

As with Gauss's law, the rule is always true but useful for calculation only when symmetry lets you choose a path on which the field is constant and parallel (or perpendicular) to the path.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Whirlpools around currents',
      blocks: [
        { kind: 'prose', text: `Think of current as a vertical jet through a pool, setting the water swirling around it. The swirl is strongest close in and weaker further out, but the total "swirl around a loop" is the same however big the loop, as long as it encloses the jet. That is circulation.

**The right-hand rule.** Grip the wire with your right thumb along the current; your fingers curl in the direction of the field.

**Solenoids.** Wind wire into a long helix. Inside, the fields of all the turns add up along the axis; outside, they nearly cancel. The interior field is uniform and depends only on the number of turns per metre and the current, not on the solenoid's diameter. It looks exactly like the field of a bar magnet, which is Ampère's point: magnets are solenoids made of atomic currents.

**Toroids.** Bend the solenoid round into a ring and the field is confined entirely inside the ring \u2014 no field outside at all. Toroidal cores make inductors and current transformers with almost no stray field.` },
        { kind: 'callout', tone: 'intuition', title: 'Parallel currents attract', text: `It is the opposite of electrostatics, where like charges repel. Two parallel currents in the same direction attract; opposite currents repel. That is why the go and return conductors of a circuit push apart under a fault, and why the turns of a coil are squeezed together.` },
      ],
    },
    {
      stage: 'physics',
      title: 'H, B and the vacuum permeability',
      blocks: [
        { kind: 'prose', text: `Two magnetic quantities appear in engineering. The **magnetic field strength** $\\vec{H}$, in amperes per metre, is set directly by the currents: Ampère's law in the form $\\oint \\vec{H}\\cdot\\dd\\vec{l} = I_{\\text{enc}}$ holds whatever material is present. The **magnetic flux density** $\\vec{B}$, in teslas, is what exerts force and induces voltage. In vacuum (and, to within a part in a million, in air and copper) $\\vec{B} = \\mu_0\\vec{H}$.

In magnetic materials, $\\vec{B} = \\mu\\vec{H} = \\mu_r\\mu_0\\vec{H}$, where the relative permeability $\\mu_r$ can be thousands for iron \u2014 the material multiplies the flux produced by a given current. That is the subject of [[em-03|magnetic circuits]] and [[em-09|magnetic materials]].

The constant $\\mu_0$ was defined as exactly $4\\pi\\times10^{-7}$ H/m until 2019, when the redefinition of the SI fixed the elementary charge instead. It is now a measured quantity, equal to the old value within a few parts in $10^{10}$. Together with $\\varepsilon_0$, it fixes the speed of light: $c = 1/\\sqrt{\\mu_0\\varepsilon_0}$ ([[em-08|electromagnetic waves]]).` },
      ],
    },
    {
      stage: 'principles',
      title: 'Ampère\u2019s law and its results',
      blocks: [
        { kind: 'equation',
          tex: '\\oint_C \\vec{B}\\cdot\\dd\\vec{l} = \\mu_0 I_{\\text{enc}}',
          name: 'Ampère\u2019s circuital law (steady currents)',
          meaning: `The circulation of $\\vec{B}$ around any closed path equals $\\mu_0$ times the current threading it. With changing electric fields a further term \u2014 Maxwell\u2019s displacement current \u2014 must be added; see [[em-07|Maxwell\u2019s equations]].`,
          symbols: [
            { sym: '\\mu_0', desc: 'permeability of free space, \u2248 4\u03c0\u00d710\u207b\u2077', unit: 'H/m' },
            { sym: 'I_{\\text{enc}}', desc: 'net current through the path', unit: 'A' },
          ] },
        { kind: 'derivation',
          title: 'Three standard fields',
          steps: [
            { tex: 'B\\cdot 2\\pi r = \\mu_0 I \;\\Rightarrow\; B = \\frac{\\mu_0 I}{2\\pi r}', why: 'Long straight wire: a circular path of radius $r$, field constant and tangential.' },
            { tex: 'BL = \\mu_0 NI \;\\Rightarrow\; B = \\mu_0 nI', why: 'Long solenoid: a rectangular path with one side of length $L$ inside (field axial and uniform), the opposite side outside (field negligible), and the ends perpendicular to the field. It encloses $N$ turns, $n = N/L$ per metre.' },
            { tex: 'B\\cdot 2\\pi r = \\mu_0 NI \;\\Rightarrow\; B = \\frac{\\mu_0 NI}{2\\pi r}', why: 'Toroid: a circular path inside the ring, threaded $N$ times by the winding. Outside, a path encloses equal currents in both directions and the field is zero.' },
          ],
          result: `The field of a wire falls as $1/r$; inside a long solenoid it is uniform; inside a toroid it is confined and varies slightly with radius. These three cases, and the coaxial cable (field between the conductors only), cover most first estimates in practice.` },
        { kind: 'equation',
          tex: '\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}',
          name: 'Force between parallel conductors',
          meaning: `Each conductor sits in the other\u2019s field $\\mu_0 I/(2\\pi d)$ and feels $BIL$. Attractive for currents in the same direction. From 1948 to 2019, the ampere was defined so that two infinite wires 1 m apart carrying 1 A experience exactly $2\\times10^{-7}$ N per metre.`,
          symbols: [{ sym: 'd', desc: 'centre-to-centre spacing', unit: 'm' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Fields of ordinary currents',
      blocks: [
        { kind: 'example',
          title: 'A wire, a coil and two busbars',
          given: `(a) 100 A in a long wire, at 5 cm. (b) A 0.5 m solenoid of 1000 turns carrying 2 A. (c) Two parallel busbars 0.2 m apart carrying 50 kA each in opposite directions (peak fault current).`,
          find: `The field in (a) and (b), and the force per metre in (c).`,
          steps: [
            { text: `**(a)**`, tex: 'B = \\frac{2\\times10^{-7}\\times100}{0.05} = 400\\ \\mu\\mathrm{T}' },
            { text: `**(b)**`, tex: 'B = 4\\pi\\times10^{-7}\\times\\frac{1000}{0.5}\\times2 = 5.03\\ \\mathrm{mT}' },
            { text: `**(c)**`, tex: '\\frac{F}{L} = \\frac{2\\times10^{-7}\\times(5\\times10^{4})^2}{0.2} = 2500\\ \\mathrm{N/m}' },
          ],
          answer: `400 \u00b5T at 5 cm from 100 A \u2014 eight times the Earth\u2019s field; 5 mT inside the solenoid; and a repulsive force of 2.5 kN per metre between the busbars \u2014 a quarter of a tonne-force on every metre.`,
          check: `Useful constant: $\\mu_0/2\\pi = 2\\times10^{-7}$ T\u00b7m/A, so the field of a wire in microtesla is $0.2 I/r$ with $I$ in amperes and $r$ in metres. Note how the busbar force scales: twice the current, four times the force. Short-circuit forces dominate the mechanical design of switchgear.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Using the field of currents',
      blocks: [
        { kind: 'prose', text: `**Electromagnets and solenoid actuators.** Relays, contactors, door locks, valve actuators, lifting magnets and the field windings of machines.

**Inductors and transformers.** Coils on cores, designed from Ampère's law and [[em-03|magnetic circuits]].

**Current measurement.** Current transformers and Rogowski coils measure the circulation of the field around a conductor \u2014 a direct physical application of Ampère's law, which makes them insensitive to where the conductor sits inside the coil and immune to currents outside it.

**MRI and particle physics.** Large superconducting solenoids produce uniform fields of several teslas.

**EMF exposure assessment.** The magnetic field near cables, busbars and transformers is calculated from the currents and checked against limits such as the ICNIRP 2010 public reference level of 200 \u00b5T at 50 Hz.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing for magnetic fields and forces',
      blocks: [
        { kind: 'prose', text: `**Short-circuit forces.** Switchgear and busbar systems are verified for their peak withstand current (IEC 61439, with forces calculated by methods such as IEC 60865). The first peak of a fault current, including its DC offset, can be about 2.5 times the RMS symmetrical fault current, and forces scale with its square.

**Keep go and return together.** The field of a pair of conductors carrying equal and opposite currents falls as $1/r^2$ rather than $1/r$, because the two fields cancel at a distance. Twisting, bundling and laying three-phase cables in trefoil minimise stray fields and induced voltages in nearby circuits.

**Field near large currents.** Measurement equipment, control cables and computer monitors near busbars and furnaces can be disturbed by fields of tens to hundreds of microtesla. Distance, conductor arrangement and (at low frequency) high-permeability shielding are the remedies ([[phys-06|shielding]]).

**Inductors without cores.** Air-cored reactors in substations produce large stray fields; nearby steel structures heat from induced eddy currents and must be kept at a distance or made non-magnetic.

**Rogowski coils** need no iron, do not saturate and are flexible, making them ideal for large and distorted currents; their output is proportional to $\\dd i/\\dd t$ and needs an integrator.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where Ampère\u2019s law needs help',
      blocks: [
        { kind: 'prose', text: `**Steady currents only, as written.** For time-varying fields, Maxwell's displacement current $\\mu_0\\varepsilon_0\\,\\dd\\Phi_E/\\dd t$ must be added, or the law contradicts conservation of charge (think of the gap of a charging capacitor).

**Symmetry is required for calculation.** Short coils, finite wires and irregular windings need the Biot\u2013Savart law or numerical field solvers.

**Infinite lengths are idealisations.** The solenoid formula ignores end effects, which are significant unless the coil is several times longer than its diameter.

**Materials.** In iron, $\\mu_r$ depends on the field, saturates and shows hysteresis; Ampère's law in terms of $H$ still holds, but $B$ must come from the material's curve.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'e2q1', type: 'numeric',
      prompt: `What is the magnetic flux density 0.10 m from a long straight conductor carrying 500 A, in microtesla?`,
      answer: 1000, unit: '\u00b5T', tolerance: 0.01,
      solution: `$B = \\mu_0 I/(2\\pi r) = 2\\times10^{-7} \\times 500/0.10 = 1.0\\times10^{-3}$ T $= 1000\\ \\mu$T. Five times the ICNIRP public reference level at 50 Hz \u2014 which is why public access is kept well away from large single conductors, and why go and return conductors are run together.`,
      hint: `$B = 2\\times10^{-7}\\,I/r$.`,
    },
    {
      id: 'e2q2', type: 'mcq',
      prompt: `What does the field inside a long solenoid depend on?`,
      choices: [
        { text: `Its diameter and current`, why: 'For a long solenoid, diameter does not matter.' },
        { text: `The number of turns per metre and the current`, correct: true, why: 'Correct. $B = \\mu_0 nI$.' },
        { text: `Its total length only`, why: 'Turns per metre and current matter.' },
        { text: `The distance from the axis`, why: 'Inside a long solenoid the field is uniform.' },
      ],
      solution: `Ampère's law with a rectangular path gives $B = \\mu_0 nI$: uniform across the interior and independent of the diameter, as long as the solenoid is long compared with its diameter.`,
    },
    {
      id: 'e2q3', type: 'mcq',
      prompt: `Two parallel conductors carry currents in opposite directions. What is the force between them?`,
      choices: [
        { text: `Attractive`, why: 'Parallel currents in the same direction attract.' },
        { text: `Repulsive`, correct: true, why: 'Correct. Opposite currents repel.' },
        { text: `Zero, because the fields cancel`, why: 'Each conductor feels the other\u2019s field; the force is real.' },
        { text: `It alternates at twice the frequency`, why: 'For AC the force pulsates but, with opposite currents, is always repulsive.' },
      ],
      solution: `Opposite currents repel. A go and return pair under a fault is pushed apart \u2014 cables jump in their trays, and busbars bow outward. With AC, the force pulsates at twice the line frequency but keeps its direction, since both currents reverse together.`,
    },
    {
      id: 'e2q4', type: 'mcq',
      prompt: `A Rogowski coil is wrapped round a conductor carrying 1 kA, with a second conductor carrying 2 kA running just outside the coil. What does the coil respond to?`,
      choices: [
        { text: `Both currents, weighted by distance`, why: 'Ampère\u2019s law says external currents contribute zero circulation.' },
        { text: `Only the 1 kA conductor passing through it`, correct: true, why: 'Correct. The circulation counts only enclosed current.' },
        { text: `Only the larger current`, why: 'Size does not matter; enclosure does.' },
        { text: `Neither, because it has no iron core`, why: 'Rogowski coils work without cores.' },
      ],
      solution: `A Rogowski coil measures the circulation of the field around its closed path. Ampère's law says that equals the enclosed current only; external currents add to the field on one side and subtract on the other, contributing nothing net. A well-made coil therefore rejects nearby conductors and is insensitive to the position of the enclosed one. Imperfections (non-uniform winding, a gap at the closure) limit this rejection in practice.`,
    },
    {
      id: 'e2q5', type: 'mcq',
      prompt: `Why does the field of a twisted pair of conductors carrying equal and opposite currents fall off much faster with distance than that of a single conductor?`,
      choices: [
        { text: `Because twisted conductors carry less current`, why: 'The current is the same.' },
        { text: `Because at a distance the two opposite fields nearly cancel, leaving a dipole-like field falling as $1/r^2$, and twisting cancels even that over each twist`, correct: true, why: 'Correct.' },
        { text: `Because insulation absorbs the field`, why: 'Insulation does not affect static or low-frequency magnetic fields.' },
        { text: `It does not`, why: 'It does, dramatically.' },
      ],
      solution: `Each conductor's field is $\\mu_0 I/(2\\pi r)$, but at a distance the two are almost equal and opposite. The residual falls as $1/r^2$, like a dipole. Twisting reverses the dipole every half-twist, so its far field cancels further. This is why twisted pairs and closely spaced go and return conductors produce little stray field and pick up little interference.`,
    },
  ],

  problems: [
    {
      id: 'e2p1', level: 1,
      statement: `A relay coil is a solenoid 40 mm long with 2000 turns. What current gives 50 mT in its core region, ignoring the iron? Comment on what the iron core changes.`,
      solution: `$n = 2000/0.04 = 50\\,000$ turns/m. $I = B/(\\mu_0 n) = 0.05/(4\\pi\\times10^{-7} \\times 50\\,000) = 0.80$ A.

With an iron core, the same current produces far more flux \u2014 by up to the relative permeability, though the air gap at the armature dominates the magnetic circuit ([[em-03|the next lesson]]). Relays use iron so that milliamperes rather than amperes are enough, and so that the force on the armature, which depends on the flux in the gap, is large.

(A 40 mm coil is not very "long" compared with typical diameters, so the formula is approximate.)`,
      answer: `About 0.80 A without iron; an iron core greatly reduces the current needed, limited by the air gap.`,
    },
    {
      id: 'e2p2', level: 2,
      statement: `A single-core LV cable carrying 1000 A rms (50 Hz) runs along a wall. A nearby office desk is 0.5 m away. Find the field at the desk. Then the installer replaces the arrangement with go and return cables touching (centres 40 mm apart). Find the field at 0.5 m now, and compare both with the ICNIRP public reference level of 200 \u00b5T.`,
      solution: `**Single conductor:**

$$B = \\frac{2\\times10^{-7} \\times 1000}{0.5} = 400\\ \\mu\\text{T rms}$$

Twice the 200 \u00b5T reference level. (In practice a single-core cable has a return somewhere; if it is far away, this is the field.)

**Go and return pair, centres 40 mm apart.** At a distance $r \\gg d$, in the worst direction (in line with the pair):

$$B \\approx \\frac{\\mu_0 I d}{2\\pi r^2} = \\frac{2\\times10^{-7} \\times 1000 \\times 0.04}{0.25} = 32\\ \\mu\\text{T}$$

More precisely, at 0.5 m and 0.54 m from the two conductors: $400 - 370 = 30\\ \\mu$T. Either way, about **a thirteenth** of the single-conductor field, and well under the reference level.

**Lesson.** The field near a circuit depends far more on how go and return conductors are arranged than on the current alone. For three-phase, a tight trefoil achieves similar cancellation. Note also that exceeding a reference level triggers assessment against basic restrictions (induced internal fields); it is not by itself a demonstration of harm.`,
      answer: `400 \u00b5T from the single conductor (2\u00d7 the reference level); about 30\u201332 \u00b5T with go and return 40 mm apart \u2014 roughly a thirteenth.`,
    },
    {
      id: 'e2p3', level: 3,
      statement: `A three-phase busbar system has flat bars spaced 0.15 m between centres, supported every 1.0 m. The prospective symmetrical fault current is 31.5 kA rms, and the peak factor $\\kappa = 1.8$.

Estimate the peak current, the peak force per metre between two adjacent bars, and the force per support. Explain why the middle phase is the most stressed in a flat arrangement, and list what a full design check adds.`,
      solution: `**Peak current.** The first peak includes the DC offset:

$$i_p = \\kappa\\sqrt2\\,I_k'' = 1.8 \\times 1.414 \\times 31.5 = 80.2\\ \\text{kA}$$

**Force per metre between two adjacent bars** (simplified two-conductor estimate, both at peak):

$$\\frac{F}{L} = \\frac{2\\times10^{-7} \\times (80.2\\times10^{3})^2}{0.15} = \\frac{2\\times10^{-7} \\times 6.43\\times10^{9}}{0.15} = 8.6\\ \\text{kN/m}$$

**Per support** (1 m span, roughly the span's load shared between supports): about 8.6 kN \u2014 nearly a tonne-force \u2014 applied in milliseconds and oscillating at 50 and 100 Hz.

**Why the middle phase.** In a flat arrangement, the middle bar feels forces from both outer bars, in opposite directions; the outer bars each feel the middle one strongly and the far one weakly. For a three-phase fault, the maximum instantaneous force on the middle conductor works out to about $\\sqrt3/2 \\approx 0.87$ times the two-conductor value above, but its supports are loaded from both sides and its force reverses each half-cycle, making it the design case for supports and, through resonance, for the bars themselves.

**What a full check adds** (IEC 60865 method, or equivalent):
- the exact phase-angle combination that maximises force for each conductor;
- the dynamic response: bars and supports are spring\u2013mass systems with natural frequencies; if near 50 or 100 Hz, the response is amplified, so standard factors increase or decrease the static result;
- bending stress in the bars and the strength of the supports and their fixings;
- forces between sub-conductors of each phase, for bars made of several parallel laminations;
- thermal withstand for the fault duration (the [[phys-10|adiabatic]] $I^2t$ check);
- verification by short-circuit test for type-tested assemblies (IEC 61439).

The engineering core is the square law: the fault current's first peak, squared, decides the mechanical design of everything that carries it.`,
      answer: `$i_p \\approx 80$ kA; about 8.6 kN/m between adjacent bars (two-conductor estimate), so ~8.6 kN per 1 m-spaced support. The middle bar is loaded from both sides with reversing forces; a full IEC 60865 check adds phase-angle effects, dynamic (resonance) factors, bending stresses, sub-conductor forces and thermal withstand.`,
    },
  ],
}
