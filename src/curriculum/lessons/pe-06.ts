import type { WrittenLesson } from './index'

export const pe06: WrittenLesson = {
  id: 'pe-06',
  sections: [
    {
      stage: 'history',
      title: 'Making AC from DC, without a machine',
      blocks: [
        { kind: 'prose', text: `For most of the twentieth century, the only practical way to produce AC from DC was a motor–generator set: a DC motor turning an alternator. "Inverter" originally meant a rectifier run backwards ([[pe-02|inversion]]) — and that only works into an AC network that already exists to commutate the valves.

Producing AC into a *passive* load needs switches that can be turned off on command. Thyristors cannot do that by themselves, so the first thyristor inverters added commutation circuits — capacitors and auxiliary thyristors that briefly forced the current to zero. **William McMurray** at General Electric published the classic forced-commutation inverter in 1961; such circuits powered early variable-frequency drives and uninterruptible power supplies, but they were bulky and lossy.

The control idea that defines modern inverters came from **Arnold Schönung** and **Herbert Stemmler** at Brown Boveri, who in 1964 described **pulse-width modulation** by comparing a sinusoidal reference with a triangular carrier: switch so fast and so cleverly that the *average* of the output follows a sine wave. With bipolar transistors in the 1970s, and especially IGBTs and MOSFETs from the 1980s, switches that turn off on command became cheap, and PWM inverters replaced everything else.

Today inverters drive almost every variable-speed motor, connect solar panels and batteries to the grid, run electric vehicles and trains, and keep data centres alive through power cuts.` },
      ],
    },
    {
      stage: 'need',
      title: 'Where DC must become AC',
      blocks: [
        { kind: 'prose', text: `Batteries, solar panels, fuel cells and DC links all produce DC. Motors, the grid and most appliances want AC — and often AC at a frequency and voltage that must be controlled: a variable-speed motor needs a variable frequency ([[mach-04|V/f control]]); a grid-tied inverter must match the grid's frequency and phase exactly ([[pe-12|grid connection]]); an uninterruptible supply must produce clean 230 V, 50 Hz from a battery.

An **inverter** does this with switches. Its output, before filtering, is never a sine wave: it is made of rectangular pieces of $+V_{dc}$, $0$ and $-V_{dc}$. The art is in arranging those pieces so that the wanted sine is large and the unwanted harmonics are small, at high enough frequencies to be filtered easily.

The single-phase bridge — four switches in an H — is the building block. Understand it, and the three-phase bridge, PWM strategies and multilevel converters follow.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'The H-bridge',
      blocks: [
        { kind: 'prose', text: `Two **legs**, each a pair of switches in series across the DC link; the load connects between the two leg midpoints. Each switch has a diode in antiparallel, so current can flow either way through a leg regardless of which switch is on.

Each leg can connect its midpoint to $+V_{dc}$ (upper switch on) or to $0$ (lower switch on) — never both, which would short the supply. The load voltage is the difference between the two midpoints, so it can be $+V_{dc}$, $-V_{dc}$ or $0$.

**Square-wave operation.** Switch the diagonals alternately at the output frequency: $+V_{dc}$ for half a cycle, $-V_{dc}$ for the other. Simple, minimal switching loss — but the output contains every odd harmonic, and its fundamental amplitude is fixed by $V_{dc}$.

**Quasi-square wave.** Insert zero-voltage intervals (both upper or both lower switches on) between the positive and negative pulses. Varying their width controls the fundamental, and the right width cancels a chosen harmonic: pulses of 120° remove the third and all its multiples.

**PWM.** Switch many times per output cycle, varying each pulse's width so that the local average of the output follows a sine. The harmonics now sit near the switching frequency and its multiples — tens of kilohertz — where a small LC filter, or simply the motor's inductance, removes them. This is how almost all inverters work ([[pe-07|modulation strategies]]).

Each leg is exactly a buck converter whose duty cycle varies with time ([[pe-03|buck]]); the bridge is two of them working against each other.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Drawing a sine wave with a light switch',
      blocks: [
        { kind: 'prose', text: `Imagine painting a smooth gradient with only black and white paint, by dots. Where you want dark grey, you put many black dots close together; where you want light grey, few. Seen from a distance, the eye averages them into a smooth gradient. Newspaper photographs work like this.

A PWM inverter paints a sine wave in time with only two or three "colours": $+V_{dc}$, $0$ and $-V_{dc}$. Where the sine should be high, the positive pulses are wide; where it crosses zero, they are narrow or balanced; where it is negative, negative pulses dominate. The motor's or filter's inductance is the "distance" from which the eye looks: it averages the pulses into a smooth current.

The finer the dots (higher switching frequency), the less the averaging has to do — smaller filters — but each dot costs switching loss. And the dots have to be placed with a gap between turning one switch off and the other on in the same leg, or the paint runs: both switches briefly on, a short circuit straight across the DC link — **shoot-through**.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Commutation, dead time and the antiparallel diodes',
      blocks: [
        { kind: 'prose', text: `**Why the diodes.** An inductive load's current lags its voltage, so for part of each cycle the current flows against the voltage the bridge is applying. When a switch turns off, that current must go somewhere: it flows through the diode of the opposite switch in the same leg, returning energy to the DC link. The diodes are not optional extras; they are how reactive power flows back and forth.

**Commutation within a leg.** When the upper switch turns off, the load current transfers to the lower diode (or to the lower switch, if the current is in the other direction). The leg midpoint swings from one rail to the other in tens of nanoseconds; this transition is where switching losses occur ([[pe-10|losses]]).

**Dead time.** Real switches turn off more slowly than they turn on. If the controller turned one switch off and the other on at the same instant, both would briefly conduct and short the DC link. So a **dead time** — typically 0.5–3 µs for IGBTs, tens to hundreds of nanoseconds for MOSFETs — is inserted, during which both switches in a leg are off. During it, the load current flows through one of the diodes, and *which* diode depends on the current's direction. The output voltage during the dead time is therefore set by the current, not by the controller.

**Dead-time distortion.** The net effect is a voltage error of about $V_{dc}t_d f_s$ per leg, whose sign follows the current: a square-wave error that distorts the output near current zero crossings and reduces the fundamental. At low output voltage (a motor at low speed) it can be a large fraction of the wanted voltage; drives measure current direction and compensate.

**Unipolar and bipolar PWM.** If both legs switch together as mirror images (bipolar), the output jumps between $+V_{dc}$ and $-V_{dc}$ at the switching frequency. If each leg is modulated with its own reference (unipolar), the output steps between $0$ and $\\pm V_{dc}$, and the ripple appears at twice the switching frequency with half the amplitude — four times less ripple current for the same filter.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Output voltage and harmonics',
      blocks: [
        { kind: 'equation',
          tex: 'v_o(t) = \\frac{4V_{dc}}{\\pi}\\sum_{h=1,3,5,\\ldots}\\frac{1}{h}\\sin(h\\omega t)',
          name: 'Square-wave output (full bridge)',
          meaning: `Fundamental peak $4V_{dc}/\\pi \\approx 1.27V_{dc}$, harmonics in proportion $1/h$. THD 48 %.`,
          symbols: [{ sym: 'V_{dc}', desc: 'DC link voltage', unit: 'V' }] },
        { kind: 'equation',
          tex: 'V_{1,pk} = \\frac{4V_{dc}}{\\pi}\\sin\\frac{\\sigma}{2}, \\qquad V_{h,pk} = \\frac{4V_{dc}}{h\\pi}\\sin\\frac{h\\sigma}{2}',
          name: 'Quasi-square wave of pulse width σ',
          meaning: `Narrowing each pulse to width $\\sigma$ reduces the fundamental and cancels any harmonic for which $h\\sigma/2$ is a multiple of π: σ = 120° removes all triplens.`,
          symbols: [{ sym: '\\sigma', desc: 'pulse width per half-cycle', unit: 'rad' }] },
        { kind: 'equation',
          tex: 'V_{1,pk} = m_a V_{dc} \\quad (\\text{sinusoidal PWM, full bridge, } m_a \\le 1)',
          name: 'PWM fundamental',
          meaning: `The modulation index $m_a$ — reference amplitude over carrier amplitude — scales the fundamental linearly up to $m_a = 1$; beyond it, pulses merge and the output distorts (overmodulation).`,
          symbols: [{ sym: 'm_a', desc: 'amplitude modulation index', unit: '' }] },
        { kind: 'equation',
          tex: '\\Delta V_{dead} \\approx V_{dc}\\,t_d\\,f_s \\cdot \\operatorname{sign}(i_o)',
          name: 'Dead-time voltage error (per leg)',
          meaning: `During each dead time the leg voltage is set by the current direction. Averaged over a period, a voltage of this size is lost (or gained) in the direction opposing the current.`,
          symbols: [{ sym: 't_d', desc: 'dead time', unit: 's' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A 230 V inverter from a 400 V link',
      blocks: [
        { kind: 'example',
          title: 'Square wave, quasi-square wave and PWM compared',
          given: `A single-phase full bridge with $V_{dc} = 400\\ \\text{V}$, a 230 V, 50 Hz load, PWM at 20 kHz with 1 µs dead time, and an output LC filter of 2 mH and 10 µF.`,
          find: `The square-wave output, the 120° quasi-square output, the modulation index for 230 V RMS, the dead-time error, the filter corner and its attenuation of unipolar PWM ripple, and the ripple current with each PWM scheme.`,
          steps: [
            { text: `**Square wave:**`, tex: 'V_{1,pk} = \\frac{4 \\times 400}{\\pi} = 509\\ \\text{V} \\;(360\\ \\text{V}_{rms}), \\quad \\text{THD} = 48\\ \\%' },
            { text: `**Quasi-square, σ = 120°:**`, tex: 'V_{1,pk} = 509 \\sin 60° = 441\\ \\text{V}\\ (312\\ \\text{V}_{rms}), \\quad \\text{no triplens}' },
            { text: `**PWM modulation index** for $230\\ \\text{V}_{rms} = 325\\ \\text{V}$ peak:`, tex: 'm_a = \\frac{325}{400} = 0.81' },
            { text: `**Dead-time error:**`, tex: '\\Delta V = 400 \\times 10^{-6} \\times 20\\times10^3 = 8\\ \\text{V per leg}' },
            { text: `**Filter corner and attenuation at 40 kHz** (unipolar ripple frequency):`, tex: 'f_c = \\frac{1}{2\\pi\\sqrt{2\\times10^{-3} \\times 10\\times10^{-6}}} = 1.13\\ \\text{kHz}, \\quad 40\\log_{10}\\frac{40}{1.13} = 62\\ \\text{dB}' },
            { text: `**Maximum inductor ripple**, unipolar vs bipolar:`, tex: '\\Delta I_{uni} = \\frac{V_{dc}}{8Lf_s} = 1.25\\ \\text{A}, \\qquad \\Delta I_{bi} = \\frac{V_{dc}}{2Lf_s} = 5.0\\ \\text{A}' },
          ],
          answer: `Square wave: 360 V RMS, uncontrollable, 48 % THD. Quasi-square at 120°: 312 V RMS, no triplens. PWM at $m_a = 0.81$ gives 230 V RMS; dead time costs about 8 V per leg; the 1.13 kHz filter attenuates unipolar ripple by 62 dB; unipolar PWM gives a quarter of the bipolar ripple current.`,
          check: `The filter corner (1.13 kHz) sits well above 50 Hz — so it barely affects the fundamental — and well below 40 kHz, where it does its work: the general rule is to place it roughly a decade from each. The 8 V dead-time error is 2.5 % of the 325 V peak, small here but significant for a motor drive producing 20 V at low speed.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Single-phase bridges at work',
      blocks: [
        { kind: 'prose', text: `**Residential solar and battery inverters**: a boost or DC–DC stage feeding a full bridge that synthesises grid-synchronous 230 V or 120/240 V.

**Uninterruptible power supplies**: double-conversion UPSs rectify the mains, hold a battery on the DC link, and invert back to clean AC continuously.

**Induction heating and wireless charging**: bridges driving resonant coils at tens to hundreds of kilohertz.

**DC motor drives**: an H-bridge is also the standard four-quadrant DC motor driver — speed and direction in one circuit — from model cars to servo motors.

**Isolated DC–DC converters**: the full bridge driving a transformer ([[pe-05|isolated converters]]).

**Building block of larger converters**: a three-phase inverter is three legs ([[pe-08|three-phase]]); a cascaded multilevel converter is many H-bridges in series.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing a bridge',
      blocks: [
        { kind: 'prose', text: `**Rate the switches.** Voltage: $V_{dc}$ plus overshoot, with margin (a 400 V link uses 600–650 V devices). Current: the peak load current plus ripple, and the RMS for conduction losses. Diodes must handle the reactive current and have fast, soft reverse recovery.

**Choose the dead time from the devices.** Long enough for the slowest turn-off at the highest temperature; short enough to keep distortion low. Compensate in software if the output must be accurate at low voltage.

**Bootstrap or isolated gate drives.** The upper switches' sources float with the leg midpoint; their drivers need floating supplies — a bootstrap capacitor charged when the lower switch conducts, or an isolated supply.

**DC-link capacitors.** They supply the switching ripple and, in single-phase systems, the large ripple at twice the output frequency, because the instantaneous output power pulsates at $2\\omega$ while the input is DC. Sizing for this 100 Hz ripple often dominates the capacitor bank.

**Filter design.** Corner a decade above the output frequency and a decade below the ripple frequency; damp the LC resonance (with resistance or active damping) so it does not ring.

**Protection.** Desaturation detection in each gate driver, fast overcurrent trip on the DC link, and a defined safe state (all switches off) on any fault.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What a two-level bridge cannot do',
      blocks: [
        { kind: 'prose', text: `**It cannot exceed its DC link.** The peak output is at most $V_{dc}$ in linear PWM; more requires overmodulation (distortion) or a higher link voltage.

**Its output is chopped, not sinusoidal.** Without filtering, motor windings and cables see full-voltage edges with steep $dv/dt$, stressing insulation, inducing bearing currents and radiating interference.

**Dead time distorts.** At low voltage and current, dead-time errors and device drops become comparable to the wanted output.

**Single-phase power pulsates.** A single-phase load draws power at twice the line frequency, which the DC side must absorb — large capacitors, or an active power-decoupling circuit.

**Two levels at high voltage are hard.** Every switch must block the full link voltage and switch it in one step. At medium voltage this demands series-connected devices or multilevel topologies ([[pe-08|multilevel converters]]).` },
      ],
    },
  ],

  quiz: [
    {
      id: 'p6q1', type: 'numeric',
      prompt: `A full-bridge inverter produces a square wave from a 300 V DC link. What is the RMS value of the fundamental, in volts?`,
      answer: 270.1, unit: 'V', tolerance: 0.01,
      solution: `$$V_{1,pk} = \\frac{4 \\times 300}{\\pi} = 382.0\\ \\text{V}, \\qquad V_{1,rms} = \\frac{382.0}{\\sqrt2} = 270.1\\ \\text{V}$$

Equivalently $0.9V_{dc}$. The square wave's total RMS is 300 V; the remaining 129 V RMS is harmonics.`,
      hint: `The fundamental of a square wave of amplitude V has peak $4V/\\pi$.`,
    },
    {
      id: 'p6q2', type: 'mcq',
      prompt: `Why does every switch in an inverter bridge have a diode in antiparallel?`,
      choices: [
        { text: `To protect it from reverse voltage during manufacturing`, why: 'The diode has a functional role in every switching cycle.' },
        { text: `So that an inductive load's current, which lags the voltage, has a path when the switch it was flowing through turns off — returning energy to the DC link`, correct: true, why: 'Correct. The current cannot stop instantly; it commutates to the opposite diode.' },
        { text: `To rectify the output`, why: 'The bridge is producing AC, not rectifying.' },
        { text: `To make the switches faster`, why: 'Diodes add reverse-recovery effects; they do not speed up switches.' },
      ],
      solution: `With an inductive load the current keeps flowing in its direction when a switch opens. In a leg, if the upper switch turns off while current flows out of the midpoint, the current transfers to the lower diode; if it flows in, to the upper diode. During those intervals energy flows back to the DC link. Without the diodes, the inductance would generate a destructive voltage spike at every switching event.`,
    },
    {
      id: 'p6q3', type: 'numeric',
      prompt: `An IGBT inverter leg on a 600 V link switches at 10 kHz with 2 µs dead time. What is the approximate average voltage error per leg, in volts?`,
      answer: 12, unit: 'V', tolerance: 0.01,
      solution: `$$\\Delta V \\approx V_{dc}t_df_s = 600 \\times 2\\times10^{-6} \\times 10^4 = 12\\ \\text{V}$$

Its sign opposes the current direction, so it distorts the output near every current zero crossing.`,
      hint: `$\\Delta V = V_{dc}t_df_s$.`,
    },
    {
      id: 'p6q4', type: 'mcq',
      prompt: `What does a pulse width of 120° per half-cycle achieve in a quasi-square-wave inverter?`,
      choices: [
        { text: `It doubles the fundamental`, why: 'Narrowing the pulse can only reduce the fundamental.' },
        { text: `It eliminates the third harmonic and all its odd multiples, because $\\sin(3 \\times 60°) = 0$`, correct: true, why: 'Correct. Each harmonic amplitude contains $\\sin(h\\sigma/2)$, which is zero for all triplens at σ = 120°.' },
        { text: `It eliminates all harmonics`, why: 'Only triplens vanish; the 5th, 7th, 11th… remain.' },
        { text: `It removes the need for dead time`, why: 'Dead time is needed whenever switches in a leg change state.' },
      ],
      solution: `The harmonic amplitudes of a quasi-square wave are $V_h \\propto \\sin(h\\sigma/2)/h$. With σ = 120°, $h\\sigma/2 = 60°h$, which is a multiple of 180° for every $h$ divisible by 3. The fundamental is reduced to $\\sin 60° = 0.866$ of the square wave's. The six-step waveform of three-phase inverters is the same idea.`,
    },
    {
      id: 'p6q5', type: 'mcq',
      prompt: `Compared with bipolar PWM, what does unipolar PWM do to the output ripple of a full bridge?`,
      choices: [
        { text: `It doubles the ripple frequency and quarters the maximum ripple current for the same filter inductor`, correct: true, why: 'Correct. The output steps between 0 and ±V_dc at 2f_s instead of between ±V_dc at f_s.' },
        { text: `It removes ripple entirely`, why: 'Ripple remains, at a higher frequency and smaller amplitude.' },
        { text: `It halves the fundamental`, why: 'Both schemes give the same fundamental for the same modulation index.' },
        { text: `It requires a DC output`, why: 'Both produce AC.' },
      ],
      solution: `In bipolar PWM both legs switch together, so the output jumps by $2V_{dc}$ at the switching frequency. In unipolar PWM each leg follows its own (opposite) reference; their switching instants interleave, the output takes three levels, steps by only $V_{dc}$, and the effective ripple frequency doubles. Since inductor ripple is proportional to step size divided by frequency, it falls by four: $V_{dc}/(8Lf_s)$ against $V_{dc}/(2Lf_s)$.`,
    },
  ],

  problems: [
    {
      id: 'p6p1', level: 1,
      statement: `An H-bridge drives a 24 V DC motor from a 36 V supply using PWM. What duty cycle gives +24 V average? How is reverse at −12 V obtained? Which switches conduct, and through which diodes does current flow during the off-intervals when the motor is running forward?`,
      solution: `**Forward, +24 V.** Switch the diagonal pair (upper-left, lower-right) with duty cycle $D = 24/36 = 0.667$, holding the other pair off (unipolar-style) — or, with bipolar switching, use $D$ such that $(2D - 1) \\times 36 = 24$, i.e. $D = 0.833$.

**Reverse, −12 V.** Use the opposite diagonal (upper-right, lower-left) with $D = 12/36 = 0.333$ (unipolar), or bipolar $D = 0.333$ on the original pair: $(2 \\times 0.333 - 1) \\times 36 = -12\\ \\text{V}$.

**Freewheeling.** In forward motoring with the upper-left and lower-right switches pulsing, when the upper-left switch turns off the motor current (still flowing left to right through the motor) continues through the lower-left switch's antiparallel diode (or the lower-left switch itself, if driven as a synchronous rectifier) and the lower-right switch: the motor terminals are effectively shorted, applying 0 V. The current decays slowly through the motor's inductance until the next on-pulse. This is exactly a buck converter's freewheeling interval.`,
      answer: `+24 V: diagonal pair at $D = 0.667$ (unipolar). −12 V: opposite diagonal at $D = 0.333$. During off-intervals the current freewheels through the lower devices, putting 0 V across the motor.`,
    },
    {
      id: 'p6p2', level: 2,
      statement: `A single-phase inverter delivers 3 kW at 230 V, 50 Hz, unity power factor, from a 400 V DC link. Show that the instantaneous output power pulsates at 100 Hz, and find the DC-link capacitance needed to keep the 100 Hz voltage ripple below 20 V peak-to-peak.`,
      solution: `**Instantaneous power.** With $v = \\sqrt2V\\sin\\omega t$ and $i = \\sqrt2I\\sin\\omega t$:

$$p = 2VI\\sin^2\\omega t = VI(1 - \\cos 2\\omega t)$$

It averages $P = VI = 3\\ \\text{kW}$ but swings between 0 and 6 kW at 100 Hz. The DC source supplies a steady 3 kW, so the capacitor supplies or absorbs the difference, $-P\\cos 2\\omega t$.

**Energy swing.** Integrating $P\\cos 2\\omega t$ over the quarter-period from its zero to its next zero gives the energy the capacitor must exchange:

$$\\Delta E = \\frac{P}{\\omega} = \\frac{3000}{2\\pi \\times 50} = 9.55\\ \\text{J}$$

**Capacitance.** $\\Delta E = C V_{dc}\\Delta V$ (for small ripple):

$$C = \\frac{\\Delta E}{V_{dc}\\Delta V} = \\frac{9.55}{400 \\times 20} = 1.19\\ \\text{mF}$$

About 1200 µF at 450 V — a large, heavy and lifetime-limiting component. This is why single-phase inverters are physically dominated by their DC-link capacitors, and why three-phase systems, whose total instantaneous power is constant, need far less.`,
      answer: `$p = P(1 - \\cos 2\\omega t)$; energy swing $P/\\omega = 9.55\\ \\text{J}$; about 1.2 mF for 20 V peak-to-peak ripple.`,
    },
    {
      id: 'p6p3', level: 3,
      statement: `A motor drive inverter on a 560 V link uses 2 µs dead time at 8 kHz. At low speed the motor needs only 25 V (fundamental RMS, line-to-line) at 5 Hz. Estimate the dead-time error relative to the wanted voltage and explain the resulting problems. Describe how drives compensate.`,
      solution: `**Error per leg:** $\\Delta V = 560 \\times 2\\times10^{-6} \\times 8000 = 9.0\\ \\text{V}$, a square wave of amplitude 9 V following the sign of each phase current.

**Line-to-line**, the difference of two legs' errors forms a six-step-like waveform. Its fundamental, by the square-wave result, has amplitude roughly $\\tfrac{4}{\\pi} \\times 9 \\times \\sqrt3 \\approx 20\\ \\text{V}$ peak line-to-line, i.e. about 14 V RMS.

**Wanted:** 25 V RMS. The dead time removes (or adds) roughly half of the wanted voltage.

**Problems.**

- The actual voltage is much lower than commanded: an open-loop V/f drive loses torque at low speed and may stall.
- The error is non-sinusoidal: 5th and 7th harmonic voltages at low frequency produce torque ripple at six times the output frequency (30 Hz here), felt as vibration.
- Near each current zero crossing the current "clamps" — it lingers near zero because the error flips sign with it.

**Compensation.**

1. **Feed-forward:** measure or estimate each phase current's sign and add $\\pm V_{dc}t_df_s$ to that leg's duty cycle.
2. **Measured voltage feedback:** measure the actual leg voltages and correct in closed loop.
3. **Current control:** a fast closed-loop current controller (vector control) treats the dead-time error as a disturbance and rejects it automatically, within its bandwidth.
4. **Shorter dead time:** faster devices (SiC, GaN) allow hundreds of nanoseconds instead of microseconds, shrinking the problem at its source.

This is why sensorless drives have their hardest job at low speed: the voltage that carries information about the motor is comparable to the voltage the inverter cannot place accurately.`,
      answer: `About 9 V per leg — on the order of 14 V RMS line-to-line against 25 V wanted. The drive loses voltage and torque, gains 6× torque ripple and current clamping. Compensate by feed-forward on current sign, voltage feedback, closed-loop current control or shorter dead time.`,
    },
  ],
}
