import type { WrittenLesson } from './index'

export const circ05: WrittenLesson = {
  id: 'circ-05',
  story: 'Nodal analysis asks: what is the voltage at every junction? There is a mirror-image question — what current circulates round every window of the drawing? Maxwell asked it in 1873, and for some circuits it is the faster road.',
  sections: [
    {
      stage: 'history',
      title: 'Maxwell’s cyclic currents',
      blocks: [
        { kind: 'prose', text: `In his *Treatise on Electricity and Magnetism* (1873), James Clerk Maxwell gave a method for networks that complemented Kirchhoff's. Instead of the current in each branch, he took as unknowns a set of currents each circulating round a closed cycle of the network. Because a circulating current enters and leaves every node it passes through, Kirchhoff's current law is satisfied automatically, and only the voltage law remains to be written.

The method was refined over the following decades into **mesh analysis** for planar circuits — circuits that can be drawn without crossing wires — where the natural cycles are simply the windows of the drawing. The deep symmetry between the two methods, node voltages against loop currents, KCL against KVL, conductance against resistance, became known as **duality**, and it runs through the whole of circuit theory.` },
      ],
    },
    {
      stage: 'need',
      title: 'Fewer unknowns, sometimes',
      blocks: [
        { kind: 'prose', text: `Nodal analysis needs $n - 1$ unknowns. Mesh analysis needs $b - n + 1$, one per independent loop. Which is smaller depends on the circuit.

In a ladder, each extra rung adds one node and one mesh, so the two methods tie. But a circuit made of long series chains forming only two or three windows has many nodes and few meshes — there, mesh analysis wins. Conversely, many elements in parallel between a few nodes favour nodal analysis.

Mesh analysis is also natural when the circuit is described by currents: series-connected sources, transformers' windings, distribution feeders with loads defined by their impedance, and anywhere the loop currents themselves are the quantities of interest. And knowing both methods gives a built-in cross-check.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Currents that circulate',
      blocks: [
        { kind: 'prose', text: `Draw the circuit flat. Each window bounded by branches with no branch inside it is a **mesh**. Assign to each a clockwise **mesh current**. The actual current in any branch is then:

- the mesh current itself, for a branch on the outside of the drawing, belonging to only one mesh;
- the difference of two mesh currents, for a branch shared between two meshes.

Now write KVL round each mesh, expressing every resistor voltage in mesh currents. One equation per mesh, as many as unknowns. KCL needs no equations: a circulating current enters and leaves each node it touches, so it cannot violate it.

The recipe mirrors nodal analysis exactly:

1. **Check the circuit is planar** and identify the meshes.
2. **Assign clockwise mesh currents** $I_1, I_2, \\ldots$
3. **Write KVL** round each mesh.
4. **Solve**, then recover branch currents as mesh currents or their differences.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Gear wheels in a window',
      blocks: [
        { kind: 'prose', text: `Picture each mesh as a loop of chain, and a shared branch as the place where two loops rub against each other. If both chains move the same way through the shared branch, the branch sees their sum; if opposite, the difference. Choosing all mesh currents clockwise means two neighbours always pass through their shared branch in opposite directions, so a shared branch carries the difference of the two — a simple, uniform rule.

**Duality, in one table.**

| Nodal | Mesh |
|---|---|
| Node voltages | Mesh currents |
| KCL at each node | KVL round each mesh |
| Conductances | Resistances |
| Current sources are easy | Voltage sources are easy |
| Voltage sources need a supernode | Current sources need a supermesh |
| Unknowns $n-1$ | Unknowns $b-n+1$ |

Each method finds the other's difficulty easy. Choosing between them is mostly counting, with a glance at which kind of source the circuit contains.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Why the mesh currents are a complete description',
      blocks: [
        { kind: 'prose', text: `Kirchhoff's current law constrains branch currents: of the $b$ of them, only $b - n + 1$ are independent once KCL at every node is enforced. Mesh currents are a particular, convenient choice of those independent quantities. Any distribution of branch currents that satisfies KCL can be written as a sum of circulating currents, and vice versa. So no information is lost.

Physically there is no such thing as a "mesh current" flowing round a window — only branch currents. Mesh currents are bookkeeping, as node voltages are. The difference is which law the bookkeeping enforces automatically.

**The resistance matrix** that results has the same structure as the conductance matrix of nodal analysis. Diagonal entries are the total resistance round each mesh; off-diagonal entries are minus the resistance shared by two meshes (with all currents clockwise). The matrix is symmetric for passive networks, and its sparsity pattern shows which meshes touch.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The mesh equations',
      blocks: [
        { kind: 'equation',
          tex: '\\sum_{\\text{mesh } m} R_k\\,(I_m - I_{\\text{adj}}) = \\sum_{\\text{mesh } m} V_{s}',
          name: 'KVL round mesh $m$',
          meaning: `The voltage drops round mesh $m$ — each resistor carrying the mesh current, minus any adjacent mesh current it shares — equal the source EMFs encountered going round, counted positive when they push current clockwise.`,
          symbols: [
            { sym: 'I_m', desc: 'clockwise mesh current', unit: 'A' },
            { sym: 'V_s', desc: 'source EMFs in the mesh', unit: 'V' },
          ] },
        { kind: 'equation',
          tex: '\\mathbf{R}\\,\\mathbf{i} = \\mathbf{v}',
          name: 'Matrix form',
          meaning: `$R_{mm}$ is the sum of all resistances round mesh $m$; $R_{mk} = -$(resistance shared by meshes $m$ and $k$). The right-hand side holds the net source EMF in each mesh. Built by inspection, exactly as the conductance matrix is.`,
          symbols: [{ sym: '\\mathbf{R}', desc: 'mesh resistance matrix', unit: 'Ω' }] },
        { kind: 'equation',
          tex: 'M = b - n + 1',
          name: 'Number of meshes',
          meaning: `For a connected planar network, the number of meshes equals the number of independent loops. Compare with $n - 1$ for nodal analysis and choose the smaller — adjusted for any sources that remove unknowns.`,
          symbols: [{ sym: 'M', desc: 'number of meshes', unit: '—' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Two meshes',
      blocks: [
        { kind: 'example',
          title: 'Two sources and a shared resistor',
          given: `Left mesh: a 10 V source (pushing clockwise), $R_1 = 2\\ \\Omega$, and the shared $R_3 = 4\\ \\Omega$. Right mesh: the shared $R_3$, $R_2 = 6\\ \\Omega$, and a 5 V source oriented to push current anticlockwise in that mesh.`,
          find: `Both mesh currents and the current in $R_3$.`,
          steps: [
            { text: `**Mesh 1:**`, tex: '2I_1 + 4(I_1 - I_2) = 10 \;\\Rightarrow\; 6I_1 - 4I_2 = 10' },
            { text: `**Mesh 2** — the 5 V source opposes the clockwise direction, so it enters as $-5$:`, tex: '4(I_2 - I_1) + 6I_2 = -5 \;\\Rightarrow\; -4I_1 + 10I_2 = -5' },
            { text: `**Solve.** Determinant $60 - 16 = 44$:`, tex: 'I_1 = \\frac{10\\times10 - 4\\times5}{44} = 1.818\\ \\mathrm{A}, \\quad I_2 = \\frac{6\\times(-5) + 4\\times10}{44} = 0.227\\ \\mathrm{A}' },
            { text: `**Shared branch:**`, tex: 'I_{R3} = I_1 - I_2 = 1.591\\ \\mathrm{A}' },
          ],
          answer: `$I_1 = 1.82$ A, $I_2 = 0.23$ A, and $1.59$ A flows in $R_3$ in the direction of $I_1$.`,
          check: `Mesh 2 is positive despite its source pushing the other way: the 10 V source, through $R_3$, dominates. Check KVL in mesh 2: $4 \\times 1.591 = 6.36$ V across $R_3$ opposing $I_2$, $6 \\times 0.227 = 1.36$ V across $R_2$, and $-5$ V: $-6.36 + 1.36 = -5.0$ ✓.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where loops are the natural description',
      blocks: [
        { kind: 'prose', text: `**Distribution feeders and earth loops.** Faults and stray currents flow round loops: out along a phase conductor, back through the earth and a cable screen. Earth-loop impedance testing of installations, which checks that a fault will draw enough current to trip the protection, measures a mesh.

**Three-wire and three-phase systems.** Edison's three-wire DC distribution of the 1880s, and the four-wire three-phase systems that succeeded it, are naturally analysed with loop currents; the neutral carries the difference of two of them. Problem 3 explores what happens when it breaks.

**Magnetic circuits.** With reluctance in place of resistance and MMF in place of EMF, transformer and machine cores with several limbs are solved by mesh analysis of the [[em-03|magnetic circuit]].

**Coupled coils.** Transformers and mutually coupled inductors are most naturally written as loop equations, because mutual inductance couples the *currents* of two loops.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Practical habits',
      blocks: [
        { kind: 'prose', text: `**Count first.** Nodes and meshes take seconds to count. Subtract one unknown for every voltage source in nodal analysis, or every current source on an outer branch in mesh analysis. Pick the smaller.

**Supermesh for an interior current source.** If a current source sits in a branch shared by two meshes, it fixes their difference but its voltage is unknown. Write one KVL equation round the combined loop that avoids it, plus the constraint $I_a - I_b = I_s$ — the dual of the supernode.

**Non-planar circuits.** If the circuit cannot be drawn flat, meshes are not defined. Use a general set of independent loops (from a spanning tree of the graph), or switch to nodal analysis, which always works.

**Verify with power balance.** The total power delivered by the sources must equal the total dissipated. This one check catches sign errors in source directions, the commonest mistake in mesh analysis.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Limits of the method',
      blocks: [
        { kind: 'prose', text: `**Planarity.** Meshes exist only for planar circuits; many real layouts are not. Simulators therefore use nodal methods.

**Current sources complicate it.** Every current source either fixes a mesh current or forces a supermesh.

**Same lumped and linear assumptions** as nodal analysis: non-linear elements need iteration, and long lines must first be replaced by lumped models.

**Insight still comes separately.** Like nodal analysis, mesh analysis yields numbers. The reasons behind them are clearer through [[circ-07|equivalent circuits]] and [[circ-06|superposition]].` },
      ],
    },
  ],

  quiz: [
    {
      id: 'c5q1', type: 'numeric',
      prompt: `A planar circuit has 5 nodes and 7 branches. How many mesh currents does mesh analysis need?`,
      answer: 3, unit: 'meshes', tolerance: 0.001,
      solution: `$M = b - n + 1 = 7 - 5 + 1 = 3$. Nodal analysis would need $n - 1 = 4$. Here mesh analysis has fewer unknowns.`,
      hint: `$b - n + 1$.`,
    },
    {
      id: 'c5q2', type: 'mcq',
      prompt: `With all mesh currents chosen clockwise, what current flows in a branch shared by meshes 1 and 2?`,
      choices: [
        { text: `$I_1 + I_2$`, why: 'Clockwise neighbours pass through a shared branch in opposite directions.' },
        { text: `$I_1 - I_2$, in the direction of $I_1$`, correct: true, why: 'Correct.' },
        { text: `The larger of the two`, why: 'Both contribute.' },
        { text: `Zero`, why: 'Only if they happen to be equal.' },
      ],
      solution: `Two adjacent clockwise loops traverse their shared branch in opposite directions. The net current is their difference, $I_1 - I_2$ in mesh 1's direction (equivalently $I_2 - I_1$ in mesh 2's). This is why off-diagonal entries of the mesh matrix are negative.`,
    },
    {
      id: 'c5q3', type: 'mcq',
      prompt: `Which law does mesh analysis satisfy automatically, without writing equations for it?`,
      choices: [
        { text: `Kirchhoff’s voltage law`, why: 'KVL is what the mesh equations write.' },
        { text: `Kirchhoff’s current law`, correct: true, why: 'Correct. A circulating current enters and leaves every node it touches.' },
        { text: `Ohm’s law`, why: 'Ohm’s law is used explicitly to express each resistor voltage.' },
        { text: `Neither`, why: 'One is built in.' },
      ],
      solution: `Each mesh current flows round a closed loop, entering and leaving every node it passes, so it contributes zero net current to any node. Any combination of mesh currents therefore satisfies KCL. Nodal analysis is the dual: it satisfies KVL automatically and writes KCL.`,
    },
    {
      id: 'c5q4', type: 'mcq',
      prompt: `A circuit has 8 nodes, 10 branches and three voltage sources, one connected to the reference. Which method needs fewer unknowns?`,
      choices: [
        { text: `Nodal: 7 unknowns, 6 after the grounded source`, why: 'Count the meshes: $10 - 8 + 1 = 3$.' },
        { text: `Mesh: 3 unknowns`, correct: true, why: 'Correct. Three meshes against six or more node voltages.' },
        { text: `They are always equal`, why: 'They are equal only when $n - 1 = b - n + 1$.' },
        { text: `Neither can solve it`, why: 'Both can.' },
      ],
      solution: `Nodal: $n - 1 = 7$, minus one for the grounded voltage source is 6, and the two floating voltage sources would need supernodes. Mesh: $b - n + 1 = 3$, and voltage sources are easy in mesh analysis. Mesh analysis is clearly the better choice.`,
    },
    {
      id: 'c5q5', type: 'mcq',
      prompt: `In a three-wire DC (or single-phase split) system with unequal loads on the two halves, what current does the neutral carry?`,
      choices: [
        { text: `The sum of the two load currents`, why: 'The outer conductors carry the load currents; the neutral carries what does not cancel.' },
        { text: `The difference of the two load currents`, correct: true, why: 'Correct. The neutral is the branch shared by the two loops.' },
        { text: `Always zero`, why: 'Only for balanced loads.' },
        { text: `Twice the larger load current`, why: 'No.' },
      ],
      solution: `The neutral is shared by the upper and lower loops, so it carries the difference of the two loop currents. With balanced loads it carries nothing, which is why Edison's three-wire system saved copper: two loads were served at double voltage with a neutral that carried only the imbalance.`,
    },
  ],

  problems: [
    {
      id: 'c5p1', level: 1,
      statement: `A 12 V source drives mesh 1, which contains $R_1 = 3\\ \\Omega$ and shares $R_3 = 6\\ \\Omega$ with mesh 2. Mesh 2 contains $R_3$ and $R_2 = 2\\ \\Omega$, and no source.

Find the mesh currents and the voltage across $R_2$.`,
      solution: `Mesh 1: $3I_1 + 6(I_1 - I_2) = 12 \\Rightarrow 9I_1 - 6I_2 = 12$

Mesh 2: $6(I_2 - I_1) + 2I_2 = 0 \\Rightarrow -6I_1 + 8I_2 = 0 \\Rightarrow I_2 = 0.75I_1$

Substitute: $9I_1 - 4.5I_1 = 12 \\Rightarrow I_1 = 2.667$ A, $I_2 = 2.0$ A.

$V_{R2} = 2 \\times 2.0 = 4.0$ V.

Check by reduction: $6 \\parallel 2 = 1.5\\ \\Omega$; total $4.5\\ \\Omega$; $I = 2.667$ A; voltage across the pair $4.0$ V ✓.`,
      answer: `$I_1 = 2.67$ A, $I_2 = 2.0$ A, $V_{R2} = 4.0$ V.`,
    },
    {
      id: 'c5p2', level: 2,
      statement: `Two meshes share a branch containing a 2 A current source, directed upward, which is the direction of mesh 1’s clockwise current in that branch. Mesh 1 also contains a 20 V source (clockwise) and $4\\ \\Omega$; mesh 2 contains $6\\ \\Omega$ and no other source.

Find both mesh currents using a supermesh, and the voltage across the current source.`,
      solution: `**Constraint** from the current source in the shared branch: it carries $I_1 - I_2$ in mesh 1's direction, so $I_1 - I_2 = 2$.

**Supermesh** KVL, round the outer loop avoiding the current source:

$$4I_1 + 6I_2 = 20$$

Substitute $I_1 = I_2 + 2$: $4I_2 + 8 + 6I_2 = 20 \\Rightarrow I_2 = 1.2$ A, $I_1 = 3.2$ A.

**Voltage across the current source.** KVL round mesh 1 alone: $20 = 4 \\times 3.2 + V_{cs}$, so the current source has $V_{cs} = 7.2$ V across it (as a drop in mesh 1's direction). Check in mesh 2: the source presents a rise of 7.2 V going round mesh 2, matching $6 \\times 1.2 = 7.2$ V ✓.`,
      answer: `$I_1 = 3.2$ A, $I_2 = 1.2$ A; 7.2 V across the current source.`,
    },
    {
      id: 'c5p3', level: 3,
      statement: `An Edison three-wire DC system has two 110 V sources in series, with the neutral at their midpoint. Each outer conductor and the neutral have $0.1\\ \\Omega$ resistance. The upper load is $2\\ \\Omega$, the lower $4\\ \\Omega$.

Find the load voltages and the neutral current. Then the neutral breaks. Find the new load voltages, explain the hazard, and relate it to modern single-phase and three-phase four-wire systems.`,
      solution: `**Mesh 1** (upper source, line, upper load, neutral):

$$110 = I_1(0.1 + 2 + 0.1) - 0.1I_2 \;\\Rightarrow\; 2.2I_1 - 0.1I_2 = 110$$

**Mesh 2** (lower source, neutral, lower load, line):

$$110 = I_2(0.1 + 4 + 0.1) - 0.1I_1 \;\\Rightarrow\; -0.1I_1 + 4.2I_2 = 110$$

Determinant: $9.24 - 0.01 = 9.23$.

$$I_1 = \\frac{110 \\times 4.2 + 0.1 \\times 110}{9.23} = 51.2\\ \\text{A}, \\qquad I_2 = \\frac{2.2 \\times 110 + 0.1 \\times 110}{9.23} = 27.4\\ \\text{A}$$

**Neutral current:** $I_1 - I_2 = 23.8$ A.

**Load voltages:** upper $2 \\times 51.2 = 102.5$ V; lower $4 \\times 27.4 = 109.6$ V. Both a little below 110 V, the heavier-loaded side more so.

**Neutral broken.** Now one loop: 220 V across $0.1 + 2 + 4 + 0.1 = 6.2\\ \\Omega$:

$$I = 35.5\\ \\text{A}, \\quad V_{\\text{upper}} = 71.0\\ \\text{V}, \\quad V_{\\text{lower}} = 141.9\\ \\text{V}$$

**The hazard.** The two loads are now in series across the full 220 V, dividing it in proportion to their resistances. The *lightly* loaded side — higher resistance — receives the larger share: 142 V on equipment rated for 110 V. Lamps burn out, electronics fail, and some equipment catches fire. The heavily loaded side is starved. Worse, the overvoltage depends on what happens to be switched on, so it changes unpredictably.

**Modern relevance.**

- *Split-phase single-phase* (North American 120/240 V) is exactly this circuit; a lost neutral produces exactly this fault.
- *Three-phase four-wire* (230/400 V): with unbalanced single-phase loads, a broken neutral lets the star point float. Lightly loaded phases can rise towards 400 V. It is one of the most destructive faults in low-voltage distribution.

**Mitigations.** The neutral is never fused or switched alone; neutral conductors are full-size and mechanically protected; distribution systems use multiple earthing of the neutral (PME/TN-C-S) so that a break is bridged through the earth; and modern meters and protective devices can detect neutral loss from abnormal voltages and disconnect. Each one exists because of the arithmetic in this problem.`,
      answer: `Intact: $I_1 = 51.2$ A, $I_2 = 27.4$ A, neutral 23.8 A; loads at 102.5 V and 109.6 V. Neutral broken: 71 V and 142 V — the lightly loaded side sees severe overvoltage. The same fault in split-phase and three-phase four-wire systems lets the neutral point float; hence unswitched, robust, multiply-earthed neutrals and voltage-based disconnection.`,
    },
  ],
}
