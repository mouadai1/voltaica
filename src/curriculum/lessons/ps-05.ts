import type { WrittenLesson } from './index'

export const ps05: WrittenLesson = {
  id: 'ps-05',
  sections: [
    {
      stage: 'history',
      title: 'From model boards to matrices',
      blocks: [
        { kind: 'prose', text: `Until the 1950s, large networks were studied on **network analysers**: room-sized boards of adjustable resistors, inductors and capacitors, energised at a few hundred hertz, on which engineers built a scaled copy of the system and read voltages and currents from meters. MIT's analyser, completed in 1929 under **Harold Hazen**, and General Electric's and Westinghouse's boards served utilities across North America; operators booked time on them as one books a laboratory instrument.

Digital computers changed this. In the mid-1950s **J. B. Ward and H. W. Hale** published one of the first digital load-flow programs, built around the **bus admittance matrix**, $Y_{bus}$: a table of how every node connects to every other, assembled mechanically from the list of branches. Because each bus in a real network connects to only a few others, $Y_{bus}$ is almost entirely zeros. **William Tinney** and colleagues at the Bonneville Power Administration showed in the 1960s how to exploit this **sparsity** with clever ordering of the elimination, making networks of thousands of buses tractable.

Sparse matrix techniques developed for power systems spread from there into circuit simulation, structural analysis and much of scientific computing.` },
      ],
    },
    {
      stage: 'need',
      title: 'A consistent description of the whole network',
      blocks: [
        { kind: 'prose', text: `Load flow, short-circuit, stability and state-estimation programs all need the same thing: a mathematical description of the network, built automatically from data about its components, that relates the currents injected at each bus to the voltages there.

That description must:

- Represent every component — lines, cables, transformers with taps and phase shifts, shunt devices, generators, loads — **consistently**, in per unit on one base ([[ps-03|per unit]]).
- Scale to tens of thousands of buses.
- Be **easy to update** when a line trips or a breaker closes, since studies examine thousands of such contingencies.

The bus admittance matrix meets all three.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Building Ybus by inspection',
      blocks: [
        { kind: 'prose', text: `Write Kirchhoff's current law at every bus: the current injected by generators and loads equals the sum of currents flowing out through the branches. Expressing branch currents through admittances and bus voltages gives

$$\\mathbf{I} = \\mathbf{Y}_{bus}\\mathbf{V}$$

The matrix can be written down directly from a list of branches:

- **Diagonal** element $Y_{ii}$: the sum of all admittances connected to bus $i$ — series admittances of branches touching it, plus shunt admittances (line charging halves, capacitor banks, reactors) to earth.
- **Off-diagonal** element $Y_{ik}$: minus the series admittance of the branch between $i$ and $k$, or zero if they are not directly connected.

Each branch adds a 2 × 2 "stamp" to the matrix. Removing a line subtracts its stamp. Because most buses connect to two to four others, a 10 000-bus network has a $Y_{bus}$ with over 99.9 % zeros.

**The impedance matrix** $\\mathbf{Z}_{bus} = \\mathbf{Y}_{bus}^{-1}$ (once a reference to earth exists) is full, not sparse, but its diagonal elements are directly useful: $Z_{ii}$ is the **Thevenin impedance** seen at bus $i$, which is what fault calculations need ([[ps-07|short-circuit calculation]]).` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A map of who talks to whom',
      blocks: [
        { kind: 'prose', text: `Think of $Y_{bus}$ as an adjacency map with weights. Row $i$ lists bus $i$'s neighbours and how strongly it is coupled to each: a short, heavy line is a strong coupling (large admittance), a long line a weak one. The diagonal says how strongly bus $i$ is tied to everything around it together.

That picture explains a lot. A bus with a large diagonal element is "stiff": injecting current there barely moves its voltage. A weakly connected bus at the end of a long radial line has a small diagonal and a large Thevenin impedance: its voltage swings with every load change and its fault level is low.

Kron reduction — eliminating buses with no injection — is like replacing a tangle of streets by the direct routes they make possible between the places you care about. The reduced network has fewer nodes but denser connections.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Modelling each component',
      blocks: [
        { kind: 'prose', text: `**Lines and cables:** the equivalent π — a series impedance with half the shunt susceptance at each end ([[ps-02|line models]]).

**Transformers:** a series leakage impedance, plus, if its ratio is off-nominal, an ideal transformer $a:1$. For load flow, an off-nominal tap is folded into an asymmetric π: series admittance $y/a$, shunts $y(1-a)/a^2$ on the tap side and $y(a-1)/a$ on the other. Phase-shifting transformers make $a$ complex, and $Y_{bus}$ becomes non-symmetric. Magnetising branches are often neglected or lumped as a small shunt.

**Shunt devices:** capacitor banks and reactors add to the diagonal.

**Generators:** in load flow, a source holding a specified $P$ and $|V|$ (a PV bus); in fault studies, an EMF behind subtransient reactance; in stability studies, dynamic models of rotor, exciter and governor ([[mach-06|synchronous machines]]).

**Loads:** constant power (PQ) in load flow; for voltage studies a **ZIP** model — a mix of constant impedance, constant current and constant power — or dynamic motor models, because real loads change with voltage.

**Converters** (HVDC, wind, solar, batteries): current-controlled sources with limits, whose fault behaviour is set by control rather than physics.

**The slack bus.** One generator bus, with fixed voltage magnitude and angle, provides the angle reference and supplies whatever power balances the losses — unknown until the solution is found ([[ps-06|load flow]]).` },
      ],
    },
    {
      stage: 'principles',
      title: 'The network equations',
      blocks: [
        { kind: 'equation',
          tex: 'Y_{ii} = \\sum_{k} y_{ik} + y_{i0}, \\qquad Y_{ik} = -y_{ik}\\ (i \\neq k)',
          name: 'Bus admittance matrix by inspection',
          meaning: `$y_{ik}$ is the series admittance of the branch between $i$ and $k$; $y_{i0}$ the total shunt admittance at bus $i$.`,
          symbols: [{ sym: 'Y_{ik}', desc: 'element of the bus admittance matrix', unit: 'pu' }] },
        { kind: 'equation',
          tex: 'S_i^{*} = V_i^{*} I_i = V_i^{*}\\sum_k Y_{ik}V_k',
          name: 'Power injection at a bus',
          meaning: `The nonlinear relation between voltages and powers that load flow solves.`,
          symbols: [{ sym: 'S_i', desc: 'complex power injected at bus i', unit: 'pu' }] },
        { kind: 'equation',
          tex: 'Y_{red} = Y_{AA} - Y_{AB}Y_{BB}^{-1}Y_{BA}',
          name: 'Kron reduction',
          meaning: `Eliminates the set of buses B with no current injection, leaving an equivalent network among the buses A.`,
          symbols: [] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A three-bus network',
      blocks: [
        { kind: 'example',
          title: 'Ybus, a reduced equivalent and a Thevenin impedance',
          given: `Three buses joined by lossless lines with reactances $X_{12} = 0.1$, $X_{13} = 0.2$, $X_{23} = 0.25$ pu (shunts neglected). A generator with subtransient reactance 0.2 pu is connected at bus 1.`,
          find: `$Y_{bus}$; the equivalent admittance between buses 1 and 2 after eliminating bus 3; the Thevenin impedance at bus 2 including the generator.`,
          steps: [
            { text: `**Branch admittances:** $y_{12} = -j10$, $y_{13} = -j5$, $y_{23} = -j4$. **Matrix:**`, tex: 'Y_{bus} = j\\begin{bmatrix} -15 & 10 & 5 \\\\ 10 & -14 & 4 \\\\ 5 & 4 & -9 \\end{bmatrix}' },
            { text: `**Kron-reduce bus 3:**`, tex: 'Y_{12,eq} = 10 + \\frac{5 \\times 4}{9} = 12.22 \\;\\Rightarrow\\; y_{12,eq} = -j12.22' },
            { text: `**Thevenin impedance at bus 2.** Add the generator's admittance $-j5$ to $Y_{11}$ to provide the path to earth, and invert; equivalently, by series–parallel:`, tex: 'Z_{22} = 0.2 + \\frac{0.1 \\times (0.2 + 0.25)}{0.1 + 0.45} = 0.2 + 0.0818 = 0.282\\ \\text{pu}' },
          ],
          answer: `$Y_{bus}$ has diagonal $-j15, -j14, -j9$ and off-diagonals $+j10, +j5, +j4$. Eliminating bus 3 leaves an equivalent branch of $-j12.22$ (0.082 pu) between buses 1 and 2. The Thevenin impedance at bus 2 is 0.282 pu, so a three-phase fault there draws $1/0.282 = 3.55$ pu.`,
          check: `Each row of $Y_{bus}$ sums to zero, as it must with no shunts: equal voltages everywhere drive no current. Inverting the matrix numerically gives the same $Z_{22} = 0.2818$ and also $Z_{33} = 0.327$, so bus 3 — further from the generator — has the lower fault level, 3.06 pu.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where network models are used',
      blocks: [
        { kind: 'prose', text: `**Load flow and optimal power flow** use $Y_{bus}$ directly ([[ps-06|load flow]]).

**Short-circuit studies** use $Z_{bus}$ diagonal and column elements, built for each sequence network ([[ps-07|faults]]).

**Contingency analysis** modifies $Y_{bus}$ for each outage, using fast low-rank updates instead of rebuilding.

**Network equivalents:** Kron reduction and its relatives represent a neighbouring utility's network as a small equivalent at the boundary.

**State estimation** relates SCADA and PMU measurements to bus voltages through the same model ([[ps-14|observability]]).

**Electromagnetic transient** programs use time-domain companion models built on the same nodal formulation — as do circuit simulators like SPICE.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Building models you can trust',
      blocks: [
        { kind: 'prose', text: `**One source of truth.** Network data — impedances, ratings, taps, topology — should come from a maintained database, not hand-copied spreadsheets.

**Validate against measurements.** Compare modelled flows and voltages with SCADA readings; large discrepancies reveal wrong parameters or topology.

**Choose the right model for the study.** Constant-power loads are fine for normal load flow but give pessimistic voltage collapse; fault studies need sequence data that load flow does not.

**Watch topology.** A breaker status error in the model can connect or split buses that are not connected in reality — one of the commonest causes of bad study results and state-estimation failures.

**Order for sparsity.** Solvers renumber buses (e.g. minimum-degree ordering) so that factorising $Y_{bus}$ creates few new non-zeros.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What the model leaves out',
      blocks: [
        { kind: 'prose', text: `**Balanced, positive-sequence only.** Standard load-flow models assume a balanced three-phase system; distribution networks with single-phase loads need three-phase unbalanced models.

**Fundamental frequency only.** $Y_{bus}$ at 50 Hz says nothing about harmonics or transients, which need frequency-dependent models.

**Loads are uncertain.** Their voltage and frequency dependence, and their composition, change by the hour; load modelling is a major source of error in stability studies.

**Converter behaviour is control-defined.** Inverter-based resources do not obey the simple source models; vendors' proprietary control models are often needed for accurate studies.

**Data quality.** Parameter and topology errors, not algorithms, limit most studies.` },
      ],
    },
  ],

  quiz: [
    {
      id: 's5q1', type: 'mcq',
      prompt: `How is an off-diagonal element $Y_{ik}$ of the bus admittance matrix formed?`,
      choices: [
        { text: `Minus the series admittance of the branch between buses i and k (zero if none)`, correct: true, why: 'Correct.' },
        { text: `The sum of all admittances at bus i`, why: 'That is the diagonal element.' },
        { text: `The impedance between i and k`, why: 'Admittance, with a minus sign.' },
        { text: `Always zero`, why: 'Only when the buses are not directly connected.' },
      ],
      solution: `From KCL, current from bus $i$ into a branch to $k$ is $y_{ik}(V_i - V_k)$. The $V_i$ term contributes $+y_{ik}$ to the diagonal; the $V_k$ term contributes $-y_{ik}$ to the off-diagonal element.`,
    },
    {
      id: 's5q2', type: 'numeric',
      prompt: `A bus connects through lines with admittances $-j8$ and $-j12$ pu to two other buses and has a shunt capacitor of $+j0.5$ pu. What is the imaginary part of its diagonal element $Y_{ii}$, in per unit?`,
      answer: -19.5, unit: 'pu', tolerance: 0.01,
      solution: `$$Y_{ii} = -j8 - j12 + j0.5 = -j19.5$$`,
      hint: `Add all admittances connected to the bus, including shunts.`,
    },
    {
      id: 's5q3', type: 'mcq',
      prompt: `Why is the bus admittance matrix of a large network sparse?`,
      choices: [
        { text: `Because each bus is directly connected to only a few others`, correct: true, why: 'Correct. Most off-diagonal elements are zero.' },
        { text: `Because lines have no resistance`, why: 'Sparsity is about connectivity.' },
        { text: `Because per-unit values are small`, why: 'Small is not zero.' },
        { text: `Because transformers are ignored`, why: 'Transformers are included.' },
      ],
      solution: `A non-zero off-diagonal element requires a direct branch. Buses in real networks typically have two to four neighbours, so in a network of $n$ buses each row has only a handful of non-zeros out of $n$. Sparse solvers exploit this to handle tens of thousands of buses.`,
    },
    {
      id: 's5q4', type: 'mcq',
      prompt: `What does the diagonal element $Z_{ii}$ of the bus impedance matrix represent?`,
      choices: [
        { text: `The Thevenin impedance seen at bus i`, correct: true, why: 'Correct; it gives the fault current there directly.' },
        { text: `The impedance of the line leaving bus i`, why: 'It includes the whole network.' },
        { text: `The load at bus i`, why: 'Loads are injections, not part of Zbus.' },
        { text: `The inverse of Yii`, why: 'Zii is an element of the matrix inverse, not the inverse of the element.' },
      ],
      solution: `Injecting 1 pu current at bus $i$ alone gives voltages equal to column $i$ of $Z_{bus}$; the voltage at bus $i$ itself is $Z_{ii}$ — the driving-point, or Thevenin, impedance. A three-phase fault there with 1 pu prefault voltage draws $1/Z_{ii}$.`,
    },
    {
      id: 's5q5', type: 'mcq',
      prompt: `What is the role of the slack bus in a load-flow model?`,
      choices: [
        { text: `It provides the angle reference and supplies the power needed to balance generation, load and losses`, correct: true, why: 'Correct.' },
        { text: `It is the bus with the largest load`, why: 'It is usually a large generator.' },
        { text: `It has no voltage`, why: 'Its voltage is specified.' },
        { text: `It absorbs harmonics`, why: 'Load flow is fundamental frequency.' },
      ],
      solution: `Losses are not known until the flows are solved, so one generator cannot have its output specified in advance. The slack bus holds its voltage magnitude and angle fixed (usually 0°) and makes up the balance. Its angle is the reference for all others.`,
    },
  ],

  problems: [
    {
      id: 's5p1', level: 1,
      statement: `A transformer of leakage admittance $y = -j10$ pu has an off-nominal ratio $a = 1.05$ on bus $i$'s side. Find its π-equivalent: the series admittance and the shunt admittances at bus $i$ and bus $j$. Interpret the signs.`,
      solution: `$$y_{series} = \\frac{y}{a} = \\frac{-j10}{1.05} = -j9.524$$

$$y_{sh,i} = \\frac{y(1-a)}{a^2} = \\frac{-j10 \\times (-0.05)}{1.1025} = +j0.454$$

$$y_{sh,j} = \\frac{y(a-1)}{a} = \\frac{-j10 \\times 0.05}{1.05} = -j0.476$$

The tap-side shunt is capacitive and the other inductive. They are not physical components: together they make the π reproduce the voltage ratio of the off-nominal transformer, shifting reactive power from one side to the other — which is exactly how tap changing regulates voltage.`,
      answer: `Series −j9.524; shunt +j0.454 at bus i, −j0.476 at bus j (fictitious elements that reproduce the off-nominal ratio).`,
    },
    {
      id: 's5p2', level: 2,
      statement: `In the worked example, the line between buses 1 and 2 trips. Update $Y_{bus}$ and find the new Thevenin impedance at bus 2. By what factor does the fault level at bus 2 fall?`,
      solution: `**Remove the stamp** of $y_{12} = -j10$: subtract it from $Y_{11}$ and $Y_{22}$, remove it from $Y_{12}$:

$$Y_{bus} = j\\begin{bmatrix} -5 & 0 & 5 \\\\ 0 & -4 & 4 \\\\ 5 & 4 & -9 \\end{bmatrix}$$

**Thevenin impedance at bus 2:** only path is via bus 3: $0.2 + 0.2 + 0.25 = 0.65$ pu.

**Fault level:** $1/0.65 = 1.54$ pu versus 3.55 pu before — a factor of 2.3 lower.

Lower fault level means weaker voltage support and slower protection operation at bus 2 — and protection settings computed with the line in service may no longer pick up reliably. This is why protection studies examine outages too.`,
      answer: `Y11 = −j5, Y22 = −j4, Y12 = 0; Z22 = 0.65 pu; the fault level falls from 3.55 to 1.54 pu, a factor of about 2.3.`,
    },
    {
      id: 's5p3', level: 3,
      statement: `A bus has a load of 1.0 pu at 1.0 pu voltage. Compare the load drawn at 0.9 pu voltage under (a) constant power, (b) constant current, (c) constant impedance, and (d) a ZIP model with 40 % Z, 30 % I, 30 % P. Explain why the choice matters for voltage-stability studies.`,
      solution: `$P = P_0(z V^2 + i V + p)$ with $V = 0.9$:

(a) $P = 1.0$; (b) $P = 0.9$; (c) $P = 0.81$;

(d) $P = 0.4 \\times 0.81 + 0.3 \\times 0.9 + 0.3 \\times 1.0 = 0.324 + 0.27 + 0.30 = 0.894$ pu.

**Why it matters.** When voltage falls, constant-impedance loads draw less, relieving the network — a stabilising feedback. Constant-power loads draw the same power at lower voltage, so their current *rises*, increasing the voltage drop further: the destabilising mechanism behind voltage collapse. A study with all constant-power loads is pessimistic; one with all constant impedance is optimistic. Real loads include motors that behave close to constant power in steady state and stall at low voltage, and converter-fed loads that are nearly constant power — and, over minutes, tap changers restore distribution voltage, turning nominally constant-impedance loads back into constant-power ones. That slow restoration was central to several historic voltage collapses ([[ps-10|stability]]).`,
      answer: `(a) 1.0, (b) 0.9, (c) 0.81, (d) 0.894 pu. Constant-power loads draw more current as voltage falls, driving voltage collapse; load models change stability conclusions.`,
    },
  ],
}
