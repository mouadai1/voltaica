import type { WrittenLesson } from './index'

export const phys07: WrittenLesson = {
  id: 'phys-07',
  story: 'Every circuit diagram you will ever read is labelled in volts. Yet a volt is not a force, not a charge and not a current. It is a price: the energy each coulomb pays or earns in getting from one place to another. Once you see it that way, the electric field becomes a landscape you can read like a contour map.',
  sections: [
    {
      stage: 'history',
      title: 'From "tension" to potential',
      blocks: [
        { kind: 'prose', text: `Volta spoke of electrical *tension* — the "push" that his pile maintained between its terminals — and Cavendish of the "degree of electrification". Both sensed that there was a quantity, distinct from charge, that decides which way charge will flow. Nobody could define it.

The definition came from gravitation. In 1773 Lagrange showed that Newton's forces could all be obtained from a single function of position, and Laplace developed the idea. Poisson in 1812–13 carried it into electrostatics and wrote the equation relating that function to the density of charge. George Green, a self-taught Nottingham miller, published in 1828 an *Essay on the Application of Mathematical Analysis to the Theories of Electricity and Magnetism*, which gave the function the name it still bears: the **potential**. The essay was printed privately, sold perhaps fifty copies, and was rescued from obscurity by William Thomson in 1845. Thomson saw at once that Green's potential was the same thing as Volta's tension.

Ohm had already, in 1827, written his law in terms of an "electroscopic force" that played exactly this role. By the 1860s the quantity had a unit, named for Volta, and the volt joined the ohm and the ampere as the basis of electrical measurement.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why a single number beats a vector field',
      blocks: [
        { kind: 'prose', text: `The electric field is a vector at every point: three numbers, each changing from place to place. Potential is a single number at every point. And — this is the remarkable part — in electrostatics the single number contains everything the three do.

That simplification matters enormously:

- **Superposition is easier.** Potentials of several charges add as plain numbers, without directions.
- **Conductors become simple.** A conductor in equilibrium is at one potential throughout, so you can specify it by one number instead of a field over its whole surface.
- **Energy is immediate.** Moving a charge $q$ through a potential difference $V$ costs or yields energy $qV$, whatever path it takes.
- **Circuits become possible.** Kirchhoff's voltage law, nodal analysis, the whole of circuit theory rests on assigning a potential to every node.

Voltage is the language of electrical engineering because potential is the most compact true description of an electrostatic field.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Work that does not depend on the path',
      blocks: [
        { kind: 'prose', text: `Carry a small test charge from point A to point B in an electrostatic field, slowly, against the field's force. You do work. The decisive discovery, first proved for gravitation, is that **the work is the same whichever path you take.** Go straight, go round, take a detour through a distant region: the total is identical.

A field with that property is called **conservative**. Coulomb's field is conservative because it points radially from each charge and depends only on distance: any sideways motion costs nothing, and any radial motion costs the same whatever route it is part of.

Path independence means the work can be written as the difference of a function evaluated at the two ends. That function, per unit charge, is the potential $V$. Choose a reference point — infinity, or the earth — and call its potential zero; then every point in space has a definite potential, and the voltage between two points is simply the difference.

The corollary is just as important: **carry a charge round any closed loop and the net work is zero.** That is [[circ-02|Kirchhoff's voltage law]], in the static case.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Contours on a map',
      blocks: [
        { kind: 'prose', text: `Think of potential as height on a hillside, and a positive charge as a ball. The ball rolls downhill — from high potential to low — and the steeper the slope, the harder it is pushed. The electric field is the slope: it points straight downhill, and its strength is how steep the hill is.

Lines of equal potential are contour lines. Field lines cross them at right angles, just as the steepest path down a hill crosses the contours at right angles. Where contours bunch together, the field is strong. A conductor is a flat plateau: the same height everywhere on it, so no slope along it, so no field inside.

A negative charge is a ball that rolls *uphill* — towards higher potential. That is what electrons do in a wire: they drift from the negative terminal towards the positive one, opposite to the conventional current.` },
        { kind: 'sim', sim: 'coulomb-field', title: 'The potential landscape', caption: 'Switch to the potential view. Colour shows the potential; contours mark equipotentials. Hover anywhere to read the potential at that point.', task: 'Choose Potential and set +20 nC and \u221220 nC. Hover along the line midway between them: the potential is zero all the way along, even though the field there is not. Now move the cursor along a contour \u2014 the reading stays fixed \u2014 then across contours, where it changes fastest. Finally make both charges positive and find the point between them where the field is zero: the potential there is not zero. Field and potential are different things; the field is the slope of the potential, not its height.' },
      ],
    },
    {
      stage: 'physics',
      title: 'Field is the slope of potential',
      blocks: [
        { kind: 'prose', text: `Because the potential falls by $E\\,\\dd s$ for each step $\\dd s$ taken along the field, the field can be recovered from the potential: it is minus the rate of change of potential with position, in the direction in which that rate is greatest. In vector language, $\\vec{E} = -\\nabla V$.

This explains several things at once:

- **Units.** Field is measured in volts per metre — potential difference per distance.
- **Uniform fields.** Between parallel plates a distance $d$ apart at voltage $V$, the field is simply $V/d$. That is the most-used formula in insulation design.
- **Zero field does not mean zero potential**, and zero potential does not mean zero field. One is the slope; the other is the height.
- **Equipotential surfaces are perpendicular to the field**, everywhere.

**The electron-volt.** An electron moved through one volt gains $1.602\\times10^{-19}$ J of energy. That quantity, the electron-volt, is the natural unit of energy at atomic scale. Band gaps, ionisation energies and X-ray photon energies are all quoted in it.` },
        { kind: 'callout', tone: 'rigour', title: 'When voltage depends on the path', text: `Potential is defined only for conservative fields. When magnetic fields are changing, the electric field they induce is **not** conservative: the work round a closed loop equals minus the rate of change of magnetic flux through it ([[em-04|Faraday\u2019s law]]). Then "the voltage between two points" depends on the route your voltmeter leads take. This is not an abstraction. An oscilloscope probe with a long earth lead forms a loop, and fast-changing currents nearby induce a voltage in it that appears on screen as ringing that is not in the circuit. Short earth springs on probes exist for exactly this reason.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Potential, defined and calculated',
      blocks: [
        { kind: 'equation',
          tex: 'V_B - V_A = -\\int_A^B \\vec{E}\\cdot\\dd\\vec{s}, \\qquad \\vec{E} = -\\nabla V',
          name: 'Potential difference and field',
          meaning: `The potential difference is the work per unit charge done against the field in moving from A to B. Conversely, the field is the downhill slope of the potential. In electrostatics the integral is the same for every path.`,
          symbols: [
            { sym: 'V', desc: 'electric potential', unit: 'V = J/C' },
            { sym: '\\dd\\vec{s}', desc: 'step along the path', unit: 'm' },
          ] },
        { kind: 'equation',
          tex: 'V(r) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r}, \\qquad W = qV',
          name: 'Potential of a point charge, and energy',
          meaning: `The potential of a point charge falls as $1/r$, with zero at infinity. Potentials of several charges add as numbers. A charge $q$ moved through a potential difference $V$ gains or loses energy $qV$ \u2014 the definition of the volt as a joule per coulomb.`,
          symbols: [{ sym: 'W', desc: 'energy gained or work done', unit: 'J' }] },
        { kind: 'derivation',
          title: 'Voltage across a coaxial cable',
          steps: [
            { tex: 'E(r) = \\frac{\\lambda}{2\\pi\\varepsilon r}, \\quad a < r < b', why: 'From Gauss\u2019s law, as in [[phys-06|the previous lesson]], with the insulation\u2019s permittivity $\\varepsilon$.' },
            { tex: 'V = \\int_a^b E\\,\\dd r = \\frac{\\lambda}{2\\pi\\varepsilon}\\ln\\frac{b}{a}', why: 'Integrate the field from the inner conductor (radius $a$) to the outer (radius $b$).' },
            { tex: 'E_{\\max} = E(a) = \\frac{V}{a\\ln(b/a)}', why: 'Eliminate $\\lambda$: the peak stress, at the surface of the inner conductor, in terms of the applied voltage.' },
          ],
          result: `A cable's insulation is stressed most at the core, and the stress depends on the geometry through $a\\ln(b/a)$. For a fixed outer radius, that quantity is largest \u2014 and the peak stress smallest \u2014 when $b/a = e \\approx 2.718$. Problem 3 of this lesson works it through.` },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Energy in electron-volts',
      blocks: [
        { kind: 'example',
          title: 'An electron through a kilovolt',
          given: `An electron starts at rest at the cathode of an evacuated tube and is accelerated to an anode $1.00\\ \\text{kV}$ higher in potential.`,
          find: `Its kinetic energy and speed at the anode.`,
          steps: [
            { text: `**Energy gained** — the electron moves *up* the potential, so it gains energy $eV$:`, tex: 'K = eV = 1.602\\times10^{-19}\\times1000 = 1.602\\times10^{-16}\\ \\mathrm{J} = 1.00\\ \\mathrm{keV}' },
            { text: `**Speed**, non-relativistically:`, tex: 'v = \\sqrt{\\frac{2K}{m_e}} = \\sqrt{\\frac{3.204\\times10^{-16}}{9.109\\times10^{-31}}} = 1.875\\times10^{7}\\ \\mathrm{m/s}' },
          ],
          answer: `$1.00$ keV, about $1.9\\times10^{7}$ m/s \u2014 roughly 6 % of the speed of light, through only a kilovolt.`,
          check: `The path from cathode to anode does not matter: only the potential difference does. That is why a tube's beam energy is quoted simply as its accelerating voltage, and why the electron-volt is so convenient. A proton through the same kilovolt gains the same 1 keV but moves 43 times more slowly, the square root of the mass ratio.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Potential in practice',
      blocks: [
        { kind: 'prose', text: `**Every voltage measurement** is a potential difference between two points. A voltmeter compares; it never reads an absolute potential.

**Earthing.** The earth is used as the reference potential for power systems, and exposed metalwork is bonded to it so that it cannot rise to a dangerous potential relative to the ground a person stands on.

**Electron and ion beams.** Accelerators, X-ray tubes, ion implanters and electron microscopes specify their beams by accelerating voltage.

**Equipotential bonding.** In bathrooms, swimming pools, hospitals and substations, all accessible metal is bonded together so that nothing a person can touch at the same time can be at a different potential, even during a fault.

**Field plots.** High-voltage designers study equipotential plots from field-solver software: where contours crowd, the stress is high.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Touch, step and stress',
      blocks: [
        { kind: 'prose', text: `**Earth is not an equipotential during a fault.** When fault current flows into the ground through an electrode or a tower footing, it spreads out through soil of finite resistivity, and the ground's potential falls with distance from the injection point. Two hazards follow:

- **Touch voltage** — the difference between a metal structure and the ground where a person stands, a metre away.
- **Step voltage** — the difference between a person's two feet, about a metre apart, on the sloping potential "hill" around the electrode.

Substation earthing grids (IEEE 80, EN 50522) are designed so that both stay below tolerable limits for the fault current and clearing time. Problem 2 estimates a step voltage.

**Insulation is designed by potential gradient.** The voltage across an insulator divides according to geometry and permittivity, and the insulation fails where the gradient is steepest. Cable stress cones, capacitive grading in bushings and corona rings all reshape the equipotentials to even out the gradient.

**Floating conductors take whatever potential their surroundings impose.** An unearthed metal object near a high-voltage system can sit at a large potential by capacitive coupling. It is earthed before anyone touches it.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where a single potential is not enough',
      blocks: [
        { kind: 'prose', text: `**Changing magnetic fields.** With $\\dd B/\\dd t \\neq 0$ the electric field is not conservative, and a scalar potential alone cannot describe it. Electrodynamics uses a scalar and a vector potential together, as developed in [[em-07|Maxwell's equations]].

**The zero is arbitrary.** Only differences of potential are physical. "The potential of the earth" is a convention, and the earth's potential at one place differs from another's \u2014 by kilovolts during a fault, and measurably by telluric currents even in normal times.

**Contact potentials.** Two different metals in contact develop a small potential difference at their junction, which a voltmeter cannot directly read because its own leads add junctions too. It is the root of the thermocouple effect, and of the measurement offsets that must be compensated in precision instruments.

**At high frequency, "voltage between two points" loses meaning.** When the circuit is comparable to a wavelength, the voltage depends on the path along which it is measured. Transmission-line theory defines it carefully for specific structures.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'p7q1', type: 'numeric',
      prompt: `An electron is accelerated from rest through $1.0\\ \\text{kV}$. What is its final speed, in units of $10^7$ m/s?`,
      answer: 1.875, unit: '\u00d710\u2077 m/s', tolerance: 0.02,
      solution: `$$v = \\sqrt{\\frac{2eV}{m_e}} = \\sqrt{\\frac{2 \\times 1.602\\times10^{-19} \\times 1000}{9.109\\times10^{-31}}} = 1.875\\times10^{7}\\ \\text{m/s}$$

About 6 % of the speed of light, so the non-relativistic formula is accurate to well under 1 %.`,
      hint: `Set $eV = \\tfrac{1}{2}m_e v^2$.`,
    },
    {
      id: 'p7q2', type: 'mcq',
      prompt: `At the midpoint between charges $+q$ and $-q$, which statement is true?`,
      choices: [
        { text: `The field and the potential are both zero`, why: 'The fields of the two charges point the same way at the midpoint and add.' },
        { text: `The potential is zero but the field is not`, correct: true, why: 'Correct. The potentials, being scalars of opposite sign, cancel; the fields, being vectors pointing the same way, add.' },
        { text: `The field is zero but the potential is not`, why: 'That describes the midpoint between two equal *like* charges.' },
        { text: `Neither is zero`, why: 'The potentials cancel exactly at the midpoint.' },
      ],
      solution: `The potential of $+q$ at distance $r$ is $+kq/r$; that of $-q$ is $-kq/r$. At the midpoint they cancel. The fields, however, both point from the positive charge towards the negative one, so they add. Potential is height; field is slope. A point can be at zero height on a slope. Between two equal like charges the reverse holds: the field cancels and the potential does not.`,
    },
    {
      id: 'p7q3', type: 'mcq',
      prompt: `Parallel plates 2.0 mm apart have 600 V across them. What is the field between them?`,
      choices: [
        { text: `300 V/m`, why: 'Units: the gap must be in metres.' },
        { text: `1.2 V/m`, why: 'That divides the wrong way.' },
        { text: `300 kV/m`, correct: true, why: 'Correct. $E = V/d = 600/0.002$.' },
        { text: `1.2 MV/m`, why: 'Check the arithmetic: $600/0.002 = 3\\times10^{5}$.' },
      ],
      solution: `$$E = \\frac{V}{d} = \\frac{600}{0.002} = 3.0\\times10^{5}\\ \\text{V/m}$$

That is 300 kV/m, or 0.3 kV/mm \u2014 a tenth of the breakdown strength of air. The volts-per-millimetre form is the one insulation engineers use day to day.`,
    },
    {
      id: 'p7q4', type: 'mcq',
      prompt: `An oscilloscope shows ringing on a fast switching waveform that disappears when a short ground spring replaces the 15 cm ground lead. Why?`,
      choices: [
        { text: `The long lead has too much resistance`, why: 'A few centimetres of wire has negligible resistance at these currents.' },
        { text: `The long lead forms a loop in which changing magnetic flux from nearby currents induces a voltage, so the measured "voltage" depends on the path`, correct: true, why: 'Correct. With changing magnetic fields the electric field is not conservative.' },
        { text: `The long lead changes the potential of the earth`, why: 'It cannot change the earth\u2019s potential.' },
        { text: `The ringing was always in the circuit and the spring filters it out`, why: 'The spring does not filter; it removes a pick-up loop.' },
      ],
      solution: `A probe tip and its ground lead form a loop with the circuit. A fast-changing current nearby produces a changing magnetic flux through that loop, which induces a voltage proportional to the loop area. With changing magnetic fields the voltage between two points depends on the path, so the scope measures the circuit voltage plus the induced loop voltage. A short ground spring shrinks the loop and the error with it. The lead's inductance also forms a resonant circuit with the probe capacitance, which is the source of the characteristic ringing.`,
    },
    {
      id: 'p7q5', type: 'mcq',
      prompt: `Why are bathrooms and swimming pools fitted with supplementary equipotential bonding?`,
      choices: [
        { text: `To reduce the electricity bill`, why: 'Bonding carries no current in normal operation.' },
        { text: `So that all metal parts a person can touch simultaneously stay at the same potential, even during a fault`, correct: true, why: 'Correct. Shock depends on potential difference across the body, not absolute potential.' },
        { text: `To make the water conduct less`, why: 'Bonding does nothing to the water\u2019s conductivity.' },
        { text: `To raise the potential of the room to that of the supply`, why: 'Bonding ties parts together and to earth; it does not raise them to supply potential.' },
      ],
      solution: `Current flows through a body only if there is a potential difference across it. In wet locations, where skin and contact resistance are low, even modest differences are dangerous. Bonding all simultaneously accessible metal \u2014 pipes, taps, frames \u2014 together ensures that, whatever their potential during a fault, they rise together, and the difference across a person touching two of them stays small.`,
    },
  ],

  problems: [
    {
      id: 'p7p1', level: 1,
      statement: `Two point charges, $+6.0\\ \\text{nC}$ at the origin and $-2.0\\ \\text{nC}$ at $x = 30\\ \\text{cm}$, sit in air.

Find the potential at $x = 10$ cm, and the work needed to bring a $+1.0\\ \\text{nC}$ charge there from very far away.`,
      solution: `**Potentials add as numbers**, with $k = 8.988\\times10^{9}$:

From $+6$ nC at 0.10 m: $\\dfrac{8.988\\times10^{9} \\times 6\\times10^{-9}}{0.10} = 539.3$ V

From $-2$ nC at 0.20 m: $\\dfrac{8.988\\times10^{9} \\times (-2\\times10^{-9})}{0.20} = -89.9$ V

$$V = 539.3 - 89.9 = 449.4\\ \\text{V}$$

**Work.** The potential far away is zero, so bringing the charge in requires

$$W = qV = 1.0\\times10^{-9} \\times 449.4 = 4.49\\times10^{-7}\\ \\text{J} = 0.45\\ \\mu\\text{J}$$

No vectors were needed: the scalar sum did it. Compare with finding the *field* at the same point, which requires two vectors and their directions.`,
      answer: `$V \\approx 449$ V; work $\\approx 0.45\\ \\mu$J.`,
    },
    {
      id: 'p7p2', level: 2,
      statement: `A fault drives $1.0\\ \\text{kA}$ into the ground through a hemispherical electrode of radius 0.5 m, in soil of uniform resistivity $100\\ \\Omega\\,\\text{m}$.

The potential at distance $r$ from the centre of a hemispherical electrode is $V(r) = \\rho I/(2\\pi r)$, relative to remote earth. Find the electrode's potential rise, and the step voltage for a person 5 m from it with feet 1 m apart pointing radially. Comment on the danger and on two mitigations.`,
      solution: `**Why this formula.** Current spreads out radially through hemispheres of area $2\\pi r^2$. The current density is $I/(2\\pi r^2)$ and the field in the soil is $\\rho$ times that. Integrating the field from $r$ to infinity gives $V(r) = \\rho I/(2\\pi r)$ \u2014 exactly the same mathematics as the potential of a point charge.

$$\\frac{\\rho I}{2\\pi} = \\frac{100 \\times 1000}{2\\pi} = 15\\,915\\ \\text{V\\,m}$$

**Electrode potential rise** at $r = 0.5$ m:

$$V = \\frac{15\\,915}{0.5} = 31.8\\ \\text{kV}$$

The electrode \u2014 and any metal bonded to it \u2014 rises nearly 32 kV above remote earth during the fault.

**Step voltage** between $r = 5$ m and $r = 6$ m:

$$V(5) = 3183\\ \\text{V}, \\quad V(6) = 2653\\ \\text{V}, \\quad V_{\\text{step}} = 530\\ \\text{V}$$

**Danger.** Over 500 V between the feet is dangerous; tolerable step voltages for a fault cleared in about half a second are typically of the order of a few hundred to a couple of thousand volts, depending on clearing time and surface layer, and the calculation must be done to the relevant standard. Nearer the electrode the gradient is steeper: between 1 m and 2 m the step voltage is about 8 kV.

**Mitigations.**

1. *A meshed earthing grid* instead of a single electrode spreads the current over a large area, lowering both the potential rise and the gradient across the site. Substations use buried grids of bare copper with meshes of a few metres.
2. *A high-resistivity surface layer* \u2014 crushed rock or asphalt \u2014 adds resistance in series with a person's feet, so the same step voltage drives much less current through the body.

Others: faster fault clearing (tolerable voltage rises as duration falls), and fencing or access control near tower footings.`,
      answer: `Electrode rise about 31.8 kV; step voltage at 5 m about 530 V (about 8 kV between 1 m and 2 m). Mitigate with a meshed earthing grid and a high-resistivity surface layer, plus fast clearing.`,
    },
    {
      id: 'p7p3', level: 3,
      statement: `A medium-voltage cable must withstand $12\\ \\text{kV}$ between conductor and screen, with the screen's inner radius fixed at $b = 10\\ \\text{mm}$ by the overall size.

Find the conductor radius $a$ that minimises the peak stress in the insulation, the value of that minimum, and compare with $a = 1$ mm and $a = 8$ mm. Then explain why real cables do not always use the optimum.`,
      solution: `**Peak stress**, from the derivation in this lesson:

$$E_{\\max} = \\frac{V}{a\\ln(b/a)}$$

**Minimise** by maximising $f(a) = a\\ln(b/a)$:

$$f'(a) = \\ln\\frac{b}{a} - 1 = 0 \;\\Rightarrow\; \\frac{b}{a} = e$$

So $a = 10/2.718 = 3.68$ mm, and since $\\ln(b/a) = 1$ there,

$$E_{\\max} = \\frac{V}{a} = \\frac{12\\,000}{3.68\\times10^{-3}} = 3.26\\ \\text{MV/m} = 3.3\\ \\text{kV/mm}$$

**Comparison:**

| $a$ | $\\ln(b/a)$ | $E_{\\max}$ |
|---|---|---|
| 1 mm | 2.303 | 5.2 kV/mm |
| 3.68 mm | 1.000 | 3.3 kV/mm |
| 8 mm | 0.223 | 6.7 kV/mm |

**Why the optimum exists.** A thin conductor has a tightly curved surface where the field concentrates. A fat conductor leaves only a thin layer of insulation, so the whole voltage is dropped across a small distance. Between the two, $b/a = e$ balances them.

**Why real cables depart from it.**

- *The conductor size is set by current, not stress.* A cable carrying 400 A needs a certain copper cross-section for its thermal rating. At medium voltage that usually makes $a$ larger than the stress optimum, and the insulation thickness is set by the stress at that radius.
- *Manufacturing and ageing margins.* Insulation must tolerate defects, voids and protrusions, so design stresses are well below intrinsic strength. Practical XLPE design stresses at the conductor are a few kV/mm at medium voltage.
- *Cost.* Insulation volume and overall diameter matter; a design slightly off optimum may be cheaper.
- *Semiconducting screens* make the conductor surface smooth, so the real conductor's stranding does not create local peaks \u2014 without them, the effective $a$ for stress would be the strand radius, far smaller.

The shallow minimum is also worth noticing: $f(a)$ changes slowly near $b/a = e$, so being somewhat off optimum costs little stress. Being far off \u2014 as at $a = 1$ mm or 8 mm \u2014 costs a lot.`,
      answer: `Optimum $a = b/e = 3.68$ mm, giving $E_{\\max} = 3.3$ kV/mm, versus 5.2 kV/mm at 1 mm and 6.7 kV/mm at 8 mm. Real cables size the conductor for current first, then choose insulation thickness for stress with margins for defects.`,
    },
  ],
}
