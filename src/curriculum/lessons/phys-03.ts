import type { WrittenLesson } from './index'

export const phys03: WrittenLesson = {
  id: 'phys-03',
  story: 'Copper and glass both contain about 10\u00b2\u2074 electrons per cubic centimetre. One carries a kiloampere; the other holds off a hundred kilovolts. The difference is not how many electrons there are, but how much it costs to set one free.',
  sections: [
    {
      stage: 'history',
      title: 'Conductors, non-conductors, and a puzzle that took two centuries',
      blocks: [
        { kind: 'prose', text: `In 1729 Stephen Gray found that the "electric virtue" of a rubbed glass tube could be carried along a packthread hundreds of feet long — but only if the thread was hung from silk, not from metal wire. Some materials carried electricity away; others held it. Desaguliers named them **conductors** and **electrics** (insulators), and that sorting was the first piece of materials science in the subject.

For two centuries the sorting stayed empirical. Ohm (1827) and later experimenters measured resistivities spanning a staggering range: silver about $1.6 \\times 10^{-8}\\ \\Omega\\,\\text{m}$, good glass above $10^{12}$, fused quartz near $10^{17}$ — some twenty-five orders of magnitude, the widest range of any common physical property. Faraday in 1833 noticed something stranger: silver sulphide conducted *better* as it got hotter, the opposite of a metal. Nobody could explain it.

The classical electron theory of Drude (1900) explained metallic conduction roughly but not why insulators exist. The answer needed quantum mechanics. In 1928 Felix Bloch showed that an electron wave in a periodic crystal can travel without scattering off the ions at all, and in 1931 Alan Wilson used Bloch's result to explain why some crystals conduct and others do not: the allowed electron energies form **bands** separated by forbidden **gaps**, and what matters is whether a band is partly filled. Wilson's paper also explained Faraday's sulphide. It was a semiconductor.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why an engineer needs the reason, not just the table',
      blocks: [
        { kind: 'prose', text: `A table of resistivities is enough to size a cable. It is not enough to answer the questions that decide whether equipment survives:

- Why does insulation that tests perfectly at 20 °C leak at 90 °C, and why does the leakage roughly double every ten degrees?
- Why does a silicon device stop working near 175 °C while a silicon-carbide one runs at 200 °C and above?
- Why does a cable's insulation resistance fall when it gets damp, while the copper is unaffected?
- Why do some materials store far more energy in an electric field than others — and why does that stored energy depend on temperature and voltage?

All of these turn on the same idea: how much energy it takes to free a charge carrier, and what happens to bound charges that cannot be freed. That is this lesson.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'From atomic levels to crystal bands',
      blocks: [
        { kind: 'prose', text: `An isolated atom has sharp, discrete electron energy levels. Bring two atoms close and each level splits into two, because the electrons' wavefunctions overlap and the combined system has two slightly different states where each atom had one. Bring $N$ atoms together in a crystal and each level splits into $N$ closely spaced levels — and with $N \\sim 10^{23}$, those levels are so dense they form a continuous **band**.

Between bands there may be ranges of energy where no electron state exists at all: **band gaps**. The highest band containing electrons at absolute zero is the **valence band**; the next one up is the **conduction band**.

The crucial point, Wilson's insight, is that **a completely full band carries no current**. Applying a field cannot change the momentum of the electrons in it, because every state they could move into is already occupied — so for every electron moving one way there is another moving the opposite way. Current needs a band with empty states near the occupied ones.

- In a **metal** the highest occupied band is only partly filled (copper's single valence electron per atom half-fills its band). Electrons have empty states right next to them and respond to the smallest field.
- In an **insulator** the valence band is full, and the conduction band lies several electron-volts higher. Thermal energy at room temperature is about $0.025$ eV — far too little to lift electrons across.
- In a **semiconductor** the arrangement is the same, but the gap is small enough (around 1 eV) that a small, strongly temperature-dependent fraction of electrons is thermally lifted into the conduction band, leaving behind **holes** that also carry current.` },
        { kind: 'figure', figure: 'band-diagram', caption: 'Bands for a metal, a semiconductor and an insulator. What distinguishes them is not the number of electrons but whether the highest occupied band has empty states within reach \u2014 and, if it is full, how large the gap above it is.' },
      ],
    },
    {
      stage: 'intuition',
      title: 'A car park, and the cost of a free electron',
      blocks: [
        { kind: 'prose', text: `Think of a band as a multi-storey car park. A full floor is gridlocked: every space is taken, so no car can move, no matter how hard you push. A half-empty floor flows freely. A metal is a half-empty floor.

An insulator is a full floor with the next floor far above, reachable only by a ramp so steep that almost no car makes it. A semiconductor is the same building with a gentler ramp: a few cars make it up by chance (the warmer it is, the more), and each one leaves a gap behind on the full floor, so cars there can shuffle too. The gap moving backwards through the queue *is* the hole.

What sets the number of cars that make it up is the ratio of the ramp height to the typical thermal energy $kT$. That ratio sits in an exponent, which is why the numbers are so extreme: doubling the gap does not halve the number of free carriers, it squares the suppression.` },
        { kind: 'callout', tone: 'intuition', title: 'Dielectrics: charge that cannot leave, but can lean', text: `An insulator still contains bound charges, and a field pulls on them. Electron clouds shift relative to nuclei; polar molecules rotate partly into line. No charge leaves its atom, but the material becomes **polarised**: a thin layer of net bound charge appears on each surface, opposing the applied field. That is why putting an insulator between capacitor plates raises the capacitance \u2014 the material lets more free charge sit on the plates for the same voltage. An insulator used this way is called a **dielectric**.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Thermal excitation across the gap',
      blocks: [
        { kind: 'prose', text: `The probability that a state at energy $E$ is occupied in thermal equilibrium is given by the Fermi–Dirac distribution. Far above the Fermi level it reduces to the Boltzmann factor $e^{-(E-E_F)/kT}$. In a pure (intrinsic) semiconductor the Fermi level sits near mid-gap, so the density of thermally generated carriers scales as $e^{-E_g/2kT}$. The factor of two arises because each excitation creates an electron *and* a hole, and the equilibrium is a balance between generation and recombination of pairs.

Two consequences dominate practice.

**Gap size controls everything exponentially.** Silicon ($E_g = 1.12$ eV) has about $10^{10}$ intrinsic carriers per cm³ at room temperature. Silicon carbide (3.26 eV) has about $10^{-8}$ — eighteen orders of magnitude fewer. That is why wide-bandgap devices can run hot: their intrinsic leakage stays negligible at temperatures where silicon's has swamped any doping.

**Insulators are not perfect.** Real insulators conduct weakly through impurities, defects, absorbed moisture and ionic motion, each thermally activated with its own energy. The result is an insulation resistance that falls roughly exponentially with temperature. In polymers this often appears as a rule of thumb: insulation resistance halves for every 8–10 °C rise.` },
        { kind: 'table',
          caption: 'Band gaps at room temperature, and what they mean in practice.',
          head: ['Material', 'Gap (eV)', 'Role'],
          rows: [
            ['Germanium', '0.66', 'Early transistors; leaky above ~70 \u00b0C'],
            ['Silicon', '1.12', 'Almost all electronics; junctions limited to ~150\u2013175 \u00b0C'],
            ['Gallium arsenide', '1.42', 'RF and optoelectronics'],
            ['Silicon carbide', '3.26', 'Power devices to 1700 V and above; high temperature'],
            ['Gallium nitride', '3.4', 'Fast power switches, LEDs, RF power'],
            ['Diamond', '5.5', 'Insulator at room temperature; research power devices'],
            ['Silica (glass)', '~9', 'Insulator; gate oxide in MOSFETs'],
          ] },
      ],
    },
    {
      stage: 'principles',
      title: 'Three numbers that describe a material electrically',
      blocks: [
        { kind: 'equation',
          tex: '\\sigma = n e \\mu',
          name: 'Conductivity from carriers',
          meaning: `Conductivity is the product of how many mobile carriers there are ($n$), the charge each carries, and how easily each one moves ($\\mu$, the mobility: drift speed per unit field). Metals have enormous $n$ and modest $\\mu$; semiconductors have modest $n$ that can be controlled by doping and temperature. Insulators have $n$ so small that nothing else matters.`,
          symbols: [
            { sym: '\\sigma', desc: 'conductivity, the reciprocal of resistivity', unit: 'S/m' },
            { sym: 'n', desc: 'density of mobile carriers', unit: 'm\u207b\u00b3' },
            { sym: '\\mu', desc: 'carrier mobility', unit: 'm\u00b2/(V\u00b7s)' },
          ] },
        { kind: 'equation',
          tex: 'n_i \\propto T^{3/2}\\, e^{-E_g / 2kT}',
          name: 'Intrinsic carrier density',
          meaning: `How many electron\u2013hole pairs thermal agitation creates in a pure semiconductor. The power of $T$ is a slow correction; the exponential is everything. It is why device leakage roughly doubles every 8\u201310 \u00b0C in silicon, and why the maximum junction temperature of a device is set by its band gap.`,
          symbols: [
            { sym: 'E_g', desc: 'band gap', unit: 'eV' },
            { sym: 'k', desc: 'Boltzmann constant, 8.617\u00d710\u207b\u2075', unit: 'eV/K' },
          ] },
        { kind: 'equation',
          tex: '\\varepsilon = \\varepsilon_r \\varepsilon_0, \\qquad E_{\\text{bd}}',
          name: 'Relative permittivity and dielectric strength',
          meaning: `A dielectric is characterised by how strongly it polarises ($\\varepsilon_r$, how many times it multiplies capacitance compared with vacuum) and by the field it withstands before breaking down ($E_{\\text{bd}}$, in V/m). The two are often in tension: very high-permittivity ceramics tend to have lower strength and stronger dependence on voltage and temperature. Choosing a capacitor dielectric is choosing a point on that trade-off.`,
          symbols: [
            { sym: '\\varepsilon_r', desc: 'relative permittivity', unit: '\u2014' },
            { sym: 'E_{\\text{bd}}', desc: 'breakdown field strength', unit: 'V/m' },
          ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'What an exponent does',
      blocks: [
        { kind: 'example',
          title: 'Silicon versus silicon carbide at 200 \u00b0C',
          given: `$E_g = 1.12$ eV for Si and $3.26$ eV for SiC. $k = 8.617 \\times 10^{-5}$ eV/K. Compare the Boltzmann factors $e^{-E_g/2kT}$ at 300 K and 473 K.`,
          find: `How much each material's intrinsic carrier density rises from 27 \u00b0C to 200 \u00b0C (ignoring the slow $T^{3/2}$ factor), and the ratio of SiC to Si at 200 \u00b0C.`,
          steps: [
            { text: `**Thermal energies:**`, tex: 'kT_{300} = 0.02585\\ \\mathrm{eV}, \\qquad kT_{473} = 0.04076\\ \\mathrm{eV}' },
            { text: `**Silicon exponents:**`, tex: '\\frac{1.12}{2\\times0.02585} = 21.66, \\qquad \\frac{1.12}{2\\times0.04076} = 13.74' },
            { text: `**Rise for silicon:**`, tex: 'e^{21.66-13.74} = e^{7.92} \\approx 2.8\\times10^{3}' },
            { text: `**Silicon carbide exponents and rise:**`, tex: '\\frac{3.26}{0.0517} = 63.06,\; \\frac{3.26}{0.0815} = 39.99, \\quad e^{23.07} \\approx 1.0\\times10^{10}' },
            { text: `**SiC relative to Si at 200 \u00b0C:**`, tex: 'e^{-(39.99-13.74)} = e^{-26.25} \\approx 4\\times10^{-12}' },
          ],
          answer: `Silicon's intrinsic carrier density rises about three-thousandfold from room temperature to 200 \u00b0C; SiC's rises ten-billionfold \u2014 but from such a low start that at 200 \u00b0C it is still some $10^{11}$ times below silicon's.`,
          check: `The relative rise is *larger* for the wide-gap material, which surprises people. What matters for design is the absolute level: silicon at 200 \u00b0C has enough intrinsic carriers to rival typical doping and make junctions leak badly, while SiC is nowhere near. That is the physical reason SiC MOSFETs are rated to higher junction temperatures.` },
      ],
    },
    {
      stage: 'applications',
      title: 'The three classes at work',
      blocks: [
        { kind: 'prose', text: `**Conductors.** Copper for windings, cables and busbars; aluminium for overhead lines and large cables, where its lower density outweighs its higher resistivity; silver for contacts; gold for plating connectors that must not oxidise.

**Semiconductors.** Silicon for nearly all integrated circuits and most power devices below about 1 kV; SiC for traction inverters, EV drives and solar inverters where efficiency and temperature matter; GaN for fast chargers and high-frequency converters. The physics of [[elec-01|semiconductors]] and [[elec-02|the p-n junction]] builds directly on the band picture here.

**Insulators.** XLPE (cross-linked polyethylene) in medium- and high-voltage cables; porcelain, glass and silicone-rubber composites for line insulators; oil-impregnated paper and pressboard in transformers; epoxy for cast-resin transformers and bushings; mica in motor windings.

**Dielectrics.** Polypropylene film in power capacitors; ceramics (C0G for stability, X7R for density) in electronics; aluminium oxide grown electrolytically for high capacitance per volume. The choice of dielectric is developed in [[phys-08|capacitance]].` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Insulation as a temperature-limited system',
      blocks: [
        { kind: 'prose', text: `**Thermal classes.** Electrical insulation is rated by the temperature it can sustain for its design life: class B 130 °C, F 155 °C, H 180 °C (IEC 60085). A common rule of thumb from Arrhenius ageing — the chemical reactions that degrade polymers are thermally activated, just like carrier generation — is that insulation life halves for every 8–10 °C above rated temperature. Running a motor 10 °C hot can cost half its life.

**Insulation resistance testing.** Megger tests apply 500 V to 5 kV DC and measure leakage. Because insulation resistance falls with temperature, readings are corrected to a reference temperature (often 40 °C) before comparison with past results. The *polarisation index* — the ratio of the 10-minute to 1-minute reading — separates the absorption current of a healthy dielectric polarising slowly from the steady leakage of a damp or contaminated one.

**Junction temperature limits.** Silicon power devices are typically rated to $T_j = 150$ or $175$ °C; SiC devices to $175$–$200$ °C. Thermal design of a converter — heatsink, interface material, cooling — exists to keep the junction below that limit at worst-case load and ambient.

**Moisture.** Water is polar ($\\varepsilon_r \\approx 80$) and dissolves ions, so moisture in insulation raises both its loss and its conductivity. Transformer oil is dried and monitored for water content; cable terminations are sealed; outdoor insulators are shaped with sheds so that part of the surface always stays dry.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where the band picture is not the whole story',
      blocks: [
        { kind: 'prose', text: `**Amorphous materials have no crystal.** Glass and most polymers are disordered, so Bloch's theorem does not strictly apply. They still have a gap in a useful sense, but with tails of localised states inside it that trap carriers.

**Insulators often conduct by ions, not electrons.** Glass conducts mainly through migrating sodium ions; much of the leakage in polymer insulation is ionic impurity. Band theory says nothing about this.

**Breakdown is not described by $\\sigma$.** Above a critical field, carriers gain enough energy between collisions to free others (avalanche), or the material is damaged by partial discharges in voids, or by electrical trees growing from defects. Dielectric strength depends on thickness, time, temperature, frequency and defects, and is a statistical property. Datasheet values are for specific test conditions.

**Permittivity is not a constant.** It varies with frequency (polarisation mechanisms drop out as frequency rises), with temperature, and in ferroelectric ceramics strongly with applied voltage — an X7R capacitor can lose most of its capacitance at its rated DC voltage.

**Superconductors are something else again.** Below a critical temperature some materials lose all DC resistance; the mechanism is collective pairing of electrons and lies outside this picture. See [[adv-09|superconductivity]].` },
      ],
    },
  ],

  quiz: [
    {
      id: 'p3q1', type: 'mcq',
      prompt: `According to band theory, why does a completely filled band carry no current even though it contains many electrons?`,
      choices: [
        { text: `Electrons in a full band have zero velocity`, why: 'They have a full range of velocities; the point is that they cancel.' },
        { text: `Every state an electron could move into is already occupied, so a field cannot produce a net imbalance of momentum`, correct: true, why: 'Correct. The contributions of electrons moving each way cancel exactly and cannot be unbalanced.' },
        { text: `The electrons in a full band are bound to nuclei by the strong force`, why: 'The strong force acts on nucleons, not electrons.' },
        { text: `A full band has a net positive charge`, why: 'A full band together with its ions is electrically neutral.' },
      ],
      solution: `For every electron state with momentum $\\vec{k}$ in a band, there is a state with $-\\vec{k}$. In a full band both are occupied, so the total current is zero. A field tries to shift electrons to higher momentum, but there are no empty states to shift into. The distribution cannot change, so no net current flows. Current requires a partly filled band \u2014 either natively, as in metals, or by thermally exciting electrons across a gap, as in semiconductors.`,
    },
    {
      id: 'p3q2', type: 'mcq',
      prompt: `Why can SiC power devices operate at higher junction temperatures than silicon ones?`,
      choices: [
        { text: `SiC conducts heat away better, so junctions never get hot`, why: 'SiC does have higher thermal conductivity, which helps cooling, but that is not why its temperature *limit* is higher.' },
        { text: `Its wider band gap keeps the intrinsic carrier density, and therefore leakage, negligible at temperatures where silicon\u2019s becomes large`, correct: true, why: 'Correct. The exponential dependence on $E_g$ dominates.' },
        { text: `SiC has more free electrons than silicon`, why: 'At a given temperature, intrinsic SiC has vastly fewer.' },
        { text: `SiC is a metal`, why: 'It is a wide-bandgap semiconductor.' },
      ],
      solution: `Intrinsic carrier density varies as $e^{-E_g/2kT}$. With $E_g = 3.26$ eV versus 1.12 eV, SiC's intrinsic density at 200 °C is still some $10^{11}$ times below silicon's. In silicon at high temperature, thermally generated carriers rival the deliberate doping and the junction leaks heavily; in SiC that point is reached only at temperatures far higher than the packaging can survive. In practice the package, not the semiconductor, limits SiC devices.`,
    },
    {
      id: 'p3q3', type: 'numeric',
      prompt: `Using only the Boltzmann factor $e^{-E_g/2kT}$, by what factor does the intrinsic carrier density of silicon ($E_g = 1.12$ eV) rise between 300 K and 350 K? Take $k = 8.617\\times10^{-5}$ eV/K.`,
      answer: 22.1, unit: '\u00d7', tolerance: 0.05,
      solution: `$$\\frac{E_g}{2k} = \\frac{1.12}{2 \\times 8.617\\times10^{-5}} = 6499\\ \\text{K}, \\qquad \\frac{1}{300} - \\frac{1}{350} = 4.762\\times10^{-4}\\ \\text{K}^{-1}$$

$$\\text{ratio} = e^{6499 \\times 4.762\\times10^{-4}} = e^{3.095} \\approx 22$$

Including the slow $T^{3/2}$ factor, $(350/300)^{1.5} = 1.26$, the full ratio is about 28.

A fifty-degree rise multiplies intrinsic carriers more than twentyfold. That is why leakage currents in silicon devices are always specified at temperature, and why a datasheet leakage figure at 25 \u00b0C says little about a device running at 125 \u00b0C.`,
      hint: `Compute $\\exp\\!\\left[\\frac{E_g}{2k}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)\\right]$.`,
    },
    {
      id: 'p3q4', type: 'mcq',
      prompt: `A motor's insulation resistance measures 2 G\u03a9 at 20 \u00b0C one year and 400 M\u03a9 at 40 \u00b0C the next. Assuming resistance halves every 10 \u00b0C, what does this indicate?`,
      choices: [
        { text: `Severe deterioration: a fivefold drop`, why: 'The two readings are at different temperatures and cannot be compared directly.' },
        { text: `Roughly no change once corrected: 400 M\u03a9 at 40 \u00b0C corresponds to about 1.6 G\u03a9 at 20 \u00b0C`, correct: true, why: 'Correct. Two halvings over 20 \u00b0C means multiplying by four to refer the reading back to 20 \u00b0C.' },
        { text: `Improvement, because the reading is higher`, why: 'The 40 \u00b0C reading is lower, not higher.' },
        { text: `The test is invalid because insulation resistance does not depend on temperature`, why: 'It depends strongly on temperature, which is the point of the question.' },
      ],
      solution: `Insulation resistance must be compared at the same temperature. A 20 °C difference at "halves every 10 °C" is a factor of four, so 400 MΩ at 40 °C corresponds to about 1.6 GΩ at 20 °C \u2014 a modest 20 % fall, within normal variation for a field measurement. Uncorrected, it looks like a fivefold collapse. Trend analysis of insulation is meaningful only after temperature correction, which is why test standards specify a reference temperature.`,
    },
    {
      id: 'p3q5', type: 'mcq',
      prompt: `Which statement about dielectrics is correct?`,
      choices: [
        { text: `A dielectric increases capacitance by conducting charge between the plates`, why: 'A good dielectric conducts almost nothing; its effect is polarisation.' },
        { text: `Polarisation of bound charges partly cancels the field inside, so more free charge sits on the plates for the same voltage`, correct: true, why: 'Correct. That is the origin of $\\varepsilon_r > 1$.' },
        { text: `A higher permittivity always means a higher breakdown strength`, why: 'Often the opposite: high-permittivity ceramics tend to break down at lower fields.' },
        { text: `Permittivity is independent of frequency and voltage`, why: 'It varies with both, dramatically so for ferroelectric ceramics.' },
      ],
      solution: `In a field, bound charges shift or align without leaving their atoms. The result is a layer of bound charge at each surface of the dielectric, opposite in sign to the adjacent plate. It partly cancels the field, so for the same voltage between the plates more free charge can sit on them \u2014 capacitance rises by $\\varepsilon_r$. Permittivity and breakdown strength are separate properties, often in tension.`,
    },
  ],

  problems: [
    {
      id: 'p3p1', level: 1,
      statement: `Using $\\sigma = ne\\mu$, compare copper ($n = 8.49\\times10^{28}\\ \\text{m}^{-3}$, $\\mu = 4.3\\times10^{-3}\\ \\text{m}^2/\\text{V s}$) with intrinsic silicon at room temperature ($n = p = 1.0\\times10^{16}\\ \\text{m}^{-3}$, $\\mu_n = 0.14$, $\\mu_p = 0.045\\ \\text{m}^2/\\text{V s}$).

Find each conductivity and resistivity, and explain where the difference comes from.`,
      solution: `**Copper:**

$$\\sigma = 8.49\\times10^{28} \\times 1.602\\times10^{-19} \\times 4.3\\times10^{-3} = 5.85\\times10^{7}\\ \\text{S/m}$$

$$\\rho = 1.71\\times10^{-8}\\ \\Omega\\,\\text{m}$$

which matches the handbook value. 

**Intrinsic silicon** \u2014 electrons and holes both contribute:

$$\\sigma = e\\,n_i(\\mu_n + \\mu_p) = 1.602\\times10^{-19} \\times 10^{16} \\times 0.185 = 2.96\\times10^{-4}\\ \\text{S/m}$$

$$\\rho \\approx 3.4\\times10^{3}\\ \\Omega\\,\\text{m}$$

**Ratio:** about $2\\times10^{11}$.

**Where it comes from.** Silicon's mobilities are *higher* than copper's \u2014 electrons move more freely in a pure semiconductor crystal than in a metal crowded with other electrons. The entire difference is in carrier density: $8.5\\times10^{28}$ against $10^{16}$, a factor of nearly $10^{13}$. That is why doping works: adding one phosphorus atom per ten million silicon atoms raises $n$ by about a millionfold and makes silicon a useful conductor, under precise control.`,
      answer: `Copper $\\sigma \\approx 5.9\\times10^{7}$ S/m ($\\rho \\approx 1.7\\times10^{-8}\\ \\Omega$m); intrinsic Si $\\sigma \\approx 3\\times10^{-4}$ S/m ($\\rho \\approx 3.4$ k$\\Omega$m). The difference is entirely carrier density; silicon\u2019s mobility is actually higher.`,
    },
    {
      id: 'p3p2', level: 2,
      statement: `A motor winding rated insulation class F (155 \u00b0C) normally runs at a hot-spot of 140 \u00b0C. After a cooling fan fails partially, it runs at 160 \u00b0C.

Using the rule that insulation life halves for every 10 \u00b0C rise, estimate the change in expected life. Then explain the physical basis of the rule and two limits on applying it.`,
      solution: `**Life ratio.** The rise is 20 \u00b0C, two halvings:

$$\\frac{L_{160}}{L_{140}} = 2^{-20/10} = \\frac{1}{4}$$

If the winding was designed for, say, 20 years at 140 \u00b0C, it can now be expected to last about 5.

**Physical basis.** Polymer insulation degrades by chemical reactions \u2014 oxidation, chain scission, loss of volatile plasticisers \u2014 whose rates follow the Arrhenius law $k \\propto e^{-E_a/kT}$, the same Boltzmann factor that governs carrier generation. Over a limited temperature range, an Arrhenius rate with a typical activation energy of around 1 eV roughly doubles for each 8\u201312 \u00b0C rise, which gives the "10-degree rule".

Check with the Arrhenius form: with $E_a = 1.0$ eV between 413 K and 433 K,

$$\\frac{E_a}{k}\\left(\\frac{1}{413} - \\frac{1}{433}\\right) = 11\\,605 \\times 1.118\\times10^{-4} = 1.30, \\quad e^{1.30} = 3.7$$

close to the factor of four from the rule.

**Limits.**

1. *The rule is an approximation to an exponential.* It is reasonable within a few tens of degrees; far from the rated point, the real activation energy matters and the rule can be badly off.
2. *Thermal ageing is not the only mechanism.* Partial discharge, especially under fast-switching inverter supplies, vibration, contamination and moisture can dominate. A winding may fail far sooner than thermal ageing predicts if any of these is present \u2014 and the 10-degree rule then says nothing.

Practical consequence: restore the cooling. A failing fan is a quarter-life event even though nothing visibly happens.`,
      answer: `Life falls to about a quarter (two halvings for a 20 \u00b0C rise). The rule approximates Arrhenius ageing with $E_a \\approx 1$ eV; it fails far from the rated temperature and ignores other ageing mechanisms such as partial discharge.`,
    },
    {
      id: 'p3p3', level: 3,
      statement: `You are choosing the power semiconductor technology for a 50 kW inverter in an enclosed motor drive where the coolant can reach 85 \u00b0C. Candidate devices: Si IGBT ($T_{j,\\max} = 150\\ ^\\circ\\text{C}$) and SiC MOSFET ($T_{j,\\max} = 175\\ ^\\circ\\text{C}$). Junction-to-coolant thermal resistance per device is $0.25\\ \\text{K/W}$ in both cases.

Estimate how much power each device can dissipate, explain the physics that sets each $T_{j,\\max}$, and argue which technology you would choose, identifying what besides the semiconductor limits the SiC option.`,
      solution: `**Allowable dissipation per device**, with a design margin of 25 \u00b0C below the rated maximum:

*Si IGBT:* allowable junction temperature 125 \u00b0C; rise above coolant 40 K.

$$P_{\\max} = \\frac{40}{0.25} = 160\\ \\text{W}$$

*SiC MOSFET:* allowable 150 \u00b0C; rise 65 K.

$$P_{\\max} = \\frac{65}{0.25} = 260\\ \\text{W}$$

The SiC device has over 60 % more thermal headroom with the same cooling.

**What sets each limit.** In silicon, $T_{j,\\max}$ is set by intrinsic carriers: as shown in this lesson, $n_i$ rises roughly a thousandfold between room temperature and 200 \u00b0C, junction leakage grows exponentially, and leakage itself dissipates power \u2014 a positive-feedback path to thermal runaway. The 150\u2013175 \u00b0C rating leaves margin from that. In SiC, the 3.26 eV gap keeps intrinsic leakage negligible far above 300 \u00b0C. Its 175 \u00b0C rating is set by the *package* \u2014 die attach, bond wires, encapsulant, the gate oxide's long-term reliability \u2014 not by the semiconductor.

**Losses also differ.** SiC MOSFETs switch much faster than IGBTs, with lower switching loss, so at a given switching frequency they dissipate less in the first place. The combination \u2014 less loss and more headroom \u2014 is what makes SiC dominant in traction inverters.

**Choice.** SiC, for an 85 \u00b0C coolant. With silicon, the 40 K available rise severely limits the current per device; you would need more devices in parallel or a lower coolant temperature.

**What limits the SiC option.**
- *Package and module reliability.* Temperature *cycling* fatigues solder and bond wires; higher operating temperature with the same swings shortens life. Sintered silver die attach and copper clips address this.
- *Gate oxide.* The SiC/SiO\u2082 interface is less perfect than Si/SiO\u2082; threshold drift at high temperature must be qualified.
- *Faster switching moves the problem.* High $\\dd v/\\dd t$ stresses motor insulation and causes electromagnetic interference \u2014 partial discharge in windings becomes a concern (see the previous problem).
- *Cost*, though falling.

The band gap moves the limit from the silicon to the system. That is the general pattern with wide-bandgap devices.`,
      answer: `About 160 W per Si IGBT versus 260 W per SiC MOSFET with 25 \u00b0C margin. Silicon\u2019s limit is intrinsic-carrier leakage; SiC\u2019s is the package and gate oxide. Choose SiC, and design for module thermal cycling, gate-oxide reliability and the insulation/EMI effects of fast switching.`,
    },
  ],
}
