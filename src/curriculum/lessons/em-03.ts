import type { WrittenLesson } from './index'

export const em03: WrittenLesson = {
  id: 'em-03',
  story: 'A coil in air makes a feeble field. Wrap it round a ring of iron and the same current drives a thousand times more flux \u2014 until a thin slice of air in the path takes most of it back. Designing transformers, inductors and machines is, more than anything, the art of managing that slice of air.',
  sections: [
    {
      stage: 'history',
      title: 'The Hopkinsons and the magnetic circuit',
      blocks: [
        { kind: 'prose', text: `Early dynamo builders designed their field magnets by trial and error, and machines of similar size differed several-fold in output. In 1873 Henry Rowland, then a young American physicist, pointed out that flux in an iron ring behaves like current in a conductor: an analogue of Ohm's law applies, with the "magnetising force" of the winding driving flux against the opposition of the iron.

John Hopkinson and his brother Edward turned the analogy into a design method. Their 1886 paper on dynamo-electric machinery treated the field magnet, pole pieces, air gap and armature as a series circuit of magnetic "resistances", each computed from its length, area and the measured magnetic properties of its material. Using it, they redesigned Edison's dynamos and nearly doubled their output from the same iron. Gisbert Kapp developed the same approach independently. Oliver Heaviside named the magnetic resistance **reluctance** in 1888.

The magnetic circuit remains the first tool for sizing every transformer core, inductor, relay and machine \u2014 refined today by finite-element field solvers, but still the method that tells an engineer what the answer should roughly be.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why a circuit model for flux',
      blocks: [
        { kind: 'prose', text: `[[em-02|Ampère's law]] gives the field of a coil in air, but almost every practical magnetic device puts iron in the path, because iron multiplies the flux for a given current by its relative permeability \u2014 thousands of times. The flux then follows the iron, much as current follows copper.

That makes the field problem look like a circuit problem: a source (the ampere-turns of the winding) driving a flow (flux) round a closed path made of segments in series and parallel, each with an opposition that depends on its geometry and material. All the tools of [[circ-03|series and parallel networks]] and [[circ-05|mesh analysis]] then apply.

With it you can answer the design questions directly: how many turns for a given flux, how much current to magnetise a transformer, what inductance a coil will have, where a core will saturate, and how much the air gap matters.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Flux, magnetomotive force and reluctance',
      blocks: [
        { kind: 'prose', text: `**Flux** $\\Phi$ is the total magnetic field passing through a surface: $B$ times area for a uniform field, in webers. In a core of cross-section $A$ carrying uniform flux density $B$, $\\Phi = BA$. Since magnetic field lines never start or end, flux is continuous round a closed core, just as current is continuous round a series circuit.

**Magnetomotive force (MMF)** is what drives the flux: $N$ turns carrying $I$ amperes provide $NI$ ampere-turns. By Ampère's law, the circulation of $H$ around the core equals $NI$.

**Reluctance** relates the two. For a uniform segment of length $l$, area $A$ and permeability $\\mu$, the field strength is $H = B/\\mu = \\Phi/(\\mu A)$, and its contribution to the circulation is $Hl$. So each segment "drops" an MMF of $\\Phi \\cdot l/(\\mu A)$:

$$\\mathcal{R} = \\frac{l}{\\mu A}$$

Ampère's law around the loop then reads: $NI = \\Phi(\\mathcal{R}_1 + \\mathcal{R}_2 + \\cdots)$ \u2014 Ohm's law and KVL for magnetism.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'The thin slice of air',
      blocks: [
        { kind: 'prose', text: `Compare two segments of the same core: 300 mm of iron with $\\mu_r = 4000$, and a 1 mm air gap. Reluctance is length divided by permeability, so the iron's is like 300/4000 = 0.075 mm of air. The one-millimetre gap has more than thirteen times the reluctance of the entire iron path.

That is the central fact of magnetic design: **an air gap dominates the circuit**. With a gap, the flux is set almost entirely by the gap and the ampere-turns, and hardly at all by the iron's exact permeability \u2014 which is variable, temperature dependent and non-linear. Engineers use this deliberately:

- **Inductors** are given an air gap so that their inductance is stable and so that they can store energy without saturating.
- **Transformers** are built with gaps as small as possible (interleaved laminations) so that very little current is needed to magnetise them.
- **Motors** need a gap for the rotor to turn, and keep it as small as mechanically possible \u2014 often under a millimetre \u2014 because the gap consumes most of the field winding's ampere-turns.` },
        { kind: 'table',
          caption: 'The magnetic\u2013electric analogy.',
          head: ['Magnetic', 'Electric'],
          rows: [
            ['MMF $NI$ (A-turns)', 'EMF $V$ (V)'],
            ['Flux $\\Phi$ (Wb)', 'Current $I$ (A)'],
            ['Reluctance $\\mathcal{R} = l/\\mu A$ (A/Wb)', 'Resistance $R = l/\\sigma A$ (\u03a9)'],
            ['Permeability $\\mu$', 'Conductivity $\\sigma$'],
            ['Flux density $B$ (T)', 'Current density $J$ (A/m\u00b2)'],
          ] },
      ],
    },
    {
      stage: 'physics',
      title: 'Where the analogy holds and where it bends',
      blocks: [
        { kind: 'prose', text: `The analogy is exact in form but differs from electric circuits in three important ways.

**Insulation is poor.** Copper's conductivity is about $10^{20}$ times that of good insulation, so current stays in wires. Iron's permeability is only about $10^3$\u2013$10^4$ times that of air, so some flux always leaks through the air around the core. This **leakage flux** links some windings but not others, and appears in transformer models as leakage inductance.

**Fringing.** At an air gap, flux bulges outward, so the effective gap area is larger than the core face. A common correction adds the gap length to each dimension of the face.

**Non-linearity.** Iron's permeability is not constant: as $B$ rises towards about 1.5\u20132 T, the iron **saturates** and $\\mu$ falls steeply towards $\\mu_0$. Reluctance then depends on flux, and the circuit is non-linear. Below saturation, linear analysis is a good approximation; near it, the material's $B$\u2013$H$ curve must be used ([[em-09|magnetic materials]]).

**Inductance from reluctance.** A coil of $N$ turns on a magnetic circuit of reluctance $\\mathcal{R}$ links flux $N\\Phi = N^2I/\\mathcal{R}$, so its inductance is $L = N^2/\\mathcal{R}$. Inductance grows with the square of the turns and is set mainly by the gap. Magnetic energy, $\\tfrac12 LI^2$, is stored where the reluctance is: overwhelmingly in the gap.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The magnetic circuit equations',
      blocks: [
        { kind: 'equation',
          tex: 'NI = \\Phi \\sum_k \\mathcal{R}_k, \\qquad \\mathcal{R}_k = \\frac{l_k}{\\mu_k A_k}',
          name: 'Ohm\u2019s law for magnetic circuits',
          meaning: `The MMF of the winding equals the flux times the total series reluctance. It is Ampère\u2019s circuital law applied round the core, with $H = B/\\mu$ in each segment.`,
          symbols: [
            { sym: 'NI', desc: 'magnetomotive force', unit: 'A (ampere-turns)' },
            { sym: '\\Phi', desc: 'magnetic flux', unit: 'Wb' },
            { sym: '\\mathcal{R}', desc: 'reluctance', unit: 'A/Wb' },
          ] },
        { kind: 'equation',
          tex: 'L = \\frac{N^2}{\\mathcal{R}} \\approx \\frac{\\mu_0 N^2 A}{g}\\ \\ (\\text{gap-dominated})',
          name: 'Inductance from a magnetic circuit',
          meaning: `Inductance is the square of the turns divided by the reluctance. When the gap dominates, it depends only on the turns, the core area and the gap length \u2014 not on the uncertain permeability of the iron.`,
          symbols: [
            { sym: 'g', desc: 'air-gap length', unit: 'm' },
            { sym: 'A', desc: 'core cross-section at the gap', unit: 'm\u00b2' },
          ] },
        { kind: 'equation',
          tex: 'w = \\frac{B^2}{2\\mu}',
          name: 'Magnetic energy density',
          meaning: `Energy stored per cubic metre of field. For the same flux density, air stores $\\mu_r$ times more energy per unit volume than iron does. That is why energy in an inductor resides in its gap, and why the gap volume sets how much energy an inductor can store before the core saturates.`,
          symbols: [{ sym: 'w', desc: 'energy density', unit: 'J/m\u00b3' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A gapped core',
      blocks: [
        { kind: 'example',
          title: 'Iron ring with a 1 mm gap',
          given: `An iron core with mean path 0.30 m, cross-section 4.0 cm\u00b2, $\\mu_r = 4000$, and an air gap of 1.0 mm. A 200-turn winding carries 2.0 A. Ignore fringing and leakage.`,
          find: `The reluctances, the flux and flux density, and the inductance.`,
          steps: [
            { text: `**Iron reluctance:**`, tex: '\\mathcal{R}_{\\text{Fe}} = \\frac{0.30}{4000\\times4\\pi\\times10^{-7}\\times4\\times10^{-4}} = 1.49\\times10^{5}\\ \\mathrm{A/Wb}' },
            { text: `**Gap reluctance:**`, tex: '\\mathcal{R}_g = \\frac{10^{-3}}{4\\pi\\times10^{-7}\\times4\\times10^{-4}} = 1.99\\times10^{6}\\ \\mathrm{A/Wb}' },
            { text: `**Flux and flux density:**`, tex: '\\Phi = \\frac{200\\times2}{2.14\\times10^{6}} = 1.87\\times10^{-4}\\ \\mathrm{Wb}, \\quad B = \\frac{\\Phi}{A} = 0.47\\ \\mathrm{T}' },
            { text: `**Inductance:**`, tex: 'L = \\frac{N^2}{\\mathcal{R}} = \\frac{200^2}{2.14\\times10^{6}} = 18.7\\ \\mathrm{mH}' },
          ],
          answer: `The 1 mm gap has 93 % of the total reluctance. Flux 0.187 mWb, flux density 0.47 T, inductance 18.7 mH.`,
          check: `Without the gap, the inductance would be $40\\,000/1.49\\times10^{5} = 268$ mH \u2014 fourteen times more \u2014 but it would depend directly on the iron\u2019s permeability, which can vary by \u00b125 % between batches and falls as the core approaches saturation. With the gap, a 25 % change in $\\mu_r$ changes the inductance by under 2 %.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Magnetic circuits in practice',
      blocks: [
        { kind: 'prose', text: `**Transformers.** Cores of thin, insulated grain-oriented silicon-steel laminations with joints interleaved to minimise effective gaps; designed to run at 1.5\u20131.7 T peak at rated voltage. The magnetic circuit gives the magnetising current.

**Inductors and chokes.** Gapped ferrite or laminated cores, or powdered-iron cores with a "distributed gap" of insulated particles, in converters, filters and power-factor correction stages.

**Electrical machines.** Stator and rotor laminations with an air gap. The magnetic circuit gives the field-winding ampere-turns needed for the air-gap flux, which sets the torque and EMF.

**Relays, contactors and solenoid actuators.** The force on the armature depends on the flux in the gap, and the gap changes as the armature closes \u2014 which is why such devices pull in with a rising force.

**Sensors.** Current transformers, Hall-effect sensors in gapped cores ([[em-01|the Lorentz force]]), proximity and position sensors.

**Permanent-magnet circuits.** In motors and loudspeakers, a magnet drives flux through iron and a gap; the magnet acts like a source with internal reluctance.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing with gaps and limits',
      blocks: [
        { kind: 'prose', text: `**Choose B first.** Pick the operating flux density below saturation for the material: about 1.5\u20131.7 T for silicon steel in transformers, 0.2\u20130.35 T for ferrite at high frequency (limited by losses as well as saturation). Then size the core area for the required flux.

**Gap for energy.** An inductor must store $\\tfrac12 LI_{\\text{pk}}^2$. At a maximum flux density $B_{\\max}$, the gap volume must be at least $\\tfrac12 LI^2 / (B_{\\max}^2/2\\mu_0)$. If the resulting gap is too long, the core is too small (Problem 3).

**Fringing and gap placement.** Large gaps fringe, heating nearby winding turns through eddy currents. Distributing the gap (several small gaps, or powdered cores) reduces this.

**Leakage.** Transformer windings are interleaved or wound concentrically to reduce leakage inductance; in some designs (welding transformers, resonant converters, some LED drivers) leakage is enlarged deliberately to limit current or form a resonant tank.

**Joints matter.** In transformer cores, the small gaps at lamination joints dominate the magnetising current; step-lap joints reduce it.

**Check saturation at the worst case.** Peak current, highest temperature (ferrite saturation flux falls with temperature), and any DC component. A saturated inductor's inductance collapses and current rises steeply.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What the circuit model misses',
      blocks: [
        { kind: 'prose', text: `**Non-uniform fields.** Real cores have corners, varying cross-sections and non-uniform flux distribution; the "mean path length" is an approximation.

**Leakage and fringing** are not part of the simple series model and can be significant, especially with large gaps.

**Non-linearity and hysteresis.** Permeability depends on flux and history; the linear model fails near saturation, and does not describe losses ([[em-09|hysteresis and core loss]]).

**Eddy currents.** At AC, induced currents in the iron oppose the flux and push it towards the surface of each lamination. The DC magnetic circuit overestimates the effective area at high frequency.

**Numerical solvers.** For machines and complex geometries, finite-element analysis is now standard. The magnetic circuit remains the way to get the first design and to judge whether a computed result is plausible.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'e3q1', type: 'numeric',
      prompt: `What is the reluctance of a 0.50 mm air gap with a cross-section of 2.0 cm\u00b2, in units of $10^6$ A/Wb?`,
      answer: 1.99, unit: '\u00d710\u2076 A/Wb', tolerance: 0.02,
      solution: `$\\mathcal{R} = g/(\\mu_0 A) = 5\\times10^{-4}/(4\\pi\\times10^{-7} \\times 2\\times10^{-4}) = 5\\times10^{-4}/2.513\\times10^{-10} = 1.99\\times10^{6}$ A/Wb.`,
      hint: `$\\mathcal{R} = l/(\\mu_0 A)$ for air.`,
    },
    {
      id: 'e3q2', type: 'mcq',
      prompt: `Why do power inductors usually have an air gap in their core?`,
      choices: [
        { text: `To increase their inductance`, why: 'A gap decreases inductance for the same turns.' },
        { text: `To store energy without saturating and to make the inductance insensitive to the iron\u2019s permeability`, correct: true, why: 'Correct.' },
        { text: `To cool the core`, why: 'Cooling is not the purpose.' },
        { text: `To reduce the number of turns`, why: 'A gap requires more turns for the same inductance.' },
      ],
      solution: `Without a gap, a small current drives the core to saturation, and the inductance depends on a variable permeability. The gap raises the reluctance, so more ampere-turns are needed for the same flux \u2014 meaning the inductor carries much more current before saturating \u2014 and stores the energy in the gap. The inductance becomes set by geometry rather than material.`,
    },
    {
      id: 'e3q3', type: 'mcq',
      prompt: `How does inductance scale with the number of turns on a given magnetic circuit?`,
      choices: [
        { text: `Linearly`, why: 'More turns both make more flux and link it more times.' },
        { text: `With the square`, correct: true, why: 'Correct. $L = N^2/\\mathcal{R}$.' },
        { text: `It does not depend on turns`, why: 'It does, strongly.' },
        { text: `Inversely`, why: 'More turns increase inductance.' },
      ],
      solution: `Each extra turn adds MMF (more flux) and links that flux once more. Flux linkage is $N\\Phi = N \\cdot NI/\\mathcal{R}$, so $L = N^2/\\mathcal{R}$. Doubling the turns quadruples the inductance.`,
    },
    {
      id: 'e3q4', type: 'mcq',
      prompt: `Where is most of the magnetic energy stored in a gapped inductor?`,
      choices: [
        { text: `In the iron, because it carries the flux`, why: 'Energy density is $B^2/2\\mu$: much lower in iron.' },
        { text: `In the air gap`, correct: true, why: 'Correct. Same flux density, far lower permeability, far higher energy density.' },
        { text: `In the copper winding`, why: 'Copper dissipates energy; the magnetic energy is in the field.' },
        { text: `Equally in iron and gap`, why: 'The gap dominates, in proportion to reluctance.' },
      ],
      solution: `With the same flux density in iron and gap, the energy density $B^2/2\\mu$ is $\\mu_r$ times larger in the gap. Equivalently, energy divides in proportion to reluctance, and the gap has most of it. That is why the gap's volume decides an inductor's energy capability.`,
    },
    {
      id: 'e3q5', type: 'mcq',
      prompt: `Why can flux not be confined to a core as perfectly as current is confined to a wire?`,
      choices: [
        { text: `Because iron conducts electricity`, why: 'Electrical conductivity is irrelevant to flux confinement.' },
        { text: `Because iron\u2019s permeability exceeds air\u2019s by only about 10\u00b3\u201310\u2074, whereas copper\u2019s conductivity exceeds insulation\u2019s by about 10\u00b2\u2070`, correct: true, why: 'Correct.' },
        { text: `Because flux lines repel each other`, why: 'Not the reason.' },
        { text: `It can be confined perfectly`, why: 'Leakage flux always exists.' },
      ],
      solution: `The contrast between "conductor" and "insulator" is vastly larger for current than for flux. So some flux always leaks through the surrounding air, linking parts of windings unequally. This leakage is modelled as leakage inductance in transformers and machines, and it limits short-circuit currents \u2014 sometimes usefully.`,
    },
  ],

  problems: [
    {
      id: 'e3p1', level: 1,
      statement: `A transformer core (no gap) has mean path 0.60 m, cross-section 25 cm\u00b2 and $\\mu_r = 5000$. How many ampere-turns are needed for 1.5 T? With a 230-turn primary, what peak magnetising current is that?`,
      solution: `$H = B/(\\mu_r\\mu_0) = 1.5/(5000 \\times 4\\pi\\times10^{-7}) = 239$ A/m. MMF $= Hl = 239 \\times 0.60 = 143$ A-turns.

Peak magnetising current: $143/230 = 0.62$ A.

Small compared with a full-load current of tens of amperes, which is why transformers are efficient. In practice, joints and the non-linear B\u2013H curve near 1.5 T raise this somewhat, and the current is distorted (peaky) because of saturation effects.`,
      answer: `About 143 A-turns, so roughly 0.62 A peak with 230 turns.`,
    },
    {
      id: 'e3p2', level: 2,
      statement: `An inductor has 100 turns on a core with 4.0 cm\u00b2 cross-section and a 2.0 mm gap; the iron path is negligible in comparison. Find its inductance and the current at which the core reaches 1.2 T. What happens to these if the gap is halved?`,
      solution: `**Inductance:**

$$L = \\frac{\\mu_0 N^2 A}{g} = \\frac{4\\pi\\times10^{-7} \\times 10^4 \\times 4\\times10^{-4}}{2\\times10^{-3}} = 2.51\\ \\text{mH}$$

**Current for 1.2 T:** $B = \\mu_0 NI/g$, so

$$I = \\frac{Bg}{\\mu_0 N} = \\frac{1.2 \\times 2\\times10^{-3}}{4\\pi\\times10^{-7} \\times 100} = 19.1\\ \\text{A}$$

**Energy at that point:** $\\tfrac12 \\times 2.51\\times10^{-3} \\times 19.1^2 = 0.46$ J.

**Gap halved to 1 mm:** inductance doubles to 5.03 mH, but the saturation current halves to 9.5 A, and the stored energy at saturation halves to 0.23 J.

The trade-off is fundamental: for a given core and turns, a bigger gap gives less inductance but more current capacity and more energy. Energy capacity is fixed by gap volume and the allowed flux density.`,
      answer: `2.51 mH, saturating (1.2 T) at 19.1 A, storing 0.46 J. Halving the gap: 5.03 mH but only 9.5 A and 0.23 J.`,
    },
    {
      id: 'e3p3', level: 3,
      statement: `You need a 1.0 mH inductor carrying 20 A peak, using a ferrite core limited to 0.30 T. A first attempt uses a core with 2.0 cm\u00b2 centre-leg area.

Find the turns and gap required, show why the design is impractical, and use the energy argument to choose a better core area. Then compute the turns and gap for that core, and list the remaining checks.`,
      solution: `**First attempt, $A = 2$ cm\u00b2.**

Turns, from $L I_{\\text{pk}} = N B_{\\max} A$ (flux linkage at peak current):

$$N = \\frac{LI}{B A} = \\frac{10^{-3} \\times 20}{0.30 \\times 2\\times10^{-4}} = 333$$

Gap, from $L = \\mu_0 N^2 A/g$:

$$g = \\frac{\\mu_0 N^2 A}{L} = \\frac{4\\pi\\times10^{-7} \\times 111\\,000 \\times 2\\times10^{-4}}{10^{-3}} = 27.9\\ \\text{mm}$$

A 28 mm gap in a core whose centre leg is 14 mm across is absurd: fringing would be enormous, the flux would not stay in the core, and 333 turns would not fit the window.

**Energy argument.** The inductor must store $W = \\tfrac12 LI^2 = \\tfrac12 \\times 10^{-3} \\times 400 = 0.20$ J. At 0.30 T, air stores

$$w = \\frac{B^2}{2\\mu_0} = \\frac{0.09}{2.513\\times10^{-6}} = 35.8\\ \\text{kJ/m}^3$$

So the gap volume must be at least $0.20/35\\,800 = 5.6$ cm\u00b3. Whatever the area, $A \\times g \\ge 5.6$ cm\u00b3. With 2 cm\u00b2, $g \\ge 28$ mm \u2014 as found. For a sensible gap of a few millimetres, the area must be around 10 cm\u00b2 or more.

**Better core, $A = 10$ cm\u00b2.**

$$N = \\frac{10^{-3} \\times 20}{0.30 \\times 10^{-3}} = 67, \\qquad g = \\frac{4\\pi\\times10^{-7} \\times 4489 \\times 10^{-3}}{10^{-3}} = 5.6\\ \\text{mm}$$

Still a substantial gap; splitting it (for example 2.8 mm in each of two legs, or using a distributed-gap powder core) reduces fringing losses.

**Remaining checks.**
- *Window fit and copper loss:* 67 turns of a conductor sized for the RMS current must fit the window; compute $I_{\\text{rms}}^2R$.
- *Fringing correction:* the effective gap area is larger than the leg, so the actual inductance is somewhat higher; adjust the gap.
- *Core loss* at the ripple frequency and flux swing (ferrite losses depend strongly on frequency and $\\Delta B$).
- *Temperature:* ferrite saturation flux falls as it warms; check 0.30 T is safe at the maximum operating temperature.
- *AC winding losses* from fringing fields near the gap and from skin and proximity effects.

**The lesson.** Energy storage sets core size. Turns and gap are adjustments within that size, not substitutes for it.`,
      answer: `With 2 cm\u00b2: 333 turns and a 28 mm gap \u2014 impractical. The 0.2 J requires \u22655.6 cm\u00b3 of gap at 0.3 T, so use ~10 cm\u00b2: 67 turns, ~5.6 mm gap (preferably split or distributed). Then check window fit, copper and core loss, fringing and temperature.`,
    },
  ],
}
