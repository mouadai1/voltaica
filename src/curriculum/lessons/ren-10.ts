import type { WrittenLesson } from './index'

export const ren10: WrittenLesson = {
  id: 'ren-10',
  sections: [
    {
      stage: 'history',
      title: 'From load dispatchers to optimisers',
      blocks: [
        { kind: 'prose', text: `In the early twentieth century, a utility's **load dispatcher** decided by experience and telephone which plants to start each morning and how to share the load. From the 1930s, engineers formalised the rule that cost is minimised when every running unit operates at the same **incremental cost** — economic dispatch ([[ps-01|grid structure]]). Analogue computers in the 1950s and digital ones in the 1960s automated it, and **unit commitment** — deciding which units to switch on, hour by hour, given their start-up costs and minimum run times — became a classic problem of mathematical optimisation, solved by dynamic programming, then Lagrangian relaxation, and since the 2000s by **mixed-integer linear programming** in electricity markets.

Renewables changed the problem. With wind and solar, the uncertainty moved from the demand side to the supply side, and **forecasting** became central: numerical weather prediction, then statistical and machine-learning models, feeding day-ahead and intraday schedules. Batteries added **time coupling**: what you do now changes what you can do later.

At the scale of a microgrid, a building or a single home, the same ideas reappeared as **energy management systems** (EMS): software that forecasts load and generation, and decides when to charge, discharge, import, export, curtail or run a generator. **Model predictive control** (MPC), developed in the process industries in the 1970s and 80s, became a natural framework: optimise over a horizon, apply the first decision, re-forecast, repeat.` },
      ],
    },
    {
      stage: 'need',
      title: 'Deciding what to do, every few minutes',
      blocks: [
        { kind: 'prose', text: `Once a hybrid system or microgrid is built ([[ren-08|hybrid systems]], [[ren-09|microgrids]]), it must be **operated**. Every few minutes, someone — or something — must decide:

- how much to charge or discharge the battery;
- whether to import from or export to the grid, given prices and limits;
- whether to start the generator, and at what load;
- whether to curtail PV or wind, or shed or shift flexible loads;
- how much reserve to hold for contingencies and forecast errors.

These decisions are coupled in time (the battery's state of charge carries over), uncertain (forecasts are wrong), constrained (power, energy, ramp, grid limits) and multi-objective (cost, emissions, reliability, battery wear). Simple rules work, but leave money and reliability on the table. Optimisation-based EMS do better — if their models and forecasts are good.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Rules, optimisation and receding horizons',
      blocks: [
        { kind: 'prose', text: `**Rule-based dispatch.** If PV exceeds load, charge the battery, then export; if load exceeds PV, discharge, then import or run the generator. Easy, robust, transparent — but blind to the future: it may fill the battery with cheap midday energy it could have bought cheaper still, or empty it just before an expensive evening.

**Optimisation-based dispatch.** Formulate the day as an optimisation problem:

- **Decision variables** per time step: grid import and export, battery charge and discharge, generator output and on/off status, curtailment.
- **Objective:** minimise energy cost (and optionally emissions, battery degradation, unserved energy penalties).
- **Constraints:** power balance at each step; battery energy dynamics with efficiencies; power and energy limits; generator minimum load and start-up; grid import/export limits; a final state-of-charge requirement.

With linear costs and constraints it is a **linear program** (LP); adding on/off decisions makes it a **mixed-integer** program (MILP).

**Model predictive control.** Solve the optimisation over a horizon (e.g. 24–48 h) using forecasts; apply only the first step's decisions; at the next step, update measurements and forecasts and solve again. This feedback corrects for forecast errors.

**Forecasting.** Load and PV forecasts from persistence, statistical models, weather predictions and machine learning; errors grow with horizon. Stochastic and robust optimisation handle uncertainty explicitly with scenarios or uncertainty sets.

**Hierarchy.** The EMS (minutes to hours) sends set-points to the microgrid's secondary and primary controls (seconds and milliseconds), which keep frequency and voltage stable ([[ren-09|microgrid control]]).` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Planning a trip with a fuel gauge',
      blocks: [
        { kind: 'prose', text: `Rule-based dispatch is a driver who fills up whenever the station is in sight and the tank is not full. An optimising EMS is a driver who knows the route and the prices ahead: they might skip a station now, knowing a cheaper one comes later, or fill up fully before a long stretch with expensive fuel.

The battery is the tank; prices and solar are the stations. Its value comes from **moving energy in time** — buy or store when energy is cheap or abundant, use it when it is expensive or scarce. Every kilowatt-hour stored loses a little to efficiency and wears the battery a little, so the price difference must be big enough to pay for both.

Model predictive control is replanning at every junction: the map (forecast) is never perfect, so you check where you are and replan the rest of the route, keeping only the next turn.` },
      ],
    },
    {
      stage: 'physics',
      title: 'What the models must capture',
      blocks: [
        { kind: 'prose', text: `**Battery dynamics.** $E_{t+1} = E_t + \\eta_c P_{ch,t}\\Delta t - P_{dis,t}\\Delta t/\\eta_d$. Simultaneous charge and discharge must not be profitable (it can appear in LPs with negative prices; binaries or penalties prevent it). Degradation can be approximated by a throughput cost (€ per kWh cycled).

**Generator models.** Fuel linear in output plus a no-load term, minimum load, minimum up/down times and start-up costs — requiring integer variables.

**Network constraints.** Import/export limits at the point of connection, and in larger systems voltage and line limits, via linearised power-flow models ([[ps-06|load flow]]).

**Prices and tariffs.** Time-of-use prices, demand charges on monthly peak (which make the problem depend on the maximum over the month), export prices often far below import prices.

**Forecast errors.** Day-ahead PV forecast errors of 10–30 % on cloudy days; load forecast errors larger for small systems where individual appliances matter. Reserve margins or chance constraints cover them.

**Time resolution.** 15 minutes to 1 hour for scheduling; the real-time layer handles faster fluctuations.

**Computational limits.** MILPs for large systems over long horizons can be slow; decomposition, rolling horizons and simplifications keep them tractable. Learning-based controllers (reinforcement learning) are researched, but must respect constraints and be trusted.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The dispatch problem',
      blocks: [
        { kind: 'equation',
          tex: '\\min \\sum_t \\left(c^{imp}_t P^{imp}_t - c^{exp}_t P^{exp}_t + c^{gen}(P^{gen}_t)\\right)\\Delta t',
          name: 'Cost objective',
          meaning: `Import cost minus export revenue plus generation cost over the horizon.`,
          symbols: [{ sym: 'c_t', desc: 'price in period t', unit: '€/kWh' }] },
        { kind: 'equation',
          tex: 'P^{PV}_t + P^{imp}_t + P^{dis}_t + P^{gen}_t = L_t + P^{exp}_t + P^{ch}_t + P^{curt}_t',
          name: 'Power balance',
          meaning: `Supply equals demand in every period.`,
          symbols: [] },
        { kind: 'equation',
          tex: 'E_{t+1} = E_t + \\left(\\eta_c P^{ch}_t - \\frac{P^{dis}_t}{\\eta_d}\\right)\\Delta t, \\quad E_{min} \\le E_t \\le E_{max}, \\quad E_T \\ge E_{end}',
          name: 'Storage dynamics and limits',
          meaning: `Couples periods; the terminal requirement stops the optimiser emptying the battery at the end of the horizon.`,
          symbols: [{ sym: '\\eta_c, \\eta_d', desc: 'charge and discharge efficiencies', unit: '—' }] },
        { kind: 'equation',
          tex: 'c^{sell}_t\\,\\eta_c\\eta_d > c^{buy}_s + c^{deg} \\quad (s < t)',
          name: 'Arbitrage condition',
          meaning: `Storing energy bought at time $s$ for use at time $t$ pays only if the later value, reduced by losses, exceeds the earlier cost plus degradation.`,
          symbols: [{ sym: 'c^{deg}', desc: 'degradation cost', unit: '€/kWh' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'One day in a grid-connected microgrid',
      blocks: [
        { kind: 'example',
          title: 'Rule-based versus optimal dispatch',
          given: `Four 6-hour periods (night, morning, midday, evening). Load 30, 40, 50, 60 kWh; PV 0, 30, 90, 10 kWh. Import prices 0.10, 0.10, 0.12, 0.30 €/kWh; export 0.05 €/kWh. Battery 40 kWh usable, starting and required to end at ≥ 10 kWh, charge and discharge efficiencies 0.95 each (round trip 0.9025).`,
          find: `The cost without battery, with a rule-based dispatch (charge on surplus, discharge on deficit, never below 10 kWh), and with an optimal (LP) dispatch.`,
          steps: [
            { text: `**Net load** (load − PV): 30, 10, −40, 50 kWh. **No battery:** import $30(0.10) + 10(0.10) + 50(0.30) = 19.0$ €; export $40(0.05) = 2.0$ €; net **17.0 €**.` },
            { text: `**Rule-based** (floor 10 kWh): night and morning import (battery at its floor): 4.0 €. Midday: charge $30/0.95 = 31.6$ kWh to reach 40 kWh, export 8.4 kWh (−0.42 €). Evening: discharge 30 kWh stored → $30 \\times 0.95 = 28.5$ kWh delivered; import 21.5 kWh (6.45 €). Total **10.03 €**.` },
            { text: `**Optimal (LP).** The solver discharges the initial 8 kWh above the floor *at night* (7.6 kWh delivered, saving 0.76 €), knowing midday PV will refill the battery: midday charges all 40 kWh of surplus (E: 2 → 40 kWh), no export; evening delivers 28.5 kWh, imports 21.5 kWh.`, tex: '\\text{cost} = 22.4(0.10) + 10(0.10) + 21.5(0.30) = 2.24 + 1.00 + 6.45 = 9.69\\ \\text{€}' },
          ],
          answer: `17.0 € without a battery; 10.03 € with the rule-based dispatch; 9.69 € with optimal dispatch. The battery saves about 41 %; looking ahead saves a further 3 % by using stored energy earlier and absorbing all the midday surplus instead of exporting it at 0.05 €/kWh.`,
          check: `Why does the LP not charge from the grid at night for the evening? It could pay: buying at 0.10 and delivering at $0.10/0.9025 = 0.111$ €/kWh beats 0.30 — but the battery is already full from PV by evening, so grid charging has no room. With a larger battery, or a cloudy day, the optimiser would buy night energy; with degradation costs above 0.19 €/kWh it would not. Real gains depend on forecasts: had midday PV turned out at 50 instead of 90 kWh, the early discharge would have been a mistake that MPC would correct at the next solve.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Energy management in practice',
      blocks: [
        { kind: 'prose', text: `**Homes:** PV self-consumption, time-of-use optimisation, EV charging scheduled around solar and tariffs, heat pumps with thermal storage.

**Commercial and industrial sites:** peak shaving to reduce demand charges, process scheduling, backup reserves.

**Microgrids and mini-grids:** generator scheduling and fuel minimisation, reserve management, islanding readiness ([[ren-08|hybrid systems]]).

**Virtual power plants:** aggregating thousands of batteries, EVs and flexible loads to bid into markets and provide grid services.

**Utility-scale storage:** bidding into energy, reserve and frequency markets, co-optimised.

**System operators:** unit commitment and economic dispatch with renewables, forecasting and reserves ([[ps-14|SCADA and EMS]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Building a reliable EMS',
      blocks: [
        { kind: 'prose', text: `**Start with good measurements and forecasts;** a perfect optimiser on bad forecasts loses to a simple rule.

**Keep a robust fallback:** rule-based operation when the optimiser or communications fail.

**Include degradation costs** so the EMS does not wear out the battery for marginal gains.

**Respect the control hierarchy:** EMS set-points must be achievable by lower-level controls; protection always overrides.

**Validate in simulation** with historical data and realistic forecast errors, then pilot.

**Make decisions explainable** to operators, who must trust and sometimes override them.

**Secure communications:** an EMS that can dispatch many assets is a cyber-security target.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What EMS cannot guarantee',
      blocks: [
        { kind: 'prose', text: `**Forecasts are uncertain;** optimality is only with respect to them. Rare events (multi-day storms, grid outages) may not be in the data.

**Models simplify** battery ageing, generator behaviour and network constraints; real outcomes deviate.

**Objectives conflict:** cost, emissions, reliability and asset life cannot all be minimised at once; weights are a policy choice.

**Market and tariff rules change,** sometimes faster than systems are reprogrammed.

**Learning-based methods** promise adaptivity but are hard to verify for safety and constraint satisfaction — an open research question, as in data-driven fault diagnosis.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'r10q1', type: 'numeric',
      prompt: `A battery has 0.95 charge and 0.95 discharge efficiency. Energy is bought at 0.10 €/kWh. What is the minimum later price, in €/kWh, at which discharging it breaks even (ignoring degradation)?`,
      answer: 0.1108, unit: '€/kWh', tolerance: 0.01,
      solution: `$$c = \\frac{0.10}{0.95 \\times 0.95} = \\frac{0.10}{0.9025} = 0.1108\\ \\text{€/kWh}$$`,
      hint: `Divide by the round-trip efficiency.`,
    },
    {
      id: 'r10q2', type: 'mcq',
      prompt: `What does model predictive control do at each time step?`,
      choices: [
        { text: `Optimises over a future horizon using forecasts, applies only the first decision, then re-solves with updated information`, correct: true, why: 'Correct.' },
        { text: `Applies the whole day's schedule without updating`, why: 'That is open-loop scheduling.' },
        { text: `Uses only the current measurement`, why: 'It uses forecasts too.' },
        { text: `Replaces primary frequency control`, why: 'MPC in an EMS works on slower timescales.' },
      ],
      solution: `The receding horizon gives feedback: forecast errors and disturbances are corrected at every step, while decisions still account for the future.`,
    },
    {
      id: 'r10q3', type: 'mcq',
      prompt: `Why is a terminal state-of-charge constraint needed in a daily battery optimisation?`,
      choices: [
        { text: `Otherwise the optimiser empties the battery at the end of the horizon, leaving nothing for the next day`, correct: true, why: 'Correct.' },
        { text: `Because batteries must always be full`, why: 'Not required.' },
        { text: `To make the problem nonlinear`, why: 'It is a linear constraint.' },
        { text: `To model degradation`, why: 'That is a separate term.' },
      ],
      solution: `Energy left at the end of the horizon has no value in the objective, so an unconstrained optimiser treats it as free to sell or use. A terminal constraint (or a value assigned to stored energy) prevents this end effect.`,
    },
    {
      id: 'r10q4', type: 'mcq',
      prompt: `Which feature makes dispatch with diesel generators a mixed-integer problem?`,
      choices: [
        { text: `On/off status with minimum loading, start-up costs and minimum run times`, correct: true, why: 'Correct.' },
        { text: `Battery efficiency`, why: 'Linear.' },
        { text: `Time-of-use prices`, why: 'Linear coefficients.' },
        { text: `PV forecasts`, why: 'Parameters, not integer decisions.' },
      ],
      solution: `A generator is either off or between its minimum and maximum output; this disjoint feasible set requires a binary variable per unit and period. Start-up costs and minimum up/down times also depend on these binaries.`,
    },
    {
      id: 'r10q5', type: 'numeric',
      prompt: `In the worked example, how much did the optimal dispatch save compared with having no battery, in per cent?`,
      answer: 43, unit: '%', tolerance: 0.02,
      solution: `$$\\frac{17.0 - 9.69}{17.0} = 43\\ \\%$$`,
      hint: `Compare 9.69 € with 17.0 €.`,
    },
  ],

  problems: [
    {
      id: 'r10p1', level: 1,
      statement: `A site's demand charge is 15 € per kW of monthly peak. Its peak is 120 kW for about 30 minutes on a few days each month. How much battery energy and power are needed to shave the peak to 90 kW, and what is the monthly saving?`,
      solution: `Power to shave: $120 - 90 = 30$ kW. Energy: $30\\ \\text{kW} \\times 0.5\\ \\text{h} = 15$ kWh delivered; with 0.95 discharge efficiency and a 20 % margin, about 19 kWh usable.

Saving: $30 \\times 15 = 450$ €/month — 5400 €/year from a small battery used a few times a month, as long as the EMS reliably catches every peak (missing one loses that month's saving).`,
      answer: `About 30 kW and 15–19 kWh; saving ≈ 450 €/month.`,
    },
    {
      id: 'r10p2', level: 2,
      statement: `In the worked example, suppose midday PV turns out to be only 50 kWh (surplus 0 kWh) after the optimiser already discharged the battery at night based on a forecast of 90 kWh. Compute the day's cost for the optimal plan versus the rule-based plan under the actual PV. What does MPC do about it?`,
      solution: `Net load becomes 30, 10, 0, 50.

**Optimal plan (as executed):** night discharge 7.6 kWh (battery to 2 kWh); import 22.4 (2.24 €); morning import 10 (1.00 €); midday no surplus — but the battery must end at ≥ 10 kWh, so it must be recharged by 8 kWh stored: import $8/0.95 = 8.42$ kWh at 0.12 (1.01 €); evening: no discharge possible above the floor; import 50 (15.0 €). Total **19.25 €**.

**Rule-based:** battery stays at 10 kWh; imports $30(0.10) + 10(0.10) + 50(0.30) = 19.0$ €.

The look-ahead plan does slightly worse because its forecast was wrong. **MPC** would re-solve at the start of the morning or midday period with updated forecasts and measurements; seeing the reduced PV, it would recharge only as needed, perhaps from cheap morning grid energy, and the loss would shrink. Forecast quality and frequent re-optimisation are what make optimisation pay off.`,
      answer: `About 19.25 € for the executed optimal plan versus 19.0 € for the rule — a wrong forecast erases the advantage; MPC re-solves with updated forecasts to limit the damage.`,
    },
    {
      id: 'r10p3', level: 3,
      statement: `Add a battery degradation cost of $c^{deg}$ €/kWh discharged to the worked example. Using the arbitrage condition, find the value of $c^{deg}$ above which storing midday PV surplus (otherwise exported at 0.05 €/kWh) for the evening (import 0.30 €/kWh) no longer pays.`,
      solution: `Storing 1 kWh of surplus forgoes 0.05 € of export and delivers $0.9025$ kWh in the evening, avoiding $0.9025 \\times 0.30 = 0.2708$ € of import, at a degradation cost of $0.9025\\,c^{deg}$ (per kWh discharged).

Break-even:

$$0.9025 \\times 0.30 - 0.9025\\,c^{deg} = 0.05 \\;\\Rightarrow\\; c^{deg} = 0.30 - \\frac{0.05}{0.9025} = 0.245\\ \\text{€/kWh}$$

A battery costing 300 €/kWh with 4000 full cycles has a degradation cost of roughly $300/(4000 \\times 0.9) \\approx 0.08$ €/kWh — well below 0.245, so this shifting pays. For the weaker night-to-morning case (0.10 → 0.10), even zero degradation cost does not pay. Including $c^{deg}$ makes the EMS skip marginal cycles and preserve the battery for valuable ones.`,
      answer: `Shifting stops paying above ≈ 0.245 €/kWh of degradation cost; a typical LFP system at ≈ 0.08 €/kWh remains well inside the profitable range.`,
    },
  ],
}
