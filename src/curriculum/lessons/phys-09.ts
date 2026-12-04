import type { WrittenLesson } from './index'

export const phys09: WrittenLesson = {
  id: 'phys-09',
  story: 'Flip a switch and the lamp at the far end of the hall lights at once. The electrons that make it glow, though, set off from the switch at a pace that would lose a race with a snail. The current is fast; the carriers are slow. Working out why is the first real model of what happens inside a wire.',
  sections: [
    {
      stage: 'history',
      title: 'From Ohm\u2019s law to a model of the metal',
      blocks: [
        { kind: 'prose', text: `[[circ-01|Ohm]] described resistance in 1827 without any idea what carried the current. Once [[phys-01|Thomson]] found the electron in 1897, the question could be asked properly: what happens to electrons in a metal when a voltage is applied?

Paul Drude gave the first answer in 1900. Treat the metal's free electrons as a gas, he proposed, darting about at random and colliding constantly with the ions of the lattice. A field gives every electron a small extra push in one direction between collisions; each collision randomises its motion again. The result is a slow, steady **drift** superimposed on fast random motion — and a current proportional to the field, which is Ohm's law, derived.

Drude's model also explained why good electrical conductors are good conductors of heat, reproducing an empirical rule found by Wiedemann and Franz in 1853. But it was built on an assumption nobody had checked: that the mobile charges in a metal really are electrons. In 1916 Richard Tolman and Thomas Stewart tested it directly. They spun a coil of wire rapidly and stopped it abruptly. The free charges, by inertia, kept going for an instant, producing a tiny pulse of current. From its size they measured the charge-to-mass ratio of the carriers, and it matched the electron's. The current in a metal is carried by electrons.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why look inside the wire?',
      blocks: [
        { kind: 'prose', text: `Ohm's law as a rule is enough to calculate currents. The model behind it is what lets you answer the questions a rule cannot:

- Why does a metal's resistance rise with temperature, and by how much?
- Why does an alloy conduct worse than either of its pure metals?
- Why does a cold-drawn wire have slightly higher resistance than an annealed one?
- Why does a thin film or a very fine wire resist more than its bulk resistivity predicts?
- How can a signal travel at nearly the speed of light when the charges move at a fraction of a millimetre per second?

Answering them is also the start of a habit worth building: whenever a material property appears in a formula, ask what mechanism it summarises and where that mechanism stops working.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Drift on top of chaos',
      blocks: [
        { kind: 'figure', figure: 'drift-velocity', caption: 'An electron\u2019s path in a metal. Between collisions it moves at about the Fermi speed in random directions; the field adds a tiny bias, visible only after many collisions as a slow net drift opposite to the field.' },
        { kind: 'prose', text: `Picture a single conduction electron in copper. It moves at around $1.6\\times10^{6}$ m/s — the Fermi speed, fixed by quantum mechanics rather than temperature — in a random direction, and after a mean time of about $2.5\\times10^{-14}$ s it scatters and heads off somewhere else. Averaged over many electrons, that motion carries no current at all.

Switch on a field. Between collisions each electron accelerates slightly in the direction opposite to the field. Each collision wipes out the direction of its motion, so the extra velocity never builds up; on average it reaches the acceleration times the mean free time. That average extra velocity is the **drift velocity**. In an ordinary wire it is around a tenth of a millimetre per second.

Why then does the lamp light at once? Because the wire is already full of electrons. Closing the switch establishes the field along the whole wire at nearly the speed of light — guided by the conductors, the field travels through the surrounding space — and every electron in the circuit starts drifting at essentially the same moment. Like water in a full hose, the flow starts everywhere at once; no individual drop has to make the journey.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A crowded corridor',
      blocks: [
        { kind: 'prose', text: `Imagine a long, packed corridor of people milling about randomly at walking speed, bumping into pillars every couple of steps. Tilt the floor very slightly. Nobody runs downhill — each person gets a tiny nudge between bumps, then loses it at the next pillar. But over a few minutes the whole crowd creeps downhill. That creep is the drift; the tilt is the field; the pillars are the lattice.

Three ways to make the crowd move faster for the same tilt: fewer pillars (purer metal), pillars that sway less (colder metal), or more people in the corridor (more carriers). Those are exactly the levers that set conductivity: scattering time and carrier density.

And a hotter metal resists more because its ions vibrate more strongly. The vibrating lattice scatters electrons more often, shortening the mean free time. Impurities and defects add their own scattering, independent of temperature, which is why an alloy's resistivity is higher and changes less with temperature than a pure metal's.` },
        { kind: 'sim', sim: 'drift-lab', title: 'Inside a copper wire', caption: 'Electrons scatter at the Fermi speed; the applied field adds a drift. The display exaggerates the drift so it can be seen \u2014 the readouts give the real figures.', task: 'Set E to zero and watch: plenty of motion, no net flow. Raise E slowly and see the drift appear, then compare the real drift speed with the Fermi speed in the readouts \u2014 the ratio is around one in ten billion. Now raise T from 300 K to 600 K: the mean free time falls, the resistivity rises, and the current in the 1 mm\u00b2 wire falls at the same field. Finally lower T to 100 K: the bench’s simple model, with scattering proportional to temperature, cuts the resistivity threefold. Real copper falls nearer fivefold, because the linear law bends below about a hundred kelvin.' },
      ],
    },
    {
      stage: 'physics',
      title: 'Where resistivity comes from',
      blocks: [
        { kind: 'prose', text: `In Drude's model, resistivity depends on three microscopic quantities: the carrier density $n$, the carrier mass $m$, and the mean free time $\\tau$ between collisions. The first two are fixed for a given metal; temperature and impurities act through $\\tau$.

**Matthiessen's rule.** Independent scattering mechanisms add their scattering rates, so their resistivities add:

$$\\rho = \\rho_{\\text{lattice}}(T) + \\rho_{\\text{impurity}} + \\rho_{\\text{defects}}$$

The lattice part grows roughly linearly with temperature above about a hundred kelvin; the other two are nearly constant. That is why pure copper's resistivity rises about 0.39 % per kelvin near room temperature, while alloys designed for resistors (constantan, manganin) have a large impurity contribution and a tiny temperature coefficient.

**The mean free path.** At the Fermi speed and a mean free time of 25 fs, an electron in room-temperature copper travels about 40 nm between collisions — some 150 atomic spacings. Wires and films thinner than this scatter electrons off their surfaces too, raising resistivity above the bulk value, a serious limit in modern chip interconnects.

**Why Drude works and is still wrong.** Drude assumed electrons move at thermal speed and all of them take part. Quantum theory showed that only electrons near the Fermi energy respond, at the much higher Fermi speed, and that a perfect lattice does not scatter them at all — only its vibrations and imperfections do. Remarkably, the formula for conductivity comes out the same, with $\\tau$ reinterpreted. That is why it is still used.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Current density, drift and resistance',
      blocks: [
        { kind: 'equation',
          tex: 'J = \\frac{I}{A} = n e v_d',
          name: 'Current density and drift velocity',
          meaning: `The current per unit cross-section equals the charge density of mobile carriers times their average drift speed. With $n$ enormous in a metal, a large current needs only a tiny drift velocity.`,
          symbols: [
            { sym: 'J', desc: 'current density', unit: 'A/m\u00b2' },
            { sym: 'v_d', desc: 'drift velocity', unit: 'm/s' },
          ] },
        { kind: 'derivation',
          title: 'Ohm\u2019s law from the Drude model',
          steps: [
            { tex: 'a = \\frac{eE}{m}', why: 'Between collisions, the field gives each electron a constant acceleration.' },
            { tex: 'v_d = a\\tau = \\frac{e\\tau}{m}E = \\mu E', why: 'Each collision randomises the direction, so on average the extra velocity reaches only the acceleration times the mean free time. The ratio $\\mu = e\\tau/m$ is the mobility.' },
            { tex: 'J = nev_d = \\frac{ne^2\\tau}{m}E = \\sigma E', why: 'Substitute into the current density. The current is proportional to the field: this is Ohm\u2019s law in its local, material form.' },
            { tex: 'R = \\frac{V}{I} = \\frac{EL}{JA} = \\frac{\\rho L}{A}', why: 'For a uniform wire of length $L$ and cross-section $A$, the field is $V/L$ and the current is $JA$. Resistivity $\\rho = 1/\\sigma$.' },
          ],
          result: `Ohm's law emerges from random scattering: the drift velocity is proportional to the field because collisions keep resetting it. The material enters only through $\\sigma = ne^2\\tau/m$, and the shape only through $L/A$.` },
        { kind: 'equation',
          tex: '\\rho(T) \\approx \\rho_0\\left[1 + \\alpha(T - T_0)\\right]',
          name: 'Temperature dependence',
          meaning: `Near room temperature, metal resistivity rises approximately linearly. For copper, $\\alpha \\approx 0.00393\\ \\text{K}^{-1}$ at 20 \u00b0C: a 50 K rise adds about 20 % to the resistance. The same law is used in reverse to measure temperature from resistance.`,
          symbols: [{ sym: '\\alpha', desc: 'temperature coefficient of resistance', unit: 'K\u207b\u00b9' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'How slow is the drift?',
      blocks: [
        { kind: 'example',
          title: 'A 10 A domestic circuit',
          given: `$10\\ \\text{A}$ in a $2.5\\ \\text{mm}^2$ copper conductor. $n = 8.49\\times10^{28}\\ \\text{m}^{-3}$.`,
          find: `The current density, the drift velocity, and the time for an electron to drift one metre.`,
          steps: [
            { text: `**Current density:**`, tex: 'J = \\frac{10}{2.5\\times10^{-6}} = 4.0\\times10^{6}\\ \\mathrm{A/m^2} = 4\\ \\mathrm{A/mm^2}' },
            { text: `**Drift velocity:**`, tex: 'v_d = \\frac{J}{ne} = \\frac{4.0\\times10^{6}}{8.49\\times10^{28}\\times1.602\\times10^{-19}} = 2.94\\times10^{-4}\\ \\mathrm{m/s}' },
            { text: `**Time to cover a metre:**`, tex: 't = \\frac{1}{2.94\\times10^{-4}} = 3400\\ \\mathrm{s} \\approx 57\\ \\mathrm{min}' },
          ],
          answer: `About 0.3 mm/s: nearly an hour to drift one metre, while the signal that the switch has closed crosses the same metre in a few nanoseconds.`,
          check: `On AC at 50 Hz the drift reverses every 10 ms, so a given electron just oscillates back and forth over a few micrometres and never goes anywhere. The energy delivered to the load does not travel with the electrons at all; it travels in the field around the conductors \u2014 a point made precise by the Poynting vector in [[em-07|electromagnetism]].` },
      ],
    },
    {
      stage: 'applications',
      title: 'Using what resistance depends on',
      blocks: [
        { kind: 'prose', text: `**Resistance thermometers.** Platinum's resistance rises predictably with temperature; a Pt100 sensor reads 100 \u03a9 at 0 \u00b0C and about 138.5 \u03a9 at 100 \u00b0C (IEC 60751). Used throughout industry and in transformer and motor winding temperature monitoring.

**Measuring winding temperature.** A motor's or transformer's average winding temperature is found by measuring its DC resistance hot and cold \u2014 the method standards use for heat-run tests.

**Precision resistors.** Alloys such as manganin and constantan have resistivity dominated by impurity scattering, giving temperature coefficients tens of times lower than copper. Used in shunts and reference resistors.

**Strain gauges.** Stretching a wire lengthens and narrows it, raising $L/A$; a bonded foil gauge converts mechanical strain into a measurable resistance change.

**Conductor material choice.** Copper for conductivity per volume; aluminium for conductivity per mass; silver-plated contacts; copper-clad steel where strength matters. Each is a trade-off among resistivity, density, strength and cost.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Resistance in design',
      blocks: [
        { kind: 'prose', text: `**Specify resistance at operating temperature.** Cable resistances are tabulated at 20 \u00b0C (IEC 60228) and must be corrected to the conductor's operating temperature \u2014 90 \u00b0C for XLPE at full load, some 27 % higher. Voltage-drop and loss calculations done at 20 \u00b0C are optimistic.

**Current density as a design figure.** Busbars, windings and PCB traces are often first sized by an allowable current density (a few A/mm\u00b2 for windings and busbars, depending on cooling), then checked thermally.

**Joints dominate.** A bolted joint, crimp or connector adds contact resistance from the small true contact area and any surface film. Poor joints overheat, oxidise further and fail \u2014 a classic self-reinforcing fault. Joints are torqued, cleaned and periodically inspected by thermography.

**AC resistance is higher than DC.** At 50 Hz in large conductors, and at kilohertz in any conductor, current crowds towards the surface (skin effect) and away from nearby conductors (proximity effect), reducing the effective area. Large cables use segmented conductors, and high-frequency magnetics use stranded litz wire.

**Aluminium needs care.** It is light and cheap but forms a hard oxide, creeps under bolt pressure, and has a different expansion from copper. Aluminium connections use specific compounds, bimetallic lugs and hardware designed to maintain contact pressure.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where the Drude picture runs out',
      blocks: [
        { kind: 'prose', text: `**It gets the speed wrong but the answer right.** Drude used thermal speeds and assumed all electrons conduct; quantum theory says only those near the Fermi level do, at the Fermi speed. The conductivity formula survives; the heat capacity prediction fails by a factor of about a hundred.

**It does not explain semiconductors or insulators.** For those, band theory and carrier statistics ([[phys-03|conductors, insulators and dielectrics]]) are essential.

**Ohm's law is not universal.** Diodes, discharges, electrolytes at high current, filaments that heat as current rises: all depart from proportionality. "Ohmic" is a property of some materials over some range.

**At small scales, size matters.** Below the mean free path, surface and grain-boundary scattering raise resistivity; at still smaller scales, conduction becomes quantised.

**Superconductivity** \u2014 zero DC resistance below a critical temperature \u2014 is outside the model entirely: it needs the quantum theory of paired electrons (Bardeen, Cooper and Schrieffer, 1957), and appears in practice in MRI magnets, fault-current limiters and a few cable demonstrators.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'p9q1', type: 'numeric',
      prompt: `What is the DC resistance at 20 \u00b0C of 100 m of $2.5\\ \\text{mm}^2$ copper conductor ($\\rho = 1.72\\times10^{-8}\\ \\Omega\\,\\text{m}$)? Give it in ohms.`,
      answer: 0.688, unit: '\u03a9', tolerance: 0.02,
      solution: `$$R = \\frac{\\rho L}{A} = \\frac{1.72\\times10^{-8} \\times 100}{2.5\\times10^{-6}} = 0.688\\ \\Omega$$

For a circuit, remember both the outgoing and the return conductor: a 100 m run has 200 m of conductor in the loop, 1.38 \u03a9. At 10 A that is a 13.8 V drop, about 6 % of 230 V \u2014 more than most wiring rules allow.`,
      hint: `$R = \\rho L/A$, with the area in square metres.`,
    },
    {
      id: 'p9q2', type: 'mcq',
      prompt: `If electrons in a wire drift at a fraction of a millimetre per second, why does a lamp light almost instantly when switched on?`,
      choices: [
        { text: `Because electrons accelerate to near light speed when the switch closes`, why: 'They do not; the drift remains slow.' },
        { text: `Because the field is established along the whole circuit at nearly the speed of light, and electrons everywhere start drifting at once`, correct: true, why: 'Correct. The wire is already full of carriers; the signal is the field, not the electrons.' },
        { text: `Because lamps contain their own electrons`, why: 'The lamp filament is part of the same circuit; the point is that all carriers start moving together.' },
        { text: `Because the current is carried by photons`, why: 'Current in a wire is carried by electrons.' },
      ],
      solution: `The wire is already full of mobile electrons. Closing the switch sets up the electric field throughout the circuit in nanoseconds, propagating at a substantial fraction of the speed of light, guided by the conductors. Every electron, including those already in the filament, begins drifting at once. No individual electron needs to make the trip from the switch.`,
    },
    {
      id: 'p9q3', type: 'mcq',
      prompt: `Why is the resistivity of an alloy such as constantan higher, and less temperature-dependent, than that of pure copper?`,
      choices: [
        { text: `Alloys have fewer free electrons`, why: 'The free-electron density of most alloys is similar to their components.' },
        { text: `The disorder of the alloy adds a large, nearly temperature-independent impurity scattering to the lattice scattering`, correct: true, why: 'Correct. By Matthiessen\u2019s rule, the constant impurity term dominates.' },
        { text: `Alloys are semiconductors`, why: 'Constantan is a metallic alloy.' },
        { text: `The alloy\u2019s atoms do not vibrate`, why: 'All lattices vibrate; it is the relative size of the two contributions that matters.' },
      ],
      solution: `Matthiessen's rule: total resistivity is the sum of contributions from independent scattering mechanisms. In a pure metal, lattice vibrations dominate, and they grow with temperature. In a disordered alloy, the random arrangement of different atoms scatters electrons strongly at every temperature. That large constant term dominates, so the total is high and its fractional change with temperature small \u2014 exactly what a precision resistor needs.`,
    },
    {
      id: 'p9q4', type: 'mcq',
      prompt: `A copper cable has a tabulated resistance of $0.10\\ \\Omega$ at 20 \u00b0C. What is its approximate resistance at 90 \u00b0C ($\\alpha = 0.00393\\ \\text{K}^{-1}$)?`,
      choices: [
        { text: `0.10 \u03a9`, why: 'Resistance rises significantly with temperature in metals.' },
        { text: `0.127 \u03a9`, correct: true, why: 'Correct. $0.10 \\times (1 + 0.00393 \\times 70) = 0.1275$ \u03a9.' },
        { text: `0.45 \u03a9`, why: 'That is $0.10 \\times 90/20$ \u2014 resistance is not proportional to Celsius temperature.' },
        { text: `0.073 \u03a9`, why: 'Resistance of a metal rises, not falls, with temperature.' },
      ],
      solution: `$$R_{90} = R_{20}\\left[1 + \\alpha(90 - 20)\\right] = 0.10 \\times (1 + 0.275) = 0.1275\\ \\Omega$$

A 27 % increase, which matters in voltage-drop and loss calculations: an XLPE cable at full load runs near 90 \u00b0C, and using the 20 \u00b0C figure underestimates its losses by over a quarter.`,
    },
    {
      id: 'p9q5', type: 'mcq',
      prompt: `What did the Tolman\u2013Stewart experiment (1916) establish?`,
      choices: [
        { text: `That resistance depends on temperature`, why: 'That was known long before.' },
        { text: `That the mobile charge carriers in metals have the electron\u2019s charge-to-mass ratio`, correct: true, why: 'Correct. Stopping a spinning coil produced a pulse of current from the carriers\u2019 inertia, whose size gave $e/m$.' },
        { text: `That electrons are waves`, why: 'That was electron diffraction, in 1927.' },
        { text: `That current travels at the speed of light`, why: 'Not what this experiment measured.' },
      ],
      solution: `Tolman and Stewart spun a coil and stopped it suddenly. The free charges, by inertia, briefly kept moving relative to the lattice, producing a pulse of current through a galvanometer. The total charge that flowed depends on the carriers' mass-to-charge ratio, and the value they found matched the electron's. It was the direct proof that the current in a metal is carried by electrons.`,
    },
  ],

  problems: [
    {
      id: 'p9p1', level: 1,
      statement: `Copper has resistivity $1.68\\times10^{-8}\\ \\Omega\\,\\text{m}$ at room temperature and $8.49\\times10^{28}$ free electrons per cubic metre.

Use the Drude formula to find the mean free time, the mobility, and \u2014 taking the Fermi speed as $1.57\\times10^{6}$ m/s \u2014 the mean free path.`,
      solution: `**Mean free time**, from $\\rho = m/(ne^2\\tau)$:

$$\\tau = \\frac{m}{ne^2\\rho} = \\frac{9.109\\times10^{-31}}{8.49\\times10^{28} \\times (1.602\\times10^{-19})^2 \\times 1.68\\times10^{-8}}$$

Denominator: $8.49\\times10^{28} \\times 2.566\\times10^{-38} \\times 1.68\\times10^{-8} = 3.66\\times10^{-17}$.

$$\\tau = 2.49\\times10^{-14}\\ \\text{s} \\approx 25\\ \\text{fs}$$

**Mobility:**

$$\\mu = \\frac{e\\tau}{m} = \\frac{1.602\\times10^{-19} \\times 2.49\\times10^{-14}}{9.109\\times10^{-31}} = 4.4\\times10^{-3}\\ \\text{m}^2/\\text{V\\,s}$$

**Mean free path:**

$$\\ell = v_F\\tau = 1.57\\times10^{6} \\times 2.49\\times10^{-14} = 3.9\\times10^{-8}\\ \\text{m} \\approx 40\\ \\text{nm}$$

About 150 atomic spacings. Electrons in copper travel a surprisingly long way between collisions \u2014 because a perfect lattice does not scatter them at all; only its vibrations and defects do.`,
      answer: `$\\tau \\approx 25$ fs, $\\mu \\approx 4.4\\times10^{-3}$ m\u00b2/(V\u00b7s), mean free path about 40 nm.`,
    },
    {
      id: 'p9p2', level: 2,
      statement: `A motor's stator winding measures $0.250\\ \\Omega$ at an ambient of 20 \u00b0C before a heat run, and $0.300\\ \\Omega$ immediately after.

Find the average winding temperature and temperature rise, using the copper relation $\\frac{R_2}{R_1} = \\frac{234.5 + T_2}{234.5 + T_1}$. Explain where 234.5 comes from and why this method gives an average rather than the hot-spot temperature.`,
      solution: `**Temperature:**

$$T_2 = \\frac{R_2}{R_1}(234.5 + T_1) - 234.5 = 1.2 \\times 254.5 - 234.5 = 70.9\\ ^\\circ\\text{C}$$

**Rise:** $70.9 - 20 = 50.9$ K.

**Where 234.5 comes from.** Copper's resistance near room temperature is close to proportional to $(T + 234.5)$: extrapolating the linear part of its resistance\u2013temperature curve backwards, it would reach zero at \u2212234.5 \u00b0C. It is the reciprocal of the temperature coefficient referred to 0 \u00b0C, $1/\\alpha_0 = 1/0.004264$. (Aluminium uses 225.) The ratio form avoids needing to know $\\alpha$ at a particular reference temperature.

**Why an average.** The DC resistance is the sum of the resistances of every part of the winding, each at its own temperature. Hot parts and cool parts both contribute in proportion to their length, so the measurement gives a length-weighted average. The hottest spot \u2014 typically in the slot or end winding furthest from cooling \u2014 is hotter, often by 10 K or more. Standards therefore define insulation-class limits for the average-by-resistance method lower than the hot-spot limit, and hot spots are measured directly with embedded detectors when it matters.

**Practical points.** Measure immediately after shutdown, with a series of readings extrapolated back to the moment of switch-off, since the winding cools fast. Use a four-wire measurement: a winding of a fraction of an ohm is easily swamped by lead and contact resistance.`,
      answer: `Average winding temperature about 70.9 \u00b0C, a rise of 50.9 K. 234.5 is copper\u2019s inferred zero-resistance temperature (\u2212234.5 \u00b0C), i.e. $1/\\alpha_0$. The method averages over the winding\u2019s length; the hot spot is hotter.`,
    },
    {
      id: 'p9p3', level: 3,
      statement: `A feeder must carry 400 A at 50 Hz with a DC resistance not exceeding $0.05\\ \\Omega/\\text{km}$ at 20 \u00b0C. Compare copper ($\\rho = 1.72\\times10^{-8}\\ \\Omega\\,\\text{m}$, density 8960 kg/m\u00b3) and aluminium ($2.82\\times10^{-8}$, 2700 kg/m\u00b3) conductors meeting this requirement.

Find the cross-sections, the masses per kilometre and the diameters of equivalent solid round conductors. Then assess the AC behaviour and the practical issues that decide the choice.`,
      solution: `**Cross-sections** from $A = \\rho L/R$ with $R/L = 5\\times10^{-5}\\ \\Omega/\\text{m}$:

- Copper: $A = 1.72\\times10^{-8}/5\\times10^{-5} = 3.44\\times10^{-4}$ m\u00b2 = 344 mm\u00b2
- Aluminium: $2.82\\times10^{-8}/5\\times10^{-5} = 564$ mm\u00b2

Aluminium needs 1.64 times the area.

**Mass per km:**

- Copper: $3.44\\times10^{-4} \\times 1000 \\times 8960 = 3080$ kg
- Aluminium: $5.64\\times10^{-4} \\times 1000 \\times 2700 = 1520$ kg

Aluminium is **half the mass** for the same resistance. With aluminium typically a fraction of copper's price per kilogram, the cost difference is large.

**Diameters** of equivalent solid round conductors: copper 20.9 mm, aluminium 26.8 mm \u2014 28 % larger.

**AC behaviour.** At 50 Hz the skin depth is about 9.3 mm in copper and 11.9 mm in aluminium. A solid conductor of radius 10.5 mm (copper) or 13.4 mm (aluminium) is comparable to the skin depth, so current crowds towards the surface and the AC resistance rises above the DC value \u2014 typically a few per cent at these sizes, more for larger ones, plus proximity effect from the other phases. Stranded or segmented conductors reduce it. Interestingly, aluminium's larger skin depth roughly matches its larger radius, so the AC/DC ratio is similar for both.

**Practical issues that decide it.**

*For aluminium:* lower mass and cost; easier handling of long runs; widely used for overhead lines (with steel reinforcement, ACSR) and large underground cables.

*Against aluminium:*
- A larger diameter means more insulation, larger ducts and glands, and more space in switchgear.
- Its surface oxide and tendency to creep under pressure make terminations more demanding: proper lugs, contact compound, and hardware that maintains pressure. Historic failures of aluminium branch wiring in buildings came from exactly this.
- Lower fatigue strength; unsuitable for flexible or vibrating connections.

*For copper:* compact, robust terminations, better for confined spaces, flexible connections and frequent connection points.

**Typical decision.** Long feeders and overhead lines: aluminium. Switchgear internals, motor leads, short runs with many terminations and confined routes: copper. This feeder at 400 A over a long run is a good aluminium candidate if the terminations are done properly; within a building or panel, copper.`,
      answer: `Cu 344 mm\u00b2 (3.08 t/km, 20.9 mm \u2300); Al 564 mm\u00b2 (1.52 t/km, 26.8 mm \u2300) \u2014 half the mass for the same resistance. Skin depths ~9\u201312 mm mean a few per cent AC uplift for both. Choose aluminium for long runs if terminations are done properly; copper where space, flexibility and many joints matter.`,
    },
  ],
}
