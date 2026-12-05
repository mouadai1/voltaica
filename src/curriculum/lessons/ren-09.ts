import type { WrittenLesson } from './index'

export const ren09: WrittenLesson = {
  id: 'ren-09',
  sections: [
    {
      stage: 'history',
      title: 'Teaching inverters to behave like generators',
      blocks: [
        { kind: 'prose', text: `For a century, AC grids were held together by synchronous machines: their rotors' inertia resisted frequency changes, and their excitation held voltage. Early grid-connected inverters in the 1990s and 2000s did something quite different: they measured the grid's voltage with a **phase-locked loop** (PLL) and injected a controlled current in step with it. They **followed** the grid; they could not exist without one. Anti-islanding rules required them to disconnect the moment the grid disappeared ([[ps-12|DG integration]]).

Microgrids needed inverters that could **form** a grid. In 1993 **Chandorkar, Divan and Adapa** published a method for parallel inverters to share load by drooping frequency and voltage, just as generators do — the basis of the CERTS microgrid concept of the early 2000s ([[ps-13|grid architectures]]). From 2007, researchers including **Beck and Hesse** at Clausthal ("VISMA"), **Visscher and de Haan** (the "VSYNC" virtual synchronous generator) and later **Qing-Chang Zhong and George Weiss** (the "synchronverter", 2011) proposed **virtual synchronous machines**: inverter controls that emulate a synchronous generator's swing equation, providing inertia and synchronising power.

By the 2020s grid-forming inverters had moved from laboratories to practice: battery systems providing grid-forming services in South Australia and Great Britain (whose grid code added a grid-forming specification and whose system operator procured stability services), island grids running for hours on inverters alone, and grid codes beginning to specify grid-forming behaviour.` },
      ],
    },
    {
      stage: 'need',
      title: 'Who holds the voltage and frequency?',
      blocks: [
        { kind: 'prose', text: `A microgrid must work in two modes and survive the transitions between them:

- **Grid-connected:** the main grid sets voltage and frequency; local sources inject power, possibly with support functions.
- **Islanded:** the microgrid must set its own voltage and frequency, share load among sources, and keep stable through load steps, motor starts and faults.
- **Transitions:** detecting loss of the grid, islanding (planned or not), and **resynchronising** before reconnecting.

That requires understanding the two fundamental ways a power converter can relate to a grid — following or forming — their control structures, how they share power, and how protection works when fault currents are small ([[ps-13|grid architectures]] introduced the scales and droop sharing; here the focus is control).` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Grid-following and grid-forming',
      blocks: [
        { kind: 'prose', text: `**Grid-following (GFL) converters** behave as controlled **current sources**:

- A **PLL** measures the grid voltage angle.
- An outer loop sets active and reactive power references (from MPPT, a dispatch command, or volt–var/frequency–watt functions).
- An inner **current loop** (in the rotating dq frame, with PI controllers and decoupling) forces the output current to its reference within about a millisecond ([[pe-12|grid-connected converters]], [[pe-11|control loops]]).

They need an existing, sufficiently strong voltage to lock onto. In weak grids (low short-circuit ratio), PLL interactions can cause instability.

**Grid-forming (GFM) converters** behave as controlled **voltage sources** behind an impedance:

- They generate their own voltage angle and magnitude internally.
- **Droop control:** frequency falls with active power and voltage with reactive power, $f = f_0 - m_p(P - P_0)$, $V = V_0 - n_q(Q - Q_0)$ — sharing load without communication.
- **Virtual synchronous machine (VSM):** an emulated swing equation, $2H\\,d\\omega/dt = P_{ref} - P - D(\\omega - \\omega_0)$, gives the converter virtual inertia and damping; droop is the special case without inertia.
- Inner voltage and current loops (or direct voltage control) shape the output, with **virtual impedance** to tune power sharing, limit current and decouple P and Q.

**Hierarchy:** primary (droop/VSM, milliseconds to seconds), secondary (restore nominal frequency and voltage, coordinate islanding and resynchronisation, seconds to minutes), tertiary (economic dispatch, [[ren-10|energy management]]).` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Followers and leaders',
      blocks: [
        { kind: 'prose', text: `A grid-following inverter is a dancer who matches the rhythm of the band: superb at following, lost when the music stops. A grid-forming inverter is the drummer: it sets the beat, and others follow it.

In a big grid, plenty of synchronous machines keep the beat, and followers are fine. In a microgrid with no machines, someone must drum. If two drummers play, they must agree — droop is how they do it without talking: each slows its beat slightly when working harder, so they settle at a common tempo with the load shared.

A virtual synchronous machine adds weight to the drumstick: it does not change tempo instantly when the load changes, giving the others time to respond — virtual inertia. But this inertia is borrowed: the energy must come from the converter's DC side, a battery or capacitor, and the converter's current limit is far tighter than a real generator's, so its "virtual machine" must be prevented from demanding more current than the semiconductors can survive.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Power transfer, current limits and protection',
      blocks: [
        { kind: 'prose', text: `**Power transfer.** A grid-forming source with internal voltage $E\\angle\\delta$ behind reactance $X$ (filter plus virtual) delivers $P = EV\\sin\\delta/X$ and $Q \\approx V(E - V)/X$ — exactly the power–angle relation of a synchronous machine ([[ps-06|load flow]]). That is why P–f and Q–V droop work: frequency integrates into angle, which controls P.

**Resistive networks.** In low-voltage microgrids with high R/X, P couples more with voltage and Q with angle; virtual inductance is added to restore the conventional coupling.

**Current limiting.** Semiconductors tolerate perhaps 1.1–1.5 pu current for short times. During faults or large load steps, a grid-forming converter must limit current — by switching to current control, by virtual impedance that grows with current, or by saturating references — and then recover synchronism without a PLL. Its transient stability depends on how this is done.

**Fault currents** in an inverter-only island are therefore small and controlled. Overcurrent protection set for grid-connected fault levels may not see faults; alternatives include **undervoltage**, **differential**, **distance** with adapted settings, **adaptive protection** that changes settings with mode, and dedicated fault-current sources.

**Islanding detection** for planned microgrids is done by the controller at the point of common coupling (PCC) breaker, not by each DER.

**Resynchronisation.** Before closing the PCC breaker, the island's frequency, voltage and phase must match the grid within limits — IEEE 1547 gives, for larger DER aggregates, roughly 0.1 Hz, 3 % and 10° — achieved by the secondary controller shifting the island's frequency and phase.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Control relations',
      blocks: [
        { kind: 'equation',
          tex: 'P = \\frac{EV}{X}\\sin\\delta, \\qquad Q \\approx \\frac{V(E - V)}{X}',
          name: 'Power transfer from a grid-forming source',
          meaning: `Internal EMF $E$ at angle $\\delta$ relative to the bus voltage $V$, through reactance $X$ (filter and virtual).`,
          symbols: [{ sym: '\\delta', desc: 'power angle', unit: 'rad' }] },
        { kind: 'equation',
          tex: '2H\\frac{d\\omega}{dt} = P_{ref} - P - D(\\omega - \\omega_0), \\qquad \\frac{d\\delta}{dt} = \\omega - \\omega_g',
          name: 'Virtual synchronous machine (per unit)',
          meaning: `Emulated inertia $H$ and damping $D$. With $H \\to 0$ this reduces to droop with gain $1/D$.`,
          symbols: [
            { sym: 'H', desc: 'virtual inertia constant', unit: 's' },
            { sym: 'D', desc: 'damping (droop) coefficient', unit: 'pu' },
          ] },
        { kind: 'equation',
          tex: '\\theta_{adv} = 360°\\,\\Delta f\\,t_{close}',
          name: 'Breaker advance angle for synchronising',
          meaning: `With slip frequency $\\Delta f$ and breaker closing time $t_{close}$, the close command must be issued this many degrees before phase coincidence.`,
          symbols: [{ sym: 't_{close}', desc: 'breaker closing time', unit: 's' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A 100 kVA grid-forming battery inverter',
      blocks: [
        { kind: 'example',
          title: 'Power angle, virtual inertia and resynchronisation',
          given: `A 100 kVA, 400 V grid-forming battery inverter with total (filter + virtual) reactance 0.1 pu, VSM inertia $H = 2$ s, 50 Hz. It carries 0.5 pu. Later, the islanded microgrid runs at 49.6 Hz and must reconnect to a 50 Hz grid; the PCC breaker closes in 50 ms and the phase window is ±10°.`,
          find: `The power angle; the virtual reactance in millihenries; the initial RoCoF for a sudden 0.5 pu load step (before damping acts); the time per slip cycle within the ±10° window, and the required advance angle.`,
          steps: [
            { text: `**Power angle** ($E \\approx V \\approx 1$ pu):`, tex: '\\delta = \\arcsin(0.5 \\times 0.1) = 2.87°' },
            { text: `**Reactance in henries:** $Z_b = 400^2/100\\,000 = 1.6\\ \\Omega$:`, tex: 'L = \\frac{0.1 \\times 1.6}{2\\pi \\times 50} = 0.51\\ \\text{mH}' },
            { text: `**Initial RoCoF:**`, tex: '\\frac{df}{dt} = \\frac{\\Delta P f_0}{2H} = \\frac{0.5 \\times 50}{4} = 6.25\\ \\text{Hz/s}' },
            { text: `**Slip:** 0.4 Hz = 144°/s; time inside a 20° window per cycle:`, tex: '\\frac{20°}{144°/\\text{s}} = 0.139\\ \\text{s}, \\qquad \\theta_{adv} = 144 \\times 0.05 = 7.2°' },
          ],
          answer: `The inverter runs at about a 3° power angle through 0.51 mH of effective reactance; a 0.5 pu load step would initially pull frequency down at 6.25 Hz/s with H = 2 s; at 0.4 Hz slip the phases stay within ±10° for only 139 ms per 2.5 s cycle, and the close command must be issued 7.2° early.`,
          check: `0.4 Hz slip also exceeds the typical 0.1–0.3 Hz synchronising limit, so the secondary controller must first raise the island's frequency close to 50 Hz, then nudge phase — at 0.1 Hz slip the window lasts 0.56 s and the advance angle is 1.8°. A real 0.5 pu step also hits the current limit sooner if the inverter is already near rating: virtual inertia is bounded by hardware.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Microgrid control in practice',
      blocks: [
        { kind: 'prose', text: `**Campus, hospital and military microgrids** with a grid-forming battery or generator, PV in grid-following mode, and a microgrid controller managing the PCC.

**Island grids** running at times entirely on inverters, with grid-forming batteries providing inertia and voltage.

**Large grid-forming batteries** on transmission systems providing inertia and system strength.

**Seamless backup:** homes and businesses where a battery inverter forms the island when the grid fails, keeping critical loads on without interruption.

**DC and hybrid microgrids:** DC bus voltage droop and interlinking-converter control ([[ps-13|hybrid microgrids]]).

**Railways and ships:** onboard microgrids with many converters sharing a bus.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing microgrid controls',
      blocks: [
        { kind: 'prose', text: `**Assign roles:** which sources form, which follow; enough grid-forming capacity (with current headroom) for the largest step and motor start.

**Tune droop and inertia** together with the DC-side energy and current limits.

**Use virtual impedance** to improve reactive sharing and limit fault currents, and to shape damping.

**Design protection for both modes** and test fault scenarios in islanded operation.

**Plan and test transitions:** intentional islanding, unplanned islanding, black start, resynchronisation — in simulation, then hardware-in-the-loop, then on site.

**Check small-signal stability:** interactions among many converters' control loops, and with network resonances, can cause oscillations; impedance-based methods assess them.

**Use standards:** IEEE 2030.7/2030.8 for microgrid controllers, IEEE 1547 for DER interconnection, grid-forming specifications from system operators.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Open problems',
      blocks: [
        { kind: 'prose', text: `**Current limits** make grid-forming converters weaker than synchronous machines during faults; transient stability under limiting is an active research area.

**Interoperability:** different vendors' grid-forming implementations may interact poorly; models are often proprietary.

**Protection** in inverter-dominated systems lacks the mature, standardised practice of conventional networks.

**Energy behind inertia:** virtual inertia needs stored energy and headroom, which has a cost and competes with other uses of the battery.

**Fault detection and diagnosis** become harder when converter controls shape fault signatures — controls can mask a fault or mimic one, a challenge that motivates model-based and data-driven diagnosis methods.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'r9q1', type: 'mcq',
      prompt: `What is the essential difference between grid-following and grid-forming converters?`,
      choices: [
        { text: `Grid-following converters act as current sources synchronised to an existing voltage; grid-forming converters act as voltage sources that set their own angle and magnitude`, correct: true, why: 'Correct.' },
        { text: `Grid-forming converters use no power electronics`, why: 'Both are power-electronic converters.' },
        { text: `Grid-following converters cannot inject reactive power`, why: 'They can.' },
        { text: `They differ only in power rating`, why: 'They differ in control structure.' },
      ],
      solution: `A grid-following converter relies on a PLL to measure the grid's voltage and injects a current referenced to it. A grid-forming converter generates its own voltage reference and lets current flow according to the network — able to energise and hold up an island.`,
    },
    {
      id: 'r9q2', type: 'numeric',
      prompt: `A grid-forming source with 0.15 pu reactance delivers 0.6 pu at 1 pu voltages. What is its power angle, in degrees?`,
      answer: 5.16, unit: '°', tolerance: 0.01,
      solution: `$$\\delta = \\arcsin(0.6 \\times 0.15) = \\arcsin 0.09 = 5.16°$$`,
      hint: `$\\sin\\delta = PX/(EV)$.`,
    },
    {
      id: 'r9q3', type: 'numeric',
      prompt: `A breaker closes in 80 ms and the slip frequency is 0.25 Hz. What advance angle, in degrees, should the synchroniser use?`,
      answer: 7.2, unit: '°', tolerance: 0.01,
      solution: `$$\\theta = 360 \\times 0.25 \\times 0.08 = 7.2°$$`,
      hint: `360° × Δf × t.`,
    },
    {
      id: 'r9q4', type: 'mcq',
      prompt: `Why might overcurrent protection fail to detect faults in an inverter-only island?`,
      choices: [
        { text: `Inverters limit their current to around 1.1–1.5 pu, close to load currents`, correct: true, why: 'Correct.' },
        { text: `Inverters produce DC`, why: 'They produce AC to the island.' },
        { text: `Islands have no faults`, why: 'Faults can occur anywhere.' },
        { text: `Relays require a PLL`, why: 'Not the issue.' },
      ],
      solution: `Semiconductor current limits keep fault currents small; relays set above maximum load may never pick up. Undervoltage, differential, adaptive or distance-based protection is used instead.`,
    },
    {
      id: 'r9q5', type: 'mcq',
      prompt: `What does a virtual synchronous machine add compared with simple droop?`,
      choices: [
        { text: `Emulated inertia, so frequency changes gradually after a power imbalance, plus damping`, correct: true, why: 'Correct.' },
        { text: `Higher fault current than a real generator`, why: 'Still limited by semiconductors.' },
        { text: `A mechanical rotor`, why: 'It is virtual.' },
        { text: `Removal of the need for a DC source`, why: 'The emulated inertia draws on DC-side energy.' },
      ],
      solution: `Droop sets frequency instantly from power. The VSM integrates a swing equation with virtual inertia H, slowing frequency changes and providing synchronising behaviour similar to a generator, while damping D gives droop-like steady-state sharing.`,
    },
  ],

  problems: [
    {
      id: 'r9p1', level: 1,
      statement: `Two grid-forming inverters share an island load using P–f droop with the same per-unit droop. Inverter A is 100 kVA, B is 50 kVA. If A's virtual inertia constant is 2 s and B's is 4 s (on own ratings), which picks up more of a sudden load step in the first instant, and which in steady state?`,
      solution: `**First instant.** Each VSM's initial share of a step is proportional to its synchronising power, but the rate at which its frequency (and thus angle) responds depends on $2HS$. Their stored kinetic-energy equivalents: A $2 \\times 100 = 200$ kVA·s, B $4 \\times 50 = 200$ kVA·s — equal. During the first moments of the inertial response they therefore share the energy deficit roughly equally, i.e. B takes a much larger share relative to its rating.

**Steady state.** Equal per-unit droop → sharing in proportion to rating: A takes 2/3, B 1/3.

**Lesson.** Inertia and droop must be coordinated with ratings; mismatched inertia can transiently overload the smaller unit and push it into current limiting.`,
      answer: `Initially roughly equal shares (equal 2HS of 200 kVA·s each), overloading B relative to its rating; in steady state A takes 2/3 and B 1/3.`,
    },
    {
      id: 'r9p2', level: 2,
      statement: `A 100 kVA grid-forming inverter (base current 144 A) has a current limit of 1.2 pu. A bolted three-phase fault occurs 30 m away on a cable of 0.3 mΩ/m per conductor. What current would flow without limiting from a 230 V-per-phase source with 0.1 pu (0.16 Ω) internal reactance? What actually flows, and what are the consequences for protection?`,
      solution: `**Unlimited:** cable resistance $30 \\times 0.3 = 9$ mΩ; impedance $\\approx \\sqrt{0.009^2 + 0.16^2} = 0.160\\ \\Omega$:

$$I = \\frac{230}{0.160} = 1.44\\ \\text{kA} \\approx 10\\ \\text{pu}$$

**Actual:** limited to $1.2 \\times 144 = 173$ A — only 20 % above rated current.

**Consequences.** A 160 A circuit breaker on that feeder would not trip on magnetic (instantaneous) release; its thermal release would take minutes. Protection must use undervoltage (the bus voltage collapses during a bolted fault), differential, or communication-assisted schemes; or the converter must be sized to supply more fault current briefly. This is a key reason microgrid protection is designed separately for islanded mode.`,
      answer: `About 1.44 kA (≈ 10 pu) unlimited; with limiting only ≈ 173 A — too little for overcurrent devices, so other protection principles are needed.`,
    },
    {
      id: 'r9p3', level: 3,
      statement: `For the worked example's VSM ($H = 2$ s) with a droop-equivalent damping giving 2 % frequency drop at 1 pu, a 0.5 pu load step occurs. Derive the frequency response assuming the converter's power instantly follows the load change and the VSM equation is first-order in frequency. Find the time constant, the final frequency and the frequency after 0.1 s.`,
      solution: `With $P$ stepping by 0.5 pu and the VSM in per-unit frequency deviation $\\Delta\\omega$:

$$2H\\frac{d\\Delta\\omega}{dt} = -\\Delta P - D\\,\\Delta\\omega$$

The 2 % droop means $\\Delta\\omega = -0.02$ at $\\Delta P = 1$: $D = 1/0.02 = 50$ pu.

**Time constant:** $\\tau = 2H/D = 4/50 = 0.08$ s.

**Final deviation:** $\\Delta\\omega_\\infty = -0.5/50 = -0.01$ pu = −0.5 Hz → 49.5 Hz.

**At 0.1 s:** $\\Delta f = -0.5(1 - e^{-0.1/0.08}) = -0.5(1 - 0.2865) = -0.357$ Hz → 49.64 Hz.

**Initial RoCoF:** $0.5/0.08 = 6.25$ Hz/s, matching the worked example. Larger $H$ slows the response (more time for other sources) but needs more energy and current headroom; the damping sets the steady state. Secondary control then restores 50 Hz over seconds.`,
      answer: `τ = 2H/D = 0.08 s; final frequency 49.5 Hz; after 0.1 s about 49.64 Hz (initial RoCoF 6.25 Hz/s).`,
    },
  ],
}
