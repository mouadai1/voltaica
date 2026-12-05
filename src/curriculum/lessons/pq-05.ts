import type { WrittenLesson } from './index'

export const pq05: WrittenLesson = {
  id: 'pq-05',
  sections: [
    {
      stage: 'history',
      title: 'From expert rules to deep networks',
      blocks: [
        { kind: 'prose', text: `Once recorders began capturing thousands of disturbance waveforms in the 1990s, engineers could no longer inspect each one. Early automatic classifiers were **expert systems**: rules written by specialists ("RMS below 0.9 pu for more than half a cycle and recovering — dip; above 1.1 — swell"). They worked for clear cases and failed on the ambiguous ones.

From the mid-1990s, **wavelet transforms** combined with **neural networks** became a standard recipe in the research literature (a much-cited example being Santoso, Powers, Grady and Hofmann's work around 1996–2000), followed by the **S-transform** with decision trees, fuzzy systems, support vector machines and, from the 2010s, deep convolutional and recurrent networks applied directly to waveforms or images of their time–frequency transforms. Reported accuracies climbed towards 99–100 %.

Much of that work trained and tested on **synthetic** signals generated from parametric equations of each disturbance class (dips, swells, interruptions, harmonics, flicker, transients, notches and their combinations) — convenient, reproducible, and far easier than real data. Reviews in the late 2010s and 2020s increasingly pointed out the gap between such results and performance on measured disturbances, and called for real datasets, honest evaluation and physically interpretable models. This lesson follows that arc.` },
      ],
    },
    {
      stage: 'need',
      title: 'B3: deciding what it is',
      blocks: [
        { kind: 'prose', text: `After detection ([[pq-04|detectors]]) comes classification: is this a dip, a swell, an interruption, a transient, harmonic distortion, flicker — or a fault, a switching operation, a converter mode change? Classes may be defined by phenomenon (IEEE 1159) or by **cause** (fault type, equipment operation), and the second is usually what decision-making needs ([[pq-07|decision]]).

The classifier receives whatever the estimator and detector pass on — a waveform window, a set of features, a sequence of phasors — and must output a label (or several, [[pq-10|compound events]]) with a confidence. Its usefulness depends less on the algorithm than on **what information reaches it, what data trained it, and how honestly it was evaluated**.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Features, learners and data',
      blocks: [
        { kind: 'prose', text: `**Feature engineering.** Compute physically meaningful descriptors of a window:

- RMS statistics: minimum, maximum, duration below/above thresholds, recovery slope;
- phasor and sequence quantities: phase jump, negative- and zero-sequence magnitudes ([[ps-07|sequence components]]);
- spectral: THD, individual harmonics, interharmonics, high-frequency energy;
- time–frequency: wavelet energy per level, S-transform contours ([[pq-03|estimators]]);
- statistical: kurtosis, crest factor, entropy.

**Shallow learners** on features: decision trees and random forests (interpretable, robust), gradient-boosted trees, SVMs, k-nearest neighbours. Often strong with a few hundred well-chosen examples.

**Deep sequence models** on raw or lightly processed signals: 1-D CNNs for local shape, LSTM/GRU or attention for temporal structure, CNN–LSTM hybrids; 2-D CNNs on time–frequency images. Powerful with large, representative data; prone to overfitting without it ([[adv-08|machine learning]]).

**The data problem.**

- **Synthetic parametric data** (IEEE 1159-style equations with random parameters) — unlimited, perfectly labelled, but cleaner and more regular than reality.
- **Simulated network data** (fault and switching simulations in EMT models) — physically grounded, but only as realistic as the model ([[adv-06|simulation]]).
- **Measured data** — the real target, but scarce, imbalanced and imperfectly labelled.

**Overfitting and leakage:** many correlated windows from few events; random splits inflate results ([[adv-08|leakage]]).

**Physics-informed and explainable classifiers:** physical features or estimator outputs as inputs; rules or monotonic constraints; attention or saliency checked against physical expectations; prototype- or rule-based explanations operators can verify.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Learning to recognise birds from drawings',
      blocks: [
        { kind: 'prose', text: `Training a classifier on synthetic parametric disturbances is like learning to recognise birds from a children's picture book: every robin is perfectly red-breasted, every crow perfectly black, each alone against a white background. A student can reach 100 % on the book's quiz. Out in a real forest — birds half-hidden, in poor light, two species on one branch, a few you have never seen — performance collapses.

Real disturbances are partly hidden by noise and background distortion, overlap with each other, are shaped by the converters and transformers between source and sensor, and include phenomena outside the book. A useful classifier must have seen the forest, or at least have learned features that survive the move from book to forest — which is where physics helps: a negative-sequence voltage means unbalance whether the waveform is clean or noisy.

And a good naturalist says "I'm not sure" when unsure. A classifier forced to pick one label for every input will confidently mislabel what it has never seen.` },
      ],
    },
    {
      stage: 'physics',
      title: 'What makes features robust or fragile',
      blocks: [
        { kind: 'prose', text: `**Relative versus absolute features.** THD is relative to the fundamental: during a dip to 50 %, a constant 5 % background harmonic voltage becomes 10 % THD. A classifier may then "see" harmonic distortion that is really just the dip. Absolute harmonic voltages, or harmonics normalised to the pre-event fundamental, avoid this.

**Transformer and connection effects.** Delta–star transformers remove zero sequence and rotate phases; a single-phase-to-ground fault upstream can appear downstream as a two-phase dip ([[pq-01|dip types]]). Classifiers trained at one voltage level may not transfer to another.

**Converter shaping.** Inverters with current limits, fast controls and ride-through modes reshape currents (and, in weak grids, voltages) within milliseconds; fault signatures in converter-dominated microgrids differ from those in synchronous-machine grids.

**Window alignment.** Features depend on where the window sits relative to onset; detectors with variable delay present shifted windows; training should include such shifts ([[pq-09|interfaces]]).

**Sampling and bandwidth.** Features relying on high-frequency content vanish if the deployed sensor's bandwidth is lower than the training data's.

**Class definitions.** Overlapping or cause-based classes (a fault vs a motor start, both causing dips) need contextual features (current magnitudes, sequence currents, recovery shape) beyond voltage shape.

**Evaluation:** per-class recall and precision, macro-averaged F1, confusion matrices, performance by condition, and calibration (are 90 % confidences right 90 % of the time?).` },
      ],
    },
    {
      stage: 'principles',
      title: 'Classifier relations',
      blocks: [
        { kind: 'equation',
          tex: 'R_c = \\frac{C_{cc}}{\\sum_j C_{cj}}, \\quad P_c = \\frac{C_{cc}}{\\sum_i C_{ic}}, \\quad F_{1,c} = \\frac{2P_cR_c}{P_c + R_c}, \\quad \\text{macro-}F_1 = \\frac1K\\sum_c F_{1,c}',
          name: 'Per-class metrics from the confusion matrix',
          meaning: `Rows: true classes; columns: predicted. Macro-averaging weights all classes equally, exposing poor minority classes.`,
          symbols: [{ sym: 'C_{ij}', desc: 'count of class i predicted as j', unit: '—' }] },
        { kind: 'equation',
          tex: '\\text{THD}_{during} = \\frac{U_h}{U_{1,during}} = \\text{THD}_{before}\\,\\frac{U_{1,before}}{U_{1,during}}',
          name: 'Why THD rises during a dip',
          meaning: `A constant harmonic voltage divided by a smaller fundamental.`,
          symbols: [] },
        { kind: 'equation',
          tex: '\\text{ECE} = \\sum_b \\frac{n_b}{N}\\,|\\text{acc}(b) - \\text{conf}(b)|',
          name: 'Expected calibration error',
          meaning: `Average gap between predicted confidence and actual accuracy across confidence bins.`,
          symbols: [] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Reading a confusion matrix honestly',
      blocks: [
        { kind: 'example',
          title: 'Overall accuracy versus the class that matters',
          given: `A classifier is tested on measured events in three classes: single disturbances "dip" (100), "harmonic distortion" (100), and "dip with harmonics" — a compound event (50). Confusion matrix (rows true, columns predicted: dip, harmonics, compound): dip [95, 3, 2]; harmonics [10, 85, 5]; compound [4, 16, 30].`,
          find: `Overall accuracy; per-class recall, precision and F1; macro-F1; and what explains the compound class's errors.`,
          steps: [
            { text: `**Accuracy:** $(95 + 85 + 30)/250 = 84\\ \\%$.` },
            { text: `**Recall:** dip 0.95, harmonics 0.85, compound **0.60**. **Precision:** dip $95/109 = 0.87$, harmonics $85/104 = 0.82$, compound $30/37 = 0.81$.` },
            { text: `**F1:** dip 0.91, harmonics 0.83, compound **0.69**; macro-F1 **0.81**.` },
            { text: `**Errors.** 16 compound events labelled "harmonics" and 4 "dip": the classifier tends to name the dominant component and miss the other. Ten pure harmonic events were called "dip" — possibly short voltage depressions coinciding with harmonic bursts, or THD-based features confounded by the dip effect.` },
          ],
          answer: `84 % overall accuracy hides a 60 % recall on compound events — the class most typical of converter-dominated grids. Macro-F1 (0.81) and the per-class figures expose it.`,
          check: `A single-label classifier must choose one name for a dip-plus-harmonics event, so some errors are built into the problem definition; a multi-label formulation would let it output both ([[pq-10|compound events]]). On synthetic data this same architecture might report 99 %; the measured-data confusion matrix is the result to trust.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Classification in practice',
      blocks: [
        { kind: 'prose', text: `**PQ monitoring systems:** automatic event labelling for reports and complaint handling.

**Fault analysis:** fault type (LG, LL, LLG, LLL) and cause (vegetation, lightning, equipment failure) from relay and recorder data ([[ps-07|fault types]]).

**Microgrid fault diagnosis:** classifying AC- and DC-side faults and normal transients under varying modes, typically with CNN–LSTM/attention models on voltages and currents, increasingly combined with estimators and physics-based features ([[adv-07|FDD]]).

**Load and equipment identification:** non-intrusive load monitoring.

**Railway power supply:** classification of traction-supply disturbances (pantograph arcing, regenerative braking transients, harmonics resonance).

**Converter health:** distinguishing switch faults, sensor faults and grid disturbances.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Building classifiers that survive the field',
      blocks: [
        { kind: 'prose', text: `**Define classes by what the next block needs** — often cause and location, not waveform shape.

**Start with physically meaningful features and a shallow model** as a baseline.

**Train on the most realistic data available:** network simulations with domain randomisation plus measured events; use synthetic parametric data, if at all, only for pre-training.

**Split by event and by condition;** test on measured data and on unseen conditions.

**Report per-class and macro metrics, confusion matrices and calibration.**

**Allow "unknown" and multiple labels** where the physics demands it.

**Explain decisions** with features operators recognise; check that saliency maps highlight physically sensible parts of the signal.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What classification cannot settle',
      blocks: [
        { kind: 'prose', text: `**Ambiguity is real:** different causes can produce indistinguishable signals at one measurement point; more measurements (location, currents) are needed, not a better classifier.

**Unseen classes** are mislabelled with confidence unless out-of-distribution detection is built in.

**Synthetic success does not transfer automatically;** published accuracies on parametric datasets say little about field performance.

**Labels are uncertain:** even experts disagree on some measured events, and causes are often unknown.

**Classification without location or decision** has little operational value ([[pq-06|locators]], [[pq-07|decision]]).` },
      ],
    },
  ],

  quiz: [
    {
      id: 'q5q1', type: 'numeric',
      prompt: `A constant 4 % background 5th-harmonic voltage is present when a dip reduces the fundamental to 40 %. What THD (5th only) is computed during the dip, in per cent?`,
      answer: 10, unit: '%', tolerance: 0.01,
      solution: `$0.04/0.40 = 10\\ \\%$.`,
      hint: `THD is relative to the fundamental during the dip.`,
    },
    {
      id: 'q5q2', type: 'numeric',
      prompt: `Class F1 scores are 0.95, 0.90 and 0.50. What is the macro-F1?`,
      answer: 0.783, unit: '—', tolerance: 0.01,
      solution: `$(0.95 + 0.90 + 0.50)/3 = 0.783$.`,
      hint: `Average the class F1s.`,
    },
    {
      id: 'q5q3', type: 'mcq',
      prompt: `Why do classifiers trained only on synthetic parametric disturbances often perform worse on measured data?`,
      choices: [
        { text: `Synthetic signals are cleaner and more regular than real ones, lacking realistic noise, background distortion, overlaps, transformer and converter effects`, correct: true, why: 'Correct.' },
        { text: `Measured data have too few samples per cycle`, why: 'Not the main reason.' },
        { text: `Synthetic data are always mislabelled`, why: 'They are perfectly labelled — the problem is realism.' },
        { text: `Neural networks cannot process measured data`, why: 'They can.' },
      ],
      solution: `The distribution of real signals differs from the parametric equations: the classifier learns regularities that do not exist in the field.`,
    },
    {
      id: 'q5q4', type: 'mcq',
      prompt: `What does good calibration of a classifier mean?`,
      choices: [
        { text: `Predicted confidences match observed accuracies — of predictions made with 80 % confidence, about 80 % are correct`, correct: true, why: 'Correct.' },
        { text: `It has high accuracy`, why: 'Accuracy and calibration differ.' },
        { text: `Its inputs are in per unit`, why: 'Not the meaning.' },
        { text: `It was tested on a calibrated instrument`, why: 'Different sense.' },
      ],
      solution: `Calibration matters when decisions weigh probabilities ([[pq-07|decision]]); deep networks are often over-confident and need recalibration (e.g. temperature scaling).`,
    },
    {
      id: 'q5q5', type: 'mcq',
      prompt: `Which feature helps distinguish a single-phase-to-ground fault dip from a balanced three-phase dip?`,
      choices: [
        { text: `Negative- and zero-sequence voltage during the event`, correct: true, why: 'Correct.' },
        { text: `The minimum RMS alone`, why: 'Can be identical.' },
        { text: `The pre-event frequency`, why: 'Not discriminative.' },
        { text: `The event duration`, why: 'Both may last the same time.' },
      ],
      solution: `A balanced dip has only positive sequence; unbalanced faults produce negative (and, for earth faults, zero) sequence components — though zero sequence may be blocked by transformer connections ([[ps-07|sequence components]]).`,
    },
  ],

  problems: [
    {
      id: 'q5p1', level: 1,
      statement: `A voltage $u(t) = a(t)\\sqrt2\\sin\\omega t + 0.05\\sqrt2\\sin5\\omega t$ (pu) has $a = 1$ before and $a = 0.5$ during a dip. Compute the RMS and THD before and during the dip. Which feature would mislead a classifier, and how would you fix it?`,
      solution: `**Before:** RMS $= \\sqrt{1 + 0.0025} = 1.0012$; THD $= 5\\ \\%$.

**During:** RMS $= \\sqrt{0.25 + 0.0025} = 0.5025$; THD $= 0.05/0.5 = 10\\ \\%$.

THD doubles although the harmonic source is unchanged: a classifier could label the event "dip with harmonic distortion". **Fix:** use absolute harmonic voltages (0.05 pu throughout), or normalise harmonics to the pre-event fundamental, or include both and let the model see that $U_5$ is constant.`,
      answer: `RMS 1.001 → 0.503 pu; THD 5 % → 10 %. Relative THD misleads; use absolute harmonic voltage or normalise to the pre-event fundamental.`,
    },
    {
      id: 'q5p2', level: 2,
      statement: `A decision tree on three features — minimum RMS (pu), event duration (cycles), negative-sequence voltage (%) — must separate: balanced three-phase fault dips, single-phase fault dips, motor-start dips (balanced, slow recovery over seconds), and transformer energisation (unbalanced, slowly recovering, rich in 2nd harmonic). Propose a tree with at most four splits and note which classes would remain confused without one more feature.`,
      solution: `A plausible tree:

1. **Duration > 50 cycles (1 s)?** Yes → slow events: motor start or energisation; No → fault dips.
2. (Slow branch) **Negative sequence > 2 %?** Yes → transformer energisation; No → motor start.
3. (Fast branch) **Negative sequence > 5 %?** Yes → single-phase fault dip; No → three-phase fault dip.

Three splits. **Confusions:** short energisations or partially unbalanced motor starts (e.g. single-phase motors, unbalanced supply) may cross the negative-sequence boundary; long fault dips with delayed clearing may enter the slow branch. **Extra feature:** the 2nd-harmonic content of current (or voltage) during the event, characteristic of transformer inrush ([[ps-08|inrush]]), separates energisation robustly; the RMS recovery shape (step vs gradual) separates faults from motor starts.`,
      answer: `Split on duration, then negative sequence in each branch; adding 2nd-harmonic content and recovery shape resolves residual confusion between energisation, motor starts and slow-clearing faults.`,
    },
    {
      id: 'q5p3', level: 3,
      statement: `You have 300 measured microgrid events (6 classes, as few as 15 in the rarest) and unlimited EMT simulations. Propose a training and evaluation strategy that gives a credible estimate of field performance.`,
      solution: `**Training.**

1. Generate a large simulated dataset with **domain randomisation** (fault resistance, inception angle, location, load, irradiance, DER controls, operating mode) and realistic sensors (bandwidth, noise, quantisation) ([[adv-05|dataset generation]]).
2. Pre-train the classifier (with physics-informed inputs: per-unit, sequence components, estimator residuals) on simulations.
3. Fine-tune on part of the measured events, with class weights for the rare classes.

**Evaluation.**

- Split the 300 measured events **by event** with stratified **k-fold cross-validation** (e.g. 5 folds), because 300 is too few for a single fixed test set; keep a final small hold-out from a different time period or site if possible.
- Report per-class recall and precision with **confidence intervals** (with 15 rare events, recall estimates have ±20–25 % uncertainty), macro-F1, confusion matrices, calibration.
- Report simulation-only performance separately and compare: the gap quantifies the sim-to-real transfer.
- Test robustness: noise, missing channels, conditions not in fine-tuning.

**Honesty:** state that the field estimate rests on 300 events; avoid quoting simulated accuracy as the headline.`,
      answer: `Pre-train on domain-randomised simulations with physics-informed inputs, fine-tune on measured events, evaluate by event-grouped stratified cross-validation on measured data with per-class intervals and calibration, and report the sim-to-real gap.`,
    },
  ],
}
