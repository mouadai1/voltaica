import type { WrittenLesson } from './index'

export const circ10: WrittenLesson = {
  id: 'circ-10',
  story: 'A capacitor stores energy in its field; an inductor stores it in its magnetism. Put them together and the energy sloshes between the two, back and forth, like water in a tilted basin \u2014 until resistance drains it away. Every radio, every filter and some of the worst accidents in power systems are this one behaviour.',
  sections: [
    {
      stage: 'history',
      title: 'The oscillating spark',
      blocks: [
        { kind: 'prose', text: `In 1842 Joseph Henry, magnetising needles with the discharge of a Leyden jar, found that the needles were sometimes magnetised the "wrong" way. He suggested that the discharge was not a single rush of current but an oscillation, surging back and forth. Helmholtz made the same suggestion in 1847.

In 1853 William Thomson (later Lord Kelvin) worked out the theory. A capacitor discharging through a circuit with inductance and resistance, he showed, either decays smoothly or oscillates, depending on whether the resistance is above or below a critical value; and he derived the frequency of the oscillation. Between 1857 and 1862 Berend Wilhelm Feddersen photographed Leyden-jar sparks in a rapidly rotating mirror and saw them spread into a train of separate flashes, alternating in direction and dying away \u2014 exactly as Thomson predicted.

The oscillating circuit became the heart of radio. Heinrich Hertz used spark-excited resonant circuits to generate and detect electromagnetic waves in 1887. Oliver Lodge patented "syntonic" tuning \u2014 making transmitter and receiver resonate at the same frequency \u2014 in 1897. From then on, selecting one frequency out of many was a matter of resonance.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why the second-order circuit matters',
      blocks: [
        { kind: 'prose', text: `First-order circuits ([[circ-09|RC and RL]]) relax smoothly towards their final value. Many real systems do not: they overshoot, ring and settle. Wherever both inductance and capacitance are present \u2014 and in real hardware they nearly always are, intended or not \u2014 the behaviour is second order.

- **Filters and tuned circuits** use resonance to select frequencies.
- **Converter filters** (LC output filters, DC-link and cable inductance) can ring and overshoot when switched.
- **Switching transients** in power systems \u2014 energising a capacitor bank, a cable or a transformer \u2014 are damped oscillations that can double the voltage.
- **Harmonic resonance** between power-factor capacitors and network inductance can amplify harmonic currents into damaging levels.

The same mathematics also describes a mass on a spring, a pendulum, a car suspension and a control loop: learning it here pays off far beyond circuits.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Energy passing back and forth',
      blocks: [
        { kind: 'prose', text: `Charge a capacitor and connect it across an inductor. Current starts to flow and builds up — slowly, because the inductor resists changes of current. As the capacitor discharges, its electric energy becomes the inductor's magnetic energy. When the capacitor is empty, the current is at its maximum, and the inductor will not let it stop: it keeps the current flowing, charging the capacitor the other way. Then the process reverses.

Without resistance, the energy would oscillate forever at the **natural frequency** $\\omega_0 = 1/\\sqrt{LC}$. With resistance, each cycle loses some energy as heat, and the oscillation decays. How quickly it decays relative to how fast it oscillates is captured by one number, the **damping ratio** $\\zeta$:

- $\\zeta < 1$: **underdamped** — the response overshoots and rings.
- $\\zeta = 1$: **critically damped** — the fastest response without overshoot.
- $\\zeta > 1$: **overdamped** — a sluggish, non-oscillating approach.

Two numbers, $\\omega_0$ and $\\zeta$, describe every second-order circuit.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Ring it, then tune it',
      blocks: [
        { kind: 'sim', sim: 'rlc-lab', title: 'Series RLC bench', caption: 'The capacitor voltage after a step, and the circuit current against frequency \u2014 both computed in closed form from the same R, L and C.', task: 'Start at R = 20 \u03a9, L = 10 mH, C = 10 \u00b5F: about 500 Hz, \u03b6 \u2248 0.32, a 35 % overshoot. Predict what lowering R to 2 \u03a9 will do before you try it \u2014 then switch to the resonance view and see the same change as a far sharper peak. Now raise R until the overshoot just disappears: you should land near 63 \u03a9, where \u03b6 = 1. Finally hold R and double C: the frequency falls by \u221a2, and the damping ratio rises, because \u03b6 depends on \u221a(C/L).' },
        { kind: 'callout', tone: 'intuition', title: 'Q: how many rings', text: `The quality factor $Q = 1/2\\zeta$ is roughly $\\pi$ times the number of cycles the ringing takes to fall to about a third of its amplitude. A guitar string might have a Q of a few hundred, a quartz crystal tens of thousands, a power converter filter around one to five. High Q means a sharp resonance and a long ring; low Q, a broad resonance and quick settling. You cannot have one without the other.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Where the energy is, and where it goes',
      blocks: [
        { kind: 'prose', text: `At any instant, the stored energy is $\\tfrac12 Cv_C^2 + \\tfrac12 Li^2$. In an undamped LC circuit this total is constant: it moves between the two forms twice per cycle. Resistance removes energy at a rate $i^2R$.

**Q as an energy ratio.** Formally, $Q = 2\\pi \\times$ (energy stored) / (energy lost per cycle). For a lightly damped circuit with $Q = 50$, each cycle loses about $2\\pi/50 \\approx 12$ % of the stored energy, and the ringing amplitude falls to about a third ($1/e$) after $Q/\\pi \\approx 16$ cycles.

**Resonance under sinusoidal drive.** Drive a series RLC circuit with a sinusoidal voltage. At the natural frequency, the inductor's and capacitor's reactances are equal and opposite, cancel exactly, and the circuit presents only its resistance. Current is maximum. The voltages across L and C individually are each $Q$ times the source voltage \u2014 they cancel each other in the loop, but each component sees the full amplified voltage. A series resonant circuit with Q = 50 driven at 10 V puts 500 V across its capacitor.

**Bandwidth.** The width of the resonance peak between its half-power points is $\\omega_0/Q$. A selective (narrow-band) filter needs high Q; a robust, quickly-settling system needs low Q.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The characteristic equation and its two numbers',
      blocks: [
        { kind: 'derivation',
          title: 'Series RLC from Kirchhoff\u2019s voltage law',
          steps: [
            { tex: 'L\\frac{\\dd i}{\\dd t} + Ri + v_C = V_s, \\quad i = C\\frac{\\dd v_C}{\\dd t}', why: 'KVL round the loop, with the element laws for the inductor and capacitor.' },
            { tex: 'LC\\frac{\\dd^2 v_C}{\\dd t^2} + RC\\frac{\\dd v_C}{\\dd t} + v_C = V_s', why: 'Substitute the capacitor current into the inductor and resistor terms: a second-order differential equation in the capacitor voltage.' },
            { tex: '\\ddot v_C + 2\\zeta\\omega_0\\dot v_C + \\omega_0^2 v_C = \\omega_0^2 V_s', why: 'Divide by $LC$ and name the coefficients: this is the standard form shared by every second-order system.' },
            { tex: 's^2 + 2\\zeta\\omega_0 s + \\omega_0^2 = 0 \;\\Rightarrow\; s = -\\zeta\\omega_0 \\pm \\omega_0\\sqrt{\\zeta^2 - 1}', why: 'Try $e^{st}$ for the homogeneous part. The roots are real and distinct for $\\zeta > 1$, repeated for $\\zeta = 1$, and a complex pair for $\\zeta < 1$ \u2014 which produces oscillation at $\\omega_d = \\omega_0\\sqrt{1 - \\zeta^2}$.' },
          ],
          result: `The whole response is governed by the roots of the characteristic equation, which depend only on $\\omega_0$ and $\\zeta$. In the language of differential equations these are the natural frequencies of the circuit; in control engineering they are its poles.` },
        { kind: 'equation',
          tex: '\\omega_0 = \\frac{1}{\\sqrt{LC}}, \\qquad \\zeta = \\frac{R}{2}\\sqrt{\\frac{C}{L}}, \\qquad Q = \\frac{1}{2\\zeta} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}',
          name: 'Natural frequency, damping ratio and Q (series RLC)',
          meaning: `The natural frequency depends only on the energy-storing elements. Damping depends on resistance compared with the characteristic impedance $\\sqrt{L/C}$. Critical damping occurs at $R = 2\\sqrt{L/C}$. In a parallel RLC circuit the roles invert: higher resistance means *less* damping.`,
          symbols: [
            { sym: '\\omega_0', desc: 'undamped natural frequency', unit: 'rad/s' },
            { sym: '\\zeta', desc: 'damping ratio', unit: '\u2014' },
            { sym: 'Q', desc: 'quality factor', unit: '\u2014' },
          ] },
        { kind: 'equation',
          tex: 'M_p = e^{-\\pi\\zeta/\\sqrt{1-\\zeta^2}}, \\qquad t_p = \\frac{\\pi}{\\omega_d}',
          name: 'Overshoot and peak time (underdamped step)',
          meaning: `The fractional overshoot of the step response depends only on the damping ratio: about 73 % at $\\zeta = 0.1$, 35 % at 0.32, 16 % at 0.5, 4 % at 0.7. The peak occurs half a damped period after the step.`,
          symbols: [{ sym: 'M_p', desc: 'fractional overshoot', unit: '\u2014' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Reading a circuit\u2019s character',
      blocks: [
        { kind: 'example',
          title: 'The bench\u2019s starting circuit',
          given: `Series RLC: $R = 20\\ \\Omega$, $L = 10$ mH, $C = 10\\ \\mu$F, driven by a 10 V step.`,
          find: `$f_0$, $\\zeta$, $Q$, the overshoot and when it occurs, and the resistance for critical damping.`,
          steps: [
            { text: `**Natural frequency:**`, tex: '\\omega_0 = \\frac{1}{\\sqrt{0.01\\times10^{-5}}} = 3162\\ \\mathrm{rad/s}, \\quad f_0 = 503\\ \\mathrm{Hz}' },
            { text: `**Characteristic impedance and damping:**`, tex: '\\sqrt{L/C} = 31.6\\ \\Omega, \\quad \\zeta = \\frac{20}{2\\times31.6} = 0.316, \\quad Q = 1.58' },
            { text: `**Overshoot:**`, tex: 'M_p = e^{-\\pi\\times0.316/0.949} = e^{-1.047} = 0.351' },
            { text: `**Peak time:** $\\omega_d = 3162 \\times 0.949 = 3000$ rad/s,`, tex: 't_p = \\pi/3000 = 1.05\\ \\mathrm{ms}' },
            { text: `**Critical resistance:**`, tex: 'R_c = 2\\sqrt{L/C} = 63.2\\ \\Omega' },
          ],
          answer: `About 503 Hz, $\\zeta = 0.32$, $Q = 1.6$. The capacitor voltage peaks at 13.5 V (35 % overshoot) about 1.05 ms after the step. Raising $R$ to 63 \u03a9 removes the overshoot.`,
          check: `These are the numbers the bench shows at its starting settings. Note that the overshoot depends on $\\zeta$ alone, not on the voltage: a 400 V step in the same circuit peaks at 540 V. That proportionality is why switching transients are quoted in per-unit of the system voltage.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Resonance, used and feared',
      blocks: [
        { kind: 'prose', text: `**Tuning and filtering.** Radio receivers, band-pass filters, crystal and LC oscillators. Every frequency-selective circuit uses resonance.

**Resonant power converters.** LLC and series-resonant converters switch at or near resonance so that transistors turn on at zero voltage or zero current, cutting switching loss. Wireless (inductive) charging uses resonant coils to transfer power efficiently across a gap.

**Harmonic filters.** Tuned LC branches at the 5th, 7th and 11th harmonics give harmonic currents a low-impedance path near their source, keeping them out of the network.

**Feared: switching transients.** Energising a capacitor bank or a cable from a network with inductance produces a damped oscillation; the voltage can approach twice its normal peak, and back-to-back switching of banks can produce very large inrush currents.

**Feared: harmonic resonance.** A power-factor capacitor bank and the supply transformer's inductance form a parallel resonant circuit. If its resonance lands near a harmonic produced by the loads, small harmonic currents are amplified into large voltages and currents \u2014 a classic cause of blown capacitor fuses and failed banks.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Damping it out',
      blocks: [
        { kind: 'prose', text: `**Know your parasitic LC.** Any capacitor has lead inductance; any cable has both; a converter's DC link has busbar inductance. Calculate the resonant frequency and damping of the parasitics you cannot avoid, and check they do not coincide with something that excites them.

**Add damping deliberately.** RC snubbers across switches, damping resistors in parallel with filter inductors, a series resistor in a filter capacitor branch: each adds a loss path for the resonance while affecting normal operation little. The design target is often $\\zeta$ around 0.5\u20130.7, a few per cent overshoot with prompt settling.

**Pre-charge capacitors.** Connecting a discharged DC-link capacitor directly to a supply rings with the cable inductance, overshoots towards twice the supply voltage and draws a huge inrush current. A pre-charge resistor, bypassed after charging, is standard in drives and battery systems. Problem 2 works it out.

**Detune capacitor banks.** In networks with harmonic loads, power-factor capacitors are fitted with series reactors that move the resonance below the lowest significant harmonic (typically a 7 % reactor, tuning to about 189 Hz on a 50 Hz system). Problem 3 shows why.

**Use control.** In active systems \u2014 converters, motor drives \u2014 the control loop itself can add "virtual" damping without dissipating energy, a technique called active damping.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where the clean picture blurs',
      blocks: [
        { kind: 'prose', text: `**Real components are not ideal.** Inductor resistance rises with frequency (skin and core losses), capacitors have ESR, and both have parasitic elements of the other kind. Real Q is set by these losses and is often lower than calculated.

**Non-linear inductors.** Iron-cored inductors saturate. A saturating inductance in series with a capacitor can produce **ferroresonance**, an erratic, sustained, high-amplitude oscillation with no simple resonant frequency \u2014 a known hazard in lightly loaded transformers fed through cables or capacitive voltage transformers.

**Distributed systems.** Long lines and cables have inductance and capacitance spread along their length, and resonate at many frequencies. Lumped RLC is the first approximation.

**Higher-order systems.** Real filters and networks have many energy stores and many modes. The second-order system is the building block, and the dominant pair of poles often describes the overall behaviour well, but not always.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'c10q1', type: 'numeric',
      prompt: `What is the resonant frequency of an LC circuit with $L = 1.0$ mH and $C = 1.0\\ \\mu$F, in kHz?`,
      answer: 5.03, unit: 'kHz', tolerance: 0.02,
      solution: `$$f_0 = \\frac{1}{2\\pi\\sqrt{LC}} = \\frac{1}{2\\pi\\sqrt{10^{-9}}} = \\frac{1}{2\\pi \\times 3.162\\times10^{-5}} = 5033\\ \\text{Hz}$$

About 5.03 kHz. Remember the $2\\pi$: $1/\\sqrt{LC}$ is in radians per second.`,
      hint: `$f_0 = 1/(2\\pi\\sqrt{LC})$.`,
    },
    {
      id: 'c10q2', type: 'mcq',
      prompt: `In a series RLC circuit, increasing R while keeping L and C fixed:`,
      choices: [
        { text: `Raises the natural frequency`, why: '$\\omega_0$ depends only on L and C.' },
        { text: `Increases the damping ratio and reduces overshoot`, correct: true, why: 'Correct. $\\zeta = (R/2)\\sqrt{C/L}$.' },
        { text: `Increases the quality factor`, why: '$Q$ falls as $R$ rises in a series circuit.' },
        { text: `Has no effect on the step response`, why: 'It changes the damping completely.' },
      ],
      solution: `In a series circuit, resistance dissipates the circulating energy, so more resistance means more damping: $\\zeta$ rises, $Q$ falls, overshoot shrinks, and above $R = 2\\sqrt{L/C}$ the response stops oscillating. The natural frequency is unaffected (the damped frequency falls slightly). In a parallel RLC circuit the reverse is true: higher parallel resistance means less damping.`,
    },
    {
      id: 'c10q3', type: 'mcq',
      prompt: `A series RLC circuit with Q = 40 is driven at its resonant frequency by a 5 V sinusoid. Approximately what voltage appears across the capacitor?`,
      choices: [
        { text: `5 V`, why: 'At resonance the source voltage appears across R only; L and C each see much more.' },
        { text: `200 V`, correct: true, why: 'Correct: $Q$ times the source voltage.' },
        { text: `0 V`, why: 'The L and C voltages cancel each other, but each is individually large.' },
        { text: `125 V`, why: 'That would be Q\u00b2 \u00d7 \u2026 no; it is simply Q times.' },
      ],
      solution: `At resonance, the reactances cancel, the current is $V/R$, and the capacitor voltage is $I X_C = (V/R)\\sqrt{L/C} = QV$. Here $40 \\times 5 = 200$ V. The inductor sees the same 200 V in antiphase. Series resonance magnifies voltage \u2014 useful in a radio, dangerous in a power system where it can puncture insulation.`,
    },
    {
      id: 'c10q4', type: 'mcq',
      prompt: `What damping ratio gives the fastest step response with no overshoot?`,
      choices: [
        { text: `$\\zeta = 0$`, why: 'That oscillates forever.' },
        { text: `$\\zeta = 0.5$`, why: 'That overshoots by about 16 %.' },
        { text: `$\\zeta = 1$`, correct: true, why: 'Correct: critical damping.' },
        { text: `$\\zeta = 2$`, why: 'Overdamped responses are slower.' },
      ],
      solution: `Critical damping, $\\zeta = 1$, is the boundary between oscillating and non-oscillating responses and gives the fastest approach without overshoot. In practice designers often accept a small overshoot ($\\zeta \\approx 0.7$, about 4 %) for a faster rise.`,
    },
    {
      id: 'c10q5', type: 'mcq',
      prompt: `Why can a power-factor correction capacitor bank fail in a factory full of variable-speed drives?`,
      choices: [
        { text: `Because drives consume reactive power`, why: 'That is why the bank was installed; it is not the failure mechanism.' },
        { text: `Because the bank and the transformer inductance resonate near a harmonic the drives produce, amplifying it`, correct: true, why: 'Correct.' },
        { text: `Because capacitors cannot be used on 50 Hz`, why: 'They are used everywhere.' },
        { text: `Because drives raise the supply frequency`, why: 'They draw harmonic currents; the fundamental is unchanged.' },
      ],
      solution: `The capacitor bank in parallel with the network's inductance forms a parallel resonant circuit. Drives inject harmonic currents (5th, 7th, \u2026). If the resonance lies near one of them, the network presents a high impedance at that frequency, and the harmonic current produces a large harmonic voltage, which in turn drives large harmonic currents through the capacitors. Overheating and blown fuses follow. Detuning reactors move the resonance safely below the harmonics.`,
    },
  ],

  problems: [
    {
      id: 'c10p1', level: 1,
      statement: `A series RLC circuit has $L = 50$ mH and $C = 2\\ \\mu$F. Find $f_0$ and the characteristic impedance. Find $R$ for $\\zeta = 0.1$, $0.7$ and $1$, and the step overshoot for the first two.`,
      solution: `$\\omega_0 = 1/\\sqrt{0.05 \\times 2\\times10^{-6}} = 1/\\sqrt{10^{-7}} = 3162$ rad/s; $f_0 = 503$ Hz.

$\\sqrt{L/C} = \\sqrt{25\\,000} = 158\\ \\Omega$. Since $\\zeta = R/(2\\sqrt{L/C})$, $R = 2\\zeta \\times 158$:

- $\\zeta = 0.1$: $R = 31.6\\ \\Omega$; overshoot $e^{-\\pi \\times 0.1/0.995} = 0.73$, i.e. 73 %.
- $\\zeta = 0.7$: $R = 221\\ \\Omega$; overshoot $e^{-\\pi \\times 0.7/0.714} = 0.046$, i.e. 4.6 %.
- $\\zeta = 1$: $R = 316\\ \\Omega$; no overshoot.

Same natural frequency as the bench's starting circuit, reached with a different L/C ratio \u2014 so a different resistance is needed for the same damping. Damping is set by $R$ relative to $\\sqrt{L/C}$, not by $R$ alone.`,
      answer: `$f_0 = 503$ Hz, $\\sqrt{L/C} = 158\\ \\Omega$. $R = 31.6$, 221 and 316 \u03a9 for $\\zeta = 0.1$, 0.7, 1; overshoots 73 % and 4.6 %.`,
    },
    {
      id: 'c10p2', level: 2,
      statement: `A 600 V DC bus is connected suddenly to a discharged $100\\ \\mu$F DC-link capacitor through a cable with $5\\ \\mu$H of inductance and $0.05\\ \\Omega$ of resistance.

Estimate the peak inrush current and peak capacitor voltage. Then size a pre-charge resistor that limits inrush to 20 A, and estimate the pre-charge time.`,
      solution: `**Circuit parameters.**

$$\\sqrt{L/C} = \\sqrt{5\\times10^{-6}/10^{-4}} = 0.224\\ \\Omega, \\quad \\zeta = \\frac{0.05}{2 \\times 0.224} = 0.112$$

$$\\omega_0 = \\frac{1}{\\sqrt{5\\times10^{-10}}} = 44\\,700\\ \\text{rad/s} \;(7.1\\ \\text{kHz})$$

**Peak current.** For light damping, the current peaks near a quarter cycle at roughly $V/\\sqrt{L/C}$, reduced a little by damping:

$$I_{\\text{pk}} \\approx \\frac{600}{0.224}\\,e^{-\\zeta\\pi/2} = 2683 \\times 0.84 \\approx 2.3\\ \\text{kA}$$

**Peak capacitor voltage:** overshoot $e^{-\\pi \\times 0.112/0.994} = 0.70$:

$$V_{\\text{pk}} = 600 \\times 1.70 = 1020\\ \\text{V}$$

A 600 V capacitor and the semiconductors connected to it would see 1 kV. Combined with a 2 kA current spike that welds contactors and stresses fuses, direct connection is unacceptable.

**Pre-charge resistor** for 20 A peak (at the first instant, the full 600 V across it):

$$R_{\\text{pc}} = \\frac{600}{20} = 30\\ \\Omega$$

Now $\\zeta = 30/(2 \\times 0.224) = 67$: heavily overdamped. The circuit behaves as a first-order RC with $\\tau = 30 \\times 10^{-4} = 3$ ms. Charging to 99 % takes about $5\\tau = 15$ ms; a typical system waits a little longer and then closes a bypass contactor.

**Resistor energy.** Charging any capacitor through a resistor dissipates energy equal to the final stored energy: $\\tfrac12 \\times 10^{-4} \\times 600^2 = 18$ J, in a few milliseconds \u2014 the resistor must be rated for that pulse, and for repeated attempts if the pre-charge is retried after a fault.`,
      answer: `Undamped-ish ($\\zeta \\approx 0.11$, 7.1 kHz): about 2.3 kA inrush and ~1020 V peak. A 30 \u03a9 pre-charge resistor limits inrush to 20 A, overdamps the circuit and charges in ~15 ms ($\\tau = 3$ ms), absorbing 18 J per charge.`,
    },
    {
      id: 'c10p3', level: 3,
      statement: `A 1 MVA, 400 V transformer with 6 % impedance supplies a plant with drives. A 300 kvar capacitor bank is installed at the 400 V busbar for power-factor correction. Treat the upstream network as infinitely strong.

Find the harmonic order at which the bank resonates with the transformer. Explain why this is dangerous, and show how a 7 % detuning reactor changes the situation.`,
      solution: `**Short-circuit level at the busbar** (transformer only):

$$S_{\\text{sc}} = \\frac{1\\ \\text{MVA}}{0.06} = 16.7\\ \\text{MVA}$$

**Resonant order.** The network inductance seen from the busbar has reactance $X_L = V^2/S_{\\text{sc}}$ at 50 Hz; the bank has $X_C = V^2/Q_C$. At harmonic $h$, $X_L$ scales with $h$ and $X_C$ with $1/h$. Resonance when they are equal:

$$hX_L = \\frac{X_C}{h} \;\\Rightarrow\; h = \\sqrt{\\frac{X_C}{X_L}} = \\sqrt{\\frac{S_{\\text{sc}}}{Q_C}} = \\sqrt{\\frac{16.7}{0.3}} = 7.45$$

The resonance is at about 373 Hz, between the 7th (350 Hz) and 8th harmonics.

**Why it is dangerous.** Six-pulse drives draw large 5th and 7th harmonic currents. Seen from those harmonic current sources, the capacitor and the network inductance are in parallel: a parallel resonant circuit, with high impedance near its resonance. A modest 7th-harmonic current produces a large 7th-harmonic voltage at the busbar, and that voltage drives a magnified 7th-harmonic current round the loop between capacitor and transformer. Results: voltage distortion on the whole plant supply, overheating capacitors, blown fuses, nuisance tripping. Resonance also shifts as banks switch steps in and out (fewer kvar raises $h$), so the problem may appear only at certain load levels.

**Detuning.** Put a reactor in series with each capacitor step, sized at $p = 7$ % of the capacitor's reactance at 50 Hz. The branch's own series resonance is at

$$h_{\\text{series}} = \\frac{1}{\\sqrt{p}} = \\frac{1}{\\sqrt{0.07}} = 3.78 \\quad (189\\ \\text{Hz})$$

Above that frequency, the branch is inductive. At the 5th, 7th and higher harmonics, the capacitor branch therefore behaves as an inductance, and it cannot resonate in parallel with the network's inductance. The combined parallel resonance moves below 189 Hz, away from any significant harmonic of a six-pulse drive. 

**Side effects to design for.**
- The reactor raises the capacitor's voltage at 50 Hz by a factor $1/(1 - p) = 1.075$: capacitors must be rated for it (e.g. 440 V or more on a 400 V system).
- The bank's net kvar output changes; size it with the reactor included.
- A 7 % detuned bank absorbs some 5th-harmonic current but is not a filter; if harmonic levels themselves are too high, tuned filters or active filters are needed.

**The general method.** Compute the resonance from short-circuit level and capacitor size, $h \\approx \\sqrt{S_{\\text{sc}}/Q_C}$, for every capacitor step and network configuration. If any lands near a characteristic harmonic, detune.`,
      answer: `$S_{\\text{sc}} \\approx 16.7$ MVA gives resonance at $h = \\sqrt{16.7/0.3} \\approx 7.5$ (\u2248373 Hz), right among the drives\u2019 5th/7th harmonics: harmonic voltages and capacitor currents are amplified. A 7 % series reactor tunes each branch to 189 Hz, making it inductive at all characteristic harmonics and moving the resonance safely below them \u2014 with capacitors rated for the ~7.5 % voltage rise.`,
    },
  ],
}
