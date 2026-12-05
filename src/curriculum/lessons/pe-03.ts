import type { WrittenLesson } from './index'

export const pe03: WrittenLesson = {
  id: 'pe-03',
  sections: [
    {
      stage: 'history',
      title: 'From aerospace supplies to a processor’s power rail',
      blocks: [
        { kind: 'prose', text: `The step-down switching regulator appeared in the late 1950s and 1960s, as transistors became able to switch amperes at kilohertz. Its first customers were aerospace and military programmes, where every gram and every watt of heat mattered: a linear regulator's heatsink was weight a satellite could not afford.

The circuit is almost trivially simple — one switch, one diode, one inductor, one capacitor — and for a decade it was designed largely by experience. The analysis that made it predictable came in the 1970s. At Caltech, **R. D. Middlebrook** and **Slobodan Ćuk** developed **state-space averaging** (1976): average the circuit's equations over a switching period, and the converter becomes a smooth, continuous system that can be analysed with ordinary circuit and control theory. Middlebrook's teaching made "volt-second balance" and the canonical converter models the common language of the field.

The buck converter then spread everywhere voltage needs to come down. In the late 1990s microprocessors began demanding a volt or so at tens, then hundreds, of amperes, with response times of microseconds. The answer was the **multiphase synchronous buck**: several buck converters in parallel, their switching staggered in time, the diode replaced by a second MOSFET. Every PC motherboard, server and graphics card carries one beside the processor.` },
      ],
    },
    {
      stage: 'need',
      title: 'Stepping down, efficiently, over a wide range',
      blocks: [
        { kind: 'prose', text: `Batteries, buses and rectified supplies come at one voltage; loads want another, usually lower. A 48 V telecom bus feeds 12 V boards; a 12 V board feeds 1 V processor cores; a 400 V battery feeds 12 V car accessories (through an isolated version, [[pe-05|isolated converters]]).

A linear regulator wastes the difference ([[pe-01|why switching]]). The buck converter delivers the lower voltage with the input current *lower* than the output current — power in nearly equals power out — at 90–98 % efficiency, over almost any ratio of input to output voltage.

To design one, you need to choose the duty cycle, the inductor, the capacitor and the switch from the specification: input and output voltage, load current, allowed ripple and efficiency. This lesson builds the method from two principles.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Two switch states, one inductor',
      blocks: [
        { kind: 'prose', text: `The buck converter: a switch from $V_{in}$ to a node; a diode from ground to that node (cathode to the node); an inductor from the node to the output; a capacitor and the load across the output.

**Switch on** (time $DT_s$): the node is at $V_{in}$. The inductor has $V_{in} - V_o$ across it, so its current ramps *up* at $(V_{in} - V_o)/L$. Energy flows from the input into the inductor and the load.

**Switch off** (time $(1-D)T_s$): the inductor's current cannot stop, so it forces the diode on; the node is at about zero. The inductor has $-V_o$ across it and its current ramps *down* at $V_o/L$, still flowing to the load.

**Steady state.** The current must return to where it started each period, so the rise must equal the fall:

$$(V_{in} - V_o)DT_s = V_o(1 - D)T_s \\;\\Rightarrow\\; V_o = DV_{in}$$

That is **volt-second balance**, and it gives the conversion ratio in one line. The inductor current is a triangle riding on the load current; the capacitor absorbs the triangle's AC part, so the output voltage barely moves.

If the load current is small enough that the triangle's bottom would go below zero, the diode stops it at zero: the inductor current rests at zero for part of the period. That is **discontinuous conduction mode** (DCM), in which $V_o$ is no longer simply $DV_{in}$.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'An inductor is a current flywheel',
      blocks: [
        { kind: 'prose', text: `Think of the inductor as a flywheel for current. The switch is a pedal: while it is pressed, the input pushes the flywheel faster; when it is released, the flywheel keeps turning on its own momentum, slowing slightly as it drives the load. With enough momentum (inductance) and fast enough pedalling (frequency), the flywheel's speed — the current — hardly varies.

The output voltage settles where pushing and coasting balance. If the switch is on a quarter of the time, the output settles at a quarter of the input: only then does the "speed-up" during the on-time exactly match the "slow-down" during the off-time.

Notice what does *not* set the output voltage, ideally: the load current, the inductance, the frequency. Those set the ripple and the peak currents. The duty cycle alone sets the voltage — as long as the inductor current never stops.` },
        { kind: 'sim', sim: 'converter-lab', title: 'The converter bench', caption: 'An ideal buck converter at the worked example’s design point: 48 V to 12 V at 10 A, 100 kHz, 30 µH, 100 µF. Top: inductor current. Bottom: output ripple.', task: 'Four experiments. (1) Change the load resistance: the output stays at 12 V while the triangle rides up and down — the ripple is independent of load. (2) Raise the load resistance past about 8 Ω: the current hits zero, the mode becomes DCM, and the output rises above DV_in. (3) Halve the inductance: the ripple current doubles. (4) Double the frequency: both ripples fall — the inductor current by 2, the output voltage by 4.' },
      ],
    },
    {
      stage: 'physics',
      title: 'Ripple, stress and the real components',
      blocks: [
        { kind: 'prose', text: `**Inductor ripple** is the triangle's height. It depends on the voltage across the inductor, the time it is applied and the inductance: $\\Delta I = (V_{in} - V_o)D/(Lf_s)$. Designers usually choose $L$ so that $\\Delta I$ is 20–40 % of the full-load current: smaller ripple needs a bigger inductor; larger ripple raises peak current and losses.

**Inductor peak and saturation.** The inductor carries $I_o + \\Delta I/2$ at its peak. Its core must not saturate there: above saturation its inductance collapses and the current shoots up within one switching period ([[em-09|magnetic saturation]]).

**Output capacitor.** It absorbs the triangle's AC component, an RMS current of $\\Delta I/\\sqrt{12}$. Its voltage ripple has two parts: the charge stored and released, $\\Delta I/(8f_sC)$, and the voltage across its equivalent series resistance, $\\Delta I \\cdot ESR$. With electrolytic capacitors the ESR term usually dominates; with ceramics, the charge term.

**Input capacitor.** The switch draws pulses of current — $I_o$ for $DT_s$, zero otherwise — which the input capacitor must supply. Its RMS current, $I_o\\sqrt{D(1-D)}$, is largest at $D = 0.5$ and often the most stressful duty in the whole converter.

**Switch and diode.** The switch sees $V_{in}$ when off and carries the inductor current when on; the diode the same in reverse. Replacing the diode by a MOSFET switched in antiphase — **synchronous rectification** — removes the diode's 0.5–0.8 V drop, essential at low output voltages, where that drop would be a large fraction of $V_o$.

**DCM.** At light load the converter enters discontinuous conduction. The output then depends on load, inductance and frequency as well as $D$, and the control loop must cope with a different plant.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Design equations',
      blocks: [
        { kind: 'equation',
          tex: 'V_o = D\\,V_{in}, \\qquad I_{in} = D\\,I_o \\quad (\\text{CCM, ideal})',
          name: 'Conversion ratio',
          meaning: `From volt-second balance on the inductor. Power balance gives the average input current.`,
          symbols: [] },
        { kind: 'equation',
          tex: '\\Delta I_L = \\frac{(V_{in} - V_o)\\,D}{L\\,f_s} = \\frac{V_o(1 - D)}{L\\,f_s}',
          name: 'Inductor ripple current (peak to peak)',
          meaning: `Equal rise and fall, by volt-second balance. Maximum at the highest input voltage.`,
          symbols: [
            { sym: 'L', desc: 'inductance', unit: 'H' },
            { sym: 'f_s', desc: 'switching frequency', unit: 'Hz' },
          ] },
        { kind: 'equation',
          tex: '\\Delta V_o \\approx \\frac{\\Delta I_L}{8 f_s C} + \\Delta I_L \\cdot ESR',
          name: 'Output voltage ripple',
          meaning: `The first term is the ideal capacitor's charge ripple (the triangle's positive area charges it); the second the drop across its series resistance. They are roughly 90° apart and not simply additive, but the sum is a safe estimate.`,
          symbols: [
            { sym: 'C', desc: 'output capacitance', unit: 'F' },
            { sym: 'ESR', desc: 'equivalent series resistance', unit: 'Ω' },
          ] },
        { kind: 'equation',
          tex: 'I_{o,crit} = \\frac{\\Delta I_L}{2}, \\qquad \\frac{V_o}{V_{in}} = \\frac{2}{1 + \\sqrt{1 + 4K/D^2}}, \\quad K = \\frac{2L}{RT_s} \\quad (\\text{DCM})',
          name: 'Boundary and discontinuous mode',
          meaning: `Below the critical load current the inductor current reaches zero each cycle. In DCM the ratio depends on the load through $K$; it rises above $D$ as the load lightens.`,
          symbols: [{ sym: 'K', desc: 'dimensionless conduction parameter', unit: '' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Designing a 48 V to 12 V, 10 A buck',
      blocks: [
        { kind: 'example',
          title: 'From specification to components',
          given: `Input 48 V, output 12 V, load 10 A, switching at 100 kHz. Inductor ripple to be 30 % of full load; output capacitor 100 µF with ESR 10 mΩ.`,
          find: `Duty cycle, ripple with a 22 µH inductor, the inductance for 30 % ripple, the peak inductor current, output voltage ripple, capacitor RMS current and the DCM boundary.`,
          steps: [
            { text: `**Duty cycle:**`, tex: 'D = \\frac{12}{48} = 0.25' },
            { text: `**Ripple with 22 µH:**`, tex: '\\Delta I = \\frac{36 \\times 0.25}{22\\times10^{-6} \\times 10^5} = 4.09\\ \\text{A}\\ (41\\ \\%)' },
            { text: `**Inductance for 3 A (30 %):**`, tex: 'L = \\frac{36 \\times 0.25}{3 \\times 10^5} = 30\\ \\mu\\text{H}' },
            { text: `**Peak current** (saturation rating needed):`, tex: 'I_{pk} = 10 + 1.5 = 11.5\\ \\text{A}' },
            { text: `**Output ripple:**`, tex: '\\frac{3}{8 \\times 10^5 \\times 100\\times10^{-6}} = 37.5\\ \\text{mV}, \\qquad 3 \\times 0.010 = 30\\ \\text{mV}' },
            { text: `**Capacitor RMS current and DCM boundary:**`, tex: 'I_{C,rms} = \\frac{3}{\\sqrt{12}} = 0.87\\ \\text{A}, \\qquad I_{o,crit} = 1.5\\ \\text{A}' },
          ],
          answer: `$D = 0.25$. Choose 30 µH (rated ≥ 11.5 A without saturating, with margin). Output ripple is about 38 mV from the capacitance plus up to 30 mV from ESR — under 0.6 % of 12 V. The capacitor carries 0.87 A RMS. Below 1.5 A load the converter enters DCM.`,
          check: `The bench at its default settings shows exactly these values: 12.00 V, 3.00 A ripple, 11.5 A peak, 37.5 mV. Input power $= 120\\ \\text{W}$ ideal, so the average input current is 2.5 A — a quarter of the output current, as $I_{in} = DI_o$ requires. The input capacitor's RMS current, $10\\sqrt{0.25 \\times 0.75} = 4.3\\ \\text{A}$, is five times the output capacitor's: an easily missed stress.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where bucks are',
      blocks: [
        { kind: 'prose', text: `**Point-of-load regulators** on almost every circuit board: 12 V or 5 V down to 3.3, 1.8, 1.2 and 0.8 V.

**Processor voltage regulators**: multiphase synchronous bucks delivering 1 V at hundreds of amperes, with phases interleaved so their ripples cancel and responding to load steps of 100 A in a microsecond.

**Battery chargers**: a buck stage controls charging current from a higher DC bus.

**LED drivers**: a buck with current, rather than voltage, regulation.

**Solar**: PV optimisers and charge controllers step array voltage down to battery voltage while tracking maximum power ([[ren-04|MPPT]]).

**Motor drives**: one leg of an inverter is a buck converter whose duty cycle is varied sinusoidally ([[pe-06|inverters]]). Understanding the buck is understanding every PWM bridge.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Practical design',
      blocks: [
        { kind: 'prose', text: `**Design at the worst corner.** Ripple current is largest at maximum input voltage; RMS input-capacitor current at $D = 0.5$; switch conduction loss at minimum input voltage (largest $D$); DCM at minimum load.

**Choose inductors by saturation current and loss**, not just inductance. Inductance falls with DC current in powder cores; check it at full load.

**Choose capacitors by RMS current and ESR.** Ceramic capacitors lose much of their capacitance under DC bias ([[phys-08|dielectrics]]); check effective capacitance at the operating voltage.

**Use synchronous rectification below about 12 V output.** A Schottky diode dropping 0.4 V at 10 A loses 4 W; a 3 mΩ MOSFET loses 0.3 W at the same current.

**Keep the hot loop tiny.** The switching current loop — input capacitor, high-side switch, low-side switch or diode — carries pulsed current with nanosecond edges. Its area sets ringing and radiated noise.

**Plan for light load.** In DCM, or with synchronous rectification forced continuous, efficiency at light load can be poor. Controllers skip pulses or reduce frequency at light load to save switching losses.

**Soft-start.** Ramp the duty cycle up at start-up to avoid a huge inrush into the output capacitor and an output overshoot.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What the buck cannot do',
      blocks: [
        { kind: 'prose', text: `**It only steps down.** $V_o \\le V_{in}$, and in practice $D$ is limited to perhaps 0.05–0.95 by minimum on- and off-times, so very large ratios (48 V to 0.8 V at 1 MHz needs an on-time of 17 ns) need two stages or other topologies.

**No isolation.** Input and output share a ground. Where isolation is needed, a transformer-based topology must be used ([[pe-05|isolated converters]]).

**Pulsating input current.** The input draws rectangular pulses, requiring substantial input filtering to meet conducted-emission limits.

**Non-ideal effects.** Real switches have voltage drops and dead time between high- and low-side switches; the actual duty cycle needed is slightly larger than $V_o/V_{in}$, and the controller corrects it automatically.

**The averaged model hides the ripple.** State-space averaging describes slow behaviour well, up to about a tenth of the switching frequency. Near the switching frequency — in current-mode control, for instance — sampling effects appear that the average misses ([[pe-11|converter control]]).` },
      ],
    },
  ],

  quiz: [
    {
      id: 'p3q1', type: 'numeric',
      prompt: `What duty cycle does an ideal buck converter need to produce 5 V from 12 V in continuous conduction?`,
      answer: 0.4167, unit: '(duty cycle)', tolerance: 0.005,
      solution: `$$D = \\frac{V_o}{V_{in}} = \\frac{5}{12} = 0.417$$

In practice slightly more, to cover the switch and inductor voltage drops; the feedback loop finds it automatically.`,
      hint: `$V_o = DV_{in}$.`,
    },
    {
      id: 'p3q2', type: 'numeric',
      prompt: `A buck converter steps 24 V down to 5 V at 500 kHz with a 10 µH inductor. What is the peak-to-peak inductor ripple current, in amperes?`,
      answer: 0.792, unit: 'A', tolerance: 0.01,
      solution: `$$D = \\frac{5}{24} = 0.2083, \\qquad \\Delta I = \\frac{(24 - 5) \\times 0.2083}{10\\times10^{-6} \\times 5\\times10^5} = \\frac{3.958}{5} = 0.792\\ \\text{A}$$

Equivalently, $V_o(1 - D)/(Lf_s) = 5 \\times 0.7917/5 = 0.792\\ \\text{A}$.`,
      hint: `$\\Delta I = (V_{in} - V_o)D/(Lf_s)$.`,
    },
    {
      id: 'p3q3', type: 'mcq',
      prompt: `In continuous conduction, how does the output voltage of an ideal buck converter depend on load current?`,
      choices: [
        { text: `It falls as load increases`, why: 'Only non-idealities (resistances) make it fall; the ideal ratio $V_o = DV_{in}$ has no load term.' },
        { text: `It does not depend on load current at all; only the duty cycle and input voltage set it`, correct: true, why: 'Correct. Volt-second balance gives $V_o = DV_{in}$ regardless of load, inductance or frequency, while the inductor current stays continuous.' },
        { text: `It rises with load`, why: 'In DCM it rises as load *decreases*; in CCM it is independent of load.' },
        { text: `It is proportional to the inductance`, why: 'Inductance sets ripple, not the average output.' },
      ],
      solution: `Volt-second balance on the inductor, $(V_{in} - V_o)D = V_o(1 - D)$, contains no load current. As long as the inductor current never reaches zero, the load changes only the average level of the triangle, not the balance. In DCM the inductor current rests at zero for part of each cycle, the balance changes, and the output becomes load-dependent — rising as the load lightens.`,
    },
    {
      id: 'p3q4', type: 'mcq',
      prompt: `Why is synchronous rectification (a MOSFET instead of the diode) used in low-voltage buck converters?`,
      choices: [
        { text: `To allow the converter to step up`, why: 'It still steps down; it only replaces the diode.' },
        { text: `Because a diode's forward drop (0.4–0.8 V) is a large fraction of a low output voltage, whereas a MOSFET's $I R_{DS(on)}$ drop can be tens of millivolts`, correct: true, why: 'Correct. At 1 V output, a 0.5 V diode drop would waste roughly a third of the power during the off-time.' },
        { text: `Because diodes cannot switch at high frequency`, why: 'Schottky diodes switch very fast; the issue is their voltage drop.' },
        { text: `To provide isolation`, why: 'Neither a diode nor a MOSFET provides isolation.' },
      ],
      solution: `During the off-time the full load current flows through the freewheeling element. A diode drops a nearly fixed voltage, so its loss is $V_FI_o(1 - D)$ — at 1 V and 20 A with $V_F = 0.5\\ \\text{V}$, about 10 W out of 20 W delivered. A MOSFET with 2 mΩ drops 40 mV at 20 A, losing under 1 W. Below about 12 V output, synchronous rectification is standard.`,
    },
    {
      id: 'p3q5', type: 'numeric',
      prompt: `A buck converter has 2 A peak-to-peak inductor ripple. Below what load current, in amperes, does it enter discontinuous conduction?`,
      answer: 1, unit: 'A', tolerance: 0.01,
      solution: `The inductor current's minimum is $I_o - \\Delta I/2$. It reaches zero when

$$I_o = \\frac{\\Delta I}{2} = 1\\ \\text{A}$$

Below 1 A (without synchronous rectification forcing negative current) the converter is discontinuous.`,
      hint: `The triangle's bottom touches zero when the average equals half the ripple.`,
    },
  ],

  problems: [
    {
      id: 'p3p1', level: 1,
      statement: `A buck converter must produce 3.3 V at 4 A from an input that varies from 9 V to 18 V, switching at 400 kHz, with inductor ripple no more than 40 % of full load. Find the range of duty cycle and the minimum inductance.`,
      solution: `**Duty-cycle range:**

$$D_{max} = \\frac{3.3}{9} = 0.367, \\qquad D_{min} = \\frac{3.3}{18} = 0.183$$

**Ripple** is $\\Delta I = V_o(1 - D)/(Lf_s)$, largest when $D$ is smallest — at the **highest** input voltage. Allowed ripple $0.4 \\times 4 = 1.6\\ \\text{A}$:

$$L \\ge \\frac{3.3 \\times (1 - 0.183)}{1.6 \\times 4\\times10^5} = \\frac{2.696}{6.4\\times10^5} = 4.2\\ \\mu\\text{H}$$

Choose a standard 4.7 µH, rated for at least $4 + 1.6/2 = 4.8\\ \\text{A}$ peak plus margin — say 6 A saturation.`,
      answer: `$D$ from 0.18 to 0.37; $L \\ge 4.2\\ \\mu\\text{H}$ (use 4.7 µH, ≥6 A saturation), sized at maximum input voltage.`,
    },
    {
      id: 'p3p2', level: 2,
      statement: `For the 48 V to 12 V design of the worked example (30 µH, 100 kHz), find the output voltage when the load falls to 0.5 A ($R = 24\\ \\Omega$) at the same duty cycle of 0.25. Explain the result and what the control loop must do.`,
      solution: `**Check the mode.** $I_{o,crit} = 1.5\\ \\text{A}$; at 0.5 A the converter is in DCM.

**Conduction parameter:**

$$K = \\frac{2L}{RT_s} = \\frac{2 \\times 30\\times10^{-6}}{24 \\times 10^{-5}} = 0.25$$

**DCM ratio:**

$$\\frac{V_o}{V_{in}} = \\frac{2}{1 + \\sqrt{1 + 4 \\times 0.25/0.25^2}} = \\frac{2}{1 + \\sqrt{17}} = \\frac{2}{5.123} = 0.390$$

$$V_o = 0.390 \\times 48 = 18.7\\ \\text{V}$$

**Interpretation.** At the duty cycle that gave 12 V at full load, a light load would let the output rise to 18.7 V. In DCM the inductor delivers a fixed packet of energy each cycle regardless of the load; with a light load that energy accumulates in the capacitor until the voltage rises enough to dump it. The feedback loop must reduce the duty cycle substantially at light load. (The bench shows this: set $R$ to 24 Ω.)`,
      answer: `$V_o \\approx 18.7\\ \\text{V}$ at $D = 0.25$ in DCM ($K = 0.25$). The control loop must cut the duty cycle at light load.`,
    },
    {
      id: 'p3p3', level: 3,
      statement: `A processor needs 1.0 V at 120 A from 12 V. A single-phase buck at 500 kHz would need a large inductor and capacitor. Show what happens with four interleaved phases (each 30 A, switching 90° apart) to (a) the ripple each phase inductor carries, (b) the effective ripple frequency at the output, and (c) the output ripple current — given that each phase's inductor is 0.15 µH.`,
      solution: `**Duty cycle:** $D = 1/12 = 0.0833$.

**(a) Each phase's ripple:**

$$\\Delta I_{ph} = \\frac{V_o(1 - D)}{Lf_s} = \\frac{1.0 \\times 0.9167}{0.15\\times10^{-6} \\times 5\\times10^5} = 12.2\\ \\text{A}$$

— 41 % of each phase's 30 A, acceptable because it will largely cancel.

**(b) Ripple frequency.** Four phases offset by a quarter period make the summed current repeat four times per switching period: $4 \\times 500\\ \\text{kHz} = 2\\ \\text{MHz}$ — four times smaller capacitors for the same voltage ripple, and a faster possible control loop.

**(c) Output ripple current.** Look at the summed current during one quarter-period ($T_s/4 = 0.5\\ \\mu\\text{s}$). For the first $DT_s = 0.167\\ \\mu\\text{s}$ one phase is on, rising at $(12 - 1)/L = 11/L$, while the other three fall at $1/L$ each: the sum rises at $8/L$. For the remaining $0.333\\ \\mu\\text{s}$ all four fall: the sum falls at $4/L$. Peak to peak:

$$\\Delta I_{tot} = \\frac{8 \\times 0.167\\times10^{-6}}{0.15\\times10^{-6}} = 8.9\\ \\text{A} \\quad \\left(= \\frac{4 \\times 0.333\\times10^{-6}}{0.15\\times10^{-6}}\\right)$$

Compared with $4 \\times 12.2 = 48.9\\ \\text{A}$ if all four rippled in phase, interleaving cuts the output ripple current by more than five times, at four times the frequency.

**Result.** The output capacitor sees 8.9 A at 2 MHz instead of nearly 49 A at 500 kHz: far less capacitance and ESR loss, and each small inductor responds quickly to load steps — which is the point, since a processor can step from 10 A to 120 A in a microsecond.`,
      answer: `(a) 12.2 A per phase. (b) 2 MHz at the output. (c) About 8.9 A peak to peak instead of ~49 A in phase — interleaving cancels most of the ripple and quadruples its frequency.`,
    },
  ],
}
