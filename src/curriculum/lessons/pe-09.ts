import type { WrittenLesson } from './index'

export const pe09: WrittenLesson = {
  id: 'pe-09',
  sections: [
    {
      stage: 'history',
      title: 'When the loads stopped being resistors',
      blocks: [
        { kind: 'prose', text: `In 1822 **Joseph Fourier** published *Théorie analytique de la chaleur*, in which he showed that any periodic function can be written as a sum of sinusoids at multiples of its fundamental frequency. A century later, power engineers used his series to describe the slightly distorted voltages of early generators and the magnetising currents of saturated transformers — small effects, easily ignored.

The loads of the early grid were mostly linear: lamps, heaters and motors drew currents shaped like the voltage. That changed with power electronics. Mercury-arc and then thyristor rectifiers ([[pe-02|rectifiers]]) drew blocks of current; from the 1980s, every personal computer, television and fluorescent lamp ballast contained a diode bridge and a capacitor, drawing current in sharp pulses near the voltage peak. Individually tiny, together they began to overheat neutral conductors in office buildings, distort the supply voltage, and resonate with power-factor capacitors.

Standards followed. **IEEE 519**, first issued in 1981 and revised in 1992 and 2014, set limits at the point where a customer connects to the network. In Europe, IEC 555-2 (1982) became **IEC 61000-3-2** (1995), limiting the harmonic current of individual appliances — which is why every supply above 75 W now contains an active power-factor-correction stage ([[pe-04|boost PFC]]).` },
      ],
    },
    {
      stage: 'need',
      title: 'Why distorted current matters',
      blocks: [
        { kind: 'prose', text: `A non-linear load draws current at frequencies the network was not designed for. Those currents:

- **heat** cables, transformers and motors beyond what their fundamental current would suggest — eddy losses in transformer windings rise roughly with the square of harmonic order;
- **add in the neutral** of four-wire systems: triplen harmonics (3rd, 9th…) from each phase are in phase with each other, so neutral current can exceed phase current;
- **distort the voltage** for every other customer, as they flow through the network's impedance;
- **excite resonances** between network inductance and power-factor capacitors, amplifying a harmonic many times;
- **disturb** meters, protection relays, telecommunication lines and sensitive electronics.

The engineer's tasks are to quantify the distortion, predict its effect on the network, keep it within standards, and mitigate it where needed — at the source (better converter design), at the installation (filters), or in the network.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'A waveform is a sum of sines',
      blocks: [
        { kind: 'prose', text: `Fourier's theorem turns a distorted periodic current into a fundamental plus harmonics: $i(t) = \\sum I_h\\sqrt2\\sin(h\\omega t + \\phi_h)$. Each harmonic can be treated as a separate sinusoidal source, and the linear network's response to each can be computed separately and added ([[circ-03|superposition]]).

Three consequences follow at once.

**RMS adds in quadrature.** $I_{rms} = \\sqrt{\\sum I_h^2}$. A distorted current has more RMS — more heating — than its fundamental alone, for the same useful power.

**Only the fundamental carries average power** (with a sinusoidal voltage). Power at a harmonic needs voltage at that harmonic too. So harmonics increase current without increasing useful power: the **power factor** falls even if the fundamental is perfectly in phase.

**Symmetry selects which harmonics appear.** Half-wave symmetric waveforms contain only odd harmonics. In balanced three-phase systems, harmonics of order $3k$ are zero-sequence (in phase in all three phases), $3k + 1$ positive sequence, $3k - 1$ negative sequence. A six-pulse bridge produces only $6k \\pm 1$ ([[pe-02|characteristic harmonics]]); a PWM converter produces mainly sidebands around its switching frequency ([[pe-07|modulation]]).` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Currents that do no work but take up room',
      blocks: [
        { kind: 'prose', text: `Think of a supply cable as a road. The fundamental current is the traffic carrying goods. Harmonic currents are vehicles driving back and forth with nothing in them: they deliver nothing, but they take up lanes, wear the road (heating), and cause congestion that slows everyone else (voltage distortion).

The voltage distortion is the part that spreads. A harmonic current flowing through the network's inductance creates a harmonic voltage drop: $V_h = I_hZ_h$, with $Z_h$ rising with frequency. Everyone connected to the same point sees that distorted voltage. One customer's rectifiers degrade another customer's supply.

And sometimes the road has a resonance — a parallel LC circuit formed by the network's inductance and a customer's capacitor bank. At its resonant frequency the network's impedance is huge, so even a small harmonic current produces a large voltage. If that frequency happens to be the 5th or 7th harmonic of a nearby rectifier, capacitors fail and fuses blow.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Sources, paths and resonances',
      blocks: [
        { kind: 'prose', text: `**Sources.** Diode and thyristor rectifiers (low-order characteristic harmonics); capacitor-input single-phase rectifiers (strong 3rd, 5th, 7th, 9th…); arc furnaces and welders (random, including interharmonics); saturated transformers (magnetising inrush); and PWM converters (high-frequency sidebands, small low-order content).

**Current-source versus voltage-source loads.** A rectifier with a large DC inductor imposes its current shape, behaving as a harmonic current source. A capacitor-input rectifier behaves more like a harmonic voltage source: its current depends strongly on the source impedance and the voltage shape.

**Triplens in the neutral.** In a four-wire system with single-phase non-linear loads, each phase's 3rd harmonic current is in phase with the others; they add in the neutral rather than cancelling. Neutral current of 1.5–1.7 times the phase current is common in office buildings.

**Transformer heating.** Winding eddy-current losses scale roughly with $h^2I_h^2$; K-factor and derating rules (IEEE C57.110) quantify how much a transformer must be oversized for non-linear loads. Delta windings trap triplen currents, circulating them inside the transformer.

**Resonance.** A power-factor capacitor of reactive power $Q_c$ on a bus with short-circuit power $S_{sc}$ forms a parallel resonance at harmonic order $h_r \\approx \\sqrt{S_{sc}/Q_c}$. If $h_r$ falls near a characteristic harmonic, that harmonic is amplified. **Detuned** capacitor banks add a series reactor so the combination resonates below the lowest significant harmonic (often at the 4.7th or 4.3rd) and appears inductive above it.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Measures and limits',
      blocks: [
        { kind: 'equation',
          tex: '\\text{THD}_I = \\frac{\\sqrt{\\sum_{h\\ge2} I_h^2}}{I_1}, \\qquad I_{rms} = I_1\\sqrt{1 + \\text{THD}^2}',
          name: 'Total harmonic distortion',
          meaning: `Harmonic content relative to the fundamental. The same definition applies to voltage.`,
          symbols: [{ sym: 'I_h', desc: 'RMS current of harmonic h', unit: 'A' }] },
        { kind: 'equation',
          tex: '\\text{PF} = \\frac{P}{S} = \\underbrace{\\frac{1}{\\sqrt{1 + \\text{THD}_I^2}}}_{\\text{distortion}} \\cdot \\underbrace{\\cos\\phi_1}_{\\text{displacement}}',
          name: 'True power factor',
          meaning: `With a sinusoidal voltage, power factor splits into a distortion factor and the fundamental displacement factor. Capacitors can correct only the second.`,
          symbols: [{ sym: '\\phi_1', desc: 'fundamental phase angle', unit: 'rad' }] },
        { kind: 'equation',
          tex: '\\text{TDD} = \\frac{\\sqrt{\\sum_{h\\ge2} I_h^2}}{I_L}',
          name: 'Total demand distortion (IEEE 519)',
          meaning: `Harmonic current relative to the customer's maximum demand current $I_L$, not to the instantaneous fundamental — so light-load periods with a high THD but small harmonic currents do not count against the customer.`,
          symbols: [{ sym: 'I_L', desc: 'maximum demand load current', unit: 'A' }] },
        { kind: 'equation',
          tex: 'h_r \\approx \\sqrt{\\frac{S_{sc}}{Q_c}}',
          name: 'Parallel resonance with a capacitor bank',
          meaning: `The harmonic order at which the network inductance resonates with a capacitor bank.`,
          symbols: [
            { sym: 'S_{sc}', desc: 'short-circuit power at the bus', unit: 'VA' },
            { sym: 'Q_c', desc: 'capacitor reactive power', unit: 'var' },
          ] },
        { kind: 'table', caption: 'IEEE 519-2014 voltage distortion limits at the point of common coupling', head: ['Bus voltage', 'Individual harmonic', 'THD'], rows: [
          ['≤ 1 kV', '5.0 %', '8.0 %'],
          ['1 kV – 69 kV', '3.0 %', '5.0 %'],
          ['69 kV – 161 kV', '1.5 %', '2.5 %'],
          ['> 161 kV', '1.0 %', '1.5 %'],
        ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Offices, neutrals and capacitor banks',
      blocks: [
        { kind: 'example',
          title: 'Single-phase electronic loads on a three-phase supply',
          given: `Each phase of a four-wire supply feeds identical single-phase electronic loads drawing a fundamental of 10 A with harmonics, relative to the fundamental: 3rd 80 %, 5th 55 %, 7th 30 %, 9th 12 %.`,
          find: `The current THD, the phase RMS current, the distortion factor, and the neutral current.`,
          steps: [
            { text: `**THD:**`, tex: '\\text{THD} = \\sqrt{0.80^2 + 0.55^2 + 0.30^2 + 0.12^2} = \\sqrt{1.047} = 102\\ \\%' },
            { text: `**Phase RMS current:**`, tex: 'I_{rms} = 10\\sqrt{1 + 1.047} = 14.3\\ \\text{A}' },
            { text: `**Distortion factor:**`, tex: '\\frac{1}{\\sqrt{2.047}} = 0.70' },
            { text: `**Neutral.** Fundamentals, 5th and 7th cancel (positive and negative sequence); the 3rd and 9th from the three phases add:`, tex: 'I_N = \\sqrt{(3 \\times 8)^2 + (3 \\times 1.2)^2} = 24.3\\ \\text{A}' },
          ],
          answer: `THD 102 %; each phase carries 14.3 A RMS for 10 A of fundamental; the distortion factor is 0.70; the neutral carries 24.3 A — 1.7 times the phase current.`,
          check: `A neutral sized like a phase conductor (or half of one, as was common practice when loads were linear) would overheat with no protective device ever seeing an overcurrent on the phases. This is why modern wiring rules require full-size or oversized neutrals where harmonic loads dominate, and why IEC 61000-3-2 limits the 3rd harmonic of appliances.` },
        { kind: 'example',
          title: 'A resonance waiting to happen',
          given: `An 11 kV bus has a short-circuit power of 50 MVA. A 2 Mvar capacitor bank is to be connected for power-factor correction. A large six-pulse drive on the same bus injects 5th-harmonic current.`,
          find: `The resonant harmonic, and the series reactor that detunes the bank to the 4.7th harmonic.`,
          steps: [
            { text: `**Resonance:**`, tex: 'h_r = \\sqrt{\\frac{50}{2}} = 5.0' },
            { text: `**Capacitance** of the bank (single-phase equivalent, $Q = V^2\\omega C$):`, tex: 'C = \\frac{2\\times10^6}{11\\,000^2 \\times 2\\pi \\times 50} = 52.6\\ \\mu\\text{F}' },
            { text: `**Reactor for tuning at $4.7 \\times 50 = 235\\ \\text{Hz}$:**`, tex: 'L = \\frac{1}{(2\\pi \\times 235)^2 \\times 52.6\\times10^{-6}} = 8.72\\ \\text{mH}' },
          ],
          answer: `The bank would resonate exactly at the 5th harmonic — the drive's largest — a classic recipe for capacitor failures. Adding 8.7 mH in series detunes the combination to 4.7th; at the 5th and above it is inductive and can no longer resonate with the network.`,
          check: `The detuned bank still supplies (slightly more than) its rated reactive power at 50 Hz, absorbs some 5th-harmonic current, and cannot form a parallel resonance above 235 Hz. Tuned exactly to the 5th, it would instead become a filter that sinks 5th-harmonic current from the whole network — useful, but it must be rated for it.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Mitigation in practice',
      blocks: [
        { kind: 'prose', text: `**At the source.** Active PFC in single-phase supplies; active front ends instead of diode bridges in drives ([[pe-08|three-phase converters]]); multi-pulse rectifiers (12-, 18-, 24-pulse) for large rectifiers; DC chokes or AC line reactors (3–5 %) on drives, which reduce THD from around 80–100 % to 30–45 % cheaply.

**Passive filters.** Series LC branches tuned to the dominant harmonics (5th, 7th, 11th), shunting them away from the network; they also supply reactive power. High-pass filters for higher orders.

**Active filters.** A PWM converter that measures the load's harmonic current and injects its opposite, cancelling it; adaptable to changing loads and harmonic orders.

**Wiring and transformers.** Oversized neutrals; delta–star transformers that trap triplens; K-rated transformers.

**Planning.** Harmonic studies before connecting large non-linear loads or capacitor banks; measurement at the point of common coupling against IEEE 519 or national grid-code limits ([[ps-11|power quality]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Doing a harmonic assessment',
      blocks: [
        { kind: 'prose', text: `**Measure properly.** Use instruments complying with IEC 61000-4-7 (grouping, 200 ms windows synchronised to the grid) and IEC 61000-4-30; record over at least a week, because harmonic levels follow the daily load pattern.

**Model the network as a function of frequency.** Network impedance, capacitor banks, cable capacitance and transformer impedances at each harmonic; harmonic sources from manufacturer data or measurement.

**Check resonances first.** A simple $\\sqrt{S_{sc}/Q_c}$ calculation for each capacitor stage catches most problems; frequency scans catch the rest.

**Assess against the right standard.** IEEE 519 at the point of common coupling (customer-level TDD and voltage THD); IEC 61000-3-2/3-12 for equipment; IEC TR 61000-3-6 or national grid codes for large installations.

**Derate equipment.** Transformers (K-factor), cables and neutrals, capacitors (current and voltage including harmonics) and motors.

**Choose the cheapest effective mitigation**, usually in this order: reactors on drives, detuning of capacitor banks, active front ends for new drives, passive or active filters for large sites.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What the standard picture misses',
      blocks: [
        { kind: 'prose', text: `**Interharmonics and supraharmonics.** Not all distortion is at integer multiples of 50 Hz. Arc furnaces and cycloconverters produce interharmonics; PWM converters produce distortion from 2 to 150 kHz ("supraharmonics"), which older standards do not cover and which can interfere with power-line communication and touch-sensitive appliances.

**Harmonics interact.** Many non-linear loads together partly cancel (phase angles differ) — summing magnitudes overestimates the total; diversity factors are used.

**Voltage distortion changes the currents.** A capacitor-input rectifier on a flat-topped voltage draws a different current than on a clean sine; harmonic current sources are an approximation.

**THD can mislead.** A high THD at light load may mean very small absolute harmonic currents; that is why IEEE 519 uses TDD.

**Filters have side effects.** Passive filters can shift resonances, overload when the network's background distortion rises, and supply unwanted reactive power at light load.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'p9q1', type: 'numeric',
      prompt: `A current has a 100 A fundamental, 20 A of 5th and 14 A of 7th harmonic. What is its THD, in per cent?`,
      answer: 24.4, unit: '%', tolerance: 0.01,
      solution: `$$\\text{THD} = \\frac{\\sqrt{20^2 + 14^2}}{100} = \\frac{\\sqrt{596}}{100} = 24.4\\ \\%$$`,
      hint: `Root-sum-square of the harmonics, divided by the fundamental.`,
    },
    {
      id: 'p9q2', type: 'mcq',
      prompt: `Why can the neutral current in an office building exceed the phase current?`,
      choices: [
        { text: `Because the neutral wire has higher resistance`, why: 'Resistance does not create current; the current comes from the loads.' },
        { text: `Because triplen harmonic currents from the three phases are in phase with each other and add in the neutral instead of cancelling`, correct: true, why: 'Correct. Third harmonics are zero-sequence: shifted by 3 × 120° = 360°, i.e. identical in the three phases.' },
        { text: `Because the loads are unbalanced`, why: 'Unbalance adds some neutral current, but balanced non-linear loads can still produce more neutral than phase current.' },
        { text: `Because the fundamental currents add in the neutral`, why: 'Balanced fundamentals cancel in the neutral.' },
      ],
      solution: `In a balanced system the fundamental currents of the three phases are 120° apart and sum to zero in the neutral. At three times the frequency, those 120° shifts become 360° — the third-harmonic currents are in phase — so they add. With single-phase rectifier loads drawing 80 % third harmonic, the neutral can carry about 1.7 times the phase current.`,
    },
    {
      id: 'p9q3', type: 'numeric',
      prompt: `A bus has 80 MVA short-circuit power. At which harmonic order will a 5 Mvar capacitor bank resonate with the network?`,
      answer: 4, unit: '(harmonic order)', tolerance: 0.01,
      solution: `$$h_r = \\sqrt{\\frac{80}{5}} = \\sqrt{16} = 4$$

At 200 Hz on a 50 Hz system — below the 5th harmonic, so relatively safe for a six-pulse load, but close to any 4th-harmonic interharmonic sources.`,
      hint: `$h_r = \\sqrt{S_{sc}/Q_c}$.`,
    },
    {
      id: 'p9q4', type: 'numeric',
      prompt: `A load draws current with 60 % THD at a fundamental displacement factor of 0.95. What is its true power factor?`,
      answer: 0.815, unit: '(power factor)', tolerance: 0.01,
      solution: `$$\\text{PF} = \\frac{0.95}{\\sqrt{1 + 0.6^2}} = \\frac{0.95}{1.166} = 0.815$$

Adding capacitors could raise the displacement factor towards 1, but the distortion factor (0.858) would remain.`,
      hint: `Multiply the displacement factor by $1/\\sqrt{1 + \\text{THD}^2}$.`,
    },
    {
      id: 'p9q5', type: 'mcq',
      prompt: `Why does IEEE 519 express current limits as total demand distortion (TDD) rather than THD?`,
      choices: [
        { text: `Because TDD is easier to measure`, why: 'Both require the same measurements; the difference is the reference current.' },
        { text: `Because THD is relative to the instantaneous fundamental, which can be small at light load, making the percentage large even when the harmonic currents themselves are small; TDD uses the maximum demand current as the reference`, correct: true, why: 'Correct. The network cares about absolute harmonic current, which TDD reflects.' },
        { text: `Because TDD excludes the 3rd harmonic`, why: 'TDD includes all harmonic orders.' },
        { text: `Because voltage distortion cannot be measured`, why: 'Voltage distortion is measured routinely and has its own limits.' },
      ],
      solution: `A drive running at 10 % load may draw 80 % THD — but its harmonic currents, in amperes, are a tenth of what they would be at full load. The network's voltage distortion depends on amperes, not percentages. Expressing harmonic currents relative to the customer's maximum demand current makes the limit reflect what actually affects the network.`,
    },
  ],

  problems: [
    {
      id: 'p9p1', level: 1,
      statement: `A six-pulse drive draws a 200 A fundamental with ideal $1/h$ harmonics. Find its THD considering the 5th, 7th, 11th and 13th harmonics, its RMS current, and its distortion factor. How would a 12-pulse arrangement change the THD?`,
      solution: `**Harmonics:** 5th 40 A, 7th 28.6 A, 11th 18.2 A, 13th 15.4 A.

$$\\text{THD} = \\frac{\\sqrt{40^2 + 28.6^2 + 18.2^2 + 15.4^2}}{200} = \\frac{54.6}{200} = 27.3\\ \\%$$

(31 % including all orders.)

**RMS:** $200\\sqrt{1 + 0.273^2} = 207\\ \\text{A}$; distortion factor $= 1/\\sqrt{1.075} = 0.965$.

**Twelve-pulse:** the 5th and 7th cancel, leaving 11th and 13th:

$$\\text{THD} = \\frac{\\sqrt{18.2^2 + 15.4^2}}{200} = 11.9\\ \\%$$

In practice, a few per cent of the 5th and 7th remain because of imperfect transformer matching.`,
      answer: `THD ≈ 27 % (31 % with all orders), RMS 207 A, distortion factor 0.965. Twelve-pulse leaves about 12 %.`,
    },
    {
      id: 'p9p2', level: 2,
      statement: `A 400 V bus has a short-circuit impedance equivalent to 0.02 Ω at 50 Hz (purely inductive). A drive injects 40 A of 5th-harmonic current into it. What 5th-harmonic voltage does it produce? Then add a 100 kvar capacitor bank on the bus: estimate the resonant order and comment.`,
      solution: `**Network reactance at the 5th:** inductive reactance scales with frequency: $X_5 = 5 \\times 0.02 = 0.10\\ \\Omega$.

**5th-harmonic voltage (phase):** $40 \\times 0.10 = 4.0\\ \\text{V}$, i.e. $4.0/231 = 1.7\\ \\%$ of the phase voltage — within the 5 % individual-harmonic limit for ≤1 kV.

**Short-circuit power:** $S_{sc} = V^2/X = 400^2/0.02 = 8\\ \\text{MVA}$.

**Resonance with 100 kvar:**

$$h_r = \\sqrt{\\frac{8}{0.1}} = \\sqrt{80} = 8.9$$

Not at the 5th or 7th, but between the 7th and 11th, and resonances amplify neighbouring orders too. Adding more capacitor steps lowers $h_r$: at 300 kvar, $h_r = \\sqrt{26.7} = 5.2$ — right on top of the 5th. An automatic power-factor controller switching steps in and out will sweep the resonance across the 5th and 7th during the day. This is why capacitor banks near drives should be detuned.`,
      answer: `About 4 V (1.7 %) of 5th-harmonic voltage. With 100 kvar the resonance is near the 9th; with 300 kvar it would sit near the 5th — detune the bank.`,
    },
    {
      id: 'p9p3', level: 3,
      statement: `A 400 V building supplied by a 1000 kVA transformer (impedance 6 %) has a maximum demand current of 1200 A. Its drives and IT loads produce 5th 90 A, 7th 60 A, 11th 35 A, 13th 25 A. Assess against IEEE 519-2014 current limits (for $I_{sc}/I_L$ between 20 and 50: individual odd harmonics below the 11th ≤ 7.0 %, 11th–16th ≤ 3.5 %, TDD ≤ 8.0 %) and the 8 % voltage THD limit. Recommend mitigation.`,
      solution: `**Short-circuit current:** rated current $1000/(\\sqrt3 \\times 0.4) = 1443\\ \\text{A}$; $I_{sc} = 1443/0.06 = 24\\ \\text{kA}$. $I_{sc}/I_L = 24\\,000/1200 = 20$ — at the boundary; use the 20–50 row.

**Individual harmonics as % of $I_L$:**
- 5th: 90/1200 = 7.5 % (limit 7.0 %) — **fails**
- 7th: 5.0 % — passes
- 11th: 2.9 % — passes
- 13th: 2.1 % — passes

**TDD:** $\\sqrt{90^2 + 60^2 + 35^2 + 25^2}/1200 = 116.8/1200 = 9.7\\ \\%$ (limit 8.0 %) — **fails**.

**Voltage distortion.** Transformer reactance $X = 0.06 \\times 400^2/10^6 = 9.6\\ \\text{m}\\Omega$ at 50 Hz; at harmonic $h$, $hX$:
- 5th: $90 \\times 0.048 = 4.32\\ \\text{V}$
- 7th: $60 \\times 0.0672 = 4.03\\ \\text{V}$
- 11th: $35 \\times 0.1056 = 3.70\\ \\text{V}$
- 13th: $25 \\times 0.1248 = 3.12\\ \\text{V}$

$V_{THD} = \\sqrt{4.32^2 + 4.03^2 + 3.70^2 + 3.12^2}/231 = 7.6/231 = 3.3\\ \\%$ at the transformer's LV terminals (ignoring upstream impedance) — within 8 %.

**Assessment.** Voltage is acceptable, but the current limits at the point of common coupling are exceeded, driven by the 5th harmonic.

**Mitigation**, in order of cost:
1. **Line reactors or DC chokes** on the drives that lack them — typically halves their 5th and 7th.
2. If still short, an **active harmonic filter** of perhaps 100–150 A at the main switchboard, which handles mixed and changing loads.
3. For new large drives, specify **active front ends** or 18-pulse input.
4. Check any power-factor capacitors on the bus for resonance and detune them.`,
      answer: `The 5th harmonic (7.5 %) and TDD (9.7 %) exceed the limits; voltage THD (~3.3 %) is fine. Add reactors on drives first, then an active filter if needed; specify active front ends for new drives; detune any capacitors.`,
    },
  ],
}
