import type { WrittenLesson } from './index'

export const org06: WrittenLesson = {
  id: 'org-06',
  story: 'Twenty years after the pile, during a lecture, a compass needle twitches when it should not. Within five years there is an electromagnet lifting its own weight in iron, and within twenty a telegraph line across England.',
  sections: [
    {
      stage: 'history',
      title: 'April 1820: a needle moves sideways',
      blocks: [
        { kind: 'prose', text: `Hans Christian Ørsted, professor at Copenhagen, had suspected a connection between electricity and magnetism for years. So had many others — the suspicion was old, and so was the failure to demonstrate it.

During a lecture in April 1820 he placed a compass needle near a wire connected to a voltaic pile. The needle moved. Not towards the wire, and not away from it, but *sideways* — setting itself at right angles to the wire.

That orientation is why twenty years had passed since the pile without anyone finding this. Everybody was looking for an attraction or a repulsion along the line between wire and magnet, by analogy with every other force then known. The magnetic effect of a current does not behave that way: the field circles the wire, so the needle turns to lie along a circle around it. Put the needle in the wrong place and you see a weak, confusing twitch; put it in the right place and the effect is unmistakable.

Ørsted spent three months confirming it before publishing a short Latin pamphlet in July 1820. Copies reached Paris within weeks.` },
        { kind: 'callout', tone: 'history', title: 'What happened next, and how fast', text: `The pamphlet reached the Acad\u00e9mie des Sciences in September 1820. Within a week Amp\u00e8re had shown that two parallel current-carrying wires attract or repel each other, with no magnet present at all \u2014 establishing that the fundamental interaction is between currents. Within weeks Biot and Savart had the law for the field around a wire. Within months Amp\u00e8re had shown that a coil behaves like a bar magnet, and proposed that *all* magnetism is ultimately due to circulating currents \u2014 which, in the form of electron orbital and spin moments, is correct. Also in 1820 Schweigger wound a wire many times around a pivoted needle to multiply the effect, producing the galvanometer. One observation, one season, an entire field.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why this was the discovery that mattered',
      blocks: [
        { kind: 'prose', text: `[[org-05|The pile]] had given a continuous current, and for twenty years almost the only thing anyone could do with it was chemistry. Electrolysis is genuinely important, but it is not a technology that reshapes a society.

What was missing was a way to turn electricity into *action at a distance*: something that moves, at the far end of a wire, in response to a current at this end.

Ørsted's discovery supplies exactly that, and it supplies it in the most useful possible form. A current produces a magnetic field; a magnetic field exerts a force on iron and on other currents. So a current here produces a force there, through a wire of any length.

Everything follows: the telegraph, the relay, the electric bell, the motor, the loudspeaker, the solenoid valve, the contactor, the disc drive. Every one is a current producing a mechanical force. And since [[org-07|the effect runs backwards]], so is every generator.

It is not an exaggeration to say that this single observation is the mechanism underlying most of electrical engineering.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'From a twitching needle to a magnet that lifts a tonne',
      blocks: [
        { kind: 'prose', text: `**Schweigger's multiplier, 1820.** Wind the wire several times around the needle instead of passing it once. Each turn contributes, so the deflection multiplies. This is the galvanometer, and it was the only sensitive current-measuring instrument for a century.

**Ampère, 1820–27.** The deepest contribution of the period. He showed forces exist between currents with no magnets involved; derived the force law; showed a current-carrying coil — a solenoid — is equivalent to a bar magnet; and argued that magnetism in matter is caused by circulating currents at the atomic scale. He also gave us the words *electrodynamics* and *current*. Maxwell later called him the Newton of electricity, with some justification.

**Sturgeon, 1825.** William Sturgeon bent a bar of soft iron into a horseshoe, varnished it, and wound eighteen turns of bare copper wire loosely around it. Energised from a single cell, the seven-ounce magnet lifted nine pounds of iron — about twenty times its own weight. It is the first electromagnet, and the first demonstration that iron multiplies the effect enormously.

**Henry, 1830–31.** Joseph Henry made one change that looks trivial and is not: he insulated the wire, wrapping it in silk thread. Sturgeon had used bare wire on varnished iron, so the turns could not touch each other and had to be spaced out — which limits you to a few turns. Insulated wire can be wound in tight, multiple layers, hundreds of turns deep.

Since the magnetomotive force is the product of current and turns, Henry's magnets were dramatically stronger. One built for Yale lifted over 2000 pounds — about a tonne — from a battery that would have been unremarkable in any laboratory.` },
        { kind: 'callout', tone: 'intuition', title: 'The insight that is worth more than it looks', text: `Sturgeon had the idea; Henry had the *engineering*. The difference between an 18-turn and a 400-turn winding is not cleverness about magnetism \u2014 it is realising that the limiting factor is insulation, and solving that instead. A very large proportion of real engineering advances have this shape: the physics was understood, and somebody noticed which mundane constraint was actually binding.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Why the field goes round the wire',
      blocks: [
        { kind: 'prose', text: `Hold a wire vertically with current flowing upward. The magnetic field does not point towards the wire, or away from it. It circles it, like the ripples around a stick in water seen from above.

The right-hand rule makes it memorable: point the thumb of your right hand along the conventional current, and your fingers curl in the direction of the field.

Two consequences follow immediately, and both are practical.

**A compass near a wire sets itself tangentially**, perpendicular to the wire — which is Ørsted's observation, and the reason the effect was missed for twenty years.

**Coiling the wire concentrates the field.** Wind the wire into a loop and the circular fields of every part of the loop reinforce each other through the middle. Stack many loops into a solenoid and the field inside becomes strong and nearly uniform, with a north and a south end. A solenoid is a bar magnet you can switch off.

The last point is Ampère's great insight run in reverse. He looked at a solenoid behaving like a magnet and concluded that a magnet must contain circulating currents. He was right: the magnetism of iron comes from electron spin and orbital motion — circulating charge, at the atomic scale.` },
        { kind: 'figure', figure: 'oersted-needle', caption: 'The arrangement that works. The field circles the wire, so a needle placed beside it \u2014 not in line with it \u2014 turns to lie along that circle. Reverse the current and the needle reverses.' },
      ],
    },
    {
      stage: 'physics',
      title: 'Why iron multiplies the effect by a thousand',
      blocks: [
        { kind: 'prose', text: `A coil in air produces a modest field. Put an iron core inside it and the field in the core may be a thousand times larger for the same current. Sturgeon's horseshoe is doing nearly all the work; the winding is only telling it what to do.

The reason is that iron is full of regions — magnetic domains — in which the atomic magnetic moments are already aligned with each other. In unmagnetised iron, the domains point in different directions and cancel. Apply even a weak external field and the domains favourably aligned with it grow at the expense of the others, and the domains themselves rotate. The iron's own contribution then dwarfs the applied field.

The factor is the relative permeability $\\mu_r$: around 200 for ordinary steel, several thousand for soft iron, and tens of thousands for specialised alloys such as mumetal.

Three practical consequences come straight out of this picture, and all three recur throughout the curriculum.

**Saturation.** Once essentially every domain is aligned, there is nothing left to recruit. Beyond about 1.6 to 2.0 T in silicon steel, additional current produces almost no additional flux, and the core behaves like air. Everything from transformer design to inrush current depends on this limit.

**Hysteresis.** Domain walls do not move back freely. Cycle the field and the material traces a loop, dissipating energy on every cycle. This is one of the two loss mechanisms in every transformer and machine.

**Soft and hard materials.** Soft iron follows the applied field and releases it \u2014 what you want in an electromagnet or a core. Hard materials retain their magnetisation \u2014 what you want in a permanent magnet. The difference is the width of the hysteresis loop, and it is a material choice. Sturgeon's use of *soft* iron was essential: a hard material would have stayed magnetised when the current stopped.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The laws the decade produced',
      blocks: [
        { kind: 'equation',
          tex: 'B = \\frac{\\mu_0 I}{2\\pi r}',
          name: 'Field around a long straight wire',
          meaning: `The magnitude of the magnetic flux density at a distance $r$ from a long straight conductor carrying current $I$. It falls as $1/r$, not $1/r^2$ — because the source is a line, not a point. The direction is tangential, given by the right-hand rule. This is the quantitative statement of what Ørsted saw.`,
          symbols: [
            { sym: 'B', desc: 'magnetic flux density', unit: 'T' },
            { sym: '\\mu_0', desc: 'permeability of free space, 4\u03c0\u00d710\u207b\u2077', unit: 'H/m' },
            { sym: 'r', desc: 'perpendicular distance from the wire', unit: 'm' },
          ] },
        { kind: 'equation',
          tex: 'B = \\mu_0\\mu_r \\frac{NI}{\\ell} = \\mu \\frac{\\mathcal{F}}{\\ell}',
          name: 'Field inside a solenoid, and the magnetomotive force',
          meaning: `Inside a long solenoid the field is uniform and depends on the **ampere-turns per metre**, not on current alone. The product $NI$ is the magnetomotive force $\\mathcal{F}$ — the magnetic analogue of EMF — and it is the single most useful quantity in magnetic design. Henry's insight was that insulating the wire lets you raise $N$ by two orders of magnitude at the same current.`,
          symbols: [
            { sym: 'N', desc: 'number of turns', unit: '\u2014' },
            { sym: '\\ell', desc: 'magnetic path length', unit: 'm' },
            { sym: '\\mathcal{F}', desc: 'magnetomotive force, NI', unit: 'A-turns' },
          ] },
        { kind: 'equation',
          tex: 'F = BI\\ell \\sin\\theta',
          name: 'Force on a current in a field',
          meaning: `The other half of the relationship, and the one that makes motors possible. A conductor of length $\\ell$ carrying current $I$ across a field $B$ experiences a force perpendicular to both. Ørsted's needle feels this force; so does every rotor conductor in every machine in [[mach-03|School IV]].`,
          symbols: [{ sym: '\\theta', desc: 'angle between the conductor and the field', unit: '\u2014' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Designing a lifting magnet',
      blocks: [
        { kind: 'example',
          title: 'Sturgeon\u2019s magnet, and Henry\u2019s',
          given: `An iron core of relative permeability $\\mu_r = 2000$, magnetic path length $0.30\\ \\text{m}$, cross-section $4.0\\ \\text{cm}^2$. Sturgeon's version has $N = 18$ turns at $I = 3\\ \\text{A}$; Henry's has $N = 400$ turns at the same current.`,
          find: `The flux density in each, and the approximate lifting force, using $F \\approx B^2 A / (2\\mu_0)$ per pole face.`,
          steps: [
            { text: `**Sturgeon \u2014 magnetomotive force and field:**`,
              tex: '\\mathcal{F} = NI = 54\\ \\mathrm{A\\text{-}turns}, \\qquad B = \\frac{\\mu_0\\mu_r NI}{\\ell} = \\frac{4\\pi\\times10^{-7} \\times 2000 \\times 54}{0.30} = 0.452\\ \\mathrm{T}' },
            { text: `**Lifting force, two pole faces:**`,
              tex: 'F = 2 \\times \\frac{B^{2}A}{2\\mu_0} = \\frac{0.452^{2} \\times 4.0\\times10^{-4}}{4\\pi\\times10^{-7}} = 65\\ \\mathrm{N}' },
            { text: `**Henry \u2014 same current, 400 turns:**`,
              tex: '\\mathcal{F} = 1200\\ \\mathrm{A\\text{-}turns}, \\qquad B = \\frac{4\\pi\\times10^{-7} \\times 2000 \\times 1200}{0.30} = 10.1\\ \\mathrm{T}\\ (!)' },
            { text: `**That figure is impossible**, and the reason is instructive: the core saturates. Silicon steel cannot exceed roughly 1.8 T, beyond which $\\mu_r$ collapses towards 1. Recomputing at the saturation limit:`,
              tex: 'B_{\\text{actual}} \\approx 1.8\\ \\mathrm{T}, \\qquad F = \\frac{1.8^{2} \\times 4.0\\times10^{-4}}{4\\pi\\times10^{-7}} = 1030\\ \\mathrm{N}' },
          ],
          answer: `Sturgeon: $0.45\\ \\text{T}$ and about $65\\ \\text{N}$ — some 6.6 kg, consistent with his reported nine pounds from a smaller core. Henry: saturated at about $1.8\\ \\text{T}$, giving roughly $1030\\ \\text{N}$ — over 100 kg, a factor of sixteen from nothing but more turns.`,
          check: `The linear formula predicting 10 T is the single most useful error in this example. Any magnetic calculation that produces more than about 2 T in iron has left the linear region, and the answer is wrong. Always check the predicted flux density against the saturation limit of the material before trusting a result \u2014 this is the magnetic equivalent of checking that a calculated current does not exceed the fault level, and it catches a great many design errors. See [[em-09|magnetic materials and saturation]].` },
      ],
    },
    {
      stage: 'applications',
      title: 'What was built on this, starting immediately',
      blocks: [
        { kind: 'prose', text: `**The telegraph, 1837–44.** An electromagnet at the far end of a wire pulls an armature, which makes a mark or a click. Cooke and Wheatstone in Britain, Morse in America. This is the first electrical industry, and it exists entirely because of Ørsted's effect.

**The relay.** A small current controlling a large one. Originally invented to re-transmit a weakened telegraph signal, it became the basis of all switching and control — and, wired into logic configurations, of early computing.

**The electric bell, the solenoid valve, the contactor, the electromagnetic brake.** All the same device with different mechanics attached.

**Lifting magnets** in scrapyards and steelworks, directly descended from Sturgeon's horseshoe.

**The loudspeaker and the microphone.** A coil in a magnetic field, moving.

**Every motor.** A current in a field experiences a force; arrange the geometry so the force produces continuous rotation. See [[org-08|the motor]].

**Magnetic resonance imaging**, where superconducting solenoids produce fields of several tesla over a volume large enough to contain a person — Ampère's solenoid, scaled.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing with ampere-turns',
      blocks: [
        { kind: 'prose', text: `**Think in ampere-turns, not amperes.** The magnetomotive force is $NI$. If you need more field, you can raise the current — which costs $I^2R$ heating, going as the square — or raise the turns, which costs winding space and resistance in proportion. For a fixed window area and wire of a given gauge, more turns means thinner wire, so there is an optimum. This trade is the core of every transformer and machine design.

**The air gap dominates everything.** Iron has $\\mu_r$ of a few thousand; air has 1. A 1 mm gap in a 300 mm iron path contributes more reluctance than all the iron. This is why a lifting magnet must make clean, flat contact with the load, why a relay's armature is ground flat, and why machine designers fight for every tenth of a millimetre of air gap. In a magnetic circuit, the gap is usually the component.

**Check saturation before believing any number.** As the worked example shows, a linear calculation will cheerfully predict 10 T. If your answer exceeds about 1.8 T in silicon steel or 2.1 T in cobalt-iron, the core has saturated and the real answer is lower.

**Soft for electromagnets, hard for permanent magnets.** Soft iron releases its magnetisation when the current stops. Use a hard material and the magnet stays on — occasionally useful, usually a fault. Residual magnetism in nominally soft cores is also why a relay can stick, and why some designs include a small non-magnetic shim on the pole face.

**Inductance is the price of turns.** A many-turn coil is a large inductor, so it takes time to energise and produces a large voltage spike when de-energised. Every relay and solenoid needs a flyback path across it, as treated in [[circ-09|RC and RL transients]].

**The coil will cook itself if you let it.** Lifting magnets and solenoids are frequently rated for intermittent duty. The ampere-turns you can sustain are set by how much $I^2R$ the winding can dissipate at its insulation temperature, not by the magnetics.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What the electromagnet could not do',
      blocks: [
        { kind: 'prose', text: `**It consumes power continuously to hold a static load.** A permanent magnet holds a weight for nothing; an electromagnet dissipates $I^2R$ for as long as the load hangs there. The holding force does no work — the energy all becomes heat. This is why permanent-magnet machines have displaced wound-field ones wherever the magnets are affordable.

**It saturates.** There is a hard ceiling to the flux density iron can carry. Beyond it, more current is wasted, and the only way forward is more core area or a better alloy.

**It is slow.** A large inductance resists changes in its current, so a big electromagnet takes a noticeable time to energise and to release. For fast actuation, the inductance has to be deliberately kept low, or the drive voltage raised to force the current up quickly.

**It needs a current source, which in 1825 meant batteries.** Sturgeon's and Henry's magnets ran on piles, and the zinc economics of [[org-05|the pile]] made large-scale use hopeless. This is the same wall every application hit until generation existed.

**And the effect only works one way, so far.** Current produces magnetism. The obvious question — does magnetism produce current? — was asked immediately in 1820 and resisted answering for eleven years, because the answer turned out to require *change*. That is [[org-07|Faraday's ring and disc]], and it is the step that turns this chapter from a curiosity into an industry.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'o6q1', type: 'mcq',
      prompt: `Why did twenty years pass between the pile and Ørsted's discovery, even though many people were actively looking for a link between electricity and magnetism?`,
      choices: [
        { text: `Piles were too expensive for most researchers`, why: 'Piles were widely built and cheap to make; the apparatus was not the obstacle.' },
        { text: `The field circles the wire, so the needle deflects perpendicular to it \u2014 and everyone was looking for attraction along the line between them`, correct: true, why: 'Correct. The geometry is genuinely counter-intuitive, and searching in the expected direction produces nothing convincing.' },
        { text: `Compass needles of the period were not sensitive enough`, why: 'They were perfectly adequate. Ørsted used an ordinary one.' },
        { text: `The effect only works with alternating current`, why: 'It works with steady DC, which is what a pile produces.' },
      ],
      solution: `Every force known in 1800 acted along the line joining two bodies — gravity, electrostatic attraction, magnetic pole attraction. It was entirely reasonable to expect the same here, and to look for the wire to attract or repel the needle.

The magnetic field of a current does not behave that way. It circles the wire, so a needle placed beside the wire turns to lie *tangentially* — across the line joining them. Someone searching for an in-line attraction sees a small, confusing twitch and concludes there is nothing there.

This is a recurring pattern worth noticing: a result can hide for decades behind a reasonable but wrong assumption about the *form* the effect will take. Ørsted succeeded partly because he persisted and partly because his lecture arrangement happened to put the needle in the right place.`,
    },
    {
      id: 'o6q2', type: 'mcq',
      prompt: `Sturgeon's 1825 electromagnet used 18 turns of bare wire; Henry's 1831 version used hundreds of turns of silk-insulated wire at similar current. What made the difference?`,
      choices: [
        { text: `Henry used a stronger battery`, why: 'The current was comparable. The change was in the winding, not the supply.' },
        { text: `Insulated wire can be wound in many tight layers, so the ampere-turns rise by a factor of twenty or more at the same current`, correct: true, why: 'Correct. Magnetomotive force is $NI$, and insulation is what lets $N$ be large.' },
        { text: `Henry used a harder iron core`, why: 'Both used soft iron, and a harder core would be worse \u2014 it would stay magnetised.' },
        { text: `Henry\u2019s magnet was physically much larger`, why: 'Size helps with flux capacity, but the decisive change was the number of turns.' },
      ],
      solution: `The magnetomotive force driving a magnetic circuit is the product $NI$, measured in ampere-turns. Sturgeon's bare wire could not touch itself, so the turns had to be spaced along the core and their number was limited to a couple of dozen.

Silk insulation removes that constraint entirely: the wire can be wound tightly, layer upon layer. Henry's magnets reached several hundred turns, raising the ampere-turns by well over an order of magnitude from the same battery.

It is a good example of a physics-free advance. Henry did not understand magnetism better than Sturgeon; he identified which mundane constraint was binding — insulation — and removed it. A large share of real engineering progress has this shape.`,
    },
    {
      id: 'o6q3', type: 'numeric',
      prompt: `A solenoid of 650 turns is wound over a length of $0.26\\ \\text{m}$ on a core with $\\mu_r = 1500$, and carries $1.4\\ \\text{A}$. What is the flux density in the core, in tesla?`,
      answer: 6.6, unit: 'T', tolerance: 0.04,
      solution: `$$B = \\frac{\\mu_0\\mu_r NI}{\\ell} = \\frac{4\\pi\\times10^{-7} \\times 1500 \\times 650 \\times 1.4}{0.26}$$

$$B = \\frac{1.885\\times10^{-3} \\times 910}{0.26} = 6.6\\ \\text{T}$$

**And this answer should immediately worry you.** No ordinary ferromagnetic core reaches 6.6 T — silicon steel saturates at roughly 1.8 T, and the best cobalt-iron alloys at about 2.4 T. The linear formula has been applied outside its range.

What really happens: the core saturates at around 1.8 T, beyond which $\\mu_r$ collapses towards 1 and the extra ampere-turns produce almost no extra flux. The real flux density is about 1.8 T, the magnetising current becomes highly distorted, and the coil heats.

The habit this is meant to build: **always check a computed flux density against the saturation limit of the material.** Treat any result above about 2 T in iron as a signal that the linear model no longer applies, exactly as you would treat a computed efficiency above 100 %.`,
      hint: `Use $B = \\mu_0\\mu_r NI/\\ell$ — and then look hard at the number you get.`,
    },
    {
      id: 'o6q4', type: 'mcq',
      prompt: `A magnetic circuit has an iron path of $0.40\\ \\text{m}$ with $\\mu_r = 3000$, interrupted by a $1.0\\ \\text{mm}$ air gap. Which dominates the circuit's reluctance?`,
      choices: [
        { text: `The iron, because it is 400 times longer`, why: 'Length matters, but permeability matters more \u2014 by a factor of 3000 here.' },
        { text: `The air gap, by a factor of roughly seven`, correct: true, why: 'Correct. Reluctance is $\\ell/\\mu A$: the iron gives $0.40/3000 = 1.33\\times10^{-4}$ in those units, the gap $1.0\\times10^{-3}$ \u2014 about 7.5 times more.' },
        { text: `They contribute about equally`, why: 'Work the numbers: the gap wins clearly.' },
        { text: `Neither \u2014 reluctance depends only on cross-section`, why: 'Reluctance is $\\ell/(\\mu A)$, so it depends on length and permeability as well as area.' },
      ],
      solution: `Reluctance is $\\mathcal{R} = \\ell/(\\mu_0\\mu_r A)$. With the same cross-section throughout, compare $\\ell/\\mu_r$ for each part:

- Iron: $0.40 / 3000 = 1.33\\times10^{-4}$
- Air gap: $1.0\\times10^{-3} / 1 = 1.0\\times10^{-3}$

The millimetre of air contributes about **7.5 times** the reluctance of 400 mm of iron.

This is one of the most practically important facts in magnetic design. It explains why a lifting magnet must sit flat and clean on its load — a thin layer of rust or paint is an air gap; why relay armatures are ground flat; why the air gap of a rotating machine is made as small as mechanical tolerances permit; and why a deliberate gap is the standard way to make an inductor's value predictable, since the gap swamps variation in the iron's permeability.

In a magnetic circuit, the gap is usually the component that matters.`,
    },
    {
      id: 'o6q5', type: 'mcq',
      prompt: `Ampère proposed in the 1820s that all magnetism, including that of a lodestone, is ultimately caused by circulating electric currents. How does this stand today?`,
      choices: [
        { text: `Wrong \u2014 permanent magnetism is now known to be unrelated to currents`, why: 'The modern account traces it to electron orbital motion and spin, which are current-like.' },
        { text: `Essentially correct \u2014 magnetism in matter arises from electron orbital motion and spin, which are circulating charge at the atomic scale`, correct: true, why: 'Correct, with the qualification that spin is a quantum property without a literal classical orbit.' },
        { text: `Correct only for electromagnets, not for permanent magnets`, why: 'It applies to both; the difference is whether the alignment persists without an external field.' },
        { text: `Untestable, so neither right nor wrong`, why: 'It is thoroughly testable and has been extensively confirmed.' },
      ],
      solution: `Ampère reasoned backwards from his own discovery that a solenoid behaves exactly like a bar magnet: if a coil of current is indistinguishable from a magnet, perhaps a magnet simply *is* a collection of tiny current loops.

The modern account vindicates him, with one qualification. Atomic magnetic moments come from electron orbital angular momentum — genuinely a circulating charge — and from electron spin, which is an intrinsic quantum property with no classical orbit behind it, though it behaves as a magnetic moment in every respect that matters here. In iron, exchange interaction aligns neighbouring spins over whole domains, and the domains align under an applied field.

So Ampère's intuition was right about the deep structure: there are no separate "magnetic charges", only moving electric charge. This is precisely why $\\nabla\\cdot\\vec{B} = 0$ in [[em-07|Maxwell's equations]], and why Peregrinus could never break a magnet into isolated poles.`,
    },
  ],

  problems: [
    {
      id: 'o6p1', level: 1,
      statement: `A long straight busbar carries $800\\ \\text{A}$.

Find the magnetic flux density at $0.15\\ \\text{m}$ and at $1.5\\ \\text{m}$ from it. Compare both with the Earth's field of roughly $50\\ \\mu\\text{T}$, and comment on the implications for instruments mounted nearby.`,
      solution: `**At 0.15 m:**

$$B = \\frac{\\mu_0 I}{2\\pi r} = \\frac{4\\pi\\times10^{-7} \\times 800}{2\\pi \\times 0.15} = \\frac{2 \\times 10^{-7} \\times 800}{0.15} = 1.07\\times10^{-3}\\ \\text{T} = 1.07\\ \\text{mT}$$

**At 1.5 m:** the field falls as $1/r$, so simply a factor of ten lower:

$$B = 1.07\\times10^{-4}\\ \\text{T} = 107\\ \\mu\\text{T}$$

**Against the Earth's field (50 µT):**

- At 0.15 m: about **21 times** the Earth's field.
- At 1.5 m: still about **2.1 times** the Earth's field.

**Implications.**

A magnetic compass is useless anywhere near this busbar, and at 1.5 m it would still read mostly the busbar rather than north. This is why compasses on ships and aircraft require compensation, and why magnetic sensors must be sited with care in switchrooms.

More consequentially for instrumentation: Hall-effect current sensors, magnetic position encoders and fluxgate devices all measure a field, and a field of a millitesla from an adjacent conductor is a large error source. Mitigations are to increase distance (though the fall is only $1/r$, so distance is a weak lever), to use magnetic shielding of high-permeability alloy, or to use a differential sensing arrangement that cancels a uniform ambient field.

Note also that the $1/r$ dependence makes this harder than it looks. A point source would fall as $1/r^2$ and become negligible quickly. A long conductor does not, which is why magnetic interference from busbars and cable runs reaches much further than engineers expect. Running go and return conductors together is a far more effective cure than distance, because their fields then largely cancel.`,
      answer: `$1.07\\ \\text{mT}$ at 0.15 m and $107\\ \\mu\\text{T}$ at 1.5 m — 21× and 2.1× the Earth's field. Magnetic sensors nearby need shielding or differential arrangement, and running go and return together is more effective than separation.`,
    },
    {
      id: 'o6p2', level: 2,
      statement: `Design a relay coil to operate from $24\\ \\text{V}$ DC. The magnetic circuit needs $420\\ \\text{A-turns}$ to pull in. The available winding window is $180\\ \\text{mm}^2$, the mean turn length is $55\\ \\text{mm}$, and the coil may dissipate at most $2.0\\ \\text{W}$ continuously. Copper resistivity $1.72\\times10^{-8}\\ \\Omega\\text{m}$ at the expected operating temperature.

Determine a suitable number of turns and wire size, and verify every constraint. Then explain why the answer is not unique.`,
      solution: `**Set up the relations.** With $N$ turns of wire of cross-section $a$ and mean turn length $\\ell_t$:

$$R = \\frac{\\rho N \\ell_t}{a}, \\qquad I = \\frac{V}{R} = \\frac{V a}{\\rho N \\ell_t}, \\qquad NI = \\frac{V a}{\\rho \\ell_t}$$

**The key result: $N$ cancels from the ampere-turns.** The magnetomotive force depends only on the applied voltage, the wire cross-section and the mean turn length — not on how many turns you wind. Turns and current trade off exactly.

**Find the required conductor cross-section:**

$$a = \\frac{NI \\cdot \\rho \\ell_t}{V} = \\frac{420 \\times 1.72\\times10^{-8} \\times 0.055}{24} = 1.66\\times10^{-8}\\ \\text{m}^2 = 0.0166\\ \\text{mm}^2$$

That corresponds to a diameter of $d = \\sqrt{4a/\\pi} = 0.145\\ \\text{mm}$ — about 35 AWG, or standard 0.15 mm enamelled copper wire.

**Now find the turns from the window.** With a realistic fill factor of 0.5 for fine enamelled wire:

$$N = \\frac{A_{\\text{window}} \\times k_f}{a} = \\frac{180 \\times 0.5}{0.0166} = 5420\\ \\text{turns}$$

**Check the current and resistance:**

$$I = \\frac{420}{5420} = 77.5\\ \\text{mA}, \\qquad R = \\frac{24}{0.0775} = 310\\ \\Omega$$

**Check dissipation:**

$$P = VI = 24 \\times 0.0775 = 1.86\\ \\text{W} \\le 2.0\\ \\text{W} \;\\checkmark$$

**Check it fits:** $5420 \\times 0.0166 = 90\\ \\text{mm}^2$ of copper in a $180\\ \\text{mm}^2$ window — a fill factor of 0.5, as assumed. ✓

**Why the answer is not unique.** Because $N$ cancelled, any combination satisfying $NI = 420$ with the right wire size works magnetically. What breaks the tie is everything *else*:

- *Dissipation* fixes the product $VI$, and hence the current, once the supply voltage is fixed. This is the binding constraint, and it is thermal rather than magnetic.
- *The window* fixes $N \\times a$, so choosing more turns forces thinner wire.
- *Manufacturability.* Below about 0.1 mm, wire becomes fragile, breaks during winding and is difficult to terminate. That sets a floor on $a$ and hence a ceiling on $N$.
- *Inductance and speed.* Inductance goes as $N^2$, so a high-turn coil is slower to pull in and produces a larger back-EMF spike on release. If the relay must operate quickly, fewer turns at higher current is better — at the cost of thicker wire and less of it in the window.
- *Supply voltage.* Had the supply been 12 V, the required cross-section would double and the turns halve. The design is really a function of $V$, not of $N$ independently.

**The transferable point.** In magnetic design the magnetics usually under-determine the answer. What fixes it is the thermal limit, the window, and the manufacturing floor — which is why a relay coil is specified by its voltage and its resistance, not by its turns.`,
      answer: `About 5400 turns of 0.15 mm (35 AWG) enamelled copper, giving $310\\ \\Omega$, $77.5\\ \\text{mA}$, $420\\ \\text{A-turns}$ and $1.86\\ \\text{W}$. The answer is not unique because $N$ cancels from the ampere-turns — the thermal limit, the window and manufacturability decide it.`,
    },
    {
      id: 'o6p3', level: 3,
      statement: `A scrapyard lifting magnet holds a $1200\\ \\text{kg}$ steel plate, suspended, for eight hours a day. Its coil draws $18\\ \\text{A}$ at $220\\ \\text{V}$ DC.

Calculate the energy consumed in holding the load and the mechanical work done by the magnetic force. Reconcile the two. Then evaluate three proposals from a consultant: (a) replace it with permanent magnets, (b) reduce the current once the load is attached, (c) add a mechanical latch.`,
      solution: `**Energy consumed.**

$$P = VI = 220 \\times 18 = 3.96\\ \\text{kW}, \\qquad W_{\\text{day}} = 3960 \\times 8 \\times 3600 = 114\\ \\text{MJ} = 31.7\\ \\text{kWh}$$

**Mechanical work done by the holding force.**

The load does not move. Work is force times displacement, and the displacement is zero:

$$W_{\\text{mech}} = 0$$

**Reconciling the two.** Every one of those 114 MJ becomes heat in the copper, as $I^2R$. The magnetic field is static, so it neither gains nor loses energy; the holding force does no work because nothing moves.

This is not a defect in the magnet — it is a general property of a *static* force produced by a current. A table holds the same plate indefinitely for nothing, because the force comes from material stress rather than from a dissipative process. An electromagnet has to maintain a current, and maintaining a current in a resistance costs energy continuously whether or not anything is achieved.

**Proposal (a): permanent magnets.** Technically excellent and the direction the industry has actually taken, but with real constraints:

- Holding costs *nothing* \u2014 this is the whole point, and it eliminates 31.7 kWh/day.
- *Release* is the hard problem. The standard solution is an electro-permanent magnet: permanent magnets plus a coil pulsed briefly to switch the flux path between "holding" and "shunted internally". Energy is used only during the few hundred milliseconds of switching.
- *Fail-safe behaviour improves dramatically.* A conventional electromagnet drops its load on power failure, which is a serious safety hazard; a permanent or electro-permanent magnet holds. This is often the decisive argument, ahead of the energy saving.
- *Costs:* rare-earth magnets are expensive, degrade above their maximum operating temperature, and are harder to vary in strength for different loads.

**Verdict: the best proposal**, and the safety case is as strong as the energy case.

**Proposal (b): reduce the current once attached.** Sound, standard, and partially effective. The pull-in force must act across an air gap and is therefore much larger than the holding force once the plate is in flat contact — recall that reluctance is dominated by the gap. Once contact is made, the gap is nearly gone, so far fewer ampere-turns maintain the same flux.

Typical economisers cut the hold current to a third or a quarter of the pull-in value. Since $P = I^2R$, cutting the current to one third cuts the power to one ninth: about 440 W instead of 3960 W, saving roughly 28 kWh/day.

*Cautions.* The margin against the plate slipping is reduced, so the hold current must be set with a real safety factor and verified for the worst load. Surface condition matters: rust, scale or an uneven plate reintroduces an air gap and the reduced current may not hold. And if the supply dips, a magnet already running at minimum hold current has little reserve.

**Verdict: cheap, retrofittable, and a large fraction of the benefit** — but it reduces margin, so the setting must be conservative.

**Proposal (c): a mechanical latch.** Attractive in principle: once latched, hold the load with zero power and essentially unlimited safety margin.

*Problems.* Latching onto an arbitrary piece of scrap is mechanically awkward — the whole merit of a lifting magnet is that it grips irregular, unprepared material. A latch adds moving parts in a hostile environment, needs its own actuation, and introduces failure modes of its own. It is used in purpose-built handling of known, regular shapes, not in a scrapyard.

**Verdict: wrong application.** The latch solves a problem the magnet was chosen specifically to avoid.

**Recommendation.** Fit a current economiser immediately — it is cheap, saves most of the energy, and can be retrofitted. Specify electro-permanent magnets at the next replacement, justified primarily on the fail-safe behaviour and secondarily on the remaining energy. Reject the latch.

**The general lesson.** When a system consumes energy without doing work, the question is always "what is the force actually holding, and is there a non-dissipative way to hold it?" Permanent magnets, mechanical latches, and self-locking gearboxes are all answers to the same question in different domains.`,
      answer: `114 MJ (31.7 kWh) per day, all of it $I^2R$ heat, against zero mechanical work — a static force does no work. Best: electro-permanent magnets (zero holding power and fail-safe); good interim: a current economiser cutting hold current to a third for a ninefold power reduction; reject the latch as wrong for unprepared scrap.`,
    },
  ],
}
