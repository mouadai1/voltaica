import type { WrittenLesson } from './index'

export const circ12: WrittenLesson = {
  id: 'circ-12',
  story: 'Solving an AC circuit directly means solving differential equations, every time, for every branch. In 1893 a young engineer at General Electric showed the profession how to replace all of it with arithmetic — by letting every voltage and current be an arrow that turns.',
  sections: [
    {
      stage: 'history',
      title: 'Steinmetz and the complex method',
      blocks: [
        { kind: 'prose', text: `By the early 1890s, alternating current was winning, but analysing AC circuits was laborious. Engineers drew vector diagrams by hand or solved differential equations with trigonometric identities, and every new network was a fresh mathematical problem.

At the International Electrical Congress in Chicago in 1893, Charles Proteus Steinmetz presented a paper on the use of complex quantities in alternating-current calculations. The idea: represent each sinusoidal quantity by a complex number whose magnitude is its amplitude and whose angle is its phase. Then inductors and capacitors behave like resistors with imaginary values, and every DC technique — Ohm's law, Kirchhoff's laws, series and parallel combination, nodal analysis — applies unchanged. Arthur Kennelly had published closely related ideas on impedance the same year.

The method was resisted at first as too mathematical for practical engineers. Steinmetz wrote textbooks that made it accessible, and within a generation it was simply how AC engineering was done. The rotating arrows came to be called **phasors**.` },
      ],
    },
    {
      stage: 'need',
      title: 'Trading calculus for arithmetic',
      blocks: [
        { kind: 'prose', text: `In [[circ-11|the sinusoidal steady state]], every voltage and current has the same frequency; each differs only in amplitude and phase. Carrying $\\cos(\\omega t + \\theta)$ through every equation is wasteful: the $\\omega t$ is common to everything and carries no information.

Phasors strip it out. Each quantity becomes a single complex number. Differentiation becomes multiplication by $j\\omega$; integration becomes division by $j\\omega$. A circuit of resistors, inductors and capacitors becomes a circuit of complex "resistances" — impedances — solved with ordinary algebra.

Without this, power-system analysis, filter design and almost every AC calculation in practice would be impractical by hand and slow by computer.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'A sinusoid is the shadow of a rotating arrow',
      blocks: [
        { kind: 'prose', text: `Imagine an arrow of length $V_m$ rotating anticlockwise at $\\omega$ radians per second, starting at angle $\\theta$. Its projection on the horizontal axis is $V_m\\cos(\\omega t + \\theta)$ — exactly our sinusoid.

In complex-number language, the arrow's tip is $V_m e^{j(\\omega t + \\theta)} = V_m e^{j\\theta} \\cdot e^{j\\omega t}$, and the sinusoid is its real part. The factor $e^{j\\omega t}$ is the rotation, shared by every quantity in the circuit. The factor $V_m e^{j\\theta}$ — a fixed complex number — carries all the information specific to this quantity. That fixed number is the **phasor**.

So a phasor is a snapshot of the rotating arrow at $t = 0$. Since all arrows rotate together, their relative positions never change, and the snapshot is enough. Adding two sinusoids of the same frequency is adding two arrows, tip to tail. Differentiating a sinusoid rotates its arrow by 90° and stretches it by $\\omega$ — multiplication by $j\\omega$.

In power engineering, phasors are usually scaled to RMS rather than peak values, so that powers come out directly. A 230 V supply is the phasor $230\\angle 0°$.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Watch the arrows turn',
      blocks: [
        { kind: 'sim', sim: 'phasor-lab', title: 'Phasor and waveform bench', caption: 'A 230 V, 50 Hz supply feeds R in series with a reactance X; capacitors can be added in parallel. Left: the voltage and current phasors, rotating at a slowed rate, with their projections on the real axis. Right: the instantaneous v, i and p.', task: 'Set X = 0: the two arrows lie on top of each other and the waveforms peak together. Now set R = 8 Ω, X = +6 Ω: the current arrow falls 36.9° behind, and on the right its peak arrives later. Switch X to −6 Ω: the current now leads. Turn off rotation and read the angle — the phasor is just this frozen snapshot. Then return to X = +6 and notice the power curve dipping below zero: for a short part of each cycle, energy flows back to the supply.' },
      ],
    },
    {
      stage: 'physics',
      title: 'What the angle means physically',
      blocks: [
        { kind: 'prose', text: `A phase difference between voltage and current is a time offset: at 50 Hz, 36.9° is $36.9/360 \\times 20 = 2.05$ ms. It arises because inductors and capacitors store energy and return it later. During part of each cycle they absorb energy from the source; during another part they give it back. The net transfer over a cycle is due only to the resistive part.

Phasor addition corresponds to something physical: KCL and KVL hold at every instant, so they hold for the sinusoids, and therefore for the arrows. The voltages around a loop form a closed polygon of arrows; the currents into a node form a closed polygon too. A phasor diagram is a geometric picture of Kirchhoff's laws.

Note what phasors cannot do: multiply two of them and you do **not** get the phasor of the product of two sinusoids. The product $v(t)i(t)$ contains a component at twice the frequency, which no single phasor at $\\omega$ can represent. Power needs its own treatment ([[circ-14|real, reactive and apparent power]]).` },
      ],
    },
    {
      stage: 'principles',
      title: 'The phasor transform',
      blocks: [
        { kind: 'equation',
          tex: 'v(t) = V_m\\cos(\\omega t + \\theta) = \\operatorname{Re}\\{\\,\\underline{V}_m e^{j\\omega t}\\}, \\qquad \\underline{V}_m = V_m e^{j\\theta} = V_m\\angle\\theta',
          name: 'Phasor of a sinusoid',
          meaning: `The phasor is the complex amplitude: magnitude equal to the peak (or, in power work, the RMS value), angle equal to the phase. Euler’s formula, $e^{j\\phi} = \\cos\\phi + j\\sin\\phi$, connects the polar form $V\\angle\\theta$ to the rectangular form $a + jb$.`,
          symbols: [
            { sym: '\\underline{V}', desc: 'phasor (complex number)', unit: 'V' },
            { sym: 'j', desc: 'the imaginary unit, $j^2 = -1$ (engineers avoid $i$, which means current)', unit: '—' },
          ] },
        { kind: 'derivation',
          title: 'Element laws become Ohm’s law',
          steps: [
            { tex: '\\frac{\\dd}{\\dd t}\\operatorname{Re}\\{\\underline{I}e^{j\\omega t}\\} = \\operatorname{Re}\\{j\\omega\\underline{I}e^{j\\omega t}\\}', why: 'Differentiating the rotating arrow brings down $j\\omega$: a 90° rotation and a scaling by $\\omega$.' },
            { tex: 'v = L\\frac{\\dd i}{\\dd t} \;\\Rightarrow\; \\underline{V} = j\\omega L\\,\\underline{I}', why: 'Apply to the inductor law. The voltage phasor is the current phasor rotated 90° forward: current lags.' },
            { tex: 'i = C\\frac{\\dd v}{\\dd t} \;\\Rightarrow\; \\underline{V} = \\frac{1}{j\\omega C}\\underline{I} = -\\frac{j}{\\omega C}\\underline{I}', why: 'Apply to the capacitor law. The voltage is rotated 90° back: current leads.' },
            { tex: '\\underline{V} = Z\\,\\underline{I}, \\quad Z_R = R,\; Z_L = j\\omega L,\; Z_C = \\frac{1}{j\\omega C}', why: 'All three elements now obey one law, with a complex constant of proportionality: the impedance.' },
          ],
          result: `With phasors, every element is described by an impedance and obeys Ohm’s law in complex form. Kirchhoff’s laws hold for phasors. Every DC technique — series and parallel, dividers, nodal, mesh, Thévenin — therefore applies directly to AC, with complex arithmetic. That is the content of [[circ-13|the next lesson]].` },
        { kind: 'equation',
          tex: 'a + jb = \\sqrt{a^2+b^2}\;\\angle\;\\operatorname{atan2}(b, a)',
          name: 'Rectangular and polar forms',
          meaning: `Add and subtract in rectangular form; multiply and divide in polar form (multiply magnitudes, add angles). Converting between them is most of the arithmetic of AC analysis. Use the two-argument arctangent, so that the angle lands in the right quadrant.`,
          symbols: [] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A load, solved with phasors',
      blocks: [
        { kind: 'example',
          title: 'A series RL load on 230 V',
          given: `$230\\angle0°$ V RMS at 50 Hz across $R = 8\\ \\Omega$ in series with an inductive reactance of $6\\ \\Omega$ (the bench’s setting).`,
          find: `The current phasor, its time function, and the voltage across each element.`,
          steps: [
            { text: `**Impedance**, rectangular then polar:`, tex: 'Z = 8 + j6 = 10\\angle36.87°\\ \\Omega' },
            { text: `**Current** — divide in polar form:`, tex: '\\underline{I} = \\frac{230\\angle0°}{10\\angle36.87°} = 23\\angle{-36.87°}\\ \\mathrm{A}' },
            { text: `**Time function** (peak $= 23\\sqrt2 = 32.5$ A):`, tex: 'i(t) = 32.5\\cos(314.2t - 36.87°)\\ \\mathrm{A}' },
            { text: `**Element voltages:**`, tex: '\\underline{V}_R = 184\\angle{-36.87°}\\ \\mathrm{V}, \\quad \\underline{V}_L = j6\\times\\underline{I} = 138\\angle53.13°\\ \\mathrm{V}' },
          ],
          answer: `The current is 23 A RMS, lagging the voltage by 36.9°. The resistor sees 184 V and the inductor 138 V.`,
          check: `$184 + 138 = 322$ V, not 230 V — yet KVL holds, because the two element voltages are 90° apart and add as arrows: $\\sqrt{184^2 + 138^2} = 230$ V ✓. RMS voltages around an AC loop do not add arithmetically; phasors do. This one fact causes more confusion with AC measurements than any other.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Phasors in practice',
      blocks: [
        { kind: 'prose', text: `**Power-system analysis.** Load flow, short-circuit and stability studies are all phasor calculations on networks of thousands of buses.

**Synchrophasors.** Phasor measurement units (PMUs) measure voltage and current phasors many times per second, time-stamped by GPS so that phasors from substations hundreds of kilometres apart can be compared directly. The angle difference between two ends of a line shows how heavily it is loaded; oscillations in those angles reveal stability problems. PMU data are the backbone of wide-area monitoring ([[ps-14|monitoring and observability]]).

**Protection relays** compute phasors from sampled waveforms (usually with a one-cycle discrete Fourier transform) and make decisions on their magnitudes and angles: distance protection, directional overcurrent, differential.

**Machines.** The equivalent circuits of transformers, synchronous and induction machines are drawn and solved with phasors.

**Fault diagnosis.** Many diagnostic features — sequence components, impedance trajectories, phase-angle jumps at fault inception — are phasor quantities extracted from measured waveforms.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Conventions that prevent errors',
      blocks: [
        { kind: 'prose', text: `**RMS or peak?** Power-system phasors are RMS; electronics and signal work often uses peak. State which. Mixing them introduces factors of $\\sqrt2$ and of 2 in power.

**Reference angle.** Choose one quantity as the $0°$ reference, usually the supply voltage or a busbar voltage. All other angles are relative to it.

**Sign of the angle.** A lagging current has a negative angle relative to its voltage. Power factor is often quoted as "0.8 lagging"; the angle is $-36.9°$ for the current, or $+36.9°$ for the impedance.

**Measure with true references.** A phasor measured by an instrument depends on its time reference. Field measurements of angle are meaningful only against a common reference — the same channel, or synchronised clocks.

**Watch the frequency.** Phasor estimation assumes a known frequency. When the actual frequency drifts, a fixed-window DFT smears the estimate and makes the angle appear to rotate slowly. PMU algorithms track frequency to correct for it (Problem 3).` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where phasors do not apply',
      blocks: [
        { kind: 'prose', text: `**One frequency at a time.** A phasor describes a single frequency. Distorted waveforms need one phasor per harmonic, analysed separately by [[circ-06|superposition]].

**Steady state only.** Phasors describe the condition after transients have died away. Switching events, faults in their first cycles and DC offsets are outside them; time-domain analysis or the Laplace transform handles those.

**Linear circuits only.** Non-linear elements generate new frequencies and break the method.

**Products are not phasors.** Power and anything else formed by multiplying two sinusoids must be computed from the phasors by specific rules, not by multiplying phasors naively.

**Slowly varying conditions.** Dynamic phasors (with slowly changing magnitude and angle) extend the idea to power swings and other slow dynamics, but they are an approximation whose validity depends on the dynamics being slow compared with the frequency.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'c12q1', type: 'numeric',
      prompt: `What is the magnitude of the impedance $6 - j8\\ \\Omega$?`,
      answer: 10, unit: '\u03a9', tolerance: 0.01,
      solution: `$|6 - j8| = \\sqrt{36 + 64} = 10$. Its angle is $\\operatorname{atan2}(-8, 6) = -53.1°$, so $6 - j8 = 10\\angle{-53.1°}$.`,
      hint: `$\\sqrt{a^2 + b^2}$.`,
    },
    {
      id: 'c12q2', type: 'mcq',
      prompt: `Two series elements carry the same current. One drops 120 V RMS and the other 160 V RMS, 90° apart. What is the total voltage across both?`,
      choices: [
        { text: `280 V`, why: 'RMS voltages 90° apart do not add arithmetically.' },
        { text: `200 V`, correct: true, why: 'Correct. $\\sqrt{120^2 + 160^2} = 200$ V.' },
        { text: `40 V`, why: 'They would subtract only if 180° apart.' },
        { text: `140 V`, why: 'Averaging is not how phasors combine.' },
      ],
      solution: `Phasors add as vectors. At 90°, the magnitudes combine by Pythagoras: 200 V. Measuring 120 V across a resistor and 160 V across an inductor in series, then 200 V across both, is entirely consistent — and baffling to anyone who adds RMS readings arithmetically.`,
    },
    {
      id: 'c12q3', type: 'mcq',
      prompt: `What is the impedance of a 100 µF capacitor at 50 Hz?`,
      choices: [
        { text: `$+j31.8\\ \\Omega$`, why: 'Capacitive impedance is negative imaginary.' },
        { text: `$-j31.8\\ \\Omega$`, correct: true, why: 'Correct. $1/(j\\omega C) = -j/(314.2 \\times 10^{-4}) = -j31.8\\ \\Omega$.' },
        { text: `$31.8\\ \\Omega$ resistive`, why: 'A capacitor has no resistance ideally; its impedance is imaginary.' },
        { text: `$-j0.0314\\ \\Omega$`, why: 'That is $\\omega C$, the admittance magnitude, not the impedance.' },
      ],
      solution: `$Z_C = 1/(j\\omega C) = -j/(\\omega C) = -j/(314.2 \\times 10^{-4}) = -j31.8\\ \\Omega$. The $-j$ says the voltage lags the current by 90°, i.e. the current leads.`,
    },
    {
      id: 'c12q4', type: 'mcq',
      prompt: `In phasor form, what does differentiating a sinusoid correspond to?`,
      choices: [
        { text: `Multiplying the phasor by $j\\omega$`, correct: true, why: 'Correct: rotate by +90° and scale by $\\omega$.' },
        { text: `Dividing by $j\\omega$`, why: 'That is integration.' },
        { text: `Taking the complex conjugate`, why: 'Conjugation reflects the angle; it is not differentiation.' },
        { text: `Squaring the magnitude`, why: 'No.' },
      ],
      solution: `$\\frac{\\dd}{\\dd t}e^{j\\omega t} = j\\omega e^{j\\omega t}$. Multiplying by $j$ rotates the arrow by +90°; multiplying by $\\omega$ scales it. That is why an inductor's voltage ($L\\,\\dd i/\\dd t$) leads its current by 90°, and its impedance is $j\\omega L$.`,
    },
    {
      id: 'c12q5', type: 'mcq',
      prompt: `Why can phasor magnitudes not simply be multiplied to find average power?`,
      choices: [
        { text: `Because power is not a sinusoid at the supply frequency; it contains a constant term and a double-frequency term that depend on the phase difference`, correct: true, why: 'Correct.' },
        { text: `Because power is always zero in AC`, why: 'Average power is generally non-zero.' },
        { text: `Because phasors only describe voltage`, why: 'They describe currents too.' },
        { text: `They can; $P = |V||I|$ always`, why: 'That is apparent power, not average power, unless voltage and current are in phase.' },
      ],
      solution: `$v(t)i(t)$ contains a constant part, $V_{\\text{rms}}I_{\\text{rms}}\\cos\\phi$, and a part at $2\\omega$. The product of magnitudes, $|V||I|$, is the apparent power, which equals the average power only when $\\phi = 0$. The correct phasor rule, $S = \\underline{V}\\,\\underline{I}^*$, is developed in [[circ-14|the lesson on power]].`,
    },
  ],

  problems: [
    {
      id: 'c12p1', level: 1,
      statement: `Add $v_1(t) = 100\\cos(\\omega t)$ V and $v_2(t) = 100\\cos(\\omega t + 90°)$ V using phasors. Then add $v_1$ and $v_3(t) = 100\\cos(\\omega t + 120°)$ V.`,
      solution: `**First sum.** $100\\angle0° + 100\\angle90° = 100 + j100 = 141.4\\angle45°$. So $v_1 + v_2 = 141.4\\cos(\\omega t + 45°)$ V.

**Second sum.** $100\\angle120° = -50 + j86.6$. Adding $100$: $50 + j86.6 = 100\\angle60°$. So $v_1 + v_3 = 100\\cos(\\omega t + 60°)$ V.

Two equal sinusoids 120° apart add to one of the same amplitude. Add the third phase of a balanced three-phase set, at $240°$ ($-50 - j86.6$), and the total is exactly zero — the reason a balanced three-phase neutral carries no current.`,
      answer: `$141.4\\cos(\\omega t + 45°)$ V; $100\\cos(\\omega t + 60°)$ V.`,
    },
    {
      id: 'c12p2', level: 2,
      statement: `A 230 V feeder supplies two loads in parallel: load A draws 20 A at unity power factor; load B draws 15 A at 0.6 power factor lagging. Find the total feeder current. Why is it less than 35 A? What would a clamp meter on each conductor read?`,
      solution: `Take the voltage as reference, $230\\angle0°$.

Load A: $20\\angle0° = 20 + j0$ A.

Load B: power factor 0.6 lagging means $\\cos\\phi = 0.6$, $\\phi = -53.13°$: $15\\angle{-53.13°} = 9 - j12$ A.

**Total:** $29 - j12 = 31.4\\angle{-22.5°}$ A.

**Why less than 35 A?** The two currents are not in phase. Their in-phase (real) parts add fully, $20 + 9 = 29$ A, but load B's quadrature part, $-j12$, has nothing to add to. Arithmetic addition of RMS currents is only right when they are in phase.

**Clamp meters** read magnitudes: 20.0 A on A's cable, 15.0 A on B's, 31.4 A on the feeder. All three readings are correct. The feeder reading is not the sum of the branch readings, and a technician who expects it to be will think one of the meters is broken. Kirchhoff's current law holds for the phasors, not for the RMS magnitudes.`,
      answer: `$31.4\\angle{-22.5°}$ A. The currents are out of phase, so only their in-phase parts add. Clamp meters read 20 A, 15 A and 31.4 A — all correct.`,
    },
    {
      id: 'c12p3', level: 3,
      statement: `A relay samples a voltage eight times per cycle at 50 Hz: 86.60, 25.88, −50.00, −96.59, −86.60, −25.88, 50.00, 96.59 V.

Compute the fundamental phasor with a one-cycle DFT, $\\underline{X} = \\frac{2}{N}\\sum_{n=0}^{N-1} x[n]\\,e^{-j2\\pi n/N}$ (peak), and convert to RMS. Then explain what happens to this estimate if the true frequency is 49.5 Hz, and how phasor measurement units deal with it.`,
      solution: `**DFT terms.** With $N = 8$, the weights are $e^{-j\\pi n/4}$: cosines $1, 0.707, 0, -0.707, -1, -0.707, 0, 0.707$ and sines $0, 0.707, 1, 0.707, 0, -0.707, -1, -0.707$.

Real part, $\\sum x[n]\\cos(\\pi n/4)$:
$86.60 + 18.30 + 0 + 68.30 + 86.60 + 18.30 + 0 + 68.30 = 346.4$

Imaginary part, $-\\sum x[n]\\sin(\\pi n/4)$:
$-(0 + 18.30 - 50 - 68.30 + 0 + 18.30 - 50 - 68.30) = -(-200) = 200$

$$\\underline{X} = \\frac{2}{8}(346.4 + j200) = 86.6 + j50 = 100\\angle30°\\ \\text{V (peak)}$$

**RMS phasor:** $70.7\\angle30°$ V. The samples were indeed $100\\cos(\\omega t + 30°)$.

**Off-nominal frequency.** At 49.5 Hz, eight samples spaced for 50 Hz no longer cover exactly one cycle. Two effects follow:

1. *Leakage.* The window cuts the waveform at a non-integer number of cycles, so the DFT picks up a small spurious component from the negative-frequency image. The estimated magnitude and angle oscillate at twice the frequency (about 99 Hz) with a small amplitude.
2. *Rotation.* Each successive one-cycle window starts at a slightly different point of the true waveform. The estimated angle advances by $360° \\times (49.5 - 50)/50 = -3.6°$ per cycle: the phasor appears to rotate slowly backwards. That rotation is actually useful — its rate *is* the frequency deviation.

**How PMUs handle it.** They time-stamp samples to GPS so that every device measures against the same reference; they estimate frequency from the rate of change of angle; and they correct the phasor for the off-nominal frequency, use longer or weighted windows to suppress leakage, or adapt the sampling rate to track the actual frequency. Standards (IEEE/IEC 60255-118-1) specify the accuracy required — a total vector error of 1 % in steady state — over a range of frequencies and dynamic conditions.

**Why it matters for diagnosis.** A fault detector or state estimator fed with phasors inherits their errors. During a disturbance, exactly when the information is most valuable, the frequency is off-nominal and the waveform distorted. Robust phasor estimation is the first block of any measurement-based diagnostic chain.`,
      answer: `$\\underline{X} = 100\\angle30°$ V peak, i.e. $70.7\\angle30°$ V RMS. At 49.5 Hz the fixed window leaks (ripple at ~2f) and the angle drifts −3.6° per cycle; PMUs GPS-synchronise, estimate frequency from the angle drift, and compensate or adapt their windows.`,
    },
  ],
}
