import type { WrittenLesson } from './index'

export const pq01: WrittenLesson = {
  id: 'pq-01',
  sections: [
    {
      stage: 'history',
      title: 'A field that grew from complaints',
      blocks: [
        { kind: 'prose', text: `For most of the twentieth century, "quality of supply" meant two things: keeping voltage and frequency within limits, and keeping the lights on. Flicker from arc furnaces and telephone interference from rectifier harmonics were handled case by case ([[ps-11|power quality]]).

The 1980s changed the scale of the problem. Computers, programmable controllers and variable-speed drives tripped on disturbances that motors and lamps had shrugged off; at the same time, their rectifier front-ends filled networks with harmonic currents. Utilities and manufacturers needed a shared vocabulary to argue about responsibility. The **CBEMA curve** (Computer Business Equipment Manufacturers Association, 1970s, later revised as the **ITIC curve**) defined what voltage excursions IT equipment should tolerate. **IEEE Std 1159** (1995) classified electromagnetic phenomena by type, magnitude and duration. In Europe, **EN 50160** (1994) set out the characteristics of public supply voltage, and the **IEC 61000** series organised electromagnetic compatibility, including **IEC 61000-4-30** (2003) defining how to measure power-quality parameters reproducibly.

The organising insight of these standards is simple and powerful: some disturbances are **events** — they start, last a while and stop — and others are **variations** — always present, changing slowly, best described by statistics. The two need entirely different measurement, assessment and mitigation. This school builds on that distinction a complete diagnostic chain, from observing a waveform to acting on it.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why a precise vocabulary matters',
      blocks: [
        { kind: 'prose', text: `When a factory's production line stops, the customer blames the utility, the utility blames the factory's drives, and the drive manufacturer blames both. Resolving it needs agreement on:

- **what happened** — a dip? an interruption? a transient? harmonic resonance?
- **how big and how long** — residual voltage and duration, or a harmonic level and its statistics;
- **against what reference** — a contractual limit, a standard, an equipment immunity curve;
- **who caused it** — upstream (network) or downstream (installation).

In converter-dominated grids the stakes rise: inverters both suffer and cause disturbances, and their controls change how disturbances look ([[pq-10|compound events]]). Before any detector, classifier or filter can be designed, the phenomena must be defined in measurable terms.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Events and variations',
      blocks: [
        { kind: 'prose', text: `**Variations** are continuous properties of the voltage (or current), always present to some degree, evaluated statistically over long periods (typically a week):

- slow **voltage magnitude** variations (10-minute RMS values);
- **frequency** variations;
- **harmonics** and **interharmonics**;
- **unbalance**;
- **flicker** (voltage fluctuations);
- mains signalling voltages.

Assessment: compare a statistic (e.g. the 95th percentile of 10-minute values over a week) with a limit.

**Events** are sudden, significant deviations that begin and end, characterised individually by type, magnitude and duration, and counted:

- **voltage dips (sags):** RMS falls below a threshold (90 % of declared voltage in IEC practice); residual voltage and duration;
- **interruptions:** voltage below about 5–10 % (EN 50160 uses 5 %; IEEE 1159 uses 10 %); short (EN 50160: up to 3 minutes) or long;
- **swells:** RMS above about 110 %;
- **transients:** impulsive (lightning) or oscillatory (capacitor switching), microseconds to milliseconds;
- **rapid voltage changes**.

**IEEE 1159** further labels RMS events by duration: *instantaneous* (0.5–30 cycles), *momentary* (30 cycles–3 s), *temporary* (3 s–1 min), *sustained* (over 1 min).

**The magnitude–duration map.** Plotting each event's residual voltage against its (logarithmic) duration gives a picture of a site's event history, against which equipment immunity curves (ITIC, SEMI F47) can be overlaid ([[pq-02|measurement]]).` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Weather and climate',
      blocks: [
        { kind: 'prose', text: `Variations are the **climate** of a supply point: average harmonic distortion, typical unbalance, how much the voltage wanders over a day. You describe them with statistics over weeks and compare with norms, just as a climate is described by monthly averages and percentiles.

Events are the **weather**: a storm (a fault-induced dip), a lightning strike (a transient), a power cut (an interruption). You describe each one individually — how strong, how long — and count how often they happen.

Mixing the two causes confusion. A single 50 ms dip says nothing about a site's harmonic climate; a week of 10-minute harmonic averages will hide a two-second harmonic burst during a transformer energisation. Instruments, indices and remedies differ: filters and network reinforcement change the climate; ride-through and fast protection deal with the weather.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Causes and the six-block chain',
      blocks: [
        { kind: 'prose', text: `**Typical causes.**

- Dips: faults anywhere in the network (the most common cause), motor starting, transformer energisation.
- Interruptions: faults cleared by protection on the customer's own feeder; reclosing.
- Swells: earth faults raising healthy-phase voltages, load rejection, capacitor switching.
- Transients: lightning, capacitor and cable switching, fuse operation.
- Harmonics: rectifiers, converters, saturated magnetics, arc furnaces; amplified by resonance ([[ps-11|resonance]]).
- Unbalance: single-phase loads, traction, unequal impedances.
- Flicker: arc furnaces, welders, fluctuating loads.

**Propagation.** Events originating in transmission are seen over wide areas but attenuated; those in distribution are deeper locally. Transformers change how unbalanced dips appear (delta–star connections remove zero sequence and rotate phases).

**The diagnostic chain** used in this school has six blocks, each a lesson:

- **B1 Observe and estimate** — waveforms to quantities ([[pq-03|estimators]]).
- **B2 Detect** — decide that something is happening ([[pq-04|detectors]]).
- **B3 Classify** — decide what it is ([[pq-05|classifiers]]).
- **B4 Locate** — decide where it is ([[pq-06|locators]]).
- **B5 Decide** — decide what to do ([[pq-07|decision]]).
- **B6 Act** — do it ([[pq-08|actuators]]).

Each block has its own methods and failure modes, and — as [[pq-09|the interfaces]] shows — much is lost between them.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Definitions and statistics',
      blocks: [
        { kind: 'equation',
          tex: 'U_{rms} = \\sqrt{\\frac1N\\sum_{k=1}^{N}u_k^2}',
          name: 'RMS over a window',
          meaning: `Events use short windows (one cycle, refreshed every half cycle); variations use 10-cycle values aggregated to 10 minutes ([[pq-02|measurement]]).`,
          symbols: [{ sym: 'N', desc: 'samples in the window', unit: '—' }] },
        { kind: 'equation',
          tex: 'P_{95} = \\text{value not exceeded by 95\\,\\% of the 10-min values over one week}',
          name: 'Percentile assessment of variations',
          meaning: `EN 50160 assesses most variations this way: 1008 ten-minute values per week.`,
          symbols: [] },
        { kind: 'equation',
          tex: '\\text{dip: } U_{res} < 0.9\\,U_{din}; \\quad \\text{interruption: } U < 0.05\\,U_{din}\\ (\\text{EN 50160}); \\quad \\text{swell: } U > 1.1\\,U_{din}',
          name: 'Event thresholds',
          meaning: `Thresholds relative to declared input voltage; IEEE 1159 uses 0.1 pu for interruptions.`,
          symbols: [{ sym: 'U_{din}', desc: 'declared input voltage', unit: 'V' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Sorting a week at a supply point',
      blocks: [
        { kind: 'example',
          title: 'Variations by percentile, events by count',
          given: `A week of monitoring at a 230 V supply point: of the 1008 ten-minute RMS voltage values, 34 lie outside 230 V ± 10 %; THD exceeds 8 % in 12 values. Events recorded: dips to 72 % for 80 ms, to 45 % for 140 ms, to 85 % for 1.2 s; one interruption of 4 minutes; a swell to 114 % for 60 ms.`,
          find: `Whether the voltage-magnitude and THD variations comply with EN 50160 (95 % of 10-minute values within ±10 %; THD ≤ 8 % for 95 %); the IEEE 1159 duration category of each RMS event; whether the interruption is short or long under EN 50160.`,
          steps: [
            { text: `**Voltage magnitude:** $34/1008 = 3.4\\ \\%$ outside, so 96.6 % inside ±10 % → **complies** (≥ 95 %).` },
            { text: `**THD:** $12/1008 = 1.2\\ \\%$ above 8 % → **complies**.` },
            { text: `**Event durations at 50 Hz** (one cycle 20 ms): 80 ms = 4 cycles → *instantaneous*; 140 ms = 7 cycles → *instantaneous*; 1.2 s = 60 cycles → *momentary*; swell 60 ms → *instantaneous swell*.` },
            { text: `**Interruption** of 4 minutes > 3 minutes → **long interruption** (EN 50160).` },
          ],
          answer: `The variations comply (96.6 % and 98.8 % of values within limits). The week contained three dips (two instantaneous, one momentary), one instantaneous swell, and one long interruption. EN 50160 gives no binding limits for dip counts — only indicative figures — so events are assessed against equipment immunity and contracts rather than pass/fail.`,
          check: `Note the 4-minute interruption also produced ten-minute values far below −10 %; whether those count in the variation statistics depends on flagging rules: IEC 61000-4-30 **flags** aggregated values affected by events so that one event is not counted twice — once as an event and again as a variation.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Who uses these definitions',
      blocks: [
        { kind: 'prose', text: `**Network operators:** compliance reporting, planning limits, investigating complaints.

**Customers and equipment designers:** immunity specifications (SEMI F47 for semiconductor tools, ITIC for IT equipment), procurement of ride-through and mitigation.

**Regulators:** quality-of-supply targets and incentives; dip statistics publication.

**Connection studies for converters:** emission limits for harmonics, flicker and unbalance ([[ps-12|DG integration]]).

**Railways:** traction loads as sources of unbalance and harmonics; sensitive signalling and electronics as victims.

**Research:** datasets of labelled PQ disturbances for detection and classification ([[pq-05|classifiers]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Applying the vocabulary well',
      blocks: [
        { kind: 'prose', text: `**Say which standard and which threshold** whenever an event is reported; 90 % vs 85 %, 5 % vs 10 % change counts.

**Separate events from variations** in reports and remedies.

**Characterise dips per phase** and note phase-angle jumps, not just the lowest RMS.

**Use the magnitude–duration map** to match site statistics to equipment immunity.

**Flag aggregated data** affected by events.

**Record context:** network configuration, weather, known switching — essential for later diagnosis.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where the classical vocabulary strains',
      blocks: [
        { kind: 'prose', text: `**Two numbers per event** (residual voltage, duration) discard shape: phase jumps, point-on-wave, unbalance, recovery profile — all of which affect converters.

**Statistical limits** say little about short, intense episodes.

**Supraharmonics** (2–150 kHz) from modern converters are only partly covered by older standards.

**Compound disturbances** — a dip with harmonic distortion and a phase jump, from a converter-dominated source — fit no single category ([[pq-10|compound events]]).

**Responsibility** remains hard to assign in meshed networks with many converters.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'q1q1', type: 'mcq',
      prompt: `Which of these is a variation rather than an event?`,
      choices: [
        { text: `Harmonic distortion assessed over a week`, correct: true, why: 'Correct; always present, assessed statistically.' },
        { text: `A 120 ms voltage dip`, why: 'An event.' },
        { text: `A 5-minute interruption`, why: 'An event.' },
        { text: `A lightning transient`, why: 'An event.' },
      ],
      solution: `Variations are continuously present properties described by statistics (harmonics, unbalance, flicker, slow voltage variations). Events start and stop and are characterised individually.`,
    },
    {
      id: 'q1q2', type: 'numeric',
      prompt: `How many ten-minute values are there in one week?`,
      answer: 1008, unit: '—', tolerance: 0.001,
      solution: `$7 \\times 24 \\times 6 = 1008$.`,
      hint: `Six per hour.`,
    },
    {
      id: 'q1q3', type: 'numeric',
      prompt: `Over a week, 60 of 1008 ten-minute voltage values fall outside ±10 %. What percentage lies within the band?`,
      answer: 94.05, unit: '%', tolerance: 0.01,
      solution: `$(1008 - 60)/1008 = 94.0\\ \\%$ — below the 95 % required, so the site does not comply for that week.`,
      hint: `Fraction inside the band.`,
    },
    {
      id: 'q1q4', type: 'mcq',
      prompt: `In IEEE 1159, how is a 2-second dip classified?`,
      choices: [
        { text: `Momentary (30 cycles to 3 s)`, correct: true, why: 'Correct.' },
        { text: `Instantaneous`, why: 'That is 0.5–30 cycles.' },
        { text: `Temporary`, why: 'That is 3 s to 1 min.' },
        { text: `Sustained`, why: 'That is over 1 min.' },
      ],
      solution: `2 s = 100 cycles at 50 Hz, between 30 cycles and 3 s: momentary.`,
    },
    {
      id: 'q1q5', type: 'mcq',
      prompt: `What is the most common cause of voltage dips?`,
      choices: [
        { text: `Short-circuit faults in the network, lasting until cleared`, correct: true, why: 'Correct.' },
        { text: `Harmonic resonance`, why: 'Causes distortion, not dips.' },
        { text: `Frequency deviation`, why: 'Not a dip cause.' },
        { text: `Capacitor switching`, why: 'Causes transients and small steps.' },
      ],
      solution: `Faults depress voltage across a wide area in proportion to electrical proximity; protection clearing time sets dip duration ([[ps-08|protection]]).`,
    },
  ],

  problems: [
    {
      id: 'q1p1', level: 1,
      statement: `Classify each by type and, for RMS events, IEEE 1159 duration category at 50 Hz: (a) RMS drops to 0.4 pu for 2 cycles; (b) RMS rises to 1.15 pu for 5 s; (c) voltage below 0.02 pu for 90 s; (d) a 3 kV peak spike lasting 50 µs; (e) 5th-harmonic voltage of 4 % present continuously.`,
      solution: `(a) Dip, instantaneous (2 cycles). (b) Swell, temporary (3 s–1 min). (c) Interruption, sustained (> 1 min) — and short under EN 50160 (≤ 3 min). (d) Impulsive transient (event, microsecond scale). (e) Harmonic distortion — a variation, assessed statistically.`,
      answer: `(a) instantaneous dip; (b) temporary swell; (c) sustained interruption (EN 50160: short); (d) impulsive transient; (e) harmonic variation.`,
    },
    {
      id: 'q1p2', level: 2,
      statement: `A semiconductor fab's tools meet SEMI F47 (ride through 50 % for 200 ms, 70 % for 0.5 s, 80 % for 1 s). Over a year the site recorded dips: 65 % for 150 ms, 45 % for 100 ms, 75 % for 400 ms, 82 % for 800 ms, 30 % for 60 ms. Which dips should the tools ride through, and which would they not be required to?`,
      solution: `SEMI F47 required ride-through region: residual ≥ 50 % for up to 200 ms; ≥ 70 % from 200 to 500 ms; ≥ 80 % from 500 ms to 1 s.

- 65 % / 150 ms: ≥ 50 % within 200 ms → **must ride through**.
- 45 % / 100 ms: below 50 % → not required.
- 75 % / 400 ms: ≥ 70 % → **must ride through**.
- 82 % / 800 ms: ≥ 80 % → **must ride through**.
- 30 % / 60 ms: below 50 % → not required.

Two dips (45 % and 30 %) lie outside the standard's region; if they tripped tools, mitigation (UPS, DVR, [[pq-08|actuators]]) or better immunity is needed.`,
      answer: `Ride-through required for 65 %/150 ms, 75 %/400 ms and 82 %/800 ms; not required for 45 %/100 ms and 30 %/60 ms.`,
    },
    {
      id: 'q1p3', level: 3,
      statement: `Explain why a three-phase-balanced dip and an unbalanced dip of the same minimum RMS can affect a three-phase diode-rectifier drive differently, and what extra characteristics an event description should include for converter loads.`,
      solution: `A diode rectifier's DC link is charged by the highest line-to-line voltage. In a **balanced** dip to 50 %, all line voltages fall to 50 %: the DC link discharges until it reaches about 50 % and the drive trips on undervoltage if the dip lasts long enough. In an **unbalanced** dip (e.g. one phase to 50 %, from a single-phase fault), at least one line-to-line voltage remains high; the DC link stays relatively well supported, though with large ripple and unbalanced input currents. The same "minimum RMS" therefore means very different stress.

For converter loads, a description should add: per-phase residual voltages (or the dip type in the ABC classification of Bollen), **phase-angle jump**, **point-on-wave** of start and end, the **positive- and negative-sequence** voltages during the dip, recovery shape (motor reacceleration), and any harmonic distortion during the event ([[pq-10|compound events]]).`,
      answer: `Unbalanced dips leave some line voltages high, keeping the rectifier's DC link up; balanced dips do not. Describe per-phase or sequence voltages, phase jumps, point-on-wave and recovery, not just minimum RMS and duration.`,
    },
  ],
}
