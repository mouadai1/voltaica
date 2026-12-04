import type { WrittenLesson } from './index'

export const circ11: WrittenLesson = {
  id: 'circ-11',
  story: 'Every socket in the world delivers a voltage that swings smoothly up and down, fifty or sixty times a second, tracing a sine wave. That shape was not chosen for elegance. It is the only shape that survives a journey through inductors and capacitors unchanged.',
  sections: [
    {
      stage: 'history',
      title: 'How the world settled on the sinusoid',
      blocks: [
        { kind: 'prose', text: `The first public supply systems, Edison's from 1882, were direct current. DC could not be changed in voltage efficiently, so it had to be distributed at the voltage of use, and losses limited each station to a radius of a mile or two.

Alternating current could be transformed. Lucien Gaulard and John Dixon Gibbs demonstrated a transformer-based distribution system in the early 1880s; in 1885 Károly Zipernowsky, Ottó Bláthy and Miksa Déri at Ganz in Budapest built practical closed-core transformers and parallel-connected distribution. George Westinghouse bought the rights to the Gaulard–Gibbs patents and, with William Stanley, installed an AC system in Great Barrington, Massachusetts, in 1886. Nikola Tesla's polyphase motor patents of 1888, licensed to Westinghouse, gave AC a practical motor. The 1891 Lauffen–Frankfurt transmission (175 km, three-phase) and the Niagara Falls plant of 1895–96 settled the argument.

Frequencies varied widely at first, from about 25 to over 130 Hz. Lower frequencies suited large machines and early rotary converters; higher ones reduced lamp flicker and made transformers smaller. Most of the world converged on 50 Hz and North America on 60 Hz. Charles Proteus Steinmetz, at General Electric, gave engineers the mathematical tools to analyse sinusoidal circuits in the 1890s — the subject of the next lesson.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why a sinusoid, specifically',
      blocks: [
        { kind: 'prose', text: `Rotating machines naturally produce a sinusoidal voltage: a coil turning at constant speed in a uniform field has a flux linkage that varies as the cosine of its angle, and [[em-04|Faraday's law]] makes its EMF a sine. But the deeper reason is mathematical.

Pass a sinusoid through a resistor, an inductor or a capacitor and what comes out is a sinusoid **of the same frequency** — possibly larger or smaller, possibly shifted in time, but the same shape. Differentiate or integrate a sine and you get a sine. No other periodic waveform has this property. A square wave through an inductor becomes a triangle; a triangle through a capacitor becomes a series of parabolas.

So in a network made of R, L and C, a sinusoidal supply produces sinusoidal voltages and currents everywhere, all at the same frequency. Each can be described by just two numbers: its amplitude and its phase. That is what makes AC networks analysable at all, and it is why a power system tries so hard to keep its voltage sinusoidal.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Describing a sinusoid',
      blocks: [
        { kind: 'prose', text: `A sinusoidal voltage is $v(t) = V_m\\cos(\\omega t + \\theta)$. Three numbers describe it:

- **Amplitude** $V_m$, the peak value.
- **Angular frequency** $\\omega = 2\\pi f$, in radians per second. At 50 Hz, $\\omega = 314$ rad/s and the period is 20 ms.
- **Phase** $\\theta$, which says where in its cycle the wave is at $t = 0$. Only differences of phase between two waves matter physically.

**Effective (RMS) value.** A sinusoid's average is zero, which is useless for describing its heating effect. The useful measure is the **root-mean-square** value: the DC value that would dissipate the same average power in a resistor. For a sinusoid it is $V_m/\\sqrt{2}$. The "230 V" of a European supply is an RMS value; the peak is 325 V, and the voltage swings from +325 to −325 V a hundred times a second (two peaks per cycle, fifty cycles).

**Steady state.** When a sinusoidal source is first connected, there is a transient (as in [[circ-09|first-order circuits]]) that dies away with the circuit's time constants. What remains is the **sinusoidal steady state**: everything oscillating at the source frequency with fixed amplitudes and phases. AC circuit analysis is the study of this steady state.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Leading, lagging, and a merry-go-round',
      blocks: [
        { kind: 'prose', text: `Picture a point going round a circle at a steady rate. Its height traces a sine wave in time. Two points going round at the same rate, one a little ahead of the other, trace two sine waves of the same frequency with a constant time offset: a **phase difference**.

In an **inductor**, current lags voltage by a quarter cycle (90°). The voltage across an inductor is proportional to the *rate of change* of current, so the voltage peaks when the current is changing fastest — when it passes through zero — and the current peaks a quarter cycle later.

In a **capacitor**, current leads voltage by 90°. The current is proportional to the rate of change of voltage, so it peaks as the voltage passes through zero, a quarter cycle before the voltage peaks.

In a **resistor**, current and voltage are in phase.

A mnemonic used by generations of engineers: **ELI the ICE man** — in an inductor (L), voltage (E) comes before current (I); in a capacitor (C), current comes before voltage.` },
        { kind: 'callout', tone: 'intuition', title: 'Why the inductor’s opposition grows with frequency', text: `An inductor opposes *changes* of current. The faster the current must change — the higher the frequency — the larger the voltage needed to drive the same current. So its opposition, the inductive reactance, rises in proportion to frequency: $X_L = \\omega L$. A capacitor is the reverse: at higher frequency, less charge has to accumulate per half-cycle to reach the same voltage, so more current flows for a given voltage; its reactance $X_C = 1/\\omega C$ falls with frequency. At DC, an inductor is a short circuit and a capacitor an open one.` },
      ],
    },
    {
      stage: 'physics',
      title: 'The sinusoid as an eigenfunction',
      blocks: [
        { kind: 'prose', text: `The element laws of the inductor and capacitor involve derivatives: $v = L\\,\\dd i/\\dd t$ and $i = C\\,\\dd v/\\dd t$. A network of R, L and C is therefore described by linear differential equations with constant coefficients.

For such equations, the exponential $e^{st}$ is special: differentiating it just multiplies it by $s$. The sinusoid is the real part of $e^{j\\omega t}$, which is the case $s = j\\omega$. So if every voltage and current in the network is assumed to be $\\text{Re}(X e^{j\\omega t})$ with a complex constant $X$, every derivative becomes multiplication by $j\\omega$, and the differential equations become algebraic equations for the complex constants. In mathematical language, sinusoids (complex exponentials) are **eigenfunctions** of linear time-invariant systems: they pass through unchanged in form, only scaled and shifted.

This is why [[circ-12|phasors]] work, why Fourier analysis decomposes any periodic signal into sinusoids that can be handled separately (by [[circ-06|superposition]]), and why frequency response is the language of filters, control and power quality.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The vocabulary of AC',
      blocks: [
        { kind: 'equation',
          tex: 'v(t) = V_m\\cos(\\omega t + \\theta), \\qquad \\omega = 2\\pi f = \\frac{2\\pi}{T}',
          name: 'A sinusoid',
          meaning: `Amplitude, frequency and phase. At 50 Hz, $T = 20$ ms and $\\omega = 314.2$ rad/s; at 60 Hz, $T = 16.7$ ms and $\\omega = 377$ rad/s.`,
          symbols: [
            { sym: 'V_m', desc: 'peak amplitude', unit: 'V' },
            { sym: '\\theta', desc: 'phase angle', unit: 'rad or °' },
          ] },
        { kind: 'derivation',
          title: 'The RMS value of a sinusoid',
          steps: [
            { tex: 'V_{\\text{rms}} = \\sqrt{\\frac{1}{T}\\int_0^T v^2\\,\\dd t}', why: 'The definition: square, average over a period, take the root. The squared voltage is what drives heating, $v^2/R$.' },
            { tex: '\\frac{1}{T}\\int_0^T V_m^2\\cos^2(\\omega t)\\,\\dd t = \\frac{V_m^2}{T}\\int_0^T \\frac{1 + \\cos 2\\omega t}{2}\\,\\dd t = \\frac{V_m^2}{2}', why: 'The double-angle identity splits $\\cos^2$ into a constant half and an oscillating term that averages to zero over a period.' },
            { tex: 'V_{\\text{rms}} = \\frac{V_m}{\\sqrt{2}} \\approx 0.707\\,V_m', why: 'Take the square root.' },
          ],
          result: `For sinusoids only, RMS is peak divided by $\\sqrt{2}$. For other waveforms the ratio (the crest factor) differs: 1 for a square wave, $\\sqrt{3}$ for a triangle, and often 2–3 for the pulsed currents drawn by rectifier loads.` },
        { kind: 'equation',
          tex: 'X_L = \\omega L, \\qquad X_C = \\frac{1}{\\omega C}',
          name: 'Reactance',
          meaning: `The ratio of peak (or RMS) voltage to peak (or RMS) current for an inductor or capacitor at frequency $\\omega$, in ohms. Unlike resistance it involves a 90° phase shift and stores rather than dissipates energy.`,
          symbols: [
            { sym: 'X_L, X_C', desc: 'inductive and capacitive reactance', unit: 'Ω' },
          ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Numbers behind the socket',
      blocks: [
        { kind: 'example',
          title: 'A 230 V, 50 Hz supply',
          given: `A 230 V RMS, 50 Hz supply feeds a 2.3 kW resistive heater; separately, a 100 mH inductor; separately, a 10 µF capacitor.`,
          find: `Peak voltage; the heater’s RMS and peak current; the current in the inductor and in the capacitor.`,
          steps: [
            { text: `**Peak voltage:**`, tex: 'V_m = \\sqrt{2}\\times230 = 325\\ \\mathrm{V}' },
            { text: `**Heater** — RMS current from power, peak by $\\sqrt2$:`, tex: 'I = \\frac{2300}{230} = 10\\ \\mathrm{A}, \\quad I_m = 14.1\\ \\mathrm{A}' },
            { text: `**Inductor:**`, tex: 'X_L = 314.2\\times0.1 = 31.4\\ \\Omega, \\quad I = \\frac{230}{31.4} = 7.32\\ \\mathrm{A}\\ \\text{(lagging 90°)}' },
            { text: `**Capacitor:**`, tex: 'X_C = \\frac{1}{314.2\\times10^{-5}} = 318\\ \\Omega, \\quad I = \\frac{230}{318} = 0.72\\ \\mathrm{A}\\ \\text{(leading 90°)}' },
          ],
          answer: `325 V peak. The heater draws 10 A RMS (14.1 A peak) in phase with the voltage. The inductor draws 7.3 A lagging, the capacitor 0.72 A leading — and, ideally, neither consumes any average power.`,
          check: `At 60 Hz the inductor would draw 6.1 A and the capacitor 0.87 A: reactances scale with frequency. Equipment designed for one frequency can misbehave on the other — transformers designed for 60 Hz run hotter on 50 Hz because their magnetising current rises.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Sinusoidal steady state in the world',
      blocks: [
        { kind: 'prose', text: `**The power grid** is the largest sinusoidal steady-state system there is. Generators turn in synchronism across a continent, and the system frequency, held within a fraction of a hertz, is the shared clock. Frequency is also the grid's real-time indicator of balance: it falls when demand exceeds generation and rises when generation exceeds demand.

**Voltage ratings** are RMS, but insulation must withstand the peak: a 230 V system stresses insulation at 325 V, and a 400 V three-phase system at 566 V line-to-line peak.

**Measurement.** True-RMS meters compute the RMS of the actual waveform. Cheaper "average-responding" meters measure the rectified average and scale it by 1.11, which is correct only for a pure sinusoid. On distorted waveforms they can be badly wrong (Problem 2).

**Communication and signal processing** use sinusoids as carriers and analyse signals into sinusoidal components.

**Testing.** Frequency-response analysis of transformers (SFRA), impedance spectroscopy of batteries and the measurement of filter responses all apply sinusoids and record the amplitude and phase that come back.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Working with real AC',
      blocks: [
        { kind: 'prose', text: `**Always say which value.** Peak, peak-to-peak, RMS and average differ by factors of up to $2\\sqrt2$. Datasheets, standards and nameplates use RMS unless stated; insulation and semiconductor voltage ratings concern peaks.

**Frequency matters to magnetics.** Transformer and motor flux is proportional to voltage divided by frequency. Running a 60 Hz machine on 50 Hz at the same voltage raises its flux by 20 %, possibly into saturation. Drives keep V/f constant for this reason.

**Distortion breaks the assumptions.** Non-linear loads draw non-sinusoidal currents, which distort the voltage through network impedance. The tools of this lesson then apply harmonic by harmonic ([[circ-06|superposition]]), and power quality standards limit the distortion that loads may inject.

**Transients come first.** Every switching event starts with a transient before the steady state is reached. Steady-state analysis says nothing about the inrush, the overshoot or the DC offset in the first few cycles — which is often what decides protection settings and component ratings.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'When "steady state" is not enough',
      blocks: [
        { kind: 'prose', text: `**Non-linear elements** generate frequencies not present in the source; the single-frequency picture fails, and harmonic analysis or time-domain simulation is needed.

**Frequency is not perfectly constant.** Real grids drift by small amounts; islanded microgrids and systems with little inertia can swing much more. Phasor analysis at a fixed frequency is then an approximation, refined by dynamic phasors or time-domain models.

**Transients and faults** are outside steady-state analysis by definition.

**Inverter-dominated grids** produce voltages synthesised by switching. Their output is sinusoidal only after filtering, and their behaviour during disturbances is set by control, not by physics alone.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'c11q1', type: 'numeric',
      prompt: `What is the peak voltage of a 400 V RMS sinusoidal supply?`,
      answer: 566, unit: 'V', tolerance: 0.01,
      solution: `$V_m = \\sqrt2 \\times 400 = 565.7$ V. This is the line-to-line peak of a 230/400 V three-phase system, and the voltage that insulation and rectifier diodes must withstand.`,
      hint: `Multiply the RMS value by $\\sqrt2$.`,
    },
    {
      id: 'c11q2', type: 'mcq',
      prompt: `In a pure inductor driven by a sinusoidal voltage, the current:`,
      choices: [
        { text: `Is in phase with the voltage`, why: 'That is a resistor.' },
        { text: `Lags the voltage by 90°`, correct: true, why: 'Correct. ELI: voltage before current in an inductor.' },
        { text: `Leads the voltage by 90°`, why: 'That is a capacitor.' },
        { text: `Is zero`, why: 'It is limited by the reactance, not zero.' },
      ],
      solution: `The inductor voltage is proportional to $\\dd i/\\dd t$. For a sinusoidal current, the rate of change is greatest at the zero crossings, so the voltage peaks there, a quarter cycle before the current peaks. The current lags by 90°.`,
    },
    {
      id: 'c11q3', type: 'mcq',
      prompt: `Why are power grids sinusoidal rather than, say, square-wave AC?`,
      choices: [
        { text: `Because square waves cannot be transformed`, why: 'Transformers can handle square waves, with losses.' },
        { text: `Because sinusoids are the only periodic waveforms that keep their shape through linear R, L and C networks`, correct: true, why: 'Correct.' },
        { text: `Because sinusoids carry more power for a given peak`, why: 'A square wave has a higher RMS for the same peak.' },
        { text: `It is purely a historical accident`, why: 'Generators naturally produce sinusoids, and the mathematical property makes it the natural choice.' },
      ],
      solution: `Differentiating or integrating a sinusoid gives a sinusoid of the same frequency, so in a linear network every voltage and current stays sinusoidal with the same frequency: each is fully described by an amplitude and a phase. A square wave contains many harmonics, each treated differently by inductances and capacitances, so its shape would change at every point in the network.`,
    },
    {
      id: 'c11q4', type: 'mcq',
      prompt: `What happens to the reactance of a capacitor if the frequency doubles?`,
      choices: [
        { text: `It doubles`, why: 'That is an inductor.' },
        { text: `It halves`, correct: true, why: 'Correct. $X_C = 1/\\omega C$.' },
        { text: `It stays the same`, why: 'Reactance depends on frequency.' },
        { text: `It becomes zero`, why: 'Only in the limit of infinite frequency.' },
      ],
      solution: `$X_C = 1/(\\omega C)$: doubling $\\omega$ halves the reactance and doubles the current for the same voltage. This is why capacitors pass high frequencies and block DC, and why harmonic currents flow readily into power-factor capacitors.`,
    },
    {
      id: 'c11q5', type: 'mcq',
      prompt: `An average-responding meter (calibrated for sinusoids) measures a square-wave voltage of amplitude ±10 V. What does it display, and what is the true RMS?`,
      choices: [
        { text: `Displays 10.0 V; true RMS 10.0 V`, why: 'The meter multiplies the rectified average by 1.11.' },
        { text: `Displays 11.1 V; true RMS 10.0 V`, correct: true, why: 'Correct. Rectified average 10 V, times the sine form factor 1.11.' },
        { text: `Displays 7.07 V; true RMS 10.0 V`, why: 'That is the sinusoidal RMS of a 10 V peak.' },
        { text: `Displays 10.0 V; true RMS 7.07 V`, why: 'A square wave’s RMS equals its amplitude.' },
      ],
      solution: `A square wave of ±10 V has a rectified average of 10 V and an RMS of 10 V. The meter assumes a sinusoid, whose RMS is 1.11 times its rectified average, so it displays 11.1 V — 11 % high. On the spiky currents of rectifier loads, the same meters read low, often by 30 % or more. Use true-RMS instruments on any non-sinusoidal waveform.`,
    },
  ],

  problems: [
    {
      id: 'c11p1', level: 1,
      statement: `A 230 V, 50 Hz supply feeds a $47\\ \\Omega$ resistor. Write $v(t)$ and $i(t)$ assuming zero phase, find the average power, and the instantaneous power at its maximum. How many times per second does the instantaneous power peak?`,
      solution: `$v(t) = 325\\cos(314.2t)$ V. $i(t) = (325/47)\\cos(314.2t) = 6.92\\cos(314.2t)$ A. RMS current $230/47 = 4.89$ A.

Average power $= V_{\\text{rms}}I_{\\text{rms}} = 230 \\times 4.89 = 1125$ W.

Instantaneous power $p = vi = 325 \\times 6.92\\cos^2(\\omega t) = 2250\\cos^2(\\omega t)$ W, which peaks at 2250 W, twice the average.

Since $\\cos^2(\\omega t) = \\frac12(1 + \\cos 2\\omega t)$, the power pulses at **twice** the supply frequency: 100 times per second. This 100 Hz pulsation is why single-phase loads produce a 100 Hz torque ripple in motors and a 100 Hz ripple on rectifier DC links — and one reason three-phase systems, whose total power is constant, are preferred for large loads.`,
      answer: `$v = 325\\cos(314t)$ V, $i = 6.92\\cos(314t)$ A; average 1125 W, peak 2250 W; power peaks 100 times per second.`,
    },
    {
      id: 'c11p2', level: 2,
      statement: `A rectifier load draws current in narrow pulses: in each half-cycle, a 20 A pulse lasting 2 ms, and zero otherwise (50 Hz). Find the true RMS current, the rectified average, what an average-responding meter would show, and the crest factor. What does this mean for cable sizing?`,
      solution: `**Duty.** Each half-cycle lasts 10 ms; the pulse occupies 2 ms: duty $D = 0.2$.

**True RMS:** $I_{\\text{rms}} = 20\\sqrt{0.2} = 8.94$ A.

**Rectified average:** $20 \\times 0.2 = 4.0$ A.

**Average-responding meter:** $1.11 \\times 4.0 = 4.44$ A — **half** the true RMS.

**Crest factor:** $20/8.94 = 2.24$ (a sinusoid's is 1.41).

**Consequences.** Heating in cables and transformers depends on true RMS current. Someone measuring 4.4 A with a cheap meter would think the load lightly loaded while the cable carries the heating of 8.9 A. Cables, fuses and transformers must be sized on true RMS, and instruments must be true-RMS with an adequate crest-factor rating. Narrow pulses also mean high harmonic content, which leads to the neutral and transformer problems of [[circ-06|superposition]].`,
      answer: `True RMS 8.94 A; rectified average 4.0 A; average-responding meter shows 4.44 A (half the true value); crest factor 2.24. Size equipment on true RMS.`,
    },
    {
      id: 'c11p3', level: 3,
      statement: `A series RL load ($R = 10\\ \\Omega$, $L = 31.8$ mH) is driven at 50 Hz. First by a sinusoid; then by a square wave whose Fourier series is $\\frac{4V}{\\pi}(\\sin\\omega t + \\frac13\\sin3\\omega t + \\frac15\\sin5\\omega t + \\cdots)$.

Find the impedance magnitude and phase at the 1st, 3rd and 5th harmonics. Explain why the current waveform has the same shape as the voltage in the first case but not the second, and what the inductor does to the harmonic content of the current.`,
      solution: `**Reactance at 50 Hz:** $X_L = 314.2 \\times 0.0318 = 10.0\\ \\Omega$.

| Harmonic | $X_L$ | $|Z|$ | phase |
|---|---|---|---|
| 1 | 10 Ω | 14.1 Ω | 45.0° |
| 3 | 30 Ω | 31.6 Ω | 71.6° |
| 5 | 50 Ω | 51.0 Ω | 78.7° |

**Sinusoidal drive.** Only one frequency is present. The current is that sinusoid divided by 14.1 Ω and delayed by 45°: a sinusoid, same shape, scaled and shifted.

**Square-wave drive.** Each harmonic of the voltage is treated differently. Relative to the fundamental, the voltage's 3rd harmonic is $1/3$ and its 5th $1/5$. In the current, these are further divided by the rising impedance:

- 3rd: $(1/3) \\times (14.1/31.6) = 0.149$ of the fundamental current (against 0.333 in the voltage)
- 5th: $(1/5) \\times (14.1/51.0) = 0.055$ (against 0.200)

And each harmonic is shifted by a *different* phase. Since the harmonics are reduced and shifted differently, they no longer add up to a square: the current comes out as a smoothed waveform made of exponential segments, much closer to a sinusoid.

**What the inductor does.** It acts as a low-pass filter for current: the higher the harmonic, the more it is suppressed (roughly as $1/h$ once $X_L \\gg R$, on top of the $1/h$ in the source). This is exactly why converter outputs and rectifier inputs use inductors to smooth current, and why motors — highly inductive — draw fairly sinusoidal currents even from inverters that apply pulsed voltages.

**The principle.** Only the sinusoid comes out of a linear circuit with its shape unchanged, because it is a single frequency. Every other periodic waveform is a sum of sinusoids, and a frequency-dependent circuit treats them unequally. That is the reason power systems insist on sinusoidal voltage, and the starting point for harmonic analysis.`,
      answer: `$|Z| = 14.1$ Ω ∠ 45°, 31.6 Ω ∠ 71.6°, 51.0 Ω ∠ 78.7° at h = 1, 3, 5. A sinusoid comes out a sinusoid; a square wave’s harmonics are attenuated (3rd: 0.149, 5th: 0.055 of the fundamental current) and shifted unequally, so the current is smoothed — the inductor low-pass filters the current.`,
    },
  ],
}
