import type { WrittenLesson } from './index'

export const ren07: WrittenLesson = {
  id: 'ren-07',
  sections: [
    {
      stage: 'history',
      title: 'Splitting water, again and again',
      blocks: [
        { kind: 'prose', text: `Weeks after hearing of Volta's pile in 1800, **William Nicholson and Anthony Carlisle** in London passed its current through water and saw bubbles of hydrogen and oxygen rise from the wires: **electrolysis**. In 1839 **William Grove** ran the process backwards, combining hydrogen and oxygen on platinum electrodes in his "gas voltaic battery" — the first **fuel cell**. **Christian Friedrich Schönbein** had described the principle the year before. **Michael Faraday's** laws of electrolysis (1833–34) fixed the arithmetic: the mass produced is proportional to the charge passed.

Industrial electrolysis arrived around 1900, and large alkaline plants using cheap hydropower made hydrogen for ammonia fertiliser in Norway (Rjukan, from the late 1920s) and elsewhere — until steam reforming of natural gas, far cheaper, took over in the mid-twentieth century. **Francis Thomas Bacon** at Cambridge developed practical alkaline fuel cells from the 1930s to the 1950s; their descendants powered the Apollo spacecraft. **Proton-exchange membrane** (PEM) cells, developed at General Electric in the early 1960s, flew on Gemini.

Interest in "green" hydrogen — from electrolysis powered by renewables — surged in the late 2010s and early 2020s, with national strategies, including Morocco's, targeting exports and decarbonising heavy industry. It also met a sober reckoning: hydrogen is an energy *carrier*, each conversion loses energy, and it competes with direct electrification wherever that is possible.` },
      ],
    },
    {
      stage: 'need',
      title: 'Where electrons cannot go directly',
      blocks: [
        { kind: 'prose', text: `Electricity is hard to store for weeks or months and impossible to use directly in some processes:

- **Feedstocks:** ammonia for fertiliser, refineries and methanol already use about 95 million tonnes of hydrogen a year (early 2020s), almost all made from fossil fuels with large CO₂ emissions.
- **High-temperature heat and reduction:** steelmaking by direct reduction of iron ore with hydrogen instead of coke.
- **Long-distance shipping and aviation** via hydrogen-derived fuels (ammonia, methanol, synthetic kerosene).
- **Seasonal storage** of electricity, where batteries are uneconomic.

Engineers need to understand how electrolysers and fuel cells work, how efficient each step is, and how to account honestly for the energy and cost of the whole chain — to decide where hydrogen makes sense and where it does not.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Electrolysers, fuel cells and the voltages that matter',
      blocks: [
        { kind: 'prose', text: `**Electrolysis** splits water: $2\\text{H}_2\\text{O} \\to 2\\text{H}_2 + \\text{O}_2$. Thermodynamics sets two voltages per cell at standard conditions:

- **Reversible voltage** 1.23 V: the minimum electrical work (Gibbs energy) per electron.
- **Thermoneutral voltage** 1.48 V: the total energy (enthalpy, equal to the higher heating value) — at this voltage the cell needs no external heat.

Real cells operate at about 1.7–2.1 V because of activation overpotentials (especially for oxygen evolution), ohmic losses in the membrane or electrolyte, and mass transport. Above 1.48 V the excess appears as heat.

**Technologies:**

- **Alkaline (AEL):** mature, nickel electrodes in KOH, cheaper, slower to follow load.
- **PEM:** compact, high current density, fast dynamic response suited to variable renewables, but uses platinum-group catalysts (iridium on the anode).
- **Solid oxide (SOEC):** 700–850 °C, high electrical efficiency using heat, still scaling up.
- **Anion-exchange membrane (AEM):** emerging, aiming to combine advantages.

**Faraday's law** gives production: each H₂ molecule needs two electrons, so 1 kg of hydrogen requires $2F/M = 9.57\\times10^7$ C, about 26 600 Ah.

**Fuel cells** reverse the reaction, giving about 0.6–0.8 V per cell under load (1.23 V ideal). PEM fuel cells reach about 50–60 % efficiency on a lower-heating-value basis.

**Storage and transport.** Hydrogen's energy per unit mass is high (33.3 kWh/kg LHV, 39.4 kWh/kg HHV) but per unit volume very low: compressed to 700 bar it holds about 40 kg/m³; liquefied at −253 °C, 71 kg/m³; or it is converted to ammonia or other carriers. Compression costs roughly 5–15 % of its energy content; liquefaction about 25–35 %.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Every conversion pays a toll',
      blocks: [
        { kind: 'prose', text: `Think of energy passing through a chain of toll gates. Electricity to hydrogen: about a third paid. Compression or conversion for storage and transport: another slice. Hydrogen back to electricity in a fuel cell or turbine: about half of what is left. Store electricity as hydrogen and get it back, and you keep perhaps 30–40 % of what you started with. A battery keeps 85–90 %.

So hydrogen wins only where the alternatives are worse: where nothing else can do the job (a chemical feedstock, steel reduction), or where the storage must last so long or be so large that a battery's capital cost dominates (seasonal storage). This ordering of uses, from "unavoidable" to "better electrified", is often drawn as a ladder — a reminder that hydrogen is not a universal answer.

The electrolyser itself is a lesson in power electronics too: a stack is a large, low-voltage, high-current DC load — hundreds of volts and thousands of amperes — fed by a rectifier from the grid or directly from PV, with harmonic, power-factor and ripple requirements ([[pe-02|rectifiers]]).` },
      ],
    },
    {
      stage: 'physics',
      title: 'Efficiency, economics and operation',
      blocks: [
        { kind: 'prose', text: `**Efficiency.** Specific energy consumption of modern electrolyser *systems* is about 50–55 kWh per kg (including rectifiers, pumps, drying and cooling), against 39.4 kWh/kg (HHV) or 33.3 kWh/kg (LHV) in the product: about 60–65 % efficiency on LHV, 70–78 % on HHV. Always state which basis.

**Polarisation curve.** Cell voltage rises with current density: higher current produces more hydrogen per unit of expensive stack but at lower efficiency. Plants choose an operating point balancing capital and electricity costs.

**Degradation.** Stacks lose efficiency over tens of thousands of hours; frequent cycling and idle periods can accelerate it.

**Levelised cost of hydrogen (LCOH)** combines capital recovery (spread over operating hours) and electricity cost: at 4000 full-load hours a year, capital matters as much as electricity price. Cheap but intermittent solar power gives few hours; adding wind, storage or grid power raises utilisation.

**Water.** Stoichiometrically 8.9 kg of water per kg of hydrogen; with purification losses, 10–15 kg or more. In arid regions this means desalination — an energy cost of only about 1 % of the electrolysis energy, but an infrastructure requirement.

**Purity and safety.** Hydrogen is flammable over a wide range (4–75 % in air), ignites easily, leaks readily and embrittles some steels; designs need ventilation, detection and suitable materials.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Hydrogen relations',
      blocks: [
        { kind: 'equation',
          tex: 'm_{H_2} = \\frac{M_{H_2}\\,I\\,t}{2F}\\,N_{cells}\\,\\eta_F',
          name: 'Faraday\'s law for an electrolyser stack',
          meaning: `Mass of hydrogen from current $I$ through $N_{cells}$ cells in series for time $t$, with Faradaic efficiency $\\eta_F$ (close to 1).`,
          symbols: [
            { sym: 'F', desc: 'Faraday constant 96 485', unit: 'C/mol' },
            { sym: 'M_{H_2}', desc: 'molar mass 2.016×10⁻³', unit: 'kg/mol' },
          ] },
        { kind: 'equation',
          tex: 'e_{stack} = \\frac{2F\\,V_{cell}}{M_{H_2}} \\approx 26.6\\,V_{cell}\\ \\text{kWh/kg}',
          name: 'Specific energy versus cell voltage',
          meaning: `At the thermoneutral 1.48 V this equals the HHV, 39.4 kWh/kg; at 1.8 V, about 48 kWh/kg in the stack alone.`,
          symbols: [{ sym: 'V_{cell}', desc: 'cell operating voltage', unit: 'V' }] },
        { kind: 'equation',
          tex: '\\text{LCOH} = \\frac{\\text{CRF}\\cdot C_{cap} + C_{O\\&M}}{\\text{annual kg}} + p_e\\,e_{sys}',
          name: 'Levelised cost of hydrogen',
          meaning: `Capital recovery factor times capital cost plus fixed O&M, spread over production, plus electricity price times specific consumption.`,
          symbols: [
            { sym: 'p_e', desc: 'electricity price', unit: '€/kWh' },
            { sym: 'e_{sys}', desc: 'system specific consumption', unit: 'kWh/kg' },
          ] },
        { kind: 'equation',
          tex: '\\eta_{rt} = \\eta_{el}\\,\\eta_{storage}\\,\\eta_{FC}',
          name: 'Round-trip efficiency (power-to-power)',
          meaning: `Product of electrolysis, storage (compression or conversion) and reconversion efficiencies, all on the same heating-value basis.`,
          symbols: [] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A 10 MW electrolyser on solar and wind',
      blocks: [
        { kind: 'example',
          title: 'Production, cost and round-trip efficiency',
          given: `A 10 MW PEM electrolyser plant consumes 55 kWh/kg (system). It runs the equivalent of 4000 full-load hours a year. Capital cost 1000 €/kW, 20 years at 8 % interest; electricity 30 €/MWh; ignore O&M. A fuel cell with 55 % LHV efficiency would reconvert the hydrogen, after storage losses of 10 %.`,
          find: `Hourly and annual production; LCOH; system efficiency (LHV); power-to-power efficiency.`,
          steps: [
            { text: `**Production:**`, tex: '\\frac{10\\,000\\ \\text{kW}}{55\\ \\text{kWh/kg}} = 182\\ \\text{kg/h}, \\qquad 182 \\times 4000 = 727\\ \\text{t/year}' },
            { text: `**Capital recovery factor:**`, tex: '\\text{CRF} = \\frac{0.08 \\times 1.08^{20}}{1.08^{20} - 1} = 0.1019' },
            { text: `**Capital per kg:** each kW makes $4000/55 = 72.7$ kg/year:`, tex: '\\frac{1000 \\times 0.1019}{72.7} = 1.40\\ \\text{€/kg}' },
            { text: `**Electricity per kg:**`, tex: '0.030 \\times 55 = 1.65\\ \\text{€/kg} \\;\\Rightarrow\\; \\text{LCOH} \\approx 3.05\\ \\text{€/kg}' },
            { text: `**Efficiency and round trip:**`, tex: '\\eta_{el} = \\frac{33.3}{55} = 60.5\\ \\%, \\qquad \\eta_{rt} = 0.605 \\times 0.90 \\times 0.55 = 30\\ \\%' },
          ],
          answer: `182 kg/h, about 730 t/year; LCOH ≈ 3.05 €/kg before O&M, split almost equally between capital and electricity; 60.5 % efficient on LHV; electricity stored as hydrogen and reconverted returns only about 30 %.`,
          check: `At 2000 full-load hours (solar only) the capital share doubles to 2.80 €/kg, lifting LCOH to about 4.45 €/kg — utilisation matters as much as cheap power. Compare 30 % round trip with 85–90 % for a battery: hydrogen for electricity storage is justified only for long durations where battery capital would be prohibitive. Grey hydrogen from natural gas cost roughly 1–2 €/kg at pre-2021 gas prices, which frames the competitiveness challenge.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where hydrogen fits',
      blocks: [
        { kind: 'prose', text: `**Strong cases:** replacing fossil hydrogen in ammonia and refining; direct-reduced iron for green steel; synthetic fuels and ammonia for shipping; some chemicals.

**Plausible cases:** seasonal storage in salt caverns; backup for very long outages; some heavy transport where batteries struggle.

**Weak cases** (generally better electrified): home heating, light vehicles, short-duration grid storage.

**Export projects** pair large solar and wind with electrolysers in sunny, windy regions — including North Africa — producing ammonia or other carriers for shipping, with questions of water, land, local benefit and transport cost.

**Grid services:** electrolysers are large flexible loads that can provide demand response and frequency support if designed to ramp quickly ([[ps-10|frequency]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing hydrogen systems',
      blocks: [
        { kind: 'prose', text: `**Size the electrolyser against the power supply profile:** oversizing renewables relative to the electrolyser, or adding storage, raises full-load hours ([[ren-08|hybrid systems]]).

**Design the power supply:** thyristor or IGBT rectifiers, transformer, harmonic filtering and power-factor compensation; or DC coupling to PV with MPPT ([[pe-02|rectifiers]], [[ren-04|MPPT]]).

**Plan water treatment, cooling, compression and storage** together; balance-of-plant consumption is significant.

**Account honestly:** state heating-value basis, include all auxiliaries, and compare against alternatives (direct electrification, batteries) on a full-chain basis.

**Safety:** hazardous-area classification, leak detection, ventilation, material compatibility; follow ISO 22734 for electrolysers and local codes.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'An honest accounting',
      blocks: [
        { kind: 'prose', text: `**Losses compound.** Power-to-hydrogen-to-power round trips of 30–40 % make hydrogen an expensive way to store electricity except over long durations.

**Costs are still uncertain.** Electrolyser capital costs, stack lifetimes and the cost of transport and storage infrastructure vary widely in published estimates.

**Leakage.** Hydrogen is an indirect greenhouse gas (it extends methane's lifetime); leaks across the value chain matter.

**Infrastructure** — pipelines, storage, port facilities — barely exists at scale.

**Green credentials depend on the electricity.** Electrolysis powered by fossil-heavy grid electricity can emit more CO₂ than steam reforming; rules on additionality, time-matching and location aim to ensure the hydrogen is genuinely low-carbon.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'r7q1', type: 'numeric',
      prompt: `How many ampere-hours of charge are needed to produce 1 kg of hydrogen (one cell, 100 % Faradaic efficiency)?`,
      answer: 26593, unit: 'Ah', tolerance: 0.01,
      solution: `$$Q = \\frac{2F}{M} = \\frac{2 \\times 96\\,485}{2.016\\times10^{-3}} = 9.572\\times10^7\\ \\text{C} = \\frac{9.572\\times10^7}{3600} = 26\\,590\\ \\text{Ah}$$`,
      hint: `Two electrons per H₂ molecule.`,
    },
    {
      id: 'r7q2', type: 'numeric',
      prompt: `An electrolyser stack operates at 1.9 V per cell. What is its specific energy consumption, in kWh per kg of hydrogen (stack only)?`,
      answer: 50.5, unit: 'kWh/kg', tolerance: 0.01,
      solution: `$$e = 26.59\\ \\text{kAh/kg} \\times 1.9\\ \\text{V} = 50.5\\ \\text{kWh/kg}$$`,
      hint: `Energy per kg = charge per kg × cell voltage.`,
    },
    {
      id: 'r7q3', type: 'mcq',
      prompt: `What does the thermoneutral voltage of 1.48 V represent?`,
      choices: [
        { text: `The cell voltage at which the electrical input equals the reaction enthalpy, so no external heat is needed or produced`, correct: true, why: 'Correct; it corresponds to the HHV.' },
        { text: `The minimum voltage for any electrolysis`, why: 'That is the reversible 1.23 V (with heat supplied).' },
        { text: `The fuel cell's open-circuit voltage`, why: 'Ideally 1.23 V.' },
        { text: `The breakdown voltage of water`, why: 'Not a meaningful concept here.' },
      ],
      solution: `Below 1.48 V the reaction absorbs heat from the surroundings; above it, the excess electrical energy becomes heat. Since practical cells run at 1.7–2.1 V, they produce heat that must be removed.`,
    },
    {
      id: 'r7q4', type: 'numeric',
      prompt: `An electrolyser system uses 52 kWh per kg. What is its efficiency on a lower-heating-value basis (33.3 kWh/kg), in per cent?`,
      answer: 64.04, unit: '%', tolerance: 0.01,
      solution: `$$\\eta = \\frac{33.3}{52} = 64.0\\ \\%$$

On HHV it would be $39.4/52 = 75.8$ %. Always state the basis.`,
      hint: `Product energy over input energy.`,
    },
    {
      id: 'r7q5', type: 'mcq',
      prompt: `Who first demonstrated a hydrogen–oxygen fuel cell, in 1839?`,
      choices: [
        { text: `William Grove`, correct: true, why: 'Correct, with his "gas voltaic battery".' },
        { text: `Nicholson and Carlisle`, why: 'They first electrolysed water, in 1800.' },
        { text: `Francis Bacon`, why: 'He developed practical alkaline fuel cells in the twentieth century.' },
        { text: `Faraday`, why: 'Faraday established the laws of electrolysis.' },
      ],
      solution: `Grove combined hydrogen and oxygen on platinum electrodes in dilute acid and obtained a current — reversing Nicholson and Carlisle's electrolysis. Schönbein had described the principle shortly before.`,
    },
  ],

  problems: [
    {
      id: 'r7p1', level: 1,
      statement: `For the 10 MW plant of the worked example, how much water does it need per year (stoichiometric, and with a realistic 12 kg/kg)? If supplied by seawater desalination at 4 kWh/m³, what fraction of the electrolysis energy is that?`,
      solution: `Production 727 t/year.

Stoichiometric: $727 \\times 8.94 = 6500$ t. Realistic: $727 \\times 12 = 8730$ t ≈ 8730 m³/year.

Desalination energy: $8730 \\times 4 = 34.9$ MWh/year, against electrolysis energy $10\\ \\text{MW} \\times 4000\\ \\text{h} = 40\\,000$ MWh: **0.09 %**.

Water is a siting and infrastructure question, not an energy one.`,
      answer: `About 6500 t (stoichiometric) to 8700 t per year; desalinating it costs under 0.1 % of the electrolysis energy.`,
    },
    {
      id: 'r7p2', level: 2,
      statement: `A 10 MW electrolyser is built from stacks of cells at 1.8 V and 2 A/cm² with 3000 cm² per cell. How many cells are needed in total, and what DC current flows if they are arranged in series strings of 400 cells? What does this imply for the rectifier?`,
      solution: `**Per-cell power:** $I = 2 \\times 3000 = 6000$ A; $P = 6000 \\times 1.8 = 10.8$ kW.

**Cells:** $10\\,000/10.8 = 926$ cells.

**Strings of 400 cells:** 720 V each, 6000 A each; $926/400 \\approx 2.3$ → use 3 strings of about 309 cells (556 V) or 2 strings of 463 cells (833 V, 12 000 A total).

With 2 × 463: about **833 V DC and 12 kA** in total.

**Rectifier implications:** very high current at modest voltage — multi-pulse (12 or 24-pulse) thyristor rectifiers or IGBT active rectifiers with large busbars; harmonic filtering and power-factor control at the grid connection ([[pe-02|rectifiers]], [[ps-11|power quality]]); and the ability to ramp with variable renewables.`,
      answer: `About 926 cells; e.g. two series strings of ≈463 cells at ≈833 V, 6 kA each (12 kA total) — a high-current, multi-pulse or active-rectifier supply.`,
    },
    {
      id: 'r7p3', level: 3,
      statement: `A remote mine needs to store 2 GWh of surplus summer solar energy for winter use (a seasonal store, cycled once a year). Compare: (a) lithium-ion at 250 €/kWh installed, 88 % round trip; (b) hydrogen with electrolyser + salt-cavern or tank storage + fuel cells, with storage at 10 €/kWh and conversion equipment of 20 MW (electrolyser) + 10 MW (fuel cell) at 1500 €/kW, 30 % round trip. Compare capital costs and surplus energy needed. Which is more reasonable?`,
      solution: `**(a) Batteries:** $2\\times10^6\\ \\text{kWh} \\times 250 = 500$ M€. Surplus needed: $2/0.88 = 2.27$ GWh.

**(b) Hydrogen:** storage capacity must hold the hydrogen energy before reconversion: delivered 2 GWh at fuel cell + storage efficiency about $0.55 \\times 0.9 = 0.5$ → about 4 GWh of hydrogen stored: $4\\times10^6 \\times 10 = 40$ M€. Equipment: $30\\,000\\ \\text{kW} \\times 1500 = 45$ M€. Total ≈ **85 M€**. Surplus needed: $2/0.30 = 6.7$ GWh.

**Assessment.** For one cycle a year, battery capital (500 M€) is used once a year — prohibitively expensive. Hydrogen's capital is about a sixth, but it needs three times the surplus energy, so the solar plant must be much larger, which adds cost; the trade depends on the cost of that extra solar (≈ 4.4 GWh more per year). With cheap solar, hydrogen (or another long-duration technology) is more reasonable for **seasonal** storage, while batteries win for **daily** cycling, where their capital is spread over 365 cycles a year.`,
      answer: `Batteries ≈ 500 M€ for one cycle a year; hydrogen ≈ 85 M€ but needs ≈ 6.7 GWh of surplus instead of 2.3. For seasonal storage hydrogen is more reasonable; for daily cycling batteries win.`,
    },
  ],
}
