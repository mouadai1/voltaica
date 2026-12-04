import type { WrittenLesson } from './index'

export const phys05: WrittenLesson = {
  id: 'phys-05',
  story: 'Coulomb\u2019s law says one charge pushes another across empty space, instantly, with nothing in between. Faraday, who never trusted mathematics he could not picture, refused to believe it. He filled the empty space with lines \u2014 and the lines turned out to be real.',
  sections: [
    {
      stage: 'history',
      title: 'Action at a distance, and the man who would not accept it',
      blocks: [
        { kind: 'prose', text: `After [[phys-04|Coulomb]], electrical forces were written the way Newton wrote gravity: one body acts on another directly across a distance, and the space between plays no part. The mathematics was superb — Poisson, Laplace and Gauss built a complete theory of electrostatics on it — but it left an uncomfortable question that Newton himself had found absurd: how does one body *know* the other is there?

Michael Faraday had no mathematical training to speak of, and he thought in pictures. Watching iron filings arrange themselves around magnets and charged bodies, he became convinced through the 1830s and 1840s that the space around a charge is itself in a changed state, and that this state can be mapped by **lines of force**: curves that start on positive charge, end on negative charge, crowd together where the force is strong and spread out where it is weak. He described them as physical things under tension along their length and pushing sideways on one another.

Most mathematicians treated the lines as a useful drawing. William Thomson (later Lord Kelvin) took them seriously and showed in 1845 that they gave exactly the same results as action at a distance. James Clerk Maxwell went further, writing Faraday's pictures as equations in 1855–1865 — and found that disturbances in the field travel at the speed of light. A field that carries energy and takes time to propagate is not a drawing. It is a thing.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why talk about a field at all?',
      blocks: [
        { kind: 'prose', text: `If you know where every charge is, Coulomb's law gives every force. So why introduce a field?

**Because you rarely know where every charge is.** You know the voltage on a conductor, not how its charge has distributed itself. The field lets you ask the question that matters — "what would a charge feel *here*?" — without knowing the source in detail.

**Because the field is what stresses materials.** Insulation fails when the field inside it exceeds its strength, regardless of which distant charges produce it. Every high-voltage design is ultimately a design of field strength: rounding edges, grading stress, choosing clearances.

**Because the field is what carries energy and signals.** A changing field propagates. Radio, light, and the energy flowing to a load through the space around its wires all live in the field.

Electrical engineering beyond simple circuits is, in large part, engineering fields.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Separating the source from the test',
      blocks: [
        { kind: 'prose', text: `The step that makes the field precise is simple. Place a small "test" charge $q$ at some point and measure the force on it. Divide by $q$. The result does not depend on the test charge at all — only on the other charges and on the point. That quotient, a vector at every point in space, is the **electric field** $\\vec{E}$.

The test charge must be small, so that it does not push the source charges around and change what you are measuring. That is why the definition is sometimes written as a limit as $q \\to 0$.

Because forces add as vectors, so do fields: the field of several charges is the vector sum of the fields each would produce alone. This **superposition** is what makes field problems tractable, and it holds exactly in vacuum and very nearly in most materials.

Faraday's lines are then just a way of drawing $\\vec{E}$: at each point the line's direction is the field's direction, and the density of lines is proportional to its strength. Because lines start and end only on charges and never cross, their pattern carries a surprising amount of information at a glance.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Reading a field map',
      blocks: [
        { kind: 'sim', sim: 'coulomb-field', title: 'Field of two point charges', caption: 'Arrows show the field direction and, by colour, its strength. Traced lines follow the field from positive to negative charge.', task: 'Set q\u2081 = +20 nC and q\u2082 = \u221220 nC and turn on field lines: this is a dipole. Notice that lines leave the positive charge, curve round, and land on the negative one, and that the field is strongest in the gap between them. Now make both charges +20 nC. The lines repel each other into a characteristic gap, and midway between the charges there is a point of zero field \u2014 hover around it. Finally make q\u2082 = +5 nC: the zero point slides towards the smaller charge. Why?' },
        { kind: 'callout', tone: 'intuition', title: 'Three habits of field lines', text: `**They never cross**, because the field has one direction at each point. **They meet conductors at right angles**, because any sideways field along a conductor\u2019s surface would push charge along it until it vanished. **They crowd at sharp points**, because charge on a conductor concentrates where the surface curves most tightly \u2014 which is why sparks, corona and lightning start at edges and tips.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Fields of the shapes engineers meet',
      blocks: [
        { kind: 'prose', text: `Three idealised sources cover a remarkable fraction of practice.

**A point charge** — or anything compact seen from far away. The field points radially outward and falls as $1/r^2$. Spread the same flux over a sphere's area $4\\pi r^2$ and you get exactly this law.

**A long line of charge** — a wire, a cable core, an overhead conductor. The field is radial from the line and falls only as $1/r$, because the flux spreads over the curved surface of a cylinder, whose area grows only in proportion to $r$. Near a thin conductor the field can therefore be very strong: halve the radius of a wire at a given line charge and the surface field doubles.

**A dipole** — equal and opposite charges a small distance apart. Far away, the two fields nearly cancel, and what remains falls as $1/r^3$. Most neutral matter looks, to a distant observer, like a collection of dipoles — which is why the field of polarised insulation is weak at a distance but intense close in.

The pattern is worth remembering: the more a source is "spread out" in the dimensions you can see, the slower its field falls with distance.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Definition and the standard results',
      blocks: [
        { kind: 'equation',
          tex: '\\vec{E} = \\frac{\\vec{F}}{q}, \\qquad \\vec{F} = q\\vec{E}',
          name: 'The electric field',
          meaning: `The force per unit charge a small test charge would feel. Its unit, newtons per coulomb, is the same as volts per metre \u2014 the form engineers use, because field strength is what insulation and air break down under.`,
          symbols: [
            { sym: '\\vec{E}', desc: 'electric field', unit: 'V/m' },
            { sym: 'q', desc: 'test charge', unit: 'C' },
          ] },
        { kind: 'equation',
          tex: '\\vec{E}(\\vec{r}) = \\frac{1}{4\\pi\\varepsilon_0} \\sum_i \\frac{q_i}{|\\vec{r}-\\vec{r}_i|^{2}}\\,\\hat{u}_i',
          name: 'Superposition of point charges',
          meaning: `The field anywhere is the vector sum of each charge\u2019s Coulomb field, each pointing away from its (positive) source along the unit vector $\\hat{u}_i$. Every electrostatic field can in principle be computed this way, by summing or integrating over the charges.`,
          symbols: [{ sym: '\\varepsilon_0', desc: 'permittivity of free space, 8.854\u00d710\u207b\u00b9\u00b2', unit: 'F/m' }] },
        { kind: 'equation',
          tex: 'E_{\\text{line}} = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}, \\qquad E_{\\text{dipole, axis}} \\approx \\frac{2p}{4\\pi\\varepsilon_0 r^{3}}',
          name: 'Line charge and dipole',
          meaning: `A long straight line carrying charge $\\lambda$ per metre produces a field falling as $1/r$. A dipole of moment $p = qd$, seen along its axis from a distance much larger than $d$, produces a field falling as $1/r^3$. These two shapes recur in cables, lines, insulators and molecules.`,
          symbols: [
            { sym: '\\lambda', desc: 'charge per unit length', unit: 'C/m' },
            { sym: 'p', desc: 'dipole moment, charge times separation', unit: 'C\u00b7m' },
          ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Superposition in practice',
      blocks: [
        { kind: 'example',
          title: 'The field between two opposite charges',
          given: `$+10\\ \\text{nC}$ and $-10\\ \\text{nC}$ are 20 cm apart in air.`,
          find: `The field at the midpoint, and whether air would break down there (strength about $3\\ \\text{MV/m}$).`,
          steps: [
            { text: `**Each charge's contribution** at 10 cm:`, tex: 'E_1 = \\frac{8.988\\times10^{9} \\times 10^{-8}}{0.1^{2}} = 8988\\ \\mathrm{V/m}' },
            { text: `**Directions.** The field of the positive charge points away from it, towards the negative one. The field of the negative charge points towards it \u2014 the same direction. They add:`, tex: 'E = 2 \\times 8988 \\approx 1.80\\times10^{4}\\ \\mathrm{V/m}' },
            { text: `**Compare with breakdown:**`, tex: '\\frac{1.8\\times10^{4}}{3\\times10^{6}} = 0.6\\ \\%' },
          ],
          answer: `About $18\\ \\text{kV/m}$ at the midpoint, pointing from the positive charge to the negative one \u2014 well below the breakdown strength of air.`,
          check: `Had the charges been alike, the two contributions would have pointed in opposite directions and cancelled exactly at the midpoint. In the simulation, that is the zero-field point between two like charges. Getting the directions right is most of the work in any superposition problem.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Fields put to work',
      blocks: [
        { kind: 'prose', text: `**Electrostatic precipitators** charge dust particles in a flue gas and pull them onto collecting plates with a strong field. They remove over 99 % of particulates from power-station and cement-kiln exhausts.

**Electrostatic painting and powder coating** charge the spray so that it follows field lines onto an earthed workpiece, wrapping round edges and wasting far less material.

**Inkjet printers and electron optics** steer charged droplets or beams with fields between plates — Thomson's apparatus from [[phys-01|the first lesson of this school]], put to commercial use.

**Capacitive sensing** — touchscreens, proximity sensors, level gauges — detects how an object changes the field between electrodes.

**Field mills and lightning warning** measure the atmospheric field, which rises from about 100 V/m in fair weather to tens of kV/m under a thundercloud.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing against field strength',
      blocks: [
        { kind: 'prose', text: `**Clearances are field limits.** Air breaks down at roughly 3 MV/m in a uniform field at sea level, but in practice the field is never uniform, and the peak at the sharpest point decides. Standards for clearances and creepage (IEC 60664 for low voltage, IEC 60071 for high voltage) encode decades of testing of real geometries.

**Grading and rounding.** High-voltage terminals are fitted with smooth toroids or corona rings, conductors are bundled, and cable terminations use stress cones \u2014 all to reduce the peak field by spreading the field lines.

**Exposure limits.** The ICNIRP guidelines (2010) give a reference level for public exposure to 50 Hz electric fields of 5 kV/m. Exceeding a reference level is a trigger for closer assessment of the field induced inside the body, not by itself a finding of harm. Fields beneath high-voltage lines are assessed against such limits when routes are planned.

**Computation.** Real geometries are solved numerically, by finite-element or boundary-element methods. The engineer's job is to know which result is plausible: fields concentrate at edges, fall away with distance at the rate the source's shape implies, and meet conductors at right angles.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What the static field leaves out',
      blocks: [
        { kind: 'prose', text: `**Changes are not instantaneous.** Coulomb's law and the static field assume charges at rest. When a charge moves, news of its new position propagates outward at the speed of light; the field far away is the field of where the charge *was*. This retardation is the origin of radiation and is handled by [[em-07|Maxwell's equations]].

**Moving charges also feel magnetic forces.** The complete force is $q(\\vec{E} + \\vec{v}\\times\\vec{B})$. Which part is "electric" and which "magnetic" depends on the observer's motion.

**Point charges are idealisations.** At the scale of nuclei and below, the $1/r^2$ field is not the whole story; classically, the field energy of a true point charge would be infinite.

**Materials change the field.** Inside a dielectric the field is reduced by polarisation; inside a conductor in equilibrium it is zero. The vacuum formulas here need modifying \u2014 developed in [[phys-06|Gauss's law and shielding]] and [[phys-08|capacitance]].` },
      ],
    },
  ],

  quiz: [
    {
      id: 'p5q1', type: 'numeric',
      prompt: `What is the magnitude of the electric field 30 cm from a point charge of $5.0\\ \\text{nC}$ in air?`,
      answer: 499, unit: 'V/m', tolerance: 0.02,
      solution: `$$E = \\frac{kq}{r^2} = \\frac{8.988\\times10^{9} \\times 5.0\\times10^{-9}}{0.30^2} = \\frac{44.94}{0.09} = 499\\ \\text{V/m}$$

About half a kilovolt per metre \u2014 comparable to the atmospheric field on a mildly disturbed day.`,
      hint: `$E = kq/r^2$, with $k = 8.988\\times10^{9}\\ \\text{N m}^2/\\text{C}^2$.`,
    },
    {
      id: 'p5q2', type: 'mcq',
      prompt: `Why must electric field lines meet the surface of a conductor in electrostatic equilibrium at right angles?`,
      choices: [
        { text: `Because conductors repel field lines`, why: 'Field lines end on the surface charges of conductors; they are not repelled.' },
        { text: `Because any component of the field along the surface would move the free charges until that component vanished`, correct: true, why: 'Correct. Equilibrium means no current along the surface, so no tangential field.' },
        { text: `Because the field inside a conductor is infinite`, why: 'It is zero in equilibrium, not infinite.' },
        { text: `It is a convention for drawing`, why: 'It is a physical consequence of equilibrium.' },
      ],
      solution: `A conductor has free charges. If there were a field component along its surface, those charges would move along it. They stop moving only when the tangential field is zero. So in equilibrium, the field just outside a conductor is purely normal to the surface. The same reasoning shows the field *inside* a conductor in equilibrium is zero.`,
    },
    {
      id: 'p5q3', type: 'mcq',
      prompt: `Two charges, $+4q$ and $+q$, are fixed a distance $d$ apart. Where between them is the field zero?`,
      choices: [
        { text: `At the midpoint`, why: 'Only for equal charges.' },
        { text: `At $d/3$ from the $+q$ charge`, correct: true, why: 'Correct. The larger charge must be twice as far away to produce an equal field.' },
        { text: `At $d/3$ from the $+4q$ charge`, why: 'That puts the point closer to the larger charge, where its field dominates.' },
        { text: `Nowhere between them`, why: 'Between two like charges the fields oppose, so there is always a zero.' },
      ],
      solution: `Between two like charges their fields point in opposite directions, so there is a point where they cancel. Let $x$ be its distance from $+q$:

$$\\frac{kq}{x^2} = \\frac{k\\,4q}{(d-x)^2} \;\\Rightarrow\; d - x = 2x \;\\Rightarrow\; x = \\frac{d}{3}$$

The zero lies closer to the smaller charge, because the larger one needs more distance to weaken to the same strength. Because the field falls as $1/r^2$, a fourfold charge needs only twice the distance.`,
    },
    {
      id: 'p5q4', type: 'mcq',
      prompt: `How does the field of a long, straight line of charge vary with distance $r$ from it?`,
      choices: [
        { text: `As $1/r^3$`, why: 'That is the far field of a dipole.' },
        { text: `As $1/r^2$`, why: 'That is a point charge.' },
        { text: `As $1/r$`, correct: true, why: 'Correct. The flux spreads over a cylinder whose area grows only linearly with $r$.' },
        { text: `It does not vary`, why: 'That is an infinite plane of charge.' },
      ],
      solution: `The field lines from a line charge spread out radially in two dimensions only. The same flux crosses every coaxial cylinder of unit length, whose area is $2\\pi r$. So the field strength is proportional to $1/r$: $E = \\lambda/(2\\pi\\varepsilon_0 r)$. The slow fall-off is why fields near transmission lines and cable cores remain significant some distance out, and why thin conductors have intense surface fields.`,
    },
    {
      id: 'p5q5', type: 'mcq',
      prompt: `Why do sparks and corona discharge tend to start at sharp points and edges of high-voltage conductors?`,
      choices: [
        { text: `Because sharp points are always hotter`, why: 'Temperature is not the main mechanism.' },
        { text: `Because charge concentrates where curvature is highest, making the local field strongest there`, correct: true, why: 'Correct. Breakdown begins where the field first exceeds the strength of the air.' },
        { text: `Because the voltage is higher at a sharp point`, why: 'A conductor in equilibrium is at the same potential everywhere.' },
        { text: `Because air is thinner near sharp objects`, why: 'Air density does not depend on the shape of nearby objects.' },
      ],
      solution: `A conductor is at one potential throughout, but the charge on it is not spread uniformly: it crowds where the surface curves most sharply, so the field just outside is strongest there. Air breaks down where the field first exceeds about 3 MV/m, so discharge begins at the tips. That is the principle of the lightning rod, and the reason high-voltage hardware is made smooth and rounded.`,
    },
  ],

  problems: [
    {
      id: 'p5p1', level: 1,
      statement: `An electron sits in a uniform field of $2.0\\ \\text{kV/m}$.

Find the force on it, its acceleration, and the speed it reaches after travelling 1.0 cm from rest. Compare the electric force with its weight.`,
      solution: `**Force:**

$$F = eE = 1.602\\times10^{-19} \\times 2000 = 3.20\\times10^{-16}\\ \\text{N}$$

directed opposite to the field, since the electron is negative.

**Acceleration:**

$$a = \\frac{F}{m_e} = \\frac{3.20\\times10^{-16}}{9.109\\times10^{-31}} = 3.52\\times10^{14}\\ \\text{m/s}^2$$

**Speed after 1.0 cm:**

$$v = \\sqrt{2as} = \\sqrt{2 \\times 3.52\\times10^{14} \\times 0.01} = 2.65\\times10^{6}\\ \\text{m/s}$$

**Weight:** $m_e g = 8.9\\times10^{-30}$ N. The electric force is about $3.6\\times10^{13}$ times larger, which is why gravity is ignored in every electron-beam calculation. A modest field of a few volts per centimetre utterly dominates.`,
      answer: `$F = 3.2\\times10^{-16}$ N; $a = 3.5\\times10^{14}$ m/s\u00b2; $v = 2.65\\times10^{6}$ m/s after 1 cm. The electric force exceeds the weight by about $10^{13}$.`,
    },
    {
      id: 'p5p2', level: 2,
      statement: `A dipole consists of $\\pm 2.0\\ \\text{nC}$ separated by 1.0 cm. Calculate the field at a point on its axis 10 cm from its centre, exactly by superposition and approximately with the dipole formula.

How large is the error of the approximation, and how would it change at 5 cm and at 50 cm?`,
      solution: `**Exact.** The point is 9.5 cm from the nearer (positive) charge and 10.5 cm from the negative one. Along the axis the two fields point in opposite directions:

$$E = kq\\left[\\frac{1}{0.095^2} - \\frac{1}{0.105^2}\\right] = 17.98 \\times (110.80 - 90.70) = 17.98 \\times 20.10 = 361.3\\ \\text{V/m}$$

**Approximate**, with $p = qd = 2\\times10^{-11}$ C\u00b7m:

$$E \\approx \\frac{2kp}{r^3} = \\frac{2 \\times 8.988\\times10^{9} \\times 2\\times10^{-11}}{10^{-3}} = 359.5\\ \\text{V/m}$$

**Error:** $0.5\\ \\%$ low.

**Scaling.** The leading correction to the dipole approximation is of relative order $(d/r)^2$. Here $(d/2r)^2 = 0.0025$, and the exact series gives $1 + (d/2r)^2 \\cdot 2 + \\ldots \\approx 1.005$, consistent with the 0.5 %.

- At 5 cm, $(d/r)^2$ is four times larger: the error is about 2 %.
- At 50 cm, it is 25 times smaller: about 0.02 %.

**Lesson.** A charge arrangement looks like a dipole once you are a few times its size away, and the approximation improves rapidly with distance. The same multipole thinking \u2014 monopole, dipole, quadrupole, each falling faster \u2014 underlies antenna theory and the far-field approximations used in electromagnetic compatibility.`,
      answer: `Exact 361 V/m; dipole formula 360 V/m; error about 0.5 %, scaling as $(d/r)^2$: about 2 % at 5 cm and 0.02 % at 50 cm.`,
    },
    {
      id: 'p5p3', level: 3,
      statement: `A single conductor of a high-voltage line hangs $12\\ \\text{m}$ above flat ground and carries an rms line charge of $1.7\\ \\mu\\text{C/m}$ at 50 Hz. The ground behaves as a conductor.

Estimate the rms field at ground level directly beneath it and 20 m to the side. Compare with the ICNIRP public reference level of 5 kV/m, and discuss what a real three-phase line changes.`,
      solution: `**The ground as a mirror.** The conducting ground must meet the field at right angles. The field above the ground is exactly reproduced by removing the ground and placing an *image* conductor carrying $-\\lambda$ at 12 m below the surface. (Why that works is shown in [[phys-06|the next lesson]].)

**Directly beneath.** The point is 12 m from both the conductor and its image. Each contributes $\\lambda/(2\\pi\\varepsilon_0 r)$, both pointing downward:

$$E = 2 \\times \\frac{1.7\\times10^{-6}}{2\\pi \\times 8.854\\times10^{-12} \\times 12} = 2 \\times 2547 = 5.09\\ \\text{kV/m}$$

**20 m to the side.** Distance to each line: $\\sqrt{20^2 + 12^2} = 23.3$ m. Each field has magnitude

$$\\frac{1.7\\times10^{-6}}{2\\pi\\varepsilon_0 \\times 23.3} = 1312\\ \\text{V/m}$$

The horizontal components cancel; the vertical components add, each being a fraction $12/23.3 = 0.515$ of the magnitude:

$$E = 2 \\times 1312 \\times 0.515 = 1.35\\ \\text{kV/m}$$

**Comparison.** Directly beneath, the estimate is right at the 5 kV/m reference level; 20 m away it is a quarter of it. Exceeding a reference level triggers a more detailed assessment of the field induced inside the body against the basic restriction \u2014 it is not a finding of harm. Line designs keep ground clearance large enough that public areas under lines stay within limits.

**A real three-phase line.** Three conductors carry charges 120\u00b0 apart in phase. At points roughly equidistant from all three, their fields partly cancel, so the ground field is lower than a single conductor would give \u2014 but not zero, because the distances differ. Where the phases are arranged also matters: some configurations cancel better than others, which is one way of reducing ground-level fields. Bundled conductors raise the line charge for a given voltage. Earthed shield wires above the line slightly reduce it. Sag in hot weather lowers the conductor and raises the ground field \u2014 so the worst case is a hot day at mid-span.

**Practical consequences.** Large metal objects under lines (vehicles, fences) pick up charge and can give small shocks when touched; they are earthed. Line routing, minimum clearances and phase arrangement are all chosen partly with these fields in mind.`,
      answer: `About 5.1 kV/m beneath the conductor (using an image charge) and 1.35 kV/m at 20 m to the side, against a 5 kV/m reference level. Three-phase cancellation lowers real values; sag on hot days at mid-span is the worst case.`,
    },
  ],
}
