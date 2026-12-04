import type { WrittenLesson } from './index'

export const phys04: WrittenLesson = {
  id: 'phys-04',
  sections: [
    {
      stage: 'history',
      title: 'Two thousand years of a parlour trick',
      blocks: [
        { kind: 'prose', text: `For most of recorded history, electricity was an anecdote. Rubbed amber picks up a feather; a lodestone points north. Neither observation led anywhere, because neither could be made to produce a *number*.

The change came late and quickly. In 1600 William Gilbert showed that many substances besides amber could be electrified by friction, and separated the amber effect from magnetism. In 1733 Charles du Fay found that electrification came in two kinds — he called them vitreous and resinous — with like repelling like. By the 1760s several people suspected the force between charges fell off as the inverse square of distance, by analogy with Newton's gravitation.

Joseph Priestley argued for it in 1767 from a suggestive observation: a charged hollow metal vessel has no electric effect in its interior. John Robison measured an exponent near two in 1769. Henry Cavendish, working around 1773, did a careful concentric-sphere experiment that bounded the exponent very tightly indeed — and then did not publish it. Maxwell found the notes and published them in 1879, a century late.` },
        { kind: 'callout', tone: 'history', title: 'Why Coulomb gets the name', text: `Priestley guessed it, Robison measured it, Cavendish bounded it better than either — but Charles-Augustin de Coulomb published, in 1785, a direct force measurement with an instrument whose sensitivity he could quantify. In physics the name attaches to the person who makes a result public and checkable. That is not a detail of etiquette: Cavendish's superior experiment advanced nobody's work for a hundred years.` },
      ],
    },
    {
      stage: 'need',
      title: 'What problem forced the measurement?',
      blocks: [
        { kind: 'prose', text: `Nobody needed Coulomb's law to build anything. In 1785 there was nothing electrical to build: the battery was fifteen years away, and electricity existed only as a stored shock in a Leyden jar.

The need was intellectual, and it was pressing. Newton's gravitation had shown that one inverse-square law could unify falling apples, tides and planetary orbits. The question was whether electricity was that kind of phenomenon — governed by a clean mathematical law — or whether it was a messy chemical-ish effect that would never reduce to equations.

The answer decided whether a science of electricity was possible at all. Everything in this curriculum, from Ohm's law to a load-flow study, rests on the fact that the answer was yes.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'The torsion balance',
      blocks: [
        { kind: 'prose', text: `Coulomb's problem was that the forces involved are tiny. He needed an instrument that could resolve a force of roughly a micronewton and, crucially, one whose response he could calibrate independently.

His solution was mechanical elegance. A light horizontal rod hangs from a thin silver wire. One end carries a small gilded sphere; the other, a counterweight. A second, fixed sphere sits beside the first. Charge both spheres with like charge and they repel; the rod swings; the suspension wire twists until its restoring torque balances the electrical force. Because the restoring torque of a fibre is proportional to the twist angle — something Coulomb had already established in his own earlier work on torsion — *the angle is the measurement*.` },
        { kind: 'figure', figure: 'torsion-balance', caption: 'Coulomb\u2019s torsion balance. The electrical force is read off as the angle through which the suspension fibre twists; the fibre is the force transducer, calibrated independently of any electrical theory.' },
        { kind: 'prose', text: `To vary charge without measuring it absolutely — which he had no way to do — Coulomb used a trick. Touch a charged sphere to an identical uncharged one and the charge divides equally between them by symmetry. He could therefore produce halves, quarters and eighths of an unknown charge and confirm that the force scaled with the product of the two charges.

Two scalings, measured separately: force falls as the square of separation, and rises as the product of the charges. Together they are the law.` },
        { kind: 'callout', tone: 'rigour', title: 'How well did it actually work?', text: `Coulomb reported only a few measurements, and modern attempts to reproduce the experiment find it difficult to get the quoted precision. His conclusion was right, but the strongest historical evidence for the exponent was Cavendish's unpublished shell experiment. The law is not believed today on the strength of 1785 data: the best modern bounds come from satellite and laboratory tests of the shell theorem, which constrain the exponent to 2 within about one part in $10^{16}$.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Why an inverse square, and nothing else',
      blocks: [
        { kind: 'prose', text: `Forget the formula for a moment and think about spreading.

Imagine the influence of a charge as something that streams outward uniformly in every direction. Nothing is created or destroyed on the way out. Now draw an imaginary sphere around the charge. Whatever total amount of influence streams out must cross that sphere — all of it, whatever the radius.

The surface area of a sphere grows as $4\\pi r^2$. If the same total has to spread over an area growing as $r^2$, the amount per unit area must fall as $1/r^2$.

That is the whole of it. The inverse square is not a mysterious empirical fact about electricity; it is the signature of something conserved spreading out in three-dimensional space. Gravity does the same thing, light intensity does the same thing, and sound intensity does the same thing, for exactly the same geometric reason.` },
        { kind: 'callout', tone: 'intuition', title: 'A consequence worth holding on to', text: `If the exponent were anything other than exactly 2, the field inside a hollow charged conductor would not be zero — the near part of the shell and the far part of the shell would no longer cancel. This is why shell experiments test the exponent so much better than direct force measurements do, and it is also why a metal enclosure shields its interior. The same geometry that gives you the inverse square gives you the Faraday cage.` },
        { kind: 'sim', sim: 'coulomb-field', title: 'Coulomb\u2019s law, by hand', caption: 'Two charges in a 40 cm frame. Force and field are computed directly from the law, with no fitting.', task: 'Set both charges to +12 nC and note the force at 20 cm. Now halve the separation to 10 cm. Before you look: by what factor should the force change? Then flip one charge negative and watch the field lines reorganise \u2014 the magnitude of the force is identical, only its direction reverses.' },
      ],
    },
    {
      stage: 'physics',
      title: 'What is physically going on',
      blocks: [
        { kind: 'prose', text: `Two charged spheres are not touching. Nothing visible passes between them. Yet one pushes the other. The eighteenth century called this action at a distance and was uncomfortable with it; so should you be.

The modern account removes the mystery in two steps. First, a charge does not act on distant charges directly: it alters the space around itself, creating an electric field. Second, any charge placed in that field experiences a force from the field *at its own location*. The interaction becomes local, which is what makes it compatible with the finite speed of light.

At the atomic level, the charge doing the pushing is carried by electrons — a deficit of them on a positively charged sphere, a surplus on a negative one. Rubbing amber with fur transfers electrons; the amber gains perhaps $10^{11}$ excess electrons, which sounds enormous but amounts to a few nanocoulombs, and to a mass change far below anything weighable.` },
        { kind: 'callout', tone: 'rigour', title: 'The field is not a bookkeeping device', text: `It is tempting to treat the field as a mathematical convenience. It is not. The field carries energy and momentum, it persists after the source charge is removed (as a propagating wave), and the delay it introduces is measurable. [[em-07|Maxwell's equations]] are written entirely in terms of fields, with charges appearing only as sources. Coulomb's law is the static, point-charge limit of that much larger structure.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The law, and the two principles behind it',
      blocks: [
        { kind: 'equation',
          tex: 'F = \\frac{1}{4\\pi\\varepsilon_0}\\,\\frac{|q_1 q_2|}{r^2}',
          name: 'Coulomb\u2019s law',
          meaning: `The magnitude of the force between two point charges at rest. It is proportional to each charge and falls as the square of their separation. The force acts along the line joining them: repulsive for like signs, attractive for unlike. By Newton's third law, each charge feels the same magnitude of force — a 1 nC charge pulls on a 1 C charge exactly as hard as it is pulled.`,
          symbols: [
            { sym: 'F', desc: 'force magnitude on either charge', unit: 'N' },
            { sym: 'q_1, q_2', desc: 'the two charges, with sign', unit: 'C' },
            { sym: 'r', desc: 'separation of the charges', unit: 'm' },
            { sym: '\\varepsilon_0', desc: 'permittivity of free space, 8.8542\u00d710\u207b\u00b9\u00b2', unit: 'F/m' },
          ] },
        { kind: 'prose', text: `The clumsy-looking constant is a choice of bookkeeping, not physics. Writing it as $1/4\\pi\\varepsilon_0$ rather than a single symbol $k$ puts the $4\\pi$ — which came from the surface area of that sphere in the intuition above — where it belongs, so that it cancels out later in Gauss's law and in Maxwell's equations. Numerically:` },
        { kind: 'equation',
          tex: 'k = \\frac{1}{4\\pi\\varepsilon_0} = 8.9875\\times10^{9}\\ \\mathrm{N\\,m^2\\,C^{-2}}',
          meaning: `The Coulomb constant. Its sheer size tells you the coulomb is an absurdly large unit of charge for electrostatics: two 1 C charges one metre apart would repel with about 9 GN, roughly the weight of 900 000 tonnes. Real electrostatic problems live in nanocoulombs and microcoulombs.` },
        { kind: 'prose', text: `Two principles turn this one-pair formula into a usable tool.

**Superposition.** The force on a charge from several others is the vector sum of the individual pairwise forces, each computed as though the others were absent. This is not obvious and it is not free: it holds because the field equations are linear. In a nonlinear medium it fails.

**Conservation of charge.** Charge is neither created nor destroyed, only moved. Coulomb exploited this directly when he halved charges by contact.` },
        { kind: 'derivation',
          title: 'From a force law to a field',
          steps: [
            { tex: '\\vec{F}_{21} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}\\hat{r}_{21}', why: 'Start from the vector form. The unit vector points from charge 1 to charge 2, so a positive product gives a force pushing 2 away \u2014 repulsion, as required.' },
            { tex: '\\vec{E}(\\vec{r}) \\equiv \\frac{\\vec{F}\\ \\text{on a test charge}}{q_{\\text{test}}}', why: 'Define the field as force per unit charge. This is a definition, not a derivation: we are choosing to describe the source alone, independently of whatever we later place in it.' },
            { tex: '\\vec{E}(\\vec{r}) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^2}\\hat{r}', why: 'Substituting the force law and cancelling the test charge. The result mentions only the source charge and the position \u2014 the field exists whether or not anything is there to feel it.' },
            { tex: '\\vec{F} = q\\vec{E}', why: 'And back again: any charge in a known field feels this force. The two-body problem has been split into a source problem and a response problem, which is what makes many-charge problems tractable.' },
          ],
          result: `This is the move that makes the rest of electromagnetism possible. Coulomb's law is a statement about *pairs*; the field is a statement about *space*. Once the field is the object of study, superposition lets you build up arbitrarily complicated configurations, and [[phys-06|Gauss's law]] lets you exploit symmetry to avoid integration entirely.` },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Using it without making mistakes',
      blocks: [
        { kind: 'prose', text: `Three habits prevent almost all errors with this law.

1. Use the magnitude form with absolute values, then decide direction physically from the signs. Carrying signed charges through a vector formula and trusting the result is how sign errors happen.
2. Work in metres, coulombs and newtons. Centimetres and nanocoulombs are where the exponents go wrong — and because $r$ is squared, a factor-of-100 slip in length becomes a factor of 10 000 in force.
3. For several charges, resolve each pairwise force into components *before* adding. Forces are vectors; magnitudes do not add.` },
        { kind: 'example',
          title: 'Force on a charge from two others',
          given: `Three charges in the $xy$ plane, positions in metres: $q_1=+4\\ \\text{nC}$ at the origin, $q_2=-3\\ \\text{nC}$ at $(0.30,\\,0)$, and $q_3=+2\\ \\text{nC}$ at $(0,\\,0.40)$.`,
          find: `The net force on $q_1$: magnitude and direction.`,
          steps: [
            { text: `**Force from $q_2$.** Opposite signs, so $q_1$ is pulled towards $q_2$ — in the $+x$ direction. Magnitude:`,
              tex: 'F_{12} = 8.9875\\times10^{9}\\times\\frac{(4\\times10^{-9})(3\\times10^{-9})}{0.30^{2}} = 1.198\\times10^{-6}\\ \\mathrm{N}' },
            { text: `**Force from $q_3$.** Like signs, so $q_1$ is pushed away from $q_3$ — in the $-y$ direction. Magnitude:`,
              tex: 'F_{13} = 8.9875\\times10^{9}\\times\\frac{(4\\times10^{-9})(2\\times10^{-9})}{0.40^{2}} = 0.449\\times10^{-6}\\ \\mathrm{N}' },
            { text: `**Add as vectors.** The two forces are perpendicular, which keeps this simple:`,
              tex: '\\vec{F} = (1.198\\,\\hat{x} - 0.449\\,\\hat{y})\\ \\mu\\mathrm{N}' },
            { text: `**Magnitude and angle:**`,
              tex: '|\\vec{F}| = \\sqrt{1.198^2+0.449^2} = 1.279\\ \\mu\\mathrm{N},\\qquad \\theta = \\arctan\\!\\frac{-0.449}{1.198} = -20.5^{\\circ}' },
          ],
          answer: `$1.28\\ \\mu\\text{N}$, directed $20.5^{\\circ}$ below the $+x$ axis.`,
          check: `Both contributions are of order a micronewton for nanocoulomb charges a few tens of centimetres apart — consistent with the magnitudes in the simulation above. The $q_2$ term dominates, as it should: it is the larger charge at the shorter distance, and distance is squared.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where this shows up in real life',
      blocks: [
        { kind: 'prose', text: `Coulomb's law is rarely the equation on an engineer's screen, because engineers work with fields, potentials and capacitances — all of which are built on it. But its fingerprints are everywhere.

**It holds matter together.** In a hydrogen atom the electron and proton are about $5.3\\times10^{-11}$ m apart, giving a Coulomb attraction of roughly $8\\times10^{-8}$ N. That is minuscule in absolute terms and colossal relative to the masses involved: for two electrons, the electrostatic repulsion exceeds their gravitational attraction by a factor of about $4\\times10^{42}$. Chemistry, material strength and the fact that you do not fall through your chair are all electrostatics.

**It limits insulation.** Dielectric breakdown happens when the field rips electrons from atoms. Dry air gives way at roughly 3 MV/m. Every cable rating, clearance distance and creepage rule in a substation traces back to field magnitudes computed from this law.

**It is used deliberately.** Electrostatic precipitators charge dust and collect it on plates, cleaning flue gas. Laser printers and photocopiers place toner electrostatically. Powder coating, inkjet deflection, and electrostatic separation in recycling all work this way.

**It destroys components.** A person walking across carpet can reach several kilovolts. Discharged into the gate of a MOSFET — whose oxide is a few nanometres thick — the resulting field exceeds breakdown and the device fails, sometimes latently, which is worse.` },
        { kind: 'table',
          caption: 'Representative dielectric strengths. Design values are always lower than these laboratory figures, because real insulation has voids, contamination, edges and ageing.',
          head: ['Medium', 'Approx. breakdown field', 'Where it matters'],
          rows: [
            ['Dry air, 1 atm', '3 MV/m', 'clearances, air-insulated switchgear'],
            ['SF\u2086 at 1 atm', '~8.5 MV/m', 'gas-insulated substations'],
            ['Transformer oil', '10\u201315 MV/m', 'power transformers'],
            ['Polyethylene', '~20 MV/m', 'cable insulation'],
            ['Mica', '~100 MV/m', 'machine insulation, capacitors'],
            ['SiO\u2082 (thin film)', '~1000 MV/m', 'MOSFET gate oxide'],
          ] },
      ],
    },
    {
      stage: 'engineering',
      title: 'How engineers actually use it',
      blocks: [
        { kind: 'prose', text: `Practising engineers almost never evaluate the pairwise formula. What they do with it is this:

**Reach for the field, not the force.** Design questions are about field strength: is the field anywhere in this geometry above the breakdown value for the insulation I have specified? That is a field computation, and the force law is only its ancestor.

**Round off every sharp edge.** Field strength concentrates at small radii. For an isolated sphere at potential $V$, the surface field is $V/R$ — so a 1 cm radius terminal at 10 kV already sits at 1 MV/m, while a 1 mm burr at the same potential is at 10 MV/m and will corona in air. This single fact explains the shape of every high-voltage fitting you have ever seen: corona rings, grading shields, radiused bushings.

**Use conductors as shields.** The shell result from the intuition section is a design tool. Screened cable, instrument enclosures, and the earthed screen of a transformer winding all exploit it.

**Bond and dissipate rather than insulate.** ESD control does not try to prevent charge separation, which is impractical. It gives charge a controlled, slow path to earth: dissipative mats and wrist straps with megohm resistors — high enough to be safe for the person, low enough to drain charge in milliseconds.

**Let a solver do the geometry.** Any real geometry is solved numerically, with FEM tools. Your job is to pose the problem correctly: boundary conditions, material permittivities, and a judgement about where the field will peak so the mesh is refined there.` },
        { kind: 'callout', tone: 'units', title: 'The permittivity of the medium', text: `In a uniform dielectric, replace $\\varepsilon_0$ with $\\varepsilon = \\varepsilon_r \\varepsilon_0$. Since $\\varepsilon_r > 1$ always, immersing charges in a dielectric *weakens* the force between them — the medium polarises and partially screens them. This is why a capacitor's capacitance rises with $\\varepsilon_r$, and it is covered properly in [[phys-08|capacitance and stored energy]].` },
      ],
    },
    {
      stage: 'limitations',
      title: 'When the law stops being the right tool',
      blocks: [
        { kind: 'prose', text: `Coulomb's law is exact within its domain and misleading outside it. The boundaries are worth knowing precisely.

**Point charges, or spherical symmetry.** The $1/r^2$ form applies to point charges, or to spherically symmetric distributions viewed from outside. For anything else — two charged plates, a charged rod, a real electrode — you must integrate, or use Gauss's law, or use a solver. Applying the point formula to a nearby extended object is the single most common misuse.

**Charges at rest.** Moving charges also exert magnetic forces on each other, and the field information propagates at $c$ rather than instantaneously. For a charge accelerating at the far end of a metre of wire, the delay is nanoseconds — negligible for a power system, decisive for a 5 GHz interconnect. The complete treatment is [[em-07|Maxwell's equations]].

**No conductors nearby.** This one catches people. Place a point charge near an earthed metal plate and the plate polarises: the charge is attracted to its own induced image charge, even though the plate carries no net charge. The force is not zero and it is not given by the two-charge formula. The method of images exists precisely to handle this.

**Linear, homogeneous medium.** Superposition requires linearity. Near breakdown, in ferroelectrics, or in a plasma, the medium's response is not proportional to the field and the pairwise sum fails.

**Classical scales.** Below about $10^{-15}$ m the description must be quantum electrodynamics, and the simple potential acquires corrections. Nothing in electrical engineering approaches this, but it is the reason the law is called a limit rather than a fundamental truth.` },
        { kind: 'callout', tone: 'limit', title: 'The honest status of the law', text: `Coulomb's law is the electrostatic limit of QED: exact for stationary point charges in vacuum, superbly well tested, and a special case rather than a foundation. Treat it as the entry point to field theory, which is where the engineering actually happens.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'p4q1', type: 'mcq',
      prompt: `Two point charges attract each other with force $F$. Without changing either charge, you triple the separation. The new force is:`,
      choices: [
        { text: `$F/3$`, why: 'This would be the case for an inverse-first-power law. Distance enters squared.' },
        { text: `$F/9$`, correct: true, why: 'Correct. Force goes as $1/r^2$, so tripling $r$ divides the force by nine.' },
        { text: `$3F$`, why: 'The force weakens with distance; it cannot increase.' },
        { text: `$F/6$`, why: 'Doubling the exponent is not the same as doubling the divisor. $3^2=9$, not $6$.' },
      ],
      solution: `$F \\propto 1/r^2$. Replacing $r$ with $3r$ multiplies the force by $1/3^2 = 1/9$. The sign of the charges affects direction only, never this scaling.`,
      hint: `Write the law and substitute $3r$ for $r$. What happens to the denominator?`,
    },
    {
      id: 'p4q2', type: 'mcq',
      prompt: `A $+1\\ \\mu\\text{C}$ charge and a $+1\\ \\text{nC}$ charge are held at a fixed separation. Comparing the magnitudes of the electrostatic forces on each:`,
      choices: [
        { text: `The force on the nanocoulomb charge is 1000 times larger`, why: 'A common intuition, but wrong: the product $q_1q_2$ is the same quantity for both members of the pair.' },
        { text: `The force on the microcoulomb charge is 1000 times larger`, why: 'There is no mechanism that would make the larger charge feel more force \u2014 the interaction is between the pair.' },
        { text: `The two forces are equal in magnitude and opposite in direction`, correct: true, why: 'Correct. Coulomb\u2019s law is symmetric in $q_1$ and $q_2$, and Newton\u2019s third law applies. The accelerations will differ if the masses differ; the forces do not.' },
        { text: `It depends on which charge is held fixed`, why: 'Constraints change what moves, not the electrostatic force each charge experiences.' },
      ],
      solution: `The formula contains the product $q_1 q_2$, which is a single number belonging to the pair. Both charges experience the same magnitude of force in opposite directions \u2014 an action-reaction pair. Only the resulting *accelerations* differ, through $a = F/m$.`,
    },
    {
      id: 'p4q3', type: 'numeric',
      prompt: `Two charges of $+15\\ \\text{nC}$ and $-15\\ \\text{nC}$ sit $5.0\\ \\text{cm}$ apart in air. What is the magnitude of the force between them, in millinewtons?`,
      answer: 0.809, unit: 'mN', tolerance: 0.03,
      solution: `$F = k|q_1q_2|/r^2 = 8.9875\\times10^{9}\\times(15\\times10^{-9})^2/(0.05)^2$.

The numerator is $8.9875\\times10^{9}\\times 2.25\\times10^{-16} = 2.022\\times10^{-6}$, and dividing by $2.5\\times10^{-3}$ gives $8.09\\times10^{-4}\\ \\text{N} = 0.809\\ \\text{mN}$.

Note the two unit traps: centimetres must become metres before squaring, and nanocoulombs must become coulombs. Getting either wrong moves the answer by orders of magnitude, which is why a sanity check against expected scale matters.`,
      hint: `Convert to metres and coulombs first. $(5\\ \\text{cm})^2 = 2.5\\times10^{-3}\\ \\text{m}^2$.`,
    },
    {
      id: 'p4q4', type: 'mcq',
      prompt: `Why is the inverse-square exponent tested far more precisely by experiments on hollow charged conductors than by direct measurements of force between spheres?`,
      choices: [
        { text: `Hollow conductors hold more charge, so the forces are larger`, why: 'Charge capacity is not the issue; the method of detection is.' },
        { text: `The interior field is exactly zero only if the exponent is exactly 2, so the experiment looks for a null rather than measuring a magnitude`, correct: true, why: 'Correct. Null experiments are far more sensitive, because you are detecting the presence of any signal at all rather than resolving a small difference between two large numbers.' },
        { text: `Force measurements are impossible at small separations`, why: 'They are difficult, but that is not the reason for the precision gap.' },
        { text: `The shell experiment measures the permittivity instead, which is better known`, why: 'The shell experiment constrains the exponent; it is not a permittivity measurement.' },
      ],
      solution: `Inside a uniformly charged spherical shell, the contributions from the near and far parts of the shell cancel exactly \u2014 but only for an exponent of exactly 2. Any deviation leaves a residual interior field. Looking for a signal that theory says must be zero is enormously more sensitive than comparing two measured magnitudes, which is why this is called a null experiment. Cavendish used it in the 1770s and modern versions constrain the exponent to 2 within about one part in $10^{16}$.`,
    },
    {
      id: 'p4q5', type: 'mcq',
      prompt: `A point charge is brought near a large earthed metal plate. Coulomb's law applied to "the charge and the plate" gives no force, because the plate carries no net charge. In reality the charge is attracted. What has gone wrong?`,
      choices: [
        { text: `Coulomb\u2019s law fails for conductors`, why: 'Too broad. The law is fine; the way it was applied is not.' },
        { text: `The plate acquires an induced surface charge distribution, which is not a point charge and does not have zero effect even with zero total charge`, correct: true, why: 'Correct. Zero net charge does not mean zero charge everywhere. The induced distribution is what exerts the force, and the method of images is the standard way to handle it.' },
        { text: `Earthing the plate makes the force magnetic rather than electric`, why: 'Nothing is moving; no magnetic force arises.' },
        { text: `The force exists but is gravitational`, why: 'Gravitational forces at these masses are some forty orders of magnitude too small.' },
      ],
      solution: `The error is applying a point-charge formula to an extended, polarisable object. The plate's free electrons redistribute: the surface nearest the charge acquires opposite charge, the rest is pushed away (to earth, in this case). The net charge is zero but the *distribution* is not uniform, and it is the distribution that produces the force. The method of images replaces the plate with a single fictitious charge of opposite sign at the mirror position, which reproduces the correct field in the region of interest.`,
    },
  ],

  problems: [
    {
      id: 'p4p1', level: 1,
      statement: `Two identical conducting spheres carry charges of $+8.0\\ \\text{nC}$ and $+2.0\\ \\text{nC}$ and are held $12\\ \\text{cm}$ apart. They are briefly touched together and then returned to their original positions.

Find the force between them before and after contact, and explain the direction of the change.`,
      solution: `**Before contact.** $F = k q_1 q_2 / r^2 = 8.9875\\times10^{9}\\times(8\\times10^{-9})(2\\times10^{-9})/(0.12)^2$. The numerator is $1.438\\times10^{-7}$ and $r^2 = 0.0144$, giving $F = 9.99\\times10^{-6}\\ \\text{N} \\approx 10.0\\ \\mu\\text{N}$.

**After contact.** The spheres are identical, so by symmetry the total charge divides equally. Total charge is $+10\\ \\text{nC}$, so each carries $+5\\ \\text{nC}$.

$F = 8.9875\\times10^{9}\\times(5\\times10^{-9})^2/(0.12)^2 = 2.247\\times10^{-7}/0.0144 = 1.56\\times10^{-5}\\ \\text{N} \\approx 15.6\\ \\mu\\text{N}$.

**Why it increases.** The product $q_1q_2$ is maximised, for a fixed sum, when the charges are equal — the arithmetic-mean-versus-geometric-mean result. Contact between identical conductors always equalises charge and therefore always maximises the force for that total. Here the product rises from 16 to 25 in units of $\\text{nC}^2$, a factor of 1.5625, which is exactly the ratio of the forces.`,
      answer: `$10.0\\ \\mu\\text{N}$ before, $15.6\\ \\mu\\text{N}$ after — an increase by a factor of 1.56.`,
    },
    {
      id: 'p4p2', level: 2,
      statement: `A charge $+q$ sits at $x=0$ and a charge $+4q$ sits at $x=d$.

Find the position on the $x$ axis where a third charge would experience zero net force. Does your answer depend on the sign or size of the third charge? Is the equilibrium stable?`,
      solution: `**Where it must be.** Between the charges, the two forces oppose each other; outside the pair, both push the same way (for a positive test charge) or both pull the same way (for a negative one). So the null must lie between them, at some $0 < x < d$.

**Set the magnitudes equal.** For a test charge $Q$ at position $x$:

$$\\frac{kqQ}{x^2} = \\frac{k(4q)Q}{(d-x)^2}$$

$Q$, $k$ and $q$ cancel — which already answers the second question. Rearranging:

$$(d-x)^2 = 4x^2 \;\\Rightarrow\; d-x = 2x \;\\Rightarrow\; x = d/3$$

taking the positive root, since $x$ must lie between 0 and $d$.

**Independence of the test charge.** Because $Q$ cancelled, the null position depends only on the source charges and their separation. This is exactly the statement that the *field* vanishes there — a property of the configuration, not of what you put into it.

**Stability.** This is the interesting part, and the answer is no. Consider a positive test charge displaced slightly towards the smaller charge at the origin: the repulsion from that charge grows as $1/x^2$ while the repulsion from $4q$ weakens, so the net force pushes it further towards the origin. The equilibrium is unstable along $x$. Displace it perpendicular to the axis instead and both forces acquire components pushing it away from the axis — unstable there too. This is a specific case of Earnshaw's theorem: no arrangement of fixed charges can hold another charge in stable static equilibrium, because the potential in a charge-free region has no local minimum. It is the reason ion traps must use time-varying or magnetic fields.`,
      answer: `$x = d/3$, independent of the third charge entirely; the equilibrium is unstable in every direction (Earnshaw's theorem).`,
    },
    {
      id: 'p4p3', level: 3,
      statement: `A spherical electrode of radius $R$ is raised to potential $V$ relative to distant earth, in air whose breakdown field is $E_{\\text{max}} = 3\\ \\text{MV/m}$.

Show that the field is strongest at the surface and derive the smallest radius that avoids breakdown at $V = 50\\ \\text{kV}$. Then explain why a real 50 kV terminal is built much larger than your answer, and why a burr or a speck of dust on it matters so much.`,
      solution: `**Field and potential of a sphere.** Outside a uniformly charged sphere of total charge $Q$, the field and potential are those of a point charge at its centre:

$$E(r) = \\frac{Q}{4\\pi\\varepsilon_0 r^2}, \\qquad V(r) = \\frac{Q}{4\\pi\\varepsilon_0 r}$$

Dividing one by the other eliminates the charge, which we never know directly:

$$E(r) = \\frac{V(r)}{r}$$

Since $E \\propto 1/r^2$ decreases monotonically outward, and the field inside the conductor is zero, the maximum is at the surface:

$$E_{\\text{surf}} = \\frac{V}{R}$$

**Minimum radius.** Requiring $E_{\\text{surf}} \\le E_{\\text{max}}$:

$$R \\ge \\frac{V}{E_{\\text{max}}} = \\frac{50\\times10^{3}}{3\\times10^{6}} = 1.67\\times10^{-2}\\ \\text{m} \\approx 17\\ \\text{mm}$$

**Why real hardware is bigger.** Several reasons compound, and all of them push the same way:

- *Corona starts below breakdown.* Partial discharge in air begins at a lower field than full breakdown, and corona erodes surfaces, generates ozone and radio interference, and causes loss. Designers target a working field well below 3 MV/m.
- *The 3 MV/m figure is for clean, dry, uniform-field air at standard conditions.* Humidity, altitude and pollution all reduce it. Altitude matters a great deal: lower density means a lower breakdown field.
- *Nothing is spherical.* Supports, bushings, flanges and the proximity of earthed objects all distort the field upwards.
- *Transients.* Switching and lightning impulses impose voltages far above the nominal value, and insulation coordination is designed against those, not against 50 kV.
- *Ageing and contamination* degrade surfaces over the life of the equipment.

A typical safety factor of three to five on field gives a radius of 50 to 85 mm, which matches what real 50 kV terminals look like.

**Why a burr matters.** The relation $E = V/R$ is local in the radius of curvature, not in the size of the object. A 0.1 mm burr on the surface sits at a local radius some 170 times smaller than a 17 mm sphere, so the local field is enhanced by a comparable factor — tens of megavolts per metre, far beyond breakdown. Discharge therefore starts at the defect, at a terminal voltage far below the design value. This is why high-voltage hardware is polished, radiused and kept clean, and why a fingerprint or a scratch is a genuine fault rather than a cosmetic one.`,
      answer: `$E_{\\text{surf}} = V/R$, maximum at the surface; $R \\ge 17\\ \\text{mm}$ in theory, 50–85 mm in practice. A small radius of curvature anywhere on the surface sets the local field, so defects dominate.`,
    },
  ],
}
