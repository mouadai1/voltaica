import type { WrittenLesson } from './index'

export const ps09: WrittenLesson = {
  id: 'ps-09',
  sections: [
    {
      stage: 'history',
      title: 'Learning where the current goes',
      blocks: [
        { kind: 'prose', text: `Telegraph engineers in the 1830s and 1840s discovered that they could use the earth itself as a return conductor, halving the wire needed. Power engineers inherited the idea and its puzzles: how much resistance does "the earth" offer, and what happens to people standing on it when current flows through it?

The answers came slowly and partly through accidents. Early distribution systems were often unearthed; a single insulation failure made every exposed metal part live with nothing to trip the supply. Through the early twentieth century, wiring regulations moved towards **earthing** exposed metalwork and arranging for faults to blow a fuse. In the 1910s **Frank Wenner** at the US Bureau of Standards devised the four-electrode method of measuring soil resistivity still used today.

The physiology was studied too. **Charles Dalziel** at Berkeley, from the 1940s to the 1960s, measured the currents people could let go of and the levels that caused ventricular fibrillation, producing the body-current limits behind modern standards (IEC 60479, IEEE 80). The **residual-current device** (RCD), which detects a few milliamperes leaking to earth and disconnects within tens of milliseconds, was developed in the 1950s and 60s and has since prevented a great many electrocutions. Earthing design is where power engineering meets human physiology most directly.` },
      ],
    },
    {
      stage: 'need',
      title: 'Safety, protection and stability of voltage',
      blocks: [
        { kind: 'prose', text: `Earthing — connecting parts of the system to the general mass of the earth — serves several purposes at once:

- **Safety:** keep touch and step voltages on exposed metal and the ground surface below dangerous levels during faults.
- **Protection:** provide a path that makes earth-fault current large enough, or detectable enough, for protection to operate ([[ps-08|protection]]).
- **Voltage reference:** fix the system's potential relative to earth, limiting overvoltages on healthy phases during earth faults and from static or lightning.
- **Lightning:** give surge currents a low-impedance route to earth.
- **Equipment function:** a reference for electronics and a path for filter currents.

The way the supply neutral and the installation's exposed parts are earthed defines the **earthing system**, which determines how faults behave and what protection is needed.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'TN, TT and IT',
      blocks: [
        { kind: 'prose', text: `IEC 60364 names low-voltage earthing systems with two letters. The first describes the supply source's relation to earth: **T** (terre) — directly earthed; **I** — isolated or earthed through a high impedance. The second describes the installation's exposed conductive parts: **T** — earthed by their own local electrode; **N** — connected to the supply's earthed neutral point.

**TN** (TN-S with separate neutral and protective conductors, TN-C combined, TN-C-S combined in the supply and separated in the installation): an earth fault becomes a short circuit through metallic conductors back to the transformer. Fault currents are large; overcurrent devices (fuses, MCBs) disconnect fast. Common in the UK, Germany and many networks.

**TT:** the installation has its own earth electrode, separate from the supply's. Fault current returns through the soil and two electrode resistances — usually too little to trip an MCB. **RCDs** are essential. Common in France, Morocco and much of rural Europe for LV supplies.

**IT:** the source is isolated (or high-impedance earthed). A first earth fault produces only a tiny capacitive current; the system keeps running while an **insulation monitor** raises an alarm. A second fault on another phase becomes a short circuit and must trip. Used in hospitals' operating theatres, mines, ships and continuous processes.

At medium and high voltage, neutrals are **solidly earthed**, **resistance earthed** (limiting earth-fault current to hundreds of amperes), **resonant earthed** (a Petersen coil tuned to cancel the network's capacitive earth-fault current, so arcs self-extinguish), or **isolated**.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Voltage is about differences under your feet',
      blocks: [
        { kind: 'prose', text: `"Earth" is not a single point at zero volts. When current flows into the ground from an electrode, the potential of the soil around it rises, falling off with distance like ripples. A fault current of 4 kA into a substation grid of 0.5 Ω raises the whole grid — and everything bonded to it — 2000 V above remote earth: the **ground potential rise** (GPR).

What harms people is the **difference** across their body:

- **Touch voltage:** between a hand on earthed metal and the feet a metre away.
- **Step voltage:** between two feet a step apart on a potential gradient.
- **Transferred voltage:** a metal fence, pipe or cable carrying the GPR far away, where the local ground is near zero.

A bird on a line is safe because there is no difference across it. Earthing design makes the ground and metalwork rise *together* — equipotential bonding and a mesh grid flatten the surface potential — and adds resistance under the feet (a layer of crushed rock) so that less current flows through a body.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Soil, electrodes and the human body',
      blocks: [
        { kind: 'prose', text: `**Soil resistivity** varies enormously: about 10–100 Ω·m for clay and wet soils, 100–1000 for sand and gravel, thousands for dry rock, and it changes with moisture, temperature (frozen soil is far more resistive) and depth. Wenner's method injects current through two outer electrodes and measures voltage between two inner ones: $\\rho = 2\\pi aV/I$ for spacing $a$.

**Electrode resistance.** Most of an electrode's resistance lies in the soil close to it, where current crowds. A vertical rod has $R = \\frac{\\rho}{2\\pi L}\\left(\\ln\\frac{8L}{d} - 1\\right)$: length matters much more than diameter. Rods closer than about twice their length interfere, so parallel rods give less than the simple parallel combination. A large substation grid has roughly $R \\approx \\rho/(4r) + \\rho/L_{total}$, where $r$ is the equivalent radius of its area.

**Body current.** The body's resistance hand-to-feet is about 1000 Ω (lower when wet). Effects depend on current and duration: around 1 mA perceptible; 10 mA can prevent letting go; 30–50 mA for a second or so can cause ventricular fibrillation; the threshold rises steeply for shorter durations. Hence the **30 mA** RCD rating and the time–voltage curves of IEC 60364 (e.g. 0.4 s disconnection at 230 V in TN final circuits).

**Tolerable voltages** (IEEE 80) rise with surface layer resistivity $\\rho_s$ and fall with fault duration $t$: $E_{touch} = (1000 + 1.5C_s\\rho_s)\\,0.116/\\sqrt t$ for a 50 kg person.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Design relations',
      blocks: [
        { kind: 'equation',
          tex: 'R_{rod} = \\frac{\\rho}{2\\pi L}\\left(\\ln\\frac{8L}{d} - 1\\right)',
          name: 'Resistance of a vertical rod',
          meaning: `Dwight's formula for a rod of length L and diameter d in uniform soil.`,
          symbols: [
            { sym: '\\rho', desc: 'soil resistivity', unit: 'Ω·m' },
            { sym: 'L', desc: 'rod length', unit: 'm' },
          ] },
        { kind: 'equation',
          tex: 'Z_s \\le \\frac{U_0}{I_a} \\quad (\\text{TN}), \\qquad R_A \\le \\frac{50\\ \\text{V}}{I_{\\Delta n}} \\quad (\\text{TT})',
          name: 'Automatic disconnection (IEC 60364)',
          meaning: `TN: the earth-fault loop impedance must let enough current flow to operate the device within the required time. TT: the installation electrode must keep touch voltage below 50 V when the RCD's rated residual current flows.`,
          symbols: [
            { sym: 'Z_s', desc: 'earth-fault loop impedance', unit: 'Ω' },
            { sym: 'I_a', desc: 'current causing disconnection in the required time', unit: 'A' },
            { sym: 'I_{\\Delta n}', desc: 'RCD rated residual current', unit: 'A' },
          ] },
        { kind: 'equation',
          tex: '\\text{GPR} = I_g\\,R_g, \\qquad E_{touch,50} = \\left(1000 + 1.5C_s\\rho_s\\right)\\frac{0.116}{\\sqrt{t}}',
          name: 'Ground potential rise and tolerable touch voltage (IEEE 80)',
          meaning: `$I_g$ is the part of the fault current flowing into the grid. The design must keep actual touch and step voltages below the tolerable values.`,
          symbols: [{ sym: 'C_s', desc: 'surface layer derating factor', unit: '—' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A house on a TT supply',
      blocks: [
        { kind: 'example',
          title: 'Why TT installations need RCDs',
          given: `A 230 V TT installation with a 3 m, 16 mm rod in soil of 100 Ω·m. The supply transformer's neutral electrode is 10 Ω. A live conductor touches a washing machine's metal case. The circuit has a 16 A type B MCB (instantaneous trip at 5 × 16 = 80 A).`,
          find: `The rod's resistance, the fault current, the touch voltage on the case, and whether the MCB trips.`,
          steps: [
            { text: `**Rod resistance:**`, tex: 'R_A = \\frac{100}{2\\pi \\times 3}\\left(\\ln\\frac{24}{0.016} - 1\\right) = 5.31 \\times 6.31 = 33.5\\ \\Omega' },
            { text: `**Fault current** through both electrodes (conductor impedances negligible):`, tex: 'I_f = \\frac{230}{33.5 + 10} = 5.3\\ \\text{A}' },
            { text: `**Touch voltage** on the case relative to local earth:`, tex: 'U_t = I_fR_A = 5.3 \\times 33.5 = 177\\ \\text{V}' },
          ],
          answer: `The rod is 33.5 Ω; only 5.3 A flows — far below the 80 A needed to trip the MCB instantly, and below its 16 A rating, so it never trips. The case sits at 177 V indefinitely: lethal. A 30 mA RCD trips at once; with it, the rod would need only $R_A \\le 50/0.03 = 1667\\ \\Omega$.`,
          check: `In a TN system the same fault would return through copper with a loop impedance below 1 Ω, drawing hundreds of amperes and tripping the MCB in milliseconds. TT installations depend on RCDs because earth electrodes cannot achieve the low resistance needed for overcurrent devices. Two rods several metres apart would halve $R_A$ — still nowhere near enough without an RCD.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where earthing is designed',
      blocks: [
        { kind: 'prose', text: `**Buildings:** earthing system choice, main earthing terminal, protective conductors, equipotential bonding of water and gas pipes, RCDs on socket circuits and bathrooms.

**Substations:** buried copper grids, rods, crushed-rock surfacing, bonding of all metalwork, fence earthing, GPR and transferred-voltage studies ([[ps-04|substations]]).

**Transmission towers:** footing resistance below about 10–20 Ω to limit lightning back-flashovers; overhead earth wires shield phases and carry part of the fault current back.

**Railways:** AC electrified lines return current through the rails, raising rail-to-earth voltages; bonding, return conductors and booster or autotransformers keep them within limits — a central safety concern on high-speed lines.

**Photovoltaic plants and data centres:** earthing of frames and structures, functional earths, and lightning protection.

**Telecommunications and electronics:** signal reference grids, avoiding earth loops.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing and verifying earthing',
      blocks: [
        { kind: 'prose', text: `**Measure the soil** at several spacings to find layered structure; model it rather than assuming uniform soil.

**Design for the worst season** — dry summer or frozen winter.

**Use the right current.** Only part of a fault current flows into the grid; the rest returns through overhead earth wires and cable sheaths. Split factors can reduce the design current several-fold.

**Bond everything** within reach of each other, and check what metallic paths might transfer voltage outside.

**Verify.** Measure electrode resistance after installation (fall-of-potential method), measure loop impedances and test RCDs in buildings, and inspect periodically — corrosion and theft of copper are real problems.

**Coordinate with protection.** Fault clearing time sets tolerable voltages; faster protection allows a cheaper grid.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What is uncertain',
      blocks: [
        { kind: 'prose', text: `**Soil is heterogeneous** and changes with weather; designs carry margins.

**Body models are statistical.** Standard thresholds are based on limited experimental data and conservative assumptions about weight, path and contact.

**High frequency behaves differently.** Lightning currents rise in microseconds; long earth conductors have inductance, so only the nearby part of a grid is effective for surges.

**RCDs can be defeated** by DC leakage from some electronics (type A RCDs can be blinded; type B handles smooth DC), and nuisance tripping from many small leakages tempts people to remove them.

**PEN conductor breaks** in TN-C-S systems can raise all exposed metalwork to dangerous voltages — a known hazard, especially at EV chargers outdoors.` },
      ],
    },
  ],

  quiz: [
    {
      id: 's9q1', type: 'mcq',
      prompt: `In a TT system, why are residual-current devices essential?`,
      choices: [
        { text: `Because earth-fault current flows through two electrode resistances and is usually too small to operate fuses or MCBs`, correct: true, why: 'Correct.' },
        { text: `Because TT systems have no neutral`, why: 'They have a neutral; the exposed parts are earthed locally.' },
        { text: `Because RCDs are cheaper`, why: 'Cost is not the reason.' },
        { text: `Because MCBs do not work at 230 V`, why: 'They do; the current is the problem.' },
      ],
      solution: `In TT, the fault path includes the installation's earth electrode and the supply neutral's electrode, typically tens of ohms together. The resulting few amperes cannot trip overcurrent devices quickly, while the touch voltage can be well over 50 V. An RCD detects the imbalance between line and neutral currents and trips at 30 mA or so.`,
    },
    {
      id: 's9q2', type: 'numeric',
      prompt: `A substation grid of 0.75 Ω receives 4 kA of earth-fault current. What is its ground potential rise, in volts?`,
      answer: 3000, unit: 'V', tolerance: 0.01,
      solution: `$$\\text{GPR} = I_gR_g = 4000 \\times 0.75 = 3000\\ \\text{V}$$`,
      hint: `GPR = current into the grid × grid resistance.`,
    },
    {
      id: 's9q3', type: 'numeric',
      prompt: `In a TN system at 230 V, a type B 16 A MCB trips instantaneously at 5 × its rating. What is the maximum earth-fault loop impedance, in ohms, for it to trip instantaneously?`,
      answer: 2.875, unit: 'Ω', tolerance: 0.01,
      solution: `$$Z_s \\le \\frac{U_0}{I_a} = \\frac{230}{5 \\times 16} = \\frac{230}{80} = 2.875\\ \\Omega$$

(Some national rules apply a voltage factor of 0.95 and temperature correction, giving lower values.)`,
      hint: `$Z_s \\le U_0/I_a$.`,
    },
    {
      id: 's9q4', type: 'mcq',
      prompt: `What does the first letter of a system's code (T or I) describe?`,
      choices: [
        { text: `How the supply source is related to earth`, correct: true, why: 'Correct: T directly earthed, I isolated or impedance-earthed.' },
        { text: `How exposed parts in the installation are earthed`, why: 'That is the second letter.' },
        { text: `The type of RCD`, why: 'RCD types are separate.' },
        { text: `The voltage level`, why: 'The code is about earthing arrangements.' },
      ],
      solution: `IEC 60364: first letter — the source (T: one point directly earthed; I: all live parts isolated from earth or one point earthed through an impedance). Second letter — the installation's exposed conductive parts (T: earthed independently; N: connected to the source's earthed point).`,
    },
    {
      id: 's9q5', type: 'mcq',
      prompt: `Why is a layer of crushed rock spread over substation yards?`,
      choices: [
        { text: `Its high resistivity adds resistance in series with a person's feet, reducing body current for a given touch or step voltage`, correct: true, why: 'Correct; it raises the tolerable voltages.' },
        { text: `To reduce the grid's resistance`, why: 'It does not change the grid resistance.' },
        { text: `For drainage only`, why: 'It helps drainage, but its safety role is the high resistivity.' },
        { text: `To absorb lightning`, why: 'Lightning is handled by shielding and arresters.' },
      ],
      solution: `Crushed rock of a few thousand ohm-metres under the feet adds contact resistance. In the IEEE 80 formula, raising $\\rho_s$ from about 100 to 3000 Ω·m increases the tolerable touch voltage for a 0.5 s fault from about 190 V to about 680 V.`,
    },
  ],

  problems: [
    {
      id: 's9p1', level: 1,
      statement: `Using the IEEE 80 formula for a 50 kg person, find the tolerable touch voltage for a fault cleared in 0.5 s, (a) on natural soil of 100 Ω·m (take $C_s = 1$), and (b) on a crushed-rock layer of 3000 Ω·m (take $C_s = 0.7$).`,
      solution: `$$\\frac{0.116}{\\sqrt{0.5}} = 0.164$$

(a) $E = (1000 + 1.5 \\times 1 \\times 100) \\times 0.164 = 1150 \\times 0.164 = 189\\ \\text{V}$

(b) $E = (1000 + 1.5 \\times 0.7 \\times 3000) \\times 0.164 = 4150 \\times 0.164 = 681\\ \\text{V}$

The surface layer more than triples the tolerable voltage — usually far cheaper than lowering the grid's GPR by the same factor.`,
      answer: `(a) about 189 V; (b) about 681 V.`,
    },
    {
      id: 's9p2', level: 2,
      statement: `A substation occupies a 60 m × 60 m site in 100 Ω·m soil, with 1000 m of buried grid conductor. Estimate the grid resistance with the simplified formula $R \\approx \\rho/(4r) + \\rho/L$, the GPR for 4 kA into the grid, and comment against the tolerable touch voltage from the previous problem.`,
      solution: `**Equivalent radius:** $r = \\sqrt{3600/\\pi} = 33.9\\ \\text{m}$.

$$R \\approx \\frac{100}{4 \\times 33.9} + \\frac{100}{1000} = 0.738 + 0.100 = 0.84\\ \\Omega$$

**GPR:** $4000 \\times 0.84 = 3.35\\ \\text{kV}$.

**Comment.** A GPR of 3.35 kV does not itself mean danger: touch voltage is the difference between equipment (at GPR) and the ground surface nearby, which is held up by the mesh — typically a touch voltage of 10–30 % of GPR inside a well-meshed grid, i.e. a few hundred volts to 1 kV. Against 681 V tolerable with crushed rock, a fine mesh in high-traffic areas may be needed; detailed computation (IEEE 80 mesh equations or software) decides. The fence, if bonded to the grid, needs particular care because the soil outside it is lower in potential.`,
      answer: `R ≈ 0.84 Ω; GPR ≈ 3.35 kV. Touch voltages inside a meshed grid are a fraction of GPR and must be checked in detail against ≈680 V.`,
    },
    {
      id: 's9p3', level: 3,
      statement: `An 11 kV resonant-earthed (Petersen coil) network has a total phase-to-earth capacitance of 10 µF per phase. Find the capacitive earth-fault current with an isolated neutral, the coil inductance that tunes it out, and explain the advantage and the residual risk.`,
      solution: `**Capacitive earth-fault current** (isolated neutral, bolted fault on one phase): the two healthy phases rise to line voltage relative to earth and their capacitive currents add to

$$I_C = 3\\omega C\\frac{V_{LL}}{\\sqrt3} = 3 \\times 314.16 \\times 10\\times10^{-6} \\times 6351 = 59.9\\ \\text{A}$$

**Coil for resonance:** its inductive current must equal $I_C$ at phase voltage:

$$X_L = \\frac{6351}{59.9} = 106\\ \\Omega, \\qquad L = \\frac{106}{314.16} = 0.337\\ \\text{H}$$

(Equivalently $L = 1/(3\\omega^2C)$.)

**Advantage.** The fault current reduces to a small resistive residual (a few amperes), too small to sustain an arc: most transient earth faults on overhead lines self-extinguish without any trip, greatly reducing interruptions. Many European distribution networks run this way.

**Residual risk.** The healthy phases sit at line voltage to earth for the fault's duration, stressing insulation and sometimes causing a second fault (cross-country fault). Permanent faults must still be located — difficult with such small currents, needing sensitive directional or transient-based relays. And detuning as the network changes must be tracked by an adjustable coil.`,
      answer: `About 60 A capacitive; a coil of ≈0.34 H (106 Ω) tunes it out, letting arcs self-extinguish, at the cost of full line-to-earth voltage on healthy phases and harder fault location.`,
    },
  ],
}
