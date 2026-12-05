import type { WrittenLesson } from './index'

export const pq02: WrittenLesson = {
  id: 'pq-02',
  sections: [
    {
      stage: 'history',
      title: 'When two instruments disagreed',
      blocks: [
        { kind: 'prose', text: `Through the 1990s, power-quality analysers from different manufacturers connected to the same socket could report different dip counts, different flicker severities and different harmonic levels. Each used its own windows, update rates, filters and aggregation rules. In disputes between utilities and customers, the instrument — not the supply — often decided the outcome.

The **IEC 61000-4-30** standard, first published in 2003 and revised in 2008 and 2015, fixed this by defining *how* each parameter must be measured: the basic measurement window (10 cycles at 50 Hz, 12 at 60 Hz — about 200 ms), how values are aggregated (150 cycles ≈ 3 s, 10 minutes, 2 hours), how dips are detected (RMS over one cycle refreshed every half cycle), how time is synchronised, and how values affected by events are **flagged**. It defined **Class A** instruments for contractual and compliance use, whose results agree within stated uncertainty regardless of manufacturer, and **Class S** for surveys. Companion standards specify harmonics measurement (**IEC 61000-4-7**) and the flickermeter (**IEC 61000-4-15**).

**EN 50160** then supplied the limits against which those measurements are compared, and IEEE 1159 the North American practice. Together they turned power quality from argument into measurement.` },
      ],
    },
    {
      stage: 'need',
      title: 'From a waveform to a number someone will accept',
      blocks: [
        { kind: 'prose', text: `Every diagnostic decision rests on measurements. A detector cannot detect what the measurement chain has filtered away; a classifier cannot classify what the aggregation has averaged out ([[pq-09|the interfaces]]).

An engineer must know:

- what the **transducers** (VTs, CTs, sensors) pass and distort — especially at harmonic frequencies;
- how **sampling and windowing** turn a waveform into RMS, harmonic and frequency values;
- how **aggregation** compresses them for long-term statistics, and what is lost;
- how **events** are detected and characterised (start, end, residual voltage, duration);
- what the **uncertainty** of each result is;
- how the results map onto **compliance limits** and **equipment immunity curves**.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'The measurement chain',
      blocks: [
        { kind: 'prose', text: `**1. Transducers.** Voltage transformers, current transformers, Rogowski coils, resistive dividers. Inductive VTs are accurate to a few kHz; **capacitive voltage transformers** (CVTs), common at transmission level, can be badly wrong above a few hundred hertz and should not be used for harmonic measurements without correction.

**2. Anti-alias filtering and sampling.** Signals are low-pass filtered and sampled synchronously (locked to the measured frequency) so that windows contain whole cycles.

**3. Basic values.** For variations: RMS, harmonics (IEC 61000-4-7 groups), unbalance and frequency over a **10-cycle window** at 50 Hz (200 ms). Frequency is measured over 10 s.

**4. Event detection.** For dips, swells and interruptions: **$U_{rms(1/2)}$** — RMS over one cycle, refreshed every half cycle. A dip starts when $U_{rms(1/2)}$ falls below the threshold (e.g. 90 % of declared voltage) and ends when it rises above threshold plus hysteresis (e.g. 92 %). Residual voltage is the lowest $U_{rms(1/2)}$; duration is from start to end. In polyphase systems, the dip starts when the first phase crosses and ends when the last recovers.

**5. Aggregation.** 10-cycle values combined into 150-cycle (≈ 3 s), 10-minute and 2-hour values by **RMS of the values** (square root of the mean of squares). Values overlapping an event are flagged.

**6. Statistics and assessment.** Weekly percentiles against EN 50160 or contractual limits; events plotted on the **magnitude–duration map** against immunity curves (ITIC, SEMI F47).

**7. Time and uncertainty.** Class A requires time synchronisation (e.g. GPS) for comparison between sites, and specifies uncertainty (e.g. ±0.1 % of declared voltage for magnitude).` },
        { kind: 'sim', sim: 'dip-lab', title: 'Dip measurement bench', caption: 'Generate a dip, measure it with the IEC half-cycle RMS method, and place it on the magnitude–duration map against ITIC and SEMI F47.', task: 'With a 60 % dip, compare the measured and true durations for 100 ms and 10 ms. For the 10 ms dip, what residual voltage is reported? Then add a 30° phase jump with a 90 % residual: is the event detected at all?' },
      ],
    },
    {
      stage: 'intuition',
      title: 'Blurring by design',
      blocks: [
        { kind: 'prose', text: `Every RMS value is an average over a window, so every measurement blurs time. A one-cycle window means a dip cannot be resolved more finely than about a cycle: a dip lasting half a cycle appears shallower and longer than it was. Refreshing every half cycle means a dip's start and end are known only to within half a cycle. The result is a slightly smeared picture — but one that every Class A instrument smears in exactly the same way, which is what makes it useful for agreement and contracts.

Aggregation blurs further, deliberately. Ten-minute values are perfect for describing the harmonic climate over a week, and useless for seeing a two-second harmonic burst. Choosing the window is choosing which phenomena you are prepared to lose.

RMS also throws away phase. A dip with a large **phase-angle jump** but little magnitude change can upset converters and PLLs while barely registering as a dip on RMS-based instruments ([[pq-10|compound events]]).` },
      ],
    },
    {
      stage: 'physics',
      title: 'What each step distorts',
      blocks: [
        { kind: 'prose', text: `**Window length and resolution.** A window of length $T_w$ resolves frequencies $1/T_w$ apart: 200 ms gives 5 Hz bins, so 50 Hz harmonics fall on bins 10, 20, 30…; interharmonics fall between and are grouped by IEC 61000-4-7 rules ([[pq-03|estimators]]).

**Synchronisation.** If the window is not exactly 10 cycles (because frequency drifted), the DFT leaks energy between bins; synchronised sampling or resampling keeps errors small.

**Half-cycle RMS for dips.** With a one-cycle window updated each half cycle, the reported start can lag the true start by up to about one cycle, and the duration can err by about a cycle; dips shorter than a cycle are reported shallower than their true depth.

**Aggregation by RMS** preserves energy-related meaning: the 3-second value is $\\sqrt{\\tfrac1{15}\\sum U_{10c}^2}$.

**Transducer bandwidth and phase.** A CT or VT with frequency-dependent ratio and phase error distorts harmonics; Rogowski coils need integrators; resistive dividers are wide-band but must be well-shielded.

**Uncertainty budget.** Transducer class, instrument accuracy, synchronisation and algorithm errors combine; results within the uncertainty of a limit are not conclusive.

**Flagging.** During a dip, frequency, harmonic and unbalance values are unreliable; they are flagged so statistics are not contaminated.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Measurement relations',
      blocks: [
        { kind: 'equation',
          tex: 'U_{rms(1/2)}[m] = \\sqrt{\\frac{1}{N_c}\\sum_{k = mN_c/2 - N_c + 1}^{mN_c/2} u_k^2}',
          name: 'Half-cycle refreshed RMS (IEC 61000-4-30)',
          meaning: `One-cycle window of $N_c$ samples, advanced by half a cycle each update.`,
          symbols: [{ sym: 'N_c', desc: 'samples per cycle', unit: '—' }] },
        { kind: 'equation',
          tex: 'U_{agg} = \\sqrt{\\frac1n\\sum_{i=1}^n U_i^2}',
          name: 'RMS aggregation',
          meaning: `Combining n shorter-interval values into a longer interval (15 values of 10 cycles → 150 cycles).`,
          symbols: [] },
        { kind: 'equation',
          tex: '\\Delta f = \\frac{1}{T_w}',
          name: 'Frequency resolution of a window',
          meaning: `200 ms → 5 Hz bins (IEC 61000-4-7 harmonic measurement).`,
          symbols: [{ sym: 'T_w', desc: 'window length', unit: 's' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Measuring two dips',
      blocks: [
        { kind: 'example',
          title: 'What the half-cycle RMS reports',
          given: `A 50 Hz supply dips to 60 % for exactly 100 ms, starting at a voltage zero crossing; another dips to 60 % for exactly 10 ms (half a cycle). Detection threshold 90 %, end threshold 92 %; one-cycle window refreshed every 10 ms.`,
          find: `The reported residual voltage and duration of each dip.`,
          steps: [
            { text: `**100 ms dip.** The first window wholly inside the dip reads 60 %; the reported residual is **60 %**. The start is detected at the first update whose window has enough dip content (10 ms after onset here); the end at the first window containing enough recovered voltage to exceed 92 %. The bench gives a reported duration of **110 ms**.` },
            { text: `**10 ms dip.** No one-cycle window lies wholly within it. A window half in the dip and half outside has $U = \\sqrt{(0.6^2 + 1^2)/2} = 0.825$ pu. Reported residual **82.5 %**, and duration **20 ms** (two updates below 90 %).` },
          ],
          answer: `The 100 ms dip is reported as 60 % for 110 ms — about a cycle longer than reality. The half-cycle dip is reported as 82.5 % for 20 ms: shallower and twice as long as it really was.`,
          check: `On the magnitude–duration map, the short dip moves from (10 ms, 60 %) to (20 ms, 82.5 %) — from a region where some equipment might trip into one that looks harmless. That is inherent to the method, and it is why sub-cycle phenomena (and fast converter responses to them) need different estimators ([[pq-03|estimators]]).` },
      ],
    },
    {
      stage: 'applications',
      title: 'Measurement in practice',
      blocks: [
        { kind: 'prose', text: `**Compliance monitoring:** permanent Class A analysers at substations and large customers; weekly EN 50160 reports.

**Complaint investigation:** temporary analysers at the customer's point of connection, time-synchronised with network recorders.

**Connection studies:** background harmonic and flicker measurement before connecting converters or arc furnaces.

**Dip surveys:** national statistics informing equipment immunity standards.

**Protection and fault recorders** as complementary sources of high-resolution waveforms ([[ps-08|protection]]).

**PMUs** for synchronised phasors, though not designed for PQ compliance ([[ps-14|PMUs]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Measuring well',
      blocks: [
        { kind: 'prose', text: `**Use Class A instruments for anything contractual,** and state the instrument class with results.

**Check transducer bandwidth** before trusting harmonics; avoid CVTs for harmonics.

**Synchronise time** across instruments.

**Choose thresholds and reference voltage** explicitly (declared vs sliding reference).

**Respect flagging** when computing statistics.

**Store waveforms around events,** not only RMS summaries — later diagnosis needs them ([[pq-05|classifiers]]).

**Document the measurement chain,** so that data used for research (e.g. training detectors) can be interpreted correctly.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What standard measurements miss',
      blocks: [
        { kind: 'prose', text: `**Sub-cycle detail** — the true depth and timing of short dips, phase jumps, point-on-wave — is smeared or lost.

**Supraharmonics** (2–150 kHz) need different methods (IEC 61000-4-30 Ed. 3 includes informative methods).

**RMS-based event definitions** do not capture converter-relevant characteristics.

**Long aggregation** hides short bursts of distortion.

**Measurement is local:** a single point says little about where a disturbance came from ([[pq-06|locators]]).` },
      ],
    },
  ],

  quiz: [
    {
      id: 'q2q1', type: 'numeric',
      prompt: `What is the frequency resolution, in Hz, of a 10-cycle window at 50 Hz?`,
      answer: 5, unit: 'Hz', tolerance: 0.01,
      solution: `10 cycles at 50 Hz = 200 ms; $1/0.2 = 5$ Hz.`,
      hint: `1/T_w.`,
    },
    {
      id: 'q2q2', type: 'numeric',
      prompt: `Three 10-cycle RMS values are 230, 220 and 240 V. What is their RMS aggregate, in volts?`,
      answer: 230.07, unit: 'V', tolerance: 0.001,
      solution: `$\\sqrt{(230^2 + 220^2 + 240^2)/3} = \\sqrt{(52\\,900 + 48\\,400 + 57\\,600)/3} = \\sqrt{52\\,967} = 230.1$ V.`,
      hint: `Square root of the mean of squares.`,
    },
    {
      id: 'q2q3', type: 'numeric',
      prompt: `A half-cycle dip to 40 % is measured with a one-cycle RMS window that is half inside and half outside the dip. What residual voltage, in per cent, is reported?`,
      answer: 76.2, unit: '%', tolerance: 0.01,
      solution: `$\\sqrt{(0.4^2 + 1^2)/2} = \\sqrt{0.58} = 0.762$ → 76.2 %.`,
      hint: `RMS of the two halves.`,
    },
    {
      id: 'q2q4', type: 'mcq',
      prompt: `Why should capacitive voltage transformers not be trusted for harmonic measurement?`,
      choices: [
        { text: `Their ratio and phase vary strongly with frequency above a few hundred hertz because of their internal tuned circuit`, correct: true, why: 'Correct.' },
        { text: `They saturate at 50 Hz`, why: 'They are designed for 50 Hz.' },
        { text: `They cannot measure RMS`, why: 'They measure fundamental well.' },
        { text: `They are too accurate`, why: 'Not an issue.' },
      ],
      solution: `A CVT's capacitive divider and compensating reactor are tuned to the fundamental; at harmonic frequencies its transfer function departs greatly from the nominal ratio.`,
    },
    {
      id: 'q2q5', type: 'mcq',
      prompt: `What is the purpose of flagging in IEC 61000-4-30?`,
      choices: [
        { text: `To mark aggregated values affected by dips, swells or interruptions so that one event is not also counted in variation statistics`, correct: true, why: 'Correct.' },
        { text: `To mark values above limits`, why: 'Not its purpose.' },
        { text: `To synchronise time`, why: 'Separate requirement.' },
        { text: `To compress data`, why: 'Not related.' },
      ],
      solution: `During events, frequency, harmonics and other parameters are unreliable. Flagged values are excluded or treated separately in statistical assessment.`,
    },
  ],

  problems: [
    {
      id: 'q2p1', level: 1,
      statement: `A three-phase dip: phase A falls below 90 % at t = 0 ms and recovers above 92 % at 120 ms; phase B below 90 % at 10 ms, recovers at 150 ms; phase C never falls below 90 %. Minimum values: A 70 %, B 55 %. What residual voltage and duration does a Class A instrument report for the polyphase event?`,
      solution: `Polyphase rules: the event starts when the **first** phase crosses the threshold (0 ms) and ends when the **last** phase recovers (150 ms) → duration **150 ms**. Residual voltage is the **lowest** of any phase: **55 %**.`,
      answer: `55 % residual, 150 ms duration.`,
    },
    {
      id: 'q2p2', level: 2,
      statement: `A harmonic measurement with a 200 ms window is made while the system frequency is 49.8 Hz but the window is fixed at 200.0 ms (not synchronised). How many cycles does the window contain, and what happens to the measurement of the 5th harmonic? How does IEC 61000-4-7 avoid this?`,
      solution: `Cycles: $49.8 \\times 0.2 = 9.96$ — not an integer. The fundamental's energy no longer falls exactly on bin 10 (50 Hz) and leaks into neighbouring bins; the 5th harmonic at 249 Hz lies between bins 245 and 250 Hz and its energy is split and partly leaked, causing magnitude errors of a few per cent and spurious interharmonics.

IEC 61000-4-7 requires the window to be synchronised to the actual fundamental (a phase-locked or frequency-tracking sampling clock, or resampling), so that it contains exactly 10 cycles; it also groups energy from adjacent bins into harmonic and interharmonic groups, making results robust to small residual errors ([[pq-03|DFT leakage]]).`,
      answer: `9.96 cycles: leakage spreads the 5th harmonic over bins and adds spurious interharmonics; synchronised sampling plus bin grouping prevent it.`,
    },
    {
      id: 'q2p3', level: 3,
      statement: `Using the dip bench, a dip to 90 % residual (exactly at threshold) with a 30° phase jump lasts 200 ms. Is it detected as a dip? Discuss what a converter connected at that point experiences, and propose an additional detection criterion.`,
      solution: `With residual exactly 90 % (and hysteresis), $U_{rms(1/2)}$ barely or not at all crosses below 90 %: the event may be **missed entirely** by RMS-based detection (the bench reports no dip or a borderline one, depending on noise and harmonic content). The phase jump does not change RMS at all, except in the transition windows.

A grid-following converter, however, sees its PLL's reference angle step by 30°: the PLL must re-lock, during which current control is disturbed; the converter may produce a current transient, trip on overcurrent, or misbehave in its fault ride-through logic ([[ren-09|grid-following control]]).

**Additional criterion:** detect phase-angle jumps by tracking the fundamental phasor (e.g. with a DFT or PLL, [[pq-03|estimators]]) and flag events where the phase changes by more than, say, 10° within a cycle — or where the positive-sequence phasor changes by more than a vector threshold, combining magnitude and phase.`,
      answer: `Likely missed (RMS stays near 90 %), yet a converter's PLL sees a 30° step; add a phasor-based phase-jump or vector-change criterion.`,
    },
  ],
}
