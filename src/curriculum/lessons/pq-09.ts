import type { WrittenLesson } from './index'

export const pq09: WrittenLesson = {
  id: 'pq-09',
  sections: [
    {
      stage: 'history',
      title: 'Good parts, failing systems',
      blocks: [
        { kind: 'prose', text: `Systems engineering learned, often painfully, that excellent components do not make an excellent system. The loss of NASA's **Mars Climate Orbiter** in 1999 came not from a faulty instrument or algorithm but from an interface: one team's software produced thruster impulse in pound-force seconds, another's expected newton seconds. Investigations of major blackouts reached similar conclusions: the 2003 North American blackout involved a failed alarm processor, stale state-estimator data and operators unaware that their picture was wrong — each a broken hand-off between blocks of a monitoring chain ([[ps-14|SCADA]]).

In power-quality and fault-diagnosis research, the same pattern appears in quieter form. Estimators, detectors, classifiers and locators are usually developed and evaluated **separately**, each against its own benchmark: a classifier tested on perfectly segmented, perfectly aligned windows; a locator tested on known fault types; a detector scored on samples. When chained, their assumptions collide. Reviews in the field have increasingly noted that end-to-end evaluation — from raw waveform to action — is rare, and that the reported performance of individual blocks overstates what the chain delivers.

This lesson turns that observation into engineering: where exactly performance is lost between blocks, and how to design and evaluate the chain as a whole.` },
      ],
    },
    {
      stage: 'need',
      title: 'The chain is only as good as its joints',
      blocks: [
        { kind: 'prose', text: `The six blocks — observe, detect, classify, locate, decide, act ([[pq-01|the chain]]) — each have a job and a literature. Between them are interfaces: the data passed on, its format, timing, alignment, and the assumptions each block makes about the others. Performance is lost at those interfaces through:

- **mismatched assumptions** (a classifier expecting windows aligned to onset receives windows shifted by a variable detection delay);
- **latency** accumulating across blocks beyond what the physics allows;
- **information discarded** at one stage that a later stage needed (phase, sub-cycle detail, confidence);
- **metrics that do not compose** (99 % here and 95 % there does not mean 94 % overall — and often not even that).

An engineer designing a diagnostic system must budget and test across interfaces, not only within blocks.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Four ways the chain breaks',
      blocks: [
        { kind: 'prose', text: `**1. Mismatched assumptions.**

- *Alignment:* classifiers trained on windows starting exactly at onset; in deployment the detector's delay varies by 0.5–20 ms ([[pq-04|detectors]]).
- *Representation:* trained on raw waveforms at 10 kHz; deployed on a recorder at 3.2 kHz with different anti-alias filters; or trained on RMS from one estimator and fed another's ([[pq-03|estimators]]).
- *Scope:* a locator assuming a phase-to-ground fault receives a misclassified line-to-line fault; a decision rule assuming calibrated probabilities receives over-confident ones ([[pq-07|calibration]]).
- *Operating conditions:* blocks validated in grid-connected mode, deployed in islanded mode.

**2. Latency budgets.** Each block adds delay — estimation windows, detection logic, classification inference, communication, decision, actuator response. The sum must fit within the time the physics allows (before equipment trips, before stability is lost, before a fault damages plant). Blocks designed independently often consume the whole budget individually.

**3. Information discarded.** Aggregating to RMS discards phase jumps; summarising an event as (depth, duration) discards shape; hard labels discard probabilities; a single location discards the candidate list and its uncertainty. Downstream blocks then decide on less than was available.

**4. Metrics that do not compose.**

- Sequential success multiplies: if detection, correct classification, correct location and correct decision each succeed with given probabilities, the chain succeeds with (at most) their product — and errors are often correlated with the hardest events.
- False alarms propagate: every false detection becomes a classification, possibly a false action.
- Block metrics computed on different datasets, with different definitions, cannot be combined meaningfully.

**Remedies:** interface specifications (data, timing, uncertainty), passing **uncertainty and context** forward, **joint** or end-to-end training where appropriate, and **end-to-end evaluation** on realistic event streams.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A relay race',
      blocks: [
        { kind: 'prose', text: `A relay team of four fast runners can lose to a slower team that passes the baton well. Time is lost in the exchanges: a runner who starts too early or too late, a fumbled pass, a baton dropped. Training each runner alone, timing their individual 100 m, says little about the team's result.

The diagnostic chain is a relay. The detector hands a window to the classifier; if it hands it late or misaligned, the classifier — however fast and accurate alone — stumbles. The classifier hands a label to the locator; if it hands a confident wrong label rather than an honest "probably A, maybe B", the locator runs the wrong race. And the time spent at every exchange counts against the same clock.

Good teams practise the handovers. Good diagnostic systems specify and test them.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Quantifying the losses',
      blocks: [
        { kind: 'prose', text: `**Success probability.** If block $i$ succeeds with probability $p_i$ given that earlier blocks succeeded, the chain succeeds with $\\prod p_i$. Four blocks at 0.95, 0.90, 0.92 and 0.98 give 0.77 — a quarter of events handled wrongly, though no block is below 90 %.

**Correlated failures** make it worse: the events that defeat the detector (small, high-impedance, converter-limited) are also those the classifier and locator find hardest.

**False-alarm flow.** A detector with $\\lambda$ false events per day feeds them all to the classifier; if a fraction $q$ is classified as actionable, $\\lambda q$ false actions per day result — unless the classifier can say "not an event".

**Latency.** Delays add: $T = \\sum_i T_i$, including waiting for windows to fill (a one-cycle estimator needs 20 ms of post-event data before it can describe the event), communication (milliseconds over fibre, seconds over some networks), inference and actuator times (breakers: 30–60 ms; converters: < 1 ms).

**Alignment sensitivity.** A classifier's accuracy as a function of input shift can be measured; if it drops sharply beyond a few milliseconds, the detector's delay distribution must be narrower, or the classifier trained with shifted examples.

**Uncertainty propagation.** Passing probability distributions instead of hard decisions lets later blocks (and the decision block) weigh alternatives; a locator can return candidate lists for each plausible fault type.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Chain relations',
      blocks: [
        { kind: 'equation',
          tex: 'P_{chain} = \\prod_{i=1}^{n} p_{i\\,|\\,1..i-1}',
          name: 'Sequential success probability',
          meaning: `Conditional success of each block given that the previous ones succeeded; an upper bound when failures are correlated with event difficulty.`,
          symbols: [] },
        { kind: 'equation',
          tex: 'T_{chain} = T_{obs} + T_{det} + T_{cls} + T_{loc} + T_{comm} + T_{dec} + T_{act} \\le T_{allowed}',
          name: 'End-to-end latency budget',
          meaning: `All delays from onset to effective action.`,
          symbols: [] },
        { kind: 'equation',
          tex: '\\lambda_{action} = \\lambda_{FA,det}\\cdot q_{actionable}',
          name: 'False-alarm propagation',
          meaning: `False actions per unit time from false detections that the classifier labels as actionable.`,
          symbols: [{ sym: '\\lambda', desc: 'rate', unit: '1/day' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'An end-to-end budget for a microgrid protection chain',
      blocks: [
        { kind: 'example',
          title: 'Probabilities, latency and false actions',
          given: `A microgrid fault-handling chain: detection succeeds for 95 % of faults; correct classification given detection 90 %; correct location given correct class 92 %; correct decision given correct location 98 %. Latencies: one-cycle estimation 20 ms; detection logic 5 ms; classifier inference 15 ms; locator 10 ms; communication to the breaker 10 ms; decision 2 ms; breaker opening 50 ms. The requirement: clear faults within 150 ms. The detector also raises 20 false events per day, and the classifier labels 30 % of those as faults.`,
          find: `End-to-end success probability, total latency and margin, and false fault actions per day.`,
          steps: [
            { text: `**Success:**`, tex: '0.95 \\times 0.90 \\times 0.92 \\times 0.98 = 0.771' },
            { text: `**Latency:**`, tex: '20 + 5 + 15 + 10 + 10 + 2 + 50 = 112\\ \\text{ms} \\;\\Rightarrow\\; 38\\ \\text{ms margin}' },
            { text: `**False actions:**`, tex: '20 \\times 0.30 = 6\\ \\text{per day}' },
          ],
          answer: `About 77 % of faults are handled correctly end to end — although every block individually scores 90 % or more. The latency fits with 38 ms margin. But six false fault actions per day would be intolerable: the chain needs a classifier that can reject non-events (or a stricter detector), not just better accuracy on true faults.`,
          check: `If the classifier needs a second cycle of data to reach 90 % (another 20 ms), latency rises to 132 ms, leaving 18 ms — tight once communication jitter is included. Improving any one block from 0.90 to 0.99 raises end-to-end success only to about 0.85; the weakest interface — and correlated failures on difficult events — dominate. End-to-end testing on realistic event streams, including non-events, is the only reliable measure.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where interfaces matter',
      blocks: [
        { kind: 'prose', text: `**Protection schemes** combining relays, communication and breakers: end-to-end operating-time and dependability testing is already standard practice ([[ps-08|protection]]).

**Wide-area monitoring and control:** PMU data passing through concentrators and networks to applications, with latency and data-quality flags ([[ps-14|PMUs]]).

**PQ monitoring systems:** instruments, databases and analytics from different vendors, with different event definitions.

**Microgrid and DER fault diagnosis research:** proposals combining estimators, deep classifiers and locators should be evaluated as chains, not as isolated modules ([[adv-07|FDD]], [[adv-08|machine learning]]).

**Railway power-supply supervision:** data from traction substations, catenary sensors and rolling stock combined across organisational interfaces.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing for the interfaces',
      blocks: [
        { kind: 'prose', text: `**Write interface specifications:** data content, sampling, units, timing, alignment reference, uncertainty representation, and validity conditions.

**Allocate the latency budget** top-down before designing blocks.

**Pass uncertainty forward:** probabilities, candidate lists, quality flags — not just point decisions.

**Train downstream blocks on upstream outputs,** not on idealised inputs (e.g. classifiers trained on windows produced by the actual detector).

**Include non-events and confounders** in every stage's tests.

**Evaluate end to end** on streams of realistic events and normal operation, reporting chain-level success, false actions per time, and latency distributions.

**Instrument the chain** in service to see where failures arise.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Why the chain view is hard',
      blocks: [
        { kind: 'prose', text: `**End-to-end data are scarce:** realistic streams with ground truth for every block are expensive to produce, even in simulation.

**Joint optimisation can hide problems:** end-to-end trained systems may perform well but obscure which part fails.

**Organisational boundaries:** blocks owned by different teams or vendors resist joint specification.

**Changing systems:** interface assumptions drift as networks and equipment change.

**No universal metric:** chain performance depends on the costs of different failures, which are application-specific ([[pq-07|decision]]).` },
      ],
    },
  ],

  quiz: [
    {
      id: 'q9q1', type: 'numeric',
      prompt: `Three blocks succeed with conditional probabilities 0.97, 0.93 and 0.95. What is the chain's success probability, in per cent?`,
      answer: 85.7, unit: '%', tolerance: 0.01,
      solution: `$0.97 \\times 0.93 \\times 0.95 = 0.857$.`,
      hint: `Multiply.`,
    },
    {
      id: 'q9q2', type: 'numeric',
      prompt: `A chain's latencies are 20, 10, 25, 15 and 60 ms. How much margin remains, in ms, against a 150 ms requirement?`,
      answer: 20, unit: 'ms', tolerance: 0.01,
      solution: `$20 + 10 + 25 + 15 + 60 = 130$ ms → 20 ms margin.`,
      hint: `Sum and subtract.`,
    },
    {
      id: 'q9q3', type: 'mcq',
      prompt: `A classifier was trained on windows aligned exactly to event onset. In deployment, the detector's delay varies from 2 to 18 ms. What is the risk and a remedy?`,
      choices: [
        { text: `The classifier sees shifted windows it was not trained on; train it with randomly shifted windows or align using a refined onset estimate`, correct: true, why: 'Correct.' },
        { text: `No risk; classifiers are shift-invariant`, why: 'Many are not, especially with fixed-length windows.' },
        { text: `The detector must be removed`, why: 'Not a remedy.' },
        { text: `Increase the sampling rate`, why: 'Does not address misalignment.' },
      ],
      solution: `Mismatched assumptions at the detector–classifier interface degrade accuracy; augmenting training data with the deployed delay distribution or estimating onset precisely restores it.`,
    },
    {
      id: 'q9q4', type: 'numeric',
      prompt: `A detector raises 12 false events per day; the classifier labels 25 % of them as actionable faults. How many false actions per day result?`,
      answer: 3, unit: '/day', tolerance: 0.01,
      solution: `$12 \\times 0.25 = 3$.`,
      hint: `λ·q.`,
    },
    {
      id: 'q9q5', type: 'mcq',
      prompt: `Which interface choice preserves the most information for the decision block?`,
      choices: [
        { text: `Passing class probabilities and location candidates with uncertainty`, correct: true, why: 'Correct.' },
        { text: `Passing only the most likely class`, why: 'Discards uncertainty.' },
        { text: `Passing only RMS values`, why: 'Discards shape and phase.' },
        { text: `Passing only a yes/no alarm`, why: 'Discards almost everything.' },
      ],
      solution: `Decisions weigh costs against probabilities ([[pq-07|decision]]); hard labels throw away exactly what that requires.`,
    },
  ],

  problems: [
    {
      id: 'q9p1', level: 1,
      statement: `A DVR must start injecting within 5 ms of a dip's onset to protect a sensitive process. Can it use the IEC half-cycle RMS detector ([[pq-02|dip bench]]) followed by a CNN classifier needing one cycle of post-onset data? What would you use instead?`,
      solution: `The half-cycle RMS detector alone takes about 10–20 ms to declare a dip; a classifier needing a full post-onset cycle adds at least 20 ms. Total ≥ 30 ms ≫ 5 ms: **no**.

Instead: a sub-cycle detector — instantaneous voltage comparison against a reference waveform (cycle-to-cycle or dq-frame voltage error) responding in about 1–2 ms ([[pq-04|waveform triggers]]) — and **no classification** before acting: the DVR compensates whatever voltage deviation it sees, while classification for reporting runs later, offline.`,
      answer: `No — the chain would take ≥ 30 ms. Use a sub-cycle instantaneous detector and act without classification; classify afterwards for records.`,
    },
    {
      id: 'q9p2', level: 2,
      statement: `In the worked example, which single improvement raises end-to-end success most: (a) detection 0.95 → 0.99, (b) classification 0.90 → 0.97, or (c) location 0.92 → 0.98? Compute each.`,
      solution: `Base: 0.771.

(a) $0.99 \\times 0.90 \\times 0.92 \\times 0.98 = 0.803$ (+3.2 points).

(b) $0.95 \\times 0.97 \\times 0.92 \\times 0.98 = 0.831$ (+6.0 points).

(c) $0.95 \\times 0.90 \\times 0.98 \\times 0.98 = 0.821$ (+5.0 points).

**(b)** helps most — the largest absolute gain on the weakest block. But the cost of each improvement and correlations among failures matter: if the faults the classifier misses are mostly ones the detector also misses, improving detection may help less than this estimate suggests.`,
      answer: `(a) 0.803, (b) 0.831, (c) 0.821 — improving classification gives the largest gain.`,
    },
    {
      id: 'q9p3', level: 3,
      statement: `Write an interface specification between a detector (B2) and a classifier (B3) for a microgrid diagnosis system, listing at least six fields, and describe a test that verifies the interface.`,
      solution: `**Interface fields (detector → classifier):**

1. **Event ID** and **detector version**.
2. **Onset time estimate** (UTC, µs resolution) with **uncertainty** (e.g. ±2 ms, 95 %).
3. **Waveform window:** channels (phase voltages/currents, DC bus), sampling rate, anti-alias filter, units (per unit with base), pre-onset length (e.g. 2 cycles) and post-onset length (e.g. 6 cycles).
4. **Detector evidence:** trigger type (RMS, waveform, residual), peak test statistic, confidence.
5. **Context:** operating mode (grid-connected/islanded), breaker states, DER set-points, irradiance/load summary.
6. **Data quality flags:** missing samples, saturation, time-sync status.
7. **Validity conditions** assumed by the classifier (sampling rate, channel set), checked on receipt; mismatch → classifier returns "cannot classify".

**Verification test:** replay a labelled stream (simulated and recorded) through the deployed detector; feed its actual outputs (with their real delays, windows and flags) to the classifier; compare classification performance with that obtained on ideally aligned windows. Measure accuracy versus onset-error, and check that malformed or out-of-spec inputs are rejected rather than misclassified. Repeat in each operating mode.`,
      answer: `Specify event ID, onset time with uncertainty, waveform window (channels, rate, filters, units, pre/post lengths), detector evidence and confidence, operating context, data-quality flags and validity checks; verify by replaying labelled streams through the real detector and measuring classification versus alignment error and rejection of out-of-spec inputs.`,
    },
  ],
}
