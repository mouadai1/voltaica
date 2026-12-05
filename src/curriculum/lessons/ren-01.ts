import type { WrittenLesson } from './index'

export const ren01: WrittenLesson = {
  id: 'ren-01',
  sections: [
    {
      stage: 'history',
      title: 'From a curiosity of electrolytes to the cheapest electricity ever made',
      blocks: [
        { kind: 'prose', text: `In 1839 the nineteen-year-old **Edmond Becquerel**, working in his father's laboratory in Paris, noticed that a current between two electrodes in an electrolyte changed when the cell was lit. It was the first observation of the **photovoltaic effect**. In 1876 **William Grylls Adams and Richard Evans Day** showed that light could produce a current in solid selenium, and in 1883 **Charles Fritts** in New York made selenium cells coated with gold leaf, converting less than 1 % of sunlight.

Nobody could explain how light made electricity until **Albert Einstein's** 1905 paper on light quanta, which treated light as packets of energy $h\\nu$ — the work cited for his 1921 Nobel Prize. The band theory of solids in the 1930s and the transistor work of the late 1940s then made it possible to engineer semiconductors deliberately ([[elec-01|semiconductor physics]], [[elec-02|the pn junction]]).

In 1954 at Bell Labs, **Daryl Chapin, Calvin Fuller and Gerald Pearson** made a silicon pn junction cell converting about 6 % of sunlight — the first practical solar cell. Too expensive for the ground, it found its first market in space: **Vanguard I** (1958) ran a radio transmitter on solar cells for years. Through the 1970s oil crises, Japanese and German programmes, and Chinese manufacturing scale from the 2000s, module prices fell by well over 99 % from the 1970s to the 2020s. Photovoltaics became, in many sunny places, the cheapest new source of electricity ever built.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why understand the cell',
      blocks: [
        { kind: 'prose', text: `Every PV system, from a calculator to a gigawatt plant, rests on the physics of the cell. That physics sets:

- the **maximum efficiency** a material can reach, and where the losses go;
- why a silicon cell gives about **0.6–0.7 V**, whatever its size, and why current scales with area;
- why output falls as the cell heats up;
- why some light is wasted and why cell designs (passivation, texturing, back contacts, tandems) look the way they do;
- the **single-diode model** used in every simulation, datasheet and MPPT algorithm ([[ren-02|I–V characteristics]], [[ren-04|MPPT]]).

An engineer who knows where the model comes from knows when to trust it.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Absorb, separate, collect',
      blocks: [
        { kind: 'prose', text: `A solar cell does three things.

**1. Absorption.** A photon with energy above the semiconductor's bandgap $E_g$ can lift an electron from the valence band to the conduction band, leaving a hole: an **electron–hole pair**. Photons below $E_g$ pass through. For silicon, $E_g = 1.12$ eV, corresponding to a wavelength of about 1100 nm; visible and much near-infrared sunlight is absorbed. Silicon is an **indirect** semiconductor and absorbs weakly near its band edge, so cells are 100–200 µm thick and their surfaces are textured to trap light.

**2. Separation.** A pn junction has a built-in electric field in its depletion region ([[elec-02|the pn junction]]). Minority carriers generated within about one **diffusion length** of the junction wander to it and are swept across: electrons to the n side, holes to the p side. This charge separation is what makes a voltage.

**3. Collection.** Metal contacts on the front (a thin grid, to let light in) and back collect the carriers and deliver them to the external circuit.

**Losses.** Photons below the gap are lost (transmission); photons above it lose their excess energy as heat almost immediately (**thermalisation**); carriers can recombine before collection; light is reflected and shaded by contacts; and current flows through series resistance. Together, transmission and thermalisation set a fundamental ceiling: the **Shockley–Queisser limit** (1961), about 33.7 % for a single junction at the optimum gap of about 1.34 eV, and about 29.4 % for real silicon once its unavoidable Auger recombination is included.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A pump powered by light',
      blocks: [
        { kind: 'prose', text: `Picture the junction as a hill for electrons. Light kicks electrons up out of the valence band; the junction's field acts like a one-way slope that lets them run to one side and not back. Charge piles up on the two sides: a voltage.

Connect a load and the current is set by how many photons arrive — roughly one electron per absorbed photon. That is why a cell behaves like a **current source** proportional to irradiance.

But the voltage cannot grow without limit. As charge piles up, it forward-biases the junction, and the diode begins to conduct internally, letting carriers recombine across the junction instead of going through the load. At **open circuit** all the photocurrent leaks back through this internal diode. The voltage at which that happens — the open-circuit voltage — depends on how strongly the diode conducts, i.e. on recombination. Fewer recombination paths, higher voltage.

So the whole cell is: a light-driven current source in parallel with a diode. That is the single-diode model.` },
      ],
    },
    {
      stage: 'physics',
      title: 'From photons to the diode equation',
      blocks: [
        { kind: 'prose', text: `**Photon energy and wavelength:** $E = hc/\\lambda$, or $E[\\text{eV}] = 1239.8/\\lambda[\\text{nm}]$.

**Photocurrent.** The short-circuit current density is the charge times the absorbed-and-collected photon flux: $J_{sc} = q\\int \\Phi(\\lambda)\\,EQE(\\lambda)\\,d\\lambda$, with $EQE$ the **external quantum efficiency** — the probability that a photon of wavelength $\\lambda$ produces a collected electron. Standard test conditions (STC) use the AM1.5G spectrum at 1000 W/m²; the best silicon cells reach about 42 mA/cm², against about 44 mA/cm² available below 1100 nm.

**Dark current.** In the dark, the cell is a diode with saturation current density $J_0$, set by recombination in the bulk, at surfaces and at contacts. Under light, the two superpose:

$$J = J_{ph} - J_0\\left(e^{qV/nkT} - 1\\right)$$

with ideality factor $n$ between 1 (recombination in neutral regions) and 2 (in the depletion region).

**Open-circuit voltage.** Setting $J = 0$: $V_{oc} = (nkT/q)\\ln(J_{ph}/J_0 + 1)$. Each tenfold reduction of $J_0$ adds about 59 mV at 25 °C. Excellent surface passivation is what lifted silicon $V_{oc}$ from about 0.6 V to above 0.7 V.

**Temperature.** $J_0$ rises steeply with temperature (as $n_i^2$), so $V_{oc}$ falls — roughly $-(E_g/q - V_{oc})/T$, about −2 mV/K per cell, or −0.3 %/K. $J_{sc}$ rises slightly (the gap narrows). Net: crystalline silicon loses about 0.3–0.45 % of power per kelvin.

**Parasitic resistances.** Series resistance $R_s$ (contacts, emitter, grid fingers) and shunt resistance $R_{sh}$ (leakage paths at edges and defects) complete the single-diode model.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Cell equations',
      blocks: [
        { kind: 'equation',
          tex: 'E_{ph} = \\frac{hc}{\\lambda} \\approx \\frac{1239.8}{\\lambda\\,[\\text{nm}]}\\ \\text{eV}',
          name: 'Photon energy',
          meaning: `A photon is absorbed only if $E_{ph} \\ge E_g$; silicon's 1.12 eV gap corresponds to about 1107 nm.`,
          symbols: [{ sym: '\\lambda', desc: 'wavelength', unit: 'm' }] },
        { kind: 'equation',
          tex: 'I = I_{ph} - I_0\\left(e^{\\frac{q(V + IR_s)}{nkT}} - 1\\right) - \\frac{V + IR_s}{R_{sh}}',
          name: 'Single-diode model',
          meaning: `A photocurrent source, a diode, a shunt resistance and a series resistance. Implicit in $I$; solved numerically.`,
          symbols: [
            { sym: 'I_{ph}', desc: 'photogenerated current', unit: 'A' },
            { sym: 'I_0', desc: 'diode saturation current', unit: 'A' },
            { sym: 'n', desc: 'ideality factor', unit: '—' },
          ] },
        { kind: 'equation',
          tex: 'V_{oc} = \\frac{nkT}{q}\\ln\\!\\left(\\frac{I_{ph}}{I_0} + 1\\right)',
          name: 'Open-circuit voltage',
          meaning: `Logarithmic in the ratio of photocurrent to saturation current: lower recombination, higher voltage.`,
          symbols: [] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'One silicon cell',
      blocks: [
        { kind: 'example',
          title: 'Current, voltage and the cost of heat',
          given: `A silicon cell of 182 mm × 182 mm (331 cm²) under STC has $J_{sc} = 40\\ \\text{mA/cm}^2$ and $J_0 = 1\\times10^{-13}\\ \\text{A/cm}^2$, ideality 1, at 25 °C ($kT/q = 25.69$ mV). Separately, consider monochromatic light at 600 nm with an intensity of 1000 W/m².`,
          find: `The cell's short-circuit current and open-circuit voltage; the photon flux and maximum current density at 600 nm, and the fraction of each photon's energy lost to thermalisation in silicon.`,
          steps: [
            { text: `**Short-circuit current:**`, tex: 'I_{sc} = 0.040 \\times 331 = 13.2\\ \\text{A}' },
            { text: `**Open-circuit voltage:**`, tex: 'V_{oc} = 0.02569\\ln\\frac{0.040}{10^{-13}} = 0.02569 \\times 26.7 = 0.686\\ \\text{V}' },
            { text: `**Photon energy and flux at 600 nm:**`, tex: 'E = \\frac{1239.8}{600} = 2.07\\ \\text{eV}, \\quad \\Phi = \\frac{1000}{2.07 \\times 1.602\\times10^{-19}} = 3.02\\times10^{21}\\ \\text{m}^{-2}\\text{s}^{-1}' },
            { text: `**Maximum current density** (one electron per photon):`, tex: 'J = q\\Phi = 484\\ \\text{A/m}^2 = 48.4\\ \\text{mA/cm}^2' },
            { text: `**Thermalisation:**`, tex: '\\frac{2.07 - 1.12}{2.07} = 46\\ \\%' },
          ],
          answer: `$I_{sc} = 13.2$ A and $V_{oc} = 0.686$ V — a large current at a small voltage, which is why cells are connected in series in modules. At 600 nm, every absorbed photon can give at most one electron, and 46 % of its energy is lost as heat immediately.`,
          check: `If $J_0$ were ten times larger ($10^{-12}$ A/cm², a poorly passivated cell), $V_{oc}$ would fall by 59 mV to 0.627 V. With $V_{oc} = 0.686$ V, the temperature coefficient estimate $-(1.12 - 0.686)/298 = -1.46$ mV/K — the order of the −1.5 to −2 mV/K quoted on datasheets for the best cells. Thermalisation of blue photons is the loss tandem cells attack: a wider-gap top cell harvests them at higher voltage.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Cell technologies',
      blocks: [
        { kind: 'prose', text: `**Crystalline silicon** dominates the market — around 95 % of production in the 2020s:

- **PERC** (passivated emitter and rear cell), mainstream from about 2016: a passivating rear layer raises voltage.
- **TOPCon** (tunnel-oxide passivated contact): a thin oxide and doped polysilicon contact, rapidly taking over in the mid-2020s.
- **Heterojunction (HJT)**: amorphous silicon layers on crystalline wafers, very high voltage.
- **Back-contact (IBC)**: all contacts at the rear, no front shading; the highest silicon efficiencies, in the laboratory above 27 % by the mid-2020s.

**Thin films:** cadmium telluride (CdTe, a major utility-scale technology), CIGS, amorphous silicon.

**Perovskites:** cheap, tunable bandgap, rapid efficiency gains since 2009, but stability is still being proven; **perovskite–silicon tandems** have exceeded 33 % in the laboratory.

**III–V multijunction** cells (GaAs and related) for space and concentrators, above 40 % under concentration.

**Bifacial modules** collect light reflected onto their rear, adding several per cent to yield on bright ground.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'What cell physics means for design',
      blocks: [
        { kind: 'prose', text: `**Series strings for voltage, area for current.** A 0.7 V cell must be strung — 60, 72, 120 or 144 cells (or half-cells) per module — to reach useful voltages ([[ren-03|array design]]).

**Keep modules cool.** Each 10 K costs 3–4 % of power; mounting with airflow matters, especially in hot climates.

**Half-cut cells** halve the current per cell, cutting resistive losses by a factor of four and improving shade tolerance.

**Passivation and light trapping** are where efficiency is won; texture, anti-reflection coatings and rear reflectors keep photons in the wafer.

**Read the datasheet's coefficients:** $\\alpha_{I_{sc}}$, $\\beta_{V_{oc}}$ and $\\gamma_{P_{max}}$ in %/K drive yield modelling.

**Degradation** — light-induced, potential-induced, and long-term — reduces output by roughly 0.3–0.8 % per year; warranties typically guarantee 80–90 % after 25–30 years.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Limits of the cell and of the model',
      blocks: [
        { kind: 'prose', text: `**Fundamental ceilings.** No single-junction cell can exceed the Shockley–Queisser limit; silicon is limited to about 29.4 %. Beyond that requires multiple junctions or concepts not yet practical (hot carriers, multiple exciton generation).

**The single-diode model is an approximation.** Real cells may need two diodes (bulk and depletion-region recombination), and parameters depend on irradiance and temperature in ways datasheets do not fully specify.

**STC is not real conditions.** 1000 W/m² at a cell temperature of 25 °C rarely occurs together outdoors; spectrum, angle of incidence and temperature all differ ([[ren-02|I–V characteristics]]).

**Materials and energy.** Silicon purification is energy-intensive; silver use in contacts is significant; recycling of end-of-life modules is still developing at scale.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'r1q1', type: 'numeric',
      prompt: `What is the longest wavelength, in nm, that a semiconductor with a 1.42 eV bandgap (GaAs) can absorb?`,
      answer: 873, unit: 'nm', tolerance: 0.01,
      solution: `$$\\lambda = \\frac{1239.8}{1.42} = 873\\ \\text{nm}$$`,
      hint: `$\\lambda[\\text{nm}] = 1239.8/E[\\text{eV}]$.`,
    },
    {
      id: 'r1q2', type: 'numeric',
      prompt: `A cell has $V_{oc} = 0.65$ V. If its saturation current is reduced tenfold by better passivation (ideality 1, 25 °C), what is the new $V_{oc}$ in volts?`,
      answer: 0.709, unit: 'V', tolerance: 0.01,
      solution: `$\\Delta V_{oc} = (kT/q)\\ln 10 = 0.02569 \\times 2.303 = 0.0592$ V, so $V_{oc} = 0.65 + 0.059 = 0.709$ V.`,
      hint: `Each decade of $I_0$ is worth $(kT/q)\\ln 10$.`,
    },
    {
      id: 'r1q3', type: 'mcq',
      prompt: `Why does the open-circuit voltage of a silicon cell fall as it heats up?`,
      choices: [
        { text: `The saturation current rises steeply with temperature, so the internal diode conducts the photocurrent at a lower voltage`, correct: true, why: 'Correct; $I_0 \\propto n_i^2$ rises roughly tenfold for every 10–15 K.' },
        { text: `The photocurrent falls sharply`, why: 'It rises slightly.' },
        { text: `Series resistance falls`, why: 'Series resistance changes modestly and affects fill factor, not Voc.' },
        { text: `The bandgap widens`, why: 'It narrows slightly with temperature.' },
      ],
      solution: `$V_{oc} = (kT/q)\\ln(I_{ph}/I_0)$. The intrinsic carrier concentration, and so $I_0$, increases exponentially with temperature, which outweighs the linear growth of $kT/q$. Silicon cells lose about 2 mV/K each.`,
    },
    {
      id: 'r1q4', type: 'mcq',
      prompt: `What is the largest single loss mechanism setting the Shockley–Queisser limit?`,
      choices: [
        { text: `Thermalisation of photons with energy above the bandgap, together with non-absorption of photons below it`, correct: true, why: 'Correct; together these spectral losses dominate.' },
        { text: `Reflection from the glass`, why: 'Reflection is a practical loss, not part of the fundamental limit.' },
        { text: `Series resistance`, why: 'Also practical, not fundamental.' },
        { text: `Shading by contacts`, why: 'Practical.' },
      ],
      solution: `A single gap cannot match the broad solar spectrum: low-energy photons pass through, and high-energy photons lose their excess as heat. With unavoidable radiative recombination these set the limit of about 33.7 % at 1.34 eV.`,
    },
    {
      id: 'r1q5', type: 'mcq',
      prompt: `Who made the first practical silicon solar cell, in 1954?`,
      choices: [
        { text: `Chapin, Fuller and Pearson at Bell Labs`, correct: true, why: 'Correct, at about 6 % efficiency.' },
        { text: `Edmond Becquerel`, why: 'He observed the photovoltaic effect in 1839.' },
        { text: `Charles Fritts`, why: 'He made selenium cells in 1883.' },
        { text: `Shockley and Queisser`, why: 'They calculated the efficiency limit in 1961.' },
      ],
      solution: `Daryl Chapin, Calvin Fuller and Gerald Pearson's diffused silicon pn junction cell of 1954 converted about 6 % of sunlight — enough to power small electronics and, from 1958, satellites.`,
    },
  ],

  problems: [
    {
      id: 'r1p1', level: 1,
      statement: `A cell is lit by 2 mW of light at 900 nm and produces 1.1 mA at short circuit. Find its external quantum efficiency at that wavelength.`,
      solution: `**Photon energy:** $1239.8/900 = 1.378$ eV $= 2.207\\times10^{-19}$ J.

**Photon rate:** $2\\times10^{-3}/2.207\\times10^{-19} = 9.06\\times10^{15}$ /s.

**Electron rate:** $1.1\\times10^{-3}/1.602\\times10^{-19} = 6.87\\times10^{15}$ /s.

$$EQE = \\frac{6.87}{9.06} = 0.76 = 76\\ \\%$$

Equivalently, spectral responsivity $1.1/2 = 0.55$ A/W, and $EQE = 1239.8 \\times 0.55/900 = 0.76$.`,
      answer: `About 76 % (responsivity 0.55 A/W).`,
    },
    {
      id: 'r1p2', level: 2,
      statement: `Minority-carrier electrons in a p-type silicon wafer have diffusion coefficient 27 cm²/s. Find the diffusion length for lifetimes of 100 µs and 10 µs. For a 160 µm wafer, which lifetime allows efficient collection of carriers generated near the rear by long-wavelength light?`,
      solution: `$$L = \\sqrt{D\\tau}$$

τ = 100 µs: $L = \\sqrt{27 \\times 10^{-4}} = 0.052\\ \\text{cm} = 520\\ \\mu\\text{m}$.

τ = 10 µs: $L = \\sqrt{27 \\times 10^{-5}} = 0.0164\\ \\text{cm} = 164\\ \\mu\\text{m}$.

With 520 µm, more than three times the wafer thickness, nearly all carriers reach the junction; with 164 µm, carriers generated near the rear (by 1000 nm light absorbed over about 150 µm) are frequently lost to recombination, lowering red response and $J_{sc}$, and the higher bulk recombination raises $J_0$, lowering $V_{oc}$ too. Lifetime is why wafer quality and gettering matter.`,
      answer: `520 µm at 100 µs, 164 µm at 10 µs; only the longer lifetime collects carriers from the rear of a 160 µm wafer efficiently.`,
    },
    {
      id: 'r1p3', level: 3,
      statement: `A two-junction tandem uses a 1.7 eV top cell over silicon (1.12 eV). Consider a 500 nm photon and an 800 nm photon. For each, which cell absorbs it, and what fraction of its energy is lost to thermalisation? Compare with a silicon-only cell. Why must the two subcells' currents be matched in a series-connected (two-terminal) tandem?`,
      solution: `**Photon energies:** 500 nm → 2.48 eV; 800 nm → 1.55 eV.

**Tandem.** 500 nm: absorbed in the top cell (2.48 > 1.7): loss $(2.48 - 1.7)/2.48 = 31\\ \\%$. 800 nm: passes the top cell (1.55 < 1.7), absorbed in silicon: loss $(1.55 - 1.12)/1.55 = 28\\ \\%$.

**Silicon only.** 500 nm: $(2.48 - 1.12)/2.48 = 55\\ \\%$; 800 nm: 28 %.

The tandem harvests blue light at a higher voltage, nearly halving its thermalisation loss.

**Current matching.** In a two-terminal tandem the subcells are in series, so the same current flows through both; the lower-current subcell limits the whole device, and the excess photocurrent of the other is wasted. Bandgaps and thicknesses are chosen so that each absorbs about half the available photon flux — and the match shifts with the spectrum through the day and seasons, a practical penalty that four-terminal designs avoid at the cost of extra wiring.`,
      answer: `500 nm: top cell, 31 % lost (vs 55 % in Si alone); 800 nm: silicon, 28 % in both. Series subcells carry the same current, so the weaker one limits the device; currents must be matched.`,
    },
  ],
}
