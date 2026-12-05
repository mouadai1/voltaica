import type { WrittenLesson } from './index'

export const pq04: WrittenLesson = {
  id: 'pq-04',
  sections: [
    {
      stage: 'history',
      title: 'Triggers, tests and learned detectors',
      blocks: [
        { kind: 'prose', text: `The first power-quality "detectors" were triggers on disturbance recorders: start recording when the RMS leaves a band, or when the waveform differs from the previous cycle by more than a set amount. Instruments of the 1980s and 90s, such as Dranetz's disturbance analysers, popularised both RMS and waveform-shape triggers, and **IEC 61000-4-30** later standardised RMS-based dip, swell and interruption detection with thresholds and hysteresis ([[pq-02|measurement]]).

In parallel, signal-processing research applied **statistical change detection** — CUSUM (Page, 1954), generalised likelihood ratio tests (Willsky and Jones, 1976), Basseville and Nikiforov's framework (1993) — to detect changes in electrical signals with controlled false-alarm rates ([[adv-07|fault detection]]). From the 2000s, wavelet-based detectors exploited the sharp time localisation of transform coefficients at disturbance onsets, and from the 2010s learned detectors — anomaly detectors and neural networks — were trained on recorded and simulated data.

The evaluation of detectors matured more slowly. Signal-detection theory had long used the **receiver operating characteristic** (ROC), from radar in the 1940s and psychophysics in the 1950s; in power-quality and fault-detection studies, though, results were often reported as a single accuracy on sample-level labels — a measure that can make a useless detector look excellent. This lesson is as much about measuring detectors honestly as about building them.` },
      ],
    },
    {
      stage: 'need',
      title: 'B2: deciding that something is wrong',
      blocks: [
        { kind: 'prose', text: `Detection is the gate of the diagnostic chain: everything downstream — classification, location, decision, action — runs only when it opens ([[pq-01|the chain]]). A detector must:

- **open quickly** after a real disturbance begins (latency);
- **stay closed** during normal variation: load changes, switching, noise, harmonics, frequency drift (false alarms);
- **mark the start and end** accurately enough for the next block to see the right data window;
- **report confidence**, so the decision block can weigh it.

A detector that triggers too readily floods classifiers and operators with non-events; one that is too strict lets incipient or small disturbances pass. And an impressive figure on a test set may hide a detector that is late, that splits one event into many, or that never fires on the cases that matter.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Four kinds of detector',
      blocks: [
        { kind: 'prose', text: `**1. Threshold triggers on estimated quantities.** RMS below 90 % (dip), above 110 % (swell), THD above a limit, frequency outside a band. Simple and standardised; latency set by the estimator's window ([[pq-03|estimators]]). **Hysteresis** (start at 90 %, end at 92 %) prevents chatter when a value hovers near the threshold.

**2. Waveform-shape (cycle-to-cycle) triggers.** Compare each sample with the corresponding sample one cycle earlier, $d_n = x_n - x_{n-N}$; trigger when $|d_n|$ exceeds a threshold. Very fast (sub-millisecond for large changes) and sensitive to transients and phase jumps that RMS misses — but also to harmless load changes and harmonic fluctuations.

**3. Statistical change detectors.** Model the residual (from an estimator or observer) as noise when healthy; detect changes with fixed-threshold, CUSUM or GLR tests, choosing thresholds from a false-alarm budget ([[adv-07|residuals and CUSUM]]). Wavelet-coefficient detectors are a variant: thresholds on fine-scale coefficients that spike at onsets.

**4. Learned detectors.** Anomaly detectors trained on normal data (autoencoders, one-class models) flag inputs they reconstruct poorly; supervised detectors are trained on labelled normal/disturbed windows ([[adv-08|machine learning]]).

**Evaluation.**

- **Event-level metrics:** match detected events with true events (within a tolerance); count true positives, missed events and false events; report **precision**, **recall** and false events per unit time.
- **Detection delay** distribution, not just its mean.
- **ROC curve:** recall versus false-alarm rate as the threshold varies; the **area under the curve** summarises it, but the operating point is what matters.
- **Segmentation quality:** whether one event is reported once, and with what start and end errors.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A smoke alarm in a kitchen',
      blocks: [
        { kind: 'prose', text: `A smoke alarm in a kitchen faces the detector's dilemma. Too sensitive, and it shrieks at every piece of toast — soon someone removes the battery, and the real fire goes unnoticed. Too insensitive, and it sounds only when the room is already full of smoke.

Its quality is not "how often is it right?" — most of the time there is no fire and doing nothing is right, so even a dead alarm is "right" almost all the time. What matters is: does it sound for every fire (recall), how often does it sound for toast (false alarms per week), and how fast does it sound (delay)?

Hysteresis is the alarm waiting until the smoke clears properly before going quiet, rather than beeping on and off as a wisp drifts past. A waveform-shape trigger is an alarm that also reacts to sudden heat: much faster for flash fires, but set off by opening the oven.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Latency, noise and what fools detectors',
      blocks: [
        { kind: 'prose', text: `**Latency floors.** An RMS detector with a one-cycle window, refreshed every half cycle, cannot report before about a quarter to a full cycle after onset ([[pq-02|dip bench]]). A cycle-to-cycle trigger can fire within a fraction of a millisecond for large changes, but its delay depends on point-on-wave: a change that begins at a voltage zero produces a small difference at first.

**Noise and thresholds.** A Gaussian difference signal with standard deviation σ exceeds $h\\sigma$ with probability $2Q(h)$ per sample; at kilohertz sampling rates, thresholds must be many σ to keep false alarms rare.

**Chatter.** An RMS value hovering just above a threshold with noise will cross it repeatedly; hysteresis or minimum-duration rules merge these into one event.

**Confounders.** Load switching, motor starts, transformer energisation, capacitor switching, tap changes and converter control actions all change waveforms. Whether they are "events" depends on the purpose: for a PQ survey a motor-start dip is an event; for a fault detector it is a false alarm. The detector's specification must say which.

**Class imbalance.** Disturbances occupy a tiny fraction of time. Sample-level accuracy is dominated by normal samples: a detector that never fires can score above 99 %.

**Non-stationarity.** Normal behaviour itself changes (seasonal load, new DER), so fixed thresholds and learned detectors drift; adaptive baselines are needed.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Detector relations',
      blocks: [
        { kind: 'equation',
          tex: 'd_n = x_n - x_{n-N}, \\qquad \\text{trigger if } |d_n| > \\delta',
          name: 'Cycle-to-cycle waveform trigger',
          meaning: `N samples per cycle; δ set above the noise and normal cycle-to-cycle variation.`,
          symbols: [{ sym: '\\delta', desc: 'waveform threshold', unit: 'pu' }] },
        { kind: 'equation',
          tex: '\\text{start: } U < U_{th}; \\quad \\text{end: } U > U_{th} + U_{hys}',
          name: 'Threshold with hysteresis',
          meaning: `IEC practice for dips: 90 % start, 92 % end (2 % hysteresis).`,
          symbols: [] },
        { kind: 'equation',
          tex: '\\text{Precision} = \\frac{TP_e}{TP_e + FP_e}, \\quad \\text{Recall} = \\frac{TP_e}{TP_e + FN_e}, \\quad \\text{FAR} = \\frac{FP_e}{T_{obs}}',
          name: 'Event-level metrics',
          meaning: `Counted on matched events, not samples; false-alarm rate per unit observation time.`,
          symbols: [{ sym: 'T_{obs}', desc: 'observation time', unit: 'h' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Two triggers on the same dip',
      blocks: [
        { kind: 'example',
          title: 'Waveform trigger, RMS trigger and an honest score',
          given: `A dip to 60 % begins at a voltage zero crossing. Sampling noise σ = 0.005 pu per sample. A cycle-to-cycle trigger uses δ = 0.1 pu; the RMS trigger is the IEC half-cycle method. Over a test week, 50 true events occurred; a learned detector reported 60 events, of which 45 matched true ones.`,
          find: `The waveform trigger's delay and its threshold in units of the difference-signal noise; the RMS trigger's delay; the event-level precision, recall and F1 of the learned detector.`,
          steps: [
            { text: `**Waveform trigger.** After onset, $|d_n| = 0.4\\sqrt2\\,|\\sin\\omega t|$; it exceeds 0.1 when $\\sin\\omega t > 0.177$:`, tex: '\\omega t = 10.2° \\;\\Rightarrow\\; t = \\frac{10.2}{360} \\times 20\\ \\text{ms} = 0.57\\ \\text{ms}' },
            { text: `**Threshold in σ:** $d_n$ has noise $\\sqrt2 \\times 0.005 = 0.0071$ pu, so δ = **14σ** — false alarms from noise alone are negligible.` },
            { text: `**RMS trigger:** the first half-cycle update with enough dip content in its one-cycle window — about **10 ms** after onset here ([[pq-02|dip bench]]).` },
            { text: `**Learned detector:** $TP = 45$, $FP = 15$, $FN = 5$:`, tex: 'P = \\frac{45}{60} = 0.75, \\quad R = \\frac{45}{50} = 0.90, \\quad F_1 = \\frac{2(0.75)(0.9)}{1.65} = 0.82' },
          ],
          answer: `The waveform trigger fires in about 0.6 ms (from a zero-crossing start; faster from a peak), the RMS trigger in about 10 ms. The learned detector finds 90 % of events but a quarter of its alarms are false — about 15 false events a week — with F1 = 0.82.`,
          check: `Scored on samples instead (events occupying, say, 0.5 % of the week's samples), the same learned detector could report "99.5 % accuracy" — and so would a detector that never fired. Event-level precision, recall and false events per week are the honest description. The waveform trigger's speed comes with sensitivity to every normal load step of more than 0.1 pu instantaneous change; its false-event rate must be measured on real data, not inferred from noise alone.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Detectors in use',
      blocks: [
        { kind: 'prose', text: `**PQ analysers and recorders:** RMS and waveform triggers starting waveform captures ([[pq-02|measurement]]).

**Protection:** overcurrent, undervoltage, differential and rate-of-change elements are detectors with hard thresholds and fixed latencies ([[ps-08|protection]]).

**Converter controls:** fault ride-through entry detection — usually voltage-based, within a cycle ([[pe-12|grid-connected converters]]).

**Microgrid fault detection:** residual- and learned detectors coping with small, converter-limited fault currents ([[ren-09|microgrid protection]]).

**Islanding detection:** RoCoF, vector shift, active methods ([[ps-12|anti-islanding]]).

**Condition monitoring:** anomaly detection on trends ([[adv-10|predictive maintenance]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing and evaluating detectors',
      blocks: [
        { kind: 'prose', text: `**Specify what counts as an event** for this purpose, and what latency and false-event rate are acceptable.

**Set thresholds from the estimator's error envelope and the false-alarm budget** ([[pq-03|estimators]]); add hysteresis and minimum durations.

**Evaluate at the event level** with explicit matching rules, and report false events per day or week, not per sample.

**Report delay distributions** (median, 95th percentile).

**Plot ROC or precision–recall curves** and state the chosen operating point.

**Test on confounders:** load steps, motor starts, energisations, capacitor switching, converter mode changes.

**Monitor in service:** false-alarm rates drift with changing networks.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What detection cannot do alone',
      blocks: [
        { kind: 'prose', text: `**It cannot be both instantaneous and immune to noise:** latency and false alarms trade off.

**It cannot know intent:** a deliberate switching event and a disturbance may look identical without context.

**It defines the data the rest of the chain sees:** late or mis-segmented detection passes the wrong window to classifiers and locators ([[pq-09|interfaces]]).

**Learned detectors inherit their training data:** unseen normal behaviour looks anomalous; unseen disturbances may look normal.

**Single scores mislead:** AUC, accuracy or F1 alone hide the operating point that will actually be used.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'q4q1', type: 'mcq',
      prompt: `Why is hysteresis used in dip detection?`,
      choices: [
        { text: `To avoid repeated start/end triggers (chatter) when the RMS hovers near the threshold`, correct: true, why: 'Correct.' },
        { text: `To make detection faster`, why: 'It affects only the end decision.' },
        { text: `To measure the residual voltage`, why: 'Not its purpose.' },
        { text: `To filter harmonics`, why: 'Not its purpose.' },
      ],
      solution: `With a single threshold, noise around 90 % would start and end events repeatedly. Requiring recovery above 92 % to end an event merges them into one.`,
    },
    {
      id: 'q4q2', type: 'numeric',
      prompt: `A detector finds 38 of 40 real events and raises 10 false events. What is its precision, in per cent?`,
      answer: 79.17, unit: '%', tolerance: 0.01,
      solution: `$38/(38 + 10) = 79.2\\ \\%$; recall $38/40 = 95\\ \\%$.`,
      hint: `TP/(TP + FP).`,
    },
    {
      id: 'q4q3', type: 'numeric',
      prompt: `A cycle-to-cycle trigger with δ = 0.2 pu watches a step to 50 % that starts at a zero crossing (peak 1.414 pu before). After how many milliseconds does it fire at 50 Hz?`,
      answer: 0.91, unit: 'ms', tolerance: 0.02,
      solution: `$|d| = 0.5\\sqrt2|\\sin\\omega t| > 0.2 \\Rightarrow \\sin\\omega t > 0.283 \\Rightarrow \\omega t = 16.4°$ → $16.4/360 \\times 20 = 0.91$ ms.`,
      hint: `Solve 0.5·√2·sin ωt = δ.`,
    },
    {
      id: 'q4q4', type: 'mcq',
      prompt: `A disturbance detector scores 99.6 % sample-level accuracy. What should you ask first?`,
      choices: [
        { text: `What fraction of samples are disturbances, and what are the event-level recall, precision and false events per unit time?`, correct: true, why: 'Correct.' },
        { text: `Which programming language was used?`, why: 'Irrelevant to validity.' },
        { text: `Nothing; 99.6 % is excellent`, why: 'It may equal a detector that never fires.' },
        { text: `How fast the computer was`, why: 'Not the first question.' },
      ],
      solution: `If disturbances occupy 0.4 % of samples, a detector that never fires also scores 99.6 %. Event-level metrics and false alarms per time reveal real performance.`,
    },
    {
      id: 'q4q5', type: 'mcq',
      prompt: `Which disturbance can a waveform-shape trigger catch that an RMS trigger may miss?`,
      choices: [
        { text: `A phase-angle jump with little change in RMS`, correct: true, why: 'Correct.' },
        { text: `A long interruption`, why: 'Both catch it.' },
        { text: `A slow voltage variation`, why: 'Neither is designed for slow variations.' },
        { text: `A 10-minute THD increase`, why: 'Handled by variation statistics.' },
      ],
      solution: `A phase jump changes the waveform relative to the previous cycle immediately, but leaves the RMS nearly unchanged ([[pq-02|dip bench]]).`,
    },
  ],

  problems: [
    {
      id: 'q4p1', level: 1,
      statement: `An RMS value fluctuates with noise σ = 0.3 % around a steady 90.5 % during a long, shallow sag. Without hysteresis (threshold 90 %), estimate the probability that each half-cycle update reads below 90 %, and the number of spurious start/end transitions per second. What does a 2 % hysteresis do?`,
      solution: `$P(U < 90\\ \\%) = \\Phi(-0.5/0.3) = \\Phi(-1.67) = 0.048$ per update. With 100 updates per second, about 4.8 updates per second fall below 90 %, each typically starting and ending an "event": roughly **5 spurious events per second**.

With hysteresis, once an event starts it ends only above 92 % — 1.5 % above the true value, 5σ away: essentially never by noise. The whole sag becomes **one** event (or none, if never started).`,
      answer: `≈ 4.8 % per update → about 5 spurious events per second; 2 % hysteresis merges them into one event.`,
    },
    {
      id: 'q4p2', level: 2,
      statement: `A detector's threshold is varied. At threshold A: recall 0.98, false events 40/week. At B: recall 0.93, 6/week. At C: recall 0.80, 0.5/week. The downstream classifier and operators can handle at most 10 false events per week, and missing events costs more than false ones. Which operating point, and why is reporting only the AUC insufficient?`,
      solution: `A exceeds the 10/week budget — rejected. B meets it (6/week) with recall 0.93. C has far fewer false events but misses 20 % of events — worse, since missed events cost more. **Choose B.**

The AUC averages performance over **all** thresholds, including regions (like A, or very strict ones) that would never be used. Two detectors with equal AUC can differ greatly at the operating point that satisfies the false-alarm budget. Report the curve and the chosen point.`,
      answer: `Choose B (recall 0.93, 6 false events/week): within budget with the highest recall. AUC hides performance at the operating point actually used.`,
    },
    {
      id: 'q4p3', level: 3,
      statement: `Design an event-level evaluation protocol for a detector of microgrid disturbances, including: the matching rule between detected and true events, how to treat one true event split into several detections, delay metrics, and the confounding events to include in the test set.`,
      solution: `**Matching rule.** A detection matches a true event if its start lies within a tolerance window $[t_0 - \\epsilon, t_0 + \\tau_{max}]$ (e.g. ε = 5 ms before onset, τ_max = 100 ms after). Each true event can be matched at most once (first detection); each detection at most once.

**Splits and merges.** Extra detections inside one true event's span are counted as **fragmentation** (reported separately) rather than ignored or counted as false events; one detection spanning two true events counts as one TP and one FN (merge), also reported.

**Delay.** For matched events, delay $= t_{detect} - t_0$; report median, 95th percentile and maximum; break down by event type and by point-on-wave.

**False events.** Detections matching no true event, reported per hour of normal operation.

**Confounders in the test set:** load and DER steps, motor starts, transformer energisation, capacitor switching, converter mode changes (grid-connected ↔ islanded), MPPT transients, battery charge/discharge changes, noise and sensor bandwidth effects — labelled as non-events (or as a separate class), and drawn from operating conditions not used for training.

**Reporting:** precision, recall, F1 at the chosen operating point; false events per hour; fragmentation rate; delay distribution; performance per condition (grid-connected/islanded, irradiance levels) ([[pq-09|interfaces]]).`,
      answer: `Match by start-time tolerance with one-to-one assignment; report fragmentation and merges separately; give delay distributions; count false events per hour; include realistic confounders from unseen operating conditions; report per-condition precision/recall/F1.`,
    },
  ],
}
