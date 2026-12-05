import type { WrittenLesson } from './index'

export const pe04: WrittenLesson = {
  id: 'pe-04',
  sections: [
    {
      stage: 'history',
      title: 'Higher than the source, from an inductor',
      blocks: [
        { kind: 'prose', text: `That an inductor could produce a voltage higher than its source was known from the first induction coils: interrupt a battery's current through a coil and a spark jumps far larger gaps than the battery could ([[em-04|induction]]). Car ignition systems used exactly this from the early twentieth century. The **boost converter** tames the same effect: instead of a spark, it catches the inductor's kick through a diode into a capacitor, every cycle.

Its analysis came with the rest of switching-converter theory in the 1970s, and it revealed something awkward. When Middlebrook and Ćuk's averaged models were applied to the boost, its control-to-output response contained a **right-half-plane zero**: increase the duty cycle to raise the output, and the output first *dips* before rising. Designers had been fighting mysterious instabilities in boost converters; now they knew why, and how fast they could safely control one.

Two applications made the boost one of the most produced circuits in the world. From the 1990s, harmonic standards — IEC 61000-3-2, first published in 1995 — required equipment above 75 W to draw nearly sinusoidal current; the **boost power-factor-correction (PFC)** stage became the front end of almost every computer supply, LED driver and charger. And from the 2000s, every solar inverter needed to raise the variable voltage of a PV string to a stable DC link while tracking the array's maximum power point.` },
      ],
    },
    {
      stage: 'need',
      title: 'Stepping up',
      blocks: [
        { kind: 'prose', text: `Many sources produce less voltage than their loads need. A single lithium cell gives 3–4.2 V; an LED string needs 30 V. A PV string gives 200–600 V depending on sun and temperature; the inverter's DC link needs a steady 700 V. A fuel-cell stack's voltage falls as it is loaded. A rectified mains voltage passes through zero twice a cycle, yet a power supply must draw current all the way through it.

A transformer can step up AC, but not DC ([[mach-01|transformers]]). The boost converter steps DC up with one inductor, one switch, one diode and one capacitor — and, because its input current flows continuously through the inductor, it draws a smooth current from its source, which is exactly what a PV panel, a fuel cell or a PFC stage needs.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Charge the inductor, then add it to the source',
      blocks: [
        { kind: 'prose', text: `The boost: an inductor from the input to a node; a switch from that node to ground; a diode from the node to the output capacitor and load.

**Switch on** ($DT_s$): the node is grounded. The input voltage appears across the inductor, and its current ramps up at $V_{in}/L$. The diode is reverse-biased; the output capacitor alone supplies the load.

**Switch off** ($(1-D)T_s$): the inductor's current must continue, so the node voltage flies up until the diode conducts into the output. Now the inductor is in *series* with the source, and both push current into the output: the inductor sees $V_{in} - V_o$, which is negative, so its current ramps down.

**Volt-second balance:**

$$V_{in}D + (V_{in} - V_o)(1 - D) = 0 \\;\\Rightarrow\\; V_o = \\frac{V_{in}}{1 - D}$$

At $D = 0.5$ the output is twice the input; at $D = 0.8$, five times. The output is always at least the input.

Notice where the current goes. The *input* current is the inductor current: continuous, a triangle around a steady average. The *output* receives current only during the off-time, in pulses. The capacitor must smooth those pulses — the boost has a smooth input and a pulsating output, exactly opposite to the buck.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Lifting water with a ram',
      blocks: [
        { kind: 'prose', text: `An old **hydraulic ram** pump lifts water to a tank far above its source with no motor. Water runs downhill through a pipe and out of a valve; the valve slams shut; the moving water's momentum forces a slug of it up through a one-way valve into the high tank; the flow stops, the waste valve reopens, and the cycle repeats.

The boost converter is that ram. The inductor current is the moving water. Closing the switch lets current build up through a short path to ground; opening it slams the "valve", and the current's inertia forces it up through the diode into the higher-voltage capacitor.

The ram also shows the boost's catch. To lift water *higher*, the ram must spend longer building up flow and push it uphill in shorter bursts. At extreme ratios most of the effort goes into fighting friction. A boost converter at very high duty cycle runs huge inductor current for a small output, and its resistive losses — the friction — eat the gain: the real converter's gain peaks and then *falls* as $D$ approaches 1.` },
        { kind: 'sim', sim: 'converter-lab', title: 'The converter bench — boost', caption: 'Switch the bench to Boost. Its defaults are this lesson’s design: 24 V in, 48 V out at 5 A, 100 kHz, 40 µH, 100 µF.', task: 'Three experiments. (1) Raise D from 0.5 to 0.8: the output goes from 48 V to 120 V, and the inductor current — the input current — rises far faster than the output current. (2) Compare the output ripple with the buck’s: the capacitor now supplies the whole load during the on-time, so the ripple is many times larger for the same capacitor. (3) Lighten the load to 50 Ω: the boost enters DCM and its output climbs well above V_in/(1 − D).' },
      ],
    },
    {
      stage: 'physics',
      title: 'Stresses, losses and the right-half-plane zero',
      blocks: [
        { kind: 'prose', text: `**Inductor current is the input current**, $I_{in} = I_o/(1 - D)$. At a gain of 5, the inductor carries five times the output current. Inductor copper loss, switch conduction loss and diode loss all scale with it.

**The switch and diode both see $V_o$** when off. A high step-up ratio means high-voltage devices carrying high current: a poor combination.

**Output capacitor stress.** During the on-time the capacitor alone supplies $I_o$; during the off-time it receives $I_L - I_o$. Its RMS current, roughly $I_o\\sqrt{D/(1 - D)}$, can exceed the load current, and its voltage ripple is $I_oD/(f_sC)$ — usually much larger than a buck's for the same capacitor.

**Real gain is limited.** Include the inductor's resistance $R_L$ and the ideal gain $1/(1 - D)$ is divided by $1 + R_L/(R(1 - D)^2)$. As $D \\to 1$ the denominator explodes and the gain falls back towards zero. There is a maximum achievable gain, and efficiency collapses well before it. Practical boost converters stay below gains of about 4–6.

**The right-half-plane zero.** Suppose the output sags and the controller raises $D$ to correct it. For that cycle the switch stays on *longer*, so the diode conducts for *less* time: less current reaches the output, and it sags further before the inductor current has had time to build up. Only afterwards does the larger inductor current lift the output. This "wrong-way-first" response is a zero in the right half of the s-plane, at a frequency that falls as load increases and as $D$ increases. A controller that tried to respond faster than that zero would push the converter into oscillation. Boost voltage loops are therefore deliberately slow — often crossing over at a fifth or less of the RHP-zero frequency — or use current-mode control with the voltage loop around it ([[pe-11|converter control]]).` },
      ],
    },
    {
      stage: 'principles',
      title: 'Design equations',
      blocks: [
        { kind: 'equation',
          tex: 'V_o = \\frac{V_{in}}{1 - D}, \\qquad I_{in} = I_L = \\frac{I_o}{1 - D} \\quad (\\text{CCM, ideal})',
          name: 'Conversion ratio and inductor current',
          meaning: `From volt-second balance; the average inductor current is the input current.`,
          symbols: [] },
        { kind: 'equation',
          tex: '\\Delta I_L = \\frac{V_{in} D}{L f_s}, \\qquad \\Delta V_o = \\frac{I_o D}{f_s C}',
          name: 'Ripple',
          meaning: `Inductor ripple from the on-time slope; output ripple from the capacitor supplying the load alone during the on-time.`,
          symbols: [] },
        { kind: 'equation',
          tex: '\\frac{V_o}{V_{in}} = \\frac{1}{1 - D}\\cdot\\frac{1}{1 + \\dfrac{R_L}{R(1 - D)^2}}',
          name: 'Gain with inductor resistance',
          meaning: `The inductor's series resistance $R_L$ against load $R$. The gain peaks where $(1 - D)^2 = R_L/R$ and falls beyond it.`,
          symbols: [{ sym: 'R_L', desc: 'inductor (and switch) series resistance', unit: 'Ω' }] },
        { kind: 'equation',
          tex: 'f_{RHPZ} = \\frac{R(1 - D)^2}{2\\pi L}',
          name: 'Right-half-plane zero',
          meaning: `The frequency above which the duty-to-output response turns the wrong way. It is lowest at full load (small $R$) and high duty cycle (low input voltage).`,
          symbols: [] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Designing a 24 V to 48 V boost',
      blocks: [
        { kind: 'example',
          title: 'From specification to the limits of the topology',
          given: `Input 24 V, output 48 V at 5 A (240 W), 100 kHz. Inductor ripple 30 % of its average current. Output capacitor 100 µF. Inductor resistance 0.1 Ω.`,
          find: `Duty cycle, inductor current and inductance, output ripple, the RHP zero, and how the real gain with 0.1 Ω behaves as $D$ rises.`,
          steps: [
            { text: `**Duty cycle:**`, tex: 'D = 1 - \\frac{24}{48} = 0.5' },
            { text: `**Inductor (input) current:**`, tex: 'I_L = \\frac{5}{1 - 0.5} = 10\\ \\text{A}' },
            { text: `**Inductance for 3 A ripple:**`, tex: 'L = \\frac{24 \\times 0.5}{3 \\times 10^5} = 40\\ \\mu\\text{H}' },
            { text: `**Output ripple:**`, tex: '\\Delta V_o = \\frac{5 \\times 0.5}{10^5 \\times 100\\times10^{-6}} = 0.25\\ \\text{V}' },
            { text: `**RHP zero** ($R = 48/5 = 9.6\\ \\Omega$):`, tex: 'f_{RHPZ} = \\frac{9.6 \\times 0.25}{2\\pi \\times 40\\times10^{-6}} = 9.55\\ \\text{kHz}' },
            { text: `**Real gain** with $R_L = 0.1\\ \\Omega$, at $D$ = 0.5, 0.8, 0.9, 0.95:`, tex: '1.92, \\quad 3.97, \\quad 4.90, \\quad 3.87 \\quad (\\text{ideal: } 2, 5, 10, 20)' },
          ],
          answer: `$D = 0.5$, inductor current 10 A, $L = 40\\ \\mu\\text{H}$, output ripple 0.25 V (0.5 %), RHP zero at 9.5 kHz. With 0.1 Ω of inductor resistance the gain cannot exceed about 4.9, reached near $D = 0.9$; beyond that it falls.`,
          check: `The bench in boost mode shows 48 V, 10 A average inductor current with 3 A ripple, and 0.25 V output ripple. The output ripple is nearly seven times the buck example's 37.5 mV with the same capacitor: the boost's pulsating output current demands more capacitance. The voltage loop should cross over well below 9.5 kHz — perhaps 2 kHz — despite a 100 kHz switching frequency. The maximum gain, $1/(2\\sqrt{R_L/R}) = 4.9$ at $1 - D = \\sqrt{R_L/R} = 0.102$, confirms the table.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where the boost works',
      blocks: [
        { kind: 'prose', text: `**Power-factor correction.** After a diode bridge, a boost converter is controlled so its inductor current follows the shape of the rectified mains voltage. The mains then sees a sinusoidal current in phase with the voltage — power factor above 0.99 — while the boost charges a DC link of about 400 V. It is the front end of almost every supply above 75 W ([[pe-09|harmonics]]).

**Photovoltaic inverters.** The first stage raises and stabilises the PV string voltage while its duty cycle is adjusted to hold the array at its maximum power point ([[ren-04|MPPT]]). The continuous input current is ideal for a PV source.

**Battery-powered electronics.** LED backlights, white-LED flash drivers, and boost stages raising one or two cells to 5 V for USB.

**Electric vehicles and hybrids.** Some drivetrains boost a battery of 200–300 V to a 600–700 V inverter bus, allowing smaller motor currents.

**Fuel cells.** Low-voltage, high-current stacks need boosting and a smooth current draw.

**Bidirectional converters.** With the diode replaced by a transistor, the boost run backwards is a buck: one circuit charges a battery from a DC bus and discharges it back — the basis of many storage converters.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Practical boost design',
      blocks: [
        { kind: 'prose', text: `**Design at minimum input voltage.** That is where $D$, inductor current and losses are highest and the RHP zero lowest.

**Limit the ratio.** Above a gain of about 4–6, use a tapped-inductor, coupled-inductor or isolated topology, or two stages; efficiency in a simple boost falls rapidly.

**There is no short-circuit protection.** With the switch off, the input is connected to the output through the inductor and diode. A short on the output draws unlimited current from the input — the switch cannot interrupt it. Fuses, inrush limiters or a series disconnect are needed. At start-up the output capacitor charges to $V_{in}$ through the diode with a large inrush.

**Fast diodes or synchronous rectification.** The diode is reverse-biased at $V_o$ each time the switch turns on; a slow diode's reverse recovery causes a large current spike and loss. Silicon-carbide Schottky diodes are standard in PFC stages for this reason.

**Choose the output capacitor for RMS current.** In PFC stages it also stores energy to ride through mains interruptions (hold-up time), which often sets its size.

**Slow the voltage loop.** Crossover a decade or so below the RHP zero, or use current-mode control so the inner loop handles fast changes.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What the boost cannot do',
      blocks: [
        { kind: 'prose', text: `**It cannot step down.** $V_o \\ge V_{in}$ always; if the input exceeds the desired output, the output simply follows the input minus a diode drop.

**It cannot limit fault current** in its basic form, because the diode path is uncontrolled.

**High ratios are inefficient**, and the gain peaks and then falls at extreme duty cycles.

**Its control is slow** because of the right-half-plane zero.

**No isolation.**

For step-up-and-down ratios, the inverting buck–boost, the SEPIC, the Ćuk and the four-switch buck–boost are used; for isolation and high ratios, the flyback and its relatives ([[pe-05|isolated converters]]).` },
      ],
    },
  ],

  quiz: [
    {
      id: 'p4q1', type: 'numeric',
      prompt: `An ideal boost converter in continuous conduction produces 400 V from a 300 V input. What is its duty cycle?`,
      answer: 0.25, unit: '(duty cycle)', tolerance: 0.01,
      solution: `$$D = 1 - \\frac{V_{in}}{V_o} = 1 - \\frac{300}{400} = 0.25$$`,
      hint: `$V_o = V_{in}/(1 - D)$.`,
    },
    {
      id: 'p4q2', type: 'numeric',
      prompt: `A boost converter delivers 2 A at 60 V from a 12 V input. Ignoring losses, what is the average inductor current, in amperes?`,
      answer: 10, unit: 'A', tolerance: 0.01,
      solution: `$$I_L = I_{in} = \\frac{P}{V_{in}} = \\frac{60 \\times 2}{12} = 10\\ \\text{A}$$

Equivalently $D = 0.8$ and $I_L = I_o/(1 - D) = 2/0.2 = 10\\ \\text{A}$. The inductor carries five times the output current.`,
      hint: `The inductor current is the input current; use power balance.`,
    },
    {
      id: 'p4q3', type: 'mcq',
      prompt: `What does the right-half-plane zero in a boost converter mean physically?`,
      choices: [
        { text: `The output responds faster than the input`, why: 'It means the opposite: an initial wrong-direction response that limits how fast it can be controlled.' },
        { text: `When the duty cycle is increased to raise the output, the diode's conduction time shrinks first, so the output initially falls before the inductor current builds up and raises it`, correct: true, why: 'Correct. A wrong-way initial response, which limits the achievable control bandwidth.' },
        { text: `The converter can only run at zero duty cycle`, why: 'The zero is a dynamic property; the converter works at any duty cycle in its range.' },
        { text: `It is a numerical artefact of the averaged model`, why: 'It is real and observable on any boost converter.' },
      ],
      solution: `In a boost, energy reaches the output only while the switch is off. Increasing $D$ lengthens the on-time and shortens the off-time, so for the next few cycles less current reaches the output, and it dips. Only once the inductor current has risen does the output climb to its new, higher value. A controller that pushed harder in response to the dip would make it worse; loops are therefore kept well below the zero's frequency.`,
    },
    {
      id: 'p4q4', type: 'numeric',
      prompt: `A boost converter with $L = 100\\ \\mu\\text{H}$ runs at $D = 0.6$ with a load of $20\\ \\Omega$. At what frequency, in kHz, is its right-half-plane zero?`,
      answer: 5.09, unit: 'kHz', tolerance: 0.02,
      solution: `$$f_{RHPZ} = \\frac{R(1 - D)^2}{2\\pi L} = \\frac{20 \\times 0.16}{2\\pi \\times 10^{-4}} = \\frac{3.2}{6.283\\times10^{-4}} = 5.09\\ \\text{kHz}$$`,
      hint: `$f = R(1-D)^2/(2\\pi L)$.`,
    },
    {
      id: 'p4q5', type: 'mcq',
      prompt: `Why can a simple boost converter not protect itself against a short circuit on its output?`,
      choices: [
        { text: `Because the switch is too slow`, why: 'Speed is not the issue; the fault current bypasses the switch.' },
        { text: `Because with the switch off there is still a direct path from input through the inductor and diode to the output, which the switch cannot interrupt`, correct: true, why: 'Correct. The fault current flows through the diode regardless of the switch.' },
        { text: `Because the capacitor prevents current from flowing`, why: 'A shorted output means the capacitor is discharged and the path conducts freely.' },
        { text: `Because boost converters have no inductor`, why: 'They have one, and it limits the rate of rise but not the final current.' },
      ],
      solution: `The switch in a boost is a shunt element, not a series one. Turning it off does not disconnect the input from the output: current still flows from the source through the inductor and diode into the short, limited only by the source and circuit resistance. Boost-based designs therefore need series protection — fuses, a series switch, or a topology with a controllable series element.`,
    },
  ],

  problems: [
    {
      id: 'p4p1', level: 1,
      statement: `A boost converter raises a 3.6 V lithium cell to 5 V at 1 A, switching at 1 MHz with inductor ripple of 30 % of the inductor current. Find $D$, the inductor current, the inductance and the battery current. What changes when the cell has discharged to 3.0 V?`,
      solution: `**At 3.6 V:**

$$D = 1 - \\frac{3.6}{5} = 0.28, \\qquad I_L = \\frac{1}{0.72} = 1.39\\ \\text{A}$$

Ripple $0.3 \\times 1.39 = 0.417\\ \\text{A}$:

$$L = \\frac{3.6 \\times 0.28}{0.417 \\times 10^6} = 2.4\\ \\mu\\text{H}$$

Battery current is the inductor current: 1.39 A (5 W / 3.6 V).

**At 3.0 V:** $D = 0.4$, $I_L = 1/0.6 = 1.67\\ \\text{A}$, ripple $3.0 \\times 0.4/(2.4\\times10^{-6} \\times 10^6) = 0.5\\ \\text{A}$, peak 1.92 A.

As the battery discharges, the converter draws *more* current from it to deliver the same power — accelerating the voltage drop near the end of discharge. The inductor must be rated for the peak at minimum battery voltage: about 2 A.`,
      answer: `At 3.6 V: $D = 0.28$, $I_L = 1.39\\ \\text{A}$, $L \\approx 2.4\\ \\mu\\text{H}$. At 3.0 V: $D = 0.40$, $I_L = 1.67\\ \\text{A}$, peak about 1.9 A — design at minimum input.`,
    },
    {
      id: 'p4p2', level: 2,
      statement: `For the worked-example converter, derive the maximum achievable gain with inductor resistance $R_L$ and load $R$, and evaluate it for $R_L = 0.1\\ \\Omega$, $R = 9.6\\ \\Omega$. Then find the efficiency at $D = 0.5$, counting only the inductor's resistive loss.`,
      solution: `**Gain:** $G(D) = \\dfrac{1}{1 - D}\\cdot\\dfrac{1}{1 + R_L/(R(1 - D)^2)}$. Let $x = 1 - D$:

$$G = \\frac{x}{x^2 + R_L/R}$$

Maximise: $dG/dx = 0 \\Rightarrow x^2 = R_L/R$, so

$$x = \\sqrt{\\frac{0.1}{9.6}} = 0.102, \\quad D = 0.898, \\quad G_{max} = \\frac{1}{2\\sqrt{R_L/R}} = \\frac{1}{2 \\times 0.102} = 4.90$$

**Efficiency at D = 0.5.** Actual gain 1.92, so $V_o = 46.1\\ \\text{V}$ and $I_o = 4.80\\ \\text{A}$; inductor current $I_L = 4.80/0.5 = 9.60\\ \\text{A}$.

$$P_{loss} = 9.60^2 \\times 0.1 = 9.2\\ \\text{W}, \\qquad P_o = 46.1 \\times 4.80 = 221\\ \\text{W}, \\qquad \\eta = \\frac{221}{221 + 9.2} = 96\\ \\%$$

In general $\\eta = 1/(1 + R_L/(R(1 - D)^2))$: at $D = 0.9$ it falls to 49 %. The boost's efficiency collapses exactly where its gain is greatest.`,
      answer: `$G_{max} = 1/(2\\sqrt{R_L/R}) = 4.9$ at $D \\approx 0.9$. At $D = 0.5$, efficiency from inductor loss alone is 96 %; at $D = 0.9$, about 49 %.`,
    },
    {
      id: 'p4p3', level: 3,
      statement: `A boost PFC stage on 230 V mains produces a 400 V DC link at 1 kW. Its inductor current is forced to follow the rectified sine. Find the peak inductor current, the duty cycle at the mains peak and near the zero crossing, and the energy the DC-link capacitor must store to ride through a 10 ms mains interruption while the output falls no lower than 340 V.`,
      solution: `**Input current.** At unity power factor and (say) 96 % efficiency, input power is $1000/0.96 = 1042\\ \\text{W}$, so the RMS input current is $1042/230 = 4.53\\ \\text{A}$ and its peak $4.53\\sqrt2 = 6.41\\ \\text{A}$. The inductor carries the rectified sine with a peak of 6.4 A (plus switching ripple).

**Duty cycle** follows $D = 1 - v_{in}(t)/400$:

- At the mains peak, $v_{in} = 325\\ \\text{V}$: $D = 1 - 325/400 = 0.19$.
- Near the zero crossing, $v_{in} \\to 0$: $D \\to 1$.

The duty cycle sweeps from nearly 1 to 0.19 and back twice every mains cycle, while the controller makes the inductor current track the voltage's shape.

**Hold-up energy.** During the interruption the 1 kW load is supplied from the capacitor:

$$\\tfrac12 C(400^2 - 340^2) = 1000 \\times 0.010 \\;\\Rightarrow\\; C = \\frac{20}{160\\,000 - 115\\,600} = \\frac{20}{44\\,400} = 450\\ \\mu\\text{F}$$

**Why the DC link is at 400 V.** It must exceed the peak of the highest mains voltage (264 V RMS is 373 V peak) for the boost to work at all. Hold-up time, not ripple, usually sets the capacitor size, and the capacitor's twice-mains-frequency ripple current (the input power pulsates at 100 Hz while the output is constant) sets its RMS rating.`,
      answer: `Peak inductor current ≈ 6.4 A; $D$ ≈ 0.19 at the mains peak, approaching 1 near zero crossings; about 450 µF to hold 1 kW for 10 ms between 400 V and 340 V.`,
    },
  ],
}
