import type { WrittenLesson } from './index'

export const elec06: WrittenLesson = {
  id: 'elec-06',
  sections: [
    {
      stage: 'history',
      title: 'Noise is not a defect',
      blocks: [
        { kind: 'prose', text: `In 1926 **John B. Johnson**, an experimental physicist at Bell Labs, was trying to find out how weak a signal a telephone amplifier could detect. However carefully he built his amplifiers, a hiss remained at the output. He traced it to the input resistor itself, and showed in 1928 that every resistor generates a random noise voltage proportional to the square root of its resistance and its absolute temperature, whatever it is made of. His colleague **Harry Nyquist** explained it the same year from thermodynamics: it is the thermal agitation of the charge carriers, as fundamental as the temperature. Johnson–Nyquist noise sets a floor beneath every measurement.

Filters for these signals were first built from inductors and capacitors, designed by trial and by **Otto Zobel**'s image-parameter methods. In 1930 the British engineer **Stephen Butterworth** published a filter whose response was "maximally flat" in the passband — the cleanest possible low-pass shape, still the default choice. In 1955 **R. P. Sallen** and **E. L. Key** at MIT's Lincoln Laboratory showed how to make second-order filters with one amplifier and a few resistors and capacitors — no inductors — and the active filter became routine as op-amps became cheap ([[elec-05|operational amplifiers]]).

The instrumentation amplifier — three op-amps arranged to amplify a tiny difference between two wires while ignoring volts of common voltage on both — emerged with integrated op-amps in the late 1960s and became a single chip in the 1970s and 1980s.` },
      ],
    },
    {
      stage: 'need',
      title: 'Between the sensor and the converter',
      blocks: [
        { kind: 'prose', text: `A sensor's output is rarely ready to be digitised. A strain-gauge bridge produces 2 mV on top of 5 V of common-mode voltage. A current shunt in a motor drive sits on a node swinging by hundreds of volts at 20 kHz. A thermocouple gives 40 µV per degree, picked up through metres of cable running past mains wiring. And the analogue-to-digital converter that will read it wants a clean signal of a volt or two, referred to its own ground, with nothing above half its sampling rate ([[elec-09|sampling]]).

**Signal conditioning** is everything in between: amplifying, rejecting common-mode voltage, filtering, isolating and protecting. It is usually where the accuracy of a measurement system is won or lost. A 24-bit converter behind a poorly designed front end measures noise very precisely.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Four tools',
      blocks: [
        { kind: 'prose', text: `**Differential amplification.** The wanted signal is the *difference* between two wires; interference usually appears *equally* on both. An amplifier that responds to the difference and rejects the common part removes most interference at the source. Its quality is the **common-mode rejection ratio** (CMRR).

**Filtering.** Signals and interference usually occupy different frequencies. A low-pass filter removes high-frequency noise and — crucially before an ADC — anything above half the sampling rate, which would otherwise fold back into the band as aliases. Higher-order filters roll off faster.

**Isolation.** When the common-mode voltage is large or dangerous, or grounds are at different potentials, no amplifier can bridge them directly. An **isolation amplifier** passes the signal across a barrier by magnetic, capacitive or optical coupling, with no conductive path.

**Understanding noise.** Some noise can be removed (interference); some cannot (thermal and shot noise). The irreducible noise sets the smallest measurable signal, and it depends on resistance, temperature and **bandwidth**. Using only the bandwidth the signal needs is the cheapest noise reduction there is.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Listening to a whisper in a noisy room',
      blocks: [
        { kind: 'prose', text: `Imagine trying to hear someone whisper across a noisy factory floor.

You would put your ears close together and listen for what is *different* between them — the whisper comes from one direction; the roar comes from everywhere. That is differential sensing.

You would ignore the deep rumble of machines and the high squeal of a bearing, and attend only to the frequencies of speech. That is filtering.

If the person were behind glass, you would not knock down the glass; you would read their lips or pass a note. That is isolation.

And however quiet the factory, there would always be some hiss — your own blood in your ears. You cannot remove it, but you can listen for less time per word (narrower bandwidth) or ask them to speak louder (amplify at the source). That is thermal noise and the reason gain is put as early in the chain as possible.

Every good front end does all four.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Where noise and interference come from',
      blocks: [
        { kind: 'prose', text: `**Thermal (Johnson–Nyquist) noise.** Random thermal motion of carriers in any resistance produces a voltage with a flat spectrum. Its RMS value grows with the square root of bandwidth: halve the bandwidth and the noise falls by $\\sqrt2$. A 10 kΩ resistor at room temperature has about $12.9\\ \\text{nV}/\\sqrt{\\text{Hz}}$.

**Shot noise.** Current across a junction is a stream of discrete charges; its fluctuation is $\\sqrt{2qIB}$. Dominant in photodiodes and low-current circuits.

**Flicker (1/f) noise.** Rising at low frequencies, from traps and defects in devices. It limits DC and very-low-frequency precision; chopper amplifiers avoid it by modulating the signal to a higher frequency ([[elec-05|zero-drift amplifiers]]).

**Interference.** Not random, and therefore removable:

- *Electric field (capacitive) pickup* from nearby voltages — reduced by shielding with a grounded screen.
- *Magnetic (inductive) pickup* from nearby currents, inducing voltage in any loop the signal wires form ([[em-04|Faraday's law]]) — reduced by **twisting** the pair so loop areas cancel, and by keeping loops small.
- *Ground loops*: two grounded points at slightly different potential drive current through a cable screen or return, adding its voltage drop to the signal. Broken by single-point grounding, differential inputs, or isolation.
- *Conducted noise* from switching converters on supply lines.

**Common mode versus differential mode.** Interference that arrives equally on both conductors is common-mode; a perfect differential amplifier ignores it. Any imbalance — unequal source resistances, cable capacitances or amplifier resistor mismatch — converts some common-mode voltage into differential error. That conversion, not the amplifier alone, usually limits real CMRR.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The working equations',
      blocks: [
        { kind: 'equation',
          tex: 'v_n = \\sqrt{4kTRB}',
          name: 'Thermal noise of a resistor',
          meaning: `RMS noise voltage over bandwidth $B$. Noise voltages from independent sources add as root-sum-square.`,
          symbols: [
            { sym: 'k', desc: 'Boltzmann constant', unit: 'J/K' },
            { sym: 'T', desc: 'absolute temperature', unit: 'K' },
            { sym: 'B', desc: 'noise bandwidth', unit: 'Hz' },
          ] },
        { kind: 'equation',
          tex: 'f_c = \\frac{1}{2\\pi RC}, \\qquad |H(f)| = \\frac{1}{\\sqrt{1 + (f/f_c)^{2n}}}',
          name: 'RC corner and Butterworth response',
          meaning: `A first-order RC low-pass falls at 20 dB/decade above $f_c$; an $n$th-order Butterworth filter falls at $20n$ dB/decade and is as flat as possible below $f_c$.`,
          symbols: [{ sym: 'n', desc: 'filter order', unit: '' }] },
        { kind: 'equation',
          tex: 'f_c = \\frac{1}{2\\pi R\\sqrt{C_1C_2}}, \\qquad Q = \\frac12\\sqrt{\\frac{C_1}{C_2}}',
          name: 'Unity-gain Sallen–Key low-pass (equal resistors)',
          meaning: `Two resistors $R$, a capacitor $C_1$ from their junction to the output and $C_2$ from the op-amp input to ground. For a Butterworth response, $Q = 0.707$, so $C_1 = 2C_2$.`,
          symbols: [{ sym: 'Q', desc: 'quality factor of the pole pair', unit: '' }] },
        { kind: 'equation',
          tex: 'G = 1 + \\frac{2R}{R_G}, \\qquad \\text{CMRR} = 20\\log_{10}\\frac{A_{dm}}{A_{cm}}',
          name: 'Three-op-amp instrumentation amplifier',
          meaning: `Two buffered input stages with gain set by a single resistor $R_G$ drive a unity-gain difference amplifier. High input impedance on both inputs, gain set by one part, and CMRR typically 80–120 dB.`,
          symbols: [
            { sym: 'R_G', desc: 'gain-setting resistor', unit: 'Ω' },
            { sym: 'A_{dm}, A_{cm}', desc: 'differential and common-mode gain', unit: '' },
          ] },
        { kind: 'equation',
          tex: 'V_{out} \\approx \\frac{V_{ex}\\,GF\\,\\varepsilon}{4}',
          name: 'Quarter-bridge strain gauge',
          meaning: `One active gauge in a Wheatstone bridge with three equal fixed arms gives this small-strain output. Half and full bridges double and quadruple it and cancel temperature effects.`,
          symbols: [
            { sym: 'GF', desc: 'gauge factor (≈2 for metal foil)', unit: '' },
            { sym: '\\varepsilon', desc: 'strain', unit: '' },
            { sym: 'V_{ex}', desc: 'bridge excitation voltage', unit: 'V' },
          ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A strain-gauge front end, end to end',
      blocks: [
        { kind: 'example',
          title: 'From 500 microstrain to an ADC input',
          given: `A quarter-bridge strain gauge (350 Ω, gauge factor 2.0) with 10 V excitation measures up to 500 µε. Each output node of the bridge sits at about 5 V. An instrumentation amplifier with $R = 25\\ \\text{k}\\Omega$ and $R_G = 500\\ \\Omega$, CMRR 100 dB, feeds a 2.5 V, 16-bit ADC sampling at 10 kHz through a 1 kHz anti-aliasing filter.`,
          find: `The bridge output, the amplifier gain and output, the common-mode error, a Sallen–Key filter design, and how much noise a 10 kΩ source resistance would add over the 10 kHz bandwidth seen before filtering.`,
          steps: [
            { text: `**Bridge output** at 500 µε:`, tex: 'V_{out} \\approx \\frac{10 \\times 2.0 \\times 500\\times10^{-6}}{4} = 2.50\\ \\text{mV}' },
            { text: `**Amplifier gain and output:**`, tex: 'G = 1 + \\frac{2 \\times 25\\,000}{500} = 101, \\qquad V = 101 \\times 2.50\\ \\text{mV} = 0.252\\ \\text{V}' },
            { text: `**Common-mode error.** 5 V common mode at 100 dB CMRR, referred to the input:`, tex: 'V_{err} = \\frac{5}{10^{100/20}} = 50\\ \\mu\\text{V} \\quad (2\\ \\%\\ \\text{of full scale})' },
            { text: `**Anti-aliasing filter**, second-order Butterworth Sallen–Key at 1 kHz with $R = 10\\ \\text{k}\\Omega$: $\\sqrt{C_1C_2} = 1/(2\\pi \\times 10^4 \\times 10^3) = 15.9\\ \\text{nF}$, and $C_1 = 2C_2$:`, tex: 'C_2 = \\frac{15.9}{\\sqrt2} = 11.3\\ \\text{nF}, \\qquad C_1 = 22.5\\ \\text{nF}' },
            { text: `**Thermal noise** of 10 kΩ over 10 kHz:`, tex: 'v_n = \\sqrt{4 \\times 1.38\\times10^{-23} \\times 300 \\times 10^4 \\times 10^4} = 1.29\\ \\mu\\text{V}_{rms}' },
          ],
          answer: `2.50 mV from the bridge; gain 101 gives 0.252 V at full strain; 100 dB CMRR still leaves a 50 µV (2 %) common-mode error; the filter uses 10 kΩ, 22.5 nF and 11.3 nF; thermal noise is about 1.3 µV, negligible against 2.5 mV.`,
          check: `The common-mode error is a static offset that a zero calibration removes, but it drifts with excitation voltage and temperature — which is why ratiometric measurement (using the same excitation as the ADC reference) and a full bridge are preferred. At 0.252 V the output uses only a tenth of the 2.5 V ADC range: more gain (about 900) would use it fully. One 16-bit LSB is 38 µV at the ADC, 0.38 µV at the bridge — finer than the noise, so the design is noise-limited, not resolution-limited.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where conditioning is the job',
      blocks: [
        { kind: 'prose', text: `**Bridge sensors** — load cells, pressure sensors, strain gauges, RTDs in bridges: instrumentation amplifiers, ratiometric ADCs.

**Current measurement** in converters and motor drives: shunt resistors read by high-common-mode difference amplifiers or isolated amplifiers; Hall and fluxgate sensors with their own conditioning ([[elec-08|sensors]]).

**Biomedical** — ECG and EEG electrodes deliver millivolts or microvolts with large common-mode interference from mains; instrumentation amplifiers with "right-leg drive" actively cancel the common mode, and isolation protects the patient.

**Audio** — balanced microphone lines are differential pairs; a mixing desk's input stage is an instrumentation amplifier in all but name.

**Power-system measurement** — voltage and current transformer outputs filtered and scaled before sampling in protection relays and meters ([[ps-14|monitoring]]), with anti-aliasing designed so harmonics are measured faithfully.

**Data acquisition systems** — programmable-gain amplifiers and selectable filters in every lab DAQ card.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Front-end design rules',
      blocks: [
        { kind: 'prose', text: `**Amplify early, filter before sampling.** The first stage's noise dominates the whole chain, because everything after it is divided by its gain. Put low-noise gain as close to the sensor as possible, then filter, then sample.

**Use only the bandwidth you need.** Noise scales with $\\sqrt{B}$. A temperature measurement that changes over seconds should not have a 10 kHz bandwidth.

**Design the anti-aliasing filter with the ADC.** It must attenuate everything above $f_s/2$ to below the ADC's resolution. A higher sampling rate (oversampling) relaxes the filter, and a digital filter can then finish the job.

**Twist, shield and ground once.** Twisted pairs for magnetic pickup; a screen grounded at one end (usually the instrument end) for electric pickup; one ground reference for the analogue section, joined to digital ground at a single point near the ADC.

**Balance the inputs.** Equal impedances on both sides of a differential input preserve CMRR; a filter on the inputs must be matched or include a differential capacitor large relative to the common-mode ones.

**Protect the inputs.** Series resistors and clamp diodes for overvoltage and ESD — chosen so their leakage and noise do not spoil the measurement.

**Isolate when the common mode is large or hazardous.** Shunts on high-voltage nodes, patient-connected sensors, and long cables between buildings.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What conditioning cannot fix',
      blocks: [
        { kind: 'prose', text: `**The thermal-noise floor.** It can be reduced only by lowering resistance, temperature or bandwidth. No amount of amplification removes noise already present at the input — it amplifies both equally.

**Aliases cannot be removed after sampling.** Once a 9 kHz interference sampled at 10 kHz has folded to 1 kHz, it is indistinguishable from a real 1 kHz signal. Filtering must come *before* the converter.

**CMRR degrades with frequency** — often by 20 dB/decade above a few kilohertz — and with source imbalance. Fast common-mode transients, such as switching edges on a shunt, can overwhelm amplifiers rated at 100 dB at 50 Hz.

**Filters change the signal.** Every filter adds phase shift and delay; Butterworth filters overshoot on steps; Bessel filters preserve waveform shape but roll off slowly. A control loop that includes a filter must account for its delay.

**Sensors have their own errors.** Non-linearity, hysteresis, drift and self-heating are not removed by a perfect front end; they are covered in [[elec-08|sensors and instrumentation]].` },
      ],
    },
  ],

  quiz: [
    {
      id: 'e6q1', type: 'mcq',
      prompt: `Why must the anti-aliasing filter come before the ADC rather than after it (as a digital filter)?`,
      choices: [
        { text: `Because digital filters cannot be low-pass`, why: 'Digital filters can be low-pass; the issue is what happens at sampling.' },
        { text: `Because once a signal above half the sampling rate has been sampled, it appears at a lower frequency indistinguishable from a genuine in-band signal`, correct: true, why: 'Correct. Aliasing is irreversible: the information about which frequency it came from is lost at the sampler.' },
        { text: `Because analogue filters have no phase shift`, why: 'They have phase shift; that is a limitation, not a reason.' },
        { text: `Because ADCs only accept filtered signals`, why: 'An ADC will happily sample anything; it just aliases what it cannot represent.' },
      ],
      solution: `Sampling at $f_s$ cannot distinguish a frequency $f$ from $f_s - f$, $f_s + f$ and so on. An interfering tone above $f_s/2$ lands inside the band, on top of the real signal, and no later processing can tell it apart. Only an analogue filter before sampling can remove it. A digital filter after a fast ADC can then sharpen the response — the oversampling approach.`,
    },
    {
      id: 'e6q2', type: 'numeric',
      prompt: `What is the RMS thermal noise voltage of a $1\\ \\text{M}\\Omega$ resistor at 300 K over a bandwidth of 1 kHz, in µV?`,
      answer: 4.07, unit: 'µV', tolerance: 0.02,
      solution: `$$v_n = \\sqrt{4kTRB} = \\sqrt{4 \\times 1.381\\times10^{-23} \\times 300 \\times 10^6 \\times 10^3} = \\sqrt{1.657\\times10^{-11}} = 4.07\\ \\mu\\text{V}$$

That is why high-impedance sources are noisy, and why gain resistors are kept as low as practical.`,
      hint: `$v_n = \\sqrt{4kTRB}$.`,
    },
    {
      id: 'e6q3', type: 'numeric',
      prompt: `An instrumentation amplifier has CMRR of 80 dB. What input-referred error, in µV, does a 2 V common-mode voltage produce?`,
      answer: 200, unit: 'µV', tolerance: 0.01,
      solution: `80 dB is a ratio of $10^{80/20} = 10^4$.

$$V_{err} = \\frac{2\\ \\text{V}}{10^4} = 200\\ \\mu\\text{V}$$`,
      hint: `Convert decibels to a voltage ratio with $10^{dB/20}$.`,
    },
    {
      id: 'e6q4', type: 'mcq',
      prompt: `Why are signal wires twisted together?`,
      choices: [
        { text: `To reduce their resistance`, why: 'Twisting slightly lengthens the wire; resistance is unchanged or marginally higher.' },
        { text: `So that the voltage induced by a changing magnetic field in each successive half-twist cancels, minimising magnetic pickup`, correct: true, why: 'Correct. Alternate twists present loops of opposite orientation to the interfering field.' },
        { text: `To shield them from electric fields`, why: 'Electric-field pickup is mainly reduced by a grounded screen; twisting does help balance it, but the main purpose is magnetic.' },
        { text: `Because it looks neater`, why: 'It does, but that is not the engineering reason.' },
      ],
      solution: `Any loop formed by a signal pair picks up a voltage proportional to the rate of change of magnetic flux through it. Twisting divides the loop into many small loops whose orientation alternates, so the induced voltages cancel pairwise. Coupled with a differential receiver, twisted pair rejects magnetic interference remarkably well — the reason it carries Ethernet, telephone and balanced audio.`,
    },
    {
      id: 'e6q5', type: 'mcq',
      prompt: `Which pair first explained and measured the thermal noise of resistors, in 1928?`,
      choices: [
        { text: `Sallen and Key`, why: 'They introduced the active filter topology in 1955.' },
        { text: `Johnson and Nyquist`, correct: true, why: 'Correct. Johnson measured it; Nyquist derived it from thermodynamics.' },
        { text: `Butterworth and Zobel`, why: 'Both worked on filter design, not on noise theory.' },
        { text: `Black and Bode`, why: 'They worked on feedback amplifiers.' },
      ],
      solution: `John B. Johnson's measurements at Bell Labs showed a noise voltage proportional to $\\sqrt{RT}$ that did not depend on what the resistor was made of. Harry Nyquist derived the formula $4kTRB$ from thermodynamics and statistical mechanics in the same year. Their papers appeared together in *Physical Review* in 1928.`,
    },
  ],

  problems: [
    {
      id: 'e6p1', level: 1,
      statement: `A first-order RC low-pass filter with $R = 10\\ \\text{k}\\Omega$ is to have its corner at 100 Hz. Find $C$. By how many decibels does it attenuate 1 kHz? 50 Hz mains hum? What does that tell you about filtering out hum?`,
      solution: `**Capacitor:**

$$C = \\frac{1}{2\\pi \\times 10^4 \\times 100} = 159\\ \\text{nF} \\quad (\\text{use } 150\\ \\text{or}\\ 160\\ \\text{nF})$$

**At 1 kHz**, $f/f_c = 10$:

$$|H| = \\frac{1}{\\sqrt{1 + 100}} = 0.0995 = -20.0\\ \\text{dB}$$

**At 50 Hz**, $f/f_c = 0.5$:

$$|H| = \\frac{1}{\\sqrt{1.25}} = 0.894 = -0.97\\ \\text{dB}$$

**What it tells you.** A low-pass filter with a corner at 100 Hz barely touches 50 Hz hum — it is inside the passband. Hum near the signal's frequencies cannot be filtered out without filtering the signal too. It must be prevented (twisting, shielding, removing ground loops) or rejected as common mode, or removed with a narrow notch filter if the signal has no content near 50 Hz.`,
      answer: `$C \\approx 159\\ \\text{nF}$; −20 dB at 1 kHz but only −1 dB at 50 Hz: hum close to the signal band must be prevented or rejected, not filtered.`,
    },
    {
      id: 'e6p2', level: 2,
      statement: `A source of $10\\ \\text{k}\\Omega$ resistance drives an op-amp with input voltage noise $10\\ \\text{nV}/\\sqrt{\\text{Hz}}$ (ignore current noise). The stage has a gain of 100 and a 10 kHz bandwidth. Find the total input-referred noise, the output noise, and the signal needed for a signal-to-noise ratio of 60 dB.`,
      solution: `**Source noise density:**

$$e_R = \\sqrt{4kTR} = \\sqrt{4 \\times 1.381\\times10^{-23} \\times 300 \\times 10^4} = 12.9\\ \\text{nV}/\\sqrt{\\text{Hz}}$$

**Total density** (independent sources add in quadrature):

$$e_n = \\sqrt{12.9^2 + 10^2} = 16.3\\ \\text{nV}/\\sqrt{\\text{Hz}}$$

**Over 10 kHz:**

$$v_n = 16.3\\ \\text{nV} \\times \\sqrt{10^4} = 1.63\\ \\mu\\text{V}_{rms} \\text{ (input)}, \\qquad 163\\ \\mu\\text{V}_{rms} \\text{ (output)}$$

**For 60 dB SNR** (a ratio of 1000): signal $= 1000 \\times 1.63\\ \\mu\\text{V} = 1.63\\ \\text{mV}_{rms}$ at the input.

**Observation.** The source resistor contributes more noise than the op-amp. Choosing an op-amp with 1 nV/√Hz would only reduce the total to 12.9 nV/√Hz — a 2 dB improvement. When source noise dominates, the remedies are to lower the source resistance or the bandwidth, not to buy a quieter amplifier.`,
      answer: `16.3 nV/√Hz total; 1.63 µV RMS input-referred, 163 µV at the output; 1.63 mV RMS needed for 60 dB SNR. The source resistance, not the op-amp, dominates.`,
    },
    {
      id: 'e6p3', level: 3,
      statement: `A motor drive measures phase current with a 1 mΩ shunt on a node that switches between 0 and 600 V in 50 ns at 20 kHz. Full-scale current is 50 A. A difference amplifier with CMRR of 80 dB at DC, falling 20 dB per decade above 1 kHz, is proposed. Estimate the error from the common-mode transients. What would you use instead?`,
      solution: `**Signal:** $50\\ \\text{A} \\times 1\\ \\text{m}\\Omega = 50\\ \\text{mV}$ full scale.

**Common-mode edges.** A 600 V step in 50 ns has spectral content up to roughly $1/(\\pi \\times 50\\ \\text{ns}) \\approx 6\\ \\text{MHz}$. At 6 MHz, CMRR falling 20 dB per decade from 80 dB at 1 kHz has dropped by $20\\log_{10}(6000) \\approx 76\\ \\text{dB}$ — to only about 4 dB. Even taking a middle frequency of 100 kHz, CMRR is about 40 dB:

$$\\frac{600\\ \\text{V}}{10^{40/20}} = 6\\ \\text{V}$$

of transient error referred to the input, against a 50 mV signal — a hundred times the signal. In practice the amplifier's input stage would also be driven out of its common-mode range entirely at every edge. The measurement would be swamped by spikes at each switching transition, and the amplifier might take microseconds to recover.

**What to use instead.**

1. An **isolated amplifier or isolated sigma-delta modulator** specified for high common-mode transient immunity (CMTI), typically 50–150 kV/µs. The edge here is $600/50\\ \\text{ns} = 12\\ \\text{kV}/\\mu\\text{s}$, comfortably inside.
2. **Sample away from the edges** — synchronise the ADC with the PWM so that sampling occurs mid-way between transitions, when the node is quiet (standard practice in motor control).
3. A **Hall-effect or fluxgate current sensor**, which measures the magnetic field of the current with inherent isolation and no shunt at all ([[elec-08|current sensors]]).
4. Move the shunt to the **low side** of the inverter leg (common-mode near ground), where a non-isolated amplifier can work — measuring only when the low switch conducts.

The general lesson: CMRR figures quoted at DC or 50 Hz say almost nothing about fast common-mode edges. Specify common-mode transient immunity.`,
      answer: `CMRR collapses at the edges' frequencies; errors of volts against a 50 mV signal, and likely input overload. Use an isolated amplifier with high CMTI, sample between edges, use a Hall/fluxgate sensor, or move the shunt to the low side.`,
    },
  ],
}
