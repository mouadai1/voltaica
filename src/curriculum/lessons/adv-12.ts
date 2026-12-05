import type { WrittenLesson } from './index'

export const adv12: WrittenLesson = {
  id: 'adv-12',
  sections: [
    {
      stage: 'history',
      title: 'Receding horizons, from refineries to feeders',
      blocks: [
        { kind: 'prose', text: `Model predictive control was born in industry. In 1978 **Jacques Richalet** and colleagues described model predictive heuristic control (IDCOM) in France, and in 1979–80 **Charles Cutler and Brian Ramaker** at Shell presented **dynamic matrix control** for refinery units: predict the plant's response over a horizon with a model, optimise the inputs subject to constraints, apply the first move, repeat. Hundreds of installations followed in petrochemicals. Theory caught up in the 1990s: **Mayne, Rawlings, Rao and Scokaert's** 2000 survey established conditions for stability and constraint satisfaction, and fast quadratic-programming solvers made MPC feasible at kilohertz rates for drives and converters.

Power systems had their own optimisation lineage — economic dispatch, unit commitment, optimal power flow (**Carpentier**, 1962; **Dommel and Tinney**, 1968) — run hourly or every five minutes in control centres and markets ([[adv-04|optimisation]]). The two lines met as distribution networks filled with controllable DER and storage: operators needed dispatch that respected local network limits (voltages, thermal ratings) in near real time, under uncertain forecasts, while batteries and flexible loads sought value from several markets at once.

By the 2020s, MPC-based energy management with linearised network models, scenario-based uncertainty and battery degradation costs was in use in microgrids, DERMS and virtual power plants, and a central research area for grids with high renewable shares ([[ren-10|energy management]]).` },
      ],
    },
    {
      stage: 'need',
      title: 'Optimal dispatch that the network can actually carry',
      blocks: [
        { kind: 'prose', text: `The simple EMS of [[ren-10|energy management]] treated the site as a single bus. Real systems add:

- **network constraints:** voltage limits at every bus, line and transformer ratings, export limits — PV can be curtailed by voltage rise long before any energy constraint binds ([[ps-12|DG integration]]);
- **multiple controllable assets:** batteries, PV inverters (active and reactive power), tap changers, flexible loads, EV chargers;
- **uncertainty:** forecasts of PV, wind, load and prices, with errors;
- **multiple value streams:** energy arbitrage, reserves and frequency response, peak shaving, network services — often mutually exclusive for the same capacity;
- **asset health:** battery degradation and converter thermal limits ([[adv-10|predictive maintenance]]).

Advanced energy management formulates all of this as a constrained optimisation solved in a receding horizon: MPC over a network model, with forecasts, constraints, degradation costs and market products.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Formulating network-aware MPC',
      blocks: [
        { kind: 'prose', text: `**Decision variables** per time step $t$ and asset: battery charge/discharge, PV curtailment, inverter reactive power, flexible-load shifts, grid exchange, reserve offered.

**Network model.** Full AC power flow is non-convex; practical EMS use:

- **Linearised power flow / sensitivities:** $\\Delta V_i \\approx \\sum_j(\\partial V_i/\\partial P_j)\\Delta P_j + (\\partial V_i/\\partial Q_j)\\Delta Q_j$ around the current operating point, updated each MPC step ([[ps-06|load flow]]);
- **LinDistFlow** for radial distribution feeders;
- **Convex relaxations** (second-order cone) when more accuracy is needed.

**Constraints:** voltage band (e.g. 0.95–1.05 pu), line currents, transformer loading, battery energy and power, inverter apparent-power limits $P^2 + Q^2 \\le S^2$ (often linearised as a polygon), reserve deliverability (energy held back to deliver the offered reserve for its required duration).

**Objective:** energy cost and revenue, reserve revenue, curtailment penalty, battery degradation cost, losses, and penalties for constraint violation (soft constraints to keep the problem feasible).

**Uncertainty:** deterministic MPC with forecast updates (certainty equivalence); **stochastic MPC** optimising expected cost over scenarios; **robust** or **chance-constrained** formulations guaranteeing constraints with high probability.

**Receding horizon:** solve over, e.g., 24 h at 15-minute resolution; apply the first step; update measurements, forecasts and the network linearisation; repeat. Terminal constraints or a value of stored energy avoid myopic end effects ([[ren-10|terminal SOC]]).

**Hierarchy:** market/day-ahead schedule → intraday MPC → real-time control (droop, volt–var) that keeps the system stable between MPC updates ([[ren-09|microgrid control]]).` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Planning with a map of the roads',
      blocks: [
        { kind: 'prose', text: `The simple EMS planned a trip as if all roads had unlimited capacity. Network-aware MPC also knows which roads are narrow: a feeder whose voltage rises too high at noon, a transformer that overheats at 7 pm. It routes energy through time (batteries) and through "reactive" detours (inverter VARs) to avoid the bottlenecks, curtailing only as a last resort.

Uncertainty is traffic you cannot predict perfectly. A careful driver leaves margin; a smart one considers several possible traffic scenarios and picks the plan that is good in all of them, then re-plans as the actual traffic appears.

Selling services is like renting your car to others while also using it: a battery offering frequency reserve must keep headroom and energy for that service, which it can then not use for arbitrage. The optimiser decides, hour by hour, which use pays most — that is **co-optimisation**.` },
      ],
    },
    {
      stage: 'physics',
      title: 'What makes it hard',
      blocks: [
        { kind: 'prose', text: `**Coupling of P and Q with voltage in distribution.** With R comparable to X, active power export raises voltage strongly; reactive absorption helps but increases current and losses ([[ps-12|voltage rise]]). The optimiser must weigh losses against curtailment.

**Linearisation error.** Sensitivities change with operating point; large moves invalidate them. Re-linearising each step and limiting move sizes (trust regions) keeps errors small; an AC power-flow check of the proposed dispatch catches violations.

**Integer decisions:** tap positions, capacitor switching, generator start-ups, minimum run times — mixed-integer formulations with solve-time limits ([[adv-04|MILP]]).

**Forecast error structure.** PV errors are correlated in time and space (clouds); scenarios must preserve that structure, not just add independent noise.

**Degradation modelling:** throughput-based costs are linear and simple; cycle-depth-dependent models (rainflow counting) are more accurate but non-convex.

**Computation time:** an MPC step must solve well within its period, robustly; fallback plans are needed if the solver fails.

**Market rules:** reserve products require specific response times, durations and availability; penalties for non-delivery make conservatism valuable.

**Stability of the closed loop:** MPC with short horizons or poor models can oscillate; terminal costs and constraints and well-tuned lower-level controls address it.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Network-aware MPC relations',
      blocks: [
        { kind: 'equation',
          tex: '\\min_{u_{t:t+H}} \\ \\mathbb{E}\\Big[\\sum_{k=t}^{t+H}\\big(c_k^Tu_k + c^{deg}|P^{bat}_k| + \\rho\\,s_k\\big)\\Big] + V_T(E_{t+H})',
          name: 'Receding-horizon objective',
          meaning: `Expected operating cost over the horizon, plus degradation, slack penalties $\\rho s_k$ for softened constraints, and a terminal value of stored energy.`,
          symbols: [{ sym: 'H', desc: 'horizon length', unit: 'steps' }] },
        { kind: 'equation',
          tex: 'V_i \\approx V_i^0 + \\sum_j \\frac{\\partial V_i}{\\partial P_j}\\Delta P_j + \\frac{\\partial V_i}{\\partial Q_j}\\Delta Q_j \\le V_{max}',
          name: 'Linearised voltage constraint',
          meaning: `Sensitivities from the load-flow Jacobian (or, for a single feeder, $R/V^2$ and $X/V^2$).`,
          symbols: [] },
        { kind: 'equation',
          tex: '(P_k^{inv})^2 + (Q_k^{inv})^2 \\le S_{rated}^2',
          name: 'Inverter capability',
          meaning: `Reactive support competes with active power for converter current; often approximated by linear cuts.`,
          symbols: [{ sym: 'S_{rated}', desc: 'inverter apparent-power rating', unit: 'VA' }] },
        { kind: 'equation',
          tex: 'P_k^{bat} + R_k^{up} \\le P_{max}, \\qquad E_k - R_k^{up}\\,T_{res}/\\eta_d \\ge E_{min}',
          name: 'Reserve deliverability',
          meaning: `Upward reserve needs both power headroom and enough stored energy for its required duration $T_{res}$.`,
          symbols: [{ sym: 'R^{up}', desc: 'upward reserve offered', unit: 'W' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Midday on a constrained feeder',
      blocks: [
        { kind: 'example',
          title: 'Battery, reactive power or curtailment?',
          given: `A 2 MW PV plant with a co-located 0.5 MW battery exports through an 11 kV feeder of $R = 1.5\\ \\Omega$, $X = 1.2\\ \\Omega$ (as in [[ps-12|DG integration]]). The voltage-rise limit at the connection is 2 %. The inverter can absorb up to 0.657 Mvar (0.95 power factor at 2 MW). Local load is negligible at midday.`,
          find: `The maximum export at unity power factor; the curtailment needed with no battery and no reactive control; the export allowed with full reactive absorption; the losses in each case.`,
          steps: [
            { text: `**Constraint:** $\\Delta V/V = (1.5P - 1.2Q)/121 \\le 0.02$ (P, Q in MW and Mvar), i.e. $1.5P - 1.2Q \\le 2.42$.` },
            { text: `**Unity power factor:** $P \\le 1.613$ MW → **0.387 MW** must be curtailed (or stored).` },
            { text: `**With battery charging 0.387 MW** (within its 0.5 MW): no curtailment; export 1.613 MW; feeder loss $3I^2R$ with $I = 84.7$ A: **32 kW**.` },
            { text: `**With Q = 0.657 Mvar absorbed:**`, tex: 'P \\le \\frac{2.42 + 1.2 \\times 0.657}{1.5} = 2.139\\ \\text{MW} \\;\\Rightarrow\\; \\text{all 2 MW exported}' },
            { text: `**Losses** at 2 MW and 0.657 Mvar: $I = 110.5$ A → **55 kW**, against 50 kW at 2 MW unity (which would violate the limit).` },
          ],
          answer: `Export is limited to 1.61 MW at unity power factor. The MPC can avoid curtailing 0.39 MW either by charging the battery (keeping the energy for later, with round-trip losses) or by absorbing 0.66 Mvar (exporting all 2 MW now, at the cost of about 5 kW more feeder loss and reactive demand upstream). Which is better depends on the evening value of stored energy, the battery's state of charge and degradation cost — exactly what the optimiser weighs, step by step.`,
          check: `If the battery is already full at noon, reactive absorption is the only non-curtailing option; if evening prices are high, storing is worth more than exporting now. A good MPC therefore charges the battery partially in the morning only as much as leaves room for the noon voltage constraint — a decision a rule-based controller would not make.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where advanced EMS runs',
      blocks: [
        { kind: 'prose', text: `**DERMS** in distribution utilities, dispatching thousands of DERs within network limits.

**Microgrids** with mixed generation, storage and critical loads, scheduling for both economy and islanding readiness ([[ren-09|microgrids]]).

**Virtual power plants** bidding aggregated flexibility into energy, reserve and flexibility markets.

**Large battery systems** co-optimising arbitrage, frequency response and capacity payments.

**EV fleets and depots** — including electric buses and rail depots — scheduling charging within site connection limits and tariffs.

**Hybrid renewable plants** behind a single grid connection with export caps ([[ren-08|hybrid systems]]).

**Railway traction networks** with wayside storage and regenerative braking, managing peaks at traction substations.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Deploying advanced EMS',
      blocks: [
        { kind: 'prose', text: `**Start with a validated network model and state estimate** ([[ps-14|state estimation]]); the optimiser is only as good as its picture of the network.

**Keep the formulation convex where possible;** reserve integer variables for decisions that truly need them.

**Check every plan with an AC power flow** before dispatching; correct and re-solve if limits are violated.

**Use scenarios that capture correlated forecast errors;** evaluate policies by simulation over many days, not single cases.

**Include degradation and penalties realistically;** tune the terminal value of stored energy.

**Design fallbacks:** if the solver fails or communications drop, local controls must keep the system safe.

**Measure value** against a baseline over months: savings, curtailment avoided, constraint violations, battery ageing.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What advanced EMS still struggles with',
      blocks: [
        { kind: 'prose', text: `**Model–reality gaps** in network parameters and topology lead to plans that violate limits in practice.

**Scalability:** detailed network constraints over many assets and long horizons strain solvers; decomposition and aggregation trade accuracy for speed.

**Uncertainty modelling** remains approximate; rare events dominate risk but are hard to represent.

**Market and regulatory complexity:** rules differ by country and change frequently; stacking services is limited by product definitions.

**Coordination:** many independent optimisers (VPPs, EMSs, DSOs, TSOs) acting on the same network can conflict; coordination mechanisms are still evolving.

**Trust and transparency:** operators need to understand and override automated decisions.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'a12q1', type: 'numeric',
      prompt: `An 11 kV feeder has R = 2 Ω to the PV connection point and the voltage-rise limit is 2.5 %. What is the maximum export, in MW, at unity power factor?`,
      answer: 1.5125, unit: 'MW', tolerance: 0.01,
      solution: `$$P = \\frac{0.025 \\times (11\\times10^3)^2}{2} = \\frac{0.025 \\times 1.21\\times10^8}{2} = 1.51\\ \\text{MW}$$`,
      hint: `PR/V² ≤ limit.`,
    },
    {
      id: 'a12q2', type: 'mcq',
      prompt: `Why do network-aware EMS often use linearised power flow rather than the full AC equations?`,
      choices: [
        { text: `The AC power-flow constraints are non-convex; linearisation (re-done each step) keeps the problem a fast, reliable LP/QP`, correct: true, why: 'Correct; plans are then checked with a full AC power flow.' },
        { text: `AC power flow cannot be computed`, why: 'It can; it is just non-convex in optimisation.' },
        { text: `Linearised models are more accurate`, why: 'Less accurate, but tractable.' },
        { text: `Distribution networks are DC`, why: 'They are AC.' },
      ],
      solution: `Non-convex optimal power flow may converge slowly or to local optima. Sensitivity-based linear constraints around the current operating point, refreshed at each MPC step and verified with AC power flow, give a good trade-off.`,
    },
    {
      id: 'a12q3', type: 'mcq',
      prompt: `What does reserve deliverability require of a battery offering upward reserve?`,
      choices: [
        { text: `Power headroom above its scheduled output and enough stored energy to sustain the reserve for its required duration`, correct: true, why: 'Correct.' },
        { text: `Only a high state of charge`, why: 'Power headroom is also needed.' },
        { text: `Only spare power`, why: 'Energy is also needed.' },
        { text: `Nothing; reserve is never called`, why: 'It must be deliverable when called.' },
      ],
      solution: `Offering R MW for T hours needs $P + R \\le P_{max}$ and enough energy $R \\cdot T/\\eta_d$ above the minimum state of charge at all times the reserve is offered.`,
    },
    {
      id: 'a12q4', type: 'numeric',
      prompt: `A 1 MW battery can earn 10 €/MW per hour by offering frequency reserve all day, or perform one arbitrage cycle of 1 MWh with a 120 €/MWh price spread at 90 % round-trip efficiency (ignore degradation). How much more, in €/day, does the reserve option earn?`,
      answer: 132, unit: '€/day', tolerance: 0.01,
      solution: `Reserve: $10 \\times 24 = 240$ €/day. Arbitrage: roughly $1\\ \\text{MWh} \\times 120 \\times 0.9 \\approx 108$ €/day. Difference ≈ **132 €/day** in favour of reserve — before degradation, which further favours reserve (fewer cycles). Co-optimisation can also combine both in different hours.`,
      hint: `Compare 24 hours of reserve payments with one cycle of arbitrage.`,
    },
    {
      id: 'a12q5', type: 'mcq',
      prompt: `Who presented dynamic matrix control (DMC), an early industrial MPC, around 1979–80?`,
      choices: [
        { text: `Cutler and Ramaker at Shell`, correct: true, why: 'Correct.' },
        { text: `Middlebrook and Ćuk`, why: 'They introduced state-space averaging.' },
        { text: `Dommel and Tinney`, why: 'They published an optimal power flow method in 1968.' },
        { text: `Nowlan and Heap`, why: 'They wrote on reliability-centred maintenance.' },
      ],
      solution: `Charles Cutler and Brian Ramaker described DMC for refinery control; Richalet's IDCOM in France (1978) was contemporaneous.`,
    },
  ],

  problems: [
    {
      id: 'a12p1', level: 1,
      statement: `For the feeder of the worked example, what reactive absorption alone (no battery, no curtailment) is needed to export the full 2 MW within the 2 % limit? Is it within the inverter's 0.95 power-factor capability?`,
      solution: `$1.5 \\times 2 - 1.2Q \\le 2.42 \\Rightarrow Q \\ge (3 - 2.42)/1.2 = 0.483$ Mvar.

At 2 MW, 0.95 pf allows 0.657 Mvar: **yes**, within capability, at power factor $2/\\sqrt{4 + 0.233} = 0.972$.`,
      answer: `About 0.48 Mvar (pf ≈ 0.97), within the 0.657 Mvar capability.`,
    },
    {
      id: 'a12p2', level: 2,
      statement: `An MPC must decide, at 11:00, how to handle a forecast noon PV of 2.0 MW (scenario A, probability 0.6) or 1.5 MW (scenario B, probability 0.4) on the feeder of the worked example, with the battery able to store 0.4 MWh before noon. Stored energy is worth 0.12 €/kWh in the evening (after losses); exported midday energy 0.05 €/kWh; curtailed energy 0. Compare two first-step decisions over the noon hour: (i) keep the battery empty for noon; (ii) fill the battery with 0.4 MWh from PV between 11:00 and 12:00 (PV at 11:00 is below the voltage limit), then rely on reactive absorption at noon. Assume reactive absorption up to 0.657 Mvar is available in both cases.`,
      solution: `**Noon hour.** With full reactive absorption, export is allowed up to 2.139 MW: in both scenarios **no curtailment** is needed at noon. So the battery is not required for the voltage constraint.

**Value of the decision.** (ii) stores 0.4 MWh at 11:00 instead of exporting it: value $400 \\times (0.12 - 0.05) = 28$ € more, independent of the scenario. (i) keeps capacity for noon but noon has no curtailment to absorb.

**Expected gain of (ii):** 28 € in both scenarios → choose (ii).

**Caveat.** If reactive absorption were unavailable (e.g. the inverter's Q is reserved for a grid-code service), scenario A would require 0.387 MW of curtailment or storage at noon; then keeping room in the battery would be worth $0.6 \\times 387 \\times 0.12 \\approx 28$ € — about the same as (ii)'s gain, and the decision would become finely balanced. This is why the EMS must model all levers jointly rather than in isolation.`,
      answer: `With reactive absorption available, no curtailment occurs at noon in either scenario, so filling the battery earlier gains ≈ 28 € regardless; without Q control the choice becomes finely balanced.`,
    },
    {
      id: 'a12p3', level: 3,
      statement: `Write a compact, network-aware MPC formulation (variables, objective, constraints) for a feeder with one PV plant, one battery and one controllable EV-charging depot, over 24 h at 15-minute steps, with a voltage limit at two buses and a transformer rating. State what is linearised and how the solution is checked.`,
      solution: `**Variables** (each step $k$, 96 steps): PV active $P^{pv}_k$ (≤ forecast), PV reactive $Q^{pv}_k$; battery charge/discharge $P^{c}_k, P^{d}_k \\ge 0$, energy $E_k$; EV depot power $P^{ev}_k$; grid import/export $P^{g}_k$; voltage slacks $s_k \\ge 0$.

**Objective:**

$$\\min \\sum_k \\Big[c^{imp}_k P^{g+}_k - c^{exp}_k P^{g-}_k + c^{deg}(P^c_k + P^d_k) + c^{curt}(\\hat P^{pv}_k - P^{pv}_k) + \\rho s_k\\Big]\\Delta t - v_T E_{96}$$

**Constraints:**

- Power balance at the feeder head (linearised losses or loss factor).
- Battery: $E_{k+1} = E_k + (\\eta_c P^c_k - P^d_k/\\eta_d)\\Delta t$; limits on $E$, $P^c$, $P^d$.
- EV depot: total energy delivered by departure times; power limits; per-vehicle or aggregated windows.
- PV inverter: $P^{pv} \\le \\hat P^{pv}_k$; capability $(P^{pv})^2 + (Q^{pv})^2 \\le S^2$ approximated by linear cuts.
- Voltages at buses 1 and 2: $V_{i,k} = V^0_{i,k} + \\sum_j a_{ij}\\Delta P_{j,k} + b_{ij}\\Delta Q_{j,k}$, $0.95 - s_k \\le V_{i,k} \\le 1.05 + s_k$.
- Transformer: $|P^g_k| \\le S_{T}$ (or a polygonal apparent-power constraint).

**Linearised:** voltage sensitivities $a_{ij}, b_{ij}$ around the latest state estimate, recomputed each MPC step; inverter and transformer circles approximated by polygons.

**Checking:** each step, run an AC power flow with the first-step decisions; if a limit is violated, tighten that constraint (or update sensitivities) and re-solve before dispatch. Then apply step 1, measure, update forecasts, and repeat.`,
      answer: `An LP/QP over 96 steps with PV P and Q, battery charge/discharge and energy, EV depot power with delivery constraints, grid exchange and voltage slacks; linearised voltage sensitivities and polygonal capability limits, refreshed each step and verified by AC power flow before dispatching the first step.`,
    },
  ],
}
