import type { WrittenLesson } from './index'

export const circ16: WrittenLesson = {
  id: 'circ-16',
  story: 'One sinusoid delivers power in pulses, a hundred times a second. Three sinusoids, a third of a cycle apart, deliver it as a perfectly steady stream — and, wound into a motor, they make a magnetic field that turns by itself. Nearly every watt you use travelled as three-phase.',
  sections: [
    {
      stage: 'history',
      title: 'Polyphase, and the victory of three',
      blocks: [
        { kind: 'prose', text: `In the late 1880s several inventors realised that two or more alternating currents, shifted in phase, could produce a rotating magnetic field and drive a motor without a commutator. Galileo Ferraris described the principle in 1888; Nikola Tesla's polyphase patents of the same year were licensed to Westinghouse, whose early systems used two phases.

Mikhail Dolivo-Dobrovolsky, working for AEG in Berlin, built a practical three-phase induction motor with a squirrel-cage rotor around 1889–1890 and argued that three phases were superior to two: fewer conductors for the same power, and a smoother rotating field. In 1891, with Oskar von Miller, AEG and the Oerlikon company, he demonstrated the Lauffen–Frankfurt transmission: about 175 km at around 15 kV three-phase, with an efficiency that astonished the experts at the Frankfurt International Electrotechnical Exhibition. After that, three-phase became the world standard for generation, transmission and industrial power.

Charles LeGeyt Fortescue's 1918 paper on **symmetrical components** gave the tool for analysing unbalanced three-phase systems — faults especially — which remains the foundation of protection engineering.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why three phases',
      blocks: [
        { kind: 'prose', text: `Three-phase solves three problems at once:

**Constant power.** In single-phase, power pulsates at twice the line frequency ([[circ-11|sinusoidal steady state]]), causing torque ripple in motors and ripple in rectified DC. In a balanced three-phase system, the instantaneous powers of the three phases add to a constant.

**Rotating field.** Three windings spaced 120° apart and fed with three currents 120° apart in time produce a magnetic field of constant strength that rotates at synchronous speed. Induction and synchronous motors need nothing else to start and run: the most robust, cheapest motors in existence.

**Conductor economy.** For the same power, the same maximum voltage between conductors and the same losses, a three-phase three-wire line uses 75 % of the conductor material of a single-phase line. The return conductors of the three phases are, in effect, shared.

Why not more phases? Six or twelve phases are used inside rectifiers and some machines, but for transmission, three is the smallest number that gives constant power and a rotating field, and every extra phase costs another conductor, insulator and breaker pole.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Star and delta',
      blocks: [
        { kind: 'prose', text: `A three-phase source produces three voltages of equal magnitude, 120° apart: $V\\angle0°$, $V\\angle{-120°}$, $V\\angle{+120°}$, in the sequence a–b–c. They can be connected in two ways.

**Star (wye, Y).** One end of each winding joined to a common **neutral** point. The voltage of each phase to neutral is the **phase voltage**; the voltage between two lines is the **line voltage**, the phasor difference of two phase voltages. Because they are 120° apart, the difference has magnitude $\\sqrt3$ times the phase voltage and leads by 30°. A 230 V phase voltage gives 400 V between lines. In star, line current equals phase current.

**Delta (mesh, Δ).** The three windings connected end to end in a triangle, the lines taken from the corners. Each winding sits across the line voltage. The line current is the phasor difference of two winding currents: $\\sqrt3$ times the phase current, lagging by 30°.

Loads can be connected in star or delta too, independently of the source. A star system with its neutral brought out (four wires) can supply single-phase loads between line and neutral at 230 V and three-phase loads at 400 V: the standard low-voltage distribution system in most of the world.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Three arrows that sum to nothing',
      blocks: [
        { kind: 'prose', text: `Draw the three phase-voltage phasors: three equal arrows at 120° to one another, like a Mercedes star. Place them tip to tail and they close into an equilateral triangle: their sum is zero. The sides of that triangle are the line voltages, each $\\sqrt3$ times longer than the arrows.

If the load is balanced, the three currents are also equal and 120° apart, so they also sum to zero. The neutral wire of a balanced star system carries nothing — which is why high-voltage transmission lines have no neutral conductor at all.

The instantaneous power of each phase is a constant plus a double-frequency ripple. The three ripples are 240° apart in time (twice 120°), so they too cancel exactly. What remains is three times the average power of one phase, flowing smoothly. A three-phase generator therefore feels a steady torque, and a three-phase motor delivers one.` },
        { kind: 'callout', tone: 'units', title: 'Which voltage is "400 V"?', text: `Three-phase systems are named by their **line** voltage: a "400 V system" has 400 V between lines and 230 V from line to neutral; "11 kV" and "400 kV" are line voltages too. When a formula uses phase quantities, convert. Most three-phase errors are $\\sqrt3$ errors.` },
      ],
    },
    {
      stage: 'physics',
      title: 'The per-phase equivalent and unbalance',
      blocks: [
        { kind: 'prose', text: `**Per-phase analysis.** In a balanced system, every phase behaves identically except for a 120° shift. So solve one phase — phase a, line to neutral, with delta loads converted to their star equivalents ($Z_Y = Z_\\Delta/3$, from [[circ-03|the delta–star transformation]]) — and obtain the others by rotation. Total power is three times the per-phase power. This single-line, per-phase picture is how nearly all power-system studies are done.

**Unbalance.** Real systems are never perfectly balanced. Single-phase loads are spread unevenly; lines are not perfectly transposed; faults are almost always unbalanced. Then the neutral carries the phasor sum of the line currents, the phase voltages become unequal, and the per-phase shortcut fails.

**Symmetrical components.** Fortescue showed that any set of three unbalanced phasors is the sum of three balanced sets: a **positive sequence** (a–b–c, the normal rotation), a **negative sequence** (a–c–b, rotating backwards), and a **zero sequence** (three equal phasors in phase). Each sequence sees its own impedance and can be analysed with per-phase methods; the results are added. Negative-sequence voltage applied to a motor produces a backward-rotating field that heats the rotor; zero-sequence currents flow only where there is a neutral or earth path. Protection relays and fault-diagnosis methods use sequence components as their primary features.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Line, phase and power',
      blocks: [
        { kind: 'equation',
          tex: 'V_L = \\sqrt3\\,V_{\\text{ph}}, \\quad I_L = I_{\\text{ph}} \\ \\ (\\text{star}); \\qquad V_L = V_{\\text{ph}}, \\quad I_L = \\sqrt3\\,I_{\\text{ph}} \\ \\ (\\text{delta})',
          name: 'Star and delta relations (balanced)',
          meaning: `In star, line voltage is $\\sqrt3$ times phase voltage and leads it by 30°. In delta, line current is $\\sqrt3$ times phase current and lags it by 30°. The factor $\\sqrt3$ is the length of a side of the equilateral triangle formed by three unit phasors.`,
          symbols: [
            { sym: 'V_L, I_L', desc: 'line voltage and line current', unit: 'V, A' },
            { sym: 'V_{\\text{ph}}, I_{\\text{ph}}', desc: 'phase (winding) voltage and current', unit: 'V, A' },
          ] },
        { kind: 'equation',
          tex: 'P = \\sqrt3\\,V_L I_L\\cos\\phi, \\qquad Q = \\sqrt3\\,V_L I_L\\sin\\phi, \\qquad S = \\sqrt3\\,V_L I_L',
          name: 'Three-phase power (balanced)',
          meaning: `Valid for star and delta alike. $\\phi$ is the angle between each phase voltage and its phase current — the load impedance angle — not the angle between line voltage and line current.`,
          symbols: [] },
        { kind: 'derivation',
          title: 'Why balanced three-phase power is constant',
          steps: [
            { tex: 'p_a = VI[\\cos\\phi + \\cos(2\\omega t - \\phi)]', why: 'Instantaneous power of one phase (RMS $V$, $I$): an average plus a double-frequency term, as in [[circ-14|AC power]].' },
            { tex: 'p_b,\\ p_c: \\ \\cos(2\\omega t - \\phi \\mp 240°)', why: 'Phases b and c are shifted by ∓120° in time, so their double-frequency terms are shifted by ∓240°.' },
            { tex: 'p_a + p_b + p_c = 3VI\\cos\\phi', why: 'Three equal cosines 120° (or 240°) apart sum to zero, leaving only the averages.' },
          ],
          result: `The total instantaneous power of a balanced three-phase system is constant, equal to its average. That steady power flow is why three-phase generators run without torque pulsation and three-phase rectifiers need far less smoothing than single-phase ones.` },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Same impedances, two connections',
      blocks: [
        { kind: 'example',
          title: 'Star versus delta on 400 V',
          given: `Three identical impedances of $20\\angle30°\\ \\Omega$ on a 400 V, 50 Hz three-phase supply, connected first in star, then in delta.`,
          find: `Phase and line currents and total power in each case.`,
          steps: [
            { text: `**Star.** Each impedance sees the phase voltage, $400/\\sqrt3 = 230.9$ V:`, tex: 'I_{\\text{ph}} = I_L = \\frac{230.9}{20} = 11.55\\ \\mathrm{A}' },
            { text: `**Star power:**`, tex: 'P = \\sqrt3\\times400\\times11.55\\times\\cos30° = 6.93\\ \\mathrm{kW}' },
            { text: `**Delta.** Each impedance sees the full 400 V:`, tex: 'I_{\\text{ph}} = \\frac{400}{20} = 20\\ \\mathrm{A}, \\quad I_L = \\sqrt3\\times20 = 34.6\\ \\mathrm{A}' },
            { text: `**Delta power:**`, tex: 'P = \\sqrt3\\times400\\times34.6\\times\\cos30° = 20.8\\ \\mathrm{kW}' },
          ],
          answer: `Star: 11.55 A per line, 6.93 kW. Delta: 20 A per winding, 34.6 A per line, 20.8 kW — exactly three times the star values.`,
          check: `Delta puts $\\sqrt3$ times the voltage on each impedance, so $\\sqrt3$ times the phase current and 3 times the power. That factor of three is the basis of the star–delta motor starter, which starts a delta-wound motor in star to cut its starting current and torque to a third, then switches to delta to run.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Three-phase everywhere',
      blocks: [
        { kind: 'prose', text: `**Generation and transmission.** Every large generator is three-phase; transmission lines carry three conductors (often bundled), and the earth or shield wires carry little current in normal operation.

**Distribution.** Medium-voltage feeders are usually three-wire; the distribution transformer (typically delta–star) creates a four-wire 230/400 V system, with single-phase customers spread across the phases.

**Motors.** Three-phase induction motors drive most industrial machinery — pumps, fans, compressors, conveyors — and account for a large share of all electricity consumed.

**Converters.** Three-phase rectifiers (six-pulse, twelve-pulse) and inverters underlie drives, HVDC, battery storage and grid-scale solar. The DC link of a three-phase rectifier has a ripple at six times the line frequency, much smaller than single-phase.

**Protection and diagnosis.** Earth-fault protection measures zero-sequence current (the residual sum of the three line currents); negative-sequence relays protect machines from unbalance; fault classifiers distinguish single-line-to-ground, line-to-line and three-phase faults by their sequence signatures.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Working with three phases',
      blocks: [
        { kind: 'prose', text: `**Balance single-phase loads.** Distribute them across the phases to keep the neutral current and the voltage unbalance low. Unbalance raises losses in the transformer and neutral, and harms three-phase motors.

**Phase sequence matters.** Reversing any two lines reverses a motor's direction. Check rotation before coupling machines, and phase sequence before paralleling supplies.

**Neutral sizing.** In balanced linear loads the neutral carries little. With single-phase electronic loads, third-harmonic currents add in the neutral ([[circ-06|superposition]]) and can exceed the phase current.

**Voltage unbalance limits.** EN 50160 limits negative-sequence voltage unbalance on public networks to 2 % (95 % of ten-minute values over a week). Motors are derated when unbalance exceeds about 1 %, because a small negative-sequence voltage drives a large negative-sequence current through the motor's low locked-rotor impedance (Problem 3).

**Single-phasing.** If one phase of a supply to a running motor opens (a blown fuse), the motor may keep turning on two phases, drawing much more current and overheating. Motor protection relays detect the loss of a phase from the current unbalance.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Beyond the balanced picture',
      blocks: [
        { kind: 'prose', text: `**Balanced analysis is an idealisation.** Per-phase methods are exact only for balanced systems; unbalanced conditions need full three-phase or sequence-component analysis.

**Sequence networks assume symmetry of the network.** Symmetrical components decouple neatly only if the network itself is symmetrical; untransposed lines and some transformer connections couple the sequences.

**Harmonics behave by sequence.** In a balanced system, the 5th harmonic is negative sequence, the 7th positive and the triplen harmonics zero sequence. Their effects on motors and neutrals differ accordingly.

**Converter-dominated grids.** Inverters may limit or control their negative-sequence current deliberately, so faults in such grids do not always show the sequence signatures that conventional protection expects — a live problem in microgrid protection and diagnosis.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'c16q1', type: 'numeric',
      prompt: `A balanced 400 V three-phase load draws 50 kW at power factor 0.90. What is the line current?`,
      answer: 80.2, unit: 'A', tolerance: 0.02,
      solution: `$I_L = P/(\\sqrt3 V_L\\cos\\phi) = 50\\,000/(1.732 \\times 400 \\times 0.9) = 80.2$ A.`,
      hint: `$P = \\sqrt3 V_L I_L\\cos\\phi$.`,
    },
    {
      id: 'c16q2', type: 'mcq',
      prompt: `In a 230/400 V four-wire system, what voltage appears between two line conductors?`,
      choices: [
        { text: `230 V`, why: 'That is line to neutral.' },
        { text: `400 V`, correct: true, why: 'Correct. $\\sqrt3 \\times 230 = 398 \\approx 400$ V.' },
        { text: `460 V`, why: 'Phase voltages are 120° apart, not 180°, so they do not add arithmetically.' },
        { text: `0 V`, why: 'The lines are at different phases.' },
      ],
      solution: `The line voltage is the phasor difference of two phase voltages 120° apart: $\\sqrt3$ times the phase voltage. 230 V × 1.732 = 398 V, nominally 400 V.`,
    },
    {
      id: 'c16q3', type: 'mcq',
      prompt: `What current flows in the neutral of a perfectly balanced, linear star load?`,
      choices: [
        { text: `Three times the line current`, why: 'The phasors cancel.' },
        { text: `The line current`, why: 'The three currents sum, not one of them.' },
        { text: `Zero`, correct: true, why: 'Correct. Three equal currents 120° apart sum to zero.' },
        { text: `$\\sqrt3$ times the line current`, why: 'That is the delta line-to-phase ratio.' },
      ],
      solution: `Three equal phasors at 120° close into a triangle; their sum is zero. A balanced star load needs no neutral, which is why transmission lines have three conductors. With unbalance, or triplen harmonics, the neutral current is no longer zero.`,
    },
    {
      id: 'c16q4', type: 'mcq',
      prompt: `A star–delta starter starts a delta-rated motor connected in star. By what factor are the starting line current and torque reduced?`,
      choices: [
        { text: `To 1/√3`, why: 'The winding voltage falls by √3, but line current falls by 3.' },
        { text: `To 1/3`, correct: true, why: 'Correct. Winding voltage and current fall by √3; line current in delta was √3 times winding current; torque goes as voltage squared.' },
        { text: `To 1/2`, why: 'No.' },
        { text: `They are unchanged`, why: 'Reducing the winding voltage reduces both.' },
      ],
      solution: `In star, each winding sees $V_L/\\sqrt3$ instead of $V_L$: its current falls by $\\sqrt3$. In delta, line current was $\\sqrt3$ times winding current; in star it equals winding current. Overall, line current falls by $\\sqrt3 \\times \\sqrt3 = 3$. Torque is proportional to winding voltage squared, so it falls to a third too — which is why star–delta starting suits only light starting loads.`,
    },
    {
      id: 'c16q5', type: 'mcq',
      prompt: `Why is the total instantaneous power of a balanced three-phase system constant?`,
      choices: [
        { text: `Because three-phase uses DC`, why: 'It is AC in every phase.' },
        { text: `Because the double-frequency ripples of the three phases are 240° apart and cancel`, correct: true, why: 'Correct.' },
        { text: `Because the neutral absorbs the ripple`, why: 'A balanced system needs no neutral.' },
        { text: `Because the load is purely resistive`, why: 'It is constant for any balanced load, resistive or reactive.' },
      ],
      solution: `Each phase's instantaneous power is its average plus a ripple at $2\\omega$. The phases are 120° apart, so their ripples are 240° apart — three equal sinusoids evenly spaced, which sum to zero. The total is constant: $3VI\\cos\\phi$.`,
    },
  ],

  problems: [
    {
      id: 'c16p1', level: 1,
      statement: `A three-phase motor is rated 22 kW output, 400 V, efficiency 92 %, PF 0.86. Find its input power, line current, and the reactive power it draws.`,
      solution: `Input $P = 22/0.92 = 23.9$ kW.

$I_L = 23\\,900/(\\sqrt3 \\times 400 \\times 0.86) = 40.1$ A.

$S = 23.9/0.86 = 27.8$ kVA; $Q = \\sqrt{27.8^2 - 23.9^2} = 14.2$ kvar.

The nameplate kW is mechanical *output*; the electrical input is larger by the inverse of the efficiency. Cable and protection sizing use the line current, about 40 A here.`,
      answer: `23.9 kW input, 40.1 A, 14.2 kvar.`,
    },
    {
      id: 'c16p2', level: 2,
      statement: `A four-wire 400 V supply feeds unbalanced single-phase loads: phase a 20 A at unity PF, phase b 10 A at unity PF, phase c 15 A at unity PF (each relative to its own phase voltage). Find the neutral current. What would it be if all three phases carried 15 A?`,
      solution: `Phase voltages are at 0°, −120° and +120°; at unity PF, the currents share these angles.

$I_a = 20\\angle0° = 20$

$I_b = 10\\angle{-120°} = -5 - j8.66$

$I_c = 15\\angle120° = -7.5 + j12.99$

**Neutral current** (the sum, returning through the neutral):

$I_N = (20 - 5 - 7.5) + j(-8.66 + 12.99) = 7.5 + j4.33 = 8.66\\angle30°$ A.

**Balanced at 15 A each:** $I_N = 0$.

The neutral carries 8.66 A, much less than the arithmetic difference between phases might suggest, but far from zero. It causes a voltage drop in the neutral conductor, which shifts the star point and makes the phase voltages at the loads unequal — the lightly loaded phase rises, the heavily loaded one falls. Spreading single-phase loads evenly across phases keeps this small.`,
      answer: `$I_N = 8.66\\angle30°$ A; zero if balanced at 15 A per phase.`,
    },
    {
      id: 'c16p3', level: 3,
      statement: `Measured phase voltages at a motor’s terminals are $V_a = 230\\angle0°$, $V_b = 220\\angle{-120°}$, $V_c = 225\\angle{120°}$ V. Using the operator $a = 1\\angle120°$, compute the positive- and negative-sequence voltages and the voltage unbalance factor $V_2/V_1$.

The motor’s negative-sequence impedance is about 0.17 per unit (close to its locked-rotor impedance). Estimate its negative-sequence current in per unit and explain the consequence. How could sequence quantities serve as fault features in a diagnosis system?`,
      solution: `**Sequence voltages.**

$$V_1 = \\tfrac13(V_a + aV_b + a^2V_c), \\qquad V_2 = \\tfrac13(V_a + a^2V_b + aV_c)$$

*Positive sequence.* $aV_b = 220\\angle0°$; $a^2V_c = 225\\angle360° = 225\\angle0°$. So $V_1 = \\tfrac13(230 + 220 + 225) = 225.0$ V.

*Negative sequence.* $a^2V_b = 220\\angle120° = -110 + j190.5$; $aV_c = 225\\angle240° = -112.5 - j194.9$. Sum with $V_a$: $7.5 - j4.33$, magnitude 8.66. So $V_2 = 2.89$ V.

**Unbalance factor:** $V_2/V_1 = 2.89/225 = 1.28$ %. Within the 2 % EN 50160 limit for networks.

**Motor negative-sequence current.** The negative-sequence field rotates backwards; relative to the rotor, its slip is nearly 2, so the motor presents roughly its locked-rotor impedance, about 0.17 pu:

$$I_2 \\approx \\frac{0.0128}{0.17} = 0.075\\ \\text{pu}$$

7.5 % of rated current flows as negative sequence. It induces currents at nearly twice the line frequency in the rotor, where skin effect makes the rotor resistance high, so the extra heating is disproportionate. A small voltage unbalance produces a current unbalance about six times larger, which is why motors are derated for unbalance above about 1 % and why motor protection relays monitor negative-sequence current.

**Sequence quantities as fault features.**

- *Zero sequence* ($I_0 = \\tfrac13(I_a + I_b + I_c)$) appears only with an earth path: a strong indicator of earth faults, and its magnitude relative to the phase currents helps distinguish earth faults from phase-to-phase faults.
- *Negative sequence* appears with any unbalance: phase-to-phase faults, open conductors (an open phase gives high $I_2/I_1$ with low $I_0$), unbalanced loads, and some converter faults.
- *Ratios* such as $I_2/I_1$ and $I_0/I_1$ are largely independent of load level, making them robust inputs to classifiers.
- *Angles* between sequence quantities indicate the faulted phase and the fault direction.

In converter-dominated microgrids, inverters may suppress negative-sequence current by control, weakening these signatures; a diagnosis system must then rely more on voltages, transients or learned features — which is exactly why feature design for such grids is a research problem rather than a solved one.`,
      answer: `$V_1 = 225.0$ V, $V_2 = 2.89$ V, VUF 1.28 %. Negative-sequence current ≈ 0.0128/0.17 ≈ 0.075 pu — disproportionate rotor heating, hence derating. Zero- and negative-sequence magnitudes, ratios and angles are classic fault features, though inverter control can mask them.`,
    },
  ],
}
