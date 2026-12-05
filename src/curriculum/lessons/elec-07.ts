import type { WrittenLesson } from './index'

export const elec07: WrittenLesson = {
  id: 'elec-07',
  sections: [
    {
      stage: 'history',
      title: 'From an algebra of thought to a billion switches',
      blocks: [
        { kind: 'prose', text: `In 1854 the English mathematician **George Boole** published *An Investigation of the Laws of Thought*, an algebra in which variables take only two values and the operations are AND, OR and NOT. For eighty years it was a curiosity of logic.

In 1937 **Claude Shannon**, a 21-year-old master's student at MIT who had worked on the relay circuits of Vannevar Bush's differential analyser, showed in his thesis that Boole's algebra described networks of switches exactly: switches in series are AND, in parallel are OR. Any logical function could be designed on paper and simplified algebraically before it was built. It has been called the most important master's thesis of the century.

The switches went from relays to vacuum tubes (ENIAC, 1945, with about 17 500 tubes) to discrete transistors. Then, in September 1958, **Jack Kilby** at Texas Instruments built an oscillator whose components were all made in one piece of germanium — the first integrated circuit. In 1959 **Robert Noyce** at Fairchild made it manufacturable, with **Jean Hoerni**'s planar process: flat, oxide-protected silicon, interconnected by aluminium on top.

Logic families followed: resistor–transistor logic, then **TTL** (transistor–transistor logic), with Texas Instruments' 7400 series of the mid-1960s becoming the standard building blocks; and **CMOS**, introduced as RCA's 4000 series in 1968, slower at first but with almost no static power ([[elec-04|CMOS]]). As transistors shrank — Gordon Moore's 1965 observation that the number per chip doubled regularly — CMOS won completely. A modern processor holds tens of billions of transistors; each is still just a switch obeying Boole's algebra.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why two values',
      blocks: [
        { kind: 'prose', text: `Analogue circuits represent quantities as continuous voltages, and every stage adds a little noise and error. After a hundred stages the signal is lost.

Digital circuits represent information as one of two voltage ranges: "low" and "high". Each gate looks at its input, decides which range it is in, and outputs a fresh, full-strength level. Noise smaller than the margin between ranges is simply discarded at every stage. That **regeneration** makes it possible to chain billions of operations without error, to copy and store information perfectly, and to build arbitrarily complex functions from a few simple ones.

For an electrical engineer, digital logic matters as the substrate of every controller, protection relay, meter, communications link and drive in the power system. Its *physics* — the power it draws, how fast it switches, and how it fails when timing is violated — is as important as its algebra.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Gates, then memory, then a clock',
      blocks: [
        { kind: 'prose', text: `**Combinational logic.** Gates — NOT, AND, OR, NAND, NOR, XOR — whose output depends only on current inputs. Any Boolean function can be built from NAND gates alone (or NOR alone): they are *universal*. Adders, multiplexers, comparators and decoders are combinational.

**The CMOS gate.** An inverter is one p-channel MOSFET from the supply to the output and one n-channel from the output to ground, gates tied together. Input high: the n-channel conducts, the p-channel is off, output low. Input low: the reverse. A NAND gate puts two n-channels in series and two p-channels in parallel; a NOR the other way round. In steady state there is never a path from supply to ground ([[elec-04|CMOS]]).

**Sequential logic.** Feed outputs back to inputs and a circuit can *remember*. Two cross-coupled inverters form a bistable latch: whichever state it is in, it holds. Add control and you get a **D flip-flop**: on the rising edge of a clock, it captures its D input and holds it until the next edge.

**Synchronous design.** Put registers of flip-flops between blocks of combinational logic and drive them all with one clock. On each edge, every register captures the results of the logic before it. As long as every logic path settles within one clock period, the whole system behaves like a precise, deterministic state machine. This discipline is what makes designs with billions of gates verifiable at all.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Snapshots on a beat',
      blocks: [
        { kind: 'prose', text: `Picture a long kitchen where cooks pass dishes along a line. If every cook passed their dish whenever they felt like it, chaos: dishes would arrive half-finished, collide, get lost.

Instead a bell rings at fixed intervals. At each ring, every cook hands their dish to the next station and receives one from the previous. Between rings, each cook works. The rule is simply: *finish your step before the next bell*. If the bell rings too fast, someone hands on a half-plated dish. If it rings slowly, the kitchen is reliable but slow.

The clock is the bell; the flip-flops are the hand-offs; the combinational logic is the work at each station. The maximum clock frequency is set by the slowest station — the **critical path**.

The trouble is at the edges of the kitchen. A dish arriving from outside, not timed to the bell, may arrive exactly as the bell rings: the cook is caught half-reaching. A flip-flop caught that way can hang between 0 and 1 for an unpredictable time — **metastability**. It cannot be eliminated, only made vanishingly unlikely, by giving the cook extra time to make up their mind (synchroniser flip-flops).` },
      ],
    },
    {
      stage: 'physics',
      title: 'Why logic consumes power and takes time',
      blocks: [
        { kind: 'prose', text: `**Every node is a capacitor.** Each gate output drives the gate capacitances of the next gates and the wires between them — femtofarads per node. Switching a node from 0 to $V_{DD}$ draws charge $CV_{DD}$ from the supply; half the energy, $\\tfrac12CV_{DD}^2$, is lost in the p-channel transistor and the other half stored, to be dumped into the n-channel when the node discharges. So each full cycle of a node costs $CV_{DD}^2$.

**Dynamic power** is therefore proportional to the switched capacitance, the square of supply voltage, the clock frequency, and the fraction of nodes that actually toggle (activity factor). The $V^2$ term is why supply voltages fell from 5 V to about 1 V over thirty years, and why phones lower voltage and frequency together when idle.

**Static power.** CMOS was supposed to draw nothing when idle, but in nanometre transistors the off-state leakage — subthreshold conduction and tunnelling through gate oxides only a few atoms thick — is no longer negligible. Billions of transistors leaking a nanoamp each draw an amp.

**Delay.** A gate's output takes time to charge its load capacitance through the on-resistance of its transistors: delay ∝ $RC$. Long wires add more. Lower voltage makes transistors weaker and slower, so voltage scaling trades speed for power.

**Noise margins.** Each logic family guarantees output levels ($V_{OH}$, $V_{OL}$) better than the input thresholds it requires ($V_{IH}$, $V_{IL}$). The difference is the noise a connection can tolerate: for 5 V CMOS typically about 1.4 V on each side.

**Metastability.** A flip-flop is two inverters in a positive-feedback loop. If the data changes too close to the clock edge, the loop can start exactly at its balance point and take an exponentially long — but random — time to fall to one side.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The equations of digital design',
      blocks: [
        { kind: 'equation',
          tex: '\\overline{A \\cdot B} = \\bar A + \\bar B, \\qquad \\overline{A + B} = \\bar A \\cdot \\bar B',
          name: 'De Morgan’s laws',
          meaning: `A NAND is an OR of inverted inputs; a NOR is an AND of inverted inputs. With these, any logic expression can be converted to NAND-only or NOR-only form — the natural forms of CMOS gates.`,
          symbols: [] },
        { kind: 'equation',
          tex: 'P_{dyn} = \\alpha\\, C\\, V_{DD}^2\\, f',
          name: 'Dynamic power',
          meaning: `$\\alpha$ is the activity factor (fraction of the capacitance switched per cycle), $C$ the total switched capacitance. The quadratic dependence on voltage dominates power design.`,
          symbols: [
            { sym: '\\alpha', desc: 'activity factor', unit: '' },
            { sym: 'C', desc: 'switched capacitance', unit: 'F' },
            { sym: 'f', desc: 'clock frequency', unit: 'Hz' },
          ] },
        { kind: 'equation',
          tex: 'T_{clk} \\ge t_{cq} + t_{logic,max} + t_{setup}',
          name: 'Setup-time constraint',
          meaning: `The data must travel from one register's output through the slowest logic path and arrive a setup time before the next clock edge. This sets the maximum clock frequency. (A hold-time constraint, $t_{cq} + t_{logic,min} \\ge t_{hold}$, sets a minimum delay.)`,
          symbols: [
            { sym: 't_{cq}', desc: 'clock-to-output delay', unit: 's' },
            { sym: 't_{setup}', desc: 'setup time', unit: 's' },
          ] },
        { kind: 'equation',
          tex: '\\text{MTBF} = \\frac{e^{t_r/\\tau}}{T_W\\, f_{clk}\\, f_{data}}',
          name: 'Synchroniser reliability',
          meaning: `The mean time between metastability failures grows exponentially with the resolution time $t_r$ allowed, where $\\tau$ and $T_W$ are properties of the flip-flop. Each extra synchroniser stage adds a clock period to $t_r$.`,
          symbols: [
            { sym: 't_r', desc: 'resolution time allowed', unit: 's' },
            { sym: '\\tau', desc: 'flip-flop regeneration time constant', unit: 's' },
            { sym: 'T_W', desc: 'metastability window', unit: 's' },
          ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Power and speed of a chip',
      blocks: [
        { kind: 'example',
          title: 'Dynamic power, voltage scaling and clock limit',
          given: `A digital chip has 20 nF of total node capacitance, an activity factor of 0.1, and runs at 1.0 V and 2 GHz. Its critical path has a clock-to-output of 0.10 ns, 0.80 ns of logic, and a setup time of 0.05 ns.`,
          find: `The dynamic power; the saving if voltage could be reduced from 1.2 V to 0.9 V at the same frequency; and the maximum clock frequency.`,
          steps: [
            { text: `**Dynamic power:**`, tex: 'P = 0.1 \\times 20\\times10^{-9} \\times 1.0^2 \\times 2\\times10^9 = 4.0\\ \\text{W}' },
            { text: `**Voltage scaling**, power ratio:`, tex: '\\left(\\frac{0.9}{1.2}\\right)^2 = 0.5625 \\;\\Rightarrow\\; 44\\ \\%\\ \\text{saving}' },
            { text: `**Clock limit:**`, tex: 'T_{clk} \\ge 0.10 + 0.80 + 0.05 = 0.95\\ \\text{ns} \\;\\Rightarrow\\; f_{max} = 1.05\\ \\text{GHz}' },
          ],
          answer: `4.0 W dynamic power; a 25 % voltage reduction saves 44 %; the critical path limits the clock to 1.05 GHz.`,
          check: `The chip as specified cannot run at 2 GHz: its critical path needs 0.95 ns and 2 GHz allows only 0.5 ns. Either the path must be pipelined (split by a register), the logic sped up, or the clock halved. Lowering voltage to save power would also slow the transistors and lengthen the path. Power and timing are designed together.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Digital logic in electrical engineering',
      blocks: [
        { kind: 'prose', text: `**Microcontrollers and processors** in every drive, inverter, relay and meter ([[elec-09|microcontrollers]]).

**FPGAs** — field-programmable gate arrays — for fast, deterministic control: PWM generation for multilevel converters, protection logic that must respond in microseconds, high-rate data acquisition, and the control of HVDC and FACTS converters.

**Interfaces and isolation**: digital signals cross isolation barriers in gate drivers and sensors far more robustly than analogue ones.

**Communication**: every protocol, from SPI and CAN on a circuit board to IEC 61850 in a substation, is digital logic at each end.

**Safety and interlocking**: hardwired logic and safety PLCs implement interlocks (no breaker closes onto an earthed circuit) with designs verified at the logic level.

**Measurement**: digital filters, frequency and phase measurement, and phasor measurement units that timestamp grid quantities to GPS time ([[ps-14|PMUs]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing digital hardware that works',
      blocks: [
        { kind: 'prose', text: `**Design synchronously.** One clock per domain; all state in flip-flops; no logic that depends on gate delays to work. Timing-analysis tools then prove the design meets setup and hold at every corner of voltage and temperature.

**Synchronise every asynchronous input.** A button, a sensor edge or a signal from another clock domain passes through two (or three) flip-flops before use. For multi-bit values crossing domains, use handshakes or FIFOs; never synchronise bits independently.

**Debounce mechanical contacts.** A switch bounces for milliseconds; sample it slowly or filter it in logic.

**Decouple supplies.** Simultaneous switching draws current spikes; each chip needs local capacitors, and power planes on the board.

**Respect signal integrity.** On a board, a fast edge on a trace longer than a few centimetres is a transmission line; reflections cause false transitions. Series termination and controlled impedance fix it.

**Mind levels between families.** A 3.3 V output into a 5 V input may not reach $V_{IH}$; a 5 V output into a 3.3 V input may damage it. Level shifters exist for a reason.

**Unused CMOS inputs must be tied.** A floating input drifts into the middle of its range, turns both transistors partly on, draws current and oscillates.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where the digital abstraction leaks',
      blocks: [
        { kind: 'prose', text: `**It is analogue underneath.** Rise times, ringing, crosstalk, ground bounce and supply droop are analogue effects that can corrupt digital values. High-speed digital design is mostly analogue engineering.

**Metastability cannot be eliminated**, only made improbable. Every asynchronous boundary is a probabilistic risk.

**Power density.** Dynamic and leakage power together limit how fast and dense chips can run; since about 2005 clock frequencies have barely risen ("the end of Dennard scaling"), and performance has come from parallelism instead.

**Radiation.** A single energetic particle can flip a memory bit (a single-event upset). Error-correcting codes and redundancy are used in memory, aircraft and space electronics, and in safety-critical power-system equipment.

**Quantisation.** A digital system represents values to finite resolution and time to discrete samples. The interfaces to the analogue world — converters, sampling, filters — are where the real limits of digital control lie ([[elec-09|embedded measurement]]).` },
      ],
    },
  ],

  quiz: [
    {
      id: 'e7q1', type: 'mcq',
      prompt: `What did Claude Shannon show in his 1937 master's thesis?`,
      choices: [
        { text: `How to build the first transistor`, why: 'The transistor came ten years later, at Bell Labs.' },
        { text: `That Boolean algebra exactly describes circuits of switches, so logic circuits can be designed and simplified mathematically`, correct: true, why: 'Correct. Series switches behave as AND, parallel switches as OR.' },
        { text: `How to measure information in bits`, why: 'That is his 1948 information theory, a later work.' },
        { text: `That vacuum tubes are faster than relays`, why: 'Not the subject of his thesis.' },
      ],
      solution: `Shannon's thesis, *A Symbolic Analysis of Relay and Switching Circuits*, mapped Boole's algebra onto relay networks: two switches in series conduct only if both are closed (AND); in parallel, if either is (OR). Circuits could then be designed and minimised on paper using algebra, rather than by intuition. Every digital design method descends from it.`,
    },
    {
      id: 'e7q2', type: 'numeric',
      prompt: `A CMOS circuit switches 5 nF of capacitance with activity factor 0.2 at 500 MHz and 1.2 V. What is its dynamic power, in watts?`,
      answer: 0.72, unit: 'W', tolerance: 0.01,
      solution: `$$P = \\alpha C V^2 f = 0.2 \\times 5\\times10^{-9} \\times 1.44 \\times 5\\times10^8 = 0.72\\ \\text{W}$$`,
      hint: `$P = \\alpha CV^2f$.`,
    },
    {
      id: 'e7q3', type: 'numeric',
      prompt: `A register-to-register path has clock-to-output delay 0.2 ns, logic delay 3.5 ns and setup time 0.3 ns. What is the maximum clock frequency, in MHz?`,
      answer: 250, unit: 'MHz', tolerance: 0.01,
      solution: `$$T_{min} = 0.2 + 3.5 + 0.3 = 4.0\\ \\text{ns} \\;\\Rightarrow\\; f_{max} = \\frac{1}{4.0\\ \\text{ns}} = 250\\ \\text{MHz}$$`,
      hint: `Add the delays to find the minimum period.`,
    },
    {
      id: 'e7q4', type: 'mcq',
      prompt: `Why does a CMOS gate draw almost no current when its inputs are not changing?`,
      choices: [
        { text: `Because its transistors are very small`, why: 'Size affects how much current flows when on, not whether a path exists.' },
        { text: `Because for either input level, one of the complementary transistor networks is off, so there is no path from supply to ground`, correct: true, why: 'Correct. Current flows only briefly during transitions and to charge load capacitance.' },
        { text: `Because it runs at low voltage`, why: 'Low voltage reduces dynamic power; the zero static current is structural.' },
        { text: `Because it uses bipolar transistors`, why: 'CMOS uses only MOSFETs.' },
      ],
      solution: `In a CMOS gate, the pull-up network (p-channel) and pull-down network (n-channel) are complementary: whenever one conducts, the other is off. In steady state there is therefore no DC path from $V_{DD}$ to ground, and only leakage flows. Power is drawn mainly when nodes switch, to charge and discharge capacitance — which is why CMOS power is proportional to activity and frequency.`,
    },
    {
      id: 'e7q5', type: 'mcq',
      prompt: `An external push-button signal is used directly as an input to a state machine clocked at 50 MHz. Occasionally the machine enters an impossible state. What is the most likely cause and remedy?`,
      choices: [
        { text: `The clock is too slow; double it`, why: 'A faster clock makes metastability failures more likely, not less.' },
        { text: `The asynchronous input sometimes changes within a flip-flop's setup/hold window, causing metastability or inconsistent capture; pass it through a two-flip-flop synchroniser (and debounce it)`, correct: true, why: 'Correct. Different flip-flops may see the transition differently, or one may go metastable.' },
        { text: `The push-button needs a larger resistor`, why: 'The electrical level is not the issue; its timing is.' },
        { text: `Boolean algebra does not apply to inputs`, why: 'It applies; the problem is timing, which Boolean algebra does not describe.' },
      ],
      solution: `A signal with no relation to the clock will eventually change during some flip-flop's setup–hold window. That flip-flop may go metastable, or several flip-flops reading the same input may capture different values, sending the state machine into a state that its logic thought unreachable. The cure is to synchronise the input through two flip-flops in series (giving the first a whole clock period to resolve) before it is used anywhere, and for a mechanical switch, to debounce it as well.`,
    },
  ],

  problems: [
    {
      id: 'e7p1', level: 1,
      statement: `Using De Morgan's laws, express $Y = A\\cdot B + C\\cdot D$ using only NAND gates. How many two-input NAND gates are needed?`,
      solution: `Double inversion leaves $Y$ unchanged:

$$Y = \\overline{\\overline{A\\cdot B + C\\cdot D}}$$

Apply De Morgan to the inner bar:

$$\\overline{A\\cdot B + C\\cdot D} = \\overline{A\\cdot B}\\cdot\\overline{C\\cdot D}$$

So

$$Y = \\overline{\\,\\overline{A\\cdot B}\\cdot\\overline{C\\cdot D}\\,}$$

That is: NAND(A, B), NAND(C, D), then NAND of the two results. **Three two-input NAND gates.**

This "AND–OR" to "NAND–NAND" conversion is why NAND is so natural in CMOS: a sum of products maps directly onto two levels of NAND gates with no extra inverters.`,
      answer: `$Y = \\text{NAND}(\\text{NAND}(A,B), \\text{NAND}(C,D))$ — three two-input NAND gates.`,
    },
    {
      id: 'e7p2', level: 2,
      statement: `A battery-powered controller runs its logic at 1.8 V and 48 MHz, drawing 12 mW dynamic power. To save energy, it can either (a) run at 1.8 V and 24 MHz, or (b) run at 1.2 V and 24 MHz (the logic is fast enough at 1.2 V for 24 MHz). For a task that needs a fixed number of clock cycles, compare the power and the energy per task for each option, relative to the original.`,
      solution: `**Power** scales with $V^2f$:

- Original: 12 mW.
- (a) $12 \\times 1 \\times \\tfrac12 = 6\\ \\text{mW}$.
- (b) $12 \\times (1.2/1.8)^2 \\times \\tfrac12 = 12 \\times 0.444 \\times 0.5 = 2.67\\ \\text{mW}$.

**Energy per task.** The task takes a fixed number of cycles, so its duration scales as $1/f$; energy $= P \\times t \\propto V^2 f \\times (1/f) = V^2$.

- Original: 1 (relative).
- (a) Same voltage: energy per task **unchanged** — half the power for twice as long. Halving the clock alone saves no energy, only peak power.
- (b) $(1.2/1.8)^2 = 0.444$: **56 % less energy** per task.

**Lesson.** For dynamic power, energy per operation depends on $V^2$, not on frequency. Lowering the clock is useful only if it allows lowering the voltage — which is exactly what dynamic voltage and frequency scaling (DVFS) does. (Leakage complicates this: at very low frequencies, leakage over the longer run time can dominate, which is why "race to idle" — run fast, then sleep deeply — sometimes wins.)`,
      answer: `Power: (a) 6 mW, (b) 2.67 mW. Energy per task: (a) unchanged, (b) 44 % of the original. Frequency alone does not save energy; voltage does.`,
    },
    {
      id: 'e7p3', level: 3,
      statement: `An asynchronous signal changing about $10^6$ times per second enters a 100 MHz clock domain. The flip-flops have $\\tau = 20\\ \\text{ps}$ and $T_W = 20\\ \\text{ps}$. With a single flip-flop whose output is used after 0.5 ns, estimate the MTBF. Then estimate it with a second synchroniser flip-flop, which adds a full 10 ns clock period of resolution time.`,
      solution: `**One flip-flop**, $t_r = 0.5\\ \\text{ns}$:

$$\\text{MTBF} = \\frac{e^{0.5\\ \\text{ns}/20\\ \\text{ps}}}{20\\times10^{-12} \\times 10^8 \\times 10^6} = \\frac{e^{25}}{2000} = \\frac{7.2\\times10^{10}}{2000} = 3.6\\times10^{7}\\ \\text{s}$$

About **1.1 years**. For one product that sounds acceptable; for a million units in the field it means a failure somewhere every 30 seconds.

**Two flip-flops**, $t_r = 10.5\\ \\text{ns}$:

$$\\text{MTBF} = \\frac{e^{10.5\\ \\text{ns}/20\\ \\text{ps}}}{2000} = \\frac{e^{525}}{2000} \\approx 10^{225}\\ \\text{s}$$

A number with no physical meaning — vastly longer than the age of the universe ($4\\times10^{17}$ s).

**Why it works.** Each extra nanosecond of resolution time multiplies the MTBF by $e^{1/0.02} = e^{50}$. The exponential is so steep that one extra clock period turns an unacceptable design into an essentially perfect one. That is why the two-flip-flop synchroniser is a universal rule, and why at very high clock rates (less time per period) designers add a third.

**Caveat.** The numbers depend sharply on $\\tau$, which worsens at low supply voltage and low temperature in modern processes. Synchroniser design uses the vendor's characterised values, not textbook ones.`,
      answer: `One flip-flop: about $3.6\\times10^7$ s (≈1.1 years). Two flip-flops: about $10^{225}$ s. One extra clock period of resolution makes metastability failures effectively impossible.`,
    },
  ],
}
