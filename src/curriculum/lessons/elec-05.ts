import type { WrittenLesson } from './index'

export const elec05: WrittenLesson = {
  id: 'elec-05',
  sections: [
    {
      stage: 'history',
      title: 'An idea on a ferry, and a chip for a dollar',
      blocks: [
        { kind: 'prose', text: `In the 1920s the long-distance telephone network was strangled by its amplifiers. Vacuum-tube repeaters every few dozen miles drifted with temperature, ageing and supply voltage, and their distortion piled up along the line until speech was unintelligible.

On the morning of 2 August 1927, crossing the Hudson on the Lackawanna ferry to work, **Harold Stephen Black** of Bell Labs wrote the solution on the margin of his copy of *The New York Times*: build an amplifier with far *more* gain than needed, and feed a fraction of its output back to subtract from the input. The overall gain then depends almost entirely on the feedback network — a pair of stable passive components — and hardly at all on the unruly amplifier. The patent office was sceptical for nine years; the idea underlies all of modern electronics.

During the Second World War, analogue computers for gun directors used high-gain feedback amplifiers to add, integrate and differentiate. In 1947 **John Ragazzini**, Robert Randall and Frederick Russell named them **operational amplifiers**, because they performed mathematical operations. **George A. Philbrick** sold the first commercial one, the K2-W, a plug-in module with two vacuum tubes, in 1952.

Integration made them universal. At Fairchild, **Bob Widlar** designed the μA702 (1963) and μA709 (1965), the first successful monolithic op-amps. In 1968 Fairchild's **Dave Fullagar** designed the **μA741**, with internal frequency compensation and short-circuit protection: it simply worked, cost little and became the most widely used analogue chip in history. Its pin-out is still standard.` },
      ],
    },
    {
      stage: 'need',
      title: 'Precision from imprecise parts',
      blocks: [
        { kind: 'prose', text: `Transistor gain varies with temperature, current and from one device to the next ([[elec-03|β is never reliable]]). An amplifier built from transistors alone has a gain that may be "about 200" but never exactly 200, and that drifts.

Instruments, sensors, audio, control systems and data converters need gains of exactly 10 or exactly 1, summing that is truly linear, and filters whose corner frequency is set by an R and a C. Black's insight is to stop trying to make the amplifier precise, and instead make it *enormous* and let feedback do the work. An op-amp is the standard package for that: a differential amplifier with gain of $10^5$–$10^7$, designed to be used only with feedback.

With an op-amp and a few resistors, you can build almost any linear function to a precision limited only by the resistors.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'What enormous gain does under feedback',
      blocks: [
        { kind: 'prose', text: `An op-amp has two inputs, non-inverting (+) and inverting (−), and one output:

$$v_{out} = A\\,(v_+ - v_-)$$

with $A$ huge — a hundred thousand or more. On its own it is nearly useless: a 100 µV difference would drive the output to the rails.

Now connect a voltage divider from the output to the inverting input, so that $v_- = \\beta v_{out}$, and apply the signal to the + input. Then

$$v_{out} = A(v_{in} - \\beta v_{out}) \\;\\Rightarrow\\; \\frac{v_{out}}{v_{in}} = \\frac{A}{1 + A\\beta}$$

If $A\\beta \\gg 1$, this is simply $1/\\beta$. The gain is set by the divider's ratio. $A$ has dropped out.

Look at what the inputs must be doing: $v_+ - v_- = v_{out}/A$, which is microvolts. So, with negative feedback working, **the op-amp drives its output to whatever value makes its two inputs equal**. That observation — the "virtual short" — turns every op-amp circuit into easy algebra.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'An obsessive servant',
      blocks: [
        { kind: 'prose', text: `Think of the op-amp as a servant with a single obsession: keep the two inputs at exactly the same voltage. It can do only one thing to achieve this — move its output — and it will move it as far as needed, very quickly.

Wire the output back to the inverting input through some network, and the servant will find the output voltage that makes the inverting input match the non-inverting one. You can then work out the output by asking: *what output would make the inputs equal?*

Two golden rules, valid whenever negative feedback is working and the output is not stuck at a rail:

1. **No voltage between the inputs** — they are at the same potential (the virtual short).
2. **No current into the inputs** — their input resistance is so high that the input current can be ignored.

With these two rules, the inverting amplifier, the non-inverting amplifier, the summer, the integrator, the difference amplifier and dozens more are one-line calculations.

The servant has limits. It cannot drive its output beyond its supply rails. It cannot move the output faster than a maximum rate (slew rate). Its enormous gain falls with frequency, so at high frequencies there is less of it to spare. And it is not perfectly obsessive: a small built-in offset means it actually balances the inputs to within a millivolt or so, not exactly.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Inside the triangle',
      blocks: [
        { kind: 'prose', text: `A classic op-amp has three stages.

**Input differential pair.** Two matched transistors sharing a tail current amplify the difference between the inputs and reject what is common to both ([[elec-03|differential pairs]]). Bipolar input stages give low voltage noise and offset but draw bias current; MOSFET or JFET inputs draw picoamps.

**Gain stage.** A high-gain stage, often a single transistor with an active load, provides most of the voltage gain. A small capacitor around it — the **compensation capacitor** — makes the gain fall at 20 dB per decade from a low frequency (often below 100 Hz), so that by the time the inner stages add phase shift, the gain has fallen below one. Without it, the amplifier would oscillate as soon as feedback was applied.

**Output stage.** A push-pull emitter follower that can source and sink current into a load, with current limiting.

**Consequences of compensation.** Because gain falls at 20 dB/decade, gain × frequency is constant over most of the range: the **gain–bandwidth product** (GBW). A 1 MHz op-amp has gain 100 at 10 kHz and gain 1 at 1 MHz. Feedback trades this loop gain for precision: at any frequency, the closed-loop gain cannot exceed the open-loop gain.

**Slew rate.** The compensation capacitor must be charged by the input stage's limited current, so the output can change no faster than $I/C$ — the slew rate, 0.5 V/µs for a 741, hundreds or thousands of V/µs for fast parts. It limits large, fast signals regardless of the gain–bandwidth.

**Offsets and bias.** Mismatches in the input pair produce an input **offset voltage** (microvolts to millivolts), and the input transistors draw **bias currents**. Both appear at the output multiplied by the noise gain.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The standard configurations',
      blocks: [
        { kind: 'equation',
          tex: '\\frac{v_o}{v_i} = 1 + \\frac{R_f}{R_g}',
          name: 'Non-inverting amplifier',
          meaning: `Signal into +; output fed back to − through $R_f$, with $R_g$ to ground. Very high input resistance. Gain at least 1; with $R_f = 0$ it is a unity-gain buffer (voltage follower).`,
          symbols: [{ sym: 'R_f, R_g', desc: 'feedback and ground resistors', unit: 'Ω' }] },
        { kind: 'equation',
          tex: '\\frac{v_o}{v_i} = -\\frac{R_f}{R_{in}}',
          name: 'Inverting amplifier',
          meaning: `Signal into − through $R_{in}$; + grounded. The − input is a *virtual ground*: the input resistance is $R_{in}$. Several inputs each through their own resistor make a summing amplifier.`,
          symbols: [] },
        { kind: 'equation',
          tex: 'v_o(t) = -\\frac{1}{RC}\\int v_i\\,dt',
          name: 'Integrator',
          meaning: `Replace $R_f$ with a capacitor. The input current $v_i/R$ flows into the capacitor; the output is the integral. The heart of analogue computers, PI controllers and active filters.`,
          symbols: [] },
        { kind: 'equation',
          tex: 'A_{CL} = \\frac{A}{1 + A\\beta}, \\qquad f_{-3dB} \\approx \\frac{GBW}{1/\\beta}',
          name: 'Finite gain and bandwidth',
          meaning: `With finite open-loop gain the closed-loop gain falls short of $1/\\beta$ by a fraction of about $1/(A\\beta)$. Bandwidth is the gain–bandwidth product divided by the noise gain $1/\\beta$.`,
          symbols: [
            { sym: 'A', desc: 'open-loop gain', unit: '' },
            { sym: '\\beta', desc: 'feedback fraction', unit: '' },
            { sym: 'GBW', desc: 'gain–bandwidth product', unit: 'Hz' },
          ] },
        { kind: 'equation',
          tex: 'f_{FP} = \\frac{SR}{2\\pi V_p}',
          name: 'Full-power bandwidth',
          meaning: `The highest frequency at which a sine of peak amplitude $V_p$ can be reproduced without slew-rate distortion: the sine's maximum slope, $2\\pi fV_p$, must not exceed the slew rate.`,
          symbols: [{ sym: 'SR', desc: 'slew rate', unit: 'V/s' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A non-inverting amplifier, ideal and real',
      blocks: [
        { kind: 'example',
          title: 'Gain of 11 with a general-purpose op-amp',
          given: `A non-inverting amplifier with $R_f = 47\\ \\text{k}\\Omega$ and $R_g = 4.7\\ \\text{k}\\Omega$. Op-amp: open-loop gain $10^5$, GBW 1 MHz, slew rate 0.5 V/µs, input offset voltage 2 mV.`,
          find: `The ideal gain, the actual gain with finite $A$, the bandwidth, the full-power bandwidth for 10 V peak output, and the output offset.`,
          steps: [
            { text: `**Ideal gain:**`, tex: '1 + \\frac{47}{4.7} = 11, \\qquad \\beta = \\frac{1}{11}' },
            { text: `**Finite open-loop gain:**`, tex: 'A_{CL} = \\frac{10^5}{1 + 10^5/11} = 10.9988 \\quad (\\text{error } 0.011\\ \\%)' },
            { text: `**Small-signal bandwidth:**`, tex: 'f_{-3dB} \\approx \\frac{10^6}{11} = 90.9\\ \\text{kHz}' },
            { text: `**Full-power bandwidth** at 10 V peak:`, tex: 'f_{FP} = \\frac{0.5\\times10^6}{2\\pi \\times 10} = 7.96\\ \\text{kHz}' },
            { text: `**Output offset.** The offset appears at the input and is amplified by the noise gain, 11:`, tex: 'V_{o,offset} = 11 \\times 2\\ \\text{mV} = 22\\ \\text{mV}' },
          ],
          answer: `Gain 11 (10.9988 with finite open-loop gain); small-signal bandwidth 91 kHz; but a 10 V peak sine distorts above 8 kHz; output offset up to 22 mV.`,
          check: `The finite-gain error is $1/(A\\beta) = 11/10^5 = 0.011\\ \\%$, far smaller than 1 % resistor tolerance — the resistors, not the op-amp, set the accuracy at DC. At 50 kHz, where the open-loop gain has fallen to 20, the loop gain $A\\beta$ is under 2 and the error is large: precision is a low-frequency property. And for large signals the slew rate, not GBW, is the binding limit — a common trap.` },
      ],
    },
    {
      stage: 'applications',
      title: 'A few resistors and an op-amp',
      blocks: [
        { kind: 'prose', text: `**Amplifiers and buffers.** Sensor preamplifiers, audio stages, the unity-gain buffer that isolates a high-impedance source from its load.

**Summing and difference amplifiers.** Mixing desks; the difference amplifier that measures a voltage across a current-sense resistor while rejecting the common-mode voltage on both ends ([[elec-06|instrumentation amplifiers]]).

**Integrators and differentiators.** Analogue PI and PID controllers in power supplies and motor drives; charge amplifiers for piezoelectric sensors.

**Active filters.** Low-pass, high-pass and band-pass filters with gain and no inductors, set by RC values ([[elec-06|signal conditioning]]).

**Precision rectifiers and peak detectors.** A diode inside the feedback loop has its 0.6 V drop divided by the loop gain, so millivolt signals can be rectified accurately.

**Transimpedance amplifiers.** A photodiode current into a virtual ground produces an output voltage $-I R_f$: optical receivers, light meters, and the front end of fibre links.

**Comparators and oscillators.** Without negative feedback (or with positive feedback) an op-amp switches between its rails: comparators, Schmitt triggers and relaxation oscillators — although dedicated comparators are faster.

**Voltage regulators and references.** The error amplifier in every linear regulator is an op-amp comparing a divided-down output with a reference.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Making real op-amp circuits work',
      blocks: [
        { kind: 'prose', text: `**Choose the op-amp for the limiting parameter.** For DC precision: offset voltage and its drift, bias current. For audio: noise and distortion. For speed: GBW and slew rate. For battery circuits: supply current and rail-to-rail inputs and outputs. No op-amp is best at everything.

**Respect the output swing and common-mode range.** Classic op-amps cannot drive their output within a volt or two of either rail, nor accept inputs near the rails; rail-to-rail parts can, approximately. Single-supply designs need an input bias at mid-supply.

**Decouple the supplies.** A 100 nF ceramic capacitor at each supply pin, close to the chip. Without it, fast op-amps oscillate through supply-line coupling.

**Watch capacitive loads.** A capacitor on the output adds phase lag inside the loop and can make the amplifier ring or oscillate. A small series resistor isolates it.

**Balance bias currents.** For bipolar-input op-amps, make the resistance seen from each input equal, so that bias currents produce equal and cancelling voltages.

**Resistor values.** Too low and the op-amp must drive heavy currents into the feedback network; too high and bias currents, thermal noise and stray capacitance degrade performance. 1–100 kΩ suits most general-purpose designs.

**Stability.** Unity-gain stable op-amps tolerate any resistive feedback; decompensated ones need a minimum gain. Capacitance at the inverting input (cable, photodiode) adds a pole in the feedback path and may need a small capacitor across $R_f$.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where the golden rules fail',
      blocks: [
        { kind: 'prose', text: `**Saturation.** If the circuit asks for an output beyond the rails, the output stops at the rail, the loop opens, and the virtual short no longer holds: the inputs can then differ by volts.

**Frequency.** Loop gain falls with frequency. At high frequencies the virtual short weakens, gain falls, distortion rises and output impedance rises.

**Slew rate.** Large fast signals are rate-limited regardless of small-signal bandwidth. The output turns into a triangle.

**DC errors.** Offset voltage, bias currents and their temperature drift set a floor on DC accuracy; chopper-stabilised or auto-zero op-amps reduce offset to microvolts.

**Noise.** Every op-amp has input voltage and current noise; together with resistor thermal noise they set the smallest signal that can be resolved ([[elec-06|noise]]).

**Common-mode and supply rejection are finite.** Typical CMRR of 80–120 dB falls with frequency; supply ripple leaks through at a level set by PSRR.

**Positive feedback by accident.** Swapped inputs, layout coupling or a reactive load can turn negative feedback into positive, and the "amplifier" becomes an oscillator.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'e5q1', type: 'mcq',
      prompt: `In a correctly working negative-feedback op-amp circuit, why can the two input voltages be treated as equal?`,
      choices: [
        { text: `Because the inputs are internally connected`, why: 'They are not; the input resistance between them is very high.' },
        { text: `Because the open-loop gain is so large that the output only needs a microvolt-level input difference; the feedback drives the output to whatever makes the inputs equal`, correct: true, why: 'Correct. $v_+ - v_- = v_{out}/A$, which is tiny for any reasonable output.' },
        { text: `Because both are always at ground`, why: 'Only in inverting configurations with + grounded is the − input at (virtual) ground.' },
        { text: `Because op-amps have zero output resistance`, why: 'Low output resistance helps, but it is the high gain with feedback that equalises the inputs.' },
      ],
      solution: `The output is $A(v_+ - v_-)$. With $A = 10^5$ and an output of a few volts, the difference is tens of microvolts. As long as negative feedback is in place and the output is not stuck at a rail, the op-amp will settle where the difference is that tiny, so for analysis the inputs can be treated as equal. This is the virtual short.`,
    },
    {
      id: 'e5q2', type: 'numeric',
      prompt: `An inverting amplifier has $R_{in} = 10\\ \\text{k}\\Omega$ and $R_f = 220\\ \\text{k}\\Omega$. What is its voltage gain?`,
      answer: -22, unit: 'V/V', tolerance: 0.01,
      solution: `$$\\frac{v_o}{v_i} = -\\frac{R_f}{R_{in}} = -\\frac{220}{10} = -22$$

The input resistance seen by the source is $R_{in} = 10\\ \\text{k}\\Omega$, because the inverting input is a virtual ground.`,
      hint: `Gain is minus the ratio of feedback to input resistance.`,
    },
    {
      id: 'e5q3', type: 'numeric',
      prompt: `An op-amp with a gain–bandwidth product of 10 MHz is used in a non-inverting amplifier with gain 50. What is the approximate −3 dB bandwidth, in kHz?`,
      answer: 200, unit: 'kHz', tolerance: 0.01,
      solution: `$$f_{-3dB} \\approx \\frac{GBW}{\\text{noise gain}} = \\frac{10\\ \\text{MHz}}{50} = 200\\ \\text{kHz}$$`,
      hint: `Divide the gain–bandwidth product by the closed-loop (noise) gain.`,
    },
    {
      id: 'e5q4', type: 'mcq',
      prompt: `An amplifier with GBW of 1 MHz and gain 2 should have about 500 kHz of bandwidth, yet a 10 V peak, 50 kHz sine at its output is badly distorted into a triangle. Why?`,
      choices: [
        { text: `The gain–bandwidth product is wrong`, why: 'Small-signal bandwidth is indeed about 500 kHz; that is not the issue.' },
        { text: `The required output slope, $2\\pi fV_p = 3.1\\ \\text{V/µs}$, exceeds the op-amp’s slew rate`, correct: true, why: 'Correct. Slew rate limits large, fast signals independently of small-signal bandwidth.' },
        { text: `The output is clipping at the rails`, why: 'Clipping flattens the peaks; slew limiting turns the sine into a triangle.' },
        { text: `The feedback resistors are too large`, why: 'Resistor values do not produce triangular distortion.' },
      ],
      solution: `A sine $V_p\\sin(2\\pi ft)$ has maximum slope $2\\pi fV_p = 2\\pi \\times 50\\,000 \\times 10 = 3.14\\ \\text{V/µs}$. A general-purpose op-amp with a slew rate of 0.5 V/µs cannot follow it; the output ramps at the maximum rate and turns into a triangle. Small-signal bandwidth describes small signals; slew rate limits large ones.`,
    },
    {
      id: 'e5q5', type: 'mcq',
      prompt: `What problem was Harold Black's negative-feedback amplifier of 1927 invented to solve?`,
      choices: [
        { text: `Making radio transmitters more powerful`, why: 'The problem was in telephone repeaters, not transmitters.' },
        { text: `The drift and distortion of vacuum-tube repeater amplifiers in long-distance telephone lines`, correct: true, why: 'Correct. Feedback made the gain depend on stable passive parts and cut distortion dramatically.' },
        { text: `Analogue computing for gun directors`, why: 'That was a later application, in the 1940s.' },
        { text: `Integrating amplifiers on silicon chips`, why: 'Integrated op-amps came in the 1960s.' },
      ],
      solution: `Long-distance telephone lines needed many repeater amplifiers in cascade. Their tube gain drifted and their distortion accumulated. Black's idea, conceived on the Lackawanna ferry on 2 August 1927, was to use an amplifier with excess gain and feed back a fraction of the output: the gain then depends on the stable feedback network, and distortion is reduced by the same factor that the gain is. Every op-amp circuit applies his idea.`,
    },
  ],

  problems: [
    {
      id: 'e5p1', level: 1,
      statement: `Design a summing amplifier that produces $v_o = -(2v_1 + 0.5v_2)$ using a feedback resistor of $20\\ \\text{k}\\Omega$. What input resistance does each source see?`,
      solution: `For an inverting summer, each input contributes $-(R_f/R_k)v_k$ because the input currents $v_k/R_k$ all flow into the virtual ground and then through $R_f$.

$$\\frac{R_f}{R_1} = 2 \\;\\Rightarrow\\; R_1 = 10\\ \\text{k}\\Omega, \\qquad \\frac{R_f}{R_2} = 0.5 \\;\\Rightarrow\\; R_2 = 40\\ \\text{k}\\Omega$$

(Use 39 kΩ in series with 1 kΩ, or a 40.2 kΩ E96 resistor.)

**Input resistances:** each source sees its own resistor to a virtual ground — $10\\ \\text{k}\\Omega$ and $40\\ \\text{k}\\Omega$ — and the inputs do not interact with each other. That isolation is why the inverting summer is the standard mixer.`,
      answer: `$R_1 = 10\\ \\text{k}\\Omega$, $R_2 = 40\\ \\text{k}\\Omega$; each source sees its own resistor, 10 kΩ and 40 kΩ, with no interaction.`,
    },
    {
      id: 'e5p2', level: 2,
      statement: `A photodiode produces up to $2\\ \\mu\\text{A}$. Design a transimpedance amplifier giving 2 V full-scale. With an op-amp of 10 MHz GBW and a total input capacitance (photodiode plus op-amp) of 20 pF, estimate the bandwidth if a feedback capacitor is chosen for a well-damped response using the common rule $C_f \\approx \\sqrt{C_{in}/(2\\pi R_f\\,GBW)}$.`,
      solution: `**Feedback resistor:**

$$R_f = \\frac{2\\ \\text{V}}{2\\ \\mu\\text{A}} = 1\\ \\text{M}\\Omega$$

**Feedback capacitor.** Without one, the input capacitance and $R_f$ add a pole in the feedback path, and the loop rings or oscillates.

$$C_f \\approx \\sqrt{\\frac{20\\times10^{-12}}{2\\pi \\times 10^6 \\times 10^7}} = \\sqrt{3.18\\times10^{-25}} = 0.56\\ \\text{pF}$$

**Bandwidth**, set by $R_f$ and $C_f$:

$$f_{-3dB} \\approx \\frac{1}{2\\pi R_f C_f} = \\frac{1}{2\\pi \\times 10^6 \\times 0.56\\times10^{-12}} = 284\\ \\text{kHz}$$

**Practical notes.** 0.56 pF is comparable to the stray capacitance of a resistor and its pads; layout determines it as much as any component. For more bandwidth, lower $R_f$ (and accept smaller output, adding gain afterwards), reduce input capacitance (smaller photodiode, reverse bias), or use a faster op-amp. This trade between gain, bandwidth and noise is the central problem in optical receiver design.`,
      answer: `$R_f = 1\\ \\text{M}\\Omega$; $C_f \\approx 0.56\\ \\text{pF}$; bandwidth about 280 kHz.`,
    },
    {
      id: 'e5p3', level: 3,
      statement: `A thermocouple amplifier must have a gain of 200 and DC accuracy better than 0.1 % of a 10 mV full-scale input over 0–50 °C. Compare a general-purpose op-amp (offset 2 mV, drift 10 µV/K, $A = 10^5$, bias current 80 nA) with a zero-drift op-amp (offset 5 µV, drift 0.02 µV/K, $A = 10^6$, bias current 200 pA), using $R_g = 1\\ \\text{k}\\Omega$ and $R_f = 199\\ \\text{k}\\Omega$.`,
      solution: `**Error budget:** 0.1 % of 10 mV = **10 µV referred to the input**.

**General-purpose op-amp:**

- Offset: 2 mV — two hundred times the budget. Can be trimmed at one temperature…
- …but drift over 50 K: $10 \\times 50 = 500\\ \\mu\\text{V}$ — still fifty times the budget.
- Bias current through the source and $R_f\\|R_g \\approx 1\\ \\text{k}\\Omega$: $80\\ \\text{nA} \\times 1\\ \\text{k}\\Omega = 80\\ \\mu\\text{V}$ (reducible by balancing, but the difference between the two bias currents remains).
- Finite gain error: $1/(A\\beta) = 200/10^5 = 0.2\\ \\%$ — twice the budget by itself (calibrated out, it would still drift).

**Zero-drift op-amp:**

- Offset 5 µV; drift $0.02 \\times 50 = 1\\ \\mu\\text{V}$.
- Bias: $200\\ \\text{pA} \\times 1\\ \\text{k}\\Omega = 0.2\\ \\mu\\text{V}$.
- Gain error $200/10^6 = 0.02\\ \\%$, i.e. 2 µV equivalent at full scale.

Root-sum-square: $\\sqrt{5^2 + 1^2 + 0.2^2 + 2^2} = 5.5\\ \\mu\\text{V}$ — within budget.

**The resistors matter too.** The gain is $1 + R_f/R_g$; a 0.1 % budget demands resistors of 0.05 % tolerance, or a ratio-matched pair with low temperature coefficient (a few ppm/K), or calibration. Thermoelectric voltages at the copper–resistor junctions (microvolts per kelvin) must be kept symmetric.

**Conclusion.** For microvolt-level DC work the op-amp's offset and drift dominate everything else, and a general-purpose part cannot meet the specification even with trimming. Zero-drift (chopper or auto-zero) amplifiers continuously measure and cancel their own offset, and are the standard choice for thermocouples, strain gauges and current shunts ([[elec-08|sensors]]).`,
      answer: `Budget 10 µV. The general-purpose part fails by orders of magnitude (2 mV offset, 500 µV drift, 0.2 % gain error). The zero-drift part totals about 5.5 µV and meets it — provided the gain resistors are matched to about 0.05 %.`,
    },
  ],
}
