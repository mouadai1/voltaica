import type { WrittenLesson } from './index'

export const ps04: WrittenLesson = {
  id: 'ps-04',
  sections: [
    {
      stage: 'history',
      title: 'From knife switches to vacuum and SF₆',
      blocks: [
        { kind: 'prose', text: `The first central stations switched their circuits with open knife switches on slate or marble panels. Opening a loaded circuit drew an arc that the operator hoped would stretch and die; at a few hundred volts it usually did. As voltages rose to thousands of volts, it did not, and interrupting current safely became a central problem of the industry.

The **oil circuit breaker**, developed in the 1890s and 1900s, drew the arc under oil: the arc's heat decomposed the oil into hydrogen-rich gas that cooled and deionised the gap, and the arc went out at a current zero. Oil breakers served for decades, but a failed one could burn violently. From the 1920s **air-blast** breakers used a jet of compressed air to blow out the arc, and dominated the highest voltages until the 1970s.

Two technologies replaced them. **Vacuum interrupters**, made practical in the 1960s, separate contacts inside a sealed evacuated bottle: with no gas to ionise, the arc lives only on metal vapour from the contacts and dies at the first current zero. They now dominate medium voltage. **Sulphur hexafluoride (SF₆)**, a strongly electronegative gas that captures free electrons, came into breakers in the 1950s–60s and made compact **gas-insulated switchgear (GIS)** possible, shrinking a high-voltage substation into a fraction of the land of an open-air one.

SF₆ is also the most potent greenhouse gas known, about 23 500 times CO₂ over a century, and the industry is now moving to vacuum and SF₆-free gas mixtures even at transmission voltages.` },
      ],
    },
    {
      stage: 'need',
      title: 'The nodes of the network',
      blocks: [
        { kind: 'prose', text: `A substation is where lines meet, voltages change, and circuits are connected and disconnected. It must:

- **Transform** voltage between levels (step-up at power stations, step-down to sub-transmission and distribution).
- **Switch** circuits for operation and maintenance, and **interrupt** fault currents tens of times larger than load currents, within a few cycles.
- **Measure** currents and voltages for protection, control and billing.
- **Protect** its own equipment and people from faults, lightning and switching surges.
- Stay **available**: one failed component should not black out everything downstream.

How the busbars and breakers are arranged decides how a substation behaves when something fails — or is taken out for maintenance.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'The equipment and the layouts',
      blocks: [
        { kind: 'prose', text: `**Main equipment:**

- **Power transformers**, often with on-load tap changers to regulate voltage ([[mach-01|transformers]]).
- **Circuit breakers**: make and break load and fault current; operated by protection relays.
- **Disconnectors (isolators)**: open only with no current flowing, to give a visible, lockable isolation for maintenance. **Earthing switches** then earth the isolated equipment.
- **Instrument transformers**: current transformers (CTs) and voltage transformers (VTs) scale primary quantities down to 1 A or 5 A and 100–110 V for relays and meters.
- **Surge arresters**: metal-oxide blocks that conduct heavily above a threshold, clamping lightning and switching overvoltages.
- **Busbars**: the rigid conductors that interconnect bays.
- **Reactive compensation**: shunt reactors, capacitor banks, SVCs or STATCOMs.

**Busbar arrangements**, in increasing cost and security:

- **Single busbar**: simple and cheap, but a busbar fault or maintenance takes out every circuit.
- **Sectionalised single busbar**: a bus-section breaker splits it so a fault loses only half.
- **Double busbar**: each circuit can be connected to either bus through selector disconnectors; a bus can be maintained without an outage.
- **Breaker-and-a-half**: three breakers serve two circuits between two buses; any breaker can be removed with no circuit lost. Common at transmission level.
- **Ring (mesh)**: breakers form a ring with circuits between them; economical for four to six circuits.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Waiting for the current to stop',
      blocks: [
        { kind: 'prose', text: `An AC circuit breaker does not cut a current; it waits for the current to cross zero and then stops it from restarting. When the contacts part under load, an arc forms and keeps the current flowing through hot ionised gas. A hundred times a second at 50 Hz, the current passes through zero and the arc momentarily has no energy input. In that instant the interrupting medium — vacuum, SF₆, oil — must cool and deionise the gap faster than the system voltage tries to re-establish it.

The race after current zero is between the gap's recovering dielectric strength and the **transient recovery voltage** (TRV) that the network applies across the contacts: an oscillating voltage that can approach twice the system peak, set by the inductances and capacitances on both sides. If the TRV wins, the arc re-strikes and the breaker tries again at the next zero. If it fails repeatedly, the breaker can be destroyed.

Disconnectors have no such capability. Opening one under load draws an arc that it cannot extinguish — a classic and dangerous operating error that interlocks exist to prevent.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Fault duties, forces and insulation',
      blocks: [
        { kind: 'prose', text: `**Breaking capacity.** A breaker is rated by the symmetrical short-circuit current it can interrupt (e.g. 25, 31.5, 40, 50, 63 kA) at its rated voltage; the corresponding fault level is $\\sqrt3V I_{sc}$. The fault current at the substation must stay below the breakers' rating — a reason fault levels are actively managed ([[ps-07|short-circuit calculation]]).

**Making capacity.** Closing onto a fault meets the asymmetric peak current, with the DC offset: about 2.5 times the symmetrical RMS value at 50 Hz (IEC).

**DC offset and X/R.** The decaying DC component depends on the network's X/R ratio; high X/R near large generators means slower decay and harder breaking.

**Electromagnetic forces.** Parallel conductors carrying fault currents attract or repel with force per metre $F = \\mu_0 i_1 i_2/(2\\pi d)$. At peak fault current busbars and supports must withstand forces of thousands of newtons per metre.

**Thermal withstand.** Equipment must carry the short-circuit current for its rated duration (typically 1 s or 3 s) without damage: an $I^2t$ limit.

**Insulation coordination.** Equipment is given a **basic insulation level** (lightning impulse withstand, e.g. 1425 kV for 400 kV equipment). Surge arresters are chosen to clamp overvoltages below it, with a margin, and placed close to what they protect, since a wave reflected at an open end can double.

**Instrument transformer accuracy.** A protection CT must not saturate during the fault it is meant to detect, including the DC offset; its accuracy class and knee-point voltage are specified for that.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Ratings and reliability',
      blocks: [
        { kind: 'equation',
          tex: 'S_{sc} = \\sqrt3\\,V_{LL}\\,I_{sc}, \\qquad i_p \\approx 2.5\\,I_{sc}\\ (50\\ \\text{Hz})',
          name: 'Fault level and making current',
          meaning: `A breaker's symmetrical breaking current fixes the fault level it can handle; its making capacity must cover the first asymmetric peak.`,
          symbols: [
            { sym: 'I_{sc}', desc: 'symmetrical RMS short-circuit current', unit: 'A' },
            { sym: 'i_p', desc: 'peak (making) current', unit: 'A' },
          ] },
        { kind: 'equation',
          tex: 'F_{max} \\approx 0.866\\,\\frac{\\mu_0}{2\\pi}\\,\\frac{i_p^2}{d}',
          name: 'Peak force on a three-phase flat busbar',
          meaning: `Maximum force per metre on the outer conductor of a flat three-phase arrangement during a three-phase fault (simplified; IEC 60865 refines it).`,
          symbols: [{ sym: 'd', desc: 'phase spacing', unit: 'm' }] },
        { kind: 'equation',
          tex: 'U_{N-1} = U_1 U_2 \\quad (\\text{two independent paths})',
          name: 'Redundancy',
          meaning: `With two independent supplies, each unavailable a fraction $U$ of the time, both are out together only $U_1U_2$ of the time — the basis of N-1 design (ignoring common-mode failures).`,
          symbols: [{ sym: 'U', desc: 'unavailability (fraction of time out)', unit: '—' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Rating a 132 kV substation',
      blocks: [
        { kind: 'example',
          title: 'Breakers, busbar forces and firm capacity',
          given: `A 132/33 kV substation with 31.5 kA switchgear at 132 kV, phase spacing 1.0 m on a flat busbar. Two 60 MVA transformers supply a 75 MVA peak load; each transformer can carry 125 % for the few hours of peak.`,
          find: `The fault level the switchgear can handle; the peak force on the busbar; whether the substation is N-1 secure.`,
          steps: [
            { text: `**Fault level:**`, tex: 'S_{sc} = \\sqrt3 \\times 132 \\times 31.5 = 7202\\ \\text{MVA}' },
            { text: `**Peak current and force:**`, tex: 'i_p = 2.5 \\times 31.5 = 78.8\\ \\text{kA}, \\quad F = 0.866 \\times 2\\times10^{-7} \\times \\frac{(78.8\\times10^3)^2}{1.0} = 1074\\ \\text{N/m}' },
            { text: `**N-1:** with one transformer out, the other must carry 75 MVA:`, tex: '\\frac{75}{60} = 1.25 = 125\\ \\%' },
          ],
          answer: `The switchgear suits a fault level up to about 7200 MVA. Busbars and insulators must withstand about 1.1 kN/m (≈110 kg-force per metre). The substation is just N-1 secure: the surviving transformer reaches exactly its 125 % short-time limit at peak.`,
          check: `If the transformers' "firm capacity" were taken as their nameplate 60 MVA, the 75 MVA load would be 15 MVA over firm — so load growth here triggers reinforcement (a third transformer or load transfer). The force figure shows why busbar supports in outdoor substations are substantial: a 4 m span sees over 4 kN at the first peak.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Kinds of substation',
      blocks: [
        { kind: 'prose', text: `**Generation step-up**: generator transformers raising 15–25 kV to transmission voltage.

**Transmission switching stations**: no transformation, only switching between lines; breaker-and-a-half or double-busbar layouts.

**Grid supply points**: transmission to sub-transmission (400/132 kV, 225/60 kV).

**Primary distribution**: 132/33/11 kV, often two transformers for N-1.

**Secondary distribution**: 11 kV or 20 kV to 400 V, from pole-mounted transformers to compact kiosk substations.

**Traction substations**: supplying railways — 25 kV 50 Hz single-phase for high-speed lines, fed between two phases of the grid and alternated between phases along the route to balance the load; DC substations with rectifiers for metros.

**Converter stations**: HVDC terminals with converters, filters and transformers ([[pe-08|HVDC]]).

**GIS** in cities, caverns and offshore platforms where space is scarce; **air-insulated (AIS)** where land is cheap.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing and operating substations',
      blocks: [
        { kind: 'prose', text: `**Check fault levels for the future.** New generation and interconnection raise fault levels; switchgear must be rated for the fault level years ahead, or fault-limiting measures (split buses, series reactors) planned.

**Interlock everything.** Disconnectors must not open under load; earthing switches must not close on live equipment. Mechanical and electrical interlocks, and switching programmes, enforce the sequence.

**Earth the substation.** A buried earth grid limits step and touch voltages during faults ([[ps-09|earthing]]).

**Coordinate insulation.** Arresters at transformer terminals and line entries; clearances and creepage distances suited to pollution levels (coastal and desert sites need more).

**Digitise.** IEC 61850 replaces copper wiring between relays with Ethernet messaging; merging units digitise CT and VT signals in the yard ([[ps-14|SCADA and automation]]).

**Maintain by condition.** Dissolved-gas analysis of transformer oil, breaker timing tests, partial-discharge monitoring in GIS, and thermal imaging of joints find problems before failures.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where substations fail',
      blocks: [
        { kind: 'prose', text: `**Common-mode failures** defeat redundancy: a busbar fault, a fire spreading between transformers, a flood or a control-system fault can take out both "independent" paths at once. Physical separation and fire walls matter.

**Breaker failure.** A breaker that does not open leaves the fault fed; breaker-failure protection must trip all adjacent breakers, losing more circuits.

**Fault-level growth** can outrun switchgear ratings, forcing costly replacement or operating restrictions.

**Ageing assets.** Many transformers and breakers are 40–60 years old; failure rates rise, spares are scarce, and large transformers take a year or more to procure.

**SF₆ leakage** has a large climate impact; alternatives are still being proven at the highest voltages.

**Physical security**: substations are critical infrastructure, vulnerable to deliberate attack as well as to weather.` },
      ],
    },
  ],

  quiz: [
    {
      id: 's4q1', type: 'numeric',
      prompt: `What is the three-phase fault level, in MVA, corresponding to 25 kA at 11 kV?`,
      answer: 476.3, unit: 'MVA', tolerance: 0.01,
      solution: `$$S_{sc} = \\sqrt3 \\times 11 \\times 25 = 476.3\\ \\text{MVA}$$`,
      hint: `$\\sqrt3 VI$ with kV and kA gives MVA.`,
    },
    {
      id: 's4q2', type: 'mcq',
      prompt: `Why must a disconnector never be opened under load?`,
      choices: [
        { text: `It has no means of extinguishing the arc that forms when current is interrupted`, correct: true, why: 'Correct. Only a circuit breaker can interrupt current.' },
        { text: `It would blow a fuse`, why: 'Disconnectors are not fused.' },
        { text: `It would change the voltage`, why: 'The danger is the arc.' },
        { text: `It needs electrical power to open`, why: 'Many are manual; the problem is the current.' },
      ],
      solution: `A disconnector is built to provide visible isolation once the circuit is already dead. Opening it with current flowing draws an arc between its contacts in open air, which it cannot quench; the arc can flash to adjacent phases or earth and injure the operator. Interlocks prevent opening a disconnector unless its associated breaker is open.`,
    },
    {
      id: 's4q3', type: 'mcq',
      prompt: `At what moment does an AC circuit breaker actually interrupt the current?`,
      choices: [
        { text: `The instant the contacts separate`, why: 'An arc continues to conduct after separation.' },
        { text: `At a natural current zero, if the gap recovers its dielectric strength faster than the recovery voltage rises`, correct: true, why: 'Correct.' },
        { text: `When the current reaches its peak`, why: 'Interrupting at peak would cause huge overvoltages.' },
        { text: `When the relay resets`, why: 'The relay only initiates the opening.' },
      ],
      solution: `The arc carries current after the contacts part. At each current zero, the arc momentarily loses its energy input; the interrupting medium must deionise the gap faster than the transient recovery voltage rises across it. If it does, the current stays at zero; if not, the arc restrikes and the breaker tries again at the next zero.`,
    },
    {
      id: 's4q4', type: 'mcq',
      prompt: `What is the main advantage of a breaker-and-a-half arrangement?`,
      choices: [
        { text: `It needs the fewest breakers`, why: 'It needs 1.5 breakers per circuit — more than single or double busbar.' },
        { text: `Any breaker or either busbar can be taken out of service without disconnecting any circuit`, correct: true, why: 'Correct. That is why it is used at important transmission nodes.' },
        { text: `It eliminates the need for protection`, why: 'Protection is still needed.' },
        { text: `It removes the need for disconnectors`, why: 'Disconnectors are still needed for isolation.' },
      ],
      solution: `Each pair of circuits shares three breakers between two buses. Each circuit is fed through two breakers, so any single breaker can be maintained or fail to close, and either bus can be lost, while all circuits stay in service. The extra breakers buy security at the most important nodes.`,
    },
    {
      id: 's4q5', type: 'numeric',
      prompt: `A protection CT has ratio 1200/1. What secondary current, in amperes, flows during a 31.5 kA fault, if the CT does not saturate?`,
      answer: 26.25, unit: 'A', tolerance: 0.01,
      solution: `$$I_s = \\frac{31\\,500}{1200} = 26.25\\ \\text{A}$$

The CT must reproduce this current — 26 times its rating — accurately enough for the relay, including the DC offset of the first cycles, without saturating.`,
      hint: `Divide by the ratio.`,
    },
  ],

  problems: [
    {
      id: 's4p1', level: 1,
      statement: `A substation is fed by two independent incoming lines, each unavailable 0.2 % of the time (about 17.5 hours a year). Estimate how many hours a year the substation would lose both supplies, assuming independence. Why is the real figure likely to be higher?`,
      solution: `$$U = 0.002^2 = 4\\times10^{-6}, \\qquad 4\\times10^{-6} \\times 8760 = 0.035\\ \\text{h} \\approx 2\\ \\text{minutes per year}$$

Compared with 17.5 hours for one line, redundancy reduces outage time by a factor of 500.

**Why reality is worse:** the two failures are rarely independent. Both lines may share a corridor, towers, or weather exposure (a storm or ice can take both); a busbar or protection failure in the substation itself is a single point that the line redundancy does not cover; and one line may be out for planned maintenance, during which the substation is not N-1. Reliability studies include common-mode and maintenance outages for this reason.`,
      answer: `About 0.035 h (≈2 minutes) per year if independent; common-mode failures (shared routes, weather, busbar faults) and maintenance outages make the real figure larger.`,
    },
    {
      id: 's4p2', level: 2,
      statement: `A new wind farm will raise the fault current at a 132 kV substation from 28 kA to 34 kA. Its breakers are rated 31.5 kA. Propose two ways of resolving the problem and estimate the reactance of a series reactor in the incoming wind-farm circuit that would bring the fault current back to 31 kA.`,
      solution: `**Options:** (1) replace the switchgear with 40 kA breakers — expensive and slow; (2) split the busbar (open the bus-section breaker) so the wind farm and some infeeds are on separate sections; (3) add a fault-current-limiting series reactor in the wind-farm feeder.

**Reactor sizing.** The wind farm's contribution is $34 - 28 = 6$ kA, and must be reduced to $31 - 28 = 3$ kA. The existing contribution corresponds to an impedance

$$Z_{wf} = \\frac{132\\,000/\\sqrt3}{6000} = 12.7\\ \\Omega$$

To halve the current, double the impedance: add about 12.7 Ω. (Treating impedances as in phase is a slight approximation; wind-farm converters also limit their own current, which reactor sizing studies model in detail.)

At 50 Hz this is $L = 12.7/(2\\pi \\times 50) = 40\\ \\text{mH}$. Its cost: a voltage drop and reactive losses during normal operation — at a wind-farm current of, say, 400 A, it absorbs $3 \\times 400^2 \\times 12.7 = 6.1$ Mvar, which must be compensated.`,
      answer: `Upgrade the switchgear, split the bus, or add a series reactor; about 12.7 Ω (40 mH) in the wind-farm feeder halves its 6 kA contribution, bringing the total to 31 kA, at the cost of a few Mvar of reactive absorption in normal operation.`,
    },
    {
      id: 's4p3', level: 3,
      statement: `A 400 kV transformer has a lightning impulse withstand level of 1425 kV. A surge arrester at its terminals limits the voltage to 850 kV, but is mounted 30 m away along the connecting conductor. A lightning surge with a front steepness of 1000 kV/µs arrives. Wave speed is 300 m/µs. Estimate the voltage at the transformer (an open end for the surge) and the protective margin.`,
      solution: `**Separation effect.** The surge passes the arrester, reaches the transformer (high impedance, approximately an open end) and reflects, doubling; the arrester only "sees" the reflection after the round-trip time:

$$T = \\frac{2 \\times 30}{300} = 0.2\\ \\mu\\text{s}$$

During that time the voltage at the transformer rises above the arrester's clamp by about twice the steepness times the one-way travel time:

$$V_t \\approx V_{arr} + 2S\\frac{\\ell}{v} = 850 + 2 \\times 1000 \\times 0.1 = 1050\\ \\text{kV}$$

**Margin:**

$$\\frac{1425}{1050} = 1.36 \\ (36\\ \\%)$$

Above the 20 % commonly required for lightning (IEC 60071) — acceptable. Had the arrester been 80 m away, $V_t \\approx 850 + 533 = 1383$ kV, a margin of only 3 %. This is why arresters are mounted as close as possible to the equipment they protect.`,
      answer: `About 1050 kV at the transformer (850 kV plus a 200 kV separation rise), a 36 % margin to the 1425 kV withstand; at 80 m separation the margin would vanish.`,
    },
  ],
}
