import type { WrittenLesson } from './index'

export const adv03: WrittenLesson = {
  id: 'adv-03',
  sections: [
    {
      stage: 'history',
      title: 'From Euler to Dommel',
      blocks: [
        { kind: 'prose', text: `**Leonhard Euler** proposed the simplest method for differential equations in the 1760s: step forward along the current slope. **Carl Runge** (1895) and **Wilhelm Kutta** (1901) found higher-order methods by sampling the slope several times within a step — the Runge–Kutta family used in most general-purpose solvers today. **Germund Dahlquist** in Sweden (1950s–60s) explained why some methods blow up: his stability theory and the concept of **A-stability**, and his "barrier" showing that no linear multistep method of order above two can be A-stable.

**Stiffness** — systems mixing very fast and very slow time constants — was identified by **Curtiss and Hirschfelder** in 1952 in chemical kinetics. **C. William Gear's** backward-differentiation formulas (1971) made stiff problems routine, and they underlie circuit simulators.

Electrical engineering grew its own tools. **SPICE**, released at Berkeley in 1973 by **Laurence Nagel** and **Donald Pederson**, combined modified nodal analysis, Newton iteration for nonlinear devices, and trapezoidal or Gear integration. For power systems, **Hermann Dommel** at Bonneville Power Administration published in 1969 the method behind the **EMTP** (Electromagnetic Transients Program): each inductor and capacitor replaced by a resistance and a current source updated each step by the trapezoidal rule, turning the network into a resistive circuit solved at every time step. EMTP, PSCAD/EMTDC and their successors still work this way.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why a simulation can lie',
      blocks: [
        { kind: 'prose', text: `Every simulation of an electrical system — a converter in Simulink, a grid transient in EMTP, a battery model in Python — solves differential equations numerically. The results depend on the method and step size as much as on the model:

- too large a step can make a stable circuit look unstable, or an unstable one look stable;
- some methods add artificial damping that hides oscillations; others add artificial oscillations that do not exist;
- fast switching events can be missed or mistimed;
- energy can appear or disappear numerically.

An engineer who cannot tell physics from numerics will misdiagnose problems and trust wrong designs. This lesson gives the tools to choose methods and step sizes, and to recognise numerical artefacts ([[adv-05|MATLAB and Simulink]], [[adv-06|simulation of electrical systems]]).` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Explicit, implicit and the test equation',
      blocks: [
        { kind: 'prose', text: `Consider $\\dot x = f(x, t)$ with step $h$.

**Forward (explicit) Euler:** $x_{k+1} = x_k + hf(x_k, t_k)$. Cheap, first-order accurate.

**Backward (implicit) Euler:** $x_{k+1} = x_k + hf(x_{k+1}, t_{k+1})$. Requires solving an equation each step (linear for linear systems, Newton iteration otherwise), first-order, very stable.

**Trapezoidal rule:** $x_{k+1} = x_k + \\frac h2[f(x_k) + f(x_{k+1})]$. Implicit, second-order, A-stable; the standard in circuit and EMT simulation.

**Runge–Kutta 4** (explicit, fourth-order) and adaptive pairs (Dormand–Prince, MATLAB's ode45) for non-stiff problems; **BDF/Gear** and Rosenbrock methods (ode15s, ode23tb) for stiff ones.

**Stability on the test equation** $\\dot x = \\lambda x$. Each method multiplies $x$ per step by an **amplification factor** $R(h\\lambda)$:

- Forward Euler: $1 + h\\lambda$ — stable only if $|1 + h\\lambda| < 1$, i.e. for real negative $\\lambda = -1/\\tau$, **$h < 2\\tau$**.
- Backward Euler: $1/(1 - h\\lambda)$ — stable for any $h$ when $\\text{Re}\\,\\lambda < 0$.
- Trapezoidal: $(1 + h\\lambda/2)/(1 - h\\lambda/2)$ — stable for any $h$, and $|R| = 1$ exactly on the imaginary axis (it preserves undamped oscillations).

**Accuracy.** The global error of a method of order $p$ scales as $h^p$: halving the step halves Euler's error and quarters the trapezoidal rule's.

**Stiffness.** When eigenvalues span many orders of magnitude, explicit methods need steps set by the fastest (often uninteresting) mode for stability, even when accuracy would allow much larger steps. Implicit methods remove the stability limit.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Walking downhill blindfolded',
      blocks: [
        { kind: 'prose', text: `Forward Euler is walking downhill by looking at the slope where you stand and taking a step that way. On a gentle slope with small steps, fine. On a steep, narrow valley (a fast time constant), a long step overshoots to the other side, higher than where you started — and the next step overshoots further. That is numerical instability.

Backward Euler chooses the step so that the slope at your *landing point* points back to where you came from: you can never overshoot, but you tend to cut corners and lose the wiggles — numerical damping that can hide real oscillations.

The trapezoidal rule averages the two: accurate and stable, conserving the energy of an oscillation. Its weakness appears at sudden changes, such as a switch opening an inductor current: it can produce a spurious oscillation alternating sign every step — "numerical chatter" — which EMT programs suppress with a couple of backward-Euler steps after each discontinuity (critical damping adjustment).` },
      ],
    },
    {
      stage: 'physics',
      title: 'What electrical systems demand of solvers',
      blocks: [
        { kind: 'prose', text: `**Stiffness is everywhere.** Snubbers and parasitics (nanoseconds to microseconds), PWM switching (tens of microseconds), LC filters (milliseconds), mechanical and thermal dynamics (seconds to hours) coexist in one converter model.

**Discontinuities.** Switches turning on and off change the circuit's equations. Solvers must **detect events** (zero crossings of diode currents, gate edges) and restart cleanly; a fixed step that does not align with switching edges causes timing jitter and errors in average values — sub-step interpolation helps.

**Companion models.** With the trapezoidal rule, an inductor becomes a conductance $G = h/(2L)$ in parallel with a history current source updated each step; a capacitor becomes $G = 2C/h$ with its own history source. The network then becomes a resistive circuit solved by nodal analysis each step ([[ps-05|nodal analysis]]). If $h$ is constant and the topology fixed, the conductance matrix is factorised once.

**Nonlinear devices** (diodes, saturating cores, semiconductors) need Newton iteration within each implicit step; convergence failures appear as "time step too small" errors.

**Oscillatory modes.** Forward Euler adds energy to undamped oscillations (|R| > 1 on the imaginary axis); backward Euler removes it; trapezoidal preserves it. For lightly damped resonances — LC filters, grid resonances — this choice decides whether the simulation shows the real damping.

**Step-size rules of thumb:** explicit methods well below the shortest time constant; for switching circuits, many steps per switching period (100 or more) or event-driven solvers; for EMT studies of 50 Hz grids, 10–50 µs.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Numerical-integration relations',
      blocks: [
        { kind: 'equation',
          tex: 'R_{FE} = 1 + h\\lambda, \\quad R_{BE} = \\frac{1}{1 - h\\lambda}, \\quad R_{TR} = \\frac{1 + h\\lambda/2}{1 - h\\lambda/2}',
          name: 'Amplification factors on the test equation',
          meaning: `Stability requires $|R| \\le 1$; the exact factor is $e^{h\\lambda}$.`,
          symbols: [{ sym: '\\lambda', desc: 'eigenvalue (pole)', unit: '1/s' }] },
        { kind: 'equation',
          tex: 'h < \\frac{2}{|\\lambda_{max}|} = 2\\tau_{min}',
          name: 'Forward Euler stability limit (real poles)',
          meaning: `The fastest mode sets the largest stable step, regardless of accuracy needs.`,
          symbols: [{ sym: '\\tau_{min}', desc: 'shortest time constant', unit: 's' }] },
        { kind: 'equation',
          tex: 'i_L(t) = \\frac{h}{2L}v_L(t) + I_{hist}, \\quad I_{hist} = i_L(t-h) + \\frac{h}{2L}v_L(t-h)',
          name: 'Trapezoidal companion model of an inductor (Dommel)',
          meaning: `A conductance $h/2L$ in parallel with a current source carrying the history.`,
          symbols: [{ sym: 'h', desc: 'time step', unit: 's' }] },
        { kind: 'equation',
          tex: 'e_{global} \\approx C\\,h^p',
          name: 'Order of accuracy',
          meaning: `Forward and backward Euler: $p = 1$; trapezoidal: $p = 2$; RK4: $p = 4$.`,
          symbols: [] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'One RC circuit, three methods',
      blocks: [
        { kind: 'example',
          title: 'Stability and damping as the step grows',
          given: `An RC discharge with $\\tau = 1$ ms ($\\lambda = -1000$ s⁻¹), simulated with steps of 0.5, 2 and 3 ms.`,
          find: `The per-step amplification factor for forward Euler, backward Euler, trapezoidal and the exact solution.`,
          steps: [
            { text: `**h = 0.5 ms** ($h\\lambda = -0.5$): FE 0.5; BE 0.667; TR 0.600; exact $e^{-0.5} = 0.607$.` },
            { text: `**h = 2 ms** ($h\\lambda = -2$): FE **−1.0** (sustained sign-alternating oscillation — the edge of instability); BE 0.333; TR **0.0**; exact 0.135.` },
            { text: `**h = 3 ms** ($h\\lambda = -3$): FE **−2.0** (unstable, doubling each step); BE 0.25; TR **−0.2** (decays, but alternates sign); exact 0.050.` },
          ],
          answer: `At a step of half the time constant all methods are reasonable (trapezoidal best). At 2τ forward Euler sits on the stability boundary and oscillates; at 3τ it diverges. Backward Euler stays stable and monotonic, though inaccurate; trapezoidal stays stable but produces sign-alternating "chatter" with large steps.`,
          check: `The FE limit $h < 2\\tau$ is confirmed. In a circuit simulation, a snubber with τ = 1 µs would force forward Euler below 2 µs for the whole run, even if the phenomenon of interest lasts seconds: stiffness. Accuracy check: integrating $\\dot x = -x$ to $t = 1$, halving $h$ from 0.1 to 0.05 halves Euler's error (−0.0192 → −0.0094) and quarters trapezoidal's (−3.1×10⁻⁴ → −7.7×10⁻⁵).` },
      ],
    },
    {
      stage: 'applications',
      title: 'Solvers in electrical-engineering tools',
      blocks: [
        { kind: 'prose', text: `**SPICE and circuit simulators:** modified nodal analysis, Newton–Raphson, trapezoidal and Gear integration with adaptive steps; for device-level switching transients.

**EMT programs (EMTP, PSCAD, ATP):** Dommel's trapezoidal companion models at fixed steps of microseconds; frequency-dependent line models; for switching surges, faults, converters on grids ([[adv-06|simulation]]).

**Simulink and Simscape:** variable-step ODE solvers (ode45, ode23tb, ode15s) or fixed-step discrete solvers for code generation; Simscape Electrical with switched or averaged devices ([[adv-05|MATLAB and Simulink]]).

**Phasor-domain stability programs (PSS/E, PowerFactory RMS):** larger steps (milliseconds) because fast electromagnetic dynamics are replaced by algebraic network equations ([[ps-10|stability]]).

**Real-time simulators** (RTDS, OPAL-RT, Typhoon): fixed small steps for hardware-in-the-loop testing of controllers.

**Discretising controllers** for microcontrollers: Tustin (trapezoidal) is the usual choice ([[adv-02|discretisation]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Trusting a simulation',
      blocks: [
        { kind: 'prose', text: `**Know your time constants** and choose methods accordingly: stiff → implicit.

**Do a step-size study:** halve the step (or tighten tolerances) and check the results do not change materially.

**Match tolerances to signals:** absolute tolerances must be small relative to the smallest meaningful signal (currents of milliamps in a kiloamp model need care).

**Watch for artefacts:** sign-alternating oscillations (trapezoidal chatter), unexplained growth (explicit instability), oscillations that disappear when the step shrinks.

**Handle events properly:** enable zero-crossing detection or use solvers designed for switching.

**Validate against analytical cases** (RC, RLC, known fault currents) and, ultimately, measurements.

**Record solver settings** with every result.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What numerical methods cannot fix',
      blocks: [
        { kind: 'prose', text: `**A wrong model is wrong at any step size.** Numerics can only reproduce the equations given.

**Discontinuities and chaos:** some switching systems are sensitive to initial conditions; individual trajectories cannot be reproduced exactly, only statistics.

**Algebraic loops and ill-conditioning** (very different parameter scales) cause slow convergence and rounding errors.

**Computational cost:** detailed switching models of large systems are slow; averaging and model reduction trade fidelity for speed ([[adv-06|simulation]]).

**Real-time constraints** force fixed steps that may be too large for some phenomena.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'a3q1', type: 'numeric',
      prompt: `What is the largest stable forward-Euler step, in microseconds, for a circuit whose fastest time constant is 5 µs?`,
      answer: 10, unit: 'µs', tolerance: 0.01,
      solution: `$h < 2\\tau_{min} = 10\\ \\mu$s.`,
      hint: `h < 2τ.`,
    },
    {
      id: 'a3q2', type: 'numeric',
      prompt: `In a trapezoidal companion model, what equivalent resistance (in ohms) represents a 10 mH inductor with a 50 µs time step?`,
      answer: 400, unit: 'Ω', tolerance: 0.01,
      solution: `$$G = \\frac{h}{2L} = \\frac{50\\times10^{-6}}{0.02} = 2.5\\ \\text{mS} \\;\\Rightarrow\\; R = 400\\ \\Omega$$`,
      hint: `G = h/(2L).`,
    },
    {
      id: 'a3q3', type: 'mcq',
      prompt: `What makes a system "stiff"?`,
      choices: [
        { text: `It has time constants spanning many orders of magnitude, so explicit methods need tiny steps for stability`, correct: true, why: 'Correct.' },
        { text: `It has high gain`, why: 'Not the definition.' },
        { text: `It is nonlinear`, why: 'Linear systems can be stiff.' },
        { text: `It is mechanically rigid`, why: 'A numerical, not mechanical, term.' },
      ],
      solution: `Stiffness means the fastest modes, though they may decay almost instantly and not matter, limit an explicit solver's step through stability. Implicit methods remove that limit.`,
    },
    {
      id: 'a3q4', type: 'mcq',
      prompt: `How does forward Euler treat an undamped LC oscillation?`,
      choices: [
        { text: `It makes the amplitude grow, because |1 + jωh| > 1`, correct: true, why: 'Correct: numerical energy is added every step.' },
        { text: `It reproduces it exactly`, why: 'Only the trapezoidal rule preserves |R| = 1 on the imaginary axis.' },
        { text: `It damps it out`, why: 'That is backward Euler.' },
        { text: `It changes its frequency only`, why: 'It also changes amplitude.' },
      ],
      solution: `For $\\lambda = j\\omega$, $|R_{FE}| = \\sqrt{1 + (\\omega h)^2} > 1$. With 100 steps per cycle the amplitude grows about 22 % per cycle; after ten cycles it is seven times too large.`,
    },
    {
      id: 'a3q5', type: 'mcq',
      prompt: `Who developed the trapezoidal companion-model method behind EMTP, in 1969?`,
      choices: [
        { text: `Hermann Dommel`, correct: true, why: 'Correct, at Bonneville Power Administration.' },
        { text: `Laurence Nagel`, why: 'Nagel developed SPICE.' },
        { text: `Germund Dahlquist`, why: 'Dahlquist developed numerical stability theory.' },
        { text: `C. William Gear`, why: 'Gear developed BDF methods for stiff systems.' },
      ],
      solution: `Dommel's 1969 paper "Digital computer solution of electromagnetic transients in single- and multiphase networks" replaced each L and C by a conductance and history source under the trapezoidal rule.`,
    },
  ],

  problems: [
    {
      id: 'a3p1', level: 1,
      statement: `An LC filter resonates at 1 kHz with negligible damping. Simulated with forward Euler at $h = 10\\ \\mu$s, by what factor does the amplitude change per cycle, and after ten cycles?`,
      solution: `$\\omega h = 2\\pi \\times 1000 \\times 10^{-5} = 0.0628$; $|R| = \\sqrt{1 + 0.0628^2} = 1.00197$.

Per cycle (100 steps): $1.00197^{100} = 1.218$ — 22 % growth.

After ten cycles: $1.218^{10} = 7.2$.

A lossless filter appears violently unstable — purely a numerical artefact. Trapezoidal integration would hold the amplitude exactly.`,
      answer: `≈ 1.22× per cycle and ≈ 7.2× after ten cycles — spurious growth.`,
    },
    {
      id: 'a3p2', level: 2,
      statement: `A converter model contains a snubber with τ = 0.5 µs and an output LC with τ ≈ 2 ms; you need to simulate 0.5 s of a converter switching at 20 kHz. Estimate the number of steps for forward Euler (limited by stability) and for an implicit solver resolving each switching period with 50 steps. Then estimate the count for an averaged model with an implicit solver at 20 µs steps.`,
      solution: `**Forward Euler:** $h < 2 \\times 0.5 = 1\\ \\mu$s → at least $0.5/10^{-6} = 500\\,000$ steps.

**Implicit, switched model:** the switching period is 50 µs; 50 steps per period gives $h = 1\\ \\mu$s → also about 500 000 steps. The implicit solver is no longer limited by the snubber, but resolving the switching edges forces a similar step.

**Averaged model, implicit solver:** switching removed; the fastest dynamics of interest are the LC (ms) and the control loops; $h = 20\\ \\mu$s → $0.5/(2\\times10^{-5}) = 25\\,000$ steps — twenty times fewer, and a stiff solver is not troubled by the snubber's 0.5 µs mode.

**Conclusion.** In switched models, the switching — not the integration method — sets the step count. The large speed-up comes from changing the model (averaging), with an implicit solver handling the residual stiffness ([[adv-06|simulation]]).`,
      answer: `About 500 000 steps either way while switching is resolved; an averaged model with an implicit solver needs about 25 000.`,
    },
    {
      id: 'a3p3', level: 3,
      statement: `Show that the trapezoidal rule applied to an inductor gives the companion model $i_k = \\frac{h}{2L}v_k + I_{hist}$ with $I_{hist} = i_{k-1} + \\frac{h}{2L}v_{k-1}$. Then explain the "chatter" when an inductor current is forced to zero (switch opening) and why one backward-Euler step fixes it.`,
      solution: `**Derivation.** $v = L\\,di/dt \\Rightarrow di/dt = v/L$. Trapezoidal:

$$i_k = i_{k-1} + \\frac h2\\left(\\frac{v_k}{L} + \\frac{v_{k-1}}{L}\\right) = \\frac{h}{2L}v_k + \\underbrace{\\left(i_{k-1} + \\frac{h}{2L}v_{k-1}\\right)}_{I_{hist}}$$

**Chatter.** Suppose the inductor carries $I_0$ and a switch forces $i = 0$ from step $k$ on. Then $0 = \\frac{h}{2L}v_k + I_0 + \\frac{h}{2L}v_{k-1}$, so $v_k = -v_{k-1} - 2LI_0/h$ — a large voltage. At the next step, $i_{k+1} = 0$ requires $v_{k+1} = -v_k$, and so on: the voltage alternates sign each step indefinitely, with no physical meaning (the trapezoidal rule does not damp the imaginary-axis-like mode created by the discontinuity).

**Backward Euler fix.** BE gives $i_k = i_{k-1} + \\frac hLv_k$; forcing $i_k = i_{k+1} = 0$ gives $v_{k+1} = 0$ after one step: no oscillation. EMTP's critical damping adjustment switches to two half-size backward-Euler steps after each discontinuity, then returns to the trapezoidal rule.`,
      answer: `Trapezoidal integration of v = L di/dt gives the conductance h/2L and the history term; after a forced current interruption the voltage alternates sign every step (chatter); backward Euler damps it in one step, so EMT programs insert BE half-steps at discontinuities.`,
    },
  ],
}
