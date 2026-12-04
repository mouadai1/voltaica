import type { WrittenLesson } from './index'

export const circ02: WrittenLesson = {
  id: 'circ-02',
  story: 'Ohm’s law tells you about one resistor. Real equipment is a web of them, with several sources pushing at once. In 1845 a twenty-one-year-old student at Königsberg wrote down two sentences that solve every such web ever built.',
  sections: [
    {
      stage: 'history',
      title: 'A student’s exercise that became the foundation',
      blocks: [
        { kind: 'prose', text: `By the 1840s, telegraph lines, batteries and galvanometers were joined into networks with several branches and several cells. [[circ-01|Ohm's law]] handled one path. Nobody had a general method for a network: each new arrangement was solved by ingenuity.

In 1845 Gustav Robert Kirchhoff, a student of Franz Neumann at the University of Königsberg, was studying current flow in conducting plates. In a paper published in *Annalen der Physik* that year he stated, almost in passing, two rules for networks of wires: at any junction, the currents sum to zero; around any closed loop, the voltage drops sum to the EMFs. In 1847 he went further, showing how many independent equations a network yields and how to choose them — an argument that founded a branch of graph theory and contains the matrix–tree theorem.

Kirchhoff went on to co-found spectroscopy with Bunsen and to formulate the laws of thermal radiation. But engineers know him for two lines he wrote at twenty-one, which are as true of a microchip as of a telegraph.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why one law is not enough',
      blocks: [
        { kind: 'prose', text: `Ohm's law relates the voltage across one element to the current through it. It says nothing about how the elements are connected. In a network with branches and several sources, you have more unknowns than Ohm's law alone can fix: which way does current flow in each branch, and how much?

Kirchhoff's laws supply exactly the missing information. They are statements about **connections**, independent of what the elements are. Combined with each element's own law — Ohm's for resistors, the capacitor and inductor laws for those, a diode's curve for a diode — they give as many equations as unknowns. Every circuit simulator, from SPICE to the power-flow programs that run national grids, is ultimately a machine for writing down and solving Kirchhoff's equations.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Two conservation laws in circuit clothing',
      blocks: [
        { kind: 'prose', text: `**The current law (KCL).** Charge cannot accumulate at a junction of wires — a junction has negligible capacitance — and charge is [[phys-02|conserved]]. So whatever current flows in must flow out. Counting currents leaving the node as positive, they sum to zero.

**The voltage law (KVL).** Voltage is a [[phys-07|potential difference]]. Start at any node, walk around any closed loop adding the potential rise or fall across each element, and you arrive back at the same node, hence the same potential. The sum is zero.

That is all. Neither law cares whether the elements are linear, whether they are resistors or transistors, or whether the currents are steady or changing — provided the circuit is small enough that the lumped approximation holds, which we will make precise in the limitations stage.

Kirchhoff's 1847 insight was about counting. A network with $n$ nodes yields only $n-1$ independent current equations (the last is implied by the others), and a connected network with $b$ branches yields $b - n + 1$ independent loop equations. Together that is exactly $b$ equations — one per unknown branch current.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Pipes and hillsides',
      blocks: [
        { kind: 'prose', text: `**KCL is plumbing.** At a T-junction of water pipes, the flow in equals the flow out, because water neither appears nor vanishes in the fitting. Electric current is no different.

**KVL is a walk on a hillside.** Potential is height. A battery is a lift that raises you; a resistor is a slope you walk down. However you wander, when you come back to where you started, you have risen exactly as much as you have descended. A loop that gained height overall would be a perpetual-motion machine.

**Signs are bookkeeping, not physics.** You do not need to know which way a current really flows before you start. Assign a direction to each branch current arbitrarily, write the equations consistently, and solve. A negative answer simply means the current flows the other way. Getting the sign convention consistent is most of the skill; guessing correctly is none of it.` },
        { kind: 'callout', tone: 'intuition', title: 'Passive sign convention', text: `For a resistor, label the current flowing into the terminal you mark $+$. Then the voltage across it is $+IR$, and the power $VI$ is positive when the element absorbs energy. For a source, a positive $VI$ under the same convention means it is *absorbing* power — a battery being charged. Apply one convention everywhere and the signs take care of themselves.` },
      ],
    },
    {
      stage: 'physics',
      title: 'What actually enforces the laws',
      blocks: [
        { kind: 'prose', text: `KCL is enforced by electrostatics. If more current flowed into a node than out, charge would pile up there, its potential would rise, and the rising potential would push current away until the imbalance vanished. Because the capacitance of a node is tiny — picofarads — even a minute imbalance produces a large voltage almost instantly. That is why KCL holds to extraordinary precision in practice: the network corrects any imbalance in nanoseconds.

KVL is enforced by the conservative nature of the electrostatic field. The line integral of $\\vec{E}$ round any closed path is zero, so the potential differences round a loop must cancel. It fails only when a changing magnetic flux threads the loop — then the loop has an induced EMF of its own, which in circuit theory we model as an inductor or a mutual coupling, restoring a version of KVL in which the induced voltage is counted as an element.

Both laws are therefore approximations to Maxwell's equations, valid when a circuit's physical size is small compared with the wavelength of its signals, and when stray capacitance and inductance have been either neglected or deliberately drawn into the diagram as components.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The two laws',
      blocks: [
        { kind: 'equation',
          tex: '\\sum_{k \\in \\text{node}} I_k = 0',
          name: 'Kirchhoff’s current law',
          meaning: `The algebraic sum of currents leaving any node is zero. It is local charge conservation applied to a point that cannot store charge, derived from the continuity equation in [[phys-02|the lesson on charge]].`,
          symbols: [{ sym: 'I_k', desc: 'current in branch $k$, positive when leaving the node', unit: 'A' }] },
        { kind: 'equation',
          tex: '\\sum_{k \\in \\text{loop}} V_k = 0',
          name: 'Kirchhoff’s voltage law',
          meaning: `The algebraic sum of voltages around any closed loop is zero: rises through sources balance drops across loads. It holds because potential is single-valued — provided no changing magnetic flux threads the loop without being represented as an element.`,
          symbols: [{ sym: 'V_k', desc: 'voltage across element $k$, signed by the direction of travel', unit: 'V' }] },
        { kind: 'equation',
          tex: '\\underbrace{(n-1)}_{\\text{KCL}} + \\underbrace{(b-n+1)}_{\\text{KVL}} = b',
          name: 'Counting independent equations',
          meaning: `For a connected network with $n$ nodes and $b$ branches, there are $n-1$ independent current equations and $b-n+1$ independent loop equations — exactly one per branch current. Writing more is not wrong, only redundant; writing fewer leaves the circuit undetermined.`,
          symbols: [
            { sym: 'n', desc: 'number of nodes', unit: '—' },
            { sym: 'b', desc: 'number of branches', unit: '—' },
          ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Two sources feeding one load',
      blocks: [
        { kind: 'example',
          title: 'A charger, a battery and a load',
          given: `A 12 V source with $4\\ \\Omega$ internal resistance and a 6 V source with $2\\ \\Omega$ internal resistance both connect to node A. A $6\\ \\Omega$ load connects A to the common return.`,
          find: `The current in every branch, and whether the 6 V source is delivering or absorbing power.`,
          steps: [
            { text: `**Assign directions.** $I_1$ from the 12 V source into A, $I_2$ from the 6 V source into A, $I_3$ from A through the load. KCL at A:`, tex: 'I_1 + I_2 = I_3' },
            { text: `**KVL round the loop through source 1 and the load:**`, tex: '12 - 4I_1 - 6I_3 = 0' },
            { text: `**KVL round the loop through source 2 and the load:**`, tex: '6 - 2I_2 - 6I_3 = 0' },
            { text: `**Solve.** From the loops, $I_1 = 3 - 1.5I_3$ and $I_2 = 3 - 3I_3$. Substitute into KCL:`, tex: '6 - 4.5I_3 = I_3 \;\\Rightarrow\; I_3 = 1.091\\ \\mathrm{A}' },
            { text: `**Back-substitute:**`, tex: 'I_1 = 1.364\\ \\mathrm{A}, \\qquad I_2 = -0.273\\ \\mathrm{A}' },
          ],
          answer: `$I_1 = 1.36$ A, $I_2 = -0.27$ A, $I_3 = 1.09$ A. The negative sign says $I_2$ flows *into* the 6 V source: it is absorbing power — being charged — at $6 \\times 0.273 = 1.6$ W, plus 0.15 W lost in its internal resistance.`,
          check: `Node A sits at $6 \\times 1.091 = 6.55$ V, above the 6 V source’s EMF, so current must flow into it. Power balance: the 12 V source delivers $12 \\times 1.364 = 16.4$ W. Losses: $4 \\times 1.364^2 = 7.4$ W, $2 \\times 0.273^2 = 0.15$ W, load $6 \\times 1.091^2 = 7.1$ W, plus 1.6 W into source 2. Total $16.3$ W, matching to rounding. Checking power balance is the fastest way to catch a sign error.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Kirchhoff in every system',
      blocks: [
        { kind: 'prose', text: `**Circuit simulation.** SPICE builds its equations from KCL at every node; power-flow programs for transmission networks do the same with complex currents. [[circ-04|Nodal analysis]] is KCL made systematic.

**Differential protection.** A transformer, generator or busbar is protected by measuring all currents entering and leaving it. Under normal conditions and for faults outside, KCL says they sum to zero. A non-zero sum means current is leaving through a path that should not exist — an internal fault — and the protection trips in tens of milliseconds. It is the most selective protection principle there is, and it is Kirchhoff's current law with current transformers.

**Residual-current devices (RCDs).** The live and neutral conductors pass through one core. If current returns by any other path — through a person to earth — KCL leaves a residual, typically 30 mA trips the device.

**Battery management.** Cells in series carry the same current (KCL); the pack voltage is the sum of the cell voltages (KVL). Every cell-monitoring scheme assumes both.

**Fault diagnosis.** Residual-based detection in microgrids compares measured currents and voltages with the values the network's Kirchhoff equations predict; a persistent residual flags a fault or a faulty sensor.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Practical consequences',
      blocks: [
        { kind: 'prose', text: `**Parallel sources circulate current.** Two sources with slightly different EMFs connected in parallel drive a current between them limited only by their internal resistances, as the worked example showed. Paralleled batteries, transformers with different tap positions and generators with mismatched voltage all do this. Paralleled equipment is matched or given deliberate impedance.

**Return paths are part of the circuit.** KVL applies to the loop the current actually takes. Voltage drop in the neutral or return conductor counts as much as in the outgoing one; ground currents in a shared return create voltage differences between "grounds" in different places.

**Measurement checks itself.** At any node, the measured currents should sum to zero; round any loop, the measured voltages should too. A meter reading that violates Kirchhoff's laws means a wrong connection, a wrong range, or a sensor fault — a check worth doing before trusting any data set.

**Sign conventions on drawings.** Arrows for current, $+/-$ for voltage, and the convention for power must be stated on schematics and in measurement reports. Many commissioning errors are sign errors.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where Kirchhoff stops',
      blocks: [
        { kind: 'prose', text: `**Size versus wavelength.** The laws assume signals travel across the circuit instantaneously. When a circuit is a significant fraction of a wavelength — a 50 Hz line hundreds of kilometres long, a circuit-board trace at gigahertz — current entering one end need not equal current leaving the other at the same instant. Then transmission-line theory replaces lumped circuits.

**Changing flux through loops.** A loop threaded by a changing magnetic field has an induced EMF. KVL then holds only if that EMF is drawn as an element. Unmodelled loop pickup is a common source of measurement error, as in the oscilloscope-probe example of [[phys-07|potential]].

**Stray capacitance.** At high frequency a "node" can store charge in its stray capacitance, and current flows to places the schematic does not show. The fix is to draw the capacitance into the schematic.

**They are not enough on their own.** Kirchhoff's laws describe topology. Without each element's own constitutive law — Ohm's law, the diode equation — they cannot determine anything.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'c2q1', type: 'numeric',
      prompt: `A 24 V source drives a single loop containing three resistors. The voltages across two of them are 5 V and 8 V. What is the voltage across the third?`,
      answer: 11, unit: 'V', tolerance: 0.01,
      solution: `By KVL, the drops round the loop equal the source EMF: $24 = 5 + 8 + V_3$, so $V_3 = 11$ V. Note what you did not need: any resistance values. KVL alone fixed the answer.`,
      hint: `The drops round the loop must add up to the source voltage.`,
    },
    {
      id: 'c2q2', type: 'mcq',
      prompt: `Kirchhoff’s current law is a statement of which conservation principle?`,
      choices: [
        { text: `Conservation of energy`, why: 'That underlies the voltage law.' },
        { text: `Conservation of charge, at a node that cannot store charge`, correct: true, why: 'Correct.' },
        { text: `Conservation of momentum`, why: 'Momentum plays no part in either law.' },
        { text: `Conservation of power`, why: 'Power balance follows from the two laws but is not KCL.' },
      ],
      solution: `Charge entering a node must leave, because a node has negligible capacitance and charge is conserved. KVL, by contrast, follows from the potential being single-valued, which is energy conservation for a charge carried round a loop. Power balance — Tellegen's theorem — follows from the two together.`,
    },
    {
      id: 'c2q3', type: 'mcq',
      prompt: `A network has 5 nodes and 8 branches. How many independent KVL equations does it give?`,
      choices: [
        { text: `3`, why: 'That is not $b - n + 1$.' },
        { text: `4`, correct: true, why: 'Correct. $8 - 5 + 1 = 4$.' },
        { text: `5`, why: 'That is the number of nodes.' },
        { text: `8`, why: 'That is the number of branches.' },
      ],
      solution: `Independent loop equations: $b - n + 1 = 8 - 5 + 1 = 4$. Independent node equations: $n - 1 = 4$. Total $8$, one for each branch current. In a planar circuit, the independent loops are simply the "windows" of the drawing — the meshes used in [[circ-05|mesh analysis]].`,
    },
    {
      id: 'c2q4', type: 'mcq',
      prompt: `You solve a circuit and find a branch current of −2.5 A. What does this mean?`,
      choices: [
        { text: `You made an error: currents cannot be negative`, why: 'Signs refer to the direction you assumed.' },
        { text: `The current is 2.5 A flowing opposite to the direction you assigned`, correct: true, why: 'Correct.' },
        { text: `The element is generating negative energy`, why: 'Meaningless.' },
        { text: `The current is zero on average`, why: 'This is a DC result, not an average.' },
      ],
      solution: `Directions are assigned arbitrarily at the start. A negative result simply means the current flows the other way. Do not "correct" the sign mid-solution; carry it through, and interpret at the end. In the worked example, the negative $I_2$ revealed that one source was being charged.`,
    },
    {
      id: 'c2q5', type: 'mcq',
      prompt: `A busbar differential relay sums the currents in all feeders connected to a busbar. Under normal load, the sum is near zero. What does a large non-zero sum indicate?`,
      choices: [
        { text: `A heavy load on one feeder`, why: 'Heavy load flows in and out through the feeders and still sums to zero.' },
        { text: `Current leaving the busbar by a path not measured — an internal fault`, correct: true, why: 'Correct. KCL is violated only if a path is missing from the sum.' },
        { text: `A fault on a distant feeder`, why: 'Fault current to an external fault passes through the busbar and still sums to zero, apart from transformer errors.' },
        { text: `Voltage imbalance`, why: 'The relay sums currents, not voltages.' },
      ],
      solution: `KCL holds at the busbar exactly. If every path for current is measured, the sum is zero whatever the load or external fault. A significant sum means current is flowing by an unmeasured path — to earth or between phases inside the protected zone. That is the principle of differential protection. In practice, current-transformer errors produce a small spill current during heavy through-faults, so the relay's threshold rises with the through current (a bias characteristic).`,
    },
  ],

  problems: [
    {
      id: 'c2p1', level: 1,
      statement: `At a node, currents of 3.0 A and 1.5 A flow in through two wires; 2.0 A flows out through a third; a fourth wire carries an unknown current. A loop elsewhere contains a 12 V source, a resistor dropping 4.5 V, and a second resistor of $5\\ \\Omega$.

Find the unknown current and its direction, and the current in the loop.`,
      solution: `**Node.** Taking currents into the node as positive: $3.0 + 1.5 - 2.0 + I_4 = 0$, so $I_4 = -2.5$ A. The fourth wire carries 2.5 A **out** of the node.

**Loop.** KVL: $12 = 4.5 + V_2$, so $V_2 = 7.5$ V across the $5\\ \\Omega$ resistor. The loop current is $7.5/5 = 1.5$ A. (The first resistor must therefore be $4.5/1.5 = 3\\ \\Omega$.)`,
      answer: `2.5 A flowing out of the node; 1.5 A in the loop.`,
    },
    {
      id: 'c2p2', level: 2,
      statement: `A car’s alternator (14.4 V, internal resistance $0.05\\ \\Omega$) and battery (12.6 V, $0.02\\ \\Omega$) both feed the vehicle’s loads, modelled as $0.5\\ \\Omega$.

Find the current from each source and into the load. Is the battery charging or discharging? What happens if the alternator’s output falls to 12.0 V?`,
      solution: `Let node voltage $V$ be the common bus. Currents from each source into the bus, and from the bus into the load:

$$I_a = \\frac{14.4 - V}{0.05}, \\quad I_b = \\frac{12.6 - V}{0.02}, \\quad I_L = \\frac{V}{0.5}$$

KCL: $I_a + I_b = I_L$.

$$288 - 20V + 630 - 50V = 2V \;\\Rightarrow\; 918 = 72V \;\\Rightarrow\; V = 12.75\\ \\text{V}$$

$I_a = (14.4 - 12.75)/0.05 = 33.0$ A; $I_b = (12.6 - 12.75)/0.02 = -7.5$ A; $I_L = 25.5$ A.

The battery current is negative: 7.5 A flows **into** it. The alternator supplies the load and charges the battery. Check: $33.0 - 7.5 = 25.5$ ✓.

**Alternator at 12.0 V:**

$$240 - 20V + 630 - 50V = 2V \;\\Rightarrow\; V = 12.08\\ \\text{V}$$

$I_a = -1.7$ A (now the battery drives a little current back *into* the alternator, unless a diode prevents it — the rectifier in a real alternator does), $I_b = 25.8$ A, $I_L = 24.2$ A. The battery now carries the whole load and is discharging. A warning light that tells the driver the battery is discharging is detecting exactly this sign change.

**Lesson.** With paralleled sources, the one with the higher EMF behind lower resistance wins, and small EMF differences drive large currents because internal resistances are tiny.`,
      answer: `With 14.4 V: bus 12.75 V, alternator 33.0 A, battery −7.5 A (charging), load 25.5 A. With 12.0 V: bus 12.08 V, battery 25.8 A discharging and the alternator would absorb 1.7 A if not blocked by its rectifier.`,
    },
    {
      id: 'c2p3', level: 3,
      statement: `A busbar with four feeders is protected by a differential relay. Each feeder’s current transformer (CT) has a ratio error of up to ±1 % below saturation. During a through-fault on feeder 4, 20 kA flows in through feeders 1–3 (8, 7 and 5 kA) and out through feeder 4.

Find the worst-case spurious differential current, and design a biased threshold that remains stable for this fault yet detects an internal fault of 2 kA at light load. What else could make the relay operate wrongly?`,
      solution: `**Ideal.** KCL: $8 + 7 + 5 - 20 = 0$. No differential current.

**Worst case with ±1 % CT errors.** The errors are largest when all incoming CTs read 1 % high and the outgoing one 1 % low (or vice versa):

$$I_d = 1.01(8 + 7 + 5) - 0.99 \\times 20 = 20.2 - 19.8 = 0.4\\ \\text{kA}$$

So 400 A of spurious differential current appears, purely from measurement error, during an external fault. A fixed threshold below 400 A would trip the healthy busbar — disconnecting every feeder for a fault on one of them.

**Bias.** Define the restraint (bias) current as the average of the magnitudes of all currents, $I_r = \\frac{1}{2}\\sum|I_k| = 20$ kA here. The error grows in proportion to the through current, so make the threshold grow too:

$$I_d > I_{\\text{min}} + s \\cdot I_r$$

To stay stable: $0.4 < I_{\\text{min}} + 20s$. With a margin of at least two on the CT errors, choose $s = 0.04$: $20s = 0.8$ kA, double the worst-case spill.

**Sensitivity.** An internal fault at light load: through current small, say $I_r \\approx 1$ kA counting the fault infeed. With $I_{\\text{min}} = 0.2$ kA and $s = 0.04$, the threshold is $0.2 + 0.04 = 0.24$ kA. A 2 kA internal fault gives $I_d = 2$ kA, well above it. Detected.

**Other causes of mal-operation.**

1. **CT saturation.** During a large through-fault with a DC offset, the CT on the faulted feeder may saturate and under-read badly — far more than 1 %. The differential current can approach the full fault current. Modern relays detect saturation from waveform shape, use a second, steeper bias slope above a set current, or use high-impedance schemes that are inherently stable.
2. **Wrong CT polarity or ratio** after maintenance — a commissioning error, caught by checking the differential current under load, which should be nearly zero.
3. **An unmeasured path** that is not a fault, for example a feeder connected to the busbar without its CT included in the zone.
4. **Open-circuited CT secondary** — both dangerous and a source of false differential.

**The underlying idea.** The protection is Kirchhoff's current law; the engineering is in deciding how much violation is due to measurement and how much to a fault. The same question sits at the heart of residual-based fault detection: set the threshold by the measurement uncertainty, and let it scale with the operating point.`,
      answer: `Up to 0.4 kA of spurious differential current. A biased characteristic, e.g. $I_d > 0.2\\ \\text{kA} + 0.04 I_r$, gives 0.8 kA threshold at the 20 kA through-fault (2× margin) and 0.24 kA at light load, detecting a 2 kA internal fault. CT saturation, polarity errors and unmeasured paths can still cause mal-operation.`,
    },
  ],
}
