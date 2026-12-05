import type { WrittenLesson } from './index'

export const elec01: WrittenLesson = {
  id: 'elec-01',
  sections: [
    {
      stage: 'history',
      title: 'A century of strange crystals',
      blocks: [
        { kind: 'prose', text: `In 1833 **Michael Faraday** noticed that silver sulphide conducted *better* as it got hotter — the opposite of every metal he knew. In 1874 **Ferdinand Braun** found that a metal point pressed onto a crystal of lead or copper sulphide passed current more easily in one direction than the other. Nobody could explain either.

Around 1900 such contacts became useful anyway. **Jagadish Chandra Bose** used galena detectors in his millimetre-wave experiments in the 1890s; **Greenleaf Whittier Pickard** patented a silicon point-contact detector in 1906. The "cat's whisker" crystal set — a fine wire on a lump of galena, prodded until it found a sensitive spot — let a generation listen to radio without a battery. It worked; nobody knew why; and the vacuum tube soon pushed it aside.

The explanation came from quantum mechanics. In 1931 **Alan Herries Wilson**, working in Leipzig and Cambridge, applied the new band theory of solids to show why some materials are metals, some insulators, and some — with a small gap between full and empty energy bands — *semiconductors*, whose conduction depends delicately on temperature and on impurities.

War-time radar revived the crystal detector, because tubes could not work at microwave frequencies, and the push to make silicon and germanium pure and reproducible followed. In February 1940 **Russell Ohl** at Bell Labs found a silicon rod that produced a voltage when lit: it had cracked across a boundary where the impurities changed type. He had found the pn junction. In 1951–52 **William Pfann**, also at Bell Labs, invented zone refining, which made germanium and then silicon purer than any material ever made before. Everything in this school rests on those two discoveries: we can make crystals almost perfectly pure, and then deliberately make them impure, exactly where we want.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why we need a material that is neither',
      blocks: [
        { kind: 'prose', text: `A metal always conducts and an insulator never does. You cannot make a switch, an amplifier or a memory from either alone, because nothing about them can be changed quickly and locally by a small signal.

A semiconductor's conductivity can be changed by a factor of a million by adding a few impurity atoms per million, set differently in regions a few nanometres apart, and — near a junction between such regions — varied by an applied voltage. That is the whole basis of electronics: a material whose ability to conduct can be *designed* and then *controlled*.

To understand any diode, transistor, solar cell or LED, you need just enough of the physics to answer four questions: what carries current in a semiconductor, how many carriers there are, how impurities change that, and how carriers move. This lesson answers them.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Bands, gaps and the missing electron',
      blocks: [
        { kind: 'prose', text: `In an isolated atom, electrons occupy sharp energy levels. In a crystal of $10^{22}$ atoms per cubic centimetre, the levels of neighbouring atoms interact and spread into **bands** of closely packed allowed energies, separated by **gaps** where no electron states exist.

The highest band that is completely filled at absolute zero is the **valence band**; the next one up is the **conduction band**. A full band cannot carry current: for every electron moving one way there is another moving the other way, and there is no empty state to shift into. An empty band carries nothing because it has nothing in it.

- In a **metal**, a band is only partly filled, so electrons can always move: it conducts at any temperature.
- In an **insulator**, the gap is large (diamond 5.5 eV), and essentially no electrons cross it at room temperature.
- In a **semiconductor**, the gap is modest — silicon 1.12 eV, germanium 0.66 eV — and thermal energy lifts a few electrons across.

Each electron lifted into the conduction band leaves behind an empty state in the valence band. The other valence electrons can shift into that vacancy, and the vacancy moves the opposite way. It is far easier to track the vacancy than the billions of electrons shuffling around it: it behaves exactly like a particle with *positive* charge. This is the **hole**. A semiconductor has two kinds of carrier, electrons and holes, and Hall-effect measurements confirm that in some materials the current really is carried by positive charges.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A car park with a full floor and an empty floor',
      blocks: [
        { kind: 'prose', text: `Picture a two-storey car park. The ground floor is completely full: no car can move, because there is nowhere to go. The upper floor is completely empty: nothing moves because nothing is there. No traffic.

Now lift one car from the ground floor to the upper floor. Two things can move: the car upstairs, which drives freely around an empty floor, and the *gap* downstairs, which "moves" as neighbouring cars shuffle into it one by one. The gap travels in the opposite direction to the cars that fill it.

The ramp between floors is the band gap. Heat is what lifts cars up the ramp — a few at room temperature, more as it gets hotter, which is why semiconductors conduct better when hot (Faraday's silver sulphide).

**Doping** is cheating: instead of waiting for heat, you put in a few special cars. Add atoms with one *extra* electron (phosphorus in silicon) and their spare electron sits just below the upper floor and hops up with almost no energy: lots of electrons, few holes — **n-type**. Add atoms with one electron *too few* (boron) and they grab a valence electron easily, leaving a hole: lots of holes, few electrons — **p-type**. A few impurity atoms per million silicon atoms is enough to swamp the natural carriers completely.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Carriers, statistics and motion',
      blocks: [
        { kind: 'prose', text: `**Intrinsic carriers.** In pure silicon at 300 K, thermal generation and recombination balance at an electron density $n$ equal to the hole density $p$, both equal to the **intrinsic density** $n_i \\approx 10^{10}\\ \\text{cm}^{-3}$ — about one silicon atom in $5 \\times 10^{12}$ contributes a carrier. $n_i$ rises steeply with temperature, roughly doubling every 9–10 K near room temperature, because the probability of crossing the gap depends exponentially on $E_g/kT$.

**Dopants.** Phosphorus, arsenic and antimony (group V) are *donors*; boron (group III) is the usual *acceptor*. Their ionisation energies in silicon are only about 0.045 eV, less than $2kT$ at room temperature, so essentially every dopant atom is ionised.

**Mass action.** In equilibrium, generation balances recombination, and the product of electron and hole densities is fixed by the material and temperature: $np = n_i^2$. Add $10^{16}$ donors per cm³ and the electron density becomes $10^{16}$; the hole density must then fall to $n_i^2/n = 10^4\\ \\text{cm}^{-3}$. Electrons are the **majority carriers**, holes the **minority carriers** — outnumbered by a factor of $10^{12}$. Minority carriers will nevertheless turn out to govern diodes and bipolar transistors.

**Drift.** In an electric field carriers accelerate, scatter off lattice vibrations and impurities, and settle at an average drift velocity proportional to the field, $v = \\mu E$, as in the [[phys-09|Drude picture]] of a metal. Electron mobility in lightly doped silicon is about $1350\\ \\text{cm}^2/\\text{V·s}$, holes about $480$; both fall at high doping (more impurity scattering) and at high temperature (more lattice scattering).

**Diffusion.** Carriers also move from where they are crowded to where they are sparse, with no field at all, just as a drop of ink spreads. The diffusion current is proportional to the concentration gradient. In a uniform wire diffusion never appears; in a semiconductor device, where concentrations are deliberately non-uniform, it is often the dominant mechanism.

**Recombination.** An electron meeting a hole can fall back into the valence band, releasing the energy as heat (in silicon, mostly through defect levels) or as light (in direct-gap materials like GaAs and GaN — the basis of LEDs and laser diodes). The average time a minority carrier survives is its **lifetime**, from nanoseconds to milliseconds depending on purity.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The equations of the semiconductor',
      blocks: [
        { kind: 'equation',
          tex: 'np = n_i^2, \\qquad n_i \\propto T^{3/2}\\,e^{-E_g/2kT}',
          name: 'Mass-action law',
          meaning: `In thermal equilibrium the product of electron and hole densities depends only on the material and temperature. Doping changes the balance between them, never the product.`,
          symbols: [
            { sym: 'n, p', desc: 'electron and hole densities', unit: 'cm⁻³' },
            { sym: 'n_i', desc: 'intrinsic carrier density', unit: 'cm⁻³' },
            { sym: 'E_g', desc: 'band gap', unit: 'eV' },
          ] },
        { kind: 'equation',
          tex: 'n \\approx N_D,\\; p \\approx \\frac{n_i^2}{N_D} \\quad (\\text{n-type}), \\qquad p \\approx N_A,\\; n \\approx \\frac{n_i^2}{N_A} \\quad (\\text{p-type})',
          name: 'Carrier densities in doped material',
          meaning: `When dopant density greatly exceeds $n_i$, the majority density equals the dopant density and the minority density follows from mass action.`,
          symbols: [{ sym: 'N_D, N_A', desc: 'donor and acceptor densities', unit: 'cm⁻³' }] },
        { kind: 'equation',
          tex: '\\sigma = q\\,(n\\mu_n + p\\mu_p), \\qquad \\rho = \\frac{1}{\\sigma}',
          name: 'Conductivity',
          meaning: `Both carriers contribute, each in proportion to its density and mobility. In doped material only the majority term matters.`,
          symbols: [
            { sym: '\\mu_n, \\mu_p', desc: 'electron and hole mobility', unit: 'cm²/V·s' },
            { sym: '\\sigma', desc: 'conductivity', unit: 'S/cm' },
          ] },
        { kind: 'equation',
          tex: 'J_n = q\\mu_n n E + qD_n\\frac{dn}{dx}, \\qquad \\frac{D}{\\mu} = \\frac{kT}{q} = V_T',
          name: 'Drift–diffusion and the Einstein relation',
          meaning: `Current density has a drift part (field) and a diffusion part (gradient). The diffusion constant and mobility are tied by the thermal voltage, $V_T \\approx 25.85\\ \\text{mV}$ at 300 K — the voltage that will appear in every device equation in this school.`,
          symbols: [
            { sym: 'D_n', desc: 'electron diffusion constant', unit: 'cm²/s' },
            { sym: 'V_T', desc: 'thermal voltage kT/q', unit: 'V' },
          ] },
        { kind: 'table', caption: 'Band gaps at room temperature', head: ['Material', 'E_g (eV)', 'Gap', 'Use'], rows: [
          ['Germanium', '0.66', 'indirect', 'early transistors, IR detectors'],
          ['Silicon', '1.12', 'indirect', 'almost all ICs and power devices'],
          ['Gallium arsenide', '1.42', 'direct', 'RF, lasers, solar cells'],
          ['Silicon carbide (4H)', '3.26', 'indirect', 'high-voltage power devices'],
          ['Gallium nitride', '3.4', 'direct', 'blue/white LEDs, fast power switches'],
        ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Counting carriers',
      blocks: [
        { kind: 'example',
          title: 'Doping silicon',
          given: `Silicon at 300 K with $n_i = 1.0\\times10^{10}\\ \\text{cm}^{-3}$, $\\mu_n = 1350$ and $\\mu_p = 480\\ \\text{cm}^2/\\text{V·s}$ (pure). It is doped with $N_D = 10^{16}\\ \\text{cm}^{-3}$ phosphorus, where the electron mobility falls to about $1250\\ \\text{cm}^2/\\text{V·s}$.`,
          find: `The resistivity of pure silicon, the carrier densities and resistivity of the doped silicon, and the effect of a 10 K temperature rise on $n_i$.`,
          steps: [
            { text: `**Pure silicon:**`, tex: '\\sigma_i = 1.602\\times10^{-19} \\times 10^{10} \\times (1350 + 480) = 2.93\\times10^{-6}\\ \\text{S/cm} \\;\\Rightarrow\\; \\rho_i \\approx 3.4\\times10^{5}\\ \\Omega\\text{·cm}' },
            { text: `**Doped: carriers.** Every donor is ionised:`, tex: 'n = 10^{16}\\ \\text{cm}^{-3}, \\qquad p = \\frac{(10^{10})^2}{10^{16}} = 10^{4}\\ \\text{cm}^{-3}' },
            { text: `**Doped: resistivity**, majority carriers only:`, tex: '\\rho = \\frac{1}{1.602\\times10^{-19} \\times 10^{16} \\times 1250} = 0.50\\ \\Omega\\text{·cm}' },
            { text: `**Temperature.** From $n_i \\propto T^{3/2}e^{-E_g/2kT}$ with $E_g = 1.12\\ \\text{eV}$, going from 300 K to 310 K:`, tex: '\\frac{n_i(310)}{n_i(300)} = \\left(\\frac{310}{300}\\right)^{3/2} \\exp\\!\\left[\\frac{1.12}{2 \\times 8.617\\times10^{-5}}\\left(\\frac{1}{300} - \\frac{1}{310}\\right)\\right] = 2.11' },
          ],
          answer: `Pure silicon: about $3.4\\times10^5\\ \\Omega\\text{·cm}$. Doped with $10^{16}$ donors (one per five million atoms): $n = 10^{16}$, $p = 10^4$, $\\rho = 0.50\\ \\Omega\\text{·cm}$ — nearly a million times more conductive. A 10 K rise doubles $n_i$.`,
          check: `0.5 Ω·cm for $10^{16}$ n-type matches published resistivity–doping curves for silicon. The doped material's conductivity barely changes with 10 K, because $n$ is fixed by doping, but the minority density $p = n_i^2/n$ rises fourfold — which is exactly why diode leakage current, set by minority carriers, roughly doubles every 10 K.` },
      ],
    },
    {
      stage: 'applications',
      title: 'What this physics makes possible',
      blocks: [
        { kind: 'prose', text: `**Every device in this school** — diodes, bipolar transistors, MOSFETs, IGBTs, integrated circuits — is a pattern of n- and p-type regions with controlled doping profiles, and its behaviour follows from the drift–diffusion physics above.

**Resistors and sensors.** Doped silicon resistors in ICs; thermistors, whose steep temperature coefficient is the intrinsic-carrier effect; Hall-effect sensors, which work best in low-density, high-mobility semiconductors.

**Light.** In a direct-gap material an electron–hole recombination emits a photon with energy close to $E_g$: GaN gives blue light (the basis of white LEDs), GaAs infrared. In reverse, a photon with energy above $E_g$ creates an electron–hole pair: photodiodes, camera sensors and [[ren-01|solar cells]].

**Wide-gap power devices.** SiC and GaN, with gaps three times silicon's, withstand roughly ten times the electric field before breakdown and keep low intrinsic densities at high temperature. Power devices made from them can be thinner, faster and hotter for the same voltage — the reason they now dominate EV inverters and fast chargers ([[elec-04|power switches]]).

**Temperature limits.** Silicon devices are usually rated to a junction temperature of 150–175 °C. Above that, intrinsic carriers start to rival doping in lightly doped regions, leakage soars, and the device stops behaving as designed.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Working with real material',
      blocks: [
        { kind: 'prose', text: `**Purity first, then doping.** Electronic-grade silicon is purified to better than 99.999 999 9 % (nine nines) before any dopant is added, and grown as single crystals by the Czochralski method. Unwanted metals like iron and gold create recombination centres that kill minority-carrier lifetime.

**Doping is done by diffusion or implantation.** Dopants are diffused in at high temperature from a surface source, or fired in as ions and annealed. The resulting profile, not a uniform level, determines the device.

**Lifetime is a design parameter.** Long lifetime suits solar cells and bipolar transistors; short lifetime makes fast-switching rectifier diodes. Manufacturers deliberately add gold or platinum, or irradiate devices with electrons, to shorten it.

**Expect strong temperature dependence.** Leakage currents double roughly every 10 K; mobility falls with temperature; diode forward voltage falls about 2 mV/K. Every semiconductor datasheet gives parameters at 25 °C and at a hot junction temperature, and the hot ones are what designs must survive.

**Use data, not textbook constants.** Mobility, lifetime and even $n_i$ (now usually quoted as $9.7\\times10^9\\ \\text{cm}^{-3}$ for silicon at 300 K) vary between sources and samples. The round numbers in this lesson are for understanding; real designs use the foundry's or the manufacturer's models.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where the simple picture stops',
      blocks: [
        { kind: 'prose', text: `**Full ionisation fails at low temperature and very high doping.** Below about 100 K dopants "freeze out"; above about $10^{18}\\ \\text{cm}^{-3}$ the dopant levels merge into the bands and the material becomes *degenerate*, behaving more like a metal.

**$np = n_i^2$ is an equilibrium law.** Under illumination or forward bias, carriers are injected and $np \\gg n_i^2$; the device equations then deal in excess carriers and quasi-Fermi levels.

**Mobility is not constant at high fields.** Above about $10^4\\ \\text{V/cm}$ carriers stop accelerating with field and saturate near $10^7\\ \\text{cm/s}$. Short modern transistors work almost entirely in this regime.

**Holes are a model.** A hole is a convenient description of the collective motion of valence electrons; it has an effective mass and a charge, and it works astonishingly well, but it is not a particle you could isolate.

**Nanometre devices need more physics.** At dimensions of a few nanometres, quantum confinement, tunnelling and the discreteness of individual dopant atoms matter. The drift–diffusion model in this lesson is the starting point, not the end, for those devices.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'e1q1', type: 'mcq',
      prompt: `What is a hole in a semiconductor?`,
      choices: [
        { text: `A missing silicon atom in the crystal`, why: 'That is a vacancy defect, a different thing.' },
        { text: `An empty state in the nearly full valence band, which moves as neighbouring electrons fill it and behaves like a positive carrier`, correct: true, why: 'Correct. Tracking the single vacancy is far simpler than tracking all the electrons around it, and it behaves as a positive charge.' },
        { text: `A positron`, why: 'Positrons are antimatter particles; holes are a collective description of valence electrons.' },
        { text: `A free proton`, why: 'Protons are locked in nuclei and do not carry current in solids.' },
      ],
      solution: `When an electron leaves the valence band, it leaves an unoccupied state. Neighbouring valence electrons can move into it, so the vacancy moves the opposite way. Its motion in electric and magnetic fields is exactly that of a positive charge with an effective mass, and Hall measurements show positive carriers in p-type material. The hole is a model of the collective behaviour of the remaining valence electrons — and an extremely accurate one.`,
    },
    {
      id: 'e1q2', type: 'numeric',
      prompt: `Silicon with $n_i = 10^{10}\\ \\text{cm}^{-3}$ is doped with $10^{17}\\ \\text{cm}^{-3}$ boron. What is the electron density, in electrons per cm³?`,
      answer: 1000, unit: 'cm⁻³', tolerance: 0.01,
      solution: `Boron is an acceptor, so the material is p-type with $p \\approx N_A = 10^{17}\\ \\text{cm}^{-3}$. From mass action:

$$n = \\frac{n_i^2}{p} = \\frac{10^{20}}{10^{17}} = 10^{3}\\ \\text{cm}^{-3}$$

A thousand electrons per cubic centimetre against $10^{17}$ holes.`,
      hint: `Use $np = n_i^2$ with the majority density equal to the doping.`,
    },
    {
      id: 'e1q3', type: 'numeric',
      prompt: `p-type silicon has $N_A = 10^{15}\\ \\text{cm}^{-3}$ and hole mobility $480\\ \\text{cm}^2/\\text{V·s}$. What is its resistivity, in Ω·cm?`,
      answer: 13, unit: 'Ω·cm', tolerance: 0.02,
      solution: `$$\\rho = \\frac{1}{q p \\mu_p} = \\frac{1}{1.602\\times10^{-19} \\times 10^{15} \\times 480} = 13.0\\ \\Omega\\text{·cm}$$`,
      hint: `Only the majority carriers matter.`,
    },
    {
      id: 'e1q4', type: 'mcq',
      prompt: `Why does the leakage current of a silicon diode roughly double for every 10 K rise in temperature?`,
      choices: [
        { text: `Because the dopant atoms ionise more`, why: 'Dopants are already essentially fully ionised at room temperature.' },
        { text: `Because leakage is carried by minority carriers, whose density goes as $n_i^2/N$, and $n_i$ rises steeply with temperature`, correct: true, why: 'Correct. $n_i$ doubles roughly every 9–10 K, so $n_i^2$ — and the minority density — rises even faster; generation in the depletion region, which goes as $n_i$, adds to it.' },
        { text: `Because metal contacts expand`, why: 'Thermal expansion has negligible electrical effect here.' },
        { text: `Because mobility increases with temperature`, why: 'Mobility actually decreases with temperature in silicon.' },
      ],
      solution: `Reverse leakage in a diode is due to minority carriers diffusing to the junction and to carriers generated thermally within the depletion region. The first goes as $n_i^2$ and the second as $n_i$. Since $n_i$ itself roughly doubles every 9–10 K near room temperature, the leakage of real silicon diodes typically doubles every 6–10 K. That is why datasheets quote leakage at a hot junction temperature, where it can be a thousand times its 25 °C value.`,
    },
    {
      id: 'e1q5', type: 'mcq',
      prompt: `Which discovery did Russell Ohl make at Bell Labs in 1940?`,
      choices: [
        { text: `The point-contact transistor`, why: 'That was Bardeen and Brattain in 1947.' },
        { text: `Band theory of semiconductors`, why: 'That was A. H. Wilson in 1931.' },
        { text: `The pn junction, in a silicon rod that cracked across a boundary between differently doped regions and produced a voltage when illuminated`, correct: true, why: 'Correct. Ohl’s rod was, in effect, the first silicon photovoltaic junction.' },
        { text: `Zone refining`, why: 'That was William Pfann, around 1951.' },
      ],
      solution: `Ohl was studying silicon for radar detectors. A rod that had been cast from a melt with uneven impurities had a crack across a boundary where it changed from n-type to p-type (terms coined in the course of this work). Shone with light, it produced about half a volt. It was the first pn junction recognised as such, the ancestor of every diode, transistor and solar cell.`,
    },
  ],

  problems: [
    {
      id: 'e1p1', level: 1,
      statement: `A silicon sample at 300 K ($n_i = 10^{10}\\ \\text{cm}^{-3}$) is doped with $5\\times10^{15}\\ \\text{cm}^{-3}$ arsenic. Identify its type, the majority and minority densities, and the ratio between them.`,
      solution: `Arsenic is group V, a donor: the sample is **n-type**.

$$n \\approx N_D = 5\\times10^{15}\\ \\text{cm}^{-3}, \\qquad p = \\frac{n_i^2}{n} = \\frac{10^{20}}{5\\times10^{15}} = 2\\times10^{4}\\ \\text{cm}^{-3}$$

Ratio $n/p = 2.5\\times10^{11}$. One dopant atom per ten million silicon atoms ($5\\times10^{22}$ atoms/cm³) has shifted the balance of carriers by more than eleven orders of magnitude.`,
      answer: `n-type; $n = 5\\times10^{15}$, $p = 2\\times10^{4}\\ \\text{cm}^{-3}$; ratio $2.5\\times10^{11}$.`,
    },
    {
      id: 'e1p2', level: 2,
      statement: `A silicon bar 1 cm long and $1\\ \\text{mm} \\times 1\\ \\text{mm}$ in cross-section is doped n-type at $10^{16}\\ \\text{cm}^{-3}$ ($\\mu_n = 1250\\ \\text{cm}^2/\\text{V·s}$). Find its resistance, the electron drift velocity when 1 V is applied, and the time an electron takes to cross the bar.`,
      solution: `**Resistivity:** $0.50\\ \\Omega\\text{·cm}$ (from the worked example).

**Resistance:**

$$R = \\frac{\\rho L}{A} = \\frac{0.50 \\times 1}{0.1 \\times 0.1} = 50\\ \\Omega$$

**Field and drift velocity:** $E = 1\\ \\text{V/cm}$, so

$$v = \\mu_n E = 1250\\ \\text{cm/s} = 12.5\\ \\text{m/s}$$

**Transit time:** $t = 1/1250 = 0.8\\ \\text{ms}$.

Far faster than drift in a copper wire (millimetres per second, as in [[phys-09|drift velocity]]), because there are far fewer carriers to share the current, each moving faster. In a transistor channel a few hundred nanometres long with several volts across it, transit times fall to picoseconds — and the velocity saturates near $10^7\\ \\text{cm/s}$.`,
      answer: `$50\\ \\Omega$; drift velocity 12.5 m/s; transit time 0.8 ms.`,
    },
    {
      id: 'e1p3', level: 3,
      statement: `A power diode's lightly doped drift region is n-type at $10^{14}\\ \\text{cm}^{-3}$. Estimate the temperature at which the intrinsic density reaches the doping level, given $n_i = 10^{10}\\ \\text{cm}^{-3}$ at 300 K and $n_i \\propto T^{3/2}e^{-E_g/2kT}$ with $E_g = 1.12\\ \\text{eV}$ (ignore the slight fall of $E_g$ with temperature). What happens to the device near that temperature? How does silicon carbide ($E_g = 3.26\\ \\text{eV}$) compare?`,
      solution: `We need $n_i(T)/n_i(300) = 10^4$:

$$\\left(\\frac{T}{300}\\right)^{3/2} \\exp\\!\\left[\\frac{E_g}{2k}\\left(\\frac{1}{300} - \\frac{1}{T}\\right)\\right] = 10^4, \\qquad \\frac{E_g}{2k} = \\frac{1.12}{2 \\times 8.617\\times10^{-5}} = 6499\\ \\text{K}$$

Try values:

- $T = 450\\ \\text{K}$: $1.84 \\times e^{6499(0.003333 - 0.002222)} = 1.84 \\times e^{7.22} = 1.84 \\times 1366 = 2.5\\times10^3$.
- $T = 480\\ \\text{K}$: $2.02 \\times e^{6499(0.003333 - 0.002083)} = 2.02 \\times e^{8.12} = 2.02 \\times 3360 = 6.8\\times10^3$.
- $T = 495\\ \\text{K}$: $2.11 \\times e^{8.53} = 2.11 \\times 5070 = 1.07\\times10^4$.

So $T \\approx 490\\ \\text{K}$, about **220 °C**.

**What happens.** As $n_i$ approaches the doping, the drift region stops being cleanly n-type: carrier density rises with temperature regardless of doping, leakage current explodes, and the region can no longer support the voltage it was designed for. Self-heating from leakage raises the temperature further — thermal runaway. This is why silicon power devices are limited to junction temperatures of 150–175 °C, and why lightly doped high-voltage regions are the first to fail.

**Silicon carbide.** With $E_g = 3.26\\ \\text{eV}$, $E_g/2k \\approx 18\\,900\\ \\text{K}$ and the intrinsic density at 300 K is of order $10^{-8}\\ \\text{cm}^{-3}$ — some eighteen orders of magnitude below silicon’s. The same calculation puts the crossover at $10^{14}$ beyond 1200 K. SiC devices are limited by packaging and contacts, not by intrinsic carriers, long before that.`,
      answer: `About 490 K (≈220 °C): above this the drift region loses its doping-defined behaviour and leakage runs away. Silicon carbide's wider gap pushes the same point beyond roughly 1000 K.`,
    },
  ],
}
