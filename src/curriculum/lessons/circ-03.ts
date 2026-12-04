import type { WrittenLesson } from './index'

export const circ03: WrittenLesson = {
  id: 'circ-03',
  story: 'Kirchhoff’s laws will solve anything, slowly. An experienced engineer looks at a network and sees, before writing a single equation, which parts are in series, which in parallel, and what the answer roughly must be. That reflex is learned here.',
  sections: [
    {
      stage: 'history',
      title: 'From telegraph coils to the bridge',
      blocks: [
        { kind: 'prose', text: `Series and parallel combination rules were among the first consequences drawn from Ohm's law. Telegraph engineers of the 1830s and 1840s needed them constantly: how many cells in series to drive a signal down a long line, how to arrange relay coils, how to measure an unknown resistance.

The last of these produced the most famous series–parallel circuit of all. Samuel Hunter Christie described a balanced arrangement of four resistances in 1833 as a way of comparing conductors. Charles Wheatstone recognised its value as a precision measuring instrument, popularised it in an 1843 Bakerian Lecture, and carefully credited Christie — but the name **Wheatstone bridge** stuck. It remained the most accurate way to measure resistance for a century and is still inside every strain-gauge load cell and many sensor interfaces.

Arthur Kennelly added the transformation between star (Y) and delta (Δ) connections in 1899, which lets networks that are neither series nor parallel be reduced by the same simple rules.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why simplify instead of solving?',
      blocks: [
        { kind: 'prose', text: `Most real circuits contain sub-networks that can be collapsed by inspection: a string of lamps, resistors in parallel to share heat, a potentiometer, a sensor and its bias resistor. Reducing them first turns a ten-equation problem into a two-line one.

More importantly, recognising structure gives **insight**. A divider tells you at once how the output depends on each part; a parallel combination tells you which branch dominates. You see what a change will do before calculating it. That intuition is what lets an engineer check a simulator's answer, spot a wrong reading on site, or design a circuit at all.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'What series and parallel really mean',
      blocks: [
        { kind: 'prose', text: `**Series** means *the same current*. Two elements are in series if, by KCL, whatever flows through one must flow through the other — there is no other path at the node between them. Their voltages add.

**Parallel** means *the same voltage*. Two elements are in parallel if they connect between the same pair of nodes. Their currents add.

These are statements about topology, not about appearance on the page. Two resistors drawn side by side may be in series; two drawn end to end may be in parallel. The test is always: same current, or same pair of nodes? Redrawing a confusing schematic by labelling every node and moving the elements between their labelled nodes is the standard first step.

Many networks are neither. Five resistors arranged as a bridge cannot be reduced by series and parallel steps alone. For those you need the Δ–Y transformation, [[circ-04|nodal analysis]] or [[circ-07|Thévenin's theorem]].` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Lanes and toll booths',
      blocks: [
        { kind: 'prose', text: `Think of current as traffic. Resistors in **series** are toll booths one after another on a single road: every car passes through all of them, and the delays add. Resistors in **parallel** are toll booths side by side: cars split between them, and opening another booth always helps, however slow it is.

Two rules of thumb follow, and an engineer uses them constantly:

- **In series, the largest resistance dominates.** 1 kΩ in series with 10 Ω is almost exactly 1 kΩ.
- **In parallel, the smallest resistance dominates.** 1 kΩ in parallel with 10 Ω is almost exactly 10 Ω (9.9 Ω). Adding a parallel path can only lower the total, and the result is always below the smallest branch.

**Dividers.** In series, the voltage splits in proportion to resistance: the bigger resistor takes the bigger share. In parallel, current splits in inverse proportion: the smaller resistor takes the bigger share.` },
        { kind: 'callout', tone: 'intuition', title: 'Conductances add in parallel', text: `It is often easier to think in conductance, $G = 1/R$, measured in siemens. Conductances in parallel simply add, just as resistances in series do. That symmetry is the first glimpse of the duality between series and parallel, voltage and current, which runs through all of circuit theory.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Why the rules hold',
      blocks: [
        { kind: 'prose', text: `Physically, resistors in series behave like one longer conductor, and resistors in parallel like one fatter one. For identical wires, [[phys-09|$R = \\rho L/A$]] makes the rules obvious: doubling the length doubles the resistance; doubling the area halves it. The combination rules generalise this to unequal elements.

Both rules follow strictly from Kirchhoff's laws and Ohm's law, which is why they hold for any linear resistive elements whatever their construction. They also extend, with the same algebra, to impedances in AC circuits ([[circ-13|impedance]]), to thermal resistances in heat-sink design, and to magnetic reluctances in [[em-03|magnetic circuits]]. Learn them once; use them in four branches of engineering.

**A loaded divider is no longer a divider.** The divider formula assumes no current is drawn from the junction. Connect a load and it is in parallel with the lower resistor, changing the ratio. Whether that matters depends on how the load compares with the divider's resistances — a quantitative version of "is the load light enough?" made precise in [[circ-07|Thévenin's theorem]].` },
      ],
    },
    {
      stage: 'principles',
      title: 'Combination and divider rules',
      blocks: [
        { kind: 'equation',
          tex: 'R_s = R_1 + R_2 + \\cdots, \\qquad \\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\cdots',
          name: 'Series and parallel resistance',
          meaning: `Series resistances add because the same current produces voltages that add. Parallel conductances add because the same voltage produces currents that add. For two in parallel, $R_p = R_1R_2/(R_1 + R_2)$, "product over sum".`,
          symbols: [{ sym: 'R_s, R_p', desc: 'equivalent series and parallel resistance', unit: 'Ω' }] },
        { kind: 'derivation',
          title: 'The voltage divider',
          steps: [
            { tex: 'I = \\frac{V_{\\text{in}}}{R_1 + R_2}', why: 'With no load on the output, the same current flows through both resistors, set by their series total.' },
            { tex: 'V_{\\text{out}} = IR_2 = V_{\\text{in}}\\frac{R_2}{R_1 + R_2}', why: 'The output is the drop across $R_2$ alone.' },
          ],
          result: `The output is a fixed fraction of the input, set only by the ratio of the resistors, not their absolute values — which is why dividers built from matched resistors can be very accurate even when the individual values are not.` },
        { kind: 'equation',
          tex: 'I_1 = I\\,\\frac{R_2}{R_1 + R_2} = I\\,\\frac{G_1}{G_1 + G_2}',
          name: 'The current divider',
          meaning: `Current splitting between two parallel branches: each branch takes a share proportional to its conductance. Note the "wrong-looking" resistor in the numerator: the branch with the *other* resistance on top.`,
          symbols: [{ sym: 'G', desc: 'conductance, $1/R$', unit: 'S' }] },
        { kind: 'equation',
          tex: 'R_{a} = \\frac{R_{ab}R_{ca}}{R_{ab} + R_{bc} + R_{ca}}',
          name: 'Delta to star (Kennelly)',
          meaning: `A delta of three resistors between nodes a, b, c is equivalent, seen from those nodes, to a star with the arm at a equal to the product of the two delta resistors touching a, divided by the sum of all three. The other arms follow by rotating the labels. For three equal resistors, $R_Y = R_\\Delta/3$ — the same relation used for balanced [[circ-16|three-phase loads]].`,
          symbols: [{ sym: 'R_a', desc: 'star arm at node a', unit: 'Ω' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Reducing a ladder',
      blocks: [
        { kind: 'example',
          title: 'A three-rung ladder network',
          given: `A 10 V source feeds $R_1 = 2\\ \\Omega$ in series, then a node from which $R_2 = 6\\ \\Omega$ goes to the return and $R_3 = 1\\ \\Omega$ continues to a second node, from which $R_4 = 3\\ \\Omega$ and $R_5 = 6\\ \\Omega$ both go to the return.`,
          find: `The source current and the current in $R_5$.`,
          steps: [
            { text: `**Start at the far end.** $R_4 \\parallel R_5$:`, tex: '\\frac{3\\times6}{3+6} = 2\\ \\Omega' },
            { text: `**In series with $R_3$:**`, tex: '1 + 2 = 3\\ \\Omega' },
            { text: `**In parallel with $R_2$:**`, tex: '\\frac{6\\times3}{6+3} = 2\\ \\Omega' },
            { text: `**In series with $R_1$:** total 4 Ω, so the source current is`, tex: 'I = \\frac{10}{4} = 2.5\\ \\mathrm{A}' },
            { text: `**Work back.** The first node is at $10 - 2.5\\times2 = 5$ V. Current into $R_3$: $5/3 = 1.667$ A. The second node: $1.667 \\times 2 = 3.33$ V. Current in $R_5$:`, tex: 'I_5 = \\frac{3.33}{6} = 0.556\\ \\mathrm{A}' },
          ],
          answer: `$2.5$ A from the source; $0.556$ A in $R_5$.`,
          check: `Current divider check at the last node: $1.667 \\times 3/(3+6) = 0.556$ A ✓. Reduce from the far end, solve the total, then work back with dividers — the standard pattern for any ladder, including the long ladder networks that model transmission lines.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Dividers and bridges everywhere',
      blocks: [
        { kind: 'prose', text: `**Measuring high voltages.** Resistive dividers scale kilovolts down to the input range of an instrument; capacitive dividers do the same for AC transmission voltages (capacitor voltage transformers).

**Biasing.** A divider sets the operating point of a transistor or the reference for a comparator.

**Sensing.** A thermistor or light-dependent resistor in a divider converts a resistance change into a voltage an ADC can read.

**Shunts.** A small precision resistor in series with a load converts current into a millivolt signal. A meter's range is extended by a parallel shunt carrying most of the current.

**Bridges.** The Wheatstone bridge measures small resistance changes: strain gauges in load cells and pressure sensors, platinum resistance thermometers, and the classical insulation and cable-fault locators (the Murray and Varley loop tests locate a cable fault by balancing a bridge formed by the faulted and a healthy core).

**Battery packs.** Cells in series raise the voltage; strings in parallel raise capacity and current. A 400 V EV pack is typically around 96 cells in series, with several in parallel per group.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Loading, tolerance and power',
      blocks: [
        { kind: 'prose', text: `**Loading.** A divider's output sags when loaded. Rule of thumb: the load resistance should be at least ten times the parallel combination of the divider resistors for a 10 % error, a hundred times for 1 %. Problem 2 quantifies it.

**Tolerance stacks.** With 1 % resistors, a divider's ratio can be off by up to about 2 % in the worst case (both off in opposite directions). For precision, use matched resistor networks, whose ratio is specified far more tightly than either value.

**Power and voltage ratings.** Each resistor must handle its own dissipation and its own voltage. In a high-voltage divider, the top resistor is made of many in series, partly for power and partly because each resistor has a maximum working voltage.

**Parallel sharing is unequal.** Paralleled resistors, conductors or devices share current inversely with resistance, so the lowest-resistance path is overloaded first. Paralleled cables must be identical in length and type; paralleled semiconductor devices need balancing.

**Series strings fail open.** If one element of a series string fails open-circuit, the whole string stops — the old Christmas-lights problem, and a real issue in series-connected battery cells and LED strings, which use bypass devices for this reason.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'When inspection is not enough',
      blocks: [
        { kind: 'prose', text: `**Bridges and meshes.** Many networks contain no series or parallel pair at all. The Δ–Y transformation helps for some; for the general case, systematic methods ([[circ-04|nodal]] and [[circ-05|mesh]] analysis) are needed.

**Dependent sources.** Transistor models and op-amp circuits include sources controlled by other circuit variables. Series–parallel reduction cannot remove them.

**Non-linear elements.** A diode in series with a resistor cannot be combined into one resistance; the current depends on the voltage non-linearly, and the solution is found graphically or iteratively.

**The divider formula assumes no load.** Every practical use of a divider has to check the load, or use a buffer amplifier so that the load draws negligible current from the divider.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'c3q1', type: 'numeric',
      prompt: `What is the equivalent resistance of $6\\ \\Omega$ in parallel with $3\\ \\Omega$, in series with $4\\ \\Omega$?`,
      answer: 6, unit: 'Ω', tolerance: 0.01,
      solution: `$6 \\parallel 3 = 18/9 = 2\\ \\Omega$. In series with 4 Ω: $6\\ \\Omega$. Note that the parallel pair is below its smaller member, as it must be.`,
      hint: `Product over sum for the parallel pair, then add.`,
    },
    {
      id: 'c3q2', type: 'mcq',
      prompt: `A 10 Ω resistor is connected in parallel with a 10 kΩ resistor. The combination is closest to:`,
      choices: [
        { text: `10 kΩ`, why: 'In parallel, the smaller resistance dominates.' },
        { text: `5 kΩ`, why: 'That would be two equal 10 kΩ resistors.' },
        { text: `9.99 Ω`, correct: true, why: 'Correct. $10 \\times 10\\,000/10\\,010 = 9.99$ Ω.' },
        { text: `20 Ω`, why: 'Parallel combination is always below the smallest branch.' },
      ],
      solution: `In parallel, nearly all current takes the low-resistance path. $10 \\times 10\\,000 / 10\\,010 = 9.990$ Ω. The large resistor makes a 0.1 % difference. Being able to say "about 10 Ω" instantly is exactly the reflex this lesson builds.`,
    },
    {
      id: 'c3q3', type: 'mcq',
      prompt: `A divider of two 10 kΩ resistors halves 10 V to 5 V. A voltmeter with 10 kΩ input resistance is connected across the output. What does it read?`,
      choices: [
        { text: `5.0 V`, why: 'That ignores the loading by the meter.' },
        { text: `3.3 V`, correct: true, why: 'Correct. The meter in parallel with the lower 10 kΩ makes 5 kΩ, and $10 \\times 5/15 = 3.33$ V.' },
        { text: `2.5 V`, why: 'Check: the divider is now 10 kΩ over 5 kΩ.' },
        { text: `6.7 V`, why: 'Loading lowers, not raises, the output.' },
      ],
      solution: `The meter is in parallel with the bottom resistor: $10 \\parallel 10 = 5$ kΩ. The divider becomes 10 kΩ over 5 kΩ, giving $10 \\times 5/15 = 3.33$ V — a 33 % error caused by the measurement itself. This is why voltmeters have megohm input resistance, and why you must ask whether your instrument loads the circuit.`,
    },
    {
      id: 'c3q4', type: 'mcq',
      prompt: `When is a Wheatstone bridge balanced, with zero voltage between its two midpoints?`,
      choices: [
        { text: `When all four resistors are equal`, why: 'That is a sufficient condition, not the general one.' },
        { text: `When the ratios of the two arms are equal: $R_1/R_2 = R_3/R_4$`, correct: true, why: 'Correct. Both midpoints then sit at the same fraction of the supply.' },
        { text: `When $R_1 + R_2 = R_3 + R_4$`, why: 'Equal sums do not make the dividers equal.' },
        { text: `Whenever the supply voltage is zero`, why: 'Trivially true but not what balance means.' },
      ],
      solution: `Each side of the bridge is a voltage divider. The midpoints are at equal voltage when the two divider ratios are equal: $R_2/(R_1+R_2) = R_4/(R_3+R_4)$, equivalently $R_1/R_2 = R_3/R_4$. Balance is independent of the supply voltage, which is why bridge measurements are so accurate: supply fluctuations do not move the null.`,
    },
    {
      id: 'c3q5', type: 'mcq',
      prompt: `Two identical cables are paralleled to carry 400 A, but one run is 10 % longer than the other. How do they share the current?`,
      choices: [
        { text: `Equally, 200 A each`, why: 'Sharing in parallel is inversely proportional to resistance.' },
        { text: `About 210 A in the shorter cable and 190 A in the longer one`, correct: true, why: 'Correct. Current divides inversely with resistance: shares of 1.1/2.1 and 1/2.1.' },
        { text: `All 400 A in the shorter cable`, why: 'Both carry current; the split is just unequal.' },
        { text: `220 A and 180 A`, why: 'Close, but compute the divider: $400 \\times 1.1/2.1 = 209.5$ A.' },
      ],
      solution: `The longer cable has 1.1 times the resistance. The shorter cable takes $400 \\times 1.1/2.1 = 209.5$ A; the longer takes $190.5$ A. A 5 % overload of one cable from a 10 % length mismatch — and since heating goes as current squared, about 10 % more heat. Paralleled cables are installed identical in length, type and route for this reason; at AC, unequal spacing adds a further imbalance through inductance.`,
    },
  ],

  problems: [
    {
      id: 'c3p1', level: 1,
      statement: `A 24 V supply must produce a 5.0 V reference through a divider drawing no more than 1 mA. Choose standard E24 resistor values, and find the actual output voltage and current.`,
      solution: `**Total resistance** for 1 mA: $24/0.001 = 24$ kΩ minimum.

**Ratio:** $R_2/(R_1 + R_2) = 5/24 = 0.2083$. With $R_1 + R_2 \\approx 24$ kΩ, $R_2 \\approx 5.0$ kΩ and $R_1 \\approx 19.0$ kΩ.

**E24 choice:** $R_2 = 5.1$ kΩ and $R_1 = 20$ kΩ (both E24).

$$V_{\\text{out}} = 24 \\times \\frac{5.1}{25.1} = 4.88\\ \\text{V}, \\qquad I = \\frac{24}{25.1} = 0.956\\ \\text{mA}$$

That is 2.5 % low. A closer pair: $R_1 = 18$ kΩ, $R_2 = 4.7$ kΩ gives $24 \\times 4.7/22.7 = 4.97$ V, but 1.06 mA, just over the budget. $R_1 = 39$ kΩ, $R_2 = 10$ kΩ gives $4.90$ V at 0.49 mA. With E96 (1 %) values, $R_1 = 19.1$ kΩ and $R_2 = 4.99$ kΩ give $4.97$ V at 1.0 mA. Picking from standard series and checking the result is the real exercise.`,
      answer: `For example 20 kΩ over 5.1 kΩ (E24): 4.88 V at 0.96 mA; or 19.1 kΩ over 4.99 kΩ (E96): 4.97 V at 1.0 mA.`,
    },
    {
      id: 'c3p2', level: 2,
      statement: `A sensor’s 0–10 V output must be scaled to 0–3.3 V for a microcontroller ADC, using a divider. The ADC input behaves as a $50\\ \\text{k}\\Omega$ resistance to ground during sampling.

Design the divider so loading causes less than 0.5 % error, and comment on the trade-off involved.`,
      solution: `**Unloaded ratio:** $3.3/10 = 0.33$. So $R_2/(R_1 + R_2) = 0.33$, i.e. $R_1 = 2.03R_2$.

**Loading.** The ADC is in parallel with $R_2$. Seen from the ADC, the divider's source resistance is $R_1 \\parallel R_2$ (as [[circ-07|Thévenin's theorem]] will show). The loaded output is reduced by the factor

$$\\frac{R_{\\text{ADC}}}{R_{\\text{ADC}} + R_1 \\parallel R_2}$$

For less than 0.5 % error: $R_1 \\parallel R_2 < 0.005 \\times 50\\ \\text{k}\\Omega / 0.995 \\approx 251\\ \\Omega$.

With $R_1 = 2.03R_2$: $R_1 \\parallel R_2 = 2.03R_2/3.03 = 0.670R_2 < 251$, so $R_2 < 375\\ \\Omega$.

**Choose** $R_2 = 330\\ \\Omega$, $R_1 = 670 \\to 680\\ \\Omega$: ratio $330/1010 = 0.327$, so 10 V gives 3.27 V — within range. Divider source resistance $222\\ \\Omega$; loading error $222/50\\,222 = 0.44$ %.

**Trade-off.** This divider draws $10/1010 \\approx 10$ mA from the sensor — likely more than a sensor output can supply, and 0.1 W of dissipation. Low resistance for low loading error costs current. The better answers:

1. *Calibrate out the loading.* The ADC input is constant, so its effect is a fixed gain error; use 10 kΩ-scale resistors and correct in software. 
2. *Buffer* the divider with an op-amp follower, so the ADC sees a low source resistance while the sensor sees a high one.
3. *Add a capacitor* at the ADC pin: many ADCs draw current only in brief sampling pulses, which a local capacitor can supply.

Recognising that the specification can be met by calibration or buffering rather than brute force is the engineering point.`,
      answer: `Needs $R_1 \\parallel R_2 \\lesssim 250\\ \\Omega$, e.g. 680 Ω over 330 Ω (0.44 % error) — but that draws ~10 mA. Better: higher values with calibration, a buffer amplifier, or a capacitor at the ADC input.`,
    },
    {
      id: 'c3p3', level: 3,
      statement: `A load cell uses a $350\\ \\Omega$ strain gauge (gauge factor 2.0) in a Wheatstone bridge excited at 10 V; the other three arms are fixed $350\\ \\Omega$ resistors. The structure sees strains up to $1000\\ \\mu\\varepsilon$.

Find the full-scale bridge output. The gauge also changes resistance with temperature equivalent to $5\\ \\mu\\varepsilon$/K. Show how a second gauge can cancel this, and how four active gauges improve sensitivity.`,
      solution: `**Gauge resistance change** at full strain:

$$\\frac{\\Delta R}{R} = GF \\cdot \\varepsilon = 2.0 \\times 1000\\times10^{-6} = 0.002, \\quad \\Delta R = 0.70\\ \\Omega$$

**Quarter bridge output.** One side has the gauge over a fixed resistor; the other side is a fixed 5 V reference. The gauge side:

$$V = 10 \\times \\frac{350}{350 + 350.7} = 4.9950\\ \\text{V}$$

Difference from 5 V: $5.0\\ \\text{mV}$. The small-signal formula agrees: $V_{\\text{out}} \\approx V_{\\text{ex}} \\cdot \\frac{GF\\,\\varepsilon}{4} = 10 \\times 0.002/4 = 5.0$ mV.

So the full-scale signal is 5 mV on a 10 V excitation: 0.5 mV/V. That is why load cells need instrumentation amplifiers.

**Temperature error.** A 10 K change gives an apparent $50\\ \\mu\\varepsilon$ — 5 % of full scale. Unacceptable.

**Half bridge with a dummy gauge.** Replace the fixed resistor adjacent to the active gauge (same side of the bridge) with an identical gauge bonded to the same material but oriented so it sees no strain, or mounted on an unstressed piece at the same temperature. Both change identically with temperature, so their ratio — and the divider output — is unchanged. Strain changes only the active one.

Even better: mount the second gauge where it sees *opposite* strain (on the other face of a bending beam). Then temperature still cancels, and the strain effects add: output doubles to 10 mV.

**Full bridge.** Four active gauges, two in tension and two in compression, placed so that each arm's change adds:

$$V_{\\text{out}} \\approx V_{\\text{ex}}\\,GF\\,\\varepsilon = 10 \\times 0.002 = 20\\ \\text{mV}$$

Four times the quarter bridge, with temperature cancelled, lead-resistance effects reduced, and the output also more linear. This is how every commercial load cell is built.

**Remaining issues.** Excitation drift scales the output, so either the excitation is regulated or the ADC uses it as its reference (ratiometric measurement). Lead resistance in a quarter bridge adds to the gauge arm; three-wire connections put one lead in each adjacent arm so they cancel. These are all series–parallel and divider reasoning, applied with care.`,
      answer: `Quarter bridge: 5.0 mV full scale (0.5 mV/V). A temperature-compensating dummy gauge in the adjacent arm cancels the 5 µε/K error; a second active gauge in opposite strain doubles the output to 10 mV; a full bridge gives 20 mV with compensation built in.`,
    },
  ],
}
