import type { WrittenLesson } from './index'

export const adv07: WrittenLesson = {
  id: 'adv-07',
  sections: [
    {
      stage: 'history',
      title: 'From alarms to residuals',
      blocks: [
        { kind: 'prose', text: `Protection relays were the first automatic fault detectors in electrical engineering: an overcurrent or differential relay compares a measurement with a threshold or with another measurement and decides "fault" ([[ps-08|protection]]). But they detect only gross faults, and only those they were designed for.

**Statistical change detection** came from quality control. **Ewan Page** introduced the **cumulative sum (CUSUM)** test in 1954; **Abraham Wald's** sequential analysis (1940s) and later work by **Gary Lorden** (1971) showed CUSUM to be optimal for detecting a change in mean quickly for a given false-alarm rate.

**Model-based fault detection** arose with state-space control. In 1971 **Richard Beard** at MIT, and **Harold Jones** (1973), designed observers whose output errors — **residuals** — pointed in distinct directions for different faults, enabling not just detection but **isolation**. **Alan Willsky's** 1976 survey shaped the field; **Rolf Isermann** (parameter estimation methods), **Paul Frank** (observer-based methods, 1990), **Janos Gertler** (parity relations) and **Michèle Basseville and Igor Nikiforov** (*Detection of Abrupt Changes*, 1993) consolidated it. The IFAC SAFEPROCESS community standardised the vocabulary in the 1990s: *fault detection, isolation and identification*.

Signal-based methods grew alongside: vibration and current spectra for machines (motor current signature analysis from the 1980s), dissolved-gas analysis for transformers, wavelets for transients. From the 2010s, **data-driven** methods — and deep learning in particular — took a large share of research, especially for systems such as hybrid microgrids, where models are complex and controllers shape fault signatures ([[adv-08|machine learning]]).` },
      ],
    },
    {
      stage: 'need',
      title: 'Knowing something is wrong, what, and how badly',
      blocks: [
        { kind: 'prose', text: `A **fault** is an unpermitted deviation of a characteristic property of a system — a short circuit, a sensor drifting, a converter switch failing open, a battery cell degrading, a PV string shaded or disconnected. It may not yet be a **failure** (loss of function), but it can become one.

**Fault detection and diagnosis** (FDD) answers three questions:

- **Detection:** is there a fault? When did it start?
- **Isolation:** which component, which location, which type?
- **Identification:** how big is it, and how is it evolving?

In power systems and microgrids this supports protection (fast, decisive), operation (reconfiguration, fault-tolerant control) and maintenance (finding incipient faults before they fail, [[adv-10|predictive maintenance]]). The difficulty is always the same: distinguishing faults from normal variation — load changes, switching events, noise, model errors — quickly, with few false alarms and few missed faults.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Three families of method',
      blocks: [
        { kind: 'prose', text: `**1. Model-based (analytical redundancy).** Compare measurements with what a model predicts; the difference is a **residual**, ideally zero (plus noise) when healthy and non-zero under faults.

- **Observers / Kalman filters** ([[adv-02|state space]]): residual $r = y - \\hat y$ from the model's estimate.
- **Parity relations:** algebraic consistency checks among measurements over a time window.
- **Parameter estimation:** estimate physical parameters online (resistance, inductance, efficiency); faults appear as parameter changes.
- **Structured residuals** for isolation: design a set of residuals each sensitive to some faults and insensitive to others; the pattern of firing residuals (a **fault signature table**) identifies the fault.

**2. Signal-based.** Extract features from measured signals without an explicit system model: RMS, sequence components ([[ps-07|symmetrical components]]), harmonics and spectra (FFT), time–frequency methods (short-time Fourier, wavelets), statistical features (kurtosis, crest factor). Example: a broken rotor bar in an induction motor produces stator-current sidebands at $(1 \\pm 2s)f$.

**3. Data-driven (knowledge-based).** Learn the mapping from features or raw signals to fault classes from labelled data: decision trees, support vector machines, neural networks — CNNs for spatial or spectral patterns, recurrent or attention-based models for temporal ones ([[adv-08|machine learning]]); or learn normal behaviour only and flag anomalies (PCA, autoencoders).

**Hybrids** combine them: physics-based residuals or estimated states as inputs to learned classifiers, which tends to need less data and generalise better.

**Decision:** a residual or score is compared with a **threshold**; sequential tests like CUSUM accumulate evidence over time to detect small faults reliably. Performance is measured by **false-alarm rate**, **missed-detection rate**, **detection delay**, and for classifiers the **confusion matrix**.` },
        { kind: 'sim', sim: 'fault-lab', title: 'Residual-based fault detection', caption: 'A Kalman-gain observer produces a residual; a fixed threshold or a CUSUM test decides when a fault has occurred. A sensor bias or actuator degradation begins at 12 s.', task: 'With a sensor bias of 1.5σ, try thresholds of 3 and 4.5: count false alarms and note whether the fault is caught. Look at the residual after 12 s: why does it shrink? Then switch to CUSUM and find a threshold with no false alarms that still detects the fault, for all three noise realisations.' },
      ],
    },
    {
      stage: 'intuition',
      title: 'A detective weighing evidence',
      blocks: [
        { kind: 'prose', text: `A residual is the difference between what you expected and what you saw. One surprising reading proves little — noise produces surprises; a threshold set too low cries wolf, one set too high misses the wolf. A detective who weighs evidence over time (CUSUM) can catch a small, persistent anomaly that no single observation would reveal, at the cost of a little delay.

Observers have a subtle habit: they are built to follow the measurements. A sensor that suddenly reads high pulls the observer's estimate up too, and the residual — large at first — shrinks as the observer "believes" the faulty sensor. The fault is still there; the evidence fades. Detection must happen in the transient, or the observer must be designed (or a residual chosen) so that the fault's effect persists.

Isolation is a matter of distinct fingerprints: if a current-sensor fault disturbs residuals 1 and 2 but not 3, while a switch fault disturbs 2 and 3 but not 1, the pattern tells them apart. Two faults with the same fingerprint cannot be distinguished by those residuals, however clever the classifier.` },
      ],
    },
    {
      stage: 'physics',
      title: 'What makes diagnosis hard in power systems',
      blocks: [
        { kind: 'prose', text: `**Noise and thresholds.** For a Gaussian residual with standard deviation $\\sigma_r$, a two-sided threshold $h\\sigma_r$ has false-alarm probability $2Q(h)$ per sample: 0.27 % at $h = 3$. Sampling at 100 Hz, that is roughly one false alarm every 4 seconds. One false alarm per hour at 100 Hz requires $h \\approx 4.7$. The threshold must be set by the acceptable false-alarm *rate*, not by an arbitrary "3σ".

**Robustness.** Model errors, unmeasured disturbances and operating-point changes also produce residuals. Robust residual design decouples them (unknown-input observers), and adaptive thresholds widen with operating conditions.

**Fault absorption.** Closed-loop observers and controllers compensate faults: a sensor bias leaks into the estimate; a controller hides an actuator fault by working harder. Residuals then decay to a fraction of the fault — for a scalar observer with pole $a(1-L)$, a constant sensor bias $f$ leaves a steady residual of $f(1-a)/(1 - a + aL)$.

**Converter-dominated systems.** In microgrids and hybrid AC/DC systems, converter current limits make fault currents small and similar to overloads; control loops reshape fault transients within milliseconds; DC faults evolve in microseconds; and the same signature can come from a fault, a load step or a control mode change. Different operating modes (grid-connected or islanded, irradiance, load) change everything.

**High-impedance and incipient faults** produce changes comparable to noise; they need sensitive, sequential, often data-driven detection.

**Data issues.** Faults are rare: datasets are imbalanced, labelled field data are scarce, and simulation data inherit model simplifications ([[adv-05|dataset generation]]).` },
      ],
    },
    {
      stage: 'principles',
      title: 'FDD relations',
      blocks: [
        { kind: 'equation',
          tex: 'r_k = y_k - C\\hat x_k^-, \\qquad \\text{alarm if } |r_k| > h\\,\\sigma_r',
          name: 'Observer residual and threshold test',
          meaning: `Two-sided false-alarm probability per sample $2Q(h)$ for Gaussian residuals.`,
          symbols: [{ sym: '\\sigma_r', desc: 'residual standard deviation (fault-free)', unit: 'as y' }] },
        { kind: 'equation',
          tex: 'g_k^+ = \\max(0,\\ g_{k-1}^+ + z_k - \\nu), \\qquad \\text{alarm if } g_k^+ > h',
          name: 'CUSUM test (Page)',
          meaning: `Accumulates normalised residual $z_k = r_k/\\sigma_r$ above a drift $\\nu$ (typically half the shift to detect); a mirror statistic detects negative shifts.`,
          symbols: [{ sym: '\\nu', desc: 'drift (allowance)', unit: 'σ' }] },
        { kind: 'equation',
          tex: '\\bar r_{ss} = f\\,\\frac{1 - a}{1 - a + aL}',
          name: 'Steady residual for a sensor bias (scalar observer)',
          meaning: `With plant pole $a$ and observer gain $L$: the faster the observer, the more of the bias it absorbs.`,
          symbols: [{ sym: 'f', desc: 'sensor bias', unit: 'as y' }] },
        { kind: 'equation',
          tex: '\\text{Precision} = \\frac{TP}{TP + FP}, \\quad \\text{Recall} = \\frac{TP}{TP + FN}, \\quad F_1 = \\frac{2PR}{P + R}',
          name: 'Classifier metrics',
          meaning: `From the confusion matrix; accuracy alone misleads with imbalanced data.`,
          symbols: [] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Setting a threshold and losing a fault',
      blocks: [
        { kind: 'example',
          title: 'False-alarm rate, detection probability and observer absorption',
          given: `The fault lab's system: plant pole $a = 0.95$, observer gain $L = 0.148$, residual sampled at 100 Hz with $\\sigma_r$ estimated as 0.056. A sensor bias of 0.075 (1.5 times the measurement noise) appears.`,
          find: `The false-alarm rate at $h = 3$; the threshold for one false alarm per hour; the initial and steady-state residual mean in units of $\\sigma_r$; whether a fixed threshold at that level detects the fault.`,
          steps: [
            { text: `**At h = 3:**`, tex: '2Q(3) = 0.0027 \\;\\Rightarrow\\; 0.27\\ \\text{false alarms per second at 100 Hz}' },
            { text: `**One per hour:** per-sample probability $1/(3600 \\times 100) = 2.8\\times10^{-6}$:`, tex: '2Q(h) = 2.8\\times10^{-6} \\;\\Rightarrow\\; h = 4.69' },
            { text: `**Initial residual jump:**`, tex: '\\frac{0.075}{0.056} = 1.33\\,\\sigma_r' },
            { text: `**Steady residual:**`, tex: '1.33 \\times \\frac{0.05}{0.05 + 0.95 \\times 0.148} = 1.33 \\times 0.263 = 0.35\\,\\sigma_r' },
            { text: `**Detection at h = 4.69** needs a noise excursion of $4.69 - 1.33 = 3.36\\sigma_r$ during the transient (probability $3.9\\times10^{-4}$ per sample), and then $4.69 - 0.35$ once the observer has absorbed the bias: practically never.` },
          ],
          answer: `A "3σ" threshold gives about one false alarm every 4 seconds. The threshold for one per hour, h ≈ 4.7, misses this fault: its residual starts at only 1.33σ and decays to 0.35σ as the observer absorbs the bias. A sequential test (CUSUM) accumulating the small persistent shift, or a residual designed not to absorb sensor faults, is needed.`,
          check: `In the lab, a threshold of 4.5 misses the fault for all three noise realisations, while a threshold of 3 catches it with delays from 0.05 to 5 s — and occasional false alarms. CUSUM with h = 8 detects it in 0.6–4.7 s without false alarms in the window. The general lesson: small faults require accumulating evidence, and closed-loop estimators can hide the faults they are meant to reveal.` },
      ],
    },
    {
      stage: 'applications',
      title: 'FDD in electrical engineering',
      blocks: [
        { kind: 'prose', text: `**Protection** is real-time fault detection and isolation with hard thresholds ([[ps-08|protection]]).

**Rotating machines:** motor current signature analysis (broken bars, eccentricity, bearing faults), vibration, partial discharge, insulation resistance ([[mach-08|machine protection]]).

**Transformers:** dissolved-gas analysis (Duval triangle), frequency response analysis, thermal models.

**Power converters:** open-switch and short-circuit detection from phase currents, DC-link capacitor ageing from ESR estimation.

**PV systems:** detecting string disconnections, shading, degradation and arc faults by comparing measured with expected I–V or power ([[ren-02|I–V curves]]).

**Batteries:** sensor faults, internal short circuits and abnormal ageing from model residuals ([[ren-06|batteries]]).

**Microgrids and hybrid AC/DC systems:** fault detection, classification and location under varying modes and converter control, increasingly with deep-learning classifiers on voltage and current waveforms, often combined with model-based estimators ([[ren-09|microgrid control]]).

**Railway signalling and traction supply:** track-circuit and point-machine diagnostics, catenary and substation monitoring.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing an FDD system',
      blocks: [
        { kind: 'prose', text: `**List the faults** to detect (a fault tree or FMEA helps), with their consequences and required detection times.

**Choose measurements** that make each fault observable and distinguishable; check the fault signature table for identical columns.

**Design residuals or features** robust to normal disturbances; test with realistic operating-point changes, noise and model errors.

**Set thresholds from false-alarm budgets,** then measure detection delays and missed-detection rates; consider sequential tests for small faults.

**Validate on independent data** — different operating conditions, noise and, ideally, real measurements — with metrics appropriate for imbalanced classes.

**Report honestly:** confusion matrices, per-class recall, false-alarm rates per hour, detection delay distributions, and performance outside the training conditions.

**Integrate with action:** what does the operator or protection do after a diagnosis? A diagnosis nobody acts on is wasted.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What FDD cannot promise',
      blocks: [
        { kind: 'prose', text: `**Trade-offs are unavoidable:** sensitivity versus false alarms versus delay; no method escapes them, only shifts them.

**Unforeseen faults** — not modelled, not in the training data — may be missed or misclassified with high confidence.

**Indistinguishable faults:** if two faults produce the same signatures in the available measurements, no algorithm can isolate them; more or different sensors are needed.

**Data-driven methods depend on data quality;** high accuracy on simulated test sets often overstates field performance ([[adv-08|machine learning]]).

**Explainability and trust:** operators need to know why an alarm was raised before acting on it, especially for protection-related decisions.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'a7q1', type: 'mcq',
      prompt: `What distinguishes fault isolation from fault detection?`,
      choices: [
        { text: `Detection decides whether a fault exists; isolation determines which component or type of fault it is`, correct: true, why: 'Correct; identification then estimates size and evolution.' },
        { text: `Isolation means disconnecting the faulty part`, why: 'In FDD terminology, isolation is diagnostic, not switching.' },
        { text: `They are the same`, why: 'They are distinct stages.' },
        { text: `Isolation estimates fault size`, why: 'That is identification.' },
      ],
      solution: `FDD distinguishes detection (is there a fault, and when), isolation (where and what), and identification (how large and how it evolves). Note that in protection, "isolation" also means disconnecting — context matters.`,
    },
    {
      id: 'a7q2', type: 'numeric',
      prompt: `A Gaussian residual is tested every 10 ms with a two-sided 3σ threshold. How many false alarms per minute should you expect?`,
      answer: 16.2, unit: '/min', tolerance: 0.02,
      solution: `$2Q(3) = 0.0027$ per sample; 6000 samples per minute → $0.0027 \\times 6000 = 16.2$ false alarms per minute.`,
      hint: `Per-sample probability times samples per minute.`,
    },
    {
      id: 'a7q3', type: 'numeric',
      prompt: `An induction motor runs at 3 % slip on a 50 Hz supply. At what lower and upper frequencies would broken-rotor-bar sidebands appear in the stator current? Enter the lower one, in Hz.`,
      answer: 47, unit: 'Hz', tolerance: 0.01,
      solution: `$(1 \\pm 2s)f = (1 \\pm 0.06) \\times 50 = 47$ and 53 Hz.`,
      hint: `(1 ± 2s)f.`,
    },
    {
      id: 'a7q4', type: 'mcq',
      prompt: `Why can an observer-based residual shrink while a sensor fault persists?`,
      choices: [
        { text: `The observer's correction term pulls its estimate towards the faulty measurement, absorbing part of the bias`, correct: true, why: 'Correct.' },
        { text: `The fault disappears`, why: 'It persists.' },
        { text: `Noise cancels the fault`, why: 'Noise has zero mean.' },
        { text: `The threshold rises automatically`, why: 'Not with a fixed threshold.' },
      ],
      solution: `An observer is designed to track measurements. A constant sensor bias drives its estimate towards the biased value; the residual decays to a fraction of the bias determined by the observer gain. Faster observers absorb more.`,
    },
    {
      id: 'a7q5', type: 'mcq',
      prompt: `A classifier achieves 98 % accuracy on a dataset with 2 % faults. Why might it be useless?`,
      choices: [
        { text: `Predicting "no fault" always also scores 98 %; recall on faults and false-alarm rate must be checked`, correct: true, why: 'Correct.' },
        { text: `98 % is too high to be real`, why: 'It can be real but meaningless.' },
        { text: `Accuracy should be 100 %`, why: 'Not achievable in general.' },
        { text: `Because faults are always 50 % of data`, why: 'Faults are rare in practice.' },
      ],
      solution: `With imbalanced classes, accuracy is dominated by the majority class. Use per-class recall, precision, F1, the confusion matrix, and false-alarm rates per unit time.`,
    },
  ],

  problems: [
    {
      id: 'a7p1', level: 1,
      statement: `A fault classifier is tested on 1000 events: 200 faults, of which 190 are detected; 800 normal events, of which 24 are flagged as faults. Compute recall, precision, false-alarm rate and F1.`,
      solution: `TP = 190, FN = 10, FP = 24, TN = 776.

$$\\text{Recall} = \\frac{190}{200} = 95\\ \\%, \\quad \\text{Precision} = \\frac{190}{214} = 88.8\\ \\%, \\quad \\text{FAR} = \\frac{24}{800} = 3\\ \\%$$

$$F_1 = \\frac{2 \\times 0.888 \\times 0.95}{0.888 + 0.95} = 0.918$$

Accuracy is $(190 + 776)/1000 = 96.6$ %. A 3 % false-alarm rate on normal *events* may be acceptable or terrible depending on how many normal events occur per day.`,
      answer: `Recall 95 %, precision 88.8 %, FAR 3 %, F1 ≈ 0.92 (accuracy 96.6 %).`,
    },
    {
      id: 'a7p2', level: 2,
      statement: `A DC–DC converter has three residuals: $r_1$ from the input-current observer, $r_2$ from the output-voltage observer, $r_3$ from a power-balance check. Faults: F1 input current sensor bias affects $r_1$ and $r_3$; F2 output voltage sensor bias affects $r_2$ and $r_3$; F3 switch open-circuit affects $r_1$ and $r_2$; F4 capacitor degradation affects $r_2$ only. Build the signature table. Are all faults isolable? Which single residual failure would make isolation impossible?`,
      solution: `**Signature table** (1 = residual fires):

| | r1 | r2 | r3 |
|---|---|---|---|
| F1 | 1 | 0 | 1 |
| F2 | 0 | 1 | 1 |
| F3 | 1 | 1 | 0 |
| F4 | 0 | 1 | 0 |

All four columns (signatures) are distinct: **all faults are isolable**.

**Vulnerability.** If $r_3$ is lost, the signatures become F1 = (1,0), F2 = (0,1), F3 = (1,1), F4 = (0,1): **F2 and F4 become indistinguishable**. If $r_1$ is lost: F1 = (0,1), F2 = (1,1), F3 = (1,0), F4 = (1,0): F3 and F4 merge. If $r_2$ is lost: F2 = (0,1), F4 = (0,0) — F4 becomes undetectable. Every residual matters; $r_2$ is critical for detecting F4 at all.`,
      answer: `All four faults have distinct signatures; losing r3 merges F2 and F4, losing r1 merges F3 and F4, and losing r2 makes F4 undetectable.`,
    },
    {
      id: 'a7p3', level: 3,
      statement: `For the scalar observer of the worked example (a = 0.95), compare observer gains L = 0.05 and L = 0.5: steady-state residual fraction for a sensor bias, and the residual noise level (qualitatively). What design conflict does this reveal, and how is it resolved in practice?`,
      solution: `**Steady residual fraction** $(1 - a)/(1 - a + aL)$:

L = 0.05: $0.05/(0.05 + 0.0475) = 0.513$ — half the bias remains visible.

L = 0.5: $0.05/(0.05 + 0.475) = 0.095$ — only 10 % remains.

**Noise.** A slow observer (small L) relies on the model and filters measurement noise, but its estimate converges slowly and is sensitive to model errors and process noise (residual variance dominated by state uncertainty). A fast observer tracks measurements closely: its residual is closer to raw measurement noise but it absorbs sensor faults.

**Conflict.** Good state estimation (follow the measurements) and good fault detection (do not explain away anomalies) pull in opposite directions.

**Resolutions:** separate estimators for control and for diagnosis; banks of observers each driven by a subset of sensors (the dedicated or generalised observer schemes), so that a faulty sensor cannot corrupt the residuals sensitive to it; open-loop model residuals over short windows; sequential tests (CUSUM, GLR) on the decaying residual; or data-driven classifiers that use the transient shape of the residual rather than its steady value.`,
      answer: `L = 0.05 keeps ≈ 51 % of the bias in the residual; L = 0.5 keeps ≈ 10 %. Estimation and detection conflict; dedicated observer banks, separate diagnostic estimators and sequential tests resolve it.`,
    },
  ],
}
