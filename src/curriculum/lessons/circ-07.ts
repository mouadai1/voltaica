import type { WrittenLesson } from './index'

export const circ07: WrittenLesson = {
  id: 'circ-07',
  story: 'A national grid, seen from the socket in your wall, behaves almost exactly like one ideal source behind one small impedance. So does a battery, a sensor, an amplifier output, a solar array at a given irradiance. Collapsing a whole network into two numbers is the most used idea in electrical engineering.',
  sections: [
    {
      stage: 'history',
      title: 'Helmholtz, Thévenin, Norton and Mayer',
      blocks: [
        { kind: 'prose', text: `Helmholtz stated the equivalent-source theorem in 1853, in the same paper that set out [[circ-06|superposition]]. It went largely unnoticed by engineers. In 1883 Léon Charles Thévenin, an engineer in the French telegraph administration who taught at its school, published it independently in *Comptes rendus*: any network of EMFs and resistances, seen from two terminals, acts as a single EMF equal to the open-circuit voltage, in series with the resistance seen between the terminals with the EMFs removed. Telegraph engineers needed exactly this to analyse long lines with batteries at both ends, and Thévenin's name stuck.

The dual form — a current source in parallel with a resistance — was set out in 1926 by Edward Lawry Norton in an internal Bell Laboratories memorandum, and in the same year, independently and in print, by Hans Ferdinand Mayer at Siemens. In Germany it is often called the Mayer–Norton theorem. Both were working on telephone circuits, where sources and loads had to be matched across long chains of equipment.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why collapse a network?',
      blocks: [
        { kind: 'prose', text: `Very often you care about one pair of terminals only: what will this load receive? What happens if I connect this instrument? How much fault current will flow at this point? How much will the voltage sag if this motor starts?

Re-solving the whole network for every possible load is wasteful. The Thévenin equivalent solves it once and gives an answer for every load at once. It also gives the two numbers that characterise *any* source in practice:

- the **open-circuit voltage** — what you get with nothing connected;
- the **source (internal) resistance** — how much the voltage drops per ampere drawn.

Battery internal resistance, the output impedance of an amplifier, the fault level at a busbar, the "stiffness" of a grid connection: all are Thévenin resistances (or impedances). Engineers measure, specify and design with them every day.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Two measurements characterise any linear source',
      blocks: [
        { kind: 'prose', text: `Take any linear network with two accessible terminals. By superposition, the terminal voltage is a fixed linear function of the current drawn: $V = V_{\\text{th}} - R_{\\text{th}}I$. A straight line on the $V$–$I$ plane. Any two points on it define it:

- **Open circuit**, $I = 0$: the voltage is $V_{\\text{th}}$.
- **Short circuit**, $V = 0$: the current is $I_N = V_{\\text{th}}/R_{\\text{th}}$.

So a linear network is fully described, from outside, by a source and one resistance. Thévenin puts them in series; Norton puts a current source $I_N$ in parallel with the same resistance. Both give the same line, so they are indistinguishable from the terminals.

**Finding $R_{\\text{th}}$ on paper.** Switch off every independent source (voltage sources shorted, current sources opened) and compute the resistance seen between the terminals. Or divide the open-circuit voltage by the short-circuit current. With dependent sources present, the first method fails; apply a test source instead and compute $V_{\\text{test}}/I_{\\text{test}}$.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Stiff and soft sources',
      blocks: [
        { kind: 'prose', text: `Picture the source's $V$–$I$ line. A **stiff** source has a small $R_{\\text{th}}$: its line is nearly flat, and the voltage barely changes however much current you draw. A car battery and the mains are stiff. A **soft** source has a large $R_{\\text{th}}$: its voltage collapses as soon as you load it. A thermocouple, a pH electrode, a small solar cell in dim light, a high-resistance voltage divider are soft.

Connect a load and its own line, $V = IR_L$, crosses the source line at the operating point. Read off the load voltage, current and power. Change the load and the operating point slides along the source line.

Two rules follow at a glance:

- A load much larger than $R_{\\text{th}}$ receives nearly $V_{\\text{th}}$ — the voltmeter rule: measure with an instrument whose input resistance is far above the source's.
- A load much smaller than $R_{\\text{th}}$ receives nearly $I_N$ — the ammeter rule.` },
        { kind: 'callout', tone: 'intuition', title: 'Source transformation', text: `A voltage source $V$ in series with $R$ is identical, from outside, to a current source $V/R$ in parallel with the same $R$. Swapping back and forth between the two forms is often the fastest way to simplify a circuit by hand — and it is what nodal analysis does to voltage sources with series resistance.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Why it holds, and what "equivalent" means',
      blocks: [
        { kind: 'prose', text: `The proof is superposition. Connect a test current source $I$ drawing from the terminals. The terminal voltage is the sum of two parts: the voltage due to all the internal sources with the test source off (the open-circuit voltage), and the voltage due to the test source with the internal sources off (which, by linearity, is $-R_{\\text{th}}I$ for a fixed resistance $R_{\\text{th}}$). That is the Thévenin equation, exactly.

"Equivalent" means **equivalent at the terminals only**. The internal power dissipation is not the same: a Thévenin equivalent with no load dissipates nothing, while the real network may be dissipating watts in its own divider. So the equivalent tells you everything about the load and nothing about efficiency inside the source.

The same theorem applies with impedances in AC circuits ([[circ-13|impedance]]), and in power systems the Thévenin impedance at a bus is computed directly from its short-circuit level.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The equivalents',
      blocks: [
        { kind: 'equation',
          tex: 'V = V_{\\text{th}} - R_{\\text{th}}\\,I, \\qquad I_N = \\frac{V_{\\text{th}}}{R_{\\text{th}}}',
          name: 'Thévenin and Norton',
          meaning: `The terminal behaviour of any linear two-terminal network: open-circuit voltage minus a drop proportional to the current drawn. The Norton current is the short-circuit current; the resistance is common to both forms.`,
          symbols: [
            { sym: 'V_{\\text{th}}', desc: 'open-circuit voltage', unit: 'V' },
            { sym: 'R_{\\text{th}}', desc: 'Thévenin (source) resistance', unit: 'Ω' },
            { sym: 'I_N', desc: 'short-circuit (Norton) current', unit: 'A' },
          ] },
        { kind: 'equation',
          tex: 'V_L = V_{\\text{th}}\\frac{R_L}{R_{\\text{th}} + R_L}',
          name: 'Load voltage',
          meaning: `Once the equivalent is known, any load is a divider problem. The fraction of the open-circuit voltage reaching the load depends only on the ratio $R_L/R_{\\text{th}}$.`,
          symbols: [{ sym: 'R_L', desc: 'load resistance', unit: 'Ω' }] },
        { kind: 'derivation',
          title: 'Thévenin equivalent of a loaded divider',
          steps: [
            { tex: 'V_{\\text{th}} = V_s\\frac{R_2}{R_1 + R_2}', why: 'Open circuit: no current is drawn at the output, so it is the unloaded divider.' },
            { tex: 'R_{\\text{th}} = R_1 \\parallel R_2 = \\frac{R_1R_2}{R_1 + R_2}', why: 'With the source shorted, the two resistors are in parallel as seen from the output terminals.' },
          ],
          result: `A divider is a source of $V_s R_2/(R_1+R_2)$ behind $R_1 \\parallel R_2$. This is the precise form of the loading rule from [[circ-03|series and parallel networks]]: the load must be large compared with $R_1 \\parallel R_2$.` },
      ],
    },
    {
      stage: 'mathematics',
      title: 'One solution for every load',
      blocks: [
        { kind: 'example',
          title: 'A divider seen from its output',
          given: `A 12 V supply feeds a divider of $R_1 = 4\\ \\text{k}\\Omega$ over $R_2 = 12\\ \\text{k}\\Omega$.`,
          find: `Its Thévenin equivalent, and the output voltage with loads of 6 kΩ and 3 kΩ.`,
          steps: [
            { text: `**Open-circuit voltage:**`, tex: 'V_{\\text{th}} = 12\\times\\frac{12}{16} = 9.0\\ \\mathrm{V}' },
            { text: `**Thévenin resistance:**`, tex: 'R_{\\text{th}} = \\frac{4\\times12}{16} = 3.0\\ \\mathrm{k\\Omega}' },
            { text: `**6 kΩ load:**`, tex: 'V_L = 9\\times\\frac{6}{3+6} = 6.0\\ \\mathrm{V}' },
            { text: `**3 kΩ load:**`, tex: 'V_L = 9\\times\\frac{3}{3+3} = 4.5\\ \\mathrm{V}' },
          ],
          answer: `9 V behind 3 kΩ. The output falls to 6.0 V with a 6 kΩ load and to 4.5 V — half the open-circuit value — with a 3 kΩ load.`,
          check: `Check the 6 kΩ case from scratch: 12 kΩ ∥ 6 kΩ = 4 kΩ, and 4 kΩ over 4 kΩ halves 12 V to 6 V ✓. The equivalent gave every load’s answer from a single calculation. A load equal to $R_{\\text{th}}$ always receives half the open-circuit voltage — a fact that leads straight into [[circ-08|maximum power transfer]].` },
      ],
    },
    {
      stage: 'applications',
      title: 'The two numbers everywhere',
      blocks: [
        { kind: 'prose', text: `**Batteries.** Open-circuit voltage and internal resistance are the battery's Thévenin equivalent. Internal resistance rises as a cell ages, so tracking it is a standard state-of-health indicator; it also sets the cell's heating and its voltage sag under load.

**Grid connection points.** The Thévenin impedance of the network at a point of common coupling is found from its short-circuit level. It decides how much the voltage changes when a large motor starts or a solar plant exports, and whether a new connection is acceptable. Weak grids — high Thévenin impedance relative to the connected converters — are a central concern in integrating renewables.

**Electronics.** Amplifier output and input impedances, sensor source impedance, logic-gate drive strength: all Thévenin (or Norton) descriptions. Interfacing one stage to the next is a matter of comparing them.

**Fault calculations.** The fault current at a bus is its Thévenin voltage divided by its Thévenin impedance. That is the basis of [[ps-07|short-circuit calculation]].

**Measurement.** Every instrument loads what it measures. Knowing the source's Thévenin resistance tells you whether the instrument's input resistance is high enough.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Measuring an equivalent',
      blocks: [
        { kind: 'prose', text: `**Don't short real sources.** The short-circuit current of a battery or a mains supply can be enormous. Instead, measure the open-circuit voltage, then the voltage with a known load, and compute $R_{\\text{th}} = R_L(V_{\\text{oc}}/V_L - 1)$. Or take two loaded measurements and draw the line through them.

**Use steps for dynamic sources.** For batteries, the resistance depends on the time scale: an instantaneous step reveals the ohmic part; a few seconds later, slower electrochemical processes add more. Specify the time at which a resistance is quoted (e.g. "DC resistance at 10 s").

**Mind the operating range.** A real source is linear only over a range. A battery's open-circuit voltage depends on state of charge; a solar cell's characteristic is strongly non-linear. A Thévenin equivalent fitted near one operating point is a local linearisation and must be refitted elsewhere.

**Grids are AC.** For connection studies, use the complex Thévenin impedance including its X/R ratio; the resistive approximation underestimates voltage changes caused by reactive power.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What the equivalent hides',
      blocks: [
        { kind: 'prose', text: `**Internal power is not represented.** The equivalent says nothing about efficiency or heating inside the source.

**Linear networks only.** For non-linear sources (solar cells, converters with current limits, saturating transformers), an equivalent is valid only locally, around an operating point.

**Current limits.** Many modern sources — inverters especially — behave as a Thévenin source up to a current limit and then as a current source. A fault on an inverter-dominated network produces far less current than a Thévenin calculation from its normal impedance would predict, which is a central difficulty for protection in microgrids.

**Frequency.** An AC equivalent is valid at one frequency; at other frequencies, including harmonics, the impedance differs.

**Two terminals only.** Multi-port networks need matrix equivalents.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'c7q1', type: 'numeric',
      prompt: `A source has an open-circuit voltage of 12.6 V and delivers 12.0 V to a $2.0\\ \\Omega$ load. What is its internal (Thévenin) resistance, in ohms?`,
      answer: 0.1, unit: 'Ω', tolerance: 0.02,
      solution: `Load current: $12.0/2.0 = 6.0$ A. Drop across the internal resistance: $12.6 - 12.0 = 0.6$ V. $R_{\\text{th}} = 0.6/6.0 = 0.10\\ \\Omega$. Equivalently, $R_{\\text{th}} = R_L(V_{\\text{oc}}/V_L - 1) = 2.0 \\times 0.05 = 0.10\\ \\Omega$.`,
      hint: `The missing voltage is dropped inside the source by the load current.`,
    },
    {
      id: 'c7q2', type: 'mcq',
      prompt: `How do you find the Thévenin resistance of a network containing only independent sources and resistors?`,
      choices: [
        { text: `Short all current sources and open all voltage sources, then compute the resistance between the terminals`, why: 'That is backwards.' },
        { text: `Short all voltage sources and open all current sources, then compute the resistance between the terminals`, correct: true, why: 'Correct.' },
        { text: `Divide the open-circuit voltage by the load current`, why: 'That ignores the drop in the load.' },
        { text: `Add all the resistances`, why: 'Only if they are all in series as seen from the terminals.' },
      ],
      solution: `Switching off a voltage source leaves a wire; switching off a current source leaves a gap. With all independent sources off, the network is a pure resistance between its terminals. Alternatively, $R_{\\text{th}} = V_{\\text{oc}}/I_{\\text{sc}}$. With dependent sources, use a test source instead.`,
    },
    {
      id: 'c7q3', type: 'mcq',
      prompt: `A Thévenin equivalent of 10 V behind 5 Ω is converted to a Norton equivalent. What is it?`,
      choices: [
        { text: `2 A in parallel with 5 Ω`, correct: true, why: 'Correct. $I_N = 10/5 = 2$ A, same resistance in parallel.' },
        { text: `2 A in series with 5 Ω`, why: 'Norton has the resistance in parallel.' },
        { text: `50 A in parallel with 5 Ω`, why: 'That multiplies instead of dividing.' },
        { text: `10 A in parallel with 0.2 Ω`, why: 'Resistance is unchanged.' },
      ],
      solution: `$I_N = V_{\\text{th}}/R_{\\text{th}} = 2$ A, with the same 5 Ω in parallel. Both give an open-circuit voltage of 10 V and a short-circuit current of 2 A, so no external measurement can tell them apart.`,
    },
    {
      id: 'c7q4', type: 'mcq',
      prompt: `A network’s Thévenin equivalent with no load connected dissipates no power. Does that mean the original network dissipates none either?`,
      choices: [
        { text: `Yes, they are equivalent`, why: 'They are equivalent only at the terminals.' },
        { text: `No: the equivalent describes only terminal behaviour; internal dissipation can differ completely`, correct: true, why: 'Correct.' },
        { text: `Yes, if the network is linear`, why: 'Linearity does not make internal dissipation equal.' },
        { text: `Only for Norton equivalents`, why: 'A Norton equivalent with no load dissipates $I_N^2R$ — different again.' },
      ],
      solution: `A divider with no load still draws current through both resistors and dissipates power. Its Thévenin equivalent, unloaded, carries no current. Its Norton equivalent, unloaded, dissipates $I_N^2R_{\\text{th}}$. None matches the original internally. Use equivalents to predict what happens outside the network, never inside.`,
    },
    {
      id: 'c7q5', type: 'mcq',
      prompt: `Why does a fault on a microgrid fed mainly by inverters produce much less current than a Thévenin calculation from the inverters’ normal output impedance suggests?`,
      choices: [
        { text: `Inverters have very high output impedance`, why: 'Their small-signal output impedance can be low; the issue is a limit.' },
        { text: `Inverters limit their current, typically to 1.1–1.5 times rated, so they stop behaving as a Thévenin source during a fault`, correct: true, why: 'Correct.' },
        { text: `Microgrids are DC`, why: 'Many are AC, and the effect occurs in both.' },
        { text: `The fault resistance is always high`, why: 'Not necessarily; the limit is in the source.' },
      ],
      solution: `A synchronous generator can deliver many times its rated current into a fault, roughly as its Thévenin equivalent predicts. An inverter's semiconductors cannot survive that, so its control limits current to a little above rated. Beyond that limit it behaves as a current source, not a voltage source behind an impedance. Overcurrent protection designed around large fault currents may then fail to operate, which is a central problem in microgrid protection and diagnosis.`,
    },
  ],

  problems: [
    {
      id: 'c7p1', level: 1,
      statement: `A battery reads 12.72 V on open circuit and 12.30 V while supplying 30 A to a load. Find its Thévenin equivalent and Norton current. Estimate its terminal voltage at 150 A.`,
      solution: `$R_{\\text{th}} = (12.72 - 12.30)/30 = 0.014\\ \\Omega = 14$ mΩ.

$V_{\\text{th}} = 12.72$ V. $I_N = 12.72/0.014 = 909$ A — the theoretical short-circuit current, which is why battery terminals must never be shorted.

At 150 A: $V = 12.72 - 150 \\times 0.014 = 10.62$ V. Engine starters draw this kind of current, and the sag is why lights dim during cranking. (In practice the internal resistance also depends on temperature and on how long the current flows, so treat this as an estimate.)`,
      answer: `12.72 V behind 14 mΩ; Norton 909 A; about 10.6 V at 150 A.`,
    },
    {
      id: 'c7p2', level: 2,
      statement: `A Wheatstone bridge is excited by 10 V. Three arms are $1.000\\ \\text{k}\\Omega$; the fourth (a sensor, in the lower arm on one side) is $1.010\\ \\text{k}\\Omega$. A galvanometer of $100\\ \\Omega$ is connected between the midpoints.

Use Thévenin’s theorem to find the galvanometer current.`,
      solution: `**Open-circuit voltage** between the midpoints. Reference side: $10 \\times 1000/2000 = 5.000$ V. Sensor side: $10 \\times 1010/2010 = 5.0249$ V.

$$V_{\\text{th}} = 24.9\\ \\text{mV}$$

**Thévenin resistance** (supply shorted): each side's two resistors are in parallel as seen from its midpoint, and the two sides are in series:

$$R_{\\text{th}} = 1000 \\parallel 1000 + 1000 \\parallel 1010 = 500 + 502.5 = 1002.5\\ \\Omega$$

**Galvanometer current:**

$$I_g = \\frac{24.9\\times10^{-3}}{1002.5 + 100} = 22.6\\ \\mu\\text{A}$$

Without Thévenin's theorem this needs a three-mesh or three-node solution. With it, two dividers and one series circuit. It also shows the design rule: the detector's sensitivity depends on its resistance compared with the bridge's $R_{\\text{th}}$ of about 1 kΩ.`,
      answer: `$V_{\\text{th}} = 24.9$ mV, $R_{\\text{th}} = 1002.5\\ \\Omega$, $I_g \\approx 22.6\\ \\mu$A.`,
    },
    {
      id: 'c7p3', level: 3,
      statement: `A battery management system logs the DC bus of a 48 V battery bank at four load currents: (10 A, 50.6 V), (40 A, 49.4 V), (80 A, 47.8 V), (120 A, 46.2 V).

Fit a Thévenin equivalent. The inverter shuts down below 44 V: find the maximum current. A year later, the same test gives a slope 50 % steeper. What does that indicate, and how would you use the Thévenin parameters for online monitoring?`,
      solution: `**Fit.** The points lie on a straight line: from 10 A to 120 A the voltage falls 4.4 V over 110 A:

$$R_{\\text{th}} = \\frac{4.4}{110} = 0.040\\ \\Omega, \\qquad V_{\\text{th}} = 50.6 + 10 \\times 0.04 = 51.0\\ \\text{V}$$

Check at 40 A: $51.0 - 1.6 = 49.4$ V ✓; at 80 A: $47.8$ V ✓. With real, noisy data, use a least-squares line through all points rather than two of them.

**Maximum current** before the 44 V cut-off:

$$I_{\\max} = \\frac{51.0 - 44}{0.040} = 175\\ \\text{A}$$

(The theoretical maximum-power point, at $I = V_{\\text{th}}/2R_{\\text{th}} = 638$ A and 25.5 V, is irrelevant: the voltage floor and the cells' current rating bind long before.)

**A year later, 50 % steeper:** $R_{\\text{th}} = 0.060\\ \\Omega$. Assuming the same open-circuit voltage, the maximum current falls to $(51 - 44)/0.06 = 117$ A — a third less usable power, and internal losses at a given current up by 50 %. Rising internal resistance is the classic symptom of ageing (loss of active material, electrolyte degradation, poor connections). If a single string or connection has degraded, the rise may be concentrated there.

**Online monitoring.**
1. **Estimate continuously.** Every load step is a natural experiment: $\\Delta V/\\Delta I$ gives $R_{\\text{th}}$. A recursive least-squares or Kalman estimator tracks $V_{\\text{th}}$ and $R_{\\text{th}}$ from routine operation, without dedicated tests.
2. **Normalise.** Internal resistance depends strongly on temperature and state of charge; compare like with like, or model those dependences.
3. **Use the right time scale.** The instantaneous jump and the drop after seconds reflect different processes; track both.
4. **Trend and alarm.** A slow rise means ageing; a sudden step means a connection fault or a failing cell. Set thresholds on the trend, not single readings.
5. **Predict capability.** With $V_{\\text{th}}$ and $R_{\\text{th}}$, the system can predict, before a load is applied, whether it can be supported without dropping below cut-off — a direct, practical use of the equivalent.

This is fault diagnosis by parameter estimation: model the component with a few physical parameters, estimate them from operating data, and treat drift as a symptom.`,
      answer: `$V_{\\text{th}} = 51.0$ V, $R_{\\text{th}} = 40$ mΩ; 175 A to the 44 V cut-off. A 50 % steeper slope (60 mΩ) means ageing or a degraded connection, cutting usable current to ~117 A. Estimate $V_{\\text{th}}$ and $R_{\\text{th}}$ online from load steps, normalise for temperature and SoC, and alarm on trends and sudden steps.`,
    },
  ],
}
