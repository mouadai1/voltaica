import type { WrittenLesson } from './index'

export const pq07: WrittenLesson = {
  id: 'pq-07',
  sections: [
    {
      stage: 'history',
      title: 'Who decides, and on what basis',
      blocks: [
        { kind: 'prose', text: `In early power systems every decision was human: the operator looked at meters and alarms and chose what to do. Protection relays took over the fastest decisions — trip or not — with fixed logic ([[ps-08|protection]]). Everything slower stayed with people, who by the 1970s faced control rooms with thousands of alarms during disturbances; post-incident reviews repeatedly found operators overwhelmed.

**Expert systems** arrived in the 1980s: rule bases capturing specialists' knowledge for alarm processing, fault diagnosis and restoration, deployed in several utility control centres. They were transparent but brittle and costly to maintain. **Decision theory** — **Abraham Wald's** statistical decision functions (1950), Bayesian decision analysis — offered a principled alternative: choose the action that minimises expected cost given uncertain information.

From the 1990s and 2000s, supervision drew on **optimisation and model predictive control** ([[adv-12|advanced energy management]]), **multi-agent systems** in which distributed controllers negotiate (popular in microgrid research), and from the 2010s **reinforcement learning**, which learns policies from interaction — powerful in simulation, still rare in safety-critical grid operation. Compliance assessment — the decision that a supply point meets or fails a standard — became routine with Class A measurement and EN 50160 ([[pq-02|measurement]]).` },
      ],
    },
    {
      stage: 'need',
      title: 'B5: deciding what to do',
      blocks: [
        { kind: 'prose', text: `Detection, classification and location produce *information*; the decision block turns it into a *choice* ([[pq-01|the chain]]):

- **protective:** trip, block, reclose, island;
- **corrective:** switch a filter in, change a set-point, dispatch reactive power, curtail;
- **advisory:** alert an operator, open a maintenance ticket, report non-compliance;
- **none:** sometimes the right answer.

Decisions must be made under **uncertainty** (the classifier is not sure, the locator gives a range), under **time pressure** (protection in milliseconds, operators in minutes), with **asymmetric costs** (an unnecessary trip costs much less than an uncleared fault — or the reverse for a hospital supply), and within **rules** (grid codes, standards, safety procedures). A good decision block makes these trade-offs explicit rather than hiding them in thresholds chosen by habit.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Ways of deciding',
      blocks: [
        { kind: 'prose', text: `**Compliance assessment.** Compare measured statistics with limits (EN 50160, grid-code emission limits): a structured yes/no with defined measurement and aggregation ([[pq-01|variations]]). Include measurement uncertainty: a result within the uncertainty band of a limit is inconclusive.

**Rule-based (expert) systems.** IF–THEN rules encoding procedures ("IF dip on feeder 3 AND fault indicator 3B set AND recloser locked out THEN dispatch crew to section 3B"). Transparent and auditable; hard to keep complete and consistent as systems change.

**Decision theory.** With a classifier's posterior probabilities $p(s|\\text{data})$ over states $s$ and a cost $C(a, s)$ for each action $a$, choose $a^* = \\arg\\min_a \\sum_s p(s)C(a, s)$. For two states and two actions this reduces to a probability threshold set by the cost ratio. Requires **calibrated** probabilities ([[pq-05|calibration]]).

**Optimisation and MPC.** For continuous decisions (how much reactive power, which filters, what curtailment), optimise a model of the network over a horizon ([[adv-12|MPC]]).

**Multi-agent schemes.** Each asset (inverter, battery, feeder controller) is an agent with local goals, coordinating by messages or market-like mechanisms; resilient to central failures, harder to analyse.

**Reinforcement learning.** Learn a policy that maximises long-run reward from simulated or real experience; must be constrained (safe RL, shielding) and validated thoroughly before touching real equipment.

**Human in the loop.** Many decisions remain with operators; the decision block then prioritises, explains and recommends.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A doctor deciding to operate',
      blocks: [
        { kind: 'prose', text: `A doctor with a test result does not ask only "is it likely disease?" but "what does it cost to operate needlessly, and what does it cost to wait if it is disease?" A 10 % chance of a fatal condition can justify surgery; a 90 % chance of a harmless one may not justify any treatment.

Grid decisions work the same way. A 30 % probability of a fault on a feeder may justify tripping it if an uncleared fault could start a fire; a 90 % probability of a harmless capacitor-switching transient justifies doing nothing. The threshold for action comes from the costs, not from 50 %.

And there is often a third option: wait for more information — another cycle of data, a confirming measurement, a human check — at the cost of delay. Good decision systems weigh the value of that information against the cost of waiting.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Uncertainty, time and coordination',
      blocks: [
        { kind: 'prose', text: `**Calibrated probabilities.** Decision thresholds assume the probabilities mean what they say; over-confident classifiers push decisions in the wrong direction. Calibration on representative data is a prerequisite.

**Cost asymmetry.** Missing a fault, tripping unnecessarily, curtailing generation, and leaving a PQ problem unresolved have very different costs, which also vary with time and location (a hospital feeder, a hot day with high wildfire risk).

**Latency budgets.** The time to decide must fit within what physics allows: protection must act before equipment damage or loss of stability ([[ps-10|stability]]); PQ mitigation before sensitive equipment trips; operator decisions within minutes ([[pq-09|latency budgets]]).

**Information value.** Waiting improves estimates (more data, more measurements) but delays action; the optimal wait balances expected improvement in decision quality against the cost of delay.

**Coordination.** Local decisions can conflict: two inverters both raising reactive power, protection and converter fault ride-through acting at cross-purposes, multiple EMSs responding to the same signal. Hierarchies, deadbands and communication prevent oscillation and hunting.

**Rules and accountability.** Grid codes and safety rules constrain actions; automated decisions must be auditable — why was this feeder tripped?` },
      ],
    },
    {
      stage: 'principles',
      title: 'Decision relations',
      blocks: [
        { kind: 'equation',
          tex: 'a^* = \\arg\\min_a \\sum_s p(s\\,|\\,\\text{data})\\,C(a, s)',
          name: 'Bayes-optimal decision',
          meaning: `Choose the action with least expected cost given posterior probabilities of each state.`,
          symbols: [{ sym: 'C(a,s)', desc: 'cost of action a in state s', unit: '€' }] },
        { kind: 'equation',
          tex: '\\text{act if } p > p^* = \\frac{C_{FA}}{C_{FA} + C_{miss}}',
          name: 'Two-action threshold',
          meaning: `With cost $C_{FA}$ for acting when benign and $C_{miss}$ for not acting when faulty (and zero for correct choices).`,
          symbols: [
            { sym: 'C_{FA}', desc: 'cost of an unnecessary action', unit: '€' },
            { sym: 'C_{miss}', desc: 'cost of a missed event', unit: '€' },
          ] },
        { kind: 'equation',
          tex: 'T_{decide} + T_{act} \\le T_{allowed} - T_{observe} - T_{detect} - T_{classify}',
          name: 'Latency budget',
          meaning: `Time left for decision and action after the upstream blocks, within what the physics allows.`,
          symbols: [] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Trip, alert or wait?',
      blocks: [
        { kind: 'example',
          title: 'Three actions, two states, one probability',
          given: `A diagnosis system estimates a calibrated probability $p$ that a distribution feeder has a high-impedance fault (a fallen conductor) rather than a benign disturbance. Costs (k€): **trip** — 5 if benign (customer interruption), 0 if fault; **do nothing** — 100 if fault (fire and safety risk), 0 if benign; **alert operator** (investigate within minutes) — 30 if fault (risk during the delay), 0.5 if benign (staff time).`,
          find: `The expected cost of each action as a function of $p$, and the ranges of $p$ in which each is optimal.`,
          steps: [
            { text: `**Expected costs:**`, tex: 'E_{trip} = 5(1-p), \\quad E_{none} = 100p, \\quad E_{alert} = 30p + 0.5(1-p)' },
            { text: `**None vs alert:** $100p < 29.5p + 0.5 \\Rightarrow p < 0.0071$.` },
            { text: `**Alert vs trip:** $29.5p + 0.5 < 5 - 5p \\Rightarrow 34.5p < 4.5 \\Rightarrow p < 0.130$.` },
          ],
          answer: `Do nothing below about 0.7 %, alert the operator between 0.7 % and 13 %, trip the feeder above 13 %. A 30 % fault probability — "probably not a fault" — already justifies tripping.`,
          check: `Two-action threshold check (trip vs nothing only): $p^* = 5/105 = 4.8$ %; the alert option widens the middle band. If the classifier is over-confident and reports 5 % when the true frequency is 20 %, the system will alert when it should trip: calibration matters as much as accuracy. On a day of high wildfire risk, $C_{miss}$ rises and all thresholds fall.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Decision and supervision in practice',
      blocks: [
        { kind: 'prose', text: `**Protection logic:** trip/block/reclose decisions with fixed thresholds, adaptive settings, and supervision (e.g. blocking distance zones during power swings, [[ps-08|protection]]).

**High-impedance-fault response:** policies balancing outages against fire risk; some utilities disable reclosing or trip more sensitively during fire seasons.

**PQ management:** deciding when to switch filters and capacitor banks, engage STATCOM support, or require a customer to mitigate emissions ([[pq-08|actuators]]).

**Microgrid supervision:** islanding decisions, load shedding, reconfiguration after faults ([[ren-09|microgrids]]).

**Alarm management and operator support:** prioritisation, root-cause suggestions, restoration plans.

**Maintenance decisions:** risk-based scheduling ([[adv-10|predictive maintenance]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing the decision block',
      blocks: [
        { kind: 'prose', text: `**Make costs explicit** with stakeholders; derive thresholds from them.

**Require calibrated, uncertainty-aware inputs** from classifiers and locators.

**Include "gather more information" actions** where time allows.

**Check latency budgets end to end** ([[pq-09|interfaces]]).

**Keep rules auditable;** log inputs, decisions and reasons.

**Design for failure:** what happens if inputs are missing or contradictory? Default to safe states.

**Test with scenarios,** including rare and compound events and adversarial inputs.

**Keep humans in the loop** where consequences are severe and time allows.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Hard limits on deciding well',
      blocks: [
        { kind: 'prose', text: `**Costs are hard to quantify** (safety, reputation, regulatory penalties) and differ by stakeholder.

**Probabilities are rarely well calibrated** for rare events, precisely where decisions matter most.

**Rule bases grow brittle;** learned policies are hard to verify.

**Distributed decisions may conflict** without coordination.

**Accountability:** automated decisions affecting safety must be explainable and assigned to a responsible party.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'q7q1', type: 'numeric',
      prompt: `An unnecessary trip costs 4 k€ and a missed fault 60 k€. Above what fault probability, in per cent, should the system trip (two actions, zero cost for correct choices)?`,
      answer: 6.25, unit: '%', tolerance: 0.01,
      solution: `$p^* = 4/(4 + 60) = 0.0625$ → 6.25 %.`,
      hint: `C_FA/(C_FA + C_miss).`,
    },
    {
      id: 'q7q2', type: 'mcq',
      prompt: `Why must classifier probabilities be calibrated for decision-making?`,
      choices: [
        { text: `Because decision thresholds assume the probabilities reflect true frequencies; miscalibrated outputs move decisions to the wrong side of the threshold`, correct: true, why: 'Correct.' },
        { text: `Because calibration increases accuracy`, why: 'It changes probabilities, not necessarily labels.' },
        { text: `Because decisions ignore probabilities`, why: 'Bayes decisions depend on them.' },
        { text: `Because calibration removes noise`, why: 'Not its role.' },
      ],
      solution: `A threshold like 6 % is only meaningful if "6 %" from the classifier means a 6 % real chance.`,
    },
    {
      id: 'q7q3', type: 'mcq',
      prompt: `What is the main advantage of rule-based supervision?`,
      choices: [
        { text: `Transparency and auditability`, correct: true, why: 'Correct.' },
        { text: `It handles every unforeseen situation`, why: 'It is brittle outside its rules.' },
        { text: `It needs no maintenance`, why: 'Rules must be maintained as systems change.' },
        { text: `It is always optimal`, why: 'Not in general.' },
      ],
      solution: `Rules can be read, checked and justified — valuable for safety and regulation — but they cover only what their authors anticipated.`,
    },
    {
      id: 'q7q4', type: 'numeric',
      prompt: `In the worked example, what is the expected cost, in k€, of tripping when p = 0.2?`,
      answer: 4, unit: 'k€', tolerance: 0.01,
      solution: `$E_{trip} = 5(1 - 0.2) = 4$ k€ (versus alert $30(0.2) + 0.5(0.8) = 6.4$ k€ and none 20 k€).`,
      hint: `5(1 − p).`,
    },
    {
      id: 'q7q5', type: 'mcq',
      prompt: `What is a key requirement before deploying reinforcement learning to make grid decisions?`,
      choices: [
        { text: `Constraints and safety layers that prevent unsafe actions, and extensive validation in realistic simulation`, correct: true, why: 'Correct.' },
        { text: `None; RL learns safely by itself`, why: 'Exploration can be unsafe.' },
        { text: `Removing all rules`, why: 'Rules often form the safety layer.' },
        { text: `Only a fast computer`, why: 'Not sufficient.' },
      ],
      solution: `RL policies explore and can take harmful actions; safe-RL methods, shields that override unsafe actions, and thorough testing are needed before real use.`,
    },
  ],

  problems: [
    {
      id: 'q7p1', level: 1,
      statement: `A Class A measurement gives a 95th-percentile THD of 7.9 % against an 8 % limit, with measurement uncertainty ±0.3 %. Is the site compliant? How should this be reported?`,
      solution: `The interval 7.6–8.2 % straddles the limit: the result is **inconclusive** — compliance cannot be confirmed or denied with this uncertainty. Report the value with its uncertainty and either measure longer, use better transducers, or apply a pre-agreed decision rule (e.g. compliant if the measured value is below the limit, with uncertainty noted).`,
      answer: `Inconclusive (7.6–8.2 % straddles 8 %); report with uncertainty and apply an agreed decision rule or improve measurement.`,
    },
    {
      id: 'q7p2', level: 2,
      statement: `In the worked example, suppose waiting one more cycle (20 ms) would let the classifier update p from 0.10 to either 0.30 (with probability 0.25) or 0.033 (with probability 0.75), at an extra cost of 1 k€ if there is a fault (from the 20 ms delay) and nothing if benign. Should the system wait before deciding?`,
      solution: `**Decide now at p = 0.10:** alert is optimal: $E = 30(0.1) + 0.5(0.9) = 3.45$ k€.

**Wait, then decide:**

- If p becomes 0.30 (prob. 0.25): trip, $E = 5(0.7) = 3.5$.
- If p becomes 0.033 (prob. 0.75): alert, $E = 30(0.033) + 0.5(0.967) = 1.47$.

Expected after waiting: $0.25(3.5) + 0.75(1.47) = 1.98$ k€, plus the delay cost $1 \\times p = 1 \\times 0.10 = 0.10$ k€ → **2.08 k€**.

(Consistency: $0.25 \\times 0.30 + 0.75 \\times 0.033 = 0.10$ ✓.)

Waiting is better (2.08 < 3.45): the extra cycle of information is worth about 1.4 k€ here.`,
      answer: `Waiting costs ≈ 2.1 k€ in expectation versus 3.45 k€ for deciding now — wait one cycle.`,
    },
    {
      id: 'q7p3', level: 3,
      statement: `Design a supervision scheme for a hybrid AC/DC microgrid that combines: fast local protection, a probabilistic diagnosis module, an MPC-based energy manager, and an operator. Specify which block decides what, on what timescale, and how conflicts are resolved.`,
      solution: `**Layer 1 — local protection (≤ 10 ms):** hard thresholds and fast detectors on each converter and feeder: overcurrent with limits, undervoltage, DC-bus rate-of-change; trip or current-limit immediately. Always has priority; cannot be overridden by higher layers in real time.

**Layer 2 — diagnosis and supervisory protection (10 ms–1 s):** probabilistic classifier and locator ([[pq-05|classifiers]], [[pq-06|locators]]) with calibrated outputs; Bayes-threshold decisions for actions such as isolating a section, reconfiguring, blocking reclosing, switching to islanded mode; "wait for more data" when the value of information exceeds delay cost. Can adjust layer-1 settings adaptively (e.g. settings groups for islanded mode).

**Layer 3 — energy management (minutes):** MPC re-plans dispatch after layer-2 events, respecting new topology and constraints ([[adv-12|MPC]]); provides reserves needed for layer 2's possible actions.

**Layer 4 — operator (minutes–hours):** receives prioritised, explained alerts; approves non-urgent actions (maintenance, permanent reconfiguration); can override layers 2–3 within safety rules.

**Conflict resolution:** strict priority by layer and timescale; set-points from higher layers pass through limits enforced by lower layers; deadbands and rate limits prevent oscillations; all decisions logged with inputs and reasons for audit.`,
      answer: `Four layers by timescale: local protection (ms, absolute priority), probabilistic diagnosis and supervisory actions (sub-second, Bayes decisions), MPC energy management (minutes), and operator oversight; conflicts resolved by layer priority, enforced limits, deadbands and full logging.`,
    },
  ],
}
