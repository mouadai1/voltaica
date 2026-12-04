import type { WrittenLesson } from './index'

export const org03: WrittenLesson = {
  id: 'org-03',
  story: 'Rubbing a rod produces a few nanocoulombs and your patience runs out long before anything interesting happens. The next hundred years are spent building machines that do the rubbing for you.',
  sections: [
    {
      stage: 'history',
      title: 'Machines that make electricity on demand',
      blocks: [
        { kind: 'prose', text: `Around 1663 Otto von Guericke — better known for the Magdeburg hemispheres — cast a ball of sulphur in a glass globe, broke away the glass, mounted the sphere on a crank, and rubbed it with his dry hand as it turned. It produced the amber effect continuously, strongly enough that he could see small sparks and hear crackling, and could make a feather hover above it. It is the first electrostatic generator.

In 1706 Francis Hauksbee, working for the Royal Society, built a version using a glass globe and added a detail that mattered: he partly evacuated it, and found that the interior glowed with a light strong enough to read by. That glow is a gas discharge, and it is the ancestor of every fluorescent tube and neon sign — demonstrated 250 years before anyone could explain it.

By mid-century the machines had become standard laboratory apparatus: a glass cylinder or disc turned by a crank, a leather cushion as the rubber, and a metal conductor to collect the charge. They could produce tens of thousands of volts and sparks tens of centimetres long. Electricity had become a thing you could make as much of as you had arms to crank.` },
        { kind: 'callout', tone: 'history', title: 'The experiment that reorganised the field', text: `In 1729 Stephen Gray, an impoverished pensioner at the Charterhouse, found that the "electric virtue" could be transmitted from a rubbed glass tube along a line to a distant object \u2014 eventually over several hundred feet of damp thread suspended on silk. His key discovery was accidental: hemp thread carried it, silk did not, and *the material of the support determined whether the experiment worked*. This is the discovery of the distinction between conductors and insulators, and it reorganised everything that followed. Gray also charged a suspended boy, who then attracted brass leaf \u2014 the most-reproduced demonstration of the eighteenth century.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why quantity and control mattered so much',
      blocks: [
        { kind: 'prose', text: `A rubbed rod is a terrible experimental subject. The charge is small, it is not reproducible, it decays while you work, and you cannot make it larger except by rubbing harder.

Every question that the eighteenth century wanted to answer needed more than that:

- Does electricity travel, and how fast, and through what?
- Are there different kinds of it?
- Can it be stored?
- Is lightning the same phenomenon?
- Does it affect living tissue?

None of these can be investigated with a quantity you cannot control. The friction machine turned electricity from an anecdote into an experimental subject, in exactly the way that a reliable source turns any phenomenon into a science. And the moment the supply became adequate, the field moved quickly: Gray's conduction experiments in 1729, du Fay's two kinds of electricity in 1733, the Leyden jar in 1745, Franklin's work through the 1740s and 1750s.

Four discoveries in sixteen years, after two thousand years of nothing. That is what an instrument does.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Two kinds of electricity, and a machine that never runs down',
      blocks: [
        { kind: 'prose', text: `**Du Fay, 1733.** Charles François de Cisternay du Fay, working with the improved machines, established that electrification comes in two varieties. Glass rubbed with silk acquires one kind, which he called *vitreous*; amber or resin rubbed with fur acquires the other, *resinous*. Two bodies carrying the same kind repel; two carrying opposite kinds attract. This is the first appearance of sign in the subject, and it immediately explained the repulsion that Gilbert's framework had no room for.

**Franklin, 1747 onwards.** Benjamin Franklin proposed that there was only one electric fluid, and that the two kinds were a surplus and a deficit of it. He called the surplus *positive* and the deficit *negative*. This has two consequences we still live with. First, it implies conservation: electricity is not created by rubbing, only moved, so whatever one body gains the other loses — a claim Franklin tested and confirmed. Second, his assignment of which was which was a coin-flip, and he got it backwards. Electrons, the particles that actually move in a conductor, carry what we now call negative charge, which is why conventional current flows opposite to the electron drift. Every student since has paid for that guess.

**Volta, 1775: the electrophorus.** A flat cake of resin is charged by rubbing. A metal plate with an insulating handle is set on it, touched briefly with a finger, and lifted. The plate now carries a charge — and the cake has lost nothing. Repeat as often as you like.

This looks like free electricity, and it is not. The work is done by your arm, lifting the plate against the attraction of the charge it was induced beside. The electrophorus converts mechanical work into electrical energy by induction, and it is the first device to do so. Volta, twenty-five years before the pile, had already built something that generated electricity without consuming the source.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'What the machine is actually doing',
      blocks: [
        { kind: 'prose', text: `A friction machine does not create electricity. It separates charge that was already there, and it does so by brute mechanical force.

When two different insulating surfaces are pressed together and pulled apart, electrons transfer across the contact — which material gains and which loses depends on the pair. Now pull the surfaces apart, and you are separating charges that attract each other. That takes work, and your arm supplies it. The energy you put in is stored in the electric field between the separated charges.

So the crank handle is not driving a generator in the modern sense; it is pulling opposite charges apart against their own attraction. The faster you crank, the faster charge is separated, and the current — a very small one, microamperes — is proportional to the rate.

The electrophorus makes this even clearer, because nothing rubs at all. The charged cake induces a separation on the metal plate; touching the plate lets the unwanted half escape to earth through you; lifting the plate then carries the remaining charge away *against the attraction of the cake*. All the energy comes from the lift. Do it without lifting and you get nothing.` },
        { kind: 'callout', tone: 'intuition', title: 'Why these machines give kilovolts and microamperes', text: `The quantity of charge separated per turn is tiny, but it is deposited on a small, well-insulated conductor with very little capacitance \u2014 perhaps tens of picofarads. Since $V = Q/C$, a small charge on a very small capacitance gives a very large voltage. This is the signature of every electrostatic machine, and it is why they can throw a spark across 30 cm while being completely unable to light the smallest lamp: the voltage is spectacular and the energy is negligible.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Triboelectric charging, and why it is still not fully understood',
      blocks: [
        { kind: 'prose', text: `Rub two dissimilar insulators together and charge transfers. Materials can be arranged in a *triboelectric series* such that a material higher in the series tends to lose electrons to one lower down. Human skin, glass and nylon sit near the positive end; PTFE, silicone and PVC near the negative end.

What is honestly surprising is how poorly this is understood even now. The series is not strictly transitive — three materials can be arranged so that A charges positive against B, B against C, and C against A. The transferred species may be electrons, ions, or fragments of material, depending on the pair. Surface roughness, contamination, humidity and even which direction you rub can change the result.

What *is* clear is the mechanism's requirements: two materials with different affinity for electrons, intimate contact over a real area, and separation. The rubbing is not essential in itself — it simply makes and breaks contact over a large area many times.` },
        { kind: 'equation',
          tex: 'V = \\frac{Q}{C}, \\qquad W = \\tfrac{1}{2}QV = \\tfrac{1}{2}CV^{2}',
          name: 'Why electrostatic machines are high voltage and low energy',
          meaning: `Voltage is charge divided by capacitance. An isolated conductor of modest size has a capacitance of tens of picofarads, so even a nanocoulomb produces tens of volts and a microcoulomb produces tens of kilovolts. But the stored energy depends on the charge *and* the voltage, and with so little charge the energy stays in the millijoule range — enough for a sharp spark, nowhere near enough to do work.`,
          symbols: [
            { sym: 'Q', desc: 'charge separated', unit: 'C' },
            { sym: 'C', desc: 'capacitance of the charged body', unit: 'F' },
            { sym: 'W', desc: 'stored energy', unit: 'J' },
          ] },
      ],
    },
    {
      stage: 'principles',
      title: 'The three principles established in this period',
      blocks: [
        { kind: 'prose', text: `**Charge comes in two signs.** Like repels like; unlike attracts. Du Fay, 1733, and the first structural fact about electricity.

**Charge is conserved.** It is separated, never created. Franklin, 1747. This is one of the deepest conservation laws in physics and has survived every test since, including every particle interaction ever observed.

**Materials divide into conductors and insulators.** Gray, 1729. Charge moves freely through some materials and not through others, and the distinction is sharp — copper and glass differ in resistivity by more than twenty orders of magnitude.

With these three, plus the ability to produce charge on demand, the field finally had enough structure to ask quantitative questions. Within fifty years it would have [[phys-04|Coulomb's law]].` },
        { kind: 'callout', tone: 'rigour', title: 'The electrophorus is not perpetual motion', text: `It is worth being precise, because the device genuinely looks like it breaks something. Each cycle: (1) place the plate on the cake \u2014 induction separates charge on the plate; (2) touch it \u2014 the repelled charge escapes to earth through you, requiring almost no work; (3) **lift the plate** \u2014 you are now pulling a charged plate away from the opposite charge that attracts it, and this takes real mechanical work. The electrical energy you obtain came from step 3, and the cake is merely a catalyst. Measure the force needed to lift the plate and you will find it exceeds its weight by exactly the right amount.` },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Calculating with a very small capacitance',
      blocks: [
        { kind: 'example',
          title: 'The spark from a friction machine',
          given: `A machine charges an isolated metal sphere of radius $0.12\\ \\text{m}$ until it sparks to an earthed object. Air breaks down at about $3\\ \\text{MV/m}$. The capacitance of an isolated sphere is $C = 4\\pi\\varepsilon_0 R$.`,
          find: `The capacitance, the maximum voltage before breakdown, the stored charge and the stored energy.`,
          steps: [
            { text: `**Capacitance:**`,
              tex: 'C = 4\\pi\\varepsilon_0 R = \\frac{0.12}{8.9875\\times10^{9}} = 13.4\\ \\mathrm{pF}' },
            { text: `**Maximum voltage.** For a sphere the surface field is $E = V/R$, so breakdown occurs at:`,
              tex: 'V_{\\max} = E_{\\max} R = 3\\times10^{6} \\times 0.12 = 360\\ \\mathrm{kV}' },
            { text: `**Charge at that voltage:**`,
              tex: 'Q = CV = 13.4\\times10^{-12} \\times 3.6\\times10^{5} = 4.8\\ \\mu\\mathrm{C}' },
            { text: `**Stored energy:**`,
              tex: 'W = \\tfrac{1}{2}CV^{2} = \\tfrac{1}{2} \\times 13.4\\times10^{-12} \\times (3.6\\times10^{5})^{2} = 0.87\\ \\mathrm{J}' },
          ],
          answer: `$13.4\\ \\text{pF}$, $360\\ \\text{kV}$, $4.8\\ \\mu\\text{C}$ and about $0.87\\ \\text{J}$ — a spectacular 360 kV spark carrying less energy than dropping this page from waist height.`,
          check: `That energy comparison is the whole character of electrostatics. It is also why these machines were dangerous to equipment and merely unpleasant to people: 0.87 J discharged through a person is a sharp shock, while 0.87 J through a semiconductor gate oxide destroys it outright. And it is why the next lesson matters: the only way to make the energy useful is to raise the capacitance, which is exactly what [[org-04|the Leyden jar]] did.` },
      ],
    },
    {
      stage: 'applications',
      title: 'What these machines are still used for',
      blocks: [
        { kind: 'prose', text: `**Van de Graaff generators**, the direct descendant, still serve two purposes: particle acceleration, where a few megavolts of stable DC is exactly what is wanted, and teaching, where the hair-raising demonstration is unimprovable.

**Electrostatic precipitators** charge particles in a flue gas stream and collect them on plates. They are the main particulate control on coal plants and cement kilns and remove well over 99 % by mass.

**Electrostatic painting and powder coating.** Charge the paint, earth the workpiece, and the paint wraps around edges and onto the far side. Transfer efficiency rises from perhaps 50 % to over 90 %, which is both an economic and an environmental argument.

**Xerography.** The entire laser-printer and photocopier industry is a controlled triboelectric and photoconductive process: charge a drum, discharge it with light where you do not want toner, dust it with charged toner, transfer, fuse.

**Electrostatic separation** in recycling and mineral processing, sorting plastics or ores by their triboelectric behaviour.

**And the inverse: ESD control**, an entire discipline devoted to preventing exactly what these machines were built to produce.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Working with charge you did not want',
      blocks: [
        { kind: 'prose', text: `**Assume charging wherever surfaces separate.** Web handling, conveyors, pneumatic transport of powder, fuel through a hose, unwinding film, even pouring granules into a drum. Design for it rather than being surprised by it.

**The isolated conductor is the worst case.** An insulator holds charge locally and discharges in weak brush discharges. An isolated *conductor* accumulates charge over its entire surface and then releases nearly all of it in one spark. An ungrounded metal flange in a charging environment is a far greater hazard than the insulating belt that charged it. Bond everything metallic.

**Earthing does not drain an insulator.** Charge on an insulating surface cannot migrate to an earth connection. The answers are active ionisation, humidity control, or a conductive additive — not a bonding strap.

**Design to a known capacitance.** The hazard is $\\frac{1}{2}CV^2$, so estimating the capacitance of the charged object is the central calculation. A person is roughly 100 to 200 pF; a small isolated vessel might be a few hundred; a large one, several nanofarads — and a few nanofarads at a few kilovolts is squarely in the ignition range for most flammable atmospheres.

**Specify dissipative, not conductive.** ESD flooring, mats and wrist straps are designed with resistance in the megohm range: high enough that a person touching a mains conductor is not killed through the strap, low enough to drain charge in milliseconds.

**Expect it to be seasonal.** Humidity provides surface conduction. A fault that appears every winter and vanishes every summer is almost certainly electrostatic.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Why this line of development ran out',
      blocks: [
        { kind: 'prose', text: `Friction machines were pushed hard for 150 years and never became useful as a power source, for reasons that are structural rather than technical.

**The energy is tiny.** As calculated above, a spectacular spark carries under a joule. Scaling up means more charge at more voltage, and voltage is capped by the breakdown of the surrounding air — you cannot go above roughly 3 MV/m without the charge leaving on its own.

**The current is microamperes.** Charge is separated mechanically, one contact at a time. No amount of cranking produces an ampere.

**Everything leaks.** Humidity, dust, surface films and sharp points all drain charge continuously. On a damp day the machine barely works at all, and this is not a fixable engineering defect — it is the nature of storing energy as separated charge in air.

**It cannot be sustained.** Even a well-made machine produces a *supply* only while somebody is turning it, and stops the moment they stop.

The honest summary is that electrostatics is an excellent way to produce a high voltage and a hopeless way to produce energy. Both halves of that remain true, which is why Van de Graaff generators still exist and electrostatic power stations do not.

The next two steps address exactly these limits: [[org-04|the Leyden jar]] raises the capacitance by a factor of a hundred, giving usable energy, and [[org-05|the pile]] abandons the mechanical approach entirely in favour of a chemical reaction that can run for hours.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'o3q1', type: 'mcq',
      prompt: `An electrophorus can be used dozens of times without recharging the resin cake. Where does the electrical energy come from?`,
      choices: [
        { text: `From the cake, which has an enormous charge reserve`, why: 'The cake loses essentially nothing \u2014 that is the puzzle. It acts by induction, not by supplying charge.' },
        { text: `From the mechanical work done lifting the plate away from the attracting charge on the cake`, correct: true, why: 'Correct. The plate is charged and the cake oppositely so; separating them requires work, and that work is the energy you harvest.' },
        { text: `From the finger that touches the plate`, why: 'Touching lets unwanted charge escape to earth and requires essentially no work.' },
        { text: `From the air, which is ionised by the process`, why: 'No ionisation is involved in normal operation; the device works by electrostatic induction.' },
      ],
      solution: `Each cycle has three steps, and only one of them costs energy.

Setting the plate down: the cake's charge induces a separation on the plate, at no cost. Touching the plate: the like charge escapes to earth through you, also at essentially no cost. **Lifting the plate**: it now carries charge opposite to the cake's, and is attracted to it. Pulling it away is work against that attraction, and it is where every joule you later obtain came from.

You can verify it mechanically. The plate feels heavier to lift than its weight accounts for, by exactly the right amount. The cake is a catalyst, not a reservoir — which is why Volta's device is a genuine electromechanical converter twenty-five years before his pile, and not the perpetual motion machine it resembles.`,
    },
    {
      id: 'o3q2', type: 'mcq',
      prompt: `Stephen Gray's 1729 discovery that hemp thread transmits the "electric virtue" while silk does not is usually described as the discovery of what?`,
      choices: [
        { text: `Electrostatic induction`, why: 'Induction was recognised later, and is a different effect.' },
        { text: `The distinction between conductors and insulators`, correct: true, why: 'Correct. Gray found that the material of the line, and of its supports, decided whether the effect was transmitted at all.' },
        { text: `The two kinds of electricity`, why: 'That is du Fay, four years later.' },
        { text: `Conservation of charge`, why: 'That is Franklin, nearly twenty years later.' },
      ],
      solution: `Gray was trying to transmit the electric effect along a line and kept failing, until he noticed that the failures correlated with how the line was supported. Hemp carried the effect; silk did not, so silk made a good support and hemp a bad one.

That single observation splits all materials into two classes and is the foundation of every circuit ever built: a conductor to carry current where you want it, an insulator to stop it going anywhere else. Gray had no theory of why, and the explanation — free electrons in metals, bound ones in insulators — was two centuries away. The classification was nonetheless immediately and permanently useful, which is often how experimental science works.`,
    },
    {
      id: 'o3q3', type: 'numeric',
      prompt: `An isolated metal sphere of radius $0.10\\ \\text{m}$ is charged to $200\\ \\text{kV}$. Taking $C = 4\\pi\\varepsilon_0 R$, what energy is stored, in joules?`,
      answer: 0.222, unit: 'J', tolerance: 0.04,
      solution: `**Capacitance:**

$$C = 4\\pi\\varepsilon_0 R = \\frac{R}{k} = \\frac{0.10}{8.9875\\times10^{9}} = 11.1\\ \\text{pF}$$

**Energy:**

$$W = \\tfrac{1}{2}CV^{2} = \\tfrac{1}{2} \\times 11.1\\times10^{-12} \\times (2\\times10^{5})^{2} = 0.222\\ \\text{J}$$

Two hundred thousand volts holding about a fifth of a joule. For comparison, a single AA cell holds roughly 10 kJ — some 45 000 times more — at 1.5 V.

This is the defining characteristic of electrostatics: voltage that is extraordinary and energy that is trivial. It is also why the sphere's surface field, not its stored energy, is what limits it: at 200 kV on a 0.1 m radius the surface field is 2 MV/m, already close to the 3 MV/m breakdown of air.`,
      hint: `Find $C$ first from $R/k$, then use $W = \\frac{1}{2}CV^2$.`,
    },
    {
      id: 'o3q4', type: 'mcq',
      prompt: `Franklin's one-fluid theory assigned "positive" to the glass-rubbed state. Modern physics says the mobile carriers in a metal are electrons, which we call negative. What is the practical consequence?`,
      choices: [
        { text: `Conventional current is defined opposite to the actual direction of electron drift in a conductor`, correct: true, why: 'Correct, and we live with it. Conventional current flows from + to \u2212; electrons drift the other way.' },
        { text: `Ohm\u2019s law has a minus sign in metals`, why: 'No sign anomaly appears in any circuit law; the convention is applied consistently throughout.' },
        { text: `Currents in semiconductors flow in the opposite direction to currents in metals`, why: 'Current direction is a convention, applied identically in both. In semiconductors both electrons and holes contribute.' },
        { text: `Franklin\u2019s theory was abandoned entirely`, why: 'Its central claims \u2014 one conserved quantity, with surplus and deficit \u2014 were right, and conservation of charge survives untouched.' },
      ],
      solution: `Franklin had a one-in-two chance and took the wrong one. Because conventional current was defined and used for a century before the electron was identified in 1897, changing it would have invalidated every textbook, instrument marking and engineering drawing in existence. The convention stayed.

So conventional current flows from positive to negative outside the source, while electrons drift from negative to positive. Every circuit law gives correct answers in the conventional system, so this costs nothing in practice — it is purely a conceptual trip hazard, and it matters only when reasoning physically about carriers: in semiconductor physics, in electrochemistry, and when thinking about the Hall effect, where the sign of the carrier is directly measurable.

Franklin's substantive claim — that electricity is one conserved quantity present in surplus or deficit — was correct, and conservation of charge remains one of the most rigorously tested laws in physics.`,
    },
    {
      id: 'o3q5', type: 'mcq',
      prompt: `Why could friction machines never become a practical power source, no matter how well engineered?`,
      choices: [
        { text: `They were too expensive to build`, why: 'They were simple and cheap. Cost was never the obstacle.' },
        { text: `Charge is separated mechanically a contact at a time, giving microamperes, and voltage is capped by air breakdown`, correct: true, why: 'Correct. Both the current and the voltage have hard ceilings set by physics rather than by workmanship.' },
        { text: `They only worked in a vacuum`, why: 'They worked in air; a vacuum was used by Hauksbee to study the glow, not to make them work.' },
        { text: `They produced AC, which could not be used`, why: 'They produce charge of one sign on the collector \u2014 DC, if anything.' },
      ],
      solution: `Two independent ceilings, neither of which better engineering removes.

**Current.** Charge is separated by mechanical contact and separation, so the rate is set by how fast surfaces can be brought together and pulled apart. Even an energetic machine delivers microamperes.

**Voltage.** The surrounding air breaks down at about 3 MV/m, so the potential on any conductor is limited by its radius of curvature. Going higher simply means the charge leaves on its own.

Multiply the two and you get milliwatts at best, in a device whose output also collapses on a humid day. Electrostatics is an excellent way to produce a high voltage and a hopeless way to produce energy — which is exactly why Van de Graaff generators still exist for particle acceleration while electrostatic power stations never did.`,
    },
  ],

  problems: [
    {
      id: 'o3p1', level: 1,
      statement: `A person walking across a synthetic carpet becomes charged to $12\\ \\text{kV}$. The human body is commonly modelled with a capacitance of $150\\ \\text{pF}$.

Find the stored charge and energy. Compare the energy with the roughly $0.1\\ \\mu\\text{J}$ that can destroy an unprotected MOSFET gate, and with the $0.25\\ \\text{mJ}$ minimum ignition energy of a typical flammable vapour.`,
      solution: `**Charge:**

$$Q = CV = 150\\times10^{-12} \\times 12\\times10^{3} = 1.8\\ \\mu\\text{C}$$

**Energy:**

$$W = \\tfrac{1}{2}CV^{2} = \\tfrac{1}{2} \\times 150\\times10^{-12} \\times (1.2\\times10^{4})^{2} = 10.8\\ \\text{mJ}$$

**Against the MOSFET:**

$$\\frac{10.8\\times10^{-3}}{0.1\\times10^{-6}} \\approx 1.1\\times10^{5}$$

About **100 000 times** the energy needed to destroy the device. There is no margin whatsoever — this is not a marginal risk but a certainty if the discharge path runs through the gate.

**Against the flammable atmosphere:**

$$\\frac{10.8\\ \\text{mJ}}{0.25\\ \\text{mJ}} \\approx 43$$

About **43 times** the minimum ignition energy. A person who has walked across a carpet is a competent ignition source for most flammable vapours.

**What follows.** The 12 kV is barely perceptible to the person — the threshold for feeling a static shock is around 3 kV and for hearing it around 5 kV, so this would register as an unremarkable nip. The same event is fatal to a component and sufficient to ignite a vapour. This gap between what a person notices and what the energy can do is the entire justification for ESD procedure, and it is why the procedure has to be mandatory rather than left to judgement: the hazard gives no proportionate sensory warning.

Note also that damage is frequently *latent* — the device survives the event with a weakened oxide and fails weeks later in service, which makes the connection to the original mishandling impossible to establish.`,
      answer: `$1.8\\ \\mu\\text{C}$ and $10.8\\ \\text{mJ}$ — about $10^5$ times what destroys a MOSFET gate and 43 times the ignition energy of a typical vapour, from an event the person barely feels.`,
    },
    {
      id: 'o3p2', level: 2,
      statement: `You are asked to specify the collecting sphere for a demonstration electrostatic generator that must reach $400\\ \\text{kV}$ reliably in ordinary indoor air.

Determine the minimum radius, then explain what else about the construction will decide whether it actually reaches that voltage.`,
      solution: `**Minimum radius from breakdown.** For an isolated sphere the surface field is $E = V/R$, and it is maximum at the surface. Requiring it to stay below the breakdown field of air:

$$R \\ge \\frac{V}{E_{\\max}} = \\frac{400\\times10^{3}}{3\\times10^{6}} = 0.133\\ \\text{m}$$

So a sphere of at least 133 mm radius — 266 mm diameter — on this criterion alone.

**Why that is not the answer.** Several effects push the required size up, and all of them are about *local* field rather than the nominal sphere:

- **Corona begins well below breakdown.** Partial discharge from the surface starts at a lower field, bleeding charge away continuously. If corona current equals the machine's charging current, the voltage simply stops rising no matter how long you crank. The practical design target is perhaps 1.5 to 2 MV/m, which puts the radius at 200 to 270 mm.

- **Every defect sets its own local field.** The relation $E = V/R$ is local in the *radius of curvature*. A 1 mm burr on the surface sits at a local radius 200 times smaller than the sphere, so its local field is enormous and discharge starts there, at a terminal voltage far below the design value. The sphere must therefore be polished, seamless, and free of sharp screw heads, seams or wire ends.

- **The supporting structure matters.** The connection into the sphere, the support column and any nearby earthed object all distort the field. A sharp point anywhere on the high-voltage assembly, including the inside of a hollow sphere near an aperture, will corona.

- **Humidity and dust.** Surface moisture and settled dust both provide leakage paths. On a humid day the voltage may be limited by leakage rather than by corona.

- **Proximity to earthed objects.** The analysis above assumes an isolated sphere. A wall or a person a metre away raises the local field between them and lowers the flashover voltage. Clearance is part of the specification.

**A defensible specification.** A spun aluminium or stainless sphere of 250 mm radius, polished, with no fasteners on the outer surface, a radiused aperture for the charge carrier, a smooth insulating column, and a clearance of at least a metre from any earthed object. Expect it to reach 400 kV in dry conditions and less in humid ones — and if it does not, look first for a sharp edge, not for a fault in the machine.

**The transferable point.** In high-voltage work the question is almost never "is the average field acceptable?" but "where is the field highest, and what is the radius of curvature there?". Every corona ring, grading shield and radiused bushing in a substation exists for the reason this problem illustrates.`,
      answer: `$R \\ge 133\\ \\text{mm}$ from breakdown alone, but 200–270 mm in practice once corona onset is respected — and the voltage will be set by the smallest radius of curvature anywhere on the assembly, so surface finish and the absence of sharp features matter more than the nominal size.`,
    },
    {
      id: 'o3p3', level: 3,
      statement: `Between 1729 and 1752 the study of electricity produced four major results — conduction, two kinds of charge, the Leyden jar, and the identification of lightning as electrical — after two thousand years of almost nothing.

Account for this acceleration. Then use the account to identify what would be needed to produce a comparable acceleration in a field that is currently stuck, and apply it to one example from modern electrical engineering.`,
      solution: `**What actually changed.** Not curiosity, not intelligence, and not funding. Three things, each of which is a *capability* rather than an idea.

1. **Production on demand.** The friction machine meant an experimenter could have as much electrification as they wanted, whenever they wanted, in a known place. Before it, every experiment began with the problem of obtaining the phenomenon at all. This is the enabling change, and the dates line up: von Guericke's machine 1663, Hauksbee's improvement 1706, the standard laboratory machines of the 1720s — and then Gray in 1729.

2. **Reproducibility, and therefore a community.** Machines could be built to a description and produced comparable results in different cities. That turns isolated observations into a literature: du Fay could check Gray, Franklin could check du Fay, Nollet could dispute Franklin. A result that cannot be reproduced elsewhere cannot be argued about, and argument is how a field moves.

3. **An instrument that discriminates.** Gilbert's versorium and the later electroscopes gave a *yes/no* answer about the presence and eventually the sign of charge. Without a detector, every experiment ends in "I think something happened."

Note what is absent from that list: theory. The theory of the period was wrong in its essentials — effluvia, electric fluids, a fundamentally mistaken account of what was moving. Progress was driven by instruments and did not wait for understanding.

**The general pattern.** A field accelerates when it acquires (a) the ability to produce the phenomenon on demand, (b) an instrument that measures it discriminatingly, and (c) enough reproducibility that practitioners can check each other. Any field missing one of the three is likely to be stuck regardless of how much theory it generates.

**Applying it: fault diagnosis in microgrids.**

Measured against the three criteria, the field has a specific and diagnosable gap.

- *Production on demand:* **weak.** Real faults on real installations are rare, dangerous and nobody will let you cause one. Almost all published work uses simulated faults or a small number of laboratory events. This is precisely the condition electricity was in before the friction machine: the phenomenon cannot be summoned.
- *Instrumentation:* **strong.** Synchrophasors, high-rate transient recorders and cheap high-resolution sampling are all mature. Measurement is not the bottleneck.
- *Reproducibility:* **weak.** Results are reported on private datasets with private preprocessing, so two methods claiming 98 % accuracy cannot be compared. Each group effectively has its own machine, and nobody can check anybody.

So the diagnosis is that the field has the instrument but lacks the generator and the common ground — the 1700 situation, not the 1600 one.

**What would produce the acceleration**, in order of leverage:

- *A fault-production capability.* Hardware-in-the-loop test benches and controlled-fault facilities where any fault can be produced on demand, repeatedly, with ground truth known exactly. This is the friction machine of the problem.
- *Shared, open, labelled datasets with a fixed evaluation protocol* — held-out test sets nobody has seen, fixed metrics including detection latency and false-alarm rate, and a public leaderboard. This is what turns isolated results into a literature that can argue with itself.
- *Agreed reporting of the things currently omitted:* latency, false alarms per month, behaviour under unseen fault types, and performance against a simple model-based baseline rather than against nothing.

None of those is an idea. All three are infrastructure, and that is the point: the eighteenth-century lesson is that fields are unblocked by capabilities, not by insights. The insight usually arrives shortly afterwards, from whoever has the best apparatus.`,
      answer: `Production on demand, a discriminating instrument, and reproducibility — in that order, and without any correct theory. Applied to microgrid fault diagnosis, instrumentation is strong but fault production and reproducibility are weak, so the leverage is in controlled-fault benches and shared benchmarks rather than in further methods.`,
    },
  ],
}
