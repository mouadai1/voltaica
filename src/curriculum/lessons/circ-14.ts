import type { WrittenLesson } from './index'

export const circ14: WrittenLesson = {
  id: 'circ-14',
  story: 'A factory pays for the energy its machines turn into work and heat. Yet the cables feeding it carry far more current than that energy needs, and the utility sends a bill for that too. The extra is reactive power: energy that travels to the load and back a hundred times a second, doing nothing — except heating everything on the way.',
  sections: [
    {
      stage: 'history',
      title: 'Wattless current, and a unit called the var',
      blocks: [
        { kind: 'prose', text: `Engineers of the 1890s noticed that AC motors and lightly loaded transformers drew currents far larger than their power consumption justified. A wattmeter showed little power; an ammeter showed a large current. They called the excess **wattless current**: current in quadrature with the voltage, which produced no average power but still loaded generators, lines and transformers.

Steinmetz's complex method made the bookkeeping clean. Multiplying the voltage phasor by the conjugate of the current phasor gave a complex number whose real part was the average power and whose imaginary part measured the quadrature exchange. In 1930 the International Electrotechnical Commission adopted the **var** (volt-ampere reactive) as the unit of reactive power, following a proposal by the Romanian engineer Constantin Budeanu.

The definitions are exact for sinusoidal waveforms. For distorted waveforms, how to split power has been argued ever since: Budeanu (1927) and Fryze (1931) proposed different decompositions, and the debate shaped the modern standard, IEEE 1459, which defines the quantities used by today's power analysers.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why one number is not enough',
      blocks: [
        { kind: 'prose', text: `In DC, power is $VI$ and that is the end of it. In AC, the product of RMS voltage and RMS current overstates the power actually delivered whenever current and voltage are out of phase. Three different quantities matter to three different people:

- **Real (active) power $P$**, in watts: the average rate of energy transfer — what the customer converts into work and heat, and what the energy meter counts.
- **Reactive power $Q$**, in vars: the amplitude of the energy that sloshes back and forth between source and the load's magnetic and electric fields.
- **Apparent power $S$**, in volt-amperes: the product $V_{\\text{rms}}I_{\\text{rms}}$, which sets the current and therefore the size of every cable, transformer and generator.

Equipment is rated in kVA, not kW, because its heating depends on current regardless of whether that current delivers energy. A transformer rated 1000 kVA supplies 1000 kW only at unity power factor.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Splitting the instantaneous power',
      blocks: [
        { kind: 'prose', text: `Take $v = \\sqrt2 V\\cos\\omega t$ and $i = \\sqrt2 I\\cos(\\omega t - \\phi)$. Their product, using trigonometric identities, splits into two parts:

$$p(t) = \\underbrace{VI\\cos\\phi\\,(1 + \\cos 2\\omega t)}_{\\text{always}\\ \\ge 0} + \\underbrace{VI\\sin\\phi\\,\\sin 2\\omega t}_{\\text{averages to zero}}$$

The first part pulses between zero and $2VI\\cos\\phi$ at twice the supply frequency, never negative: energy flowing one way only, into the load. Its average is $P = VI\\cos\\phi$.

The second part swings symmetrically positive and negative at twice the frequency: energy flowing into the load for a quarter cycle and back out the next. It delivers nothing on average. Its amplitude is $Q = VI\\sin\\phi$.

So reactive power is not "power that is used differently". It is the size of an energy exchange that nets to zero — but which requires current to flow, and that current heats every conductor along the way.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A barge, a horse and a towpath',
      blocks: [
        { kind: 'prose', text: `A horse on a towpath pulls a barge along a canal with a rope at an angle. Only the component of the pull along the canal moves the barge: that is the real power. The sideways component does no useful work; it is a pull the horse must still exert and the rope must still carry: that is the reactive part. The total tension in the rope is the apparent power. The more sideways the rope, the more tension for the same progress — and the stronger the rope must be.

In a circuit, the "rope" is every cable and transformer between source and load. Reactive current is the sideways pull: it does no net work but it occupies capacity and causes $I^2R$ losses.` },
        { kind: 'sim', sim: 'phasor-lab', title: 'P, Q and S on the bench', caption: 'The readouts give P, Q and S for the load you set. The power waveform on the right is p(t); the dashed line is its average, P.', task: 'Set R = 8 Ω and X = +6 Ω: P = 4.23 kW, Q = 3.17 kvar, S = 5.29 kVA, power factor 0.8. Watch p(t) dip below zero each half-cycle — the reactive exchange. Now make X = 0: p(t) never goes negative, and S = P. Finally set R = 1 Ω and X = 30 Ω: nearly all of the current is reactive. The current is about 7.7 A, but P is under 60 W.' },
      ],
    },
    {
      stage: 'physics',
      title: 'Where the reactive energy lives',
      blocks: [
        { kind: 'prose', text: `Reactive power corresponds to energy stored in fields. An inductor stores $\\tfrac12 Li^2$ in its magnetic field; twice per cycle this rises from zero to a maximum and returns to zero, the energy flowing in from the source and back out. A capacitor does the same with $\\tfrac12 Cv^2$ in its electric field, but a quarter cycle out of step: when the inductor is absorbing energy, the capacitor is releasing it.

By convention, inductive loads **absorb** reactive power ($Q > 0$) and capacitive loads **supply** it ($Q < 0$). Put them side by side and their exchanges partly cancel locally: the capacitor gives the inductor the energy it needs and takes it back, and the source no longer has to. That is the principle of [[circ-15|power-factor compensation]].

**Conservation.** In any network, the sum of complex power absorbed by all elements equals the sum supplied by all sources — real and reactive parts separately (a consequence of Tellegen's theorem). Reactive power can therefore be tracked through a network like real power: where it is consumed, where it is produced, and what it costs in current along the way.

**Why it matters for voltage.** Across the mostly inductive impedance of transmission lines, the voltage drop depends strongly on reactive flow: $\\Delta V \\approx (RP + XQ)/V$ with $X \\gg R$. Controlling reactive power is how transmission voltages are controlled.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Complex power',
      blocks: [
        { kind: 'equation',
          tex: 'S = \\underline{V}\\,\\underline{I}^{*} = P + jQ',
          name: 'Complex power',
          meaning: `The voltage phasor times the conjugate of the current phasor (both RMS). The conjugate makes the angle of $S$ equal to $\\phi = \\theta_V - \\theta_I$, the impedance angle. Its real part is real power; its imaginary part is reactive power. Using the conjugate is a convention that makes inductive loads absorb positive $Q$.`,
          symbols: [
            { sym: 'S', desc: 'complex power', unit: 'VA' },
            { sym: 'P', desc: 'real (active) power', unit: 'W' },
            { sym: 'Q', desc: 'reactive power', unit: 'var' },
          ] },
        { kind: 'equation',
          tex: 'P = VI\\cos\\phi, \\quad Q = VI\\sin\\phi, \\quad |S| = VI = \\sqrt{P^2 + Q^2}',
          name: 'The power triangle',
          meaning: `Real, reactive and apparent power form a right-angled triangle with angle $\\phi$. The power factor is $\\cos\\phi = P/|S|$: the fraction of the apparent power that is real.`,
          symbols: [{ sym: '\\phi', desc: 'angle between voltage and current', unit: '°' }] },
        { kind: 'equation',
          tex: 'S = I^2 Z = I^2R + jI^2X, \\qquad S = \\frac{V^2}{Z^*}',
          name: 'Power from impedance',
          meaning: `For an impedance, real power is $I^2R$ (dissipated in the resistance) and reactive power is $I^2X$ (exchanged with the reactance). Equivalent forms in terms of voltage use the conjugate of the impedance.`,
          symbols: [] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'The bench load, all three ways',
      blocks: [
        { kind: 'example',
          title: 'R = 8 Ω, X = 6 Ω on 230 V',
          given: `$230\\angle0°$ V across $Z = 8 + j6 = 10\\angle36.87°\\ \\Omega$. From [[circ-12|the phasor lesson]], $\\underline{I} = 23\\angle{-36.87°}$ A.`,
          find: `$S$, $P$, $Q$ and the power factor, by three routes.`,
          steps: [
            { text: `**From $\\underline{V}\\,\\underline{I}^*$:**`, tex: 'S = 230\\times23\\angle36.87° = 5290\\angle36.87° = 4232 + j3174\\ \\mathrm{VA}' },
            { text: `**From $I^2Z$:**`, tex: '23^2\\times(8 + j6) = 529\\times8 + j529\\times6 = 4232 + j3174' },
            { text: `**From the triangle:**`, tex: 'P = 5290\\cos36.87° = 4232\\ \\mathrm{W}, \\quad Q = 5290\\sin36.87° = 3174\\ \\mathrm{var}' },
          ],
          answer: `$S = 5.29$ kVA, $P = 4.23$ kW, $Q = 3.17$ kvar lagging; power factor $0.80$.`,
          check: `All three routes agree, as they must. Note that the supply must carry 23 A to deliver 4.23 kW; at unity power factor 18.4 A would do. The extra 25 % current costs $1.25^2 - 1 = 56$ % more loss in every conductor upstream.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Who produces and who consumes vars',
      blocks: [
        { kind: 'prose', text: `**Consumers of reactive power:** induction motors (their magnetising current), transformers (magnetising and leakage), fluorescent lamps with magnetic ballasts, overhead lines when heavily loaded, arc furnaces.

**Producers:** capacitor banks, underground cables and lightly loaded overhead lines (their shunt capacitance), synchronous generators and motors when over-excited, static var compensators and STATCOMs, and modern inverters, which can be set to produce or absorb vars on command.

**Billing.** Industrial tariffs commonly include a charge for reactive energy (kvarh) drawn above a set fraction of active energy, or a penalty when monthly power factor falls below a threshold (typical thresholds are around 0.9 to 0.95). The charge reflects the network capacity and losses the reactive current causes.

**Grid operation.** Transmission operators schedule reactive power to keep voltages within limits, and grid codes require generators — including wind and solar plants — to provide reactive capability.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Measuring and rating',
      blocks: [
        { kind: 'prose', text: `**Rate in kVA, sign in kW.** Transformers, generators, cables and inverters are limited by current, so by $S$. The energy bill is in kWh. Contracts for reactive energy are in kvarh. Mixing these up in a specification is a common and expensive mistake.

**Measure with an analyser.** Real power requires the product of instantaneous voltage and current; a voltmeter and ammeter alone give only $S$. Power analysers sample both and compute $P$, $Q$, $S$ and power factor, including with harmonics.

**Sign conventions.** "Lagging" and "leading" refer to current relative to voltage. Generator and load conventions differ in sign: a generator "producing vars" and a load "absorbing vars" can be the same physical flow described from opposite ends. Always state the convention.

**Inverter capability.** An inverter rated 10 kVA that exports 10 kW cannot also provide vars without curtailing real power. Grid-support functions are specified as a capability curve in the P–Q plane, and inverters are often oversized to meet reactive requirements at full output.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'When the waveform is not a sinusoid',
      blocks: [
        { kind: 'prose', text: `**The triangle breaks down with harmonics.** With a sinusoidal voltage and a distorted current, only the fundamental component of current contributes to $P$ (and to the fundamental $Q$). The harmonics increase the RMS current, and hence $S$, without contributing to either. Then $S^2 > P^2 + Q_1^2$; the remainder is often called **distortion power**. Problem 3 quantifies it.

**Power factor splits in two.** True power factor $P/S$ becomes the product of the **displacement** power factor ($\\cos\\phi_1$, from the fundamental angle) and the **distortion** factor ($I_1/I_{\\text{rms}}$). Capacitors fix the first and do nothing for the second.

**Contested definitions.** For non-sinusoidal and unbalanced conditions, different power theories give different "reactive" quantities, with different physical meanings. IEEE 1459 defines a consistent set for measurement; for compensation design, the instantaneous-power theories used in active filters take yet another view.

**Unbalanced three-phase systems** need further care: the sum of per-phase apparent powers is not the same as the system's apparent power. See [[circ-16|three-phase systems]].` },
      ],
    },
  ],

  quiz: [
    {
      id: 'c14q1', type: 'numeric',
      prompt: `A load draws 8 kW and 6 kvar. What is its apparent power?`,
      answer: 10, unit: 'kVA', tolerance: 0.01,
      solution: `$|S| = \\sqrt{8^2 + 6^2} = 10$ kVA, with power factor $8/10 = 0.8$.`,
      hint: `Pythagoras on the power triangle.`,
    },
    {
      id: 'c14q2', type: 'mcq',
      prompt: `Over one full cycle, how much net energy does an ideal inductor take from the supply?`,
      choices: [
        { text: `$\\tfrac12 LI_m^2$`, why: 'That is the peak stored energy, which it returns.' },
        { text: `Zero`, correct: true, why: 'Correct. It absorbs energy for a quarter cycle and returns it the next.' },
        { text: `$I^2X_L$ times the period`, why: 'That would treat reactive power as dissipated.' },
        { text: `It depends on frequency`, why: 'The net is zero at any frequency.' },
      ],
      solution: `An ideal inductor stores energy as current rises and returns it as current falls. Over a cycle the net is zero: no average power. But the exchange requires current, which flows through the source and every conductor, causing real losses there. Reactive power measures the size of that exchange.`,
    },
    {
      id: 'c14q3', type: 'mcq',
      prompt: `Why are transformers rated in kVA rather than kW?`,
      choices: [
        { text: `Because transformers only carry reactive power`, why: 'They carry both.' },
        { text: `Because their heating depends on current (and voltage), whatever the power factor of the load`, correct: true, why: 'Correct.' },
        { text: `It is a historical convention with no technical basis`, why: 'There is a clear technical reason.' },
        { text: `Because kVA is always smaller than kW`, why: 'kVA is always greater than or equal to kW.' },
      ],
      solution: `Copper losses depend on current; core losses depend on voltage. Neither depends on whether the load's current is in phase with the voltage. A transformer at full current is at full heating whether it delivers 1000 kW at unity power factor or 600 kW at 0.6. Rating in kVA states the real limit.`,
    },
    {
      id: 'c14q4', type: 'mcq',
      prompt: `A capacitor bank of 50 kvar and an induction motor absorbing 80 kvar are connected at the same busbar. How much reactive power does the supply provide for them?`,
      choices: [
        { text: `130 kvar`, why: 'The capacitor supplies vars; it does not absorb them.' },
        { text: `30 kvar`, correct: true, why: 'Correct. Reactive power is conserved: the capacitor supplies 50 of the motor’s 80.' },
        { text: `80 kvar`, why: 'The capacitor offsets part of it.' },
        { text: `0 kvar`, why: 'Only if the capacitor matched the motor’s 80 kvar.' },
      ],
      solution: `Complex power is conserved. The motor absorbs 80 kvar; the capacitor supplies 50 kvar. The supply provides the remaining 30 kvar. The capacitor and the motor exchange reactive energy locally, and the upstream network no longer carries that part of the current.`,
    },
    {
      id: 'c14q5', type: 'mcq',
      prompt: `For $S = \\underline{V}\\,\\underline{I}^*$, why is the current conjugated?`,
      choices: [
        { text: `So that the angle of $S$ is $\\theta_V - \\theta_I$, the phase difference, making inductive loads absorb positive $Q$`, correct: true, why: 'Correct.' },
        { text: `To make the result real`, why: '$S$ is generally complex.' },
        { text: `Because current is negative`, why: 'No.' },
        { text: `It is arbitrary and has no effect`, why: 'Without the conjugate, the angle would be $\\theta_V + \\theta_I$, which depends on the reference and has no physical meaning.' },
      ],
      solution: `Average power depends on the phase *difference* between voltage and current. $\\underline{V}\\,\\underline{I}^*$ has angle $\\theta_V - \\theta_I$, which is independent of the reference angle and equals the load's impedance angle. Without the conjugate, $\\underline{V}\\,\\underline{I}$ would have angle $\\theta_V + \\theta_I$, which changes if you choose a different time reference — physically meaningless.`,
    },
  ],

  problems: [
    {
      id: 'c14p1', level: 1,
      statement: `A single-phase motor on 230 V draws 12 A with the current lagging by 32°. Find $P$, $Q$, $S$ and the power factor.`,
      solution: `$S = 230 \\times 12 = 2760$ VA.

$P = 2760\\cos32° = 2341$ W. $Q = 2760\\sin32° = 1463$ var (absorbed, lagging).

Power factor $\\cos32° = 0.848$ lagging.`,
      answer: `$S = 2.76$ kVA, $P = 2.34$ kW, $Q = 1.46$ kvar, PF 0.85 lagging.`,
    },
    {
      id: 'c14p2', level: 2,
      statement: `A 230 V single-phase distribution board supplies: a motor (10 kW, PF 0.8 lagging), a heater (5 kW), and a 4 kvar capacitor. Find the total $P$, $Q$, $S$, power factor and supply current. Compare with the current if the capacitor were removed.`,
      solution: `**Motor:** $P = 10$ kW; $S = 12.5$ kVA; $Q = \\sqrt{12.5^2 - 10^2} = 7.5$ kvar absorbed.

**Heater:** $P = 5$ kW, $Q = 0$.

**Capacitor:** $P = 0$, $Q = -4$ kvar (supplied).

**Totals** (complex power is conserved, so real and reactive parts add separately):

$P = 15$ kW, $Q = 7.5 - 4 = 3.5$ kvar, $S = \\sqrt{15^2 + 3.5^2} = 15.4$ kVA, PF $= 15/15.4 = 0.974$ lagging.

Supply current $= 15\\,400/230 = 67.0$ A.

**Without the capacitor:** $Q = 7.5$ kvar, $S = 16.8$ kVA, PF 0.894, current 72.9 A.

The capacitor cuts the supply current by 5.9 A (8 %) and the losses upstream by about 15 %, while the motor and heater are unaffected. Note that apparent powers do **not** add: $12.5 + 5 = 17.5$ kVA is wrong, because the loads' currents are not in phase.`,
      answer: `$P = 15$ kW, $Q = 3.5$ kvar, $S = 15.4$ kVA, PF 0.97, 67 A. Without the capacitor: 16.8 kVA, PF 0.89, 72.9 A.`,
    },
    {
      id: 'c14p3', level: 3,
      statement: `A rectifier-fed load on a sinusoidal 230 V supply draws a current with RMS harmonic components $I_1 = 10$ A (lagging by 11.5°), $I_3 = 7$ A, $I_5 = 4$ A, $I_7 = 2$ A.

Find $P$, the fundamental reactive power $Q_1$, the apparent power $S$, the true power factor, the displacement power factor, the distortion factor and the distortion power. A contractor proposes a capacitor to raise the power factor to 0.95. Will it work?`,
      solution: `**RMS current:** $\\sqrt{10^2 + 7^2 + 4^2 + 2^2} = \\sqrt{169} = 13.0$ A.

**Real power.** With a sinusoidal voltage, only the fundamental current contributes (harmonic currents multiply a voltage with no harmonics, averaging to zero):

$$P = 230 \\times 10 \\times \\cos11.5° = 2254\\ \\text{W}$$

**Fundamental reactive power:** $Q_1 = 230 \\times 10 \\times \\sin11.5° = 459$ var.

**Apparent power:** $S = 230 \\times 13.0 = 2990$ VA.

**True power factor:** $P/S = 2254/2990 = 0.754$.

**Displacement power factor:** $\\cos11.5° = 0.980$.

**Distortion factor:** $I_1/I_{\\text{rms}} = 10/13 = 0.769$. Check: $0.980 \\times 0.769 = 0.754$ ✓.

**Distortion power:** $D = \\sqrt{S^2 - P^2 - Q_1^2} = \\sqrt{8\\,940\\,100 - 5\\,080\\,516 - 210\\,681} = \\sqrt{3\\,648\\,903} \\approx 1910$ VA.

**Will a capacitor work?** No. A capacitor can cancel only the 459 var of fundamental reactive power. Even if it did so perfectly, the power factor could rise only to the distortion factor, 0.769 — nowhere near 0.95. Worse:

- the capacitor's impedance falls with frequency, so it attracts harmonic current from the network and may resonate with the supply inductance ([[circ-10|RLC resonance]]), making distortion worse;
- if the load's displacement is already near unity, adding capacitance can push it leading.

**What does work.** Reduce the harmonic currents at their source: a rectifier with a power-factor-correction (PFC) front end, which draws near-sinusoidal current; DC or AC line reactors, which smooth the current pulses (often raising the distortion factor to 0.9 or more); passive tuned filters at the dominant harmonics; or an active filter.

**The lesson.** "Low power factor" has two very different causes. Diagnose which one — measure displacement and distortion separately — before choosing the remedy.`,
      answer: `$I_{\\text{rms}} = 13$ A; $P = 2.25$ kW; $Q_1 = 0.46$ kvar; $S = 2.99$ kVA; true PF 0.75 = displacement 0.98 × distortion 0.77; $D \\approx 1.9$ kVA. A capacitor cannot exceed PF 0.77 and risks harmonic resonance; reduce harmonics instead (PFC front end, reactors, filters).`,
    },
  ],
}
