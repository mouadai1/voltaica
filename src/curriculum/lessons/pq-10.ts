import type { WrittenLesson } from './index'

export const pq10: WrittenLesson = {
  id: 'pq-10',
  sections: [
    {
      stage: 'history',
      title: 'When the categories stopped fitting',
      blocks: [
        { kind: 'prose', text: `The classical vocabulary of power quality — dips, swells, interruptions, transients, harmonics, flicker — was built for networks dominated by synchronous generators and passive loads ([[pq-01|events and variations]]). Disturbances usually had one main cause, and a single label described them well enough. Even then, engineers recorded "multiple events": a fault producing a dip, followed by a reclosing transient, with harmonic distortion from saturating transformers on recovery. Research on classifiers from the 2000s began to include combined classes such as "dip with harmonics" and "swell with oscillatory transient" in synthetic datasets.

The rise of **converter-dominated grids** in the 2010s and 2020s made combination the norm. Inverters limit fault currents, so faults look like dips with unusual shapes; their controls react within milliseconds, adding phase jumps, interharmonics and supraharmonics; their PLLs and current loops can interact with weak grids and each other, producing oscillations that are neither classical harmonics nor transients. Incident reports on large PV and wind plants tripping during grid faults — for example analyses of events in California around 2016–2017 — showed disturbances whose effects were shaped as much by converter controls as by the original fault.

The field's response is to treat diagnosis as **multi-label**, **causal** and **context-aware**: describe all components present, reason about which caused which, and use knowledge of what converters do.` },
      ],
    },
    {
      stage: 'need',
      title: 'Single labels for a multi-part world',
      blocks: [
        { kind: 'prose', text: `In a converter-dominated microgrid or distribution network, a single disturbance record may contain:

- a voltage dip (from a fault or a large load step);
- harmonic and interharmonic distortion (from converters in current limit or saturated magnetics);
- a phase-angle jump (from the change in network impedance angle);
- oscillatory transients (from capacitor switching, filter resonances or control interactions);
- slow recovery or repeated steps (from converter ride-through sequences and reconnection).

A single-label classifier must pick one name, losing the rest — and the "rest" may be the part that tells you what to do ([[pq-07|decision]]). A locator assuming a classical fault-current signature may be misled by converter-limited currents ([[pq-06|locators]]). Diagnosis must describe **what is present**, **what caused what**, and **how the converters shaped it**.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'From single labels to structured descriptions',
      blocks: [
        { kind: 'prose', text: `**Multi-label classification.** Each event can carry several labels at once. Approaches:

- **Binary relevance:** one detector per component (sigmoid outputs instead of a softmax), allowing any combination.
- **Label powerset:** each observed combination as a class — simple, but combinations grow exponentially (7 base types give 127 non-empty combinations) and rare ones lack data.
- **Classifier chains** and **structured outputs** that model dependencies among labels.

**Decomposition.** Separate components before classifying: estimate and subtract the fundamental to reveal harmonics and transients; track sequence components and phase separately; segment the event in time (onset, during, recovery) and describe each segment ([[pq-03|estimators]]).

**Causal and contextual reasoning.** Distinguish **primary** disturbances (the fault, the switching) from **secondary** effects (converter responses, resonance excitation). Use context: breaker and converter states, ride-through flags, set-point changes, timing relations (a phase jump coinciding with onset; interharmonics appearing only while a converter is current-limited).

**Converter-aware models.** Simulate with realistic converter controls (current limits, PLLs, ride-through logic) so that training data contain converter-shaped signatures ([[adv-06|simulation]]); use physics features that survive converter shaping (sequence components, impedance trajectories, residuals of converter models).

**Evaluation for multi-label outputs:**

- **Subset accuracy** (exact match of the whole label set) — strict;
- **Hamming loss** (fraction of label decisions wrong) — lenient;
- **per-label precision/recall/F1** and **example-based F1** — informative;
- plus the chain metrics of [[pq-09|the interfaces]].` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Hearing a chord, not a note',
      blocks: [
        { kind: 'prose', text: `A classical classifier listens for a single note: is it a C or a G? A compound event is a chord — several notes at once, some loud, some soft, some arriving a moment later. Asking "which note is it?" forces a wrong answer. The right question is "which notes are present, and which one started it?"

Converters complicate the music further: they are instruments that respond to what they hear. A fault is a slammed door; inverters around it react by limiting current, shifting phase, changing their output — echoes and harmonics that are part of the sound you record. Hearing the door through the echoes needs knowledge of how the room (and the instruments in it) respond.

That is why converter-dominated diagnosis is less about larger classifiers and more about the right description: multiple labels, timing, cause and effect, and the operating context in which the event happened.` },
      ],
    },
    {
      stage: 'physics',
      title: 'How converters shape disturbances',
      blocks: [
        { kind: 'prose', text: `**Current limiting.** In an islanded, inverter-supplied network, a fault draws only 1.1–1.5 pu current; the inverter's voltage collapses to roughly $V \\approx I_{lim}Z_f$. A fault therefore appears as a **dip** whose depth depends on fault impedance, with near-sinusoidal (or clipped) currents not much above load — easily confused with an overload or a large motor start ([[ren-09|microgrid protection]]).

**Control transitions.** Entering fault ride-through mode, inverters change from active to reactive current injection within a cycle or two, altering phase and power flow; on recovery, ramp-rate limits shape a slow return, sometimes with overshoot.

**PLL dynamics.** A phase jump disturbs grid-following converters' PLLs; their ringing appears as low-frequency modulation and interharmonics in currents and, in weak grids, voltages ([[pq-03|PLLs]]).

**Harmonics during limiting.** Saturated current controllers and DC-link dips distort output currents, adding low-order harmonics during the event only.

**Interactions and oscillations.** Multiple converters with overlapping control bandwidths, or converters with network resonances, can produce sustained oscillations at non-harmonic frequencies — a phenomenon category barely present in classical PQ.

**DC-side events.** In hybrid AC/DC systems, DC faults discharge capacitors in milliseconds; the interlinking converter's response transfers the disturbance to the AC side in altered form.

**Consequence for diagnosis.** Signatures depend on control settings and operating point as much as on the primary cause; data and models must include them, and context (mode, set-points, controller states) must accompany waveforms.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Multi-label relations',
      blocks: [
        { kind: 'equation',
          tex: '\\text{Hamming loss} = \\frac{1}{NL}\\sum_{i=1}^N |Y_i \\,\\triangle\\, \\hat Y_i|, \\qquad \\text{subset accuracy} = \\frac1N\\sum_i [Y_i = \\hat Y_i]',
          name: 'Multi-label error measures',
          meaning: `$Y_i$ and $\\hat Y_i$ are true and predicted label sets for event $i$; $L$ labels; △ is the symmetric difference.`,
          symbols: [] },
        { kind: 'equation',
          tex: 'F_1^{ex} = \\frac1N\\sum_i \\frac{2|Y_i \\cap \\hat Y_i|}{|Y_i| + |\\hat Y_i|}',
          name: 'Example-based F1',
          meaning: `Average per-event overlap between true and predicted label sets.`,
          symbols: [] },
        { kind: 'equation',
          tex: 'V_{fault} \\approx \\min(1,\\ I_{lim}Z_f)\\ \\text{pu}',
          name: 'Voltage during a fault fed by current-limited inverters',
          meaning: `Island supplied only by inverters limited to $I_{lim}$ pu, fault impedance $Z_f$ pu — the depth depends on the fault, not on a source impedance.`,
          symbols: [{ sym: 'I_{lim}', desc: 'inverter current limit', unit: 'pu' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Scoring a multi-label diagnosis',
      blocks: [
        { kind: 'example',
          title: 'Four compound events, three metrics',
          given: `Five labels: dip, swell, harmonics, transient, phase jump. Four events: E1 true {dip, harmonics}, predicted {dip}; E2 true {dip, phase jump}, predicted {dip, phase jump}; E3 true {harmonics}, predicted {harmonics, dip}; E4 true {dip, harmonics, transient}, predicted {dip, harmonics}.`,
          find: `Subset accuracy, Hamming loss, example-based F1, and per-label recall for "harmonics" and "transient".`,
          steps: [
            { text: `**Subset accuracy:** only E2 is exactly right → $1/4 = 25\\ \\%$.` },
            { text: `**Hamming loss:** wrong label decisions: E1 1 (missed harmonics), E2 0, E3 1 (spurious dip), E4 1 (missed transient) → $3/(4 \\times 5) = 0.15$.` },
            { text: `**Example-based F1:** E1 $2(1)/(2+1) = 0.667$; E2 1; E3 $2(1)/(1+2) = 0.667$; E4 $2(2)/(3+2) = 0.8$ → mean **0.78**.` },
            { text: `**Per-label recall:** harmonics 2 of 3 (E3, E4; missed in E1) = 0.67; transient 0 of 1 = **0**.` },
          ],
          answer: `Subset accuracy 25 %, Hamming loss 0.15 (85 % of individual label decisions correct), example-based F1 0.78; but the transient label was never detected. Each metric tells a different story; report several and the per-label breakdown.`,
          check: `A single-label classifier would have been forced to output one label per event: at best it could be "right" by naming one present component, scoring well on some metrics while losing exactly the secondary information (harmonics during the dip, the transient) that indicates converter behaviour or resonance. The missed transient in E4 might be the signature of a capacitor-switching resonance worth acting on ([[pq-08|actuators]]).` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where compound diagnosis is needed',
      blocks: [
        { kind: 'prose', text: `**Hybrid AC/DC microgrids:** faults on either side, converter ride-through and interlinking-converter responses — diagnosis must separate primary faults from control reactions ([[ps-13|hybrid microgrids]]).

**PV and wind plant integration:** analysing plant trips during grid faults, where converter protection and control shaped the event.

**Weak grids and remote networks:** control interactions and oscillations as distinct disturbance classes.

**Railway traction networks:** regenerative braking, multiple converter-fed trains and resonances overlapping with faults.

**Data centres and EV charging hubs:** dense converter loads both suffering and producing disturbances.

**Post-event analysis** for grid operators and regulators assigning causes and responsibilities.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Building diagnosis for converter-dominated grids',
      blocks: [
        { kind: 'prose', text: `**Use multi-label outputs** (independent sigmoid heads or structured outputs), with calibrated probabilities per component.

**Segment events in time** and describe onset, during and recovery separately.

**Record and use context:** converter modes, set-points, breaker states, ride-through flags — synchronised with waveforms.

**Train on converter-aware simulations** with realistic controls and parameter variation, plus measured events.

**Use physics features robust to converter shaping:** sequence components, impedance trajectories, model residuals ([[adv-07|residuals]]).

**Evaluate with several metrics** and per-label breakdowns, and end to end through the chain ([[pq-09|interfaces]]).

**Keep an "unknown/novel" outcome** for patterns outside training — control interactions in new configurations are common sources.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Open questions at the frontier',
      blocks: [
        { kind: 'prose', text: `**Labelled compound data are scarce;** ground truth for which component caused which is rarely available even in simulation.

**Converter controls are proprietary and diverse;** generic models may not reproduce real signatures.

**Causality is hard to infer** from measurements at a few points.

**Label definitions are not standardised** for compound and converter-driven phenomena.

**Real-time constraints** limit how much reasoning can precede action; detailed multi-label diagnosis often runs after the fast protective decisions ([[pq-07|supervision layers]]).

These are the problems at the edge of current research — the end of this curriculum and the beginning of original work.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'q10q1', type: 'numeric',
      prompt: `With 6 independent base disturbance labels, how many non-empty label combinations are possible?`,
      answer: 63, unit: '—', tolerance: 0.001,
      solution: `$2^6 - 1 = 63$.`,
      hint: `2^L − 1.`,
    },
    {
      id: 'q10q2', type: 'numeric',
      prompt: `For 10 events and 4 labels, a classifier makes 6 wrong label decisions. What is its Hamming loss?`,
      answer: 0.15, unit: '—', tolerance: 0.01,
      solution: `$6/(10 \\times 4) = 0.15$.`,
      hint: `Wrong decisions / (N·L).`,
    },
    {
      id: 'q10q3', type: 'numeric',
      prompt: `An islanded microgrid is supplied only by inverters limited to 1.2 pu current. A fault of impedance 0.4 pu occurs. Approximately what residual voltage, in per unit, appears?`,
      answer: 0.48, unit: 'pu', tolerance: 0.01,
      solution: `$V \\approx I_{lim}Z_f = 1.2 \\times 0.4 = 0.48$ pu — a dip whose depth depends on the fault impedance, with currents only 1.2 pu.`,
      hint: `V ≈ I_lim · Z_f.`,
    },
    {
      id: 'q10q4', type: 'mcq',
      prompt: `Why can a single-label classifier fail systematically on compound events?`,
      choices: [
        { text: `It must choose one label, discarding other components present — often the secondary effects that reveal converter behaviour or resonance`, correct: true, why: 'Correct.' },
        { text: `Because compound events have no features`, why: 'They have more features, not fewer.' },
        { text: `Because softmax cannot be trained`, why: 'It can; it forces exclusivity.' },
        { text: `Because compound events never occur`, why: 'They are common in converter-dominated grids.' },
      ],
      solution: `Softmax outputs assume mutually exclusive classes. Multi-label outputs (independent sigmoids or structured models) can represent several simultaneous components.`,
    },
    {
      id: 'q10q5', type: 'mcq',
      prompt: `What context information most helps separate a primary fault from converter reactions in a disturbance record?`,
      choices: [
        { text: `Time-synchronised converter states (ride-through mode, current limiting, set-point changes) alongside the waveforms`, correct: true, why: 'Correct.' },
        { text: `The ambient temperature only`, why: 'Rarely decisive.' },
        { text: `The file name of the record`, why: 'Not physical context (and a leakage risk).' },
        { text: `The colour of the plot`, why: 'Irrelevant.' },
      ],
      solution: `Knowing when converters entered limiting or ride-through lets the analysis attribute subsequent distortion, phase shifts and recovery shapes to controls rather than to the primary cause.`,
    },
  ],

  problems: [
    {
      id: 'q10p1', level: 1,
      statement: `For the worked example, compute per-label precision and recall for "dip". Interpret the false positive.`,
      solution: `"Dip" true in E1, E2, E4 (3 events); predicted in E1, E2, E3, E4 (4 events). TP = 3 (E1, E2, E4), FP = 1 (E3), FN = 0.

Precision 3/4 = 0.75; recall 1.0; F1 0.857.

The false dip in E3 (a pure harmonics event) may come from THD-based or RMS features confounded by distortion — or from a real small voltage depression below the labelling threshold. Checking the measured RMS for E3 resolves which ([[pq-05|THD during a dip]]).`,
      answer: `Precision 0.75, recall 1.0 (F1 ≈ 0.86); the false dip in E3 needs checking against the measured RMS.`,
    },
    {
      id: 'q10p2', level: 2,
      statement: `In an islanded microgrid supplied by inverters limited to 1.2 pu, a motor start draws 1.1 pu current at 0.9 pu voltage for 2 s, while a high-impedance fault of 0.8 pu draws current to the limit. Compare their voltage and current signatures and propose two features that separate them.`,
      solution: `**Fault:** $V \\approx 1.2 \\times 0.8 = 0.96$ pu, current at the limit (1.2 pu), sustained until cleared; the inverters may enter current-limit mode (flag), possibly with harmonic distortion from limiting; negative sequence if the fault is unbalanced.

**Motor start:** about 0.9 pu voltage and 1.1 pu current — similar magnitudes — but with a low power factor (motor inrush is highly inductive), current decaying as the motor accelerates over about 2 s, balanced, and no converter limiting.

**Separating features:**

1. **Current trajectory over time** — decaying (motor) versus flat at the limit (fault); together with the converter **current-limit flag**.
2. **Sequence and impedance features** — negative-sequence voltage/current for unbalanced faults; apparent impedance angle (motor start: highly inductive and rising; fault through resistance: more resistive and steady).

Voltage depth alone (0.90 vs 0.96) would mislead: the fault looks *milder* than the motor start.`,
      answer: `Both look like shallow dips with ~1.1–1.2 pu current; separate them by current trajectory with the converter-limit flag, and by sequence/apparent-impedance features. Voltage depth alone points the wrong way.`,
    },
    {
      id: 'q10p3', level: 3,
      statement: `Outline a research design to build and evaluate a converter-aware, multi-label diagnosis system for a hybrid AC/DC microgrid, integrating the six blocks of this school. State the key evaluation questions.`,
      solution: `**System.**

- **B1:** Kalman/DFT hybrid estimators of fundamental, harmonics, sequence components and DC-bus quantities, with uncertainty ([[pq-03|estimators]]).
- **B2:** combined detectors — sub-cycle waveform/residual triggers for speed, statistical tests for small faults — evaluated at event level ([[pq-04|detectors]]).
- **B3:** multi-label classifier (physics-informed CNN–LSTM/attention with sigmoid heads) on time-segmented windows plus converter context; calibrated; with an "unknown" output ([[pq-05|classifiers]]).
- **B4:** locator conditioned on the label probabilities (candidate lists per plausible fault type), using synchronised measurements and network models ([[pq-06|locators]]).
- **B5:** Bayes decisions with explicit costs and value-of-information waiting, layered by timescale ([[pq-07|decision]]).
- **B6:** protection, reconfiguration and converter set-point changes, closing the loop ([[pq-08|actuators]]).

**Data.** Converter-aware EMT simulations with realistic controls and broad randomisation; a calibrated twin of a real or laboratory microgrid ([[adv-11|digital twins]]); measured events for validation.

**Evaluation questions.**

1. End-to-end: what fraction of primary faults lead to the correct action within the latency budget, and how many false actions per day occur ([[pq-09|interfaces]])?
2. Multi-label quality: per-label recall (especially secondary components), example-based F1, calibration.
3. Robustness: across operating modes, DER mixes, control settings, and on measured data.
4. Ablations: how much do context, physics features and uncertainty passing each contribute?
5. Failure analysis: which interface loses most performance?`,
      answer: `Integrate uncertainty-aware estimators, fast and statistical detectors, a calibrated converter-aware multi-label classifier, label-conditioned locators, cost-based layered decisions and actuators; train on randomised converter-aware simulations and a calibrated twin, validate on measurements; evaluate end to end (correct timely actions, false actions/day), per-label and calibrated quality, robustness across modes, ablations and interface losses.`,
    },
  ],
}
