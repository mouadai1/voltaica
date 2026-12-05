import type { WrittenLesson } from './index'

export const pe11: WrittenLesson = {
  id: 'pe-11',
  sections: [
    {
      stage: 'history',
      title: 'Taming the switch with an average',
      blocks: [
        { kind: 'prose', text: `Feedback control was born in electronics: Harold Black's negative-feedback amplifier of 1927 ([[elec-05|op-amps]]), and the frequency-response methods of **Harry Nyquist** (1932) and **Hendrik Bode** (1940s) at Bell Labs that told designers whether a feedback loop would be stable. But a switching converter is not a linear amplifier: its switches jump between two states, and its equations change every few microseconds. For years, converter loops were tuned on the bench, and oscillations were common.

In 1976 **R. D. Middlebrook** and **Slobodan Ćuk** at Caltech showed how to average the converter's equations over a switching period and then linearise them around an operating point — **state-space averaging**. The result was an ordinary small-signal transfer function from duty cycle to output, to which Bode and Nyquist applied directly. Middlebrook also gave engineers a practical way to measure a loop's gain on a running converter by injecting a small signal into the loop (1975), still the standard measurement.

The next step was to control the inductor current directly. In 1978 **Cecil Deisch** described turning off the switch when the inductor current reaches a level set by the voltage controller — **peak current-mode control**. It made converters easier to compensate, gave inherent current limiting and allowed paralleling. Unitrode's **UC3842** controller of 1984 put it in an eight-pin chip, and it became one of the most widely used power-supply ICs. Its one quirk — subharmonic oscillation at duty cycles above 0.5 — was explained by sampled-data analyses, notably **Raymond Ridley**'s model of 1990, which showed exactly how much "slope compensation" fixes it.

Today most converters are controlled digitally, but the analysis is the same: an averaged plant, a compensator shaped with Bode plots, and margins measured on the real hardware.` },
      ],
    },
    {
      stage: 'need',
      title: 'Holding the output against everything',
      blocks: [
        { kind: 'prose', text: `An open-loop converter's output follows its input and its load: a buck at fixed duty cycle gives $DV_{in}$, so a 10 % input change is a 10 % output change; load steps ring through its LC filter; component drift moves the output.

The **control loop** measures the output, compares it with a reference, and adjusts the duty cycle continuously. It must:

- **regulate** — hold the output within, say, ±1 % in steady state;
- **reject disturbances** — recover quickly from load steps and input changes, with limited overshoot;
- **be stable** with margin — no oscillation, across all line, load and temperature conditions and component tolerances;
- **limit current** during start-up, overload and faults.

A processor's voltage regulator must hold 1 V within tens of millivolts while the current jumps by 100 A in a microsecond. A PV inverter must track a grid current reference precisely while the DC link swings. All of this is loop design.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Average, linearise, compensate',
      blocks: [
        { kind: 'prose', text: `**Average.** Over one switching period, replace each switch by its average effect: a buck's switch node becomes a voltage $dV_{in}$, where $d$ is the instantaneous duty cycle. The averaged circuit is continuous; it contains the inductor and capacitor but no switching.

**Linearise.** Perturb $d$ by a small $\\hat d$ around its steady value $D$, and find the small-signal response. For the buck, the averaged switch node is simply $\\hat dV_{in}$ driving the LC filter and load:

$$G_{vd}(s) = \\frac{\\hat v_o}{\\hat d} = V_{in}\\,\\frac{1}{1 + s\\frac{L}{R} + s^2LC}$$

— a gain of $V_{in}$ and a double pole at the LC resonance $f_0 = 1/(2\\pi\\sqrt{LC})$, where the phase swings through 180°.

**Compensate.** The loop gain $T(s) = G_c(s)\\,G_{PWM}\\,G_{vd}(s)\\,H$ — compensator, modulator ($1/V_{ramp}$), plant and sensor divider — must have high gain at low frequency (accurate regulation), cross 0 dB at a chosen **crossover frequency** $f_c$ (which sets response speed), and have enough **phase margin** at $f_c$ (which sets damping). Above the LC double pole the plant has used up almost 180° of phase, so a voltage-mode buck needs a compensator that *adds* phase near crossover: the **type III** compensator, with an integrator, two zeros and two poles.

**Or control the current.** In current-mode control an inner loop makes the inductor current follow a command. Seen from the outer voltage loop, the inductor then behaves almost like a current source, the double pole splits into a single low-frequency pole, and a simple **type II** compensator suffices.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A driver steering a car with a delay',
      blocks: [
        { kind: 'prose', text: `Steering a car is a control loop: you see the road (measurement), compare it with where you want to be (reference), and turn the wheel (actuation). Steer gently and you drift; steer hard and you overshoot; steer hard with a delay in your reactions and you weave from side to side, ever more wildly. That last case is instability: correction arrives so late that it reinforces the error instead of cancelling it.

**Gain** is how hard you steer for a given error; **phase** is how late your correction arrives. At the frequency where your corrections are just as big as the errors (crossover), they must arrive early enough — with enough phase margin — or the weaving grows.

The LC filter of a converter is a car with a soft, bouncy suspension: push it at its resonant frequency and it sways, with its response arriving half a cycle late. A compensator with phase *lead* is like anticipating the sway: it reacts to how fast the error is changing, not just how large it is.

Current-mode control is like stiffening the suspension first with a fast inner controller, so the outer steering loop sees a much better-behaved car.` },
      ],
    },
    {
      stage: 'physics',
      title: 'What limits a converter loop',
      blocks: [
        { kind: 'prose', text: `**The LC double pole** (voltage mode): 180° of phase lag, and a resonant peak whose height is set by the damping — load resistance, ESR, winding resistance. Light loads mean high Q and a sharp peak.

**The ESR zero.** The output capacitor's series resistance adds a zero at $1/(2\\pi R_{ESR}C)$, giving back 90° of phase. Electrolytic capacitors put it low (helpful but variable); ceramics put it so high it does nothing.

**Right-half-plane zeros.** In boost and buck–boost converters, increasing $d$ first moves the output the wrong way ([[pe-04|RHP zero]]). It adds gain *and* phase lag — no compensator can cancel it — so crossover must stay well below it, typically below a fifth of its frequency.

**Sampling and delay.** A PWM converter is a sampled system: it can act only once per period. Digital control adds computation and update delays ([[elec-09|loop delay]]). Together these limit crossover to roughly a tenth to a fifth of the switching frequency.

**Subharmonic oscillation.** In peak current-mode control at duty cycles above 0.5, a perturbation in the inductor current grows from one cycle to the next, alternating in sign — the current oscillates at half the switching frequency. Adding an artificial ramp to the current-sense signal (slope compensation) with at least half the inductor's down-slope stabilises it for all duty cycles.

**Large-signal limits.** Duty cycle saturates at 0 or $D_{max}$, current limits engage, integrators wind up. Linear analysis describes small disturbances; start-up and large load steps need checking in the time domain.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Transfer functions and margins',
      blocks: [
        { kind: 'equation',
          tex: 'G_{vd}(s) = V_{in}\\,\\frac{1 + s/\\omega_{esr}}{1 + \\frac{s}{Q\\omega_0} + \\frac{s^2}{\\omega_0^2}}, \\quad \\omega_0 = \\frac{1}{\\sqrt{LC}}, \\quad Q \\approx R\\sqrt{\\frac{C}{L}}',
          name: 'Buck control-to-output (voltage mode)',
          meaning: `DC gain $V_{in}$, a double pole at the LC resonance with quality factor set mainly by the load, and an ESR zero.`,
          symbols: [
            { sym: '\\omega_0', desc: 'LC resonant frequency', unit: 'rad/s' },
            { sym: 'Q', desc: 'quality factor of the double pole', unit: '' },
          ] },
        { kind: 'equation',
          tex: 'T(s) = G_c(s)\\cdot\\frac{1}{V_{ramp}}\\cdot G_{vd}(s)\\cdot H, \\qquad \\text{PM} = 180° + \\angle T(j\\omega_c)',
          name: 'Loop gain and phase margin',
          meaning: `Product of compensator, modulator, plant and sensor gain. At the crossover frequency where $|T| = 1$, the phase margin is how far the loop phase is from −180°. 45–60° is typical.`,
          symbols: [
            { sym: 'V_{ramp}', desc: 'PWM ramp amplitude', unit: 'V' },
            { sym: 'H', desc: 'feedback divider ratio', unit: '' },
          ] },
        { kind: 'equation',
          tex: '\\text{boost} = \\text{PM} - \\angle(\\text{plant at } f_c) - 90°, \\qquad \\text{boost}_{III} = 4\\arctan\\sqrt k - 180°',
          name: 'Phase boost required, and the k-factor type III compensator',
          meaning: `Venable's k-factor method (1983): an integrator (−90°) plus a double zero at $f_c/\\sqrt k$ and a double pole at $f_c\\sqrt k$ gives the stated phase boost at $f_c$.`,
          symbols: [{ sym: 'k', desc: 'pole-zero spread factor', unit: '' }] },
        { kind: 'equation',
          tex: 'm_a \\ge \\tfrac12 m_2, \\qquad m_2 = \\frac{V_o}{L} \\;(\\text{buck down-slope})',
          name: 'Slope compensation for peak current mode',
          meaning: `An external ramp of at least half the inductor current's down-slope prevents subharmonic oscillation at any duty cycle.`,
          symbols: [{ sym: 'm_a', desc: 'compensation ramp slope', unit: 'A/s' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Compensating the 48 V to 12 V buck',
      blocks: [
        { kind: 'example',
          title: 'Plant, requirement and a type III design',
          given: `The buck of [[pe-03|the buck lesson]]: $V_{in} = 48\\ \\text{V}$, $L = 30\\ \\mu\\text{H}$, $C = 100\\ \\mu\\text{F}$ (ceramic, ESR negligible), full load $R = 1.2\\ \\Omega$, 100 kHz. PWM ramp 1 V. Output sensed by a divider to a 2.5 V reference. Target: crossover 10 kHz (a tenth of $f_s$) with 60° phase margin.`,
          find: `The plant's resonance, Q, DC gain and its gain and phase at 10 kHz; the compensator's required gain and phase boost; and the k-factor type III placement.`,
          steps: [
            { text: `**Resonance and Q:**`, tex: 'f_0 = \\frac{1}{2\\pi\\sqrt{30\\times10^{-6} \\times 100\\times10^{-6}}} = 2.91\\ \\text{kHz}, \\qquad Q = 1.2\\sqrt{\\frac{100}{30}} = 2.19' },
            { text: `**DC gain** of $G_{vd}/V_{ramp}$: $48$ (33.6 dB). Divider $H = 2.5/12 = 0.208$.` },
            { text: `**Plant at 10 kHz** ($f/f_0 = 3.44$):`, tex: '|G_{vd}| = \\frac{48}{\\left|1 - 11.84 + j1.57\\right|} = 4.38, \\qquad \\angle G_{vd} = -171.8°' },
            { text: `**Uncompensated loop magnitude** with $H$: $4.38 \\times 0.208 = 0.913$ (−0.8 dB). The compensator needs **+0.8 dB** at 10 kHz.` },
            { text: `**Phase boost required** for 60° margin:`, tex: '\\text{boost} = 60° - (-171.8°) - 90° = 141.8°' },
            { text: `**k-factor:**`, tex: '4\\arctan\\sqrt k - 180° = 141.8° \\;\\Rightarrow\\; \\sqrt k = 5.94, \\quad f_z = \\frac{10}{5.94} = 1.68\\ \\text{kHz}, \\quad f_p = 59\\ \\text{kHz}' },
          ],
          answer: `$f_0 = 2.9\\ \\text{kHz}$ with $Q = 2.2$; at 10 kHz the plant gives 0.913 with −171.8°. A type III compensator with a double zero at 1.7 kHz, a double pole at 59 kHz and +0.8 dB of gain at 10 kHz provides 141.8° of boost, giving 60° of phase margin.`,
          check: `Check the compensator phase: $-90° + 2\\arctan(5.94) - 2\\arctan(1/5.94) = -90° + 160.9° - 19.1° = 51.8°$; loop phase $= -171.8° + 51.8° = -120°$, i.e. 60° margin. ✓ The poles at 59 kHz sit above half the switching frequency, where the averaged model is no longer accurate — a sign that 60° at a tenth of $f_s$ is demanding for voltage mode with ceramic capacitors. Current-mode control would reach the same crossover with a far simpler type II compensator.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Loops everywhere in power electronics',
      blocks: [
        { kind: 'prose', text: `**Point-of-load regulators:** voltage mode with type III, or current mode with type II; increasingly constant-on-time and hysteretic controls for the fastest transient response.

**Multiphase processor regulators:** current-mode or charge-mode control with current sharing between phases, adaptive voltage positioning (deliberately letting the voltage droop with load to reduce overshoot).

**PFC stages:** an inner current loop shaping the inductor current like the mains voltage, and a slow outer voltage loop (crossover around 10–20 Hz) that must ignore the 100 Hz ripple of the DC link ([[pe-04|PFC]]).

**Motor drives:** cascaded loops — current (kHz), speed (tens to hundreds of Hz), position — in a rotating reference frame ([[mach-04|vector control]]).

**Grid-connected inverters:** current control in the dq frame or with resonant controllers, a phase-locked loop, and outer DC-link and power loops ([[pe-12|grid connection]]).

**Battery chargers:** constant-current then constant-voltage modes with smooth transfer between two loops.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing and verifying loops',
      blocks: [
        { kind: 'prose', text: `**Choose crossover first.** Between about $f_s/20$ and $f_s/5$ for voltage loops; below a fifth of any RHP zero; high enough to meet the transient specification.

**Design across all conditions.** Minimum and maximum input voltage, light and full load (Q changes greatly), hot and cold capacitors (ESR and capacitance change), component tolerances. Check margins at every corner.

**Measure the loop.** Inject a small signal through a resistor in the feedback path and measure the loop gain with a network analyser (Middlebrook's method). Phase margin of 45–60° and gain margin of 6–10 dB are common targets; measured results often differ from calculated ones because of parasitics.

**Check transients.** Apply load steps and input steps on the hardware; overshoot and settling time reveal low margins and poorly placed zeros.

**Prevent integrator wind-up.** During start-up, current limit or fault, clamp the compensator's integrator, or the output will overshoot when the limit releases.

**Digital control adds delay.** A digital controller's computation and PWM update delay costs phase — at 10 kHz crossover with 1.5 sample periods of delay at 100 kHz, about 54° ([[elec-09|loop delay]]). Account for it in the design.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where the averaged linear model stops',
      blocks: [
        { kind: 'prose', text: `**Near the switching frequency.** The averaged model ignores the sampling nature of PWM; it becomes inaccurate above about $f_s/5$, and misses subharmonic oscillation entirely. Sampled-data models are needed there.

**Large signals.** Saturation, current limits and mode changes (CCM/DCM) are non-linear; small-signal stability says nothing about whether start-up overshoots.

**Parameter variation.** A loop designed for nominal values may lose margin as capacitors age (electrolytic capacitance falls and ESR rises over years).

**Interaction between converters.** A converter with a tightly regulated output looks like a **negative incremental resistance** to its source: drawing constant power, its input current falls as input voltage rises. Connected to an input filter, it can make the filter oscillate (Middlebrook's input-filter criterion, 1976). Systems of many converters on one bus — aircraft, data centres, microgrids — must be designed for these interactions.

**Grid-connected converters face a varying, unknown plant**: the grid's impedance. A loop stable on a strong grid can oscillate on a weak one ([[pe-12|grid-connected converters]]).` },
      ],
    },
  ],

  quiz: [
    {
      id: 'p11q1', type: 'numeric',
      prompt: `A buck converter has $L = 47\\ \\mu\\text{H}$ and $C = 220\\ \\mu\\text{F}$. At what frequency, in Hz, is its LC double pole?`,
      answer: 1565, unit: 'Hz', tolerance: 0.01,
      solution: `$$f_0 = \\frac{1}{2\\pi\\sqrt{47\\times10^{-6} \\times 220\\times10^{-6}}} = \\frac{1}{2\\pi \\times 1.017\\times10^{-4}} = 1565\\ \\text{Hz}$$`,
      hint: `$f_0 = 1/(2\\pi\\sqrt{LC})$.`,
    },
    {
      id: 'p11q2', type: 'numeric',
      prompt: `At crossover, a loop's phase is −140°. What is its phase margin, in degrees?`,
      answer: 40, unit: '°', tolerance: 0.01,
      solution: `$$\\text{PM} = 180° + (-140°) = 40°$$

Somewhat low; a load step would show noticeable ringing.`,
      hint: `PM = 180° + phase at crossover.`,
    },
    {
      id: 'p11q3', type: 'mcq',
      prompt: `Why does a voltage-mode buck converter usually need a type III compensator, while current-mode control can use a type II?`,
      choices: [
        { text: `Because voltage mode has a higher DC gain`, why: 'Gain can be set with any compensator; the issue is phase.' },
        { text: `Because in voltage mode the LC double pole costs nearly 180° of phase by crossover, so the compensator must add a lot of phase lead (two zeros); in current mode the inner loop turns the double pole into a single pole, needing much less boost`, correct: true, why: 'Correct. Type II provides at most 90° of boost; type III up to nearly 180°.' },
        { text: `Because current mode has no output capacitor`, why: 'Both have an output capacitor.' },
        { text: `Because type III is only for digital controllers`, why: 'Type III is commonly built with an op-amp.' },
      ],
      solution: `Above the LC resonance, a voltage-mode buck's plant phase approaches −180°, and the compensator's integrator adds −90°. To leave a positive phase margin, the compensator must add well over 90° of lead near crossover — only possible with two zeros (type III). With current-mode control, the inductor current is regulated by an inner loop, so the outer loop sees roughly a single pole from the output capacitor and load (−90°); a type II compensator with one zero suffices.`,
    },
    {
      id: 'p11q4', type: 'numeric',
      prompt: `A peak current-mode buck produces 5 V with a 10 µH inductor. What is the minimum slope-compensation ramp, in A/µs, to prevent subharmonic oscillation at all duty cycles?`,
      answer: 0.25, unit: 'A/µs', tolerance: 0.01,
      solution: `The inductor's down-slope is

$$m_2 = \\frac{V_o}{L} = \\frac{5}{10\\times10^{-6}} = 0.5\\ \\text{A}/\\mu\\text{s}$$

The compensation ramp must be at least half of it: $0.25\\ \\text{A}/\\mu\\text{s}$ (expressed in current-sense terms).`,
      hint: `$m_a \\ge m_2/2$ with $m_2 = V_o/L$.`,
    },
    {
      id: 'p11q5', type: 'mcq',
      prompt: `What did Middlebrook and Ćuk's state-space averaging (1976) make possible?`,
      choices: [
        { text: `Switching at higher frequencies`, why: 'It is an analysis method; it does not change the hardware.' },
        { text: `Representing a switching converter by a continuous, linearisable model, so that small-signal transfer functions and standard Bode-plot design could be applied`, correct: true, why: 'Correct. Averaging over a period removes the switching; linearising gives transfer functions.' },
        { text: `Eliminating the output capacitor`, why: 'The capacitor remains in the circuit and the model.' },
        { text: `Making converters isolated`, why: 'Isolation depends on topology, not analysis.' },
      ],
      solution: `A switching converter alternates between circuit topologies every period. Averaging each state variable's equations over a period, weighted by the time spent in each state, produces a single smooth model; perturbing it around the operating point gives linear transfer functions — duty-to-output, input-to-output, output impedance. With them, converter loops could be designed with the same Bode and Nyquist tools used for any linear system.`,
    },
  ],

  problems: [
    {
      id: 'p11p1', level: 1,
      statement: `The buck of the worked example runs at light load, 0.5 A ($R = 24\\ \\Omega$), still in CCM if synchronous rectification is used. Find the new Q of the double pole and the height of the resonant peak in dB. Why does this matter for the loop?`,
      solution: `**Q at light load:**

$$Q = 24\\sqrt{\\frac{100}{30}} = 43.8$$

**Resonant peak:** at $f_0$ the plant's magnitude is $Q$ times its DC gain: $20\\log_{10}43.8 = 32.8\\ \\text{dB}$ above the low-frequency gain — against 6.8 dB at full load ($Q = 2.19$).

**Why it matters.** The phase drop at the double pole becomes much sharper — nearly a step from 0° to −180° at $f_0$ — and the gain peak can push the loop gain back above 0 dB near $f_0$ if the compensator's zeros are not placed close to it. Designs must be checked at light load, where the converter has little damping. In real converters, winding resistance, $R_{DS(on)}$ and capacitor ESR keep Q lower than this ideal figure.`,
      answer: `Q ≈ 44, a resonant peak of about 33 dB (vs 7 dB at full load). Light load gives the sharpest phase drop and the highest peak: check margins there.`,
    },
    {
      id: 'p11p2', level: 2,
      statement: `A boost converter (from [[pe-04|the boost lesson]]: 24 V to 48 V, 5 A, $L = 40\\ \\mu\\text{H}$) has its RHP zero at 9.5 kHz at full load. Its switching frequency is 100 kHz. What crossover would you choose for the voltage loop in voltage mode, and why? How does current-mode control change the picture?`,
      solution: `**RHP-zero limit.** The RHP zero adds gain *and* phase lag (unlike a normal zero). At one fifth of its frequency it already costs about $\\arctan(0.2) = 11°$ of phase while giving little gain. A common rule is $f_c \\le f_{RHPZ}/5$:

$$f_c \\le \\frac{9.5\\ \\text{kHz}}{5} \\approx 1.9\\ \\text{kHz}$$

Note it is lowest at full load and minimum input (highest $D$); design there. The switching frequency would have allowed 10 kHz; the RHP zero cuts the achievable speed by five.

**Current mode.** The RHP zero is still present in the outer voltage loop's plant — it is a property of the energy transfer, not of the control method — so the voltage loop is still limited to roughly the same crossover. But the *inner* current loop can be fast (tens of kHz) because the inductor current responds to duty cycle without an RHP zero. Load transients are first handled by the current loop and the output capacitor; the slow voltage loop only adjusts the current reference. A larger output capacitor reduces the voltage deviation during the slow recovery.`,
      answer: `Cross over at about 2 kHz or below (≤ f_RHPZ/5), at worst-case load and input. Current mode leaves the voltage loop similarly limited but provides a fast inner current loop and inherent current limiting.`,
    },
    {
      id: 'p11p3', level: 3,
      statement: `A 1 kW converter with a tightly regulated output draws constant power from a 48 V bus through an LC input filter of $L_f = 10\\ \\mu\\text{H}$ and $C_f = 50\\ \\mu\\text{F}$. Find the converter's incremental input resistance and show that the filter becomes unstable. What damping is needed?`,
      solution: `**Negative incremental resistance.** A constant-power load draws $i = P/v$. Its incremental resistance is

$$r_{in} = \\frac{dv}{di} = -\\frac{v^2}{P} = -\\frac{48^2}{1000} = -2.30\\ \\Omega$$

As the input voltage rises, the current *falls*: a negative resistance, within the converter's control bandwidth.

**The filter.** $L_fC_f$ resonates at $f = 1/(2\\pi\\sqrt{10\\times10^{-6} \\times 50\\times10^{-6}}) = 7.1\\ \\text{kHz}$, with characteristic impedance $Z_0 = \\sqrt{L_f/C_f} = 0.447\\ \\Omega$. The load across $C_f$ is $-2.30\\ \\Omega$, which *adds* energy to the LC tank rather than damping it. With nothing else in the circuit, the filter's oscillations grow: the system is unstable.

**Middlebrook's criterion (1976).** Stability requires the filter's output impedance to be much smaller than the converter's input impedance magnitude at all frequencies; at resonance an undamped filter's output impedance is very large, violating it.

**Damping.** A common solution is an RC damping branch across $C_f$, $R_d$ in series with a capacitor $C_d$ several times $C_f$. With $R_d$ near $Z_0$, the peak output impedance of the filter is held to roughly $Z_0$ to $2Z_0$ — about 0.5–0.9 Ω — well below the 2.3 Ω magnitude of the converter's negative resistance. For instance $R_d = 0.5\\ \\Omega$ with $C_d = 200\\ \\mu\\text{F}$ (four times $C_f$).

Simple resistance across $C_f$ alone would also damp it but would dissipate $48^2/0.5 = 4.6\\ \\text{kW}$ — hence the blocking capacitor $C_d$, which limits damping loss to the ripple frequencies. Alternatively, a resistor in parallel with $L_f$, or active damping in the converter's control.`,
      answer: `$r_{in} = -2.3\\ \\Omega$; the undamped 7.1 kHz filter (Z₀ ≈ 0.45 Ω) oscillates. An RC damping branch (e.g. 0.5 Ω with ~200 µF) keeps the filter's output impedance well below 2.3 Ω.`,
    },
  ],
}
