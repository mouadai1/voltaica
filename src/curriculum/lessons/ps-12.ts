import type { WrittenLesson } from './index'

export const ps12: WrittenLesson = {
  id: 'ps-12',
  sections: [
    {
      stage: 'history',
      title: 'When the power started flowing backwards',
      blocks: [
        { kind: 'prose', text: `For most of the twentieth century, distribution networks were designed for one-way flow: from large central power stations through transmission and substations, down radial feeders to passive customers. Voltage fell steadily along each feeder; tap changers at the substation compensated; overcurrent protection graded from the source outwards.

Small generation connected to distribution networks — industrial combined heat and power, small hydro, and from the 1980s and 90s early wind farms — at first in small amounts that changed little. The first standards on interconnection, such as **IEEE 1547** (2003) in North America and the UK's **G59** and **G83** recommendations, treated distributed generators as guests: disconnect quickly at any disturbance, never regulate voltage, never island.

That changed with solar. Germany's feed-in tariffs from 2000, followed by programmes worldwide, put millions of rooftop and ground-mounted PV systems onto low- and medium-voltage networks within a decade. By the early 2010s German regulators faced the "**50.2 Hz problem**": an estimated several gigawatts of PV were set to disconnect simultaneously at 50.2 Hz, threatening a system-wide frequency collapse, and had to be retrofitted. Standards were rewritten (IEEE 1547-2018, the EU Requirements for Generators network code of 2016) to require DG to **ride through** disturbances and **support** voltage and frequency — the opposite of the earlier philosophy.` },
      ],
    },
    {
      stage: 'need',
      title: 'Networks designed for the opposite direction',
      blocks: [
        { kind: 'prose', text: `Distributed generation (DG) — PV, wind, small hydro, CHP, batteries — connected to distribution networks changes their behaviour:

- **Voltage rise** at the point of connection when generation exceeds local load, pushing customers above the upper limit.
- **Reverse power flow** through transformers and protection not designed for it.
- **Thermal limits** of lines and transformers in the reverse direction.
- **Protection problems**: altered fault currents, blinding, sympathetic tripping, failed reclosing.
- **Unintentional islanding**: a section kept energised by DG after the utility has disconnected it — a hazard to workers and equipment.
- **Power quality**: harmonics, flicker, unbalance from single-phase inverters ([[ps-11|power quality]]).
- **System-level** effects: reduced inertia and visibility, and the need for DG to support the system in emergencies ([[ps-10|stability]]).

How much DG a feeder can accept without violating any limit is its **hosting capacity**. Raising it cheaply is now one of the central problems of distribution engineering.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Connection studies',
      blocks: [
        { kind: 'prose', text: `A connection study for a new generator checks, with load flows and fault calculations ([[ps-06|load flow]], [[ps-07|faults]]):

**Voltage rise.** At minimum load and maximum generation, the voltage rise $\\Delta V \\approx (PR - QX)/V^2$ must keep all customers within limits (typically +10 % in LV, often a tighter allowance in MV planning). Because distribution lines have relatively high R/X, **real** power raises voltage significantly — unlike on transmission. Absorbing reactive power (operating at a leading power factor, or with a volt–var curve) offsets some of it.

**Thermal capacity** of every element in the reverse direction.

**Fault level.** Synchronous DG adds fault current, possibly exceeding switchgear ratings; inverter DG adds little (about 1–1.5 times rated current).

**Protection.** Overcurrent grading with DG contributing; directional elements where flow can reverse.

**Anti-islanding.** Loss-of-mains protection — under/over voltage and frequency, **rate of change of frequency** (RoCoF) and **vector shift** — and, for inverters, active methods that perturb frequency or reactive power to destabilise an island.

**Grid-code compliance:** fault ride-through, frequency response, reactive capability ([[pe-12|grid-connected converters]]).` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A river flowing uphill',
      blocks: [
        { kind: 'prose', text: `Picture voltage along a feeder as water level along a channel flowing away from a reservoir: the level falls with distance and with the flow. Now add springs along the channel. Near a big spring, the level rises — and if the springs' total output exceeds what is drawn off, the flow reverses and the far end becomes the highest point.

That is a feeder with lots of PV on a sunny Sunday afternoon: low load, high generation, voltage highest at the far end. The substation's tap changer, which only sees its own busbar, cannot fix a rise far down the line; lowering the busbar voltage might push customers near the substation too low when clouds pass.

Protection faces a similar reversal. A relay at the substation used to see all the fault current; now some comes from DG downstream, between relay and fault, and the relay sees less — **blinding**. And for a fault on an adjacent feeder, DG on a healthy feeder feeds current backwards through its substation breaker, which may trip without cause — **sympathetic tripping**.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Islands, inverters and hosting capacity',
      blocks: [
        { kind: 'prose', text: `**Islanding.** When a feeder breaker opens, if DG output nearly matches local load in both real and reactive power, voltage and frequency barely change and passive protection cannot see the loss — the **non-detection zone**. RoCoF relays are sensitive but trip on system-wide frequency events if set too low; after large system disturbances, mass DG tripping on RoCoF and vector shift has worsened events, so settings have been relaxed (e.g. Great Britain raised its RoCoF threshold to 1 Hz/s). Active inverter methods and communication-based **transfer trip** close the gap.

**Inverter capabilities.** Modern inverters can provide reactive power (volt–var), curtail active power at high voltage (volt–watt), reduce output on over-frequency (frequency–watt, solving the 50.2 Hz problem), and ride through faults. Their fault current is limited and controlled, and their sequence behaviour depends on firmware.

**Hosting capacity** is set by the first limit reached — often voltage rise in LV, thermal or protection in MV. It depends strongly on location: generation near the substation is far easier to host than at the end of a long rural feeder. Stochastic studies evaluate thousands of possible DG placements.

**Raising hosting capacity:** reactive-power control by inverters; on-load tap changers on secondary transformers; active network management with curtailment; batteries absorbing midday peaks; network reinforcement as last resort.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Connection relations',
      blocks: [
        { kind: 'equation',
          tex: '\\frac{\\Delta V}{V} \\approx \\frac{PR - QX}{V^2}',
          name: 'Voltage rise from DG export',
          meaning: `For export $P$ and reactive absorption ($Q$ positive when absorbing) through the feeder impedance $R + jX$ to the connection point.`,
          symbols: [{ sym: 'R, X', desc: 'feeder resistance and reactance', unit: 'Ω' }] },
        { kind: 'equation',
          tex: 'P_{host} \\approx \\frac{\\varepsilon V^2}{R} + P_{load,min}',
          name: 'Voltage-limited hosting capacity (unity power factor)',
          meaning: `Maximum generation for an allowed voltage rise fraction $\\varepsilon$, ignoring reactive control; minimum local load adds to it.`,
          symbols: [{ sym: '\\varepsilon', desc: 'allowed voltage rise', unit: '—' }] },
        { kind: 'equation',
          tex: '\\frac{df}{dt} = \\frac{(P_{DG} - P_{load})\\,f_0}{2HS}',
          name: 'RoCoF in an island',
          meaning: `With a small mismatch and little inertia, frequency drifts slowly — the island may be missed.`,
          symbols: [] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Connecting 2 MW of PV to an 11 kV feeder',
      blocks: [
        { kind: 'example',
          title: 'Voltage rise and reactive control',
          given: `A 2 MW PV plant connects to an 11 kV feeder whose impedance from the substation is $R = 1.5\\ \\Omega$, $X = 1.2\\ \\Omega$. At minimum load the local demand is negligible. The planning limit for voltage rise is 3 %.`,
          find: `The voltage rise at unity power factor, and at 0.95 and 0.90 power factor absorbing reactive power; the voltage-limited hosting capacity at unity power factor.`,
          steps: [
            { text: `**Unity power factor:**`, tex: '\\frac{\\Delta V}{V} = \\frac{2\\times10^6 \\times 1.5}{(11\\times10^3)^2} = 2.48\\ \\%' },
            { text: `**At 0.95 absorbing:** $Q = 2\\tan(\\arccos 0.95) = 0.657$ Mvar:`, tex: '\\frac{\\Delta V}{V} = \\frac{3.0 - 0.657 \\times 1.2}{121} = 1.83\\ \\%' },
            { text: `**At 0.90 absorbing:** $Q = 0.969$ Mvar → 1.52 %.` },
            { text: `**Hosting capacity** at unity power factor:`, tex: 'P_{host} = \\frac{0.03 \\times 121\\times10^6}{1.5} = 2.42\\ \\text{MW}' },
          ],
          answer: `2.48 % at unity — within 3 %, but using most of it; absorbing reactive power at 0.95 pf brings it to 1.83 %, at 0.90 to 1.52 %. The feeder could host about 2.4 MW at unity power factor.`,
          check: `Because R/X here is 1.25, real power dominates the rise, and reactive absorption is only partly effective: it removes 0.66 % of rise for 0.66 Mvar, while increasing the feeder's current and losses and the reactive demand on the transmission system. On a transmission line with X/R of 10, reactive control would be far more powerful.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Integrating DG in practice',
      blocks: [
        { kind: 'prose', text: `**Rooftop PV in LV networks:** volt–var and volt–watt settings mandated in grid codes (e.g. Australia's AS/NZS 4777, Germany's VDE-AR-N 4105); export limits where hosting capacity is exhausted.

**Medium-voltage solar and wind farms:** connection studies, dedicated feeders, reactive control at the point of connection, protection upgrades.

**Active network management:** monitoring constraints in real time and curtailing generators in a defined order, connecting more generation than firm capacity would allow.

**Batteries:** shifting midday PV to evening, providing voltage and frequency support, deferring reinforcement.

**Flexible connections and dynamic hosting capacity maps** published by distribution operators to guide developers.

**Microgrids:** deliberate, controlled islanding with proper protection and grid-forming sources ([[ps-13|microgrids]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Doing it well',
      blocks: [
        { kind: 'prose', text: `**Study minimum-load, maximum-generation cases** — the opposite of traditional planning.

**Revisit protection** on every feeder with significant DG: check blinding, sympathetic tripping, reclosing onto DG (which must disconnect within the reclose dead time), and fuse–recloser coordination.

**Specify inverter settings,** not just ratings; check they are actually applied — firmware defaults often differ from the grid code.

**Use reactive control wisely,** balancing voltage benefit against losses and transmission reactive demand.

**Monitor.** Smart meters and inverter telemetry reveal voltage problems before customers complain ([[ps-14|monitoring]]).

**Coordinate with the transmission operator** on aggregate DG behaviour during system events.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Open problems',
      blocks: [
        { kind: 'prose', text: `**Visibility.** Most rooftop PV is behind the meter and unmonitored; operators see only net load, making forecasting and state estimation hard.

**Legacy fleets** have old settings that cannot easily be changed.

**Anti-islanding vs ride-through.** DG should stay connected for system disturbances but disconnect for local islands; distinguishing them reliably remains difficult.

**Inverter interactions.** Thousands of controllers on one feeder can interact unpredictably, and models of them are uncertain.

**Who pays?** Reinforcement costs triggered by a new connection, and curtailment of existing generators, raise regulatory and fairness questions.` },
      ],
    },
  ],

  quiz: [
    {
      id: 's12q1', type: 'numeric',
      prompt: `A 1 MW PV plant exports at unity power factor through an 11 kV feeder with $R = 2\\ \\Omega$. Estimate the voltage rise, in per cent.`,
      answer: 1.653, unit: '%', tolerance: 0.02,
      solution: `$$\\frac{\\Delta V}{V} = \\frac{PR}{V^2} = \\frac{10^6 \\times 2}{(11\\times10^3)^2} = \\frac{2\\times10^6}{1.21\\times10^8} = 1.65\\ \\%$$`,
      hint: `$PR/V^2$.`,
    },
    {
      id: 's12q2', type: 'mcq',
      prompt: `Why is real power, not only reactive power, important for voltage rise in distribution networks?`,
      choices: [
        { text: `Distribution lines have relatively high R/X ratios, so the PR term is comparable to or larger than QX`, correct: true, why: 'Correct.' },
        { text: `Distribution networks have no reactance`, why: 'They do; it is just not much larger than resistance.' },
        { text: `Reactive power cannot flow in distribution`, why: 'It can.' },
        { text: `Voltage only depends on current magnitude`, why: 'The phase of the current matters.' },
      ],
      solution: `In $\\Delta V \\approx (PR + QX)/V$, transmission lines with X/R of 5–15 are dominated by QX. Distribution cables and overhead lines have R/X often near or above 1, so exporting real power raises voltage substantially and reactive control is less effective.`,
    },
    {
      id: 's12q3', type: 'mcq',
      prompt: `What is "protection blinding"?`,
      choices: [
        { text: `DG between a feeder relay and a fault supplies part of the fault current, so the relay sees less and may not trip in time`, correct: true, why: 'Correct.' },
        { text: `A relay damaged by lightning`, why: 'That is not the term.' },
        { text: `DG tripping on a fault elsewhere`, why: 'That is sympathetic tripping, or nuisance tripping.' },
        { text: `A relay that cannot see power flow direction`, why: 'Directionality is a related but separate issue.' },
      ],
      solution: `With DG downstream of the substation relay, the fault is fed from two sides. The total fault current may rise, but the share flowing through the substation relay falls, possibly below its pickup or into a much slower part of its inverse-time curve.`,
    },
    {
      id: 's12q4', type: 'mcq',
      prompt: `What was the German "50.2 Hz problem"?`,
      choices: [
        { text: `Gigawatts of PV were set to disconnect simultaneously at 50.2 Hz, risking a large sudden loss of generation`, correct: true, why: 'Correct; inverters were retrofitted with staggered settings and frequency–watt response.' },
        { text: `PV inverters produced 50.2 Hz harmonics`, why: 'It concerned trip settings.' },
        { text: `The grid frequency drifted to 50.2 Hz permanently`, why: 'Frequency is controlled near 50 Hz.' },
        { text: `Wind turbines could not start above 50.2 Hz`, why: 'It concerned PV disconnection.' },
      ],
      solution: `Early German rules required PV to disconnect at 50.2 Hz. As installed PV grew to many gigawatts, a frequency excursion to 50.2 Hz (for example after a large loss of load) would have tripped all of it at once, turning a surplus into a severe deficit. The fix was retrofitting staggered trip settings and requiring gradual power reduction with rising frequency.`,
    },
    {
      id: 's12q5', type: 'mcq',
      prompt: `Which situation makes passive anti-islanding protection most likely to fail?`,
      choices: [
        { text: `When the DG output closely matches the islanded load in both real and reactive power`, correct: true, why: 'Correct: voltage and frequency barely change — the non-detection zone.' },
        { text: `When the DG output is much smaller than the load`, why: 'Voltage and frequency collapse quickly and trip it.' },
        { text: `When there is a three-phase fault`, why: 'Faults are detected easily.' },
        { text: `When the DG is a synchronous machine with high inertia`, why: 'Inertia slows frequency change, but the core problem is power balance.' },
      ],
      solution: `Passive methods watch for voltage, frequency, RoCoF or phase jumps when the grid disconnects. If local generation and load balance closely, none of these move enough. Active inverter methods and transfer trip address this non-detection zone.`,
    },
  ],

  problems: [
    {
      id: 's12p1', level: 1,
      statement: `In the worked example, the minimum daytime load at the PV connection point is actually 0.5 MW at unity power factor. Recalculate the voltage rise at unity power factor and the hosting capacity.`,
      solution: `**Net export:** $2.0 - 0.5 = 1.5$ MW:

$$\\frac{\\Delta V}{V} = \\frac{1.5\\times10^6 \\times 1.5}{121\\times10^6} = 1.86\\ \\%$$

**Hosting capacity:** $2.42 + 0.5 = 2.92$ MW.

Minimum load matters a lot; knowing it accurately (from measurements, not assumptions) can release significant hosting capacity.`,
      answer: `1.86 % rise; hosting capacity ≈ 2.9 MW.`,
    },
    {
      id: 's12p2', level: 2,
      statement: `An 11 kV radial feeder (source impedance 1 Ω, two sections of 2 Ω each, treated as purely reactive for simplicity) has a fault at its end. A synchronous DG unit (equivalent 6 Ω behind 1 pu EMF) is connected at the junction of the two sections. Find the fault current seen by the substation relay with and without the DG.`,
      solution: `**Without DG:**

$$I = \\frac{6351}{1 + 2 + 2} = 1270\\ \\text{A}$$

**With DG.** The grid path (3 Ω) and DG (6 Ω) meet at the junction, in parallel: $3 \\parallel 6 = 2\\ \\Omega$. Total impedance to the fault: $2 + 2 = 4\\ \\Omega$:

$$I_f = \\frac{6351}{4} = 1588\\ \\text{A}$$

Junction voltage $= 1588 \\times 2 = 3176$ V. Grid share: $(6351 - 3176)/3 = 1058$ A; DG share: $(6351 - 3176)/6 = 529$ A.

**Effect.** The total fault current rises 25 %, but the substation relay sees 1058 A instead of 1270 A — 17 % less. On an inverse-time curve that delays tripping; near the relay's reach limit it could fail to see the fault at all. With higher DG penetration the effect grows.`,
      answer: `1270 A without DG; with DG the fault draws 1588 A, but the relay sees only 1058 A (−17 %): blinding.`,
    },
    {
      id: 's12p3', level: 3,
      statement: `An island forms with 600 kW of DG feeding 500 kW of load. The DG is a mix of inverters (no inertia) and a 200 kVA synchronous generator with $H = 1$ s. At 50 Hz, estimate the initial RoCoF, and comment on whether a 1 Hz/s RoCoF relay would detect it. What if the mismatch were only 5 kW?`,
      solution: `**RoCoF.** Only the synchronous machine stores kinetic energy:

$$\\frac{df}{dt} = \\frac{(600 - 500) \\times 50}{2 \\times 1 \\times 200} = \\frac{5000}{400} = 12.5\\ \\text{Hz/s}$$

(In reality inverters controlling current would hold their output and governors would respond, so this is an initial rate.) A 1 Hz/s relay detects it in well under a second.

**With 5 kW mismatch:** $5 \\times 50/400 = 0.63$ Hz/s — below a 1 Hz/s threshold, and real loads' frequency dependence shrinks the mismatch further as frequency moves. The island goes undetected by RoCoF: the non-detection zone. This is why the GB move from 0.125 Hz/s to 1 Hz/s (to avoid nuisance tripping during system events) was paired with requirements for other detection methods and a risk assessment of islanding.`,
      answer: `About 12.5 Hz/s — easily detected; with a 5 kW mismatch about 0.63 Hz/s, below the threshold: the island is missed.`,
    },
  ],
}
