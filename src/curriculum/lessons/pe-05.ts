import type { WrittenLesson } from './index'

export const pe05: WrittenLesson = {
  id: 'pe-05',
  sections: [
    {
      stage: 'history',
      title: 'From the television tube to the charger in your pocket',
      blocks: [
        { kind: 'prose', text: `The **flyback** takes its name from the cathode-ray television. To sweep the electron beam across the screen and snap it back for the next line, the horizontal deflection coil's current ramped up slowly and then reversed abruptly — the "flyback". The collapsing magnetic field produced a huge voltage spike, and engineers in the 1930s and 1940s added windings to the deflection transformer to catch it: rectified, it supplied the tens of kilovolts the picture tube needed. Every television had a **flyback transformer**.

Isolated switching supplies for computers and instruments grew from the 1960s onward. Instead of a heavy 50 Hz transformer followed by a linear regulator, the mains was rectified directly, chopped at tens of kilohertz, and passed through a small high-frequency transformer. Since transformer size falls roughly in proportion to frequency ([[em-04|volts per hertz]]), the transformer shrank tenfold or more. These "off-line" supplies — the flyback at low power, the **forward** converter and the **half- and full-bridge** at higher power — were in most personal computers by the early 1980s.

From the 1990s and 2000s, efficiency rules and the demand for small supplies drove designers to **soft switching**: topologies in which the switches turn on at zero voltage, nearly eliminating switching losses. The **phase-shifted full bridge** and, especially, the **LLC resonant converter** became the standard for flat-screen televisions, servers and, now, EV chargers.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why isolation, and why a transformer at high frequency',
      blocks: [
        { kind: 'prose', text: `**Safety.** A phone charger plugged into the mains must not put mains voltage on the USB connector, even if a component fails. Safety standards (IEC 62368-1) require reinforced insulation — several kilovolts of withstand and millimetres of creepage — between mains and anything a person can touch. Only a transformer (or an optocoupler for signals) provides that barrier while transferring power.

**Large ratios.** Stepping 400 V down to 1 V with a buck would need a duty cycle of 0.0025 ([[pe-03|buck limits]]). A transformer with a turns ratio does most of the work, leaving the duty cycle in a sensible range.

**Multiple and floating outputs.** Extra windings give extra outputs, isolated from each other: a gate driver for a high-side switch, separate supplies for a control board, both polarities from one converter.

**Ground separation.** In battery systems, measurement equipment and medical devices, isolation breaks ground loops and allows outputs to float.

Why not a 50 Hz transformer and a non-isolated converter? Because at 50 Hz a transformer for 100 W weighs over a kilogram; at 100 kHz the same power passes through a core the size of a sugar cube. Isolated switching converters put the transformer *inside* the high-frequency part.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Two ways to use a transformer: store or pass',
      blocks: [
        { kind: 'prose', text: `A transformer in a switching converter can be used in two fundamentally different ways.

**Store, then release — the flyback.** Take the buck–boost converter ([[pe-01|buck–boost]]) and wind a second coil on the inductor. While the switch is on, current flows in the primary and energy is stored in the core's magnetic field; the secondary's diode is reverse-biased, so no current flows there. When the switch turns off, the stored energy forces current out of the *secondary*, through its diode, into the output. The "transformer" is really a **coupled inductor**: it never transfers power directly from primary to secondary at the same instant. Its core needs an air gap to store energy without saturating. One switch, one diode, one magnetic part: the cheapest isolated converter, used from under a watt to about 150 W.

**Pass through directly — the forward and bridge family.** Take the buck converter and insert a true transformer between the switch and the diode. While the switch is on, the transformer passes voltage straight across to the secondary, scaled by the turns ratio, and current flows into an output inductor exactly as in a buck. The transformer stores almost no energy, so it can be small and ungapped. But the magnetising current that builds up during each on-time must be **reset** — the core's flux returned to zero — every cycle, or the core walks into saturation. A forward converter uses a reset winding or clamp; half- and full-bridge converters drive the transformer alternately positive and negative, which resets it automatically and uses the core in both directions.

**Resonant — the LLC.** Drive the transformer through a series inductor and capacitor tuned near the switching frequency. The current becomes nearly sinusoidal, the switches turn on at zero voltage, and the output is controlled by varying frequency around resonance. Losses fall dramatically at high frequency.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A bucket or a pipe',
      blocks: [
        { kind: 'prose', text: `The flyback is a bucket. Fill it from the primary side, close the tap, then pour it out on the secondary side. The amount delivered per cycle is the energy the bucket holds, so the bucket (the gapped core) must be big enough for each cycle's energy, and the pouring happens only while filling stops. Simple — but the bucket gets heavy as power rises.

The forward and bridge converters are a pipe. Water flows straight through from one side to the other while the valve is open; the pipe holds almost nothing. A pipe can carry much more flow for its size than a bucket can, so these topologies win at higher power. The catch is that a little water always sticks in the pipe (the magnetising current), and it must be drained every cycle (reset) or the pipe clogs (saturates).

The leakage inductance is a puddle on the floor in both cases: energy that went into the transformer but does not link to the other winding. When the switch opens, that puddle has nowhere to go, and it splashes as a voltage spike on the switch. It must be mopped up — dissipated in a snubber or clamp, or, in the cleverer topologies, recycled.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Turns, gaps, leakage and reset',
      blocks: [
        { kind: 'prose', text: `**Turns ratio and duty cycle.** The turns ratio $n = N_p/N_s$ scales voltages. For the flyback, volt-second balance on the magnetising inductance (referred to the primary) gives $V_o = V_{in}D/(n(1 - D))$; for the forward, $V_o = V_{in}D/n$, just like a buck behind a transformer.

**The flyback's reflected voltage.** While the secondary conducts, the output voltage is reflected to the primary as $nV_o$, which adds to $V_{in}$ across the switch. On a 230 V mains supply with $V_{in}$ up to 375 V DC and $nV_o$ of 100–150 V, the switch must block 500 V or more, plus the leakage spike. Choosing $n$ trades switch voltage against secondary current.

**Gapped cores.** Energy in a magnetic circuit is stored mostly in its air gap, where permeability is low ([[em-03|magnetic circuits]]). The flyback's core is deliberately gapped: the gap stores the energy and stops the ferrite saturating at the peak current.

**Leakage inductance.** Flux that links only one winding. In a flyback, the leakage energy $\\tfrac12 L_{lk}I_{pk}^2$ cannot transfer to the secondary when the switch opens; it rings with the switch capacitance and drives the drain voltage up sharply. An RCD clamp catches it and burns it; an active clamp recycles it. Interleaving primary and secondary windings minimises leakage.

**Reset.** In a forward converter, the magnetising current flows in the same direction every cycle. During the off-time, the core must see an equal and opposite volt-second product, applied by a reset winding (typically 1:1 with the primary, which limits $D$ to below 0.5) or an active clamp. Bridges apply alternating polarity and need no separate reset — but any asymmetry between the two half-cycles leaves a net DC volt-second that walks the core into saturation, so series blocking capacitors or current-mode control are used.

**Zero-voltage switching.** If, before a switch turns on, the circuit's inductive current discharges the switch's output capacitance to zero, the switch turns on with no voltage across it: no $\\tfrac12 CV^2$ loss, no overlap. Resonant and phase-shifted converters are designed so this happens naturally.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Conversion ratios and stresses',
      blocks: [
        { kind: 'equation',
          tex: 'V_o = \\frac{V_{in}}{n}\\cdot\\frac{D}{1 - D}, \\qquad V_{sw,max} = V_{in} + nV_o + V_{spike}',
          name: 'Flyback (CCM)',
          meaning: `The isolated buck–boost. The switch blocks the input plus the reflected output plus the leakage spike.`,
          symbols: [{ sym: 'n', desc: 'turns ratio N_p/N_s', unit: '' }] },
        { kind: 'equation',
          tex: 'P = \\tfrac12 L_p I_{pk}^2 f_s',
          name: 'Flyback power in discontinuous mode',
          meaning: `In DCM each cycle stores and delivers the full energy $\\tfrac12 L_pI_{pk}^2$. The primary inductance and peak current set the power directly.`,
          symbols: [
            { sym: 'L_p', desc: 'primary magnetising inductance', unit: 'H' },
            { sym: 'I_{pk}', desc: 'peak primary current', unit: 'A' },
          ] },
        { kind: 'equation',
          tex: 'V_o = \\frac{V_{in}}{n}D \\quad (\\text{forward}), \\qquad D < \\frac{1}{1 + N_r/N_p}',
          name: 'Forward converter',
          meaning: `A buck behind a transformer. With a reset winding of $N_r$ turns, the duty cycle must leave time for the core to reset; for $N_r = N_p$, $D < 0.5$.`,
          symbols: [{ sym: 'N_r', desc: 'reset winding turns', unit: '' }] },
        { kind: 'equation',
          tex: 'f_r = \\frac{1}{2\\pi\\sqrt{L_r C_r}}',
          name: 'LLC series resonance',
          meaning: `At this frequency the resonant tank's impedance vanishes and the gain is set by the transformer ratio alone; it is the natural design point. Below it, gain rises; above it, it falls.`,
          symbols: [
            { sym: 'L_r, C_r', desc: 'resonant inductance and capacitance', unit: 'H, F' },
          ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'An off-line flyback, worked',
      blocks: [
        { kind: 'example',
          title: 'A 30 W, 12 V adapter',
          given: `Input: 230 V mains rectified to about 325 V DC. Output: 12 V, 30 W. Turns ratio $n = 10$. Switching at 100 kHz in discontinuous mode with primary inductance 500 µH. Leakage inductance is 2 % of $L_p$.`,
          find: `The CCM duty cycle for comparison, the switch voltage stress, the peak primary current and duty cycle in DCM, and the leakage energy loss.`,
          steps: [
            { text: `**CCM duty cycle** (for reference), from $V_o = V_{in}D/(n(1 - D))$:`, tex: '\\frac{D}{1 - D} = \\frac{nV_o}{V_{in}} = \\frac{120}{325} \\;\\Rightarrow\\; D = \\frac{120}{445} = 0.27' },
            { text: `**Switch voltage** before the leakage spike:`, tex: 'V_{sw} = 325 + 10 \\times 12 = 445\\ \\text{V}' },
            { text: `**DCM peak current** from $P = \\tfrac12 L_pI_{pk}^2 f_s$ (taking 30 W at the output, losses ignored):`, tex: 'I_{pk} = \\sqrt{\\frac{2 \\times 30}{500\\times10^{-6} \\times 10^5}} = 1.10\\ \\text{A}' },
            { text: `**DCM on-time and duty cycle**, $I_{pk} = V_{in}t_{on}/L_p$:`, tex: 't_{on} = \\frac{1.10 \\times 500\\times10^{-6}}{325} = 1.69\\ \\mu\\text{s}, \\quad D = 0.17' },
            { text: `**Leakage energy** with $L_{lk} = 10\\ \\mu\\text{H}$:`, tex: 'E = \\tfrac12 \\times 10\\times10^{-6} \\times 1.10^2 = 6.0\\ \\mu\\text{J} \\;\\Rightarrow\\; P = 6.0\\ \\mu\\text{J} \\times 10^5 = 0.60\\ \\text{W}' },
          ],
          answer: `CCM would need $D = 0.27$; the switch blocks at least 445 V (so a 650–800 V MOSFET is used once the spike is added); in DCM the primary peaks at 1.1 A with $D = 0.17$; leakage costs 0.6 W — 2 % of the output — burned in the clamp.`,
          check: `0.6 W from just 2 % leakage shows why winding construction matters so much in flybacks. With an active clamp, or a quasi-resonant controller that turns the switch on at a valley of the drain ringing, much of this loss is recovered — which is how modern 30 W adapters reach 90 % and more.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Which topology, where',
      blocks: [
        { kind: 'prose', text: `**Flyback (to ~150 W):** phone and laptop chargers, standby supplies inside every appliance, auxiliary supplies inside inverters, LED drivers, and the multi-output supplies for gate drivers.

**Forward (100–500 W):** telecom and industrial supplies, especially with low output voltage and high current, often with synchronous rectification.

**Half- and full-bridge (300 W–tens of kW):** server and telecom rectifiers, welding sets, battery chargers. The phase-shifted full bridge achieves zero-voltage switching using leakage inductance.

**LLC resonant (100 W–tens of kW):** TVs, servers, PC supplies and, increasingly, EV on-board chargers and fast-charger DC–DC stages. Very high efficiency at its design point.

**Dual active bridge (kW–MW):** two full bridges linked by a transformer, power flowing in either direction by the phase shift between them: battery storage, EV chargers that can feed the grid, and solid-state transformers.

**Gate-driver supplies:** small isolated converters, often push-pull or flyback, that power each high-side gate driver in an inverter.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Getting isolated converters right',
      blocks: [
        { kind: 'prose', text: `**The transformer is the design.** Core material and size, number of turns (set by the volts-seconds and the permitted flux density), wire (litz for high frequency), winding arrangement (interleaving for low leakage) and insulation (triple-insulated wire or margin tape for safety) are chosen together.

**Meet safety creepage and clearance.** Reinforced insulation between primary and secondary requires several millimetres of creepage on the board and through the transformer; standards specify exact distances by voltage and pollution degree.

**Clamp the leakage spike.** Size the clamp so the drain voltage stays below its rating with margin across line and load.

**Feedback across the barrier.** The output is regulated by sending an error signal back to the primary-side controller through an optocoupler (or by primary-side regulation inferred from an auxiliary winding).

**Plan for EMI.** The transformer's inter-winding capacitance couples switching edges to the secondary and to earth; a "Y" capacitor across the barrier returns that current locally, limited in value by touch-current rules. Shield windings help.

**Design for light load.** Standby-power regulations (often under 0.1 W at no load for adapters) require burst-mode operation and low controller consumption.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'The cost of the barrier',
      blocks: [
        { kind: 'prose', text: `**Magnetic parts are the bulk.** The transformer and output inductor dominate size, weight, cost and much of the loss; they cannot shrink indefinitely because core losses rise with frequency.

**Leakage and parasitics.** Leakage inductance and winding capacitance produce spikes, ringing and EMI; managing them is most of the practical difficulty.

**Flybacks scale badly.** All power passes through the gapped core's stored energy; above a few hundred watts the core, the switch's peak current and the output capacitor's ripple current all become impractical.

**Resonant converters have narrow comfortable ranges.** An LLC is superbly efficient near resonance but loses efficiency and can lose zero-voltage switching when input voltage or load vary widely; it often needs a regulated stage in front of it (a PFC boost, for instance).

**Isolation is a promise that ages.** Insulation in transformers and optocouplers degrades with temperature and time; safety certification assumes the design margins hold for the product's whole life.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'p5q1', type: 'mcq',
      prompt: `How does a flyback converter's transformer differ from a forward converter's?`,
      choices: [
        { text: `The flyback's has no secondary winding`, why: 'It has a secondary; the difference is when the secondary conducts.' },
        { text: `The flyback's stores energy during the on-time and releases it to the secondary during the off-time (a coupled inductor, gapped); the forward's transfers energy directly while the switch is on and stores very little`, correct: true, why: 'Correct. The flyback is an isolated buck–boost; the forward an isolated buck.' },
        { text: `The forward's must be gapped and the flyback's must not`, why: 'The reverse: the flyback stores energy in its gap.' },
        { text: `They are identical`, why: 'They operate on different principles and are designed very differently.' },
      ],
      solution: `In a flyback, primary and secondary never conduct together: the primary charges the core's stored energy, then the secondary empties it. The magnetic part is a coupled inductor with an air gap to store that energy. In a forward converter, the secondary conducts while the primary does, as in an ordinary transformer, and the energy is stored in a separate output inductor; the transformer core needs no gap but must be reset every cycle.`,
    },
    {
      id: 'p5q2', type: 'numeric',
      prompt: `A flyback converter in CCM has $V_{in} = 48\\ \\text{V}$, turns ratio $N_p/N_s = 2$ and duty cycle 0.4. What is its output voltage?`,
      answer: 16, unit: 'V', tolerance: 0.01,
      solution: `$$V_o = \\frac{V_{in}}{n}\\cdot\\frac{D}{1 - D} = \\frac{48}{2} \\times \\frac{0.4}{0.6} = 24 \\times 0.667 = 16\\ \\text{V}$$`,
      hint: `$V_o = (V_{in}/n)\\,D/(1 - D)$.`,
    },
    {
      id: 'p5q3', type: 'numeric',
      prompt: `A forward converter with turns ratio $N_p/N_s = 4$ operates from 48 V. What duty cycle gives a 5 V output?`,
      answer: 0.4167, unit: '(duty cycle)', tolerance: 0.005,
      solution: `$$V_o = \\frac{V_{in}}{n}D \\;\\Rightarrow\\; D = \\frac{nV_o}{V_{in}} = \\frac{4 \\times 5}{48} = 0.417$$

With a 1:1 reset winding, $D$ must stay below 0.5, so this design has a little margin for low input voltage.`,
      hint: `A forward converter is a buck behind a transformer.`,
    },
    {
      id: 'p5q4', type: 'numeric',
      prompt: `An LLC converter has $L_r = 50\\ \\mu\\text{H}$ and $C_r = 47\\ \\text{nF}$. What is its series resonant frequency, in kHz?`,
      answer: 103.8, unit: 'kHz', tolerance: 0.01,
      solution: `$$f_r = \\frac{1}{2\\pi\\sqrt{50\\times10^{-6} \\times 47\\times10^{-9}}} = \\frac{1}{2\\pi \\times 1.533\\times10^{-6}} = 103.8\\ \\text{kHz}$$`,
      hint: `$f_r = 1/(2\\pi\\sqrt{L_rC_r})$.`,
    },
    {
      id: 'p5q5', type: 'mcq',
      prompt: `Why must a forward converter's transformer core be reset every switching cycle?`,
      choices: [
        { text: `To demagnetise it for safety`, why: 'It is about saturation, not safety.' },
        { text: `Because the magnetising current builds up in one direction every on-time; without an equal and opposite volt-second product, the flux ratchets up each cycle until the core saturates`, correct: true, why: 'Correct. Volt-second balance applies to the magnetising inductance too.' },
        { text: `Because the output inductor requires it`, why: 'The output inductor has its own volt-second balance; reset concerns the transformer.' },
        { text: `To reduce copper loss`, why: 'Reset concerns flux, not winding resistance.' },
      ],
      solution: `During each on-time the primary voltage drives the core's flux up by $V_{in}t_{on}/N_p$. If nothing drives it back during the off-time, the next on-time starts from a higher flux, and within a few cycles the core saturates — its inductance collapses and the switch current spikes destructively. A reset winding, clamp or alternating-polarity drive applies the opposite volt-seconds, returning the flux to its starting point each cycle.`,
    },
  ],

  problems: [
    {
      id: 'p5p1', level: 1,
      statement: `A flyback must deliver 5 V from a DC input that varies between 120 V and 375 V (universal mains, rectified). If the MOSFET is rated 650 V and 100 V of margin is reserved for the leakage spike, what is the largest turns ratio $n$ allowed, and what is the CCM duty cycle at both input extremes with that ratio?`,
      solution: `**Switch voltage:** $V_{in,max} + nV_o + V_{spike} \\le 650$:

$$375 + 5n + 100 \\le 650 \\;\\Rightarrow\\; n \\le 35$$

**Duty cycles** with $n = 35$, from $D/(1 - D) = nV_o/V_{in} = 175/V_{in}$:

- At 120 V: $D/(1 - D) = 1.458 \\Rightarrow D = 0.59$.
- At 375 V: $D/(1 - D) = 0.467 \\Rightarrow D = 0.32$.

**Trade-off.** A larger $n$ lowers the secondary voltage stress and the secondary RMS current but raises the switch voltage; a smaller $n$ does the opposite and pushes $D$ lower at high line. Designers usually pick a reflected voltage $nV_o$ of 80–150 V for universal input.`,
      answer: `$n \\le 35$; $D$ ≈ 0.59 at 120 V and 0.32 at 375 V.`,
    },
    {
      id: 'p5p2', level: 2,
      statement: `For the 30 W flyback of the worked example, the RCD clamp holds the drain at 325 + 120 + 150 = 595 V while it absorbs the leakage energy. If the leakage inductance could be halved by interleaving the windings, by how much would the efficiency rise, from about 88 %?`,
      solution: `**Leakage loss now:** 0.60 W (worked example).

Strictly, an RCD clamp dissipates more than $\\tfrac12 L_{lk}I_{pk}^2$: while the clamp conducts, the reflected voltage $nV_o$ keeps driving the leakage current down slowly, and part of the energy that should go to the secondary is also dumped. The standard estimate multiplies by $V_{clamp}/(V_{clamp} - nV_o)$, where $V_{clamp}$ is the voltage across the clamp capacitor (here 120 + 150 = 270 V):

$$P_{clamp} = 0.60 \\times \\frac{270}{270 - 120} = 0.60 \\times 1.8 = 1.08\\ \\text{W}$$

**Halving leakage** halves this: 0.54 W saved.

**Efficiency.** At 88 %, input power is $30/0.88 = 34.1\\ \\text{W}$ and losses 4.1 W. Saving 0.54 W leaves 3.55 W:

$$\\eta = \\frac{30}{33.55} = 89.4\\ \\%$$

A gain of 1.4 points from winding construction alone — worth more than most component changes, and it also lowers the drain spike and EMI.`,
      answer: `The clamp actually dissipates about 1.1 W (the leakage energy times 1.8); halving leakage saves ~0.54 W, raising efficiency from about 88 % to 89.4 %.`,
    },
    {
      id: 'p5p3', level: 3,
      statement: `A 3 kW server supply converts a 400 V DC link to 48 V. Compare a hard-switched full bridge at 100 kHz with an LLC converter at the same frequency, given: each of four MOSFETs has output capacitance of effectively 200 pF (energy-equivalent) at 400 V; hard switching also costs an overlap loss of about 0.5 × 400 V × 15 A × 30 ns per transition. Estimate the switching loss of each. Why is the LLC transformer turns ratio chosen near 400/48 ≈ 8.3, and what happens when the input sags to 350 V?`,
      solution: `**Hard-switched full bridge.** Each MOSFET turns on and off once per period.

- Capacitive turn-on loss: $\\tfrac12 C_{oss}V^2 = 0.5 \\times 200\\times10^{-12} \\times 400^2 = 16\\ \\mu\\text{J}$ per turn-on.
- Overlap loss per transition: $0.5 \\times 400 \\times 15 \\times 30\\times10^{-9} = 90\\ \\mu\\text{J}$, for turn-on and turn-off.

Per device per cycle: $16 + 90 + 90 = 196\\ \\mu\\text{J}$; four devices at 100 kHz:

$$P = 4 \\times 196\\times10^{-6} \\times 10^5 = 78\\ \\text{W}$$

— 2.6 % of 3 kW in switching alone.

**LLC near resonance.** Turn-on happens after the resonant current has discharged $C_{oss}$: zero-voltage switching, no capacitive or turn-on overlap loss. Turn-off occurs at the small magnetising current (a few amperes) rather than the full load current, with the capacitance acting as a snubber; perhaps 10–20 µJ per device per cycle:

$$P \\approx 4 \\times 15\\times10^{-6} \\times 10^5 = 6\\ \\text{W}$$

— an order of magnitude less. That difference is why server supplies reaching 96–97 % efficiency use resonant or soft-switched stages.

**Turns ratio.** At resonance the LLC's voltage gain is set by the turns ratio alone (gain 1 in normalised terms), which is where it is most efficient. Choosing $n \\approx 400/48 = 8.3$ puts nominal input exactly at resonance.

**Input sag to 350 V.** The converter must provide a normalised gain of $400/350 = 1.14$. It does so by switching *below* resonance, where the tank's magnetising inductance gives voltage gain. This works, with some loss of efficiency (more circulating current), down to a limit set by the ratio $L_m/L_r$; beyond it, the converter can lose zero-voltage switching. That is why an LLC is almost always preceded by a PFC stage holding its input near 400 V, and why hold-up time requirements — riding through mains dropouts while the DC link sags — set the LLC's gain range.`,
      answer: `Hard-switched: ~78 W of switching loss (2.6 %). LLC: ~6 W, thanks to zero-voltage turn-on and low turn-off current. $n \\approx 8.3$ puts nominal input at resonance; at 350 V the LLC runs below resonance for gain 1.14, less efficiently — hence a regulated PFC stage in front.`,
    },
  ],
}
