import type { WrittenLesson } from './index'

export const circ13: WrittenLesson = {
  id: 'circ-13',
  story: 'With phasors in hand, every technique from the DC lessons comes back \u2014 dividers, Thévenin, nodal analysis \u2014 now with complex numbers. And something new falls out for free: change the frequency, and the same circuit tells you how it filters, tunes and responds.',
  sections: [
    {
      stage: 'history',
      title: 'Heaviside names it; Bode draws it',
      blocks: [
        { kind: 'prose', text: `Oliver Heaviside, a self-taught telegraph engineer with a genius for compact notation, coined the word **impedance** in 1886 for the total opposition a circuit offers to alternating current, and **admittance** soon after for its reciprocal. He also introduced inductance as a quantity in its own right, and showed in the 1880s that adding inductance to telephone lines would reduce distortion \u2014 an idea that, put into practice as "loading coils" around 1900, made long-distance telephony possible.

With Steinmetz's and Kennelly's complex method of 1893, impedance became a complex number, and AC network analysis became DC network analysis with complex arithmetic.

The idea of analysing a circuit across a whole range of frequencies matured with telephony and radio. In the 1930s Hendrik Bode at Bell Laboratories developed the logarithmic plots of gain and phase against frequency that bear his name, and showed how gain and phase are linked in physical systems. Bode plots remain the standard way to describe filters, amplifiers and control loops.` },
      ],
    },
    {
      stage: 'need',
      title: 'What impedance unlocks',
      blocks: [
        { kind: 'prose', text: `[[circ-12|Phasors]] turned each element's law into $\\underline{V} = Z\\underline{I}$. That single change means the whole of School II applies to AC without new theory:

- series and parallel combination of impedances;
- voltage and current dividers;
- nodal and mesh analysis with complex matrices;
- Thévenin and Norton equivalents with complex impedances;
- superposition, including one frequency at a time.

And because $Z$ depends on frequency, solving a circuit symbolically gives its **frequency response**: how its behaviour changes from low to high frequency. That is the basis of filters, of harmonic analysis, of control-loop design, and of the impedance-based methods used to locate faults and characterise batteries and transformers.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Resistance and reactance together',
      blocks: [
        { kind: 'prose', text: `An impedance is a complex number $Z = R + jX$. Its real part, the **resistance**, dissipates energy. Its imaginary part, the **reactance**, stores and returns it: positive for inductive, negative for capacitive. Its magnitude is the ratio of RMS voltage to RMS current; its angle is how far the current lags the voltage.

Its reciprocal, the **admittance** $Y = 1/Z = G + jB$, splits into conductance $G$ and susceptance $B$. Admittances add in parallel, as conductances do.

Two practical rules:

- In **series**, impedances add. Use rectangular form: add real and imaginary parts separately.
- In **parallel**, admittances add. Or, for two branches, product over sum — in complex arithmetic.

Note that the resistance of a parallel combination is **not** simply the parallel resistances, nor its reactance the parallel reactances. A resistor in parallel with an inductor, converted to an equivalent series form, has a series resistance and a series reactance that both depend on frequency.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Frequency as a dial',
      blocks: [
        { kind: 'prose', text: `Turn the frequency down towards DC: inductors become wires, capacitors become gaps. Turn it up: inductors become gaps, capacitors become wires. Every RLC circuit therefore has a low-frequency personality and a high-frequency personality, and the transition between them happens around frequencies where reactances become comparable to resistances.

**A first-order RC low-pass filter.** A series resistor feeding a capacitor to ground, output across the capacitor. At low frequency, the capacitor is open: output equals input. At high frequency, it shorts the output: output falls away, by half for every doubling of frequency once well above the **corner frequency** $f_c = 1/(2\\pi RC)$. At the corner, the output is $1/\\sqrt2$ of the input (−3 dB) and lags by 45°. Swap the resistor and capacitor and you have a high-pass filter.

The same reasoning, applied to a [[circ-10|series RLC circuit]], gives a band-pass: low at both extremes, peaking at resonance.` },
        { kind: 'sim', sim: 'phasor-lab', title: 'Impedance angle and current', caption: 'Change R and X and read the current and angle: the load\u2019s impedance, seen by the supply.', task: 'Keep |Z| fixed at 10 \u03a9 and walk around the impedance circle: (10, 0), (8, 6), (6, 8), (0, 10). The current magnitude stays at 23 A throughout, while the angle swings from 0\u00b0 to 90\u00b0 and the real power falls from 5.3 kW to zero. Impedance magnitude sets how much current flows; impedance angle sets how much of it does useful work.' },
      ],
    },
    {
      stage: 'physics',
      title: 'Frequency response and the decibel',
      blocks: [
        { kind: 'prose', text: `Write the ratio of output to input phasor as a function of frequency, $H(j\\omega)$. Its magnitude says how much each frequency is scaled; its angle, how much it is delayed. Plotted on logarithmic axes \u2014 magnitude in decibels, $20\\log_{10}|H|$, against log frequency \u2014 the curves become nearly straight lines with slopes of multiples of 20 dB per decade. Each energy-storing element contributes at most 20 dB per decade of slope and 90° of phase. This is why filter "order" (the number of reactive elements) sets the steepness of cut-off.

The decibel is a logarithmic power ratio: $10\\log_{10}(P_2/P_1)$, or $20\\log_{10}$ of a voltage ratio. −3 dB is half power; −20 dB is a tenth of the voltage; −40 dB a hundredth.

**Physical link between gain and phase.** For the ordinary circuits engineers build (minimum-phase systems), the phase is fixed by the slope of the magnitude curve: a 20 dB/decade fall comes with about 90° of lag. Bode showed this precisely. It matters greatly in feedback design, where phase lag limits how much gain can be used before a loop oscillates.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Impedance rules',
      blocks: [
        { kind: 'equation',
          tex: 'Z = R + jX = |Z|\\angle\\phi, \\qquad |Z| = \\sqrt{R^2 + X^2},\\quad \\phi = \\arctan\\frac{X}{R}',
          name: 'Impedance',
          meaning: `The complex ratio of voltage phasor to current phasor. Its magnitude gives the RMS current for a given RMS voltage; its angle gives the phase lag of the current. Positive angle: inductive; negative: capacitive.`,
          symbols: [
            { sym: 'R', desc: 'resistance', unit: '\u03a9' },
            { sym: 'X', desc: 'reactance', unit: '\u03a9' },
          ] },
        { kind: 'equation',
          tex: 'Z_s = \\sum Z_k, \\qquad Y_p = \\sum Y_k, \\quad Y = \\frac{1}{Z} = G + jB',
          name: 'Series and parallel',
          meaning: `Impedances add in series; admittances add in parallel. Exactly the DC rules, with complex numbers.`,
          symbols: [
            { sym: 'Y', desc: 'admittance', unit: 'S' },
            { sym: 'B', desc: 'susceptance', unit: 'S' },
          ] },
        { kind: 'derivation',
          title: 'The RC low-pass filter',
          steps: [
            { tex: 'H(j\\omega) = \\frac{\\underline{V}_o}{\\underline{V}_i} = \\frac{1/j\\omega C}{R + 1/j\\omega C} = \\frac{1}{1 + j\\omega RC}', why: 'A voltage divider with impedances: output across the capacitor.' },
            { tex: '|H| = \\frac{1}{\\sqrt{1 + (\\omega RC)^2}}, \\qquad \\angle H = -\\arctan(\\omega RC)', why: 'Magnitude and angle of a complex fraction.' },
            { tex: '\\omega_c = \\frac{1}{RC}: \\quad |H| = \\tfrac{1}{\\sqrt2},\\ \\angle H = -45°', why: 'At the corner frequency the real and imaginary parts of the denominator are equal.' },
            { tex: '\\omega \\gg \\omega_c: \\quad |H| \\approx \\frac{\\omega_c}{\\omega}', why: 'Well above the corner, the magnitude falls in proportion to frequency: \u221220 dB per decade.' },
          ],
          result: `A complete description of the filter at every frequency, from one divider formula. The corner frequency $1/(2\\pi RC)$ is the same time constant as in [[circ-09|the RC transient]], now seen in the frequency domain: a circuit that responds slowly to steps also attenuates fast signals.` },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Solving a series\u2013parallel AC circuit',
      blocks: [
        { kind: 'example',
          title: 'A load behind a feeder',
          given: `A $230\\angle0°$ V, 50 Hz source supplies, through a feeder of $0.5 + j1.0\\ \\Omega$, a load consisting of $20\\ \\Omega$ in parallel with an inductive reactance of $j20\\ \\Omega$.`,
          find: `The load impedance, the current, and the load voltage.`,
          steps: [
            { text: `**Load impedance**, product over sum:`, tex: 'Z_L = \\frac{20\\times j20}{20 + j20} = \\frac{j400}{28.28\\angle45°} = 14.14\\angle45° = 10 + j10\\ \\Omega' },
            { text: `**Total impedance:**`, tex: 'Z = 10.5 + j11 = 15.21\\angle46.3°\\ \\Omega' },
            { text: `**Current:**`, tex: '\\underline{I} = \\frac{230}{15.21\\angle46.3°} = 15.12\\angle{-46.3°}\\ \\mathrm{A}' },
            { text: `**Load voltage:**`, tex: '\\underline{V}_L = \\underline{I}Z_L = 15.12\\angle{-46.3°}\\times14.14\\angle45° = 213.8\\angle{-1.3°}\\ \\mathrm{V}' },
          ],
          answer: `$Z_L = 10 + j10\\ \\Omega$; the current is 15.1 A lagging by 46.3\u00b0; the load receives 213.8 V, 7 % below the source.`,
          check: `The drop across the feeder is $15.12 \\times |0.5 + j1.0| = 16.9$ V, yet the load voltage is 16.2 V lower than the source \u2014 the drops do not add arithmetically because they are at different angles. A useful approximation for feeders, $\\Delta V \\approx (RP + XQ)/V$, is developed in Problem 3.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Impedance everywhere',
      blocks: [
        { kind: 'prose', text: `**Filters.** Anti-aliasing filters before ADCs, EMI filters at converter inputs, LC output filters of inverters, tuned harmonic filters in substations.

**Power-system modelling.** Lines, cables, transformers and machines are represented by impedances; the network is a matrix of admittances ([[circ-04|nodal analysis]] with complex numbers).

**Distance protection.** A relay at one end of a line divides voltage by current to measure the apparent impedance to the fault. Since line impedance is proportional to length, the impedance locates the fault, and the relay trips if it falls inside its protected zone.

**Impedance spectroscopy.** Batteries, fuel cells, insulation and corrosion processes are characterised by measuring impedance across frequency: different physical processes dominate at different frequencies.

**Sweep frequency response analysis (SFRA).** Comparing a transformer's impedance-versus-frequency signature before and after a fault or transport reveals winding movement.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Practical rules',
      blocks: [
        { kind: 'prose', text: `**X/R ratio.** Networks are characterised by the ratio of reactance to resistance. Transmission is strongly inductive (X/R of 10 or more), so voltage there is controlled mainly by reactive power. Low-voltage distribution has X/R near or below 1, so active power has a comparable or larger effect on voltage. This decides how distributed generation affects voltage (Problem 3).

**Frequency dependence.** An impedance measured or quoted at 50 Hz is different at harmonics: reactance scales with frequency, and resistance rises with skin effect. Use the right value for the right frequency.

**Parasitics.** At high frequency a resistor has inductance, a capacitor has inductance, an inductor has capacitance. Above their self-resonant frequencies they behave as the opposite component. EMC filtering is mostly a battle with parasitics.

**Measure the angle.** A clamp meter gives magnitude only. To know impedance, power factor or direction of power flow, measure the angle too: power analysers and relays do.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Limits of the impedance picture',
      blocks: [
        { kind: 'prose', text: `**Linear, steady-state, single frequency** \u2014 the same limits as phasors.

**Non-linear loads have no impedance.** A rectifier or constant-power load draws current that is not proportional to voltage; describing it by an impedance is valid only at one operating point.

**Distributed elements.** Long lines must be modelled with distributed parameters (or equivalent π-sections); their input impedance varies with frequency in a way lumped models miss.

**Converters are controlled.** An inverter's apparent impedance is set by its control loops and can even be negative over some frequency ranges, which can destabilise the network. Impedance-based stability analysis of converter-dominated grids is an active field.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'c13q1', type: 'numeric',
      prompt: `A 30 \u03a9 resistor is in series with an inductive reactance of 40 \u03a9. What is the magnitude of the impedance?`,
      answer: 50, unit: '\u03a9', tolerance: 0.01,
      solution: `$|Z| = \\sqrt{30^2 + 40^2} = 50\\ \\Omega$, at an angle of $53.1°$. On 230 V it draws 4.6 A.`,
      hint: `Pythagoras on resistance and reactance.`,
    },
    {
      id: 'c13q2', type: 'mcq',
      prompt: `At what frequency is the output of an RC low-pass filter with $R = 10\\ \\text{k}\\Omega$ and $C = 15.9$ nF down by 3 dB?`,
      choices: [
        { text: `About 1 kHz`, correct: true, why: 'Correct. $1/(2\\pi \\times 10^4 \\times 15.9\\times10^{-9}) = 1.0$ kHz.' },
        { text: `About 6.3 kHz`, why: 'That is $1/(RC)$ in rad/s converted wrongly.' },
        { text: `About 159 Hz`, why: 'Check the arithmetic.' },
        { text: `About 10 kHz`, why: 'That is ten times too high.' },
      ],
      solution: `$f_c = 1/(2\\pi RC) = 1/(2\\pi \\times 1.59\\times10^{-4}) = 1000$ Hz. There the output is $1/\\sqrt2$ of the input and lags by 45\u00b0.`,
    },
    {
      id: 'c13q3', type: 'mcq',
      prompt: `How far below the input is the output of a first-order low-pass filter at ten times its corner frequency?`,
      choices: [
        { text: `\u22123 dB`, why: 'That is at the corner.' },
        { text: `About \u221220 dB (a tenth of the voltage)`, correct: true, why: 'Correct. First order falls at 20 dB per decade.' },
        { text: `\u221240 dB`, why: 'That is second order.' },
        { text: `\u221210 dB`, why: 'A decade above the corner gives about \u221220 dB.' },
      ],
      solution: `Well above the corner, $|H| \\approx f_c/f$: at $10f_c$, about 0.1, i.e. $-20$ dB (exactly $-20.04$ dB). Each reactive element contributes 20 dB per decade; a second-order filter would be at about $-40$ dB.`,
    },
    {
      id: 'c13q4', type: 'mcq',
      prompt: `A 20 \u03a9 resistor is in parallel with a reactance of $j20\\ \\Omega$. What is the equivalent series impedance?`,
      choices: [
        { text: `$20 + j20\\ \\Omega$`, why: 'That is the series combination, not the parallel one.' },
        { text: `$10 + j10\\ \\Omega$`, correct: true, why: 'Correct. Product over sum in complex arithmetic.' },
        { text: `$10\\ \\Omega$`, why: 'Parallel combination of complex impedances is not real.' },
        { text: `$14.1\\ \\Omega$ resistive`, why: 'The magnitude is 14.1 \u03a9 but it has a 45\u00b0 angle.' },
      ],
      solution: `$\\frac{20 \\times j20}{20 + j20} = \\frac{j400}{20(1 + j)} = \\frac{j20(1 - j)}{2} = 10 + j10\\ \\Omega$. Note that the equivalent series resistance (10 \u03a9) is not the 20 \u03a9 of the actual resistor: conversion between parallel and series forms mixes the two parts, and the result is valid only at this frequency.`,
    },
    {
      id: 'c13q5', type: 'mcq',
      prompt: `How does a distance protection relay locate a fault?`,
      choices: [
        { text: `By measuring the time for a pulse to return from the fault`, why: 'That is travelling-wave fault location, a different method.' },
        { text: `By computing the apparent impedance V/I at its location; line impedance is proportional to length`, correct: true, why: 'Correct.' },
        { text: `By measuring current only`, why: 'Current alone depends on source strength and fault resistance; impedance is needed.' },
        { text: `By comparing currents at both ends`, why: 'That is differential protection.' },
      ],
      solution: `During a fault, the voltage at the relay divided by the current flowing to the fault is approximately the impedance of the line between the relay and the fault. Since line impedance per kilometre is known, the relay estimates distance and trips if the fault lies within its zone. Fault resistance and infeed from the other end introduce errors, which relay characteristics are shaped to tolerate.`,
    },
  ],

  problems: [
    {
      id: 'c13p1', level: 1,
      statement: `A coil with resistance $12\\ \\Omega$ and inductance 50 mH is connected to 230 V, 50 Hz. Find its impedance, current, power factor and the power it dissipates.`,
      solution: `$X_L = 314.2 \\times 0.05 = 15.7\\ \\Omega$. $Z = 12 + j15.7 = 19.8\\angle52.6°\\ \\Omega$.

$I = 230/19.8 = 11.6$ A, lagging by 52.6\u00b0.

Power factor $\\cos 52.6° = 0.607$ lagging.

Power $= I^2R = 11.6^2 \\times 12 = 1.62$ kW. (Check: $VI\\cos\\phi = 230 \\times 11.6 \\times 0.607 = 1.62$ kW \u2713.)

Only the resistance dissipates power; the reactance limits the current but consumes no average power.`,
      answer: `$Z = 12 + j15.7 = 19.8\\angle52.6°\\ \\Omega$; 11.6 A; PF 0.61 lagging; 1.62 kW.`,
    },
    {
      id: 'c13p2', level: 2,
      statement: `A sensor signal sampled at 10 kS/s needs an anti-aliasing filter. Components above the Nyquist frequency (5 kHz) must be attenuated by at least 20 dB, while a 500 Hz signal must lose no more than 1 % in amplitude.

Can a first-order RC filter do both? If not, what order is needed, approximately?`,
      solution: `**First-order constraint at 500 Hz.** $|H| = 1/\\sqrt{1 + (f/f_c)^2} \\ge 0.99$ requires $(f/f_c)^2 \\le 0.0203$, so $f/f_c \\le 0.142$ and $f_c \\ge 3.5$ kHz.

**At 5 kHz with $f_c = 3.5$ kHz:** $|H| = 1/\\sqrt{1 + 2.04} = 0.57$, only $-4.8$ dB. Nowhere near 20 dB.

**For 20 dB at 5 kHz alone**, a first-order filter needs $f_c \\approx 500$ Hz \u2014 which would cut the 500 Hz signal by 3 dB (29 %). The two requirements are incompatible for first order: the passband edge (500 Hz) and the stop band (5 kHz) are only one decade apart, and a first-order roll-off is too gentle.

**Higher order.** An $n$th-order Butterworth filter has $|H| = 1/\\sqrt{1 + (f/f_c)^{2n}}$.

- 1 % passband at 500 Hz: $(500/f_c)^{2n} \\le 0.0203$.
- 20 dB at 5 kHz: $(5000/f_c)^{2n} \\ge 99$.

Dividing: $10^{2n} \\ge 99/0.0203 = 4877$, so $2n \\ge 3.69$, $n \\ge 1.85$. **Second order** is the minimum; choose $f_c$ between the limits: from the first, $f_c \\ge 500/0.0203^{1/4} = 1.33$ kHz; from the second, $f_c \\le 5000/99^{1/4} = 1.58$ kHz. Take $f_c \\approx 1.45$ kHz. Third order gives more margin.

**Alternatives.** Oversample (sample at 100 kS/s and filter digitally), which relaxes the analog filter enormously \u2014 the common modern solution.`,
      answer: `No: first order gives only ~5 dB at 5 kHz if it passes 500 Hz within 1 %. At least second order is needed (Butterworth $f_c \\approx 1.3$\u20131.6 kHz), or oversample and filter digitally.`,
    },
    {
      id: 'c13p3', level: 3,
      statement: `A rural LV feeder has impedance $0.30 + j0.20\\ \\Omega$ from the transformer to a house with a rooftop PV system. Midday voltage at the transformer is 245 V; the limit is 253 V (230 V + 10 %). The house load is negligible at midday.

Using $\\Delta V \\approx (RP + XQ)/V$, find the voltage at the house for 5 kW and 7 kW export at unity power factor. How much reactive power absorption would keep 7 kW within the limit, and is that a good solution? Derive the approximation first.`,
      solution: `**Derivation.** With sending voltage $\\underline{V}_s$ and receiving voltage $V_r\\angle0°$, current $\\underline{I}$ flows through $Z = R + jX$: $\\underline{V}_s = V_r + Z\\underline{I}$. With complex power at the receiving end $S = P + jQ = V_r\\underline{I}^*$, we have $\\underline{I} = (P - jQ)/V_r$, so

$$\\underline{V}_s - V_r = \\frac{(R + jX)(P - jQ)}{V_r} = \\frac{RP + XQ}{V_r} + j\\frac{XP - RQ}{V_r}$$

The imaginary part mostly changes the angle, not the magnitude, so to first order

$$|\\underline{V}_s| - V_r \\approx \\frac{RP + XQ}{V_r}$$

For a house **exporting**, $P$ and $Q$ flow towards the transformer, so the voltage *rises* towards the house by the same amount.

**5 kW export:** $\\Delta V \\approx 0.30 \\times 5000/245 = 6.1$ V \u2192 **251.1 V**. Within limit, barely.

**7 kW export:** $0.30 \\times 7000/245 = 8.6$ V \u2192 **253.6 V**. Over the limit; the inverter would trip on overvoltage, typically repeatedly through the day.

**Reactive absorption.** If the inverter absorbs reactive power $Q$ (operates at a leading-absorbing power factor), the rise is $(RP - XQ)/V$. To keep it at 8 V: $0.30 \\times 7000 - 0.20Q = 8 \\times 245$, so $2100 - 0.2Q = 1960$ and $Q = 700$ var. That is modest \u2014 here it works. But note what keeping the rise at, say, 6 V would cost: $Q = (2100 - 1470)/0.2 = 3.15$ kvar, a power factor of 0.91.

**Is it a good solution?**

- *X/R matters.* With $X/R = 0.67$, each var of absorption cancels only 0.67 W of export's effect on voltage. On transmission lines (X/R \u2248 10) reactive power is very effective; on LV feeders it is weak.
- *Costs.* Absorbing reactive power increases the current and therefore the feeder losses and the inverter's required kVA rating. The network operator must supply that reactive power from upstream.
- *Collective effect.* If every house does it, transformer and upstream reactive flows grow.

**Better options**, in combination:
1. Lower the transformer tap (if all customers on the transformer can tolerate it).
2. Volt\u2013var then volt\u2013watt control: absorb reactive power first, then curtail active power only when voltage is still high \u2014 now standard in grid codes.
3. Local consumption or storage at midday.
4. Reinforce the feeder (lower $R$).

**The lesson.** The impedance angle of the network decides whether active or reactive power controls voltage. Copying transmission-system practice into low-voltage networks without checking X/R gives disappointing results.`,
      answer: `\u0394V \u2248 (RP + XQ)/V. 5 kW: ~6.1 V rise \u2192 251.1 V; 7 kW: ~8.6 V \u2192 253.6 V (over 253 V). About 0.7 kvar absorption brings 7 kW back to 253 V, but with X/R = 0.67 reactive control is weak and raises losses; combine tap changes, volt\u2013var/volt\u2013watt control, storage or reinforcement.`,
    },
  ],
}
