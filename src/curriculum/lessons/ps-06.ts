import type { WrittenLesson } from './index'

export const ps06: WrittenLesson = {
  id: 'ps-06',
  sections: [
    {
      stage: 'history',
      title: 'From iteration by hand to Newton',
      blocks: [
        { kind: 'prose', text: `The first digital load flows of the mid-1950s, such as Ward and Hale's, used **Gauss–Seidel** iteration: guess every bus voltage, correct each in turn from its neighbours' latest values, and repeat until nothing changes. It needed little memory — essential on machines with a few kilobytes — but on large or heavily loaded networks it crept towards the answer over hundreds of iterations, or never got there.

**Newton's method**, three centuries old, converges far faster: it linearises the equations at the current guess and jumps to where the linear model says the solution lies. Its drawback was the **Jacobian** matrix it needs at every step, too big to store and invert for real networks. In 1967 **William Tinney and Clifford Hart** at the Bonneville Power Administration combined Newton's method with sparse-matrix techniques and optimal ordering; it solved large networks in a handful of iterations, independent of size, and became the industry standard.

In 1974 **Brian Stott and Ongun Alsaç** published the **fast decoupled load flow**, exploiting the physics of transmission networks — real power depends mainly on angles, reactive power mainly on voltage magnitudes — to replace the full Jacobian with two constant matrices factorised once. For contingency analysis of thousands of cases, it was a revolution. Fifty years on, Newton–Raphson and fast decoupled methods remain the workhorses.` },
      ],
    },
    {
      stage: 'need',
      title: 'What is flowing where?',
      blocks: [
        { kind: 'prose', text: `Given what generators produce and loads consume, what are the voltages at every bus, and what power flows in every line and transformer? That is the **load flow** (or power flow) problem, the most frequently solved calculation in power engineering.

It answers:

- Are all voltages within limits (typically 0.95–1.05 pu)?
- Is any line or transformer overloaded?
- What are the network losses?
- What happens if a line trips, or a generator is lost (contingency analysis)?
- Can a new generator or load be connected (connection studies)?
- What generation dispatch is cheapest within the network's limits (optimal power flow)?

It is also the starting point for fault, stability and state-estimation studies. Operators run it continuously on the live network; planners run it on networks years in the future.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Three kinds of bus, four quantities each',
      blocks: [
        { kind: 'prose', text: `Each bus has four quantities: real power $P$, reactive power $Q$, voltage magnitude $|V|$ and angle $\\theta$. Two are specified and two are unknown:

- **PQ (load) bus:** $P$ and $Q$ specified; find $|V|$ and $\\theta$. Most buses.
- **PV (generator) bus:** $P$ and $|V|$ specified — the generator's governor sets power and its excitation holds voltage; find $Q$ and $\\theta$. If the required $Q$ exceeds the generator's limit, the bus becomes PQ at that limit.
- **Slack bus:** $|V|$ and $\\theta$ specified; find $P$ and $Q$. Balances losses ([[ps-05|network modelling]]).

The equations relating them are the power-injection equations from $Y_{bus}$ — **nonlinear** because power is voltage times current and current depends on voltage. There is no closed-form solution; they are solved iteratively.

**Newton–Raphson:** collect the mismatches $\\Delta P$, $\\Delta Q$ (specified minus calculated), compute the Jacobian of partial derivatives, solve $J\\,\\Delta x = \\text{mismatch}$ for corrections to angles and magnitudes, and repeat. Convergence is quadratic: the number of correct digits roughly doubles each iteration.

**DC load flow:** for quick studies, assume all $|V| = 1$, ignore resistance and use $\\sin\\theta \\approx \\theta$. Real power flow becomes linear in angles, $P = B'\\theta$ — no iteration at all, accurate to a few per cent for real flows on transmission networks.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Angles push watts, magnitudes push vars',
      blocks: [
        { kind: 'prose', text: `On a mostly reactive line, real power flows from the leading angle to the lagging one, $P \\approx (V_1V_2/X)\\sin\\delta$. Reactive power flows from the higher voltage magnitude to the lower, $Q \\approx V(V_1 - V_2)/X$. These two near-independent relations are the heart of power-system operation:

- To move more real power across a corridor, the angle across it must increase — and there is a maximum at 90°, beyond which more angle gives less power ([[ps-10|stability]]).
- To raise a sagging voltage, inject reactive power near it; reactive power does not travel well over long reactive lines, so it is supplied locally.

Power flow is not routed; it follows physics. Power from a generator spreads across *all* parallel paths, inversely as their impedances. A line can be overloaded by power that was never "sent" its way — **loop flows** — which is why European and American grids have built phase-shifting transformers to steer it.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Why convergence can fail',
      blocks: [
        { kind: 'prose', text: `**Heavy load.** As a network approaches its maximum transfer, the power–voltage curve (the "nose curve") folds over: beyond the nose, no solution exists for the specified load. Newton–Raphson's Jacobian becomes singular at the nose; iterations diverge. A diverging load flow is often a genuine signal that the operating point does not exist ([[ps-10|voltage stability]]).

**Two solutions.** Below the nose there are two mathematical solutions for each load: a high-voltage, normal one and a low-voltage, unstable one. A bad initial guess can converge to the wrong one — which is why "flat start" (all voltages 1∠0°) is used.

**Reactive limits.** When a generator hits its $Q$ limit, its bus switches from PV to PQ, and its voltage can no longer be held; repeated switching can oscillate.

**Ill-conditioning.** Very short and very long lines in the same network, or high R/X ratios in distribution networks, slow convergence; fast decoupled methods in particular struggle where R is comparable to X.

**Tap changers and controls** add their own discrete adjustments, solved in outer loops.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The equations',
      blocks: [
        { kind: 'equation',
          tex: 'P_i = \\sum_k |V_i||V_k|\\left(G_{ik}\\cos\\theta_{ik} + B_{ik}\\sin\\theta_{ik}\\right), \\quad Q_i = \\sum_k |V_i||V_k|\\left(G_{ik}\\sin\\theta_{ik} - B_{ik}\\cos\\theta_{ik}\\right)',
          name: 'Power-flow equations',
          meaning: `With $Y_{ik} = G_{ik} + jB_{ik}$ and $\\theta_{ik} = \\theta_i - \\theta_k$. Two equations per bus.`,
          symbols: [{ sym: 'G, B', desc: 'real and imaginary parts of Ybus', unit: 'pu' }] },
        { kind: 'equation',
          tex: '\\begin{bmatrix} \\Delta\\boldsymbol\\theta \\\\ \\Delta|\\mathbf V| \\end{bmatrix} = \\mathbf J^{-1}\\begin{bmatrix} \\Delta\\mathbf P \\\\ \\Delta\\mathbf Q \\end{bmatrix}',
          name: 'Newton–Raphson step',
          meaning: `Corrections from mismatches through the Jacobian; in practice solved by sparse LU factorisation, never by inversion.`,
          symbols: [{ sym: '\\mathbf J', desc: 'Jacobian ∂(P,Q)/∂(θ,|V|)', unit: '—' }] },
        { kind: 'equation',
          tex: 'P_{ik} \\approx \\frac{\\theta_i - \\theta_k}{X_{ik}}, \\qquad \\mathbf P = \\mathbf B\'\\boldsymbol\\theta',
          name: 'DC load flow',
          meaning: `Linear approximation for real power on lossless lines with 1 pu voltages. Used in market clearing and contingency screening.`,
          symbols: [] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Solving a two-bus system',
      blocks: [
        { kind: 'example',
          title: 'Newton–Raphson, step by step',
          given: `A slack bus at $1.0\\angle 0°$ feeds a load of $1.0 + j0.5$ pu through a line of impedance $0.02 + j0.10$ pu.`,
          find: `The load-bus voltage, the slack-bus output and the losses.`,
          steps: [
            { text: `**Flat start:** $V_2 = 1.0\\angle 0°$. Calculated injection at bus 2 is zero, so the mismatches are the full load: $\\Delta P = -1.0$, $\\Delta Q = -0.5$.` },
            { text: `**Iteration 1:** solving the linearised equations gives $\\theta_2 = -5.16°$, $|V_2| = 0.930$. New mismatches: $-0.078$, $-0.071$.` },
            { text: `**Iteration 2:** $\\theta_2 = -5.613°$, $|V_2| = 0.9192$; mismatches $-0.0011$, $-0.0012$.` },
            { text: `**Iteration 3:** $\\theta_2 = -5.620°$, $|V_2| = 0.9190$; mismatches below $10^{-6}$. Converged.` },
            { text: `**Slack output and losses:** from the line current,`, tex: 'S_1 = 1.030 + j0.648\\ \\text{pu}, \\qquad P_{loss} = 0.030\\ \\text{pu}, \\quad Q_{loss} = 0.148\\ \\text{pu}' },
          ],
          answer: `$V_2 = 0.919\\angle{-5.62°}$ pu; the slack supplies $1.030 + j0.648$ pu; losses are 3.0 % of the load in real power, and the line absorbs 0.148 pu of reactive power.`,
          check: `Mismatches fell 1 → 0.08 → 0.001 → $10^{-7}$: quadratic convergence. Gauss–Seidel on the same problem takes about ten iterations to reach $10^{-8}$; on a 1000-bus network the gap widens to hundreds. The 8 % voltage drop exceeds typical limits — a capacitor at bus 2 supplying, say, 0.4 pu of reactive power would raise it substantially.` },
      ],
    },
    {
      stage: 'applications',
      title: 'What load flows are run for',
      blocks: [
        { kind: 'prose', text: `**Real-time operation:** state estimation feeds a live load flow every few seconds to minutes; **contingency analysis** then runs hundreds of outages to check the system is N-1 secure ([[ps-10|security]]).

**Optimal power flow (OPF):** minimise generation cost or losses subject to load-flow equations and limits; used for dispatch, market clearing (often with the DC approximation) and reactive-power planning.

**Planning:** future networks under peak, minimum and high-renewable scenarios, finding where to reinforce.

**Connection studies:** can a new wind farm or data centre connect without overloading anything or violating voltage limits ([[ps-12|distributed generation]])?

**Distribution:** unbalanced three-phase load flows with backward/forward sweep methods for radial feeders, now with rooftop PV and EV chargers.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Running load flows well',
      blocks: [
        { kind: 'prose', text: `**Start flat and sensibly.** Generator voltages set to their targets, all angles zero; a good start avoids the low-voltage solution.

**Check the mismatch, not just convergence.** A solution with a total mismatch of 1 MW in a 50 GW system is fine; read what the tolerance means physically.

**Investigate divergence.** It may be bad data (a misplaced decimal in an impedance), an islanded section with no slack, or a real lack of a solution. Reduce load stepwise to find the limit.

**Respect reactive limits.** Results where generators deliver impossible reactive power are meaningless.

**Model controls.** Tap changers, switched shunts, phase shifters and HVDC set-points all change the flow.

**Use DC load flow wisely.** Fine for screening real-power flows on transmission; useless for voltage, and poor where R/X is high.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What a load flow does not tell you',
      blocks: [
        { kind: 'prose', text: `**It is a snapshot.** Steady state at one instant; it says nothing about how the system gets there or whether it survives a disturbance ([[ps-10|stability]]).

**It assumes balance** (in the standard form) and fundamental frequency.

**Loads are guesses.** Forecast or estimated, especially in distribution with behind-the-meter generation.

**Convergence ≠ correctness.** A wrong impedance or topology gives a well-converged wrong answer.

**Uncertainty.** With variable renewables, a single deterministic case is not enough; probabilistic load flows run thousands of scenarios.` },
      ],
    },
  ],

  quiz: [
    {
      id: 's6q1', type: 'mcq',
      prompt: `Which two quantities are specified at a PV (generator) bus?`,
      choices: [
        { text: `Real power and voltage magnitude`, correct: true, why: 'Correct; reactive power and angle are found.' },
        { text: `Real and reactive power`, why: 'That is a PQ bus.' },
        { text: `Voltage magnitude and angle`, why: 'That is the slack bus.' },
        { text: `Reactive power and angle`, why: 'Neither is specified at a PV bus.' },
      ],
      solution: `A generator's governor fixes its real output and its automatic voltage regulator holds its terminal voltage. The load flow finds the reactive power the generator must supply to hold that voltage, and the bus angle. If the reactive power exceeds the generator's limits, the bus is converted to PQ at the limit.`,
    },
    {
      id: 's6q2', type: 'numeric',
      prompt: `Using the DC approximation, how much real power (pu) flows on a line of reactance 0.05 pu with an angle difference of 3° across it?`,
      answer: 1.047, unit: 'pu', tolerance: 0.01,
      solution: `$$P = \\frac{\\theta_1 - \\theta_2}{X} = \\frac{3 \\times \\pi/180}{0.05} = \\frac{0.05236}{0.05} = 1.047\\ \\text{pu}$$`,
      hint: `Convert degrees to radians.`,
    },
    {
      id: 's6q3', type: 'mcq',
      prompt: `What does it usually mean when a Newton–Raphson load flow diverges at heavy load, with correct data?`,
      choices: [
        { text: `The specified operating point lies beyond the maximum loadability — no solution exists`, correct: true, why: 'Correct; the Jacobian becomes singular at the nose of the P–V curve.' },
        { text: `The computer needs more memory`, why: 'Memory does not cause divergence.' },
        { text: `The slack bus is overloaded`, why: 'The slack absorbs any imbalance in the model.' },
        { text: `The DC approximation should be used instead`, why: 'DC load flow ignores voltage, and would hide the problem.' },
      ],
      solution: `For each load level there are two solutions up to the maximum transfer point, where they merge and the Jacobian becomes singular. Beyond it there is no real solution. Divergence, if the data are right, is a warning that the system cannot supply the specified load — the static picture of voltage collapse.`,
    },
    {
      id: 's6q4', type: 'mcq',
      prompt: `On a mostly reactive transmission line, which mainly determines reactive power flow?`,
      choices: [
        { text: `The difference in voltage magnitudes at its ends`, correct: true, why: 'Correct: Q ≈ V(V1 − V2)/X.' },
        { text: `The angle difference across it`, why: 'That mainly determines real power.' },
        { text: `Its resistance`, why: 'Resistance is small on transmission lines.' },
        { text: `The frequency`, why: 'Frequency is common to the whole system.' },
      ],
      solution: `With $X \\gg R$, real power depends on $\\sin\\delta$ and reactive power on the magnitude difference. This decoupling underlies fast decoupled load flow and the operational practice of controlling voltage with reactive power and power flow with angles.`,
    },
    {
      id: 's6q5', type: 'mcq',
      prompt: `What makes Newton–Raphson's convergence "quadratic"?`,
      choices: [
        { text: `Near the solution, the error after each iteration is proportional to the square of the previous error`, correct: true, why: 'Correct: correct digits roughly double each step.' },
        { text: `It takes two iterations per bus`, why: 'Iteration count is nearly independent of network size.' },
        { text: `It only works for quadratic equations`, why: 'It works for any differentiable equations.' },
        { text: `The Jacobian is squared`, why: 'The Jacobian is factorised, not squared.' },
      ],
      solution: `Because Newton's method uses the exact local slope, the remaining error is of second order. An error of 0.01 becomes about 0.0001, then $10^{-8}$. That is why 3–6 iterations suffice for networks of any size from a flat start.`,
    },
  ],

  problems: [
    {
      id: 's6p1', level: 1,
      statement: `Two buses are joined by a line of reactance 0.2 pu. Bus 1 is at $1.02\\angle 0°$ and bus 2 at $0.98\\angle{-8°}$. Estimate the real and reactive power sent from bus 1.`,
      solution: `**Real power:**

$$P_{12} = \\frac{V_1V_2}{X}\\sin\\delta = \\frac{1.02 \\times 0.98}{0.2}\\sin 8° = 4.998 \\times 0.1392 = 0.696\\ \\text{pu}$$

**Reactive power** (exact, lossless line):

$$Q_{12} = \\frac{V_1^2 - V_1V_2\\cos\\delta}{X} = \\frac{1.0404 - 0.9996 \\times 0.9903}{0.2} = \\frac{1.0404 - 0.9899}{0.2} = 0.253\\ \\text{pu}$$

The approximate form $V(V_1 - V_2)/X = 1.02 \\times 0.04/0.2 = 0.204$ pu underestimates it because at 8° the $\\cos\\delta$ term matters.`,
      answer: `P ≈ 0.70 pu and Q ≈ 0.25 pu from bus 1 (the simple magnitude-difference estimate gives 0.20 pu).`,
    },
    {
      id: 's6p2', level: 2,
      statement: `Use the DC load flow on the three-bus network of the previous lesson ($X_{12} = 0.1$, $X_{13} = 0.2$, $X_{23} = 0.25$ pu), with bus 1 as slack, loads of 0.6 pu at bus 2 and 1.2 pu at bus 3. Find the angles and the flow on each line.`,
      solution: `**Reduced B matrix** (buses 2, 3):

$$\\begin{bmatrix} 14 & -4 \\\\ -4 & 9 \\end{bmatrix}\\begin{bmatrix} \\theta_2 \\\\ \\theta_3 \\end{bmatrix} = \\begin{bmatrix} -0.6 \\\\ -1.2 \\end{bmatrix}$$

$$\\theta_2 = -0.0927\\ \\text{rad} = -5.31°, \\qquad \\theta_3 = -0.1745\\ \\text{rad} = -10.0°$$

**Flows:**

$$P_{12} = \\frac{0.0927}{0.1} = 0.927, \\quad P_{13} = \\frac{0.1745}{0.2} = 0.873, \\quad P_{23} = \\frac{-0.0927 + 0.1745}{0.25} = 0.327\\ \\text{pu}$$

**Check:** the slack supplies $0.927 + 0.873 = 1.8$ ✓; bus 3 receives $0.873 + 0.327 = 1.2$ ✓. Note that a third of bus 3's power goes the "long way" through bus 2 — power divides by impedance, not by intention.`,
      answer: `θ2 = −5.31°, θ3 = −10.0°; P12 = 0.927, P13 = 0.873, P23 = 0.327 pu.`,
    },
    {
      id: 's6p3', level: 3,
      statement: `For a lossless line of reactance $X$ from a 1.0 pu source feeding a load at unity power factor, derive the receiving voltage as a function of load power and find the maximum power that can be delivered. Evaluate for $X = 0.1$ pu, and the voltage at that point.`,
      solution: `With source $E = 1$ and receiving $V\\angle{-\\delta}$, unity power factor, the current is in phase with $V$ and $E^2 = V^2 + (IX)^2$, with $I = P/V$:

$$1 = V^2 + \\frac{P^2X^2}{V^2} \\;\\Rightarrow\\; V^4 - V^2 + P^2X^2 = 0 \\;\\Rightarrow\\; V^2 = \\frac{1 \\pm \\sqrt{1 - 4P^2X^2}}{2}$$

Two solutions (high and low voltage) exist while $4P^2X^2 \\le 1$, merging when

$$P_{max} = \\frac{1}{2X}, \\qquad V^2 = \\frac12 \\Rightarrow V = 0.707\\ \\text{pu}, \\quad \\delta = 45°$$

**For $X = 0.1$:** $P_{max} = 5$ pu, at $V = 0.707$ pu. At $P = 4$ pu: $V^2 = (1 \\pm 0.6)/2$, so $V = 0.894$ (normal) or $0.447$ pu (the unstable low-voltage solution).

This is the "nose curve": a load flow attempted at $P > 5$ has no solution and diverges. Practical systems keep a margin well away from the nose ([[ps-10|voltage stability]]).`,
      answer: `$V^2 = [1 \\pm \\sqrt{1-4P^2X^2}]/2$; maximum $P = 1/(2X) = 5$ pu at $V = 0.707$ pu, $\\delta = 45°$.`,
    },
  ],
}
