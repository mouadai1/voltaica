import type { WrittenLesson } from './index'

export const adv02: WrittenLesson = {
  id: 'adv-02',
  sections: [
    {
      stage: 'history',
      title: 'Kalman and the state of a system',
      blocks: [
        { kind: 'prose', text: `Classical control described a system by its input–output transfer function. That worked beautifully for single loops, but the space race and the guidance problems of the 1950s involved many interacting variables, time-varying dynamics and noisy measurements.

The idea of describing a system by its **state** — the smallest set of variables whose present values, with future inputs, determine all future behaviour — came from mechanics (Lagrange, Hamilton) and from **Aleksandr Lyapunov's** 1892 stability theory, revived in the West in the 1950s. Around 1960, **Rudolf Kálmán**, a Hungarian-born engineer working in the US, gave it its modern form: the state equations $\\dot x = Ax + Bu$, $y = Cx + Du$; the concepts of **controllability** and **observability**; and in 1960–61, with **Richard Bucy**, the **Kalman filter**, an optimal estimator of the state from noisy measurements. In the Soviet Union, **Lev Pontryagin's** maximum principle (1956) and in the US **Richard Bellman's** dynamic programming laid the foundations of optimal control.

The Kalman filter flew almost immediately: Stanley Schmidt at NASA Ames adapted an extended version for the Apollo navigation computer. **David Luenberger's** observers (1964) gave a deterministic counterpart. State-space methods now underlie modern control, estimation, power-system state estimation, battery state-of-charge estimation and much of signal processing.` },
      ],
    },
    {
      stage: 'need',
      title: 'Seeing inside the system',
      blocks: [
        { kind: 'prose', text: `Transfer functions hide the internal variables. Often we need them:

- a motor drive needs both current and speed, and may measure only one;
- a battery's state of charge cannot be measured, only estimated from voltage and current ([[ren-06|batteries]]);
- a power system's bus voltages and angles must be estimated from measurements ([[ps-14|state estimation]]);
- an inverter with an LCL filter has several coupled currents and voltages to control at once;
- a fault-diagnosis scheme compares measured outputs with what a model predicts from its estimated states ([[adv-07|fault diagnosis]]).

State-space models handle many inputs and outputs, time-varying and (with linearisation) nonlinear systems in one framework, and give systematic answers to: Can we steer every state? Can we infer every state from what we measure? How do we place the closed-loop poles wherever we want?` },
      ],
    },
    {
      stage: 'discovery',
      title: 'States, matrices and two key questions',
      blocks: [
        { kind: 'prose', text: `**Choosing states.** For electrical and mechanical systems, natural states are the energy-storing variables: inductor currents, capacitor voltages, speeds, positions. An $n$th-order system has $n$ states.

**State equations:**

$$\\dot{x} = Ax + Bu, \\qquad y = Cx + Du$$

$A$ ($n \\times n$) describes internal dynamics; its **eigenvalues** are the system's poles. $B$ maps inputs to state derivatives, $C$ maps states to outputs, $D$ is direct feedthrough. The transfer function follows: $G(s) = C(sI - A)^{-1}B + D$.

**Controllability:** can the inputs drive the state anywhere? Yes if the **controllability matrix** $\\mathcal{C} = [B\\ AB\\ \\cdots\\ A^{n-1}B]$ has full rank $n$.

**Observability:** can the state be reconstructed from the outputs? Yes if the **observability matrix** $\\mathcal{O} = [C;\\ CA;\\ \\cdots;\\ CA^{n-1}]$ has full rank.

**State feedback** $u = -Kx + Nr$ gives closed-loop dynamics $A - BK$. If the system is controllable, the eigenvalues of $A - BK$ — the closed-loop poles — can be placed **anywhere**. $N$ scales the reference for zero steady-state error.

**Observers.** When states are not all measured, a model copy runs in parallel and is corrected by the output error: $\\dot{\\hat x} = A\\hat x + Bu + L(y - C\\hat x)$. The estimation error obeys $\\dot e = (A - LC)e$; if the system is observable, $L$ places these error poles anywhere. The **separation principle** lets us design $K$ and $L$ independently. The **Kalman filter** chooses $L$ optimally given noise statistics.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A map, a steering wheel and a mirror',
      blocks: [
        { kind: 'prose', text: `The state is the system's position on a map: everything needed to predict where it goes next. $A$ is the terrain — how the system drifts on its own. $B$ is the steering wheel — which directions your inputs can push. Controllability asks whether the wheel can turn you towards every point on the map; if some direction is unreachable (say, a mode the actuator cannot excite), no controller will fix it.

$C$ is the mirror — what you can see. Observability asks whether watching the mirror for a while tells you exactly where you are. A motor whose speed you measure lets you infer its current from how speed changes; a system with a hidden mode that never shows in the output cannot be estimated.

State feedback is driving with full knowledge of your position; an observer is navigating by dead reckoning, constantly corrected by landmarks. Make the observer faster than the controller, and the estimate converges before the controller relies on it.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Linearisation, discretisation and noise',
      blocks: [
        { kind: 'prose', text: `**Linearisation.** Nonlinear systems $\\dot x = f(x, u)$ are linearised around an operating point: $A = \\partial f/\\partial x$, $B = \\partial f/\\partial u$ (Jacobians). Valid for small deviations; gain scheduling or nonlinear methods for large ones.

**Rotating frames.** For three-phase systems, Park's transformation to the dq frame turns sinusoidal steady states into constants, so state-space models of machines and inverters become time-invariant ([[mach-06|synchronous machines]], [[pe-12|grid-connected converters]]).

**Discretisation.** Digital controllers use $x_{k+1} = A_dx_k + B_du_k$ with $A_d = e^{AT_s}$ and $B_d = \\int_0^{T_s}e^{A\\tau}d\\tau\\,B$; poles map by $z = e^{sT_s}$ ([[adv-03|numerical methods]]).

**Noise and the Kalman filter.** With process noise (covariance $Q$) and measurement noise ($R$), the Kalman filter alternates **predict** (propagate the estimate and its covariance through the model) and **update** (correct with the measurement, weighting by the Kalman gain). High $R$ means trusting the model; high $Q$ means trusting measurements. The **extended Kalman filter** linearises a nonlinear model at each step — standard for battery SOC estimation and many motor-drive observers.

**Optimal control.** The **linear quadratic regulator** (LQR) chooses $K$ minimising $\\int (x^TQx + u^TRu)dt$, trading state error against control effort, with guaranteed margins (at least 60° phase margin for single-input LQR).

**Pole choice.** Placing poles far left makes responses fast but demands large inputs and amplifies noise; poles are chosen within actuator and noise limits.` },
      ],
    },
    {
      stage: 'principles',
      title: 'State-space relations',
      blocks: [
        { kind: 'equation',
          tex: '\\dot x = Ax + Bu, \\quad y = Cx + Du, \\qquad G(s) = C(sI - A)^{-1}B + D',
          name: 'State-space model and transfer function',
          meaning: `The poles of $G(s)$ are the eigenvalues of $A$ (unless cancelled).`,
          symbols: [{ sym: 'x', desc: 'state vector', unit: '—' }] },
        { kind: 'equation',
          tex: '\\text{rank}[B\\ AB\\ \\cdots\\ A^{n-1}B] = n, \\qquad \\text{rank}\\begin{bmatrix} C \\\\ CA \\\\ \\vdots \\\\ CA^{n-1} \\end{bmatrix} = n',
          name: 'Controllability and observability tests',
          meaning: `Full rank: all states can be steered by the inputs (left), or reconstructed from the outputs (right).`,
          symbols: [] },
        { kind: 'equation',
          tex: 'u = -Kx + Nr \\Rightarrow \\dot x = (A - BK)x + BNr; \\qquad \\dot{\\hat x} = A\\hat x + Bu + L(y - C\\hat x)',
          name: 'State feedback and observer',
          meaning: `Controller poles: eig(A − BK). Observer error poles: eig(A − LC). Designed separately.`,
          symbols: [
            { sym: 'K', desc: 'state-feedback gain', unit: '—' },
            { sym: 'L', desc: 'observer gain', unit: '—' },
          ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A DC motor in state space',
      blocks: [
        { kind: 'example',
          title: 'Model, tests, pole placement and an observer',
          given: `A DC motor: $R = 2\\ \\Omega$, $L = 0.5$ H, torque and back-EMF constant $k = 0.1$, inertia $J = 0.02\\ \\text{kg·m}^2$, friction $b = 0.2$ N·m·s. States: armature current $i$ and speed $\\omega$; input voltage $u$; output speed.`,
          find: `$A$, $B$, $C$ and the open-loop poles; controllability and observability; the state-feedback gain for closed-loop poles at $-10 \\pm j10$; the reference gain $N$; an observer gain for a double pole at −40.`,
          steps: [
            { text: `**Equations:** $L\\,di/dt = -Ri - k\\omega + u$; $J\\,d\\omega/dt = ki - b\\omega$:`, tex: 'A = \\begin{bmatrix} -4 & -0.2 \\\\ 5 & -10 \\end{bmatrix},\\ B = \\begin{bmatrix} 2 \\\\ 0 \\end{bmatrix},\\ C = \\begin{bmatrix} 0 & 1 \\end{bmatrix}' },
            { text: `**Open-loop poles:** $\\det(sI - A) = s^2 + 14s + 41$ → $s = -4.17,\\ -9.83$.` },
            { text: `**Tests:** $[B\\ AB] = \\begin{bmatrix} 2 & -8 \\\\ 0 & 10 \\end{bmatrix}$, determinant 20; $[C; CA] = \\begin{bmatrix} 0 & 1 \\\\ 5 & -10 \\end{bmatrix}$, determinant −5. Both full rank: controllable and observable.` },
            { text: `**Pole placement.** With $K = [k_1\\ k_2]$, $\\det(sI - A + BK) = s^2 + (14 + 2k_1)s + (41 + 20k_1 + 10k_2)$. Target $s^2 + 20s + 200$:`, tex: 'k_1 = 3, \\quad k_2 = 9.9' },
            { text: `**Reference gain:** closed-loop DC gain from $r$ is $10N/200$; for unity, $N = 20$.` },
            { text: `**Observer.** With $L = [l_1\\ l_2]^T$, $\\det(sI - A + LC) = s^2 + (14 + l_2)s + (41 + 4l_2 + 5l_1)$. Target $(s + 40)^2 = s^2 + 80s + 1600$:`, tex: 'l_2 = 66, \\quad l_1 = 259' },
          ],
          answer: `Open-loop poles −4.17 and −9.83; the motor is controllable and observable. $K = [3\\ \\ 9.9]$ gives poles $-10 \\pm j10$ ($\\zeta = 0.707$, 4.3 % overshoot), $N = 20$ for zero steady-state speed error, and an observer with $L = [259\\ \\ 66]^T$ estimates the current from measured speed with error poles at −40, four times faster than the controller.`,
          check: `The transfer function $C(sI - A)^{-1}B = 10/(s^2 + 14s + 41)$ has DC gain 0.244 rad/s per volt, consistent with the steady state $k^2 + Rb = 0.41$: $\\omega/u = k/(Rb + k^2) = 0.1/0.41$. The feedback-gain sign check: $k_1 = 3$ V/A means a current excess reduces the applied voltage — current damping, as an inner current loop would provide.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where state-space methods are used',
      blocks: [
        { kind: 'prose', text: `**Motor drives:** field-oriented control with state observers for flux and speed (sensorless control).

**Inverters with LCL filters:** state feedback to damp the filter resonance, often with observers for unmeasured currents.

**Battery management:** EKF-based SOC and SOH estimation ([[ren-06|batteries]]).

**Power-system state estimation** (a static weighted-least-squares cousin of the Kalman filter) and dynamic state estimation with PMUs ([[ps-14|PMUs]]).

**Navigation and tracking:** GPS/IMU fusion, from Apollo to phones.

**Fault detection:** observer-based residuals, the core of model-based diagnosis ([[adv-07|fault diagnosis]]).

**Model predictive control:** state-space prediction models over a horizon ([[adv-12|advanced energy management]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Using state space well',
      blocks: [
        { kind: 'prose', text: `**Scale states** to similar magnitudes (per unit) for numerical conditioning.

**Check controllability and observability numerically** with singular values, not just rank: a nearly singular matrix means a state that is practically unreachable or unobservable.

**Place poles realistically:** within actuator limits and well below sampling rates; prefer LQR to arbitrary placement for multi-input systems.

**Add integral action** (augment the state with the integral of the error) for robustness to modelling errors and disturbances.

**Tune Kalman filters** by reasoning about real noise levels, and validate with innovation statistics (residuals should be white and consistent with predicted covariance).

**Verify the discrete-time implementation,** including delays and quantisation.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What state-space design does not guarantee',
      blocks: [
        { kind: 'prose', text: `**Model dependence:** state feedback and observers assume an accurate model; pole placement can produce poor robustness margins (LQG controllers can have arbitrarily small margins — Doyle, 1978).

**Linearity:** valid near the operating point; large transients and saturation need nonlinear analysis.

**Unmeasured disturbances** bias observers unless modelled (e.g. as extra states).

**Computational cost** grows with state dimension, especially for Kalman filters on large systems.

**Noise statistics** are rarely known precisely; Kalman filter optimality is only as good as $Q$ and $R$.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'a2q1', type: 'mcq',
      prompt: `What are natural state variables for an RLC circuit?`,
      choices: [
        { text: `The inductor current and the capacitor voltage`, correct: true, why: 'Correct: they store energy and cannot change instantaneously.' },
        { text: `The resistor voltage and current`, why: 'Resistors store no energy.' },
        { text: `The source voltage`, why: 'That is an input.' },
        { text: `The power`, why: 'Not a state variable.' },
      ],
      solution: `Energy-storage elements define the states; for a series RLC circuit, $x = [i_L, v_C]^T$, giving a second-order model.`,
    },
    {
      id: 'a2q2', type: 'numeric',
      prompt: `A system has $A = \\begin{bmatrix} 0 & 1 \\\\ -6 & -5 \\end{bmatrix}$. What is the sum of its poles?`,
      answer: -5, unit: '—', tolerance: 0.01,
      solution: `The sum of eigenvalues equals the trace of $A$: $0 + (-5) = -5$. (Poles −2 and −3.)`,
      hint: `Trace of A.`,
    },
    {
      id: 'a2q3', type: 'mcq',
      prompt: `What does full rank of the observability matrix guarantee?`,
      choices: [
        { text: `The full state can be reconstructed from the outputs and inputs over time, so observer poles can be placed arbitrarily`, correct: true, why: 'Correct.' },
        { text: `The system is stable`, why: 'Observability says nothing about stability.' },
        { text: `The inputs can reach every state`, why: 'That is controllability.' },
        { text: `The outputs are noise-free`, why: 'Unrelated.' },
      ],
      solution: `If $[C; CA; \\ldots; CA^{n-1}]$ has rank $n$, no non-zero initial state produces zero output for zero input, so all states leave a trace in the measurements, and an observer gain $L$ exists for any desired $A - LC$ eigenvalues.`,
    },
    {
      id: 'a2q4', type: 'mcq',
      prompt: `What does the separation principle allow?`,
      choices: [
        { text: `Designing the state-feedback gain and the observer gain independently; the closed-loop poles are the union of both sets`, correct: true, why: 'Correct, for linear systems with exact models.' },
        { text: `Separating the plant into independent subsystems`, why: 'Not the principle.' },
        { text: `Removing noise from measurements`, why: 'That is filtering.' },
        { text: `Using different sampling rates`, why: 'Unrelated.' },
      ],
      solution: `With $u = -K\\hat x$, the combined system in coordinates $(x, e)$ is block-triangular, with eigenvalues of $A - BK$ and $A - LC$. Each can be chosen without affecting the other (though robustness of the combination must still be checked).`,
    },
    {
      id: 'a2q5', type: 'mcq',
      prompt: `Who introduced controllability, observability and the optimal state estimator around 1960?`,
      choices: [
        { text: `Rudolf Kálmán`, correct: true, why: 'Correct, with Bucy for the continuous-time filter.' },
        { text: `Harry Nyquist`, why: 'Nyquist worked on frequency-domain stability.' },
        { text: `Aleksandr Lyapunov`, why: 'Lyapunov developed stability theory in 1892.' },
        { text: `David Luenberger`, why: 'Luenberger introduced deterministic observers in 1964.' },
      ],
      solution: `Kálmán's papers of 1960–61 defined controllability and observability and, with Richard Bucy, the Kalman filter — soon used in the Apollo navigation computer.`,
    },
  ],

  problems: [
    {
      id: 'a2p1', level: 1,
      statement: `Write the state equations of a series RLC circuit driven by voltage $u$, with output the capacitor voltage, for $R = 10\\ \\Omega$, $L = 1$ mH, $C = 10\\ \\mu$F. Find the poles, $\\omega_n$ and $\\zeta$.`,
      solution: `States $x_1 = i$, $x_2 = v_C$: $L\\dot i = u - Ri - v_C$; $C\\dot v_C = i$.

$$A = \\begin{bmatrix} -R/L & -1/L \\\\ 1/C & 0 \\end{bmatrix} = \\begin{bmatrix} -10^4 & -10^3 \\\\ 10^5 & 0 \\end{bmatrix},\\ B = \\begin{bmatrix} 10^3 \\\\ 0 \\end{bmatrix},\\ C_y = [0\\ 1]$$

Characteristic polynomial: $s^2 + 10^4 s + 10^8$. $\\omega_n = 10^4$ rad/s (1.59 kHz); $\\zeta = 10^4/(2 \\times 10^4) = 0.5$. Poles $-5000 \\pm j8660$.`,
      answer: `Poles −5000 ± j8660; ωn = 10⁴ rad/s, ζ = 0.5.`,
    },
    {
      id: 'a2p2', level: 2,
      statement: `For the DC motor of the worked example, suppose only the current is measured ($C = [1\\ 0]$). Is the system still observable? What changes physically?`,
      solution: `$$\\mathcal{O} = \\begin{bmatrix} C \\\\ CA \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ -4 & -0.2 \\end{bmatrix}, \\quad \\det = -0.2 \\neq 0$$

Still observable: speed affects the current through the back-EMF term ($-k\\omega/L$), so watching current dynamics reveals speed. But the determinant is small (−0.2, against −5 with speed measured): speed appears in the current equation only weakly, so a speed observer driven by current would be sensitive to noise and parameter errors (particularly $R$ and $k$). This is the core difficulty of **sensorless** speed estimation, which is why practical schemes use the back-EMF over a wider operating range and struggle at very low speed.`,
      answer: `Yes, observable (det = −0.2) via the back-EMF coupling, but weakly — speed estimates from current alone are noise- and parameter-sensitive.`,
    },
    {
      id: 'a2p3', level: 3,
      statement: `Discretise the scalar system $\\dot x = -2x + u$ with sample time $T_s = 0.1$ s (zero-order hold). Then design a one-state Kalman filter for measurements $y_k = x_k + v_k$ with process noise variance $Q = 0.01$ and measurement noise variance $R = 0.04$. Find the steady-state Kalman gain.`,
      solution: `**Discretisation:** $a = e^{-0.2} = 0.8187$; $b = (1 - e^{-0.2})/2 = 0.0906$.

**Steady-state Riccati equation** for the prior covariance $P$:

$$P = a^2\\left(P - \\frac{P^2}{P + R}\\right) + Q = \\frac{a^2PR}{P + R} + Q$$

With $a^2 = 0.6703$: $P(P + 0.04) = 0.6703 \\times 0.04P + 0.01(P + 0.04)$, so

$$P^2 + 0.04P - 0.02681P - 0.01P - 0.0004 = 0 \\;\\Rightarrow\\; P^2 + 0.00319P - 0.0004 = 0$$

$$P = \\frac{-0.00319 + \\sqrt{0.00319^2 + 0.0016}}{2} = \\frac{-0.00319 + 0.04013}{2} = 0.01847$$

**Kalman gain:** $K = P/(P + R) = 0.01847/0.05847 = 0.316$.

The filter blends 32 % of each new measurement with 68 % of the model prediction; the posterior variance $P(1 - K) = 0.0126$ is about a third of the raw measurement variance. More process noise would raise $K$ (trust measurements more).`,
      answer: `a = 0.819, b = 0.0906; steady-state prior covariance ≈ 0.0185 and Kalman gain ≈ 0.32.`,
    },
  ],
}
