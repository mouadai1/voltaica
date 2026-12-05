import type { WrittenLesson } from './index'

export const ren02: WrittenLesson = {
  id: 'ren-02',
  sections: [
    {
      stage: 'history',
      title: 'Rating a module by a single number',
      blocks: [
        { kind: 'prose', text: `Early solar cells were characterised one by one in laboratories, under whatever lamp or sky was available, and results from different groups could not be compared. As the space programme in the 1960s began buying cells by the thousand, engineers at NASA and its contractors needed agreed conditions: an air-mass spectrum, an intensity and a temperature. Terrestrial PV in the 1970s, driven by the oil crises and the US Department of Energy's flat-plate solar array project at the Jet Propulsion Laboratory, standardised further.

The outcome is **standard test conditions** (STC): 1000 W/m² irradiance with the **AM1.5G** spectrum (sunlight through 1.5 times the atmosphere's thickness, about 48° from the zenith) and a cell temperature of 25 °C, codified in IEC 60904 and ASTM standards. A module's nameplate watts — its "peak watts", Wp — are its maximum power under STC, measured with a flash tester in milliseconds so the cells do not heat.

Because real modules rarely see STC, further conditions were added: **NOCT** (nominal operating cell temperature, under 800 W/m², 20 °C ambient, 1 m/s wind) and later **NMOT**, plus low-irradiance performance. The I–V curve under these conditions is what every system designer, inverter engineer and MPPT algorithm works from.` },
      ],
    },
    {
      stage: 'need',
      title: 'What a designer needs from the curve',
      blocks: [
        { kind: 'prose', text: `A PV module is not a voltage source or a current source: its operating point depends on the load. Its current–voltage (I–V) curve tells the designer:

- the **open-circuit voltage**, which sets the maximum string voltage on a cold morning and so the inverter's and cables' voltage rating ([[ren-03|array design]]);
- the **short-circuit current**, which sets fuse, cable and inverter current ratings;
- the **maximum power point** (MPP) and how it moves with sunlight and temperature, which the inverter must track ([[ren-04|MPPT]]);
- the **fill factor**, a measure of quality;
- what happens with partial **shading** and mismatch.

Datasheets condense this into a handful of numbers and coefficients; the single-diode model reconstructs the full curve from them ([[ren-01|cell physics]]).` },
      ],
    },
    {
      stage: 'discovery',
      title: 'The knee of the curve',
      blocks: [
        { kind: 'prose', text: `Sweep a load from short circuit to open circuit and record current and voltage.

At **short circuit** ($V = 0$) the current is $I_{sc}$, almost exactly the photocurrent. As voltage rises, the current stays nearly constant — the module acts like a current source — until the internal diode begins to conduct. Then, over a few volts, current collapses to zero at **open circuit**, $V_{oc}$. The curve has a sharp **knee**.

Power $P = VI$ is zero at both ends and peaks near the knee, at the **maximum power point** $(V_{mp}, I_{mp})$. For crystalline silicon, $V_{mp}$ is about 80 % of $V_{oc}$ and $I_{mp}$ about 93–95 % of $I_{sc}$.

The **fill factor** measures how square the curve is:

$$FF = \\frac{V_{mp}I_{mp}}{V_{oc}I_{sc}}$$

typically 75–83 % for good silicon modules. Series resistance tilts the vertical part and shunt resistance tilts the horizontal part, both reducing it.

**Irradiance** scales the current almost proportionally; voltage changes only logarithmically. **Temperature** lowers voltage strongly and raises current slightly. So the MPP moves left and right with temperature and up and down with sunlight.` },
        { kind: 'sim', sim: 'pv-lab', title: 'PV module bench', caption: 'A 72-cell module built from the single-diode model, with three bypass-diode substrings. Change sunlight and temperature, and shade one substring.', task: 'Find Pmp at STC, then heat the cells to 65 °C: what fraction of power is lost, and which quantity fell most? Then shade substring 3 to 50 % and look at the P–V curve.' },
      ],
    },
    {
      stage: 'intuition',
      title: 'Sunlight sets the current, temperature the voltage',
      blocks: [
        { kind: 'prose', text: `Think of the module as a tap whose flow is fixed by sunlight and a dam whose height is fixed by temperature. Halve the sunlight and the flow halves; the height falls only a little, because voltage depends on the logarithm of current. Heat the module and the dam drops: roughly a quarter to a third of a per cent of power per kelvin for modern silicon.

That is why modules produce their best power on cold, clear spring days — not in the heat of summer — and why a datasheet's 500 W rarely appears on a hot roof.

Partial shading is different. Cells in series must carry the same current. A shaded cell cannot produce the string's current, so it is driven into reverse bias, dissipating power as heat — a **hot spot**. **Bypass diodes** across groups of cells (typically three per module) let the current go around a shaded group, sacrificing that group's voltage but saving the rest. The P–V curve then has several peaks, which can fool a simple tracker ([[ren-04|MPPT]]).` },
      ],
    },
    {
      stage: 'physics',
      title: 'Translating the curve to real conditions',
      blocks: [
        { kind: 'prose', text: `**Irradiance.** $I_{sc} \\approx I_{sc,STC}\\,G/1000$. $V_{oc}$ falls by about $n N_s (kT/q)\\ln(1000/G)$ — about 1.4 V per module from 1000 to 500 W/m². At low irradiance, efficiency usually drops slightly as shunt leakage becomes relatively important; at moderate irradiance, lower resistive losses can make it rise a little.

**Temperature coefficients** (from datasheets, crystalline silicon):

- $\\alpha_{I_{sc}} \\approx +0.04$ to $+0.06$ %/K
- $\\beta_{V_{oc}} \\approx -0.24$ to $-0.30$ %/K
- $\\gamma_{P_{max}} \\approx -0.29$ to $-0.40$ %/K (better for heterojunction and TOPCon than older PERC)

**Cell temperature.** Cells run well above ambient: $T_c \\approx T_a + \\frac{NOCT - 20}{800}G$. With NOCT ≈ 45 °C, cells at 1000 W/m² and 35 °C ambient run at about 66 °C. Wind, mounting (roof-integrated modules run hotter than open racks) and module construction change it.

**Spectrum and angle.** Morning and evening light is redder and arrives at oblique angles with higher reflection losses; yield models apply spectral and incidence-angle modifiers.

**Mismatch.** Modules and cells in a string differ slightly; the string's current is limited by its weakest, so manufacturing tolerances, soiling and uneven ageing cost a few per cent.

**Bifacial gain.** Rear irradiance adds current: $I_{sc,eff} \\approx I_{sc}(1 + \\phi\\,G_{rear}/G_{front})$ with bifaciality factor $\\phi$ of 0.7–0.9.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Characteristic quantities',
      blocks: [
        { kind: 'equation',
          tex: 'FF = \\frac{V_{mp}I_{mp}}{V_{oc}I_{sc}}, \\qquad \\eta = \\frac{V_{oc}I_{sc}FF}{G\\,A}',
          name: 'Fill factor and efficiency',
          meaning: `Efficiency is maximum power divided by the incident power on area $A$.`,
          symbols: [
            { sym: 'G', desc: 'irradiance', unit: 'W/m²' },
            { sym: 'A', desc: 'area', unit: 'm²' },
          ] },
        { kind: 'equation',
          tex: 'P_{mp}(G, T_c) \\approx P_{STC}\\,\\frac{G}{1000}\\left[1 + \\gamma\\,(T_c - 25)\\right]',
          name: 'Power at operating conditions',
          meaning: `A first-order translation used in quick yield estimates; $\\gamma$ is negative.`,
          symbols: [{ sym: '\\gamma', desc: 'power temperature coefficient', unit: '1/K' }] },
        { kind: 'equation',
          tex: 'T_c \\approx T_a + \\frac{NOCT - 20}{800}\\,G',
          name: 'Cell temperature estimate',
          meaning: `Simple NOCT model; more detailed models include wind speed and mounting.`,
          symbols: [{ sym: 'T_a', desc: 'ambient temperature', unit: '°C' }] },
        { kind: 'equation',
          tex: 'V_{oc}(T) \\approx V_{oc,STC}\\left[1 + \\beta\\,(T_c - 25)\\right]',
          name: 'Voltage at temperature',
          meaning: `Used to find the coldest-morning maximum string voltage; $\\beta$ is negative, so low temperature raises $V_{oc}$.`,
          symbols: [{ sym: '\\beta', desc: 'Voc temperature coefficient', unit: '1/K' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'From the datasheet to a hot afternoon',
      blocks: [
        { kind: 'example',
          title: 'A 500 W module at STC and on a summer afternoon',
          given: `A module (that of the bench above): $V_{oc} = 49.4$ V, $I_{sc} = 13.19$ A, $V_{mp} = 40.25$ V, $I_{mp} = 12.41$ A at STC; 72 cells of 331 cm²; $\\gamma = -0.32$ %/K, $\\beta = -0.26$ %/K; NOCT 45 °C. Afternoon: 1000 W/m², 35 °C ambient.`,
          find: `$P_{mp}$, fill factor and cell efficiency at STC; cell temperature, power and $V_{oc}$ on the afternoon.`,
          steps: [
            { text: `**STC power and fill factor:**`, tex: 'P = 40.25 \\times 12.41 = 499.5\\ \\text{W}, \\qquad FF = \\frac{499.5}{49.4 \\times 13.19} = 76.7\\ \\%' },
            { text: `**Efficiency** on cell area $72 \\times 0.0331 = 2.383\\ \\text{m}^2$:`, tex: '\\eta = \\frac{499.5}{1000 \\times 2.383} = 21.0\\ \\%' },
            { text: `**Cell temperature:**`, tex: 'T_c = 35 + \\frac{45 - 20}{800} \\times 1000 = 66\\ ^{\\circ}\\text{C}' },
            { text: `**Power and voltage:**`, tex: 'P = 500\\,[1 - 0.0032 \\times 41.3] = 434\\ \\text{W}, \\qquad V_{oc} = 49.4\\,[1 - 0.0026 \\times 41.3] = 44.1\\ \\text{V}' },
          ],
          answer: `At STC: about 500 W, FF 76.7 %, 21.0 % cell efficiency. On the hot afternoon at full sun the cells reach about 66 °C and the module gives about 434 W — 13 % below its nameplate — with $V_{oc}$ down to about 44 V.`,
          check: `The bench, solving the full single-diode model at 65 °C, gives 437 W and 44.4 V — the linear coefficients are good to about 1 %. Note what fell: voltage, by 10 %; current actually rose 2 %. On a cold, clear morning (−10 °C cells) the same module's $V_{oc}$ rises to about 53.9 V, which is what string sizing must allow for ([[ren-03|array design]]).` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where the curve is used',
      blocks: [
        { kind: 'prose', text: `**Datasheets and procurement:** STC ratings, temperature coefficients, low-irradiance performance and tolerances (positive-only power tolerances are standard).

**Flash testing and quality control:** every module's I–V curve is measured in the factory; field tracers check strings for degradation, soiling and faults.

**String sizing:** cold-$V_{oc}$ and hot-$V_{mp}$ against the inverter's voltage windows ([[ren-03|array design]]).

**MPPT design:** the shape of the curve, and its multiple peaks under shade, decide algorithms ([[ren-04|MPPT]]).

**Yield modelling:** PVsyst, SAM and pvlib use the single-diode model with irradiance and temperature translations.

**Fault diagnosis:** a changed fill factor or a step in the I–V curve reveals failed bypass diodes, cracked cells or potential-induced degradation.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Using I–V data well',
      blocks: [
        { kind: 'prose', text: `**Design to operating conditions, not STC.** Use realistic cell temperatures for power and the coldest expected temperature for voltage.

**Respect tolerances and degradation.** Plan on first-year degradation of 1–2 % and annual degradation of about 0.4–0.5 %.

**Avoid mismatch.** Same module type and orientation within a string; sort modules by current class where possible.

**Design for shade.** Avoid it first; use bypass diodes, string layout along shade lines, half-cut modules, or module-level electronics where it cannot be avoided.

**Measure in the field properly:** translate measured curves to STC with the IEC 60891 procedures before comparing with datasheets.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What the simple curve does not show',
      blocks: [
        { kind: 'prose', text: `**Linear coefficients are approximate**, especially over wide temperature and irradiance ranges.

**Dynamic effects.** Fast I–V sweeps on high-capacitance cells (heterojunction, back-contact) can distort measured curves; slow sweeps or special methods are needed.

**Metastability.** Some technologies (CdTe, CIGS, perovskites) change their characteristics with light exposure and bias history.

**Reverse bias behaviour** under shading — breakdown voltage, hot-spot heating — is outside the single-diode model.

**STC efficiency is not energy yield.** Two modules with equal STC ratings can produce different annual energy because of temperature coefficients, low-light performance, spectrum and bifaciality.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'r2q1', type: 'numeric',
      prompt: `A module has $V_{oc} = 41.0$ V, $I_{sc} = 11.0$ A, $V_{mp} = 34.0$ V, $I_{mp} = 10.3$ A. What is its fill factor, in per cent?`,
      answer: 77.65, unit: '%', tolerance: 0.01,
      solution: `$$FF = \\frac{34.0 \\times 10.3}{41.0 \\times 11.0} = \\frac{350.2}{451.0} = 77.6\\ \\%$$`,
      hint: `Pmp divided by Voc·Isc.`,
    },
    {
      id: 'r2q2', type: 'numeric',
      prompt: `With NOCT = 44 °C, estimate the cell temperature, in °C, at 800 W/m² and 30 °C ambient.`,
      answer: 54, unit: '°C', tolerance: 0.01,
      solution: `$$T_c = 30 + \\frac{44 - 20}{800} \\times 800 = 30 + 24 = 54\\ ^{\\circ}\\text{C}$$`,
      hint: `$T_a + (NOCT - 20)G/800$.`,
    },
    {
      id: 'r2q3', type: 'mcq',
      prompt: `When irradiance halves at constant temperature, what happens?`,
      choices: [
        { text: `Current roughly halves; voltage falls only slightly`, correct: true, why: 'Correct: Isc ∝ G, Voc depends on ln G.' },
        { text: `Voltage halves; current unchanged`, why: 'Voltage depends logarithmically on current.' },
        { text: `Both halve`, why: 'Voltage falls only a few per cent.' },
        { text: `Nothing changes`, why: 'Current is proportional to irradiance.' },
      ],
      solution: `Photocurrent is proportional to photon flux. $V_{oc}$ falls by $nN_s(kT/q)\\ln 2$ — about 1.4 V on a 49 V, 72-cell module. Power roughly halves.`,
    },
    {
      id: 'r2q4', type: 'numeric',
      prompt: `A 400 W module has $\\gamma = -0.35$ %/K. What is its power, in W, at STC irradiance with cells at 60 °C?`,
      answer: 351, unit: 'W', tolerance: 0.01,
      solution: `$$P = 400[1 - 0.0035 \\times 35] = 400 \\times 0.8775 = 351\\ \\text{W}$$`,
      hint: `Temperature rise is 35 K above 25 °C.`,
    },
    {
      id: 'r2q5', type: 'mcq',
      prompt: `Why do modules contain bypass diodes?`,
      choices: [
        { text: `So that string current can pass around a shaded group of cells instead of driving them into reverse bias and creating hot spots`, correct: true, why: 'Correct.' },
        { text: `To prevent current flowing back at night`, why: 'That is the role of blocking diodes or the inverter.' },
        { text: `To raise the module voltage`, why: 'A conducting bypass diode lowers it.' },
        { text: `For MPPT`, why: 'MPPT is done by the inverter.' },
      ],
      solution: `Series-connected cells carry the same current. A shaded cell would be forced into reverse bias, dissipating the others' power as heat. A bypass diode across each group of about 20–24 cells conducts when its group cannot carry the current, limiting reverse voltage and losing only that group's output.`,
    },
  ],

  problems: [
    {
      id: 'r2p1', level: 1,
      statement: `For the module of the worked example, estimate $I_{sc}$ and $P_{mp}$ at 400 W/m² with cells at 25 °C, and the change in $V_{oc}$ ($n = 1.1$, 72 cells).`,
      solution: `$$I_{sc} = 13.19 \\times 0.4 = 5.28\\ \\text{A}, \\qquad P \\approx 500 \\times 0.4 = 200\\ \\text{W}$$

$$\\Delta V_{oc} = nN_s\\frac{kT}{q}\\ln\\frac{1000}{400} = 1.1 \\times 72 \\times 0.02569 \\times 0.916 = 1.86\\ \\text{V}$$

so $V_{oc} \\approx 47.5$ V. The bench gives very similar values; it shows efficiency barely changes because voltage falls only about 4 %.`,
      answer: `Isc ≈ 5.3 A, Pmp ≈ 200 W, Voc down by about 1.9 V to 47.5 V.`,
    },
    {
      id: 'r2p2', level: 2,
      statement: `A 1 MWp plant uses modules with $\\gamma = -0.40$ %/K (older PERC). A replacement candidate has $\\gamma = -0.29$ %/K (heterojunction). If the cells average 45 °C during productive hours over the year, estimate the annual energy difference per cent, all else equal, and in MWh for a plant producing 1700 MWh/year with the first module.`,
      solution: `**Temperature loss** relative to 25 °C (20 K above):

PERC: $0.40 \\times 20 = 8.0\\ \\%$; HJT: $0.29 \\times 20 = 5.8\\ \\%$.

**Relative gain:** $(1 - 0.058)/(1 - 0.080) = 1.024$ → 2.4 % more energy.

$$\\Delta E = 0.024 \\times 1700 \\approx 41\\ \\text{MWh/year}$$

Over 25 years that is about 1000 MWh — a real factor in hot climates such as Morocco or the Middle East, to be weighed against module price.`,
      answer: `About 2.4 % more energy, ≈ 41 MWh/year for the heterojunction modules.`,
    },
    {
      id: 'r2p3', level: 3,
      statement: `In the bench, shade substring 3 to 50 % at 1000 W/m², 25 °C. The P–V curve has two peaks. Explain the origin of each, estimate the power at each from the model (≈327 W near 26 V, and the second near 44 V), and compare with the unshaded 500 W.`,
      solution: `**Low-voltage peak (≈ 26 V, ≈ 327 W).** The string current stays near the unshaded substrings' MPP current (≈ 12.4 A). The shaded substring cannot carry it, so its bypass diode conducts and it contributes about −0.5 V. Only two of three substrings produce: about two-thirds of 40 V at full current, ≈ 26 V × 12.4 A ≈ 327 W.

**High-voltage peak (≈ 44 V).** Here the current is limited to what the shaded substring can carry, about half of $I_{sc}$; all three substrings contribute voltage. Power ≈ 43.6 V × 6.4 A ≈ 279 W in the model.

**Comparison.** The best operating point gives 327 W — 65 % of the unshaded 500 W — although only one-sixth of the cell area is shaded (half the light on a third of the cells). Without bypass diodes the whole module would be limited to the shaded current at full voltage, about 250 W, and the shaded cells would heat in reverse bias. And a tracker starting at high voltage may settle on the 44 V peak, losing more ([[ren-04|MPPT]]).`,
      answer: `Two peaks: ≈ 327 W at ≈ 26 V (shaded substring bypassed) and ≈ 279 W at ≈ 44 V (all substrings at the shaded current); the global maximum is 65 % of the unshaded 500 W.`,
    },
  ],
}
