import type { WrittenLesson } from './index'

export const pe07: WrittenLesson = {
  id: 'pe-07',
  sections: [
    {
      stage: 'history',
      title: 'Three ways to place the same pulses',
      blocks: [
        { kind: 'prose', text: `In 1964 **Arnold Schönung** and **Herbert Stemmler** of Brown Boveri described what became the textbook method of pulse-width modulation: compare a sinusoidal reference with a high-frequency triangular carrier and switch whenever they cross ([[pe-06|inverters]]). It was simple to build with analogue comparators, and it made variable-frequency drives practical.

Engineers soon noticed that sinusoidal PWM wasted part of the DC link: a three-phase inverter's line voltage could never reach the full DC voltage. In the late 1970s and 1980s it was shown that adding a **third harmonic** to each phase's reference — invisible in the line-to-line voltage, because it is the same in all three phases — flattens the reference's peaks and lets the fundamental grow by about 15 % without overmodulating.

The same result arrives from a different direction. In 1959 the Hungarian engineers **Péter Kovács** and **István Rácz** had developed the **space-vector** (space-phasor) description of three-phase machines, treating the three phase quantities as a single rotating vector ([[mach-03|rotating fields]]). In the 1980s, with microprocessors able to compute switching times in real time, **space-vector modulation** — choosing the inverter's eight possible switch states and their durations to synthesise a rotating reference vector — was developed and popularised, notably by **van der Broeck, Skudelny and Stanke** in 1988. It turned out to be equivalent to a particular zero-sequence injection, and it became the standard in digital drives.

A third family computes switching angles offline: **selective harmonic elimination**, formulated by **Hasmukh Patel** and **Richard Hoft** in 1973, solves for a few switching angles per cycle that cancel chosen harmonics — ideal for very high-power converters that can switch only a few times per cycle.` },
      ],
    },
    {
      stage: 'need',
      title: 'Which pulses, and when',
      blocks: [
        { kind: 'prose', text: `A three-phase inverter's six switches can be set in only eight combinations. Every waveform it produces is a sequence of those states. The **modulation strategy** decides which states to use, in what order and for how long. It is a software decision, but it determines:

- **Voltage utilisation:** how much fundamental voltage you get from a given DC link — which sets whether a 400 V motor can be run at full voltage from rectified 400 V mains.
- **Harmonic content:** how large the ripple currents are, and at which frequencies — which sets filter size, motor losses and acoustic noise.
- **Switching losses:** how many transitions per period, and at which currents.
- **Common-mode voltage:** the voltage of the motor's star point relative to earth, which drives bearing currents and EMI.

Choosing a strategy means trading these against each other.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Carriers, zero sequence and space vectors',
      blocks: [
        { kind: 'prose', text: `**Sinusoidal PWM (SPWM).** Each phase leg compares its own sinusoidal reference, amplitude $m_a$, with a shared triangular carrier. Each leg's average output voltage, measured from the DC midpoint, is $m_a\\tfrac{V_{dc}}{2}\\sin(\\omega t - \\phi_k)$. The line-to-line fundamental peaks at $\\sqrt3 \\times m_aV_{dc}/2$, so at $m_a = 1$ the line RMS is only $0.612V_{dc}$.

**The loophole.** The load — a motor or a three-wire grid connection — responds only to line-to-line voltages. Anything added *equally* to all three phase references (a **zero-sequence** component) cancels in every line voltage. So add one. A third harmonic of one-sixth the fundamental flattens each phase reference's peak to $0.866$ of its fundamental's, letting $m_a$ rise to $1.155$ before the reference touches the carrier's peak: 15.5 % more line voltage, with no extra distortion in the line voltages.

**Space-vector modulation (SVPWM).** Combine the three phase voltages into one rotating vector. The eight switch states give six **active vectors** of fixed length, 60° apart, forming a hexagon, and two **zero vectors** (all upper or all lower switches on). Any reference vector inside the hexagon can be synthesised, on average over a switching period, by spending the right time on the two adjacent active vectors and the rest on the zero vectors. The largest circle that fits inside the hexagon gives exactly the same 15.5 % gain as third-harmonic injection — because SVPWM is, mathematically, SPWM with a particular zero-sequence signal added.

**Six-step.** Beyond the hexagon's inscribed circle, the inverter can still go further, ultimately to **six-step** operation — each switch on for 180° — which gives the maximum possible fundamental, $0.78V_{dc}$ line RMS, at the cost of large low-order harmonics.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Lifting all three boats together',
      blocks: [
        { kind: 'prose', text: `Picture three boats tied to the same rope, each bobbing on its own sine wave a third of a cycle apart, in a lock whose walls are the DC rails. What the load "sees" is only the *differences* between the boats' heights. Sinusoidal PWM keeps the water level fixed; the highest boat hits the top wall when its swing reaches half the lock's height.

But at the moment one boat is at its highest, the other two are well below the middle. Raise and lower the whole water level cleverly — down a little when one boat peaks, up a little when one troughs — and every boat stays inside the walls with larger swings. The differences between boats, which are all the load cares about, grow by 15 %. That changing water level is the zero-sequence injection, and space-vector modulation is one particularly neat recipe for it.

The price is that the boats' heights relative to the ground — the **common-mode voltage** — move around more. Motors feel that as current through their bearings.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Harmonics, losses and the zero vectors',
      blocks: [
        { kind: 'prose', text: `**Where the harmonics go.** In carrier-based PWM, output harmonics cluster in sidebands around the carrier frequency and its multiples: $m_f$, $m_f \\pm 2$, $2m_f \\pm 1$… where $m_f = f_{carrier}/f_1$ is the frequency modulation ratio. In three-phase systems, carrier harmonics that are triplen (multiples of three) appear equally in all phases and cancel in line voltages; choosing $m_f$ as an odd multiple of 3 maximises this cancellation when it is low (in high-power converters with low switching frequency). With a high carrier frequency, the low-order spectrum is essentially clean.

**Ripple and the zero vectors.** Where the zero-vector time is placed within each period changes the harmonic ripple. Symmetric placement — half at each end of the period, all at $000$ or $111$ in alternation — gives the lowest current ripple, and is standard SVPWM.

**Discontinuous PWM.** Alternatively, use only one of the two zero vectors for a 60° stretch, clamping one phase to a rail so that it does not switch at all. Each leg rests for a third of the cycle: switching losses fall by about a third — or the carrier frequency can be raised by half for the same loss. Clamping during the phase's peak current maximises the saving. The cost is higher ripple at low modulation.

**Overmodulation.** Beyond $m_a = 1$ (SPWM) or the inscribed circle (SVPWM), pulses merge; low-order harmonics (5th, 7th) appear and grow until six-step operation. Drives use overmodulation briefly to get the last few per cent of voltage at top speed.

**Common-mode voltage.** The average of the three leg voltages — the inverter's common-mode output — jumps by $V_{dc}/3$ at each transition and reaches $\\pm V_{dc}/2$ during zero vectors. Through the motor's stray capacitances it drives currents to earth through the bearings, pitting them (electrical discharge machining). Modulation schemes that avoid zero vectors reduce it, at the cost of more ripple.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Voltage limits and dwell times',
      blocks: [
        { kind: 'equation',
          tex: 'V_{LL,rms} = \\frac{\\sqrt3}{2\\sqrt2}\\,m_a V_{dc} \\approx 0.612\\,m_aV_{dc} \\quad (\\text{SPWM}, m_a \\le 1)',
          name: 'Sinusoidal PWM, three-phase',
          meaning: `Each leg produces up to $V_{dc}/2$ peak about the midpoint; line voltages are $\\sqrt3$ times larger.`,
          symbols: [] },
        { kind: 'equation',
          tex: 'V_{LL,rms,max} = \\frac{V_{dc}}{\\sqrt2} \\approx 0.707\\,V_{dc} \\quad (\\text{SVPWM or third-harmonic injection})',
          name: 'Linear limit with zero-sequence injection',
          meaning: `The line voltage's peak can equal the DC link: $2/\\sqrt3 = 1.155$ times the SPWM limit.`,
          symbols: [] },
        { kind: 'equation',
          tex: 'V_{LL,rms,six\\text{-}step} = \\frac{\\sqrt6}{\\pi}V_{dc} \\approx 0.780\\,V_{dc}',
          name: 'Six-step (maximum possible)',
          meaning: `Square-wave operation of each leg; the absolute ceiling, at the cost of 5th, 7th… harmonics.`,
          symbols: [] },
        { kind: 'equation',
          tex: 'T_1 = T_s\\,m\\sin(60° - \\theta), \\quad T_2 = T_s\\,m\\sin\\theta, \\quad T_0 = T_s - T_1 - T_2, \\quad m = \\frac{\\sqrt3\\,|V_{ref}|}{V_{dc}}',
          name: 'Space-vector dwell times',
          meaning: `Within a sector, the reference at angle θ from the first active vector is synthesised by $T_1$ on that vector, $T_2$ on the next, and $T_0$ on the zero vectors. $|V_{ref}|$ is the space-vector amplitude, equal to the phase-voltage peak.`,
          symbols: [
            { sym: '\\theta', desc: 'angle within the sector (0–60°)', unit: '°' },
            { sym: 'T_s', desc: 'switching period', unit: 's' },
          ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Can a 400 V drive give its motor 400 V?',
      blocks: [
        { kind: 'example',
          title: 'Voltage utilisation and a space-vector period',
          given: `A drive on 400 V three-phase mains rectifies to $V_{dc} \\approx 540\\ \\text{V}$ and feeds a 400 V motor. Separately: a reference of 300 V phase peak from a 600 V link, at θ = 20° in its sector, switching period 100 µs.`,
          find: `The maximum motor line voltage with SPWM, SVPWM and six-step; and the space-vector dwell times.`,
          steps: [
            { text: `**SPWM limit:**`, tex: '0.612 \\times 540 = 331\\ \\text{V}' },
            { text: `**SVPWM limit:**`, tex: '0.707 \\times 540 = 382\\ \\text{V}' },
            { text: `**Six-step:**`, tex: '0.780 \\times 540 = 421\\ \\text{V}' },
            { text: `**Space-vector modulation index:**`, tex: 'm = \\frac{\\sqrt3 \\times 300}{600} = 0.866' },
            { text: `**Dwell times:**`, tex: 'T_1 = 100 \\times 0.866 \\sin 40° = 55.7\\ \\mu\\text{s}, \\quad T_2 = 100 \\times 0.866\\sin 20° = 29.6\\ \\mu\\text{s}, \\quad T_0 = 14.7\\ \\mu\\text{s}' },
          ],
          answer: `With SPWM the motor gets at most 331 V — 17 % short of 400 V. SVPWM gives 382 V (95 %); only overmodulation towards six-step reaches 400 V and beyond. The space-vector period splits into 55.7 µs, 29.6 µs and 14.7 µs of zero vectors.`,
          check: `This is why every modern drive uses SVPWM or equivalent injection, and why at full speed many drives overmodulate slightly or accept running the motor a few per cent under rated voltage (with correspondingly more current for the same torque). Note also that 540 V is the no-load link voltage; under load, ripple and line impedance lower it further.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Which modulation, where',
      blocks: [
        { kind: 'prose', text: `**Industrial drives and EV traction:** SVPWM (or equivalent min–max injection) at 4–16 kHz, discontinuous PWM at high modulation to save switching loss, overmodulation at top speed.

**Grid-tied inverters:** carrier-based PWM with injection, at fixed switching frequency for predictable filter design ([[pe-12|grid connection]]).

**High-power, low-switching-frequency converters** (medium-voltage drives, traction at several megawatts): synchronised PWM with $m_f$ an odd multiple of 3, or selective harmonic elimination with optimised pulse patterns computed offline.

**Multilevel converters:** level-shifted or phase-shifted carriers, or nearest-level modulation with very many levels ([[pe-08|multilevel]]).

**Single-phase inverters:** unipolar PWM ([[pe-06|single-phase bridge]]).

**Random or spread-spectrum PWM:** varying the switching frequency to spread acoustic and electromagnetic noise across a band instead of concentrating it in a whistle.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Implementing modulation',
      blocks: [
        { kind: 'prose', text: `**Use the timer hardware.** Centre-aligned counters with three compare registers implement SPWM and SVPWM directly; the dead time and complementary outputs come from the timer too ([[elec-09|timers]]).

**Min–max injection is the easy SVPWM.** Subtract the average of the largest and smallest phase references from all three: $v_{0} = -\\tfrac12(\\max + \\min)$. The result is identical to symmetric SVPWM and needs no sector logic.

**Update at the carrier peaks.** Load new compare values at the top and/or bottom of the triangle, so pulses stay symmetric and current samples taken at those instants equal the average.

**Compensate dead time and device drops**, especially at low modulation ([[pe-06|dead time]]).

**Mind the minimum pulse width.** Very narrow pulses near the extremes cannot be produced reliably (the switch has not finished turning on before it is told to turn off); clamp or drop them.

**Watch the common mode.** For long motor cables, add common-mode chokes or sine filters, and consider insulated bearings or shaft-grounding rings on larger motors.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'No modulation is free',
      blocks: [
        { kind: 'prose', text: `**The DC link sets a hard ceiling.** No strategy gives more than six-step's $0.78V_{dc}$ line RMS.

**Every strategy trades.** More voltage (overmodulation) means more low-order harmonics; fewer switching losses (discontinuous PWM) means more ripple at low modulation; less common-mode voltage means more ripple or complexity.

**Two-level waveforms always jump by $V_{dc}$.** Whatever the timing, each transition is a full-voltage step with high $dv/dt$, stressing motor insulation (reflected waves on long cables can double the step at the motor terminals). Only more levels or output filters reduce it.

**Real switches deviate.** Dead time, device drops and minimum pulses make the actual output differ from the ideal at low voltage.

**Optimal patterns are inflexible.** Selective harmonic elimination is optimal at each operating point but must be precomputed and stored; transitions between patterns, and fast dynamic control, are harder than with carrier-based PWM.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'p7q1', type: 'numeric',
      prompt: `A three-phase inverter has a 700 V DC link. What is its maximum line-to-line RMS output voltage in the linear range with space-vector modulation, in volts?`,
      answer: 495, unit: 'V', tolerance: 0.01,
      solution: `$$V_{LL,rms} = \\frac{V_{dc}}{\\sqrt2} = \\frac{700}{1.414} = 495\\ \\text{V}$$

With sinusoidal PWM it would be $0.612 \\times 700 = 429\\ \\text{V}$.`,
      hint: `SVPWM's linear limit makes the line-voltage peak equal to the DC link.`,
    },
    {
      id: 'p7q2', type: 'mcq',
      prompt: `Why can a third harmonic be added to each phase reference of a three-phase inverter without distorting the load currents?`,
      choices: [
        { text: `Because motors filter out third harmonics`, why: 'Motors do not filter third harmonics specially; the point is that it never reaches the windings as a line voltage.' },
        { text: `Because the same third harmonic appears in all three phases (zero sequence) and cancels in every line-to-line voltage, which is all a three-wire load responds to`, correct: true, why: 'Correct. Triplen harmonics are in phase across the three phases; differences between phases remove them.' },
        { text: `Because the third harmonic is above the switching frequency`, why: 'It is at three times the fundamental, far below the switching frequency.' },
        { text: `Because the DC link absorbs it`, why: 'It is the line voltages’ structure, not the DC link, that removes it.' },
      ],
      solution: `Third harmonics of the three phases, shifted by 120° in the fundamental, are shifted by 360° — i.e. not at all — at three times the frequency. They are identical in all phases. Line-to-line voltages are differences between phases, so the injected third harmonic cancels exactly. With no neutral connection, no third-harmonic current can flow. The injection only changes each phase's voltage relative to the DC midpoint, flattening the peaks and allowing a larger fundamental.`,
    },
    {
      id: 'p7q3', type: 'numeric',
      prompt: `By what factor does space-vector modulation increase the maximum linear output voltage compared with sinusoidal PWM?`,
      answer: 1.155, unit: '×', tolerance: 0.005,
      solution: `$$\\frac{V_{dc}/\\sqrt2}{(\\sqrt3/(2\\sqrt2))V_{dc}} = \\frac{2}{\\sqrt3} = 1.155$$

A 15.5 % increase from the same DC link.`,
      hint: `Compare 0.707 with 0.612.`,
    },
    {
      id: 'p7q4', type: 'mcq',
      prompt: `What is the main benefit of discontinuous PWM, which clamps each phase to a DC rail for 60° stretches?`,
      choices: [
        { text: `Lower output ripple at every operating point`, why: 'Ripple is generally higher, especially at low modulation index.' },
        { text: `Each leg stops switching for a third of the cycle, cutting switching losses by about a third (or allowing a higher carrier frequency for the same loss)`, correct: true, why: 'Correct. Clamping during the phase’s highest current maximises the saving.' },
        { text: `It eliminates common-mode voltage`, why: 'It still uses zero vectors and produces common-mode voltage.' },
        { text: `It increases the maximum output voltage beyond six-step`, why: 'Nothing exceeds six-step’s fundamental.' },
      ],
      solution: `In space-vector terms, discontinuous PWM uses only one of the two zero vectors in each period, chosen so that one phase stays at a rail and does not switch. Over a cycle each leg rests for 120° in total, so switching transitions — and switching losses — drop by about a third. Timing the clamp to coincide with a phase's current peak saves even more. Drives often switch to discontinuous PWM at high modulation index, where its extra ripple is small.`,
    },
    {
      id: 'p7q5', type: 'mcq',
      prompt: `What did Kovács and Rácz contribute in 1959 that later underlay space-vector modulation?`,
      choices: [
        { text: `The triangular carrier`, why: 'That is carrier-based PWM, associated with Schönung and Stemmler.' },
        { text: `The space-vector (space-phasor) representation of three-phase quantities as a single rotating complex vector`, correct: true, why: 'Correct. It turned three coupled phase equations into one, for machines first and modulation later.' },
        { text: `The thyristor`, why: 'GE introduced the thyristor in 1957.' },
        { text: `Selective harmonic elimination`, why: 'That was Patel and Hoft, 1973.' },
      ],
      solution: `Péter Kovács and István Rácz represented the three phase variables of an AC machine as one complex vector in the plane, rotating at the field's speed. Machine transients became far easier to analyse, and the same picture later showed that a three-phase inverter has six active vectors and two zero vectors — the basis of space-vector modulation and of field-oriented control.`,
    },
  ],

  problems: [
    {
      id: 'p7p1', level: 1,
      statement: `Using min–max zero-sequence injection, compute the three modified phase references at the instant when the sinusoidal references are $v_a = 0.9$, $v_b = -0.2$, $v_c = -0.7$ (normalised to $V_{dc}/2$). Check that the line-to-line references are unchanged.`,
      solution: `**Zero-sequence offset:**

$$v_0 = -\\tfrac12(\\max + \\min) = -\\tfrac12(0.9 + (-0.7)) = -0.1$$

**Modified references:**

$$v_a^* = 0.8, \\qquad v_b^* = -0.3, \\qquad v_c^* = -0.8$$

**Line references:**

- Original: $v_{ab} = 1.1$, $v_{bc} = 0.5$, $v_{ca} = -1.6$.
- Modified: $v_{ab} = 1.1$, $v_{bc} = 0.5$, $v_{ca} = -1.6$. Unchanged.

The largest and smallest references are now symmetric about zero (±0.8), centring the waveform in the available range. At larger modulation indices this keeps all three inside ±1 where plain sine references would exceed it.`,
      answer: `$v_0 = -0.1$; references become 0.8, −0.3, −0.8; line-to-line values are unchanged (1.1, 0.5, −1.6).`,
    },
    {
      id: 'p7p2', level: 2,
      statement: `A medium-voltage drive switches its IGBTs at only 600 Hz to limit losses, feeding a 50 Hz motor. Explain why the carrier should be synchronised with the fundamental and why $m_f = 9$ (450 Hz) or 15 (750 Hz) is preferred to $m_f = 12$. What happens to $m_f$ when the motor slows to 20 Hz at a fixed 600 Hz carrier?`,
      solution: `**Low $m_f$.** At 600 Hz carrier and 50 Hz output, $m_f = 12$: only twelve carrier periods per output cycle. Carrier sidebands sit near 600 Hz ± 100 Hz — the 10th to 14th harmonics of the output — close enough to the fundamental to cause real current harmonics and torque ripple.

**Synchronisation.** If the carrier is not an integer multiple of the output frequency, the pulse pattern drifts from cycle to cycle, producing **subharmonics** (components below the fundamental) and beat frequencies that the motor turns into low-frequency torque pulsation. At low $m_f$ these are significant; at $m_f > 20$ or so they are negligible.

**Odd multiples of 3.** With $m_f$ odd, the pattern has half-wave symmetry, so no even harmonics appear. With $m_f$ a multiple of 3, the dominant carrier harmonics at $m_f$ are identical in all three phases and cancel in the line voltages. $m_f = 9$ or 15 has both properties; $m_f = 12$ has neither: even harmonics and uncancelled carrier components.

**At 20 Hz with a fixed 600 Hz carrier**, $m_f = 30$ — even, but large enough that the problems are small. Practical medium-voltage drives therefore use **gear-shifting** synchronised PWM: $m_f$ steps through values such as 33, 21, 15, 9, 7… as speed rises, keeping the carrier within the allowed switching-frequency band while remaining synchronised and an odd multiple of 3, then move to optimised pulse patterns or six-step at top speed.`,
      answer: `At low $m_f$, unsynchronised carriers create subharmonics; odd multiples of 3 give half-wave symmetry and cancel the carrier harmonics in line voltages. At 20 Hz, $m_f = 30$ is high enough to matter little, but drives step through synchronised odd triplen ratios as speed changes.`,
    },
    {
      id: 'p7p3', level: 3,
      statement: `Show that symmetric SVPWM is equivalent to sinusoidal PWM with min–max zero-sequence injection, by computing the leg duty cycles for the space-vector example (300 V peak reference, 600 V link, θ = 20° in sector I, $T_1 = 55.7\\ \\mu\\text{s}$, $T_2 = 29.6\\ \\mu\\text{s}$, $T_0 = 14.7\\ \\mu\\text{s}$ in a 100 µs period) both ways. Take the reference angle as 20° from phase a.`,
      solution: `**Space-vector side.** In sector I the active vectors are $V_1 = (1,0,0)$ (a up, b and c down) and $V_2 = (1,1,0)$. Symmetric SVPWM splits $T_0$ equally between $(0,0,0)$ and $(1,1,1)$. Fraction of the period each upper switch is on:

- Phase a is up during $T_1$, $T_2$ and $T_0/2$: $d_a = (55.7 + 29.6 + 7.35)/100 = 0.926$.
- Phase b is up during $T_2$ and $T_0/2$: $d_b = (29.6 + 7.35)/100 = 0.370$.
- Phase c is up only during $T_0/2$: $d_c = 0.074$.

**Carrier side.** Phase references at 20° (normalised to $V_{dc}/2 = 300$, so amplitude 1.0):

$$v_a = \\cos 20° = 0.940, \\quad v_b = \\cos(20° - 120°) = -0.174, \\quad v_c = \\cos(20° + 120°) = -0.766$$

Min–max offset: $v_0 = -\\tfrac12(0.940 - 0.766) = -0.087$.

Modified: $v_a^* = 0.853$, $v_b^* = -0.261$, $v_c^* = -0.853$.

Duty cycle of each leg $= (1 + v^*)/2$:

$$d_a = 0.926, \\qquad d_b = 0.370, \\qquad d_c = 0.074$$

**Identical.** Symmetric space-vector modulation and carrier PWM with min–max injection produce the same switching instants. The space-vector picture explains *why* the extra voltage exists (the hexagon), and the carrier picture gives the simplest way to implement it.`,
      answer: `Both methods give leg duty cycles of 0.926, 0.370 and 0.074 — the same switching pattern.`,
    },
  ],
}
