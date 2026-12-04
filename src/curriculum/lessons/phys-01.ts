import type { WrittenLesson } from './index'

export const phys01: WrittenLesson = {
  id: 'phys-01',
  story: 'For a century the subject has measured what electricity does without knowing what it is. In 1897 a glowing beam in an evacuated tube is bent by a magnet, and the thing that carries the current turns out to be a particle two thousand times lighter than the lightest atom.',
  sections: [
    {
      stage: 'history',
      title: 'From atoms of matter to atoms of electricity',
      blocks: [
        { kind: 'prose', text: `By 1830 chemists had good reasons to believe matter came in atoms — Dalton's work from 1803 onwards explained why elements combine in fixed proportions. Electricity had no such picture. It was a "fluid", or two fluids, or a state of strain in the ether, depending on whom you asked.

The first hint that electricity might also come in pieces was Faraday's, in 1833–34. His laws of electrolysis showed that a fixed quantity of electricity always liberates chemically equivalent amounts of different substances: the charge that deposits one gram of hydrogen deposits 32 grams of copper, which is exactly half copper's atomic mass, because copper ions carry twice the charge. If every ion carries a whole number of some basic charge, the arithmetic works. Faraday did not commit to that conclusion. Helmholtz did, in his Faraday Lecture of 1881: if matter is atomic, he argued, so is electricity.

George Johnstone Stoney estimated the size of that basic charge in 1874 and in 1891 gave it a name: the *electron*.

Meanwhile, physicists were studying the glow in evacuated glass tubes with a high voltage across them. Something streamed from the negative electrode, the cathode, and made the glass fluoresce where it struck. Whether these "cathode rays" were particles or a disturbance in the ether was argued for twenty years.` },
        { kind: 'callout', tone: 'history', title: 'Thomson, 1897', text: `J. J. Thomson at the Cavendish Laboratory settled the argument by bending the rays with both an electric and a magnetic field, and measuring the ratio of their charge to their mass. The ratio was about two thousand times larger than for a hydrogen ion, and it was the same whatever metal the cathode was made of and whatever gas was in the tube. Either the particles carried an enormous charge or they were extraordinarily light. Thomson concluded they were a constituent of all atoms. His measured values were rough \u2014 they differ from the modern figure by tens of per cent \u2014 but the conclusion was right, and it founded the physics of the twentieth century.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why the carrier mattered',
      blocks: [
        { kind: 'prose', text: `A circuit engineer can go a long way without knowing what carries the current. Ohm, Kirchhoff and Faraday did. So why did it matter?

Because every *material* question depends on it. Why does copper conduct and glass not? Why does resistance rise with temperature in a metal and fall in carbon? Why does a hot filament emit current into a vacuum? Why does light falling on some metals produce a current? Why can a thin film of oxide hold off kilovolts? None of these has an answer at the level of circuit laws. All of them have an answer once you know that the carrier is a particle of definite charge and mass, bound to atoms with definite energies.

The practical consequence arrived quickly. Within twenty years of 1897 there were thermionic valves — amplifiers and rectifiers built on controlling a stream of electrons in a vacuum — and with them radio, long-distance telephony and the beginnings of electronics. Within fifty there was the transistor. Knowing what moves is what lets you control it.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'How you weigh a particle nobody can see',
      blocks: [
        { kind: 'figure', figure: 'thomson-tube', caption: 'Thomson\u2019s arrangement. The beam passes between charged plates and through a magnetic field at right angles to it. Adjusting the two until their deflections cancel gives the beam\u2019s speed; the deflection by the electric field alone then gives the charge-to-mass ratio.' },
        { kind: 'prose', text: `Thomson could not count electrons or weigh one. What he could do was arrange two forces whose effects depend differently on the particle's speed, and play them against each other.

An electric field pushes a charged particle with a force $qE$, regardless of how fast it moves. A magnetic field pushes it with a force $qvB$, proportional to its speed. Put the two at right angles, pointing in opposite directions, and adjust them until the beam goes straight: the speed is then exactly $E/B$. Now switch off the magnetic field, measure how far the electric field alone deflects the beam over the length of the plates, and — knowing the speed — you can calculate $q/m$.

The method gives the *ratio*, not either quantity alone. Separating them needed the charge to be measured independently, which Robert Millikan did between 1909 and 1913 by balancing tiny charged oil droplets against gravity in an electric field. Every droplet's charge came out as a whole-number multiple of one value: the electron's charge. Combine it with Thomson's ratio and the electron's mass follows — about one eighteen-hundred-and-thirty-sixth of a hydrogen atom.

Two more pieces completed the picture. Geiger and Marsden's scattering experiments of 1909, interpreted by Rutherford in 1911, showed that an atom's positive charge and nearly all its mass are packed into a tiny nucleus. Bohr's model of 1913 explained why electrons stay bound at definite energies. The atom of the twentieth century — a dense positive nucleus surrounded by electrons — was in place.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'What a copper atom looks like, and what a copper wire looks like',
      blocks: [
        { kind: 'prose', text: `A copper atom has 29 protons in its nucleus and 29 electrons around it. The electrons are arranged in shells of increasing energy: two, then eight, then eighteen, and finally one on its own in the outermost shell. That last electron is weakly bound and far from the nucleus. It is called the *valence* electron.

Now pack a very large number of copper atoms together into a crystal. The outermost shells of neighbouring atoms overlap, and the lone valence electrons are no longer attached to any particular atom. They wander through the whole crystal. What remains at each lattice site is a copper *ion* — the nucleus and the 28 tightly bound inner electrons — and around and between those ions is a shared population of mobile electrons, one per atom.

That shared population is the whole reason metals conduct. Apply a voltage and those electrons drift. Glass has no such population: every electron is held in a chemical bond, and it takes a great deal of energy to free one. The difference between a conductor and an insulator is not that one has electrons and the other does not — both have astronomical numbers — but whether any of them are free to move.` },
        { kind: 'figure', figure: 'atom-shells', caption: 'Left: a copper atom, with its electrons counted by shell. Right: copper metal, in which each atom has given up its outermost electron to a population shared by the whole crystal. The shell picture is a bookkeeping device for energy levels, not a map of orbits.' },
      ],
    },
    {
      stage: 'physics',
      title: 'Why the electron, and not the proton, is what moves',
      blocks: [
        { kind: 'prose', text: `Protons and electrons carry exactly equal and opposite charges. Why, then, does current in a metal consist of electrons and never protons?

**Mass.** A proton is 1836 times as massive as an electron. In the same field it accelerates 1836 times more slowly.

**Binding.** Protons are locked inside nuclei by the strong nuclear force, with binding energies of millions of electron-volts. A valence electron in copper is bound to its atom by a few electron-volts — and in the metal, by effectively nothing at all.

**Location.** Nuclei sit at fixed lattice sites in a solid. Moving one means moving the whole atom, which is what happens in diffusion or electromigration — slowly, and only at high temperature or current density.

So in solids, electrons carry the current. In electrolytes and plasmas, by contrast, whole ions move, positive and negative, and both contribute — which is why electrolysis transports matter and metallic conduction does not.` },
        { kind: 'callout', tone: 'rigour', title: 'What the shell picture gets wrong', text: `Electrons are not small balls in orbits. They have wave properties \u2014 Davisson and Germer diffracted them off a nickel crystal in 1927 \u2014 and an electron in an atom is described by a probability distribution, not a path. In a crystal, the "free" valence electrons are better described as waves spread through the whole lattice, occupying energy bands rather than atomic shells. That picture is developed in [[phys-03|conductors, insulators and dielectrics]] and properly in [[elec-01|semiconductor physics]]. The shells remain useful for counting; they are not a picture of what is there.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The numbers that define the electron',
      blocks: [
        { kind: 'equation',
          tex: 'e = 1.602\\,176\\,634 \\times 10^{-19}\\ \\mathrm{C} \\quad\\text{(exact)}',
          name: 'The elementary charge',
          meaning: `Since the 2019 redefinition of the SI this value is exact by definition, and the coulomb is defined from it. Every free charge ever observed is a whole-number multiple of $e$. Its smallness is the reason charge looks continuous in engineering: one coulomb is over six billion billion electrons.`,
          symbols: [{ sym: 'e', desc: 'magnitude of the electron\u2019s charge', unit: 'C' }] },
        { kind: 'equation',
          tex: 'm_e = 9.109 \\times 10^{-31}\\ \\mathrm{kg}, \\qquad \\frac{e}{m_e} = 1.759 \\times 10^{11}\\ \\mathrm{C/kg}',
          name: 'Mass and charge-to-mass ratio',
          meaning: `The ratio is what Thomson measured and what governs how electrons respond to fields. It is so large that electrons in a vacuum tube reach thousands of kilometres per second through a few hundred volts, and are deflected by magnetic fields far weaker than any that would visibly move a macroscopic object.`,
          symbols: [{ sym: 'm_e', desc: 'electron rest mass', unit: 'kg' }] },
        { kind: 'derivation',
          title: 'Thomson\u2019s method',
          steps: [
            { tex: 'eE = evB \;\\Rightarrow\; v = \\frac{E}{B}', why: 'With the two fields adjusted so the beam is undeflected, the electric and magnetic forces are equal and opposite. The charge cancels, leaving the speed.' },
            { tex: 'a = \\frac{eE}{m_e}, \\qquad t = \\frac{L}{v}', why: 'With the magnetic field switched off, the electric field gives a constant sideways acceleration for the time the electron spends between plates of length $L$.' },
            { tex: 'y = \\tfrac{1}{2}at^{2} = \\frac{eEL^{2}}{2m_e v^{2}}', why: 'The sideways deflection, from constant acceleration starting from zero sideways velocity.' },
            { tex: '\\frac{e}{m_e} = \\frac{2yv^{2}}{EL^{2}} = \\frac{2yE}{B^{2}L^{2}}', why: 'Rearranging, and substituting the speed found in the first step. Everything on the right is measurable on the bench.' },
          ],
          result: `The charge-to-mass ratio from four bench measurements: the deflection, the plate length, and the two field strengths. Notice that the result is the same whatever the cathode material \u2014 which is what told Thomson these particles were a universal constituent of matter, not a property of any particular element.` },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Counting the carriers',
      blocks: [
        { kind: 'example',
          title: 'How many free electrons are in copper?',
          given: `Copper has density $8960\\ \\text{kg/m}^3$ and molar mass $63.55\\ \\text{g/mol}$. Each atom contributes one free electron. Avogadro's number is $6.022 \\times 10^{23}\\ \\text{mol}^{-1}$.`,
          find: `The free-electron density, and the number of electrons per second passing a point in a wire carrying 1 A.`,
          steps: [
            { text: `**Moles per cubic metre:**`,
              tex: '\\frac{8960}{0.06355} = 1.410 \\times 10^{5}\\ \\mathrm{mol/m^3}' },
            { text: `**Atoms, and therefore free electrons, per cubic metre:**`,
              tex: 'n = 1.410\\times10^{5} \\times 6.022\\times10^{23} = 8.49 \\times 10^{28}\\ \\mathrm{m^{-3}}' },
            { text: `**Electrons per second for one ampere** — one coulomb per second, divided by the charge per electron:`,
              tex: '\\frac{1}{1.602\\times10^{-19}} = 6.24 \\times 10^{18}\\ \\mathrm{s^{-1}}' },
          ],
          answer: `$8.49 \\times 10^{28}$ free electrons per cubic metre, and six and a quarter billion billion of them passing each point every second for a current of one ampere.`,
          check: `That density is the number everything else in metallic conduction rests on. Combine it with a current density and you get the drift speed, which turns out to be absurdly slow \u2014 a fraction of a millimetre per second \u2014 because there are so many carriers that each one need hardly move. That is the subject of [[phys-09|current, drift velocity and resistance]].` },
      ],
    },
    {
      stage: 'applications',
      title: 'What controlling the electron made possible',
      blocks: [
        { kind: 'prose', text: `**Vacuum electronics.** Heat a filament and electrons boil off it — thermionic emission. Control the stream with a grid and you have an amplifier. Fleming's diode valve (1904) and de Forest's triode (1906) gave radio, long-distance telephony, radar and the first electronic computers. High-power vacuum tubes still drive broadcast transmitters, particle accelerators and industrial heating.

**Cathode-ray tubes.** Thomson's apparatus, refined into the oscilloscope and the television, for most of the twentieth century.

**Electron beams as tools.** Electron-beam welding joins thick sections with a narrow, deep weld in vacuum. Electron-beam lithography writes the patterns for semiconductor masks. Electron microscopes resolve detail far below the wavelength of light.

**X-ray tubes.** Electrons accelerated through tens of kilovolts strike a metal target and emit X-rays — the basis of medical imaging and industrial inspection.

**Everything in solid-state electronics.** A transistor is a device for controlling where electrons, and their absence, can move. The [[elec-01|semiconductor physics]] behind it begins here.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Where the electron shows up in design',
      blocks: [
        { kind: 'prose', text: `**Conductor purity is specified, not assumed.** Impurities scatter electrons and raise resistivity. In 1913 the International Annealed Copper Standard defined 100 % IACS as a conductivity of $58.0\\ \\text{MS/m}$ at 20 °C; modern high-conductivity copper slightly exceeds it. Aluminium is about 61 % IACS. Conductor specifications for cables, busbars and windings quote this figure.

**Discreteness causes noise.** Because current is a stream of individual charges arriving at random, it fluctuates about its average. This *shot noise* has a mean-square value $2eI\\Delta f$ for a current $I$ in a bandwidth $\\Delta f$, and it sets a floor on the sensitivity of photodiodes, current sensors and every low-current measurement. It exists only because $e$ is finite; a continuous fluid would have none.

**Electron emission limits high-voltage design.** Strong fields at sharp edges can pull electrons out of a metal surface (field emission), starting breakdown in vacuum and gas. Vacuum circuit breakers and high-voltage vacuum insulation are designed around this.

**Electromigration limits integrated circuits.** At very high current densities, the stream of electrons transfers enough momentum to push metal atoms along a conductor, eventually opening a gap. Chip interconnects are designed against a maximum current density for exactly this reason, and so are some power-device bond wires.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where the simple picture breaks',
      blocks: [
        { kind: 'prose', text: `**Electrons are not little balls.** They diffract like waves and are described by quantum mechanics. The shell model is a counting aid; the classical orbit is wrong.

**"Free" electrons are not free.** In a metal they move through a periodic potential that shapes how they respond to fields. Quantum theory shows that only electrons near the top of the occupied energies — the Fermi surface — take part in conduction, and they move at the Fermi velocity, about $1.6 \\times 10^6$ m/s in copper, not at a classical thermal speed. The free-electron picture predicts the right conductivity for the wrong reasons, and fails for heat capacity by two orders of magnitude.

**Not all carriers are electrons.** In semiconductors, the absence of an electron — a *hole* — moves as though it were a positive carrier and contributes to current. In electrolytes, batteries and plasmas, ions carry much or all of the current.

**One free electron per atom is a model.** It works well for copper, silver and gold. It does not for metals whose outer electrons are arranged differently, and the Hall effect shows that in some metals the dominant carriers behave as though positive.

**The nucleus has structure.** Protons are made of quarks with charges of a third and two thirds of $e$. They are never observed free, so every free charge is still a multiple of $e$, but the electron is not the smallest unit of charge in nature — merely the smallest that can be isolated.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'p1q1', type: 'mcq',
      prompt: `Thomson found the charge-to-mass ratio of cathode-ray particles to be the same whatever the cathode was made of. Why was this result decisive?`,
      choices: [
        { text: `It showed the particles were ions of the cathode metal`, why: 'Ions of different metals have different masses and would give different ratios.' },
        { text: `It showed the particles were a universal constituent of all matter, not a property of any one element`, correct: true, why: 'Correct. The same particle came out of every material, so it had to be something all atoms contain.' },
        { text: `It measured the electron\u2019s charge directly`, why: 'Thomson measured only the ratio; the charge itself came from Millikan.' },
        { text: `It proved cathode rays were waves`, why: 'The opposite: deflection by both fields in the way expected of charged particles argued strongly for particles.' },
      ],
      solution: `If cathode rays were ions of the cathode metal, changing the metal would change the mass and therefore the ratio. Thomson found the same ratio for every cathode and every residual gas. The particle therefore had to be something present in all atoms.

The ratio was also about two thousand times that of a hydrogen ion. Either the particle carried a vastly larger charge or it was vastly lighter; Millikan's later measurement of the charge showed it was the latter. A particle far lighter than any atom, present in every atom, is what we now call the electron.`,
    },
    {
      id: 'p1q2', type: 'mcq',
      prompt: `Why do electrons, rather than protons, carry the current in a copper wire?`,
      choices: [
        { text: `Protons have no charge`, why: 'Protons carry exactly the same magnitude of charge as electrons, with opposite sign.' },
        { text: `Protons are bound in nuclei at fixed lattice sites and are 1836 times heavier; valence electrons are effectively unbound in the metal`, correct: true, why: 'Correct. Mobility, not charge, decides which particle carries the current.' },
        { text: `Electrons carry more charge than protons`, why: 'The magnitudes are exactly equal.' },
        { text: `Copper contains no protons`, why: 'Every copper nucleus contains 29.' },
      ],
      solution: `Charge alone does not determine what carries a current; mobility does. Protons are locked inside nuclei by the strong force and the nuclei sit at fixed positions in the crystal. Valence electrons in a metal are shared by the whole crystal and can move freely.

The mass difference reinforces it: in the same field a proton would accelerate 1836 times more slowly. In electrolytes and plasmas, where whole ions are free to move, both positive and negative carriers contribute — which is why electrolysis moves matter and metallic conduction does not.`,
    },
    {
      id: 'p1q3', type: 'numeric',
      prompt: `Silver has density $10\\,490\\ \\text{kg/m}^3$ and molar mass $107.87\\ \\text{g/mol}$, with one free electron per atom. What is its free-electron density, in units of $10^{28}\\ \\text{m}^{-3}$?`,
      answer: 5.86, unit: '\u00d710\u00b2\u2078 m\u207b\u00b3', tolerance: 0.02,
      solution: `$$n = \\frac{\\rho N_A}{M} = \\frac{10\\,490 \\times 6.022\\times10^{23}}{0.10787} = 5.86 \\times 10^{28}\\ \\text{m}^{-3}$$

Note the molar mass converted to kilograms per mole. Silver has fewer free electrons per cubic metre than copper ($8.49 \\times 10^{28}$), because its atoms are heavier and therefore fewer fit in a given mass at similar density — yet silver conducts slightly better. The difference is in how freely each electron moves: silver's electrons scatter less, giving a longer mean free time. Conductivity depends on both how many carriers there are and how mobile they are.`,
      hint: `$n = \\rho N_A / M$, with $M$ in kg/mol.`,
    },
    {
      id: 'p1q4', type: 'mcq',
      prompt: `In Thomson's experiment, the electric and magnetic fields are first adjusted so that the beam passes undeflected. What does this step measure?`,
      choices: [
        { text: `The charge of the electron`, why: 'The charge cancels in the balance condition; it cannot be found this way.' },
        { text: `The speed of the electrons, equal to $E/B$`, correct: true, why: 'Correct. With $eE = evB$, the charge cancels and only the speed remains.' },
        { text: `The mass of the electron`, why: 'Mass does not appear in the balance condition at all.' },
        { text: `The strength of the cathode`, why: 'The balance condition says nothing about the cathode.' },
      ],
      solution: `The electric force $eE$ does not depend on speed; the magnetic force $evB$ does. When they balance, $eE = evB$ and $v = E/B$ — the charge cancels and the speed falls out.

That speed is the key to the rest of the measurement. With it known, the deflection produced by the electric field alone depends only on $e/m$ and on quantities measured on the bench. Playing two forces with different speed dependences against each other is a technique that recurs throughout experimental physics: the Wien filter, the mass spectrometer and the velocity selector are all the same idea.`,
    },
    {
      id: 'p1q5', type: 'mcq',
      prompt: `Shot noise in a current has mean-square value $2eI\\Delta f$. What would happen to it if charge were a continuous fluid rather than coming in units of $e$?`,
      choices: [
        { text: `It would be larger, because a fluid is more turbulent`, why: 'Shot noise has nothing to do with turbulence.' },
        { text: `It would vanish, because the noise arises from the discreteness of the carriers`, correct: true, why: 'Correct. Letting $e \\to 0$ at fixed current sends $2eI\\Delta f$ to zero.' },
        { text: `It would be unchanged, because it depends only on the current`, why: 'The formula contains $e$ explicitly; it does not depend on current alone.' },
        { text: `It would double`, why: 'Nothing in the formula supports a factor of two.' },
      ],
      solution: `Shot noise arises because current is a stream of individual charges arriving at random times. Each arrival is a small step; their number in any interval fluctuates, so the current fluctuates.

If the same current were carried by smaller and smaller charges, there would be more of them and the relative fluctuation would shrink. In the limit of a continuous fluid, $e \\to 0$ and the noise disappears.

So shot noise is a direct, everyday consequence of the electron's existence. It sets the sensitivity floor of photodiodes, current sensors and every low-current measurement, and it is one of the reasons a measurement chain is designed with attention to bandwidth: halving $\\Delta f$ halves the noise power.`,
    },
  ],

  problems: [
    {
      id: 'p1p1', level: 1,
      statement: `An electron is accelerated from rest through a potential difference of $2.0\\ \\text{kV}$.

Find its kinetic energy in joules and in electron-volts, and its final speed. Is a non-relativistic calculation justified?`,
      solution: `**Kinetic energy.** Moving a charge $e$ through a potential difference $V$ gives it energy $eV$:

$$K = eV = 1.602\\times10^{-19} \\times 2000 = 3.20\\times10^{-16}\\ \\text{J}$$

In electron-volts this is simply $2000\\ \\text{eV} = 2.0\\ \\text{keV}$ — that is the whole point of the unit.

**Speed**, from $K = \\frac{1}{2}m_e v^2$:

$$v = \\sqrt{\\frac{2K}{m_e}} = \\sqrt{\\frac{2 \\times 3.20\\times10^{-16}}{9.109\\times10^{-31}}} = \\sqrt{7.03\\times10^{14}} = 2.65\\times10^{7}\\ \\text{m/s}$$

**Is it justified?** That is about 9 % of the speed of light. Relativistic corrections go roughly as $(v/c)^2$, here under 1 %, so the classical result is good enough for most purposes. Beyond a few tens of kilovolts — X-ray tubes, electron microscopes — the full relativistic formula is required, since the electron's rest energy is $511\\ \\text{keV}$ and a 100 keV electron is already moving at more than half the speed of light.`,
      answer: `$3.20 \\times 10^{-16}\\ \\text{J} = 2.0\\ \\text{keV}$; $v = 2.65 \\times 10^{7}\\ \\text{m/s}$, about 9 % of $c$ — non-relativistic to within 1 %.`,
    },
    {
      id: 'p1p2', level: 2,
      statement: `In a reconstruction of Thomson's experiment, the deflecting plates are $5.0\\ \\text{cm}$ long and $1.5\\ \\text{cm}$ apart with $200\\ \\text{V}$ across them. A magnetic field of $0.55\\ \\text{mT}$ brings the beam back to undeflected. With the magnetic field removed, the beam is deflected by $3.4\\ \\text{mm}$ at the end of the plates.

Find the electrons' speed and the charge-to-mass ratio, and compare with the accepted value. Identify the largest likely source of error.`,
      solution: `**Electric field between the plates:**

$$E = \\frac{V}{d} = \\frac{200}{0.015} = 1.333\\times10^{4}\\ \\text{V/m}$$

**Speed from the balance condition:**

$$v = \\frac{E}{B} = \\frac{1.333\\times10^{4}}{0.55\\times10^{-3}} = 2.42\\times10^{7}\\ \\text{m/s}$$

**Charge-to-mass ratio:**

$$\\frac{e}{m_e} = \\frac{2yE}{B^2L^2} = \\frac{2 \\times 3.4\\times10^{-3} \\times 1.333\\times10^{4}}{(0.55\\times10^{-3})^2 \\times (0.05)^2}$$

Numerator: $90.7$. Denominator: $3.025\\times10^{-7} \\times 2.5\\times10^{-3} = 7.563\\times10^{-10}$.

$$\\frac{e}{m_e} = \\frac{90.7}{7.563\\times10^{-10}} = 1.20\\times10^{11}\\ \\text{C/kg}$$

**Comparison.** The accepted value is $1.759\\times10^{11}$ C/kg, so this result is about 32 % low — a respectable result for this kind of apparatus, and comparable to the scatter in Thomson's own published values.

**Largest likely source of error: the fields are not uniform and do not end sharply.** The formulas assume a uniform electric field exactly $L$ long and zero outside, and a uniform magnetic field over exactly the same region. In reality both fields fringe at the ends of the plates and coils, so the effective length is uncertain by several millimetres out of fifty, and since $L$ appears squared, a 10 % error in effective length becomes a 20 % error in the result. The two fields also do not have identical spatial profiles, so they do not cancel point by point along the path even when the beam ends up undeflected.

Secondary errors: measuring a 3.4 mm deflection to better than a few per cent is difficult; residual gas scatters the beam; and the Earth's field, about 50 µT, is roughly a tenth of the applied magnetic field and must be cancelled or accounted for.

**The general lesson.** When a quantity enters a formula squared, its uncertainty doubles in the result. The effective length of a field region is the most commonly underestimated source of error in any measurement of this type.`,
      answer: `$v = 2.42 \\times 10^7\\ \\text{m/s}$ and $e/m_e \\approx 1.20 \\times 10^{11}\\ \\text{C/kg}$, about 32 % below the accepted $1.76 \\times 10^{11}$. The dominant error is the uncertain effective length of the fringing fields, which enters squared.`,
    },
    {
      id: 'p1p3', level: 3,
      statement: `A photodiode sensor produces a signal current of $50\\ \\text{nA}$, read by an amplifier with a bandwidth of $100\\ \\text{kHz}$.

Calculate the shot-noise current and the resulting signal-to-noise ratio. Then decide what limits the measurement if the bandwidth is raised to $10\\ \\text{MHz}$, and propose design changes — explaining which ones work against shot noise and which cannot.`,
      solution: `**Shot noise at 100 kHz.**

$$i_n = \\sqrt{2eI\\Delta f} = \\sqrt{2 \\times 1.602\\times10^{-19} \\times 50\\times10^{-9} \\times 10^{5}} = \\sqrt{1.602\\times10^{-21}} = 4.00\\times10^{-11}\\ \\text{A} = 40\\ \\text{pA}$$

**Signal-to-noise ratio:**

$$\\text{SNR} = \\frac{50\\ \\text{nA}}{40\\ \\text{pA}} = 1250 \;\\approx\; 62\\ \\text{dB}$$

Comfortable: about eleven bits of genuine resolution.

**At 10 MHz.** Bandwidth rises a hundredfold, so the noise current rises tenfold:

$$i_n = 400\\ \\text{pA}, \\qquad \\text{SNR} = 125 \\approx 42\\ \\text{dB}$$

— roughly seven bits. A measurement that was precise is now coarse, without any change to the sensor or the light.

**Note what controls it.** The SNR from shot noise alone is

$$\\text{SNR} = \\frac{I}{\\sqrt{2eI\\Delta f}} = \\sqrt{\\frac{I}{2e\\Delta f}}$$

so it depends only on the signal current and the bandwidth. It does not depend on the amplifier at all.

**Design changes.**

*Changes that work against shot noise:*

1. **Reduce the bandwidth to what the application needs.** If the event of interest varies at 100 kHz, measuring at 10 MHz adds noise for no information. Filtering is the cheapest improvement there is.
2. **Increase the signal current.** More light, a larger detector, or a more responsive detector. SNR rises as $\\sqrt{I}$: four times the light doubles the SNR.
3. **Average repeated measurements**, if the signal repeats. $N$ averages improve SNR by $\\sqrt{N}$, which is equivalent to reducing the bandwidth.

*Changes that cannot help with shot noise:*

4. **A quieter amplifier.** Amplifier noise adds to shot noise, so a poor amplifier makes things worse — but once the amplifier is quieter than the shot noise, further improvement in the amplifier achieves nothing. Shot noise is in the signal itself.
5. **More gain.** Gain amplifies the noise exactly as much as the signal.
6. **Cooling.** That reduces thermal noise in resistors, which is a different mechanism. Shot noise does not depend on temperature.

**Where this matters.** Shot noise sets the noise floor of every optical receiver, every precision current measurement and every measurement chain where the signal is small. Choosing a bandwidth, and refusing to measure faster than necessary, is the first design decision in any of them — and the same reasoning applies to sampling rate and filtering in the power-quality measurement chain of [[pq-02|School X]].`,
      answer: `40 pA of shot noise and an SNR of about 1250 (62 dB) at 100 kHz; at 10 MHz, 400 pA and SNR 125 (42 dB). Only narrower bandwidth, more signal current or averaging help; a quieter amplifier, more gain or cooling cannot reduce shot noise.`,
    },
  ],
}
