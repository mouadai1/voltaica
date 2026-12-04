import type { WrittenLesson } from './index'

export const circ06: WrittenLesson = {
  id: 'circ-06',
  story: 'A circuit with five sources is five easy problems added together — if, and only if, the circuit is linear. Learn what that "if" buys, and learn to notice the moment it stops being true, because nature is full of circuits where it does.',
  sections: [
    {
      stage: 'history',
      title: 'Helmholtz and the additivity of effects',
      blocks: [
        { kind: 'prose', text: `The idea that effects of separate causes simply add is older than electrical engineering: Daniel Bernoulli used it for vibrating strings in the 1750s, and Fourier built his theory of heat on it in 1822. In 1853 Hermann von Helmholtz, studying how currents distribute in conductors, stated it explicitly for electrical networks: in a network of linear conductors, the current produced in any branch by several EMFs acting together is the sum of the currents each would produce alone. In the same paper he showed that any linear network seen from two points behaves as a single EMF in series with a single resistance — thirty years before Thévenin, who rediscovered it independently in 1883.

Superposition became the backbone of linear systems theory in the twentieth century. Every method that analyses a signal as a sum of simpler pieces — Fourier series for harmonics, impulse responses, frequency response — depends on it.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why it matters',
      blocks: [
        { kind: 'prose', text: `Real systems are driven by several sources at once: a converter's DC link sees both the rectifier and the inverter; a grid bus is fed by several generators; a measured voltage is a 50 Hz fundamental plus harmonics plus noise. Superposition lets each be considered separately:

- **Analysis by parts.** Solve the circuit once per source and add.
- **Harmonic analysis.** Treat each harmonic frequency as a separate source, solve the circuit at that frequency, and add the results. Power-quality studies are built on this.
- **Sensitivity.** Ask "how much does output change per volt of this source?" — a question that only has a fixed answer in a linear system.

Just as important is knowing where it fails. Power does not superpose. Non-linear devices do not superpose. Treating them as if they do is a classic source of error.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'The procedure',
      blocks: [
        { kind: 'prose', text: `To find a voltage or current in a linear circuit with several independent sources:

1. **Keep one source**, and switch off all the others:
   - an independent voltage source switched off becomes a **short circuit** (zero volts);
   - an independent current source switched off becomes an **open circuit** (zero amperes).
2. **Solve** the simplified circuit for the quantity you want.
3. **Repeat** for each source in turn.
4. **Add** the results, with signs.

Dependent sources are never switched off: they are part of the circuit's structure, like resistors, and they respond to whichever independent source is acting.

The switched-off versions are not arbitrary. A voltage source at zero volts is a wire; a current source at zero amperes is a break. Internal resistances stay in place, because they are part of the circuit, not the source.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Two people pushing a cart',
      blocks: [
        { kind: 'prose', text: `If the cart moves in proportion to the push, two people pushing produce the sum of what each would produce alone. If the cart only moves once a threshold of push is reached — static friction — that is no longer true: each alone might move it not at all, while together they move it a lot. Linearity is the property that rules out thresholds, saturation and any other change of behaviour with amplitude.

A system is linear when two things hold together:

- **Homogeneity:** doubling the input doubles the output.
- **Additivity:** the response to two inputs together is the sum of the responses to each.

Resistors, capacitors and inductors with constant values, ideal transformers and controlled sources with constant gain are linear. Diodes, transistors in switching mode, saturating iron, arcs and anything with a threshold are not.` },
        { kind: 'callout', tone: 'limit', title: 'Power never superposes', text: `Power is a product of voltage and current, or a square. If $I = I_a + I_b$, then $I^2R = I_a^2R + I_b^2R + 2I_aI_bR$. The cross-term is missing from the sum of separate powers. Find the total voltage and current by superposition first, then compute the power. (The one exception is when the components are at different frequencies and you average over time: then the cross-terms average to zero, which is why harmonic powers do add.)` },
      ],
    },
    {
      stage: 'physics',
      title: 'Why linear circuits superpose',
      blocks: [
        { kind: 'prose', text: `A circuit's equations, from [[circ-04|nodal]] or [[circ-05|mesh]] analysis, are $\\mathbf{G}\\mathbf{v} = \\mathbf{i}$, where the matrix depends only on the passive elements and the right-hand side only on the independent sources. Split the sources into two sets: $\\mathbf{i} = \\mathbf{i}_a + \\mathbf{i}_b$. Then $\\mathbf{v} = \\mathbf{G}^{-1}\\mathbf{i}_a + \\mathbf{G}^{-1}\\mathbf{i}_b$. That is superposition, and it holds because matrix multiplication is linear and $\\mathbf{G}$ does not depend on the voltages.

The proof shows exactly when it fails: when an element's value depends on the voltage or current across it. Then $\\mathbf{G}$ changes with the operating point. A diode's conductance depends on its voltage; an iron-cored inductor's inductance falls when it saturates; a filament's resistance rises as it heats. In each case the matrix is a function of the solution, and adding solutions no longer gives a solution.

**Small-signal linearisation** rescues much of electronics: around a fixed operating point, a non-linear element behaves linearly for small variations. Transistor amplifiers are analysed by finding the DC operating point non-linearly, then superposing small AC signals linearly around it.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Linearity, formally',
      blocks: [
        { kind: 'equation',
          tex: 'y(\\alpha x_1 + \\beta x_2) = \\alpha\\,y(x_1) + \\beta\\,y(x_2)',
          name: 'Linearity',
          meaning: `A system is linear if the response to any weighted sum of inputs is the same weighted sum of the separate responses. This single condition combines homogeneity and additivity, and it is what superposition requires.`,
          symbols: [
            { sym: 'x', desc: 'input (source value)', unit: 'V or A' },
            { sym: 'y', desc: 'response (any voltage or current)', unit: 'V or A' },
          ] },
        { kind: 'equation',
          tex: 'y = \\sum_k a_k\\,x_k',
          name: 'Response of a linear resistive circuit',
          meaning: `Any voltage or current in a linear resistive circuit is a fixed weighted sum of the independent source values. The weights $a_k$ (gains, transfer resistances, transfer conductances) depend only on the circuit. Superposition is the method of finding them one at a time.`,
          symbols: [{ sym: 'a_k', desc: 'sensitivity to source $k$', unit: 'varies' }] },
        { kind: 'equation',
          tex: 'P_{\\text{avg}} = \\sum_h I_h^2 R, \\qquad I_{\\text{rms}} = \\sqrt{\\sum_h I_h^2}',
          name: 'Harmonics: when power does add',
          meaning: `For components at different frequencies, the time-averaged cross-terms vanish, so average powers and squared RMS values add. That is why total harmonic losses are the sum of losses at each harmonic, and why the RMS of a distorted current is the root-sum-square of its components.`,
          symbols: [{ sym: 'I_h', desc: 'RMS current at harmonic $h$', unit: 'A' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Superposition, and the power trap',
      blocks: [
        { kind: 'example',
          title: 'A voltage source and a current source',
          given: `A 12 V source with $4\\ \\Omega$ in series feeds node A. A 2 A current source also feeds node A. A $6\\ \\Omega$ load connects A to the return.`,
          find: `The load voltage by superposition, and the load power — correctly, and by the tempting wrong method.`,
          steps: [
            { text: `**Voltage source alone** (current source open): a divider.`, tex: 'V_A\' = 12\\times\\frac{6}{4+6} = 7.2\\ \\mathrm{V}' },
            { text: `**Current source alone** (voltage source shorted): the 2 A sees $4 \\parallel 6 = 2.4\\ \\Omega$.`, tex: 'V_A\'\' = 2\\times2.4 = 4.8\\ \\mathrm{V}' },
            { text: `**Total:**`, tex: 'V_A = 7.2 + 4.8 = 12.0\\ \\mathrm{V}' },
            { text: `**Power, correctly**, from the total voltage:`, tex: 'P = \\frac{12.0^2}{6} = 24.0\\ \\mathrm{W}' },
            { text: `**Power, wrongly**, adding the separate powers:`, tex: '\\frac{7.2^2}{6} + \\frac{4.8^2}{6} = 8.64 + 3.84 = 12.5\\ \\mathrm{W}' },
          ],
          answer: `$V_A = 12.0$ V and the load dissipates 24.0 W. Adding the separate powers gives 12.5 W — wrong by nearly half, the missing cross-term $2 \\times 7.2 \\times 4.8/6 = 11.5$ W.`,
          check: `Node A at 12 V means no current flows in the 4 Ω resistor — the voltage source delivers nothing, and the current source supplies the whole 2 A through the load: $2^2 \\times 6 = 24$ W ✓. A nice coincidence to spot, and a reminder that superposition gives voltages and currents, never powers.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Superposition at work',
      blocks: [
        { kind: 'prose', text: `**Harmonic studies.** A non-linear load (a rectifier, a drive) is modelled as a set of harmonic current sources. The network, linear at each frequency, is solved once per harmonic, and the results are combined to predict voltage distortion at each bus. This is the standard method of harmonic analysis in [[pq-01|power quality]].

**Fault analysis.** Fault currents are computed as the pre-fault load flow plus the change caused by a fictitious source at the fault point, solved separately and added. Protection relays exploit the same idea: they compare "pure fault" quantities (measured minus pre-fault) to detect and locate faults fast.

**Small-signal design.** Amplifiers, control loops and converter models are linearised around an operating point and analysed with superposition of small perturbations.

**DC offset plus AC.** A sensor signal riding on a bias, a fault current with a decaying DC offset: each part analysed separately and added.

**Measurement.** Instrument errors from several independent sources combine — deterministic ones add linearly, random ones as root-sum-square — another form of superposition.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Using linearity, and checking it',
      blocks: [
        { kind: 'prose', text: `**Check that the model is linear over the range you care about.** A transformer is linear until its core saturates; a cable until it heats enough to change its resistance appreciably; an amplifier until it clips. Superposition results outside that range are fiction.

**Neutral currents from harmonics.** In a balanced three-phase system, fundamental currents in the neutral cancel. Third-harmonic currents (and every multiple of three) are in phase in all three lines and *add* in the neutral. Superposition, applied per harmonic, predicts neutral currents that can exceed the phase currents in buildings full of single-phase electronic loads. Problem 3 works it out.

**Report which superposition you used.** For losses: superpose currents, then square. For RMS: root-sum-square of different frequencies. For instantaneous values: add the waveforms. Most errors come from mixing these.

**Testing for linearity.** Double the input and see if the output doubles; apply two inputs separately and together and compare. Simple tests that settle arguments.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where superposition fails',
      blocks: [
        { kind: 'prose', text: `**Non-linear elements.** Diodes, saturating magnetics, arcs, thermistors, switching converters as large-signal devices, constant-power loads. Superposition must be replaced by iteration or simulation of the whole.

**Power and energy.** Never superpose these directly, except time-averaged power at distinct frequencies.

**Switched circuits.** A converter changes its topology every switching period. Each topology is linear, but the switching makes the whole non-linear; averaged models restore approximate linearity for control design.

**Large-signal transients.** A motor starting, a transformer energising (inrush), a fault arc: all non-linear events where linear models give qualitatively wrong answers.

**Dependent sources stay on.** Forgetting this is the commonest procedural error.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'c6q1', type: 'numeric',
      prompt: `In a linear circuit, source A alone produces 3.0 V across a load, and source B alone produces −1.2 V across the same load. What is the load voltage with both acting?`,
      answer: 1.8, unit: 'V', tolerance: 0.01,
      solution: `By superposition: $3.0 + (-1.2) = 1.8$ V. Signs matter: the second source opposes the first at this load.`,
      hint: `Add the separate responses with their signs.`,
    },
    {
      id: 'c6q2', type: 'mcq',
      prompt: `When applying superposition, how is an independent current source switched off?`,
      choices: [
        { text: `Replaced by a short circuit`, why: 'That is for voltage sources.' },
        { text: `Replaced by an open circuit`, correct: true, why: 'Correct. Zero current means no path.' },
        { text: `Replaced by its internal resistance only`, why: 'An ideal current source has infinite internal resistance, i.e. an open circuit.' },
        { text: `Left in place`, why: 'Only dependent sources are left in place.' },
      ],
      solution: `A current source set to zero amperes passes no current whatever the voltage across it: an open circuit. A voltage source set to zero volts has no voltage whatever the current: a short circuit. Dependent sources remain active throughout.`,
    },
    {
      id: 'c6q3', type: 'mcq',
      prompt: `Two sources each alone deliver 10 W to a resistor. With both acting in phase, the resistor dissipates:`,
      choices: [
        { text: `20 W`, why: 'Power does not superpose.' },
        { text: `40 W`, correct: true, why: 'Correct. Currents add to twice, and power goes as current squared.' },
        { text: `10 W`, why: 'Both sources add current.' },
        { text: `It cannot be determined`, why: 'For in-phase, equal contributions it can.' },
      ],
      solution: `Each source alone drives current $I$, dissipating $I^2R = 10$ W. Together, in phase, the current is $2I$ and the power $4I^2R = 40$ W. Had they been in antiphase, the currents would cancel and the power would be zero. Superpose the currents; never the powers.`,
    },
    {
      id: 'c6q4', type: 'mcq',
      prompt: `Why can superposition not be applied directly to a circuit containing a diode carrying a large current?`,
      choices: [
        { text: `Because diodes only conduct one way`, why: 'Directionality is a symptom; the root cause is non-linearity.' },
        { text: `Because the diode’s current is not proportional to its voltage, so the circuit equations depend on the solution`, correct: true, why: 'Correct.' },
        { text: `Because diodes generate power`, why: 'A diode absorbs power.' },
        { text: `Because superposition needs at least two sources`, why: 'The issue is the element, not the number of sources.' },
      ],
      solution: `Superposition requires the circuit's equations to have fixed coefficients. A diode's current rises exponentially with voltage, so its effective conductance depends on where it is operating. The response to two inputs together is not the sum of the separate responses. For small variations about a fixed operating point, the diode can be linearised, and superposition applies to those small signals.`,
    },
    {
      id: 'c6q5', type: 'mcq',
      prompt: `A current contains 100 A at 50 Hz and 30 A at 250 Hz (both RMS). What is its total RMS value?`,
      choices: [
        { text: `130 A`, why: 'RMS values at different frequencies do not add linearly.' },
        { text: `104 A`, correct: true, why: 'Correct. $\\sqrt{100^2 + 30^2} = 104.4$ A.' },
        { text: `70 A`, why: 'Components at different frequencies do not cancel on average.' },
        { text: `100 A`, why: 'The harmonic adds heating.' },
      ],
      solution: `Components at different frequencies are orthogonal over a period, so their squares add: $\\sqrt{100^2 + 30^2} = 104.4$ A. The harmonic increases heating by $(104.4/100)^2 - 1 = 9$ %, even though the peak and the reading on an average-responding meter may suggest otherwise.`,
    },
  ],

  problems: [
    {
      id: 'c6p1', level: 1,
      statement: `A 9 V source with $3\\ \\Omega$ in series and a 6 V source with $6\\ \\Omega$ in series both feed node A, which connects to ground through $2\\ \\Omega$. Find $V_A$ by superposition.`,
      solution: `**9 V alone** (6 V shorted): the 6 Ω and 2 Ω are in parallel: 1.5 Ω. $V_A' = 9 \\times 1.5/(3 + 1.5) = 3.0$ V.

**6 V alone** (9 V shorted): 3 Ω ∥ 2 Ω = 1.2 Ω. $V_A'' = 6 \\times 1.2/(6 + 1.2) = 1.0$ V.

**Total:** $V_A = 4.0$ V.

Check by Millman: $V_A = (9/3 + 6/6)/(1/3 + 1/6 + 1/2) = 4/1 = 4.0$ V ✓.`,
      answer: `$V_A = 4.0$ V (3.0 V from the 9 V source, 1.0 V from the 6 V source).`,
    },
    {
      id: 'c6p2', level: 2,
      statement: `A resistive temperature sensor is read by a circuit whose output is $V_o = a_1V_{\\text{ref}} + a_2V_{\\text{off}} + a_3V_n$, where $V_{\\text{ref}}$ is a 2.5 V reference, $V_{\\text{off}}$ an amplifier offset, and $V_n$ supply noise. By superposition you measure: changing $V_{\\text{ref}}$ by 10 mV changes $V_o$ by 8 mV; injecting 1 mV offset changes $V_o$ by 25 mV; 100 mV of supply ripple produces 0.5 mV at the output.

Find each sensitivity. If the reference drifts ±2 mV, the offset is ±0.2 mV and the ripple 50 mV, estimate the worst-case and the root-sum-square output error. Which should you fix first?`,
      solution: `**Sensitivities** (each measured with the others held constant — superposition in practice):

- $a_1 = 8/10 = 0.8$
- $a_2 = 25/1 = 25$
- $a_3 = 0.5/100 = 0.005$ (a supply rejection of 46 dB)

**Error contributions:**

- Reference: $0.8 \\times 2 = 1.6$ mV
- Offset: $25 \\times 0.2 = 5.0$ mV
- Ripple: $0.005 \\times 50 = 0.25$ mV

**Worst case** (all aligned): $1.6 + 5.0 + 0.25 = 6.85$ mV.

**Root-sum-square** (independent, random): $\\sqrt{1.6^2 + 5.0^2 + 0.25^2} = 5.26$ mV.

**Fix the offset first.** It dominates either way. Remove it by auto-zero calibration, a chopper-stabilised amplifier, or by reducing the gain that multiplies it. Halving the reference drift would barely change the total; halving the offset nearly halves it.

**General method.** Superposition turns an error budget into a table: each source, its sensitivity, its size, its contribution. The largest entry is always the one to attack.`,
      answer: `$a_1 = 0.8$, $a_2 = 25$, $a_3 = 0.005$. Contributions 1.6, 5.0 and 0.25 mV: worst case 6.85 mV, RSS 5.3 mV. The amplifier offset dominates; fix it first.`,
    },
    {
      id: 'c6p3', level: 3,
      statement: `An office building’s three-phase four-wire supply feeds mainly single-phase IT loads. Each phase current contains 100 A of fundamental, 70 A of 3rd harmonic and 40 A of 5th harmonic (RMS), balanced across phases.

Using superposition per harmonic, find the phase RMS current, the neutral current, and the ratio of neutral to phase current. What does this imply for neutral sizing and transformer heating?`,
      solution: `**Phase RMS** — different frequencies add in quadrature:

$$I_{\\text{ph}} = \\sqrt{100^2 + 70^2 + 40^2} = \\sqrt{16\\,500} = 128.5\\ \\text{A}$$

**Neutral current, harmonic by harmonic.** The neutral carries the sum of the three phase currents. Apply superposition to each harmonic separately:

- *Fundamental:* three currents 120° apart sum to zero.
- *5th harmonic:* the phase shifts become $5 \\times 120° = 600° \\equiv 240°$: still three equal phasors 120° apart (in reverse order). They sum to zero.
- *3rd harmonic:* the shifts become $3 \\times 120° = 360° \\equiv 0°$. All three are in phase. They **add**: $3 \\times 70 = 210$ A.

$$I_N = 210\\ \\text{A}$$

**Ratio:** $210/128.5 = 1.63$. The neutral carries 63 % more current than any phase conductor.

**Implications.**

- *Neutral sizing.* A reduced or even equal-size neutral would overheat. Standards (for example IEC 60364-5-52) require the neutral to be sized for the third-harmonic content, and above about a third of third harmonic in the phase current, the cable is sized on the neutral current. Many installations now use a double-size neutral for IT-dominated loads.
- *Neutral voltage.* 210 A through the neutral impedance raises the neutral–earth voltage at the far end, a nuisance for sensitive equipment.
- *Transformer heating.* In a delta–star transformer, the triplen currents circulate in the delta winding instead of reaching the supply, heating the transformer while being invisible upstream. Harmonic currents also raise eddy losses roughly in proportion to $h^2 I_h^2$, so transformers are derated (K-factor rated transformers exist for this) .
- *Mitigation.* Loads with power-factor-corrected (sinusoidal-input) front ends, zig-zag transformers or filters that give triplen currents a local path, and active filters.

**The lesson.** Superposition, applied one frequency at a time, predicts something that looks impossible — a return conductor carrying more than any outgoing one — and it is exactly what is measured in real buildings.`,
      answer: `Phase RMS 128.5 A; neutral 210 A (third harmonics add, fundamental and 5th cancel); neutral/phase = 1.63. Size the neutral for the triplen current (often double), derate or K-rate transformers, and reduce third-harmonic sources.`,
    },
  ],
}
