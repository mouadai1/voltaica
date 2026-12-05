import type { WrittenLesson } from './index'

export const ren06: WrittenLesson = {
  id: 'ren-06',
  sections: [
    {
      stage: 'history',
      title: 'Two centuries of storing charge chemically',
      blocks: [
        { kind: 'prose', text: `Volta's pile of 1800 was a primary battery: used once and discarded ([[org-05|Volta's pile]]). In 1859 **Gaston Planté** in Paris made the first **rechargeable** battery: lead sheets in sulphuric acid, which could be charged and discharged repeatedly. Camille Faure's pasted plates (1881) raised its capacity, and lead–acid batteries became the workhorse of telephone exchanges, early power stations (to cover peaks and nights), submarines and, from the 1910s, car starters. **Waldemar Jungner** in Sweden (1899) and **Thomas Edison** (1901) developed nickel-based alkaline batteries.

The lithium story began in the 1970s. **M. Stanley Whittingham** at Exxon demonstrated a rechargeable lithium battery with a titanium disulphide cathode; **John Goodenough** at Oxford showed in 1980 that lithium cobalt oxide gave a much higher voltage; and **Akira Yoshino** at Asahi Kasei built in 1985 a safe cell with a carbon anode that hosted lithium ions instead of lithium metal. Sony commercialised the lithium-ion cell in 1991. The three shared the 2019 Nobel Prize in Chemistry. In 1997 Goodenough's group with **Akshaya Padhi** introduced lithium iron phosphate (LFP), safer and longer-lived.

Electric vehicles drove a cost collapse: lithium-ion pack prices fell by roughly 90 % between 2010 and the early 2020s. Grid batteries followed — South Australia's **Hornsdale Power Reserve** (2017, 100 MW initially) showed how fast batteries could arrest frequency events — and by the mid-2020s grid-scale battery storage was being installed at tens of gigawatts a year worldwide.` },
      ],
    },
    {
      stage: 'need',
      title: 'Energy when it is needed, not when it is made',
      blocks: [
        { kind: 'prose', text: `Solar and wind produce when the weather allows; demand follows people. Storage bridges the gap. Batteries in power systems:

- **shift energy** — midday solar to the evening peak, cheap night energy to the day;
- provide **fast frequency response** and reserves within milliseconds ([[ps-10|stability]]);
- support **voltage** and **power quality** through their inverters;
- enable **off-grid** and **microgrid** operation ([[ren-09|microgrids]]);
- **defer network reinforcement** by shaving local peaks.

To design with them, an engineer must understand what limits a battery — energy, power, efficiency, lifetime and safety — and how to model, monitor and size it. A battery's chemistry, its equivalent circuit, its state of charge and its ageing are the core.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Chemistry, the equivalent circuit and the state of charge',
      blocks: [
        { kind: 'prose', text: `**Electrochemistry.** A cell has two electrodes with different chemical potentials for an ion, separated by an electrolyte that conducts ions but not electrons. On discharge, ions travel through the electrolyte while electrons travel through the external circuit; charging drives them back. In lithium-ion cells, lithium ions shuttle between a graphite (or silicon-blended) anode and a metal-oxide or phosphate cathode — "rocking-chair" cells.

**Key chemistries:**

- **Lead–acid:** ~2.0 V per cell, cheap, recyclable, but heavy (30–40 Wh/kg) and short-lived under deep cycling.
- **Li-ion NMC/NCA:** ~3.6–3.7 V, high energy density (200–270 Wh/kg), common in EVs.
- **Li-ion LFP:** ~3.2–3.3 V, lower energy density but long cycle life and better thermal stability — dominant in stationary storage by the 2020s.
- **Sodium-ion, flow batteries** (vanadium redox) and others for specific niches.

**Capacity and C-rate.** Capacity $Q$ in ampere-hours; energy ≈ $Q \\times V_{nom}$. A current of $Q/1\\,\\text{h}$ is 1C; 0.5C empties the cell in about two hours.

**Equivalent circuit.** The workhorse model: an **open-circuit voltage** source $V_{oc}(SOC)$, a series **ohmic resistance** $R_0$, and one or two **RC pairs** representing charge-transfer and diffusion polarisation (time constants of seconds to minutes). The terminal voltage under load: $V = V_{oc}(SOC) - IR_0 - V_{RC}$.

**State of charge (SOC)** — remaining charge as a fraction of capacity — cannot be measured directly. It is estimated by **coulomb counting** (integrating current), by the **OCV–SOC relation** after rest, and by **model-based observers** (Kalman filters) combining both. **State of health (SOH)** tracks capacity fade and resistance growth.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A tank with a narrow outlet',
      blocks: [
        { kind: 'prose', text: `Picture a battery as a water tank. The water level is the open-circuit voltage, which falls as the tank empties — gently for LFP, whose voltage curve is famously flat, more steeply for NMC. The outlet pipe has friction: the faster you draw, the more pressure is lost in the pipe ($IR_0$), and the less useful energy comes out. Draw hard for a while and the water near the outlet runs low faster than the tank empties, so pressure sags further and then slowly recovers when you stop — that is the RC polarisation, ions diffusing in the electrodes.

The tank also slowly shrinks with use and age. Each deep cycle, high temperature and high state of charge wears it: lithium is lost to side reactions, electrode particles crack. Engineers keep the tank cool, avoid parking it full or empty, and avoid drawing too fast — the main levers on lifetime.

And SOC estimation is like knowing how much water is left in a tank you cannot see into: count what went in and out (but small meter errors accumulate), and when the tank has been still for a while, read the level from the pressure (which works poorly where the pressure barely changes with level, as in LFP).` },
      ],
    },
    {
      stage: 'physics',
      title: 'Efficiency, ageing and safety',
      blocks: [
        { kind: 'prose', text: `**Round-trip efficiency.** Losses in $R_0$ and polarisation on both charge and discharge, plus the converter. Lithium-ion cells reach 95–98 % at moderate C-rates; complete systems including inverters, transformers and auxiliaries (cooling) typically 85–90 %. Lead–acid: 75–85 %.

**Rate-dependent capacity.** Lead–acid batteries deliver noticeably less capacity at high discharge rates (**Peukert's law**, $t = H(C/IH)^k$ with $k$ ≈ 1.1–1.3); lithium-ion much less so.

**Ageing mechanisms (lithium-ion):** growth of the solid–electrolyte interphase (SEI) on the anode, consuming lithium; lithium plating during fast or cold charging; cathode degradation; particle cracking. **Calendar ageing** depends on temperature and SOC; **cycle ageing** on depth of discharge, C-rate and temperature. A rough rule: ageing rates roughly double for each 10 K rise (Arrhenius behaviour). LFP stationary cells commonly reach several thousand full cycles to 80 % capacity.

**End of life** is often defined as 70–80 % of initial capacity, or a resistance increase that limits power.

**Thermal runaway.** Overheating, overcharging, internal shorts or mechanical damage can trigger exothermic decomposition that heats the cell further, venting flammable gas and propagating to neighbours. LFP has a higher onset temperature and releases less energy than NMC, one reason for its use in buildings and grid storage. The **battery management system** (BMS) enforces voltage, current and temperature limits, balances cells and detects faults; large systems add fire detection, ventilation, spacing and suppression.

**Cell balancing.** Cells in series drift apart in SOC; passive balancing bleeds energy from the highest cells, active balancing moves it between cells. A pack's usable capacity is limited by its weakest cell.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Battery relations',
      blocks: [
        { kind: 'equation',
          tex: 'V_t = V_{oc}(SOC) - IR_0 - V_1, \\qquad \\frac{dV_1}{dt} = -\\frac{V_1}{R_1C_1} + \\frac{I}{C_1}',
          name: 'First-order equivalent circuit (Thevenin model)',
          meaning: `Discharge current positive. One RC pair represents polarisation with time constant $\\tau = R_1C_1$.`,
          symbols: [
            { sym: 'R_0', desc: 'ohmic resistance', unit: 'Ω' },
            { sym: 'R_1, C_1', desc: 'polarisation resistance and capacitance', unit: 'Ω, F' },
          ] },
        { kind: 'equation',
          tex: 'SOC(t) = SOC(0) - \\frac{1}{Q_n}\\int_0^t \\eta\\,I\\,d\\tau',
          name: 'Coulomb counting',
          meaning: `Integrates current, with coulombic efficiency $\\eta$ on charge. Sensor offsets accumulate as drift.`,
          symbols: [{ sym: 'Q_n', desc: 'nominal capacity', unit: 'A·s' }] },
        { kind: 'equation',
          tex: 'E_{nom} = \\frac{E_{load}\\,N_{aut}}{DoD\\cdot\\eta}',
          name: 'Off-grid storage sizing',
          meaning: `Nominal energy for a daily load over $N_{aut}$ days of autonomy, usable depth of discharge and discharge-path efficiency.`,
          symbols: [{ sym: 'DoD', desc: 'usable depth of discharge', unit: '—' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A 48 V home battery',
      blocks: [
        { kind: 'example',
          title: 'Voltage under load, losses and SOC drift',
          given: `An LFP battery of 15 cells in series, each 3.2 V nominal and 200 Ah. Per cell: $R_0 = 0.5\\ \\text{m}\\Omega$, $R_1 = 0.3\\ \\text{m}\\Omega$, $C_1 = 100\\,000$ F. It discharges at 100 A from an OCV of 48 V. The current sensor has a 0.5 A offset.`,
          find: `Nominal energy and C-rate; the immediate and settled terminal voltage; the resistive loss; the SOC error from the sensor after 24 hours of coulomb counting.`,
          steps: [
            { text: `**Energy and C-rate:**`, tex: 'E = 15 \\times 3.2 \\times 200 = 9.6\\ \\text{kWh}, \\qquad \\frac{100}{200} = 0.5\\text{C}' },
            { text: `**Immediate drop** (ohmic):`, tex: '\\Delta V_0 = 15 \\times 0.5\\times10^{-3} \\times 100 = 0.75\\ \\text{V} \\;\\Rightarrow\\; V_t = 47.25\\ \\text{V}' },
            { text: `**Polarisation** settles with $\\tau = R_1C_1 = 30$ s to $15 \\times 0.3\\times10^{-3} \\times 100 = 0.45$ V: after about two minutes $V_t \\approx 46.8$ V.` },
            { text: `**Resistive loss:**`, tex: 'P = 100^2 \\times 15 \\times (0.5 + 0.3)\\times10^{-3} = 120\\ \\text{W} \\;(2.5\\ \\%\\ \\text{of}\\ 4.8\\ \\text{kW})' },
            { text: `**SOC drift:**`, tex: '\\frac{0.5\\ \\text{A} \\times 24\\ \\text{h}}{200\\ \\text{Ah}} = 6\\ \\%' },
          ],
          answer: `A 9.6 kWh battery at 0.5C: its voltage steps from 48 V to 47.25 V, then sags to about 46.8 V over a couple of minutes; internal losses are about 120 W (2.5 %). A 0.5 A sensor offset makes coulomb counting drift 6 % per day.`,
          check: `Charging at the same rate loses a similar amount, so cell round-trip efficiency is about 95 % at 0.5C, before the inverter. The 6 % daily drift is why BMSs recalibrate SOC at full charge or from OCV after rest — harder for LFP, whose OCV changes by only tens of millivolts across the middle of its SOC range. Model-based estimators (extended Kalman filters on this same equivalent circuit) are the standard answer ([[adv-01|control]]).` },
      ],
    },
    {
      stage: 'applications',
      title: 'Batteries in power systems',
      blocks: [
        { kind: 'prose', text: `**Residential:** PV self-consumption, backup, time-of-use arbitrage; typically 5–20 kWh.

**Commercial and industrial:** peak shaving to cut demand charges, power quality, backup.

**Grid-scale:** energy shifting (typically 1–4 hours of storage), frequency response, reserves, black start, congestion relief; hundreds of MW and GWh per site by the mid-2020s.

**Off-grid and rural electrification:** solar home systems and mini-grids ([[ren-08|hybrid systems]]).

**Electric vehicles** and, potentially, **vehicle-to-grid** services.

**Railways:** onboard batteries for non-electrified sections and regenerative braking energy recovery; wayside storage at traction substations.

**Data centres and telecom:** UPS and DC backup ([[ps-13|grid architectures]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing battery systems',
      blocks: [
        { kind: 'prose', text: `**Size both energy and power.** A battery for frequency response needs power, not hours; one for evening shifting needs energy. Express sizing as MW and MWh.

**Allow for degradation and usable range.** Oversize at the start, or plan augmentation, so that end-of-life capacity still meets the requirement.

**Manage temperature.** Keep cells near 20–30 °C with air or liquid cooling; heating in cold climates for charging.

**Choose chemistry for the duty:** LFP for daily cycling and safety; NMC where weight and volume matter.

**Specify the BMS** — accuracy of voltage, current and temperature measurement, balancing, SOC/SOH estimation, protection and communication with the inverter and energy management system ([[ren-10|EMS]]).

**Follow safety standards:** IEC 62619 and UL 9540/9540A for stationary systems; NFPA 855 for installation.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What batteries cannot (yet) do',
      blocks: [
        { kind: 'prose', text: `**Duration.** Lithium-ion is economic for hours, not days or seasons; long-duration storage needs other technologies (pumped hydro, flow batteries, hydrogen — [[ren-07|hydrogen]]).

**Degradation is uncertain**, depending on usage patterns that are hard to predict; warranties limit cycles and throughput.

**Materials.** Lithium, nickel, cobalt and graphite supply chains are concentrated and have environmental and social impacts; recycling is growing but not yet closed-loop.

**Safety** incidents, though rare, are severe and shape regulation.

**Models simplify.** Equivalent circuits capture behaviour over a limited range; parameters change with temperature, SOC and age, and electrochemical models are needed for ageing and fast-charging design.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'r6q1', type: 'numeric',
      prompt: `What current, in amperes, is 2C for a 50 Ah cell?`,
      answer: 100, unit: 'A', tolerance: 0.01,
      solution: `1C = 50 A, so 2C = 100 A — the cell would be emptied in about 30 minutes.`,
      hint: `1C = capacity in Ah divided by one hour.`,
    },
    {
      id: 'r6q2', type: 'numeric',
      prompt: `An off-grid home uses 6 kWh per day. For 2 days of autonomy with 80 % usable depth of discharge and 92 % discharge efficiency, what nominal battery energy, in kWh, is needed?`,
      answer: 16.3, unit: 'kWh', tolerance: 0.01,
      solution: `$$E = \\frac{6 \\times 2}{0.8 \\times 0.92} = \\frac{12}{0.736} = 16.3\\ \\text{kWh}$$`,
      hint: `Divide the energy required by DoD and efficiency.`,
    },
    {
      id: 'r6q3', type: 'mcq',
      prompt: `Why is SOC estimation from open-circuit voltage difficult for LFP cells?`,
      choices: [
        { text: `Their OCV–SOC curve is very flat over most of the range, so small voltage errors mean large SOC errors`, correct: true, why: 'Correct.' },
        { text: `LFP cells have no open-circuit voltage`, why: 'They have about 3.3 V.' },
        { text: `Their OCV changes too much with SOC`, why: 'The opposite.' },
        { text: `LFP cells cannot be rested`, why: 'They can.' },
      ],
      solution: `Between roughly 20 % and 90 % SOC, an LFP cell's OCV varies by only a few tens of millivolts, comparable to measurement error and hysteresis. Estimators rely on coulomb counting with recalibration at the steep ends of the curve (full or nearly empty), or on model-based observers.`,
    },
    {
      id: 'r6q4', type: 'mcq',
      prompt: `Which chemistry dominates new stationary storage by the mid-2020s, largely for safety and cycle life?`,
      choices: [
        { text: `Lithium iron phosphate (LFP)`, correct: true, why: 'Correct.' },
        { text: `Lithium cobalt oxide`, why: 'Used in small electronics.' },
        { text: `Nickel–cadmium`, why: 'Largely phased out.' },
        { text: `Lead–acid`, why: 'Still used for some backup, but not for most new storage.' },
      ],
      solution: `LFP's lower energy density matters little in stationary use; its long cycle life, thermal stability and cobalt-free materials make it the default for grid and home storage.`,
    },
    {
      id: 'r6q5', type: 'mcq',
      prompt: `Who shared the 2019 Nobel Prize in Chemistry for the lithium-ion battery?`,
      choices: [
        { text: `Goodenough, Whittingham and Yoshino`, correct: true, why: 'Correct.' },
        { text: `Planté, Faure and Edison`, why: 'Pioneers of earlier batteries.' },
        { text: `Volta, Galvani and Faraday`, why: 'Earlier figures in electrochemistry.' },
        { text: `Padhi, Goodenough and Jungner`, why: 'Padhi co-developed LFP; Jungner NiCd.' },
      ],
      solution: `Whittingham demonstrated the first rechargeable lithium battery concept in the 1970s, Goodenough the high-voltage cobalt oxide cathode (1980), and Yoshino the first commercially viable lithium-ion cell with a carbon anode (1985).`,
    },
  ],

  problems: [
    {
      id: 'r6p1', level: 1,
      statement: `A lead–acid battery is rated 100 Ah at the 20-hour rate (5 A). Using Peukert's law with $k = 1.2$, estimate how long it lasts at 25 A, and the effective capacity.`,
      solution: `Peukert: $t = H\\left(\\frac{C}{IH}\\right)^k$, with $H = 20$ h, $C = 100$ Ah.

$$t = 20\\left(\\frac{100}{25 \\times 20}\\right)^{1.2} = 20 \\times 0.2^{1.2} = 20 \\times 0.1450 = 2.90\\ \\text{h}$$

Effective capacity: $25 \\times 2.90 = 72.5$ Ah — 27 % less than rated. A lithium-ion battery would deliver nearly its full capacity at this rate.`,
      answer: `About 2.9 h, i.e. ≈ 72.5 Ah — 27 % below the 20-hour rating.`,
    },
    {
      id: 'r6p2', level: 2,
      statement: `A 2 MW / 4 MWh grid battery cycles once a day at full depth with 88 % round-trip efficiency. Its cells are rated for 6000 full cycles to 80 % capacity. Estimate (a) energy lost per year, (b) years to 80 % by cycling alone, and (c) how calendar ageing at 2 % per year changes this if the two simply add.`,
      solution: `**(a)** To deliver 4 MWh a day the battery must be charged with $4/0.88 = 4.55$ MWh, so it loses 0.55 MWh a day → about **200 MWh/year**.

**(b)** 365 cycles/year: $6000/365 = 16.4$ years — cycling alone reaches 80 % after about 16 years (20 % fade, ≈ 1.2 %/year).

**(c)** Adding 2 %/year calendar fade: $1.2 + 2.0 = 3.2$ %/year → 20 % fade in about **6–7 years**.

Calendar ageing dominates here: in practice, temperature control and avoiding long periods at high SOC matter as much as cycle counts. Real fade is not linear (faster early, sometimes accelerating late), and developers plan augmentation to maintain the 4 MWh guarantee.`,
      answer: `(a) ≈ 200 MWh/year lost; (b) ≈ 16 years by cycling alone; (c) ≈ 6–7 years with 2 %/year calendar fade added.`,
    },
    {
      id: 'r6p3', level: 3,
      statement: `For the 15s LFP battery of the worked example (per cell $R_0 = 0.5$ mΩ, $R_1 = 0.3$ mΩ, $\\tau = 30$ s), the battery rests at 48.0 V, then a 200 A (1C) pulse is applied for 10 s. Compute the terminal voltage just after the step and at the end of the pulse. Then explain how measuring these two values would let a BMS estimate $R_0$ and $R_1$, and why that matters for state of health.`,
      solution: `**Just after the step:** ohmic drop $15 \\times 0.5\\times10^{-3} \\times 200 = 1.5$ V → $V = 46.5$ V.

**End of the 10 s pulse:** polarisation $V_1 = 15 \\times 0.3\\times10^{-3} \\times 200 \\times (1 - e^{-10/30}) = 0.9 \\times 0.2835 = 0.255$ V. SOC change: $200 \\times 10/3600 = 0.56$ Ah (0.28 %), negligible OCV change. $V \\approx 46.5 - 0.26 = 46.24$ V.

**Estimation.** The instantaneous step $\\Delta V/\\Delta I$ gives $R_0$ directly ($1.5/200 = 7.5$ mΩ for the pack). The subsequent exponential sag, fitted over the pulse (or the recovery after it), gives $R_1$ and $\\tau$. A BMS repeats this from normal operating current changes, with recursive least squares or a Kalman filter.

**Why it matters.** Internal resistance grows as cells age; tracking $R_0$ gives a power-capability state of health, and alongside capacity estimates, warns of failing cells. Divergent resistance between cells in a string flags a fault or a weak cell before it causes a trip — the kind of data-driven diagnosis that also underlies fault detection in microgrids.`,
      answer: `46.5 V just after the step, about 46.24 V after 10 s. The instant step gives R0 (7.5 mΩ for the pack); the exponential sag gives R1 and τ — tracking them gives the battery's power-related state of health.`,
    },
  ],
}
