import type { WrittenLesson } from './index'

export const circ04: WrittenLesson = {
  id: 'circ-04',
  story: 'A national grid has thousands of buses. A chip has millions of transistors. Nobody reduces those by inspection. What is needed is a procedure so mechanical that a machine can follow it — and so reliable that the machine is never wrong about the topology.',
  sections: [
    {
      stage: 'history',
      title: 'From Kirchhoff’s graph to SPICE and the load flow',
      blocks: [
        { kind: 'prose', text: `[[circ-02|Kirchhoff's]] 1847 paper already contained the idea that a network's equations could be generated systematically from its graph. For a century the idea was mostly theoretical: networks were solved by hand, or by building them. From the 1920s, power companies used **network analysers** — scaled-down physical replicas of their grids, made of adjustable resistors, reactors and sources — to study power flow and faults.

Digital computers made the systematic approach practical. In 1956 J. B. Ward and H. W. Hale published one of the first digital load-flow programs, solving a power network's nodal equations iteratively. Network analysers were obsolete within a decade.

In electronics, the University of California at Berkeley released SPICE in the early 1970s (Laurence Nagel and Donald Pederson). In 1975 Chung-Wen Ho, Albert Ruehli and Pierce Brennan formalised **modified nodal analysis**, which handles voltage sources and inductors neatly, and it became the formulation inside nearly every circuit simulator since. Every time you run a simulation, this lesson's method is what happens.` },
      ],
    },
    {
      stage: 'need',
      title: 'A method that always works',
      blocks: [
        { kind: 'prose', text: `Series–parallel reduction ([[circ-03|the previous lesson]]) fails on bridges and meshes. Writing Kirchhoff's laws by hand works but needs one equation per branch, and it is easy to write a dependent set or miss one.

Nodal analysis fixes both problems. It chooses the **node voltages** as unknowns — one per node except the reference — and writes one KCL equation per node. The number of unknowns is $n-1$, usually far fewer than the number of branches, and the equations are automatically independent. The procedure needs no insight: label nodes, write equations, solve. That makes it ideal for computers, and a dependable fallback for humans when a circuit resists simplification.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Voltages as unknowns',
      blocks: [
        { kind: 'prose', text: `The key observation is that once you know the voltage at every node, you know everything. Each branch current follows from Ohm's law applied to the difference of its end voltages. So instead of solving for branch currents, solve for node voltages.

The recipe:

1. **Choose a reference node** (ground), usually the one with the most connections. Its voltage is zero by definition.
2. **Label** the voltage of every other node: $V_1, V_2, \\ldots$
3. **At each non-reference node, write KCL**, expressing every resistor current as (this node's voltage − the other node's voltage) / resistance, and adding any source currents.
4. **Solve** the resulting linear equations.

KVL never needs to be written: it is satisfied automatically, because every branch voltage is computed as a difference of node potentials, and differences round a loop always sum to zero.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Each node in a tug of war',
      blocks: [
        { kind: 'prose', text: `Think of each node as a small tank connected to its neighbours by pipes of different widths (conductances). Its level settles where inflow from higher neighbours, outflow to lower ones, and any external injection balance. A wide pipe to a neighbour ties the node's level strongly to that neighbour's; a narrow pipe barely matters.

That picture reads straight off the equation: a node's voltage is a **weighted average** of its neighbours' voltages, weighted by conductance, shifted by any injected current. With no injection and all neighbours at known voltages, $V = \\sum G_k V_k / \\sum G_k$ — Millman's theorem, and the discrete form of the averaging property of potential fields from [[phys-07|the lesson on potential]].` },
        { kind: 'callout', tone: 'intuition', title: 'Reading the conductance matrix', text: `Each diagonal entry $G_{ii}$ is the total conductance connected to node $i$. Each off-diagonal entry $G_{ij}$ is minus the conductance directly between nodes $i$ and $j$, and is zero if they are not connected. So the matrix is a map of the network: its zero pattern is the wiring, and in a large grid almost all of it is zero — which is why sparse-matrix techniques make power-system studies of tens of thousands of buses possible.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Voltage sources and the supernode',
      blocks: [
        { kind: 'prose', text: `Current sources fit nodal analysis perfectly: they simply appear on the right-hand side as injections. Voltage sources are awkward, because the current through an ideal voltage source is not determined by its voltage — it is whatever the rest of the circuit demands.

Three ways to handle one:

- **To ground.** If a voltage source connects a node to the reference, that node's voltage is known. One fewer unknown.
- **With a series resistor.** Replace it with its Norton equivalent: a current source $V_s/R$ in parallel with $R$. This **source transformation** is exact as far as the rest of the circuit can tell.
- **Floating between two nodes.** Draw a closed surface around both nodes and the source — a **supernode** — and write a single KCL equation for everything crossing that surface, plus the constraint equation $V_a - V_b = V_s$.

Modified nodal analysis automates the third case by adding the voltage-source current as an extra unknown and the voltage constraint as an extra equation. That keeps the matrix structure regular, which is what a simulator needs.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The nodal equations',
      blocks: [
        { kind: 'equation',
          tex: '\\sum_{k} \\frac{V_i - V_k}{R_{ik}} = I_{\\text{inj},i}',
          name: 'KCL at node $i$ in node voltages',
          meaning: `The current leaving node $i$ through every resistor to a neighbour $k$ equals the current injected into node $i$ by sources. One such equation per non-reference node.`,
          symbols: [
            { sym: 'V_i', desc: 'voltage of node $i$ relative to the reference', unit: 'V' },
            { sym: 'I_{\\text{inj},i}', desc: 'net source current injected into node $i$', unit: 'A' },
          ] },
        { kind: 'equation',
          tex: '\\mathbf{G}\\,\\mathbf{v} = \\mathbf{i}',
          name: 'Matrix form',
          meaning: `All the nodal equations together. $\\mathbf{G}$ is the conductance (or, for AC, admittance) matrix, symmetric for networks of resistors and passive coupling. Solving it is one linear-algebra operation. In power systems it is the bus admittance matrix $\\mathbf{Y}_{\\text{bus}}$, the foundation of [[ps-06|load-flow studies]].`,
          symbols: [
            { sym: '\\mathbf{G}', desc: 'conductance matrix', unit: 'S' },
            { sym: '\\mathbf{v}, \\mathbf{i}', desc: 'node voltages and injected currents', unit: 'V, A' },
          ] },
        { kind: 'derivation',
          title: 'Building $\\mathbf{G}$ by inspection',
          steps: [
            { tex: 'G_{ii} = \\sum_{k} \\frac{1}{R_{ik}}', why: 'Collecting the terms in $V_i$ from the node equation: every resistor attached to node $i$, including any to the reference, contributes its conductance.' },
            { tex: 'G_{ij} = -\\frac{1}{R_{ij}}', why: 'Each term $-V_j/R_{ij}$ in node $i$’s equation puts minus the connecting conductance in row $i$, column $j$. The same resistor appears identically in row $j$, column $i$, which is why the matrix is symmetric.' },
          ],
          result: `The matrix is written by looking at the circuit, without writing any equations first. A simulator "stamps" each element into the matrix in exactly this way: a resistor between nodes $i$ and $j$ adds $+G$ to two diagonal entries and $-G$ to two off-diagonal ones.` },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Two nodes, solved in matrix form',
      blocks: [
        { kind: 'example',
          title: 'A bridge that resists simplification',
          given: `Node 1 connects to ground through $10\\ \\Omega$ and receives 2 A from a current source. Node 2 connects to ground through $20\\ \\Omega$ and receives 3 A from another source. A $5\\ \\Omega$ resistor joins nodes 1 and 2.`,
          find: `The two node voltages and the current in the $5\\ \\Omega$ resistor.`,
          steps: [
            { text: `**Stamp the matrix.** Node 1 sees $0.1 + 0.2 = 0.3$ S; node 2 sees $0.2 + 0.05 = 0.25$ S; they share $0.2$ S:`, tex: '\\begin{bmatrix} 0.3 & -0.2 \\\\ -0.2 & 0.25 \\end{bmatrix}\\begin{bmatrix} V_1 \\\\ V_2 \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ 3 \\end{bmatrix}' },
            { text: `**Determinant:**`, tex: '\\Delta = 0.3\\times0.25 - 0.2^2 = 0.035' },
            { text: `**Cramer’s rule:**`, tex: 'V_1 = \\frac{2\\times0.25 + 0.2\\times3}{0.035} = 31.43\\ \\mathrm{V}, \\quad V_2 = \\frac{0.3\\times3 + 0.2\\times2}{0.035} = 37.14\\ \\mathrm{V}' },
            { text: `**Branch current** from node 2 to node 1:`, tex: 'I_{21} = \\frac{37.14 - 31.43}{5} = 1.14\\ \\mathrm{A}' },
          ],
          answer: `$V_1 = 31.4$ V, $V_2 = 37.1$ V, and 1.14 A flows from node 2 to node 1 through the $5\\ \\Omega$ resistor.`,
          check: `KCL at node 1: in $2 + 1.14 = 3.14$ A; out through 10 Ω: $31.43/10 = 3.14$ A ✓. At node 2: in 3 A; out $1.14 + 37.14/20 = 1.14 + 1.86 = 3.00$ A ✓. Always check KCL at every node with the solved voltages: it costs seconds and catches every arithmetic slip.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where nodal analysis runs',
      blocks: [
        { kind: 'prose', text: `**Circuit simulators.** SPICE and its descendants build the modified nodal matrix by stamping each component, then solve it — repeatedly, with Newton's method, for non-linear devices, and at every time step for transients.

**Power-flow studies.** The bus admittance matrix of a transmission network, with complex admittances for lines and transformers, is the starting point for load flow, short-circuit calculation and state estimation. Grid operators solve systems of tens of thousands of buses many times an hour.

**State estimation.** Control centres combine thousands of noisy measurements with the network's nodal equations in a weighted least-squares fit, producing a consistent picture of every bus voltage. Bad measurements are flagged by their residuals — the same idea as residual-based fault detection.

**Thermal and other networks.** Heat flow through a heat sink, airflow through ducts and water through pipe networks obey analogous laws and are solved with the same matrices.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Using it well',
      blocks: [
        { kind: 'prose', text: `**Choose the reference wisely.** Pick the node with the most connections, often the negative supply or the neutral, so the most terms vanish. In power systems, the reference is a slack bus whose voltage is held fixed.

**Convert where you can.** A voltage source with a series resistor becomes a current source with a parallel one; that keeps the equations purely nodal.

**Count before solving.** If mesh analysis would need fewer unknowns ([[circ-05|the next lesson]] explains how to count), use it instead.

**Check conditioning.** A network with very large and very small conductances side by side (a milliohm busbar next to a megohm sensor) gives a poorly conditioned matrix, and numerical solvers lose precision. Simulators use pivoting and scaling; when results look odd, this is a suspect.

**A floating node makes the matrix singular.** A node connected to the rest only through capacitors or current sources has no DC path to ground; its voltage is undefined, and simulators complain. Real circuits have leakage; models must include a high-value resistor to define it.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What the method does not give you',
      blocks: [
        { kind: 'prose', text: `**No insight by itself.** The matrix produces numbers. Understanding why a node sits where it does still comes from dividers, Thévenin equivalents and judgement.

**Non-linear elements need iteration.** With diodes, transistors or constant-power loads, the equations are non-linear; simulators linearise at a guessed operating point and iterate. Convergence can fail, and a non-linear circuit can have several solutions.

**Ideal voltage sources and inductors need care**, which is why modified nodal analysis adds extra unknowns.

**Lumped assumption.** Like Kirchhoff's laws, nodal analysis assumes the circuit is small compared with a wavelength. For long lines, each line is first replaced by an equivalent lumped model (the π-model of [[ps-02|transmission lines]]) before it is stamped into the matrix.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'c4q1', type: 'numeric',
      prompt: `A 3 A current source feeds a node connected to ground through $6\\ \\Omega$ and $3\\ \\Omega$ in parallel. What is the node voltage?`,
      answer: 6, unit: 'V', tolerance: 0.01,
      solution: `KCL: $V/6 + V/3 = 3$, so $V(0.5) = 3$ and $V = 6$ V. In conductance terms: total $0.5$ S, $V = I/G = 6$ V.`,
      hint: `Sum the conductances, then $V = I/G$.`,
    },
    {
      id: 'c4q2', type: 'mcq',
      prompt: `A circuit has 6 nodes. How many unknowns does nodal analysis need, if there are no voltage sources?`,
      choices: [
        { text: `6`, why: 'One node is the reference, at zero by definition.' },
        { text: `5`, correct: true, why: 'Correct: $n - 1$.' },
        { text: `It depends on the number of branches`, why: 'That is what mesh analysis depends on.' },
        { text: `3`, why: 'No reason for half.' },
      ],
      solution: `Nodal analysis has $n - 1$ unknowns: every node voltage except the reference. Each grounded voltage source removes one more, since it fixes a node voltage. The number of branches does not matter, which is why nodal analysis suits networks with many parallel branches.`,
    },
    {
      id: 'c4q3', type: 'mcq',
      prompt: `In a conductance matrix, what does the off-diagonal entry $G_{23} = -0.5$ S tell you?`,
      choices: [
        { text: `Nodes 2 and 3 are connected by a $2\\ \\Omega$ resistor`, correct: true, why: 'Correct. Off-diagonal entries are minus the directly connecting conductance.' },
        { text: `Node 2 has a total conductance of 0.5 S`, why: 'That would be a diagonal entry.' },
        { text: `There is a negative resistor between nodes 2 and 3`, why: 'The minus sign is structural, not a negative resistance.' },
        { text: `Node 3 is the reference`, why: 'The reference node has no row or column.' },
      ],
      solution: `Off-diagonal entries are $-G$ for the conductance directly joining the two nodes; the minus sign comes from the $-V_j$ term in node $i$'s KCL equation. $-0.5$ S means a 0.5 S conductance, i.e. a $2\\ \\Omega$ resistor, between nodes 2 and 3. A zero entry would mean no direct connection.`,
    },
    {
      id: 'c4q4', type: 'mcq',
      prompt: `How do you handle an ideal voltage source connected between two non-reference nodes?`,
      choices: [
        { text: `Ignore it`, why: 'It constrains the circuit and cannot be ignored.' },
        { text: `Treat the two nodes and the source as a supernode: one KCL equation for the enclosed region, plus the constraint $V_a - V_b = V_s$`, correct: true, why: 'Correct.' },
        { text: `Replace it with a short circuit`, why: 'That would set $V_s$ to zero.' },
        { text: `Convert it to a current source with zero resistance`, why: 'Source transformation needs a series resistor, which an ideal source does not have.' },
      ],
      solution: `The current through an ideal voltage source is unknown and cannot be expressed in node voltages. Enclose both nodes and the source in a supernode: KCL for all currents crossing its boundary gives one equation; the source gives the constraint $V_a - V_b = V_s$. Two equations for two node voltages, without ever needing the source current. Modified nodal analysis instead adds that current as an extra unknown.`,
    },
    {
      id: 'c4q5', type: 'mcq',
      prompt: `A simulator reports a singular matrix for a circuit containing a capacitor in series between two parts of a network, with no resistor to ground on one side. What is the problem?`,
      choices: [
        { text: `The capacitor value is too small`, why: 'The value does not matter for this DC problem.' },
        { text: `One side has no DC path to ground, so its DC voltage is undefined`, correct: true, why: 'Correct. At DC a capacitor is an open circuit, leaving a floating node.' },
        { text: `Capacitors cannot be simulated`, why: 'They can; the DC operating point is the issue.' },
        { text: `The circuit has a short circuit`, why: 'A floating node is the opposite problem.' },
      ],
      solution: `At DC the capacitor is open. The nodes beyond it connect to nothing that fixes their voltage, so the conductance matrix has a row of zeros or a disconnected block, and is singular. Physically, the floating node's voltage would be set by leakage. Add a large resistor (say 1 GΩ) to ground to define it — as the real circuit's leakage would.`,
    },
  ],

  problems: [
    {
      id: 'c4p1', level: 1,
      statement: `A 12 V source with $4\\ \\Omega$ series resistance feeds node A. Node A connects to ground through $12\\ \\Omega$ and to node B through $6\\ \\Omega$; node B connects to ground through $6\\ \\Omega$.

Use a source transformation and nodal analysis to find $V_A$ and $V_B$.`,
      solution: `**Source transformation:** 12 V behind 4 Ω becomes 3 A into node A, with 4 Ω from A to ground.

**Nodal equations:**

Node A: $V_A(\\tfrac14 + \\tfrac1{12} + \\tfrac16) - V_B\\tfrac16 = 3 \;\\Rightarrow\; 0.5V_A - 0.1667V_B = 3$

Node B: $-V_A\\tfrac16 + V_B(\\tfrac16 + \\tfrac16) = 0 \;\\Rightarrow\; V_A = 2V_B$

Substitute: $0.5(2V_B) - 0.1667V_B = 3 \\Rightarrow 0.8333V_B = 3 \\Rightarrow V_B = 3.6$ V, $V_A = 7.2$ V.

**Check by reduction:** B's side is $6 + 6 = 12\\ \\Omega$, in parallel with 12 Ω gives 6 Ω; with the 4 Ω source resistance, total 10 Ω, source current 1.2 A, $V_A = 12 - 4.8 = 7.2$ V ✓. The divider halves it at B: 3.6 V ✓.`,
      answer: `$V_A = 7.2$ V, $V_B = 3.6$ V.`,
    },
    {
      id: 'c4p2', level: 2,
      statement: `Nodes 1 and 2 are joined by a 10 V ideal source (node 1 positive). Node 1 connects to ground through $5\\ \\Omega$; node 2 connects to ground through $10\\ \\Omega$; a 4 A current source injects into node 2.

Find both node voltages and the current through the voltage source.`,
      solution: `**Supernode** around nodes 1, 2 and the source. KCL for the whole supernode (currents out positive):

$$\\frac{V_1}{5} + \\frac{V_2}{10} = 4$$

**Constraint:** $V_1 - V_2 = 10$.

Substitute $V_1 = V_2 + 10$:

$$\\frac{V_2 + 10}{5} + \\frac{V_2}{10} = 4 \;\\Rightarrow\; 0.3V_2 + 2 = 4 \;\\Rightarrow\; V_2 = 6.67\\ \\text{V}, \\quad V_1 = 16.67\\ \\text{V}$$

**Source current.** KCL at node 2 alone: the 4 A injection leaves through the 10 Ω ($0.667$ A) and through the source towards node 1: $4 - 0.667 = 3.33$ A flows from node 2 through the source to node 1. At node 1, $16.67/5 = 3.33$ A leaves to ground ✓.

The voltage source carries 3.33 A entering its negative terminal and leaving its positive one, so it is delivering $10 \\times 3.33 = 33.3$ W.`,
      answer: `$V_1 = 16.7$ V, $V_2 = 6.67$ V; 3.33 A flows through the source from node 2 to node 1, which delivers 33.3 W.`,
    },
    {
      id: 'c4p3', level: 3,
      statement: `A three-bus DC microgrid: bus 1 is held at 400 V by a grid-forming converter. Bus 2 draws a constant 50 A, bus 3 a constant 30 A. Line resistances: 1–2, $0.1\\ \\Omega$; 1–3, $0.2\\ \\Omega$; 2–3, $0.1\\ \\Omega$. Each line is rated 60 A.

Solve for the bus voltages and line currents. Then repeat with line 1–2 out of service, and assess whether the network meets an "N−1" criterion (still within ratings and with voltages above 380 V after any single line outage).`,
      solution: `**Intact network.** Unknowns $V_2, V_3$. KCL at bus 2 (currents into the bus = load):

$$\\frac{400 - V_2}{0.1} + \\frac{V_3 - V_2}{0.1} = 50 \;\\Rightarrow\; -20V_2 + 10V_3 = -3950$$

At bus 3:

$$\\frac{400 - V_3}{0.2} + \\frac{V_2 - V_3}{0.1} = 30 \;\\Rightarrow\; 10V_2 - 15V_3 = -1970$$

From the first, $V_3 = 2V_2 - 395$. Substituting: $10V_2 - 30V_2 + 5925 = -1970$, so $V_2 = 394.75$ V and $V_3 = 394.50$ V.

Line currents: 1–2, $5.25/0.1 = 52.5$ A; 1–3, $5.5/0.2 = 27.5$ A; 2–3, $0.25/0.1 = 2.5$ A from 2 to 3. Check bus 3: $27.5 + 2.5 = 30$ ✓. All within 60 A; lowest voltage 394.5 V.

**Line 1–2 out.** Everything for both buses now flows through 1–3:

- Line 1–3: $80$ A. $V_3 = 400 - 80 \\times 0.2 = 384$ V.
- Line 2–3: $50$ A. $V_2 = 384 - 50 \\times 0.1 = 379$ V.

Line 1–3 at 80 A is 33 % over its rating, and bus 2 at 379 V is below the 380 V limit. **The network fails N−1** for this outage.

**Other single outages** (for completeness):

- *1–3 out:* all 80 A through 1–2: $V_2 = 392$ V; 30 A through 2–3: $V_3 = 389$ V. Line 1–2 at 80 A, overloaded.
- *2–3 out:* radial: $V_2 = 395$ V (50 A), $V_3 = 394$ V (30 A). Within limits.

**What to do.** Options, roughly in order of cost:
1. Raise the ratings of lines 1–2 and 1–3 to at least 80 A (larger conductors also lower resistance, helping voltage).
2. Add load-shedding or converter current limits that reduce the bus 2 or bus 3 demand automatically after a line trip — accepting reduced service instead of overload.
3. Add a second source at bus 2 or 3 (for example a battery converter), so the network is no longer fed from one point.

**The method.** Each contingency is a modified conductance matrix: remove the line's stamp and solve again. Grid operators run exactly this — thousands of contingencies, with AC load flows — every few minutes, to know in advance that no single failure will cascade.`,
      answer: `Intact: $V_2 = 394.75$ V, $V_3 = 394.5$ V; lines carry 52.5, 27.5 and 2.5 A. With 1–2 out, line 1–3 carries 80 A (overloaded) and $V_2 = 379$ V — N−1 fails; also fails for 1–3 out. Uprate the lines, add automatic load reduction, or add a second source.`,
    },
  ],
}
