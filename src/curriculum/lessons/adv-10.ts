import type { WrittenLesson } from './index'

export const adv10: WrittenLesson = {
  id: 'adv-10',
  sections: [
    {
      stage: 'history',
      title: 'From fixing what breaks to predicting when it will',
      blocks: [
        { kind: 'prose', text: `Maintenance began as **run to failure**: repair it when it breaks. Industrialisation brought **preventive maintenance** on fixed schedules — overhaul every N hours — which reduced surprises but replaced many healthy parts and sometimes introduced faults during the work.

Aviation changed the thinking. Studies by **F. Stanley Nowlan and Howard Heap** at United Airlines, published in 1978 as *Reliability-Centered Maintenance*, found that most failures of complex equipment were not age-related: scheduled overhauls did little for them. What mattered was detecting the **onset** of failure and acting before it completed. Their **P–F curve** — from the point where a failure becomes detectable (P) to functional failure (F) — remains the core idea of **condition-based** and **predictive maintenance**.

Electrical engineering developed its own condition-monitoring techniques: **dissolved-gas analysis** of transformer oil (from the 1960s and 70s; codified in IEC 60599 and IEEE C57.104, with Michel Duval's triangle method), **partial-discharge** measurement, **infrared thermography**, **motor current signature analysis**, vibration analysis of rotating machines, and transformer **thermal ageing** models standardised in IEEE C57.91 and IEC 60076-7. From the 2010s, cheap sensors, connectivity and machine learning enabled continuous monitoring and estimates of **remaining useful life** (RUL), a field known as prognostics and health management (PHM).` },
      ],
    },
    {
      stage: 'need',
      title: 'Ageing fleets and expensive surprises',
      blocks: [
        { kind: 'prose', text: `Power systems are built from long-lived, expensive assets: transformers (40–60 years), cables, switchgear, generators, wind turbines, PV inverters, batteries, railway traction equipment. Many fleets were installed in waves decades ago and are approaching end of life together.

A failure can cost far more than the asset: outages, emergency repairs, lost production, environmental damage (oil fires), safety risks. Replacing everything on a fixed schedule is unaffordable and wasteful. Predictive maintenance aims to:

- **detect** degradation early ([[adv-07|fault detection]]);
- **estimate** how long the asset can still run safely (RUL);
- **decide** the best time to inspect, repair, derate or replace, balancing risk and cost;
- **prioritise** limited budgets across a fleet (asset health indices).` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Signals, degradation and remaining life',
      blocks: [
        { kind: 'prose', text: `**Condition-monitoring signals** for electrical assets:

- **Transformers:** dissolved gases (H₂, CH₄, C₂H₂, C₂H₄, C₂H₆, CO, CO₂) indicating overheating, partial discharge or arcing; moisture; furans (paper ageing); hot-spot temperature; bushing capacitance and tan δ; frequency response analysis for winding movement.
- **Rotating machines:** vibration spectra (bearings, imbalance, misalignment), current signature (broken bars, eccentricity), partial discharge and insulation resistance, temperatures.
- **Cables and switchgear:** partial discharge, thermography of joints, breaker timing and contact resistance, SF₆ density.
- **Power electronics:** heat-sink and junction temperatures, DC-link capacitor ESR and capacitance, IGBT on-state voltage drift.
- **Batteries:** capacity fade, resistance growth ([[ren-06|batteries]]); **PV:** I–V curve changes, thermography, insulation resistance ([[ren-02|I–V curves]]).

**Degradation models:**

- **Physics-based:** thermal ageing (Arrhenius law; for transformer paper the **ageing acceleration factor** doubles roughly every 6–7 K above the reference hot spot), fatigue (Coffin–Manson for solder and bond wires under thermal cycling), electrochemical ageing.
- **Statistical / reliability:** time-to-failure distributions such as **Weibull**, $R(t) = e^{-(t/\\eta)^\\beta}$ ($\\beta < 1$ infant mortality, $\\beta = 1$ random, $\\beta > 1$ wear-out); degradation-path models fitted to monitored indicators.
- **Data-driven:** learned models mapping monitoring data to health or RUL ([[adv-08|machine learning]]).

**Remaining useful life:** extrapolate a health indicator to a failure threshold, with uncertainty that narrows as data accumulate.

**Decision:** maintain when the expected cost of acting now is less than the expected cost of waiting (risk = probability × consequence).` },
      ],
    },
    {
      stage: 'intuition',
      title: 'The P–F interval',
      blocks: [
        { kind: 'prose', text: `Picture an asset's health falling over time. At first nothing can be detected. At point **P**, a symptom appears — a gas starts to rise, a vibration line grows. Eventually, at **F**, the asset fails. The time between P and F is the window in which you can act.

To catch a failure in that window, you must look often enough: inspections at intervals shorter than the P–F interval (half is a common rule) give at least one look inside it. Continuous monitoring makes the interval effectively infinite in sampling terms — but only if the symptom is measured and someone (or something) acts on the alarm.

Earlier detection lengthens the window; better models of how fast health declines turn "something is wrong" into "it has about eight months left". Both matter, and both are uncertain.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Ageing laws and uncertainty',
      blocks: [
        { kind: 'prose', text: `**Transformer insulation ageing (IEEE C57.91).** For thermally upgraded paper, the ageing acceleration factor relative to a 110 °C hot spot is

$$F_{AA} = \\exp\\left(\\frac{15\\,000}{383} - \\frac{15\\,000}{\\theta_H + 273}\\right)$$

At 98 °C it is 0.28; at 120 °C, 2.7; at 140 °C, 17. Loss of life over a period is the time-weighted average of $F_{AA}$; normal insulation life at 110 °C is taken as 180 000 hours (about 20.5 years) by the standard's definition. Overloads in hot weather consume life rapidly; cool, lightly loaded periods save it.

**Arrhenius behaviour** of many chemical ageing processes gives the rule "about double the rate per 10 K" — battery calendar ageing, capacitor electrolyte loss, polymer insulation.

**Thermal cycling fatigue** in power modules: cycles to failure fall steeply with the temperature swing $\\Delta T_j$ (Coffin–Manson, $N_f \\propto \\Delta T_j^{-n}$ with $n$ around 4–6), so mission profiles with large swings — wind turbines, traction converters — age modules fastest.

**Uncertainty.** RUL estimates combine model uncertainty, measurement noise and unknown future loading; they should be given as distributions or intervals, not single numbers.

**Health indices** combine several indicators (age, DGA, tests, service history) into a score to rank assets; their weights are judgemental and must be validated against failure records.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Maintenance relations',
      blocks: [
        { kind: 'equation',
          tex: 'R(t) = e^{-(t/\\eta)^\\beta}, \\qquad h(t) = \\frac{\\beta}{\\eta}\\left(\\frac{t}{\\eta}\\right)^{\\beta - 1}',
          name: 'Weibull reliability and hazard rate',
          meaning: `$\\eta$ characteristic life (63.2 % failed), $\\beta$ shape. The hazard (failure rate) rises with age when $\\beta > 1$.`,
          symbols: [
            { sym: '\\eta', desc: 'scale (characteristic life)', unit: 'years' },
            { sym: '\\beta', desc: 'shape parameter', unit: '—' },
          ] },
        { kind: 'equation',
          tex: 'F_{EQA} = \\frac{\\sum_n F_{AA,n}\\,\\Delta t_n}{\\sum_n \\Delta t_n}, \\qquad \\text{loss of life} = F_{EQA}\\,t',
          name: 'Equivalent ageing (IEEE C57.91)',
          meaning: `Time-weighted ageing acceleration over a load cycle.`,
          symbols: [] },
        { kind: 'equation',
          tex: 'RUL \\approx \\frac{x_{fail} - x(t)}{\\dot x}',
          name: 'Linear degradation extrapolation',
          meaning: `Remaining life of a health indicator $x$ declining at rate $\\dot x$ to a failure threshold; nonlinear paths need fitted models.`,
          symbols: [] },
        { kind: 'equation',
          tex: '\\text{Risk} = P_{fail}\\cdot C_{fail}, \\qquad \\text{act if } C_{action} < \\Delta P_{fail}\\cdot C_{fail}',
          name: 'Risk-based maintenance decision',
          meaning: `Act when the cost of intervention is less than the expected failure cost it avoids.`,
          symbols: [] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A hot summer for a distribution transformer',
      blocks: [
        { kind: 'example',
          title: 'Ageing, survival and a maintenance decision',
          given: `A transformer runs a summer day with its hot spot at 98 °C for 12 h, 110 °C for 6 h and 125 °C for 6 h. Fleet data fit a Weibull failure distribution with $\\eta = 20$ years, $\\beta = 3$. A failure costs 400 k€ (transformer, outage, emergency work); a planned replacement costs 150 k€.`,
          find: `The equivalent ageing factor and the hours of normal life consumed that day; the probability of surviving to 10 and to 15 years; whether replacing a 15-year-old unit is justified if its probability of failing in the next five years is 0.42.`,
          steps: [
            { text: `**Ageing factors:** $F_{AA}(98) = 0.28$, $F_{AA}(110) = 1.0$, $F_{AA}(125) = e^{39.16 - 37.69} = 4.37$:`, tex: 'F_{EQA} = \\frac{12(0.28) + 6(1.0) + 6(4.37)}{24} = 1.48 \\;\\Rightarrow\\; 35.6\\ \\text{h of life in 24 h}' },
            { text: `**Survival:**`, tex: 'R(10) = e^{-(0.5)^3} = 0.882, \\qquad R(15) = e^{-(0.75)^3} = 0.656' },
            { text: `**Decision.** Expected failure cost of waiting five years $\\approx 0.42 \\times 400 = 168$ k€, against 150 k€ for planned replacement now (ignoring the residual value and discounting).` },
          ],
          answer: `That day consumed about 36 hours of normal insulation life — 1.5 days' worth, almost entirely in the six hours at 125 °C. The fleet model gives 88 % survival to 10 years and 66 % to 15. At 15 years, expected failure cost over the next five years (168 k€) slightly exceeds planned replacement (150 k€), so replacement is marginally justified — a decision that condition data (DGA, furans) for this particular unit should refine.`,
          check: `The six hours at 125 °C alone contribute 26 of the 36 hours: hot-spot control (cooling, load transfer) during peaks is far more effective than reducing average load. The Weibull fit is for the fleet; an individual unit with clean DGA and low furans may have a much lower failure probability, while one with rising acetylene should be prioritised regardless of age.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Predictive maintenance in practice',
      blocks: [
        { kind: 'prose', text: `**Transformer fleets:** online DGA monitors, hot-spot fibre sensors, bushing monitors; health indices to prioritise replacement.

**Wind farms:** vibration-based condition monitoring of gearboxes and bearings; SCADA-data models of normal behaviour flagging anomalies ([[ren-05|wind]]).

**PV plants:** string-level monitoring, drone thermography, I–V tracing for degradation and faults.

**Battery storage:** state-of-health tracking, cell imbalance and resistance-growth trends.

**Railways:** point machines (motor current profiles), track circuits, catenary wear, traction transformers and converters; condition-based maintenance across signalling and power assets.

**Industrial drives and motors:** motor current signature analysis, bearing monitoring, thermal models ([[mach-08|machine protection]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Building a predictive-maintenance programme',
      blocks: [
        { kind: 'prose', text: `**Start with criticality:** which assets matter most, how they fail (FMEA), with what consequences.

**Choose indicators** that move well before failure (a long P–F interval) and can be measured reliably.

**Combine physics and data:** ageing laws for what is understood, data-driven anomaly detection for what is not.

**Set alarm levels** with false-alarm costs in mind; tie each alarm to a defined action.

**Close the loop:** record what was found at each intervention to validate and improve models — failure and inspection records are the scarcest and most valuable data.

**Quantify uncertainty** in RUL and make decisions on risk, not point estimates.

**Measure the programme:** avoided failures, maintenance costs, availability, compared with the previous strategy.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where prediction falls short',
      blocks: [
        { kind: 'prose', text: `**Some failures give no warning** (random, external causes: lightning, animals, sudden insulation breakdown); PdM addresses only those with detectable precursors.

**Run-to-failure data are rare** for long-lived assets; models extrapolate from few failures.

**Future loading is unknown,** so RUL depends on assumptions.

**Sensor faults** can masquerade as asset faults ([[adv-07|FDD]]).

**Organisational barriers:** alarms are ignored without trust, procedures and resources to act on them.

**Economics:** monitoring every low-value asset rarely pays; programmes must be targeted.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'a10q1', type: 'numeric',
      prompt: `Using the IEEE C57.91 formula, what is the ageing acceleration factor at a hot-spot temperature of 130 °C?`,
      answer: 6.98, unit: '—', tolerance: 0.01,
      solution: `$$F_{AA} = \\exp\\left(\\frac{15\\,000}{383} - \\frac{15\\,000}{403}\\right) = \\exp(39.164 - 37.221) = e^{1.944} = 6.98$$`,
      hint: `Use θH + 273 = 403 K.`,
    },
    {
      id: 'a10q2', type: 'numeric',
      prompt: `A Weibull distribution has η = 25 years and β = 2.5. What is the probability of surviving 20 years, in per cent?`,
      answer: 56.4, unit: '%', tolerance: 0.01,
      solution: `$$R(20) = \\exp\\left[-(0.8)^{2.5}\\right] = \\exp(-0.5724) = 0.564$$`,
      hint: `$e^{-(t/\\eta)^\\beta}$.`,
    },
    {
      id: 'a10q3', type: 'mcq',
      prompt: `What does a Weibull shape parameter β > 1 indicate?`,
      choices: [
        { text: `Wear-out: the failure rate increases with age`, correct: true, why: 'Correct.' },
        { text: `Infant mortality`, why: 'That is β < 1.' },
        { text: `Purely random failures`, why: 'That is β = 1 (exponential).' },
        { text: `No failures`, why: 'Not meaningful.' },
      ],
      solution: `The hazard rate $h(t) \\propto t^{\\beta - 1}$ increases with time when β > 1, decreases when β < 1, and is constant when β = 1.`,
    },
    {
      id: 'a10q4', type: 'numeric',
      prompt: `A battery's capacity is 90 % and falls by 0.5 percentage points per month. In how many months will it reach the 80 % end-of-life threshold, by linear extrapolation?`,
      answer: 20, unit: 'months', tolerance: 0.01,
      solution: `$(90 - 80)/0.5 = 20$ months.`,
      hint: `Distance to threshold over rate.`,
    },
    {
      id: 'a10q5', type: 'mcq',
      prompt: `How should inspection intervals relate to the P–F interval?`,
      choices: [
        { text: `They should be shorter — commonly about half — so that at least one inspection falls between detectability and failure`, correct: true, why: 'Correct.' },
        { text: `Longer, to save money`, why: 'Then failures can be missed entirely.' },
        { text: `Equal to the asset's design life`, why: 'Far too long.' },
        { text: `Unrelated`, why: 'They are directly related.' },
      ],
      solution: `If inspections are spaced at less than the P–F interval, a developing failure will be seen at least once before it completes; half the interval gives time to plan the intervention.`,
    },
  ],

  problems: [
    {
      id: 'a10p1', level: 1,
      statement: `A transformer runs continuously at a hot spot of 104 °C. Find its ageing acceleration factor and estimate its insulation life against the 180 000-hour normal life at 110 °C.`,
      solution: `$$F_{AA} = \\exp\\left(39.164 - \\frac{15\\,000}{377}\\right) = \\exp(39.164 - 39.788) = e^{-0.624} = 0.536$$

Life ≈ $180\\,000/0.536 = 336\\,000$ h ≈ 38 years. Running 6 K cooler nearly doubles the insulation life.`,
      answer: `F_AA ≈ 0.54; about 336 000 h (≈ 38 years).`,
    },
    {
      id: 'a10p2', level: 2,
      statement: `A wind-turbine gearbox bearing shows a P–F interval of about 4 months using vibration analysis. Monthly route-based measurements cost 200 € per turbine per visit; online monitoring costs 1500 € per turbine per year. A detected fault costs 20 k€ to repair; an undetected one 250 k€ (gearbox replacement, crane, downtime). Each turbine has a 5 % annual probability of this fault. Compare quarterly visits, monthly visits and online monitoring.`,
      solution: `Probability of catching the fault before failure:

- **Quarterly (3-month interval < 4-month P–F):** at least one look in the window, but late and with limited planning time; assume 75 % detection.
- **Monthly:** about 95 % (several looks).
- **Online:** about 98 %.

**Annual expected cost per turbine** = monitoring + 0.05 × [p·20 k + (1 − p)·250 k]:

- Quarterly: $800 + 0.05(0.75 \\times 20 + 0.25 \\times 250)$ k = $800 + 0.05 \\times 77.5$ k = 800 + 3875 = **4675 €**.
- Monthly: $2400 + 0.05(19 + 12.5)$ k = 2400 + 1575 = **3975 €**.
- Online: $1500 + 0.05(19.6 + 5)$ k = 1500 + 1230 = **2730 €**.

Online monitoring is cheapest here and also reduces safety risk from climbing. The ranking depends strongly on the assumed detection probabilities — which should come from field experience.`,
      answer: `Expected annual costs ≈ 4.7 k€ (quarterly), 4.0 k€ (monthly), 2.7 k€ (online) per turbine: online monitoring wins under these assumptions.`,
    },
    {
      id: 'a10p3', level: 3,
      statement: `An IGBT module in a traction converter experiences 2000 thermal cycles per day of $\\Delta T_j = 40$ K. Laboratory power-cycling data give $N_f = 2\\times10^6$ cycles at 40 K, with $N_f \\propto \\Delta T_j^{-5}$. Estimate its life, and the life if improved cooling reduces the swing to 30 K. What about a mix of 1800 cycles at 30 K and 200 at 60 K per day (Miner's rule)?`,
      solution: `**At 40 K:** life $= 2\\times10^6/2000 = 1000$ days ≈ 2.7 years.

**At 30 K:** $N_f = 2\\times10^6 \\times (40/30)^5 = 2\\times10^6 \\times 4.21 = 8.43\\times10^6$; life $= 4214$ days ≈ 11.5 years — a 25 % smaller swing gives four times the life.

**Mixed profile (Miner's rule: damage = Σ n/N_f):** $N_f(30) = 8.43\\times10^6$; $N_f(60) = 2\\times10^6 \\times (40/60)^5 = 2.63\\times10^5$.

Daily damage $= 1800/8.43\\times10^6 + 200/2.63\\times10^5 = 2.14\\times10^{-4} + 7.60\\times10^{-4} = 9.74\\times10^{-4}$.

Life ≈ $1/9.74\\times10^{-4} = 1027$ days ≈ 2.8 years. The 200 large cycles cause 78 % of the damage: mission profiles must capture rare large swings (starts, regenerative braking peaks), not just averages.`,
      answer: `≈ 2.7 years at 40 K; ≈ 11.5 years at 30 K; ≈ 2.8 years for the mixed profile, dominated by the few 60 K cycles.`,
    },
  ],
}
