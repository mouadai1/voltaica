import type { WrittenLesson } from './index'

export const adv01: WrittenLesson = {
  id: 'adv-01',
  sections: [
    {
      stage: 'history',
      title: 'From governors to the frequency domain',
      blocks: [
        { kind: 'prose', text: `Feedback is old: Ktesibios's water clock in third-century BC Alexandria used a float valve to hold a constant level. The industrial age made it essential. **James Watt's** centrifugal governor (1788) throttled a steam engine when it ran fast — but governors sometimes "hunted", oscillating instead of settling. In 1868 **James Clerk Maxwell** published *On Governors*, analysing their stability by linearising their equations and examining the roots of the characteristic polynomial. **Edward Routh** (1877) and **Adolf Hurwitz** (1895) gave algebraic tests for whether all roots lie in the stable half-plane.

The electronic age brought the frequency domain. Telephone repeaters at Bell Labs needed amplifiers whose gain did not drift; in 1927 **Harold Black** invented the **negative-feedback amplifier**, trading gain for stability and linearity. Feedback amplifiers then oscillated unexpectedly, and in 1932 **Harry Nyquist** gave the criterion that predicts closed-loop stability from the open-loop frequency response. **Hendrik Bode** (1940s) developed the logarithmic plots and the gain–phase relations still called Bode plots, and the concepts of **gain and phase margin**.

Meanwhile, process industries adopted three-term controllers. **Nicolas Minorsky** analysed ship steering (1922) with proportional, integral and derivative action, and in 1942 **John Ziegler and Nathaniel Nichols** of Taylor Instruments published tuning rules for PID controllers. Evans's root locus (1948) completed the classical toolkit. Today PID loops regulate almost everything in power engineering: converter currents and voltages, generator excitation and governors, motor drives, and battery chargers.` },
      ],
    },
    {
      stage: 'need',
      title: 'Making a system do what you want, despite everything',
      blocks: [
        { kind: 'prose', text: `Every device in this course is held to its operating point by a control loop:

- a buck converter's output voltage despite input and load changes ([[pe-11|control loops]]);
- a grid inverter's current in phase with the grid ([[pe-12|grid-connected converters]]);
- a motor's speed under varying load ([[mach-08|machine control]]);
- a generator's voltage and frequency ([[ps-10|stability]]);
- a PV array's operating voltage at the MPP ([[ren-04|MPPT]]).

Without feedback, outputs drift with parameter changes, disturbances and ageing. With badly designed feedback, systems oscillate or go unstable. Control engineering provides the tools to describe a system's dynamics, to predict closed-loop behaviour, and to design controllers that meet speed, accuracy and robustness requirements.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Transfer functions, poles and the loop',
      blocks: [
        { kind: 'prose', text: `**Transfer function.** For a linear time-invariant system, the Laplace transform turns differential equations into algebra: $Y(s) = G(s)U(s)$. A first-order lag $G(s) = K/(\\tau s + 1)$ describes an RC circuit, a thermal mass or a motor's speed; a second-order system $\\omega_n^2/(s^2 + 2\\zeta\\omega_n s + \\omega_n^2)$ an LC filter or a mass–spring.

**Poles and zeros.** Roots of the denominator (poles) set the natural modes: real negative poles decay exponentially, complex pairs oscillate, and **any pole in the right half-plane means instability**. Zeros shape the response.

**Feedback.** With controller $C(s)$, plant $G(s)$ and unity feedback, the **open-loop** (loop) transfer function is $L = CG$ and the closed loop from reference to output is

$$T(s) = \\frac{L(s)}{1 + L(s)}$$

The closed-loop poles are the roots of $1 + L(s) = 0$. **Sensitivity** $S = 1/(1 + L)$ describes how disturbances and parameter variations are attenuated: large loop gain, small sensitivity.

**PID control:** $C(s) = K_p + K_i/s + K_d s$.

- **P** reacts to the present error.
- **I** accumulates past error and removes steady-state error to steps.
- **D** anticipates by reacting to the error's rate of change, adding damping; filtered in practice to limit noise.

**Frequency response.** Evaluating $L(j\\omega)$ gives gain and phase at each frequency — the **Bode plot**. The **crossover frequency** $\\omega_c$ (where $|L| = 1$) sets the bandwidth. **Phase margin**: how far the phase is above −180° at $\\omega_c$. **Gain margin**: how far below 0 dB the gain is where phase reaches −180°. **Nyquist's criterion** makes this rigorous: the closed loop is stable if the plot of $L(j\\omega)$ encircles −1 the right number of times (none, for a stable open loop).` },
        { kind: 'sim', sim: 'control-lab', title: 'Control loop bench', caption: 'A PID controller on a plant with two lags and a dead time. Watch the step response and the open-loop Bode plot together.', task: 'With the defaults, note overshoot and phase margin. Increase Kp to 6: what happens to both? Return to the defaults and increase the dead time until the loop goes unstable — compare that delay with phase margin ÷ crossover frequency.' },
      ],
    },
    {
      stage: 'intuition',
      title: 'Steering a boat with a slow rudder',
      blocks: [
        { kind: 'prose', text: `Steering a boat: you see the heading is off, push the rudder, and the boat responds slowly. Push too hard (high proportional gain) and you overshoot, swing back, overshoot again. Push gently and you never quite fix a steady current pushing you sideways — until you hold some extra rudder in proportion to how long you have been off course (integral). Watch how fast the heading is changing and ease off before you reach the target (derivative), and you settle smoothly.

Delay makes everything harder. If the boat responds only seconds after the rudder moves, your corrections arrive late and push in the wrong direction — the loop oscillates. In the frequency domain, delay adds phase lag $\\omega T$ that grows with frequency, eating phase margin until the loop goes unstable. That is why fast converter loops are limited by sampling and PWM delays, and why digital controllers must be designed with them in mind.

Phase margin is the safety buffer: about 45–60° gives a well-damped response with modest overshoot; below 30° the response rings; at zero, it oscillates forever.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Performance, robustness and limits',
      blocks: [
        { kind: 'prose', text: `**Time-domain specifications** for an underdamped second-order closed loop: overshoot $M_p = e^{-\\pi\\zeta/\\sqrt{1-\\zeta^2}}$; peak time $t_p = \\pi/(\\omega_n\\sqrt{1-\\zeta^2})$; 2 % settling time $\\approx 4/(\\zeta\\omega_n)$. Phase margin relates to damping: roughly $\\zeta \\approx PM/100$ for PM below about 60°.

**Steady-state error.** The **system type** (number of integrators in $L$) decides it: type 0 leaves a step error $1/(1 + K_p)$; type 1 tracks steps exactly but lags ramps by $1/K_v$; type 2 tracks ramps.

**Robustness.** Gain and phase margins guard against modelling errors: typical targets are GM ≥ 6 dB and PM ≥ 45°. A pure delay $T$ reduces phase by $\\omega T$; the **delay margin** — the extra delay the loop tolerates — is $PM/\\omega_c$ (PM in radians).

**Limits.** **Actuator saturation**: a controller can ask for more voltage or current than exists; integrators then wind up, causing overshoot — anti-windup schemes clamp or back-calculate the integrator. **Noise**: derivative and high gain amplify measurement noise. **Right-half-plane zeros** (e.g. in boost converters, [[pe-04|boost]]) and delays fundamentally limit achievable bandwidth. **Bode's sensitivity integral** shows that pushing sensitivity down at some frequencies pushes it up at others — a "waterbed".

**Digital control.** Sampling at $f_s$ adds roughly a delay of one and a half samples (computation plus zero-order hold); designs aim for crossover well below $f_s/10$.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Classical control relations',
      blocks: [
        { kind: 'equation',
          tex: 'T(s) = \\frac{C(s)G(s)}{1 + C(s)G(s)}, \\qquad S(s) = \\frac{1}{1 + C(s)G(s)}',
          name: 'Closed-loop and sensitivity functions',
          meaning: `$T$ maps reference to output; $S$ maps output disturbances to output and gives relative sensitivity to plant changes. $S + T = 1$.`,
          symbols: [{ sym: 'L = CG', desc: 'loop transfer function', unit: '—' }] },
        { kind: 'equation',
          tex: 'C(s) = K_p + \\frac{K_i}{s} + \\frac{K_d s}{1 + sT_f}',
          name: 'PID controller with filtered derivative',
          meaning: `$T_f$ limits derivative gain at high frequency.`,
          symbols: [
            { sym: 'K_p, K_i, K_d', desc: 'proportional, integral, derivative gains', unit: '—, 1/s, s' },
          ] },
        { kind: 'equation',
          tex: 'PM = 180° + \\angle L(j\\omega_c), \\quad |L(j\\omega_c)| = 1; \\qquad GM = -20\\log_{10}|L(j\\omega_{180})|',
          name: 'Stability margins',
          meaning: `Read from the open-loop Bode plot.`,
          symbols: [{ sym: '\\omega_c', desc: 'gain crossover frequency', unit: 'rad/s' }] },
        { kind: 'equation',
          tex: 'M_p = e^{-\\pi\\zeta/\\sqrt{1-\\zeta^2}}, \\qquad t_s \\approx \\frac{4}{\\zeta\\omega_n}, \\qquad T_{dm} = \\frac{PM\\,[\\text{rad}]}{\\omega_c}',
          name: 'Overshoot, settling time and delay margin',
          meaning: `Second-order approximations; delay margin is the additional dead time that would bring the phase margin to zero.`,
          symbols: [{ sym: '\\zeta', desc: 'damping ratio', unit: '—' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A position servo under proportional control',
      blocks: [
        { kind: 'example',
          title: 'From open loop to overshoot and phase margin',
          given: `A motor position servo has $G(s) = \\dfrac{1}{s(s + 2)}$ (an integrator from speed to position and a mechanical lag). A proportional controller $K = 4$ closes the loop.`,
          find: `Closed-loop poles, $\\omega_n$, $\\zeta$, overshoot, peak and settling times; the phase margin; the steady-state error to a unit ramp.`,
          steps: [
            { text: `**Closed loop:**`, tex: 'T(s) = \\frac{4}{s^2 + 2s + 4} \\;\\Rightarrow\\; \\omega_n = 2\\ \\text{rad/s},\\ \\zeta = \\frac{2}{2\\omega_n} = 0.5,\\ s = -1 \\pm j1.732' },
            { text: `**Time response:**`, tex: 'M_p = e^{-\\pi(0.5)/0.866} = 16.3\\ \\%, \\quad t_p = \\frac{\\pi}{2 \\times 0.866} = 1.81\\ \\text{s}, \\quad t_s \\approx \\frac{4}{0.5 \\times 2} = 4\\ \\text{s}' },
            { text: `**Crossover:** $|L(j\\omega)| = 4/(\\omega\\sqrt{\\omega^2 + 4}) = 1$ gives $\\omega^4 + 4\\omega^2 - 16 = 0$:`, tex: '\\omega_c^2 = -2 + \\sqrt{20} = 2.472 \\;\\Rightarrow\\; \\omega_c = 1.572\\ \\text{rad/s}' },
            { text: `**Phase margin:**`, tex: '\\angle L(j\\omega_c) = -90° - \\arctan\\frac{1.572}{2} = -128.2° \\;\\Rightarrow\\; PM = 51.8°' },
            { text: `**Ramp error** (type 1): $K_v = \\lim_{s\\to0} sL(s) = 4/2 = 2$, so $e_{ss} = 1/K_v = 0.5$.` },
          ],
          answer: `Poles at $-1 \\pm j1.73$: $\\omega_n = 2$ rad/s, $\\zeta = 0.5$; 16.3 % overshoot, peak at 1.81 s, settling in about 4 s; phase margin 51.8° at 1.57 rad/s; a ramp is followed with a lag of 0.5 units.`,
          check: `The rule of thumb $\\zeta \\approx PM/100 = 0.52$ agrees with the exact 0.5. Raising $K$ to 16 would double $\\omega_n$ and halve the ramp error but cut $\\zeta$ to 0.25 (44 % overshoot): the classic speed–damping trade-off that a derivative or lead term relieves. The delay margin is $0.904/1.572 = 0.58$ s — the servo tolerates a little over half a second of extra dead time.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Control loops in electrical engineering',
      blocks: [
        { kind: 'prose', text: `**Power converters:** cascaded loops — fast inner current loop, slower outer voltage loop — designed by frequency response ([[pe-11|control loops]]).

**Drives:** field-oriented control with PI current loops in the dq frame, speed loop outside, position loop outermost.

**Grid-connected inverters:** PLLs (themselves feedback loops), current control, DC-link voltage control, grid-forming droop and VSM ([[ren-09|microgrid control]]).

**Generators:** automatic voltage regulators, power system stabilisers, turbine governors ([[ps-10|stability]]).

**Battery management:** charge controllers, state-of-charge observers.

**HVDC and FACTS:** multiple coordinated loops at different timescales.

**Process and building control:** temperatures, flows, pressures.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing loops that work',
      blocks: [
        { kind: 'prose', text: `**Model the plant,** including delays, sensor filters and actuator limits; identify it by step or frequency-response tests if needed.

**Choose bandwidth first:** fast enough for the task, at least 5–10 times slower than any delay or unmodelled dynamics, and separated by a factor of 5–10 between cascaded loops.

**Shape the loop:** integral action for zero steady-state error; derivative or lead compensation for phase near crossover; roll-off at high frequency for noise.

**Check margins** (PM 45–60°, GM ≥ 6 dB) and the sensitivity peak.

**Handle saturation** with anti-windup; limit set-point steps or use derivative on the measurement.

**Tune on the real system** with care: Ziegler–Nichols gives a starting point (often aggressive); refine by measurement.

**Verify robustness** over parameter ranges (load, temperature, component tolerances).` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where classical control stops',
      blocks: [
        { kind: 'prose', text: `**Linear, time-invariant assumption:** real systems are nonlinear (saturation, switching, magnetic saturation); linearisation holds near an operating point.

**Single-input, single-output:** coupled multivariable systems need state-space and multivariable methods ([[adv-02|state space]]).

**Delays and RHP zeros** impose fundamental bandwidth limits no tuning can overcome.

**Constraints** are handled only indirectly; model predictive control treats them explicitly ([[adv-12|advanced energy management]]).

**Uncertain or time-varying plants** may need adaptive or robust control.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'a1q1', type: 'mcq',
      prompt: `What does a closed-loop pole in the right half of the s-plane indicate?`,
      choices: [
        { text: `An unstable mode that grows exponentially`, correct: true, why: 'Correct.' },
        { text: `A fast but stable response`, why: 'Fast stable poles lie far to the left.' },
        { text: `Zero steady-state error`, why: 'That depends on integrators.' },
        { text: `Pure oscillation of constant amplitude`, why: 'That is a pole pair on the imaginary axis.' },
      ],
      solution: `A pole $p$ contributes a term $e^{pt}$; with positive real part it grows without bound. Stability requires all closed-loop poles in the open left half-plane.`,
    },
    {
      id: 'a1q2', type: 'numeric',
      prompt: `A second-order closed loop has damping ratio 0.7. What is its overshoot, in per cent?`,
      answer: 4.6, unit: '%', tolerance: 0.02,
      solution: `$$M_p = e^{-\\pi \\times 0.7/\\sqrt{1 - 0.49}} = e^{-2.199/0.714} = e^{-3.080} = 0.046 = 4.6\\ \\%$$`,
      hint: `$e^{-\\pi\\zeta/\\sqrt{1-\\zeta^2}}$.`,
    },
    {
      id: 'a1q3', type: 'numeric',
      prompt: `A loop has phase margin 50° at a crossover of 200 rad/s. How much additional pure delay, in milliseconds, would make it marginally stable?`,
      answer: 4.36, unit: 'ms', tolerance: 0.01,
      solution: `$$T_{dm} = \\frac{50 \\times \\pi/180}{200} = \\frac{0.8727}{200} = 4.36\\ \\text{ms}$$`,
      hint: `PM in radians divided by ωc.`,
    },
    {
      id: 'a1q4', type: 'mcq',
      prompt: `What does integral action in a PID controller achieve?`,
      choices: [
        { text: `It removes steady-state error to step references and constant disturbances`, correct: true, why: 'Correct; the integrator keeps acting until the error is zero.' },
        { text: `It adds damping`, why: 'Derivative adds damping; integral adds phase lag.' },
        { text: `It speeds up the response without cost`, why: 'It adds lag and can cause overshoot and windup.' },
        { text: `It filters noise`, why: 'Not its purpose.' },
      ],
      solution: `An integrator has infinite gain at zero frequency, so any persistent error makes its output grow until the error vanishes. The price is −90° of phase at low frequencies and windup when the actuator saturates.`,
    },
    {
      id: 'a1q5', type: 'mcq',
      prompt: `Who published the stability criterion based on the open-loop frequency response, in 1932?`,
      choices: [
        { text: `Harry Nyquist`, correct: true, why: 'Correct, at Bell Labs.' },
        { text: `James Clerk Maxwell`, why: 'Maxwell analysed governors in 1868.' },
        { text: `Harold Black`, why: 'Black invented the negative-feedback amplifier in 1927.' },
        { text: `Ziegler and Nichols`, why: 'They published PID tuning rules in 1942.' },
      ],
      solution: `Nyquist's 1932 "Regeneration Theory" related closed-loop stability to encirclements of −1 by the open-loop frequency response — the basis of gain and phase margins.`,
    },
  ],

  problems: [
    {
      id: 'a1p1', level: 1,
      statement: `A first-order plant $G(s) = 5/(0.5s + 1)$ is controlled by a proportional gain $K_p = 2$. Find the closed-loop time constant and the steady-state error to a unit step. What does adding integral action change?`,
      solution: `$$T(s) = \\frac{10}{0.5s + 11} = \\frac{10/11}{(0.5/11)s + 1}$$

Time constant $0.5/11 = 45$ ms (eleven times faster than the plant); final value $10/11 = 0.909$, so the steady-state error is **9.1 %** ($1/(1 + 10)$).

With integral action the loop becomes type 1 and the step error goes to zero; the response gains a second pole and possibly overshoot, depending on $K_i$.`,
      answer: `τ ≈ 45 ms and 9.1 % steady-state error; integral action removes the error.`,
    },
    {
      id: 'a1p2', level: 2,
      statement: `In the control lab defaults (plant $1/(s+1)^2$ with 0.1 s delay; $K_p = 2$, $K_i = 1$, $K_d = 0.5$), the open-loop crossover is about 1.03 rad/s with a phase margin of about 70°. Estimate the dead time at which the loop becomes unstable. Check with the lab.`,
      solution: `**Delay margin:** $PM = 70° = 1.215$ rad:

$$T_{dm} = \\frac{1.215}{1.03} = 1.18\\ \\text{s}$$

Total delay at instability $\\approx 0.1 + 1.18 = 1.28$ s. Delay does not change the gain, so crossover stays at about 1.03 rad/s; only phase falls by $\\omega T$. The lab shows the phase margin shrinking linearly as $T$ rises, reaching zero near 1.3 s, where the step response oscillates and then grows.`,
      answer: `Delay margin ≈ 1.18 s, so instability at about 1.3 s of total dead time.`,
    },
    {
      id: 'a1p3', level: 3,
      statement: `For the servo of the worked example ($G = 1/(s(s+2))$), design a lead compensator $C(s) = K\\dfrac{1 + s/\\omega_z}{1 + s/\\omega_p}$ that doubles the crossover to about 3 rad/s while keeping a phase margin of about 50°. Choose $\\omega_z$ and $\\omega_p$ placed symmetrically around 3 rad/s, find the required maximum phase lead, and compute K.`,
      solution: `**Phase needed.** Plant phase at $\\omega = 3$: $-90° - \\arctan(1.5) = -146.3°$. For PM 50° the loop phase must be −130°: lead needed $\\approx 16.3°$; add margin → design for **25°** of lead.

**Lead ratio.** Maximum lead $\\phi_m$ with $\\alpha = \\omega_p/\\omega_z$: $\\sin\\phi_m = (\\alpha - 1)/(\\alpha + 1)$. For 25°, $\\alpha = (1 + \\sin 25°)/(1 - \\sin 25°) = 1.4226/0.5774 = 2.46$.

**Placement** symmetric (geometric mean = 3): $\\omega_z = 3/\\sqrt{2.46} = 1.91$, $\\omega_p = 3\\sqrt{2.46} = 4.71$ rad/s.

**Gain.** At $\\omega = 3$: $|G| = 1/(3\\sqrt{9 + 4}) = 0.0925$; the lead's magnitude there is $\\sqrt{\\alpha} = 1.57$. Crossover requires $K \\times 1.57 \\times 0.0925 = 1$: $K = 6.9$.

**Result.** Phase at 3 rad/s: $-146.3° + 25° = -121.3°$, PM ≈ 59° (more than the 50° target, because we added margin). The loop is about twice as fast as with $K = 4$ and better damped; the price is more high-frequency gain ($K\\alpha \\approx 17$ at high frequency), amplifying noise.`,
      answer: `α ≈ 2.46 (25° lead), ωz ≈ 1.9 rad/s, ωp ≈ 4.7 rad/s, K ≈ 6.9; crossover ≈ 3 rad/s with PM ≈ 59°.`,
    },
  ],
}
