import type { WrittenLesson } from './index'

export const pe08: WrittenLesson = {
  id: 'pe-08',
  sections: [
    {
      stage: 'history',
      title: 'More levels, from Tokyo to the seabed',
      blocks: [
        { kind: 'prose', text: `The three-phase two-level bridge — six switches, three legs — was the obvious extension of the single-phase H-bridge ([[pe-06|inverters]]) and became the universal low-voltage drive and grid inverter. Its limit appeared at medium voltage: every switch has to block the whole DC link and switch it in one step.

In 1981 **Akira Nabae**, **Isao Takahashi** and **Hirofumi Akagi** in Japan published the **neutral-point-clamped (NPC)** inverter. Two switches in series per half-leg, with diodes clamping their junction to the midpoint of a split DC link, gave each leg three output levels — $+V_{dc}/2$, $0$, $-V_{dc}/2$ — with each device blocking only half the link. It became the standard topology of medium-voltage drives and, later, of efficient solar inverters.

Others followed. In 1992 **Thierry Meynard** and **Henri Foch** proposed the **flying-capacitor** converter. In the 1990s the **cascaded H-bridge** — several low-voltage H-bridges in series per phase, each with its own isolated DC supply from a multi-winding transformer — was developed commercially for medium-voltage drives, notably by **Peter Hammond** at Robicon.

The breakthrough for transmission came in 2003, when **Rainer Marquardt** and **Anton Lesnicar** at the Bundeswehr University Munich described the **modular multilevel converter (MMC)**: hundreds of identical submodules, each a capacitor and a half-bridge, stacked in each arm. It scaled to hundreds of kilovolts, produced an almost perfect sine with a tiny switching frequency per device, and needed no large filters. In 2010 the Trans Bay Cable in San Francisco became the first commercial HVDC link using an MMC. Nearly every new voltage-source HVDC link and offshore wind connection since uses one.` },
      ],
    },
    {
      stage: 'need',
      title: 'Three phases, and voltages no single switch can block',
      blocks: [
        { kind: 'prose', text: `Motors and the grid are three-phase. A three-phase inverter supplies balanced power whose instantaneous total is constant — no 100 Hz pulsation on the DC link, unlike single phase ([[pe-06|single-phase power ripple]]) — with only three legs.

At low voltage (up to about 690 V) the two-level three-phase bridge does this with 1200 V or 1700 V IGBTs or SiC MOSFETs. But industry runs large motors at 3.3, 6.6 or 11 kV, and transmission works at hundreds of kilovolts. The largest commercial IGBTs block about 6.5 kV. A two-level converter at those voltages would need many devices in series switching in perfect unison — difficult — and would apply enormous voltage steps to the load.

**Multilevel converters** solve both problems: they divide the voltage among devices *structurally*, and they build the output from many small steps instead of one large one.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Building a sine from steps',
      blocks: [
        { kind: 'prose', text: `**The two-level three-phase bridge.** Three legs, each switching its phase between $+V_{dc}$ and $0$. Line-to-line voltages take three levels ($+V_{dc}$, $0$, $-V_{dc}$); phase-to-neutral voltages take five. Modulated as in [[pe-07|PWM strategies]].

**Neutral-point clamped (three-level).** Each leg has four switches in series and two clamp diodes to the DC midpoint. The leg can output $+V_{dc}/2$ (top two on), $0$ (middle two on, through a clamp diode), or $-V_{dc}/2$ (bottom two on). Each switch blocks $V_{dc}/2$. Each transition is half as large; the line voltage has five levels; harmonic content at a given switching frequency falls substantially.

**Cascaded H-bridge.** Each phase is a string of $N$ H-bridges in series, each fed by its own isolated DC source. Each bridge contributes $+V_{cell}$, $0$ or $-V_{cell}$; the string produces $2N + 1$ levels. Phase-shifting the carriers of the cells makes the combined output switch at $2N$ times each device's frequency. Its isolated supplies come from a transformer with many secondaries, phase-shifted to give a very clean input current too.

**Modular multilevel.** Each phase has an upper and a lower **arm**, each a stack of submodules. A submodule is a half-bridge with a capacitor: it either inserts its capacitor voltage into the arm or bypasses it. Inserting more submodules in the upper arm and fewer in the lower moves the phase output up the DC link in small steps. With hundreds of submodules, the output is a staircase of hundreds of steps — almost a sine with no filter — and each device switches only a few times per cycle. It needs no isolated sources, only capacitor-voltage balancing.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A staircase instead of a cliff',
      blocks: [
        { kind: 'prose', text: `A two-level converter approximates a sine wave by jumping between a cliff top and a valley floor, many times a second, relying on the load's inductance to average the jumps.

A multilevel converter builds a staircase. With three levels, it can stand on a middle step; with eleven, it can almost trace the curve; with four hundred (an MMC for HVDC), the staircase is the curve.

Three things improve together. **Each step is smaller**, so the voltage stress per device and the $dv/dt$ on the load fall. **The error between the staircase and the sine is smaller**, so the harmonics fall even at a low switching frequency. And **each switch moves less often**, so switching losses fall.

The price is parts: more switches, more gate drivers, more capacitors or isolated supplies, and a controller that keeps every capacitor or every cell in balance.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Balancing, losses and common mode',
      blocks: [
        { kind: 'prose', text: `**Neutral-point balance (NPC).** When a leg outputs zero, its phase current flows into or out of the DC midpoint. Over a cycle this averages to zero only if the modulation is symmetric and the load balanced; otherwise the two capacitors' voltages drift apart, distorting the output and overstressing devices. The redundant switching states of three-level space vectors (several states give the same line voltages but opposite midpoint currents) are chosen continuously to hold the balance.

**Loss distribution (NPC).** The inner and outer switches carry different currents and switch at different times, so they heat unequally. The **active NPC** (ANPC), with active switches replacing the clamp diodes, lets the controller choose paths to share losses.

**Cell power (cascaded H-bridge).** Each cell's isolated DC supply must provide that cell's share of the power. A standard CHB cannot return power to the grid unless every cell has an active front end.

**Submodule capacitors (MMC).** Each arm current contains a DC part, a fundamental and a second-harmonic **circulating current**. The capacitors charge and discharge every cycle, so they must be large (tens of millijoules per kVA of converter rating), and their voltages must be sorted and balanced continuously: at each instant, the controller inserts the least-charged submodules when the arm current charges them and the most-charged when it discharges them.

**Common-mode and dv/dt.** Smaller steps mean smaller common-mode voltage jumps and gentler $dv/dt$ at the motor: medium-voltage multilevel drives can often use standard motors without special insulation or filters, which a two-level drive at those voltages could not.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Levels and device stress',
      blocks: [
        { kind: 'equation',
          tex: 'V_{LL,rms,max} = \\frac{V_{dc}}{\\sqrt2} \\quad (\\text{three-phase, SVPWM})',
          name: 'DC link needed for a given AC voltage',
          meaning: `The same linear limit applies to two-level and NPC converters ([[pe-07|modulation]]). Hence $V_{dc} \\ge \\sqrt2\\,V_{LL,rms}$ plus margin for regulation and control.`,
          symbols: [] },
        { kind: 'equation',
          tex: 'V_{device} = \\frac{V_{dc}}{m - 1} \\quad (m\\text{-level diode-clamped}), \\qquad V_{device} = V_{cell} \\quad (\\text{CHB, MMC})',
          name: 'Device blocking voltage',
          meaning: `Multilevel topologies divide the DC link among devices: an NPC (m = 3) halves it.`,
          symbols: [{ sym: 'm', desc: 'number of levels per leg', unit: '' }] },
        { kind: 'equation',
          tex: 'm_{phase} = 2N + 1, \\qquad m_{line} = 4N + 1, \\qquad f_{eff} = 2N f_{sw}',
          name: 'Cascaded H-bridge with N cells per phase',
          meaning: `Number of phase and line voltage levels, and the effective switching frequency seen at the output with phase-shifted carriers.`,
          symbols: [
            { sym: 'N', desc: 'cells per phase', unit: '' },
            { sym: 'f_{sw}', desc: 'device switching frequency', unit: 'Hz' },
          ] },
        { kind: 'equation',
          tex: 'N_{SM} \\approx \\frac{V_{dc}}{V_{SM}} \\quad \\text{per arm (MMC)}',
          name: 'MMC submodules per arm',
          meaning: `Each arm must be able to insert the full DC-link voltage, so its submodule count is the link voltage divided by the submodule capacitor voltage (plus redundancy).`,
          symbols: [{ sym: 'V_{SM}', desc: 'submodule capacitor voltage', unit: 'V' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A 6.6 kV drive and an HVDC terminal',
      blocks: [
        { kind: 'example',
          title: 'Choosing a topology by device ratings',
          given: `(a) A motor drive must produce 6.6 kV line-to-line. (b) A cascaded H-bridge alternative with five cells per phase. (c) An MMC HVDC terminal at ±320 kV (640 kV pole-to-pole) with submodules held at 1.6 kV.`,
          find: `(a) The minimum DC link and the voltage each NPC switch must block. (b) Each cell's minimum DC voltage and the number of levels. (c) Submodules per arm.`,
          steps: [
            { text: `**(a) DC link** for 6.6 kV with SVPWM:`, tex: 'V_{dc} \\ge \\sqrt2 \\times 6600 = 9.33\\ \\text{kV}' },
            { text: `**NPC device voltage:**`, tex: 'V_{device} = \\frac{9.33}{2} = 4.67\\ \\text{kV} \\;\\Rightarrow\\; 6.5\\ \\text{kV IGBTs}' },
            { text: `**(b) Phase peak** and cell voltage:`, tex: 'V_{ph,pk} = \\frac{6600\\sqrt2}{\\sqrt3} = 5.39\\ \\text{kV}, \\qquad V_{cell} \\ge \\frac{5.39}{5} = 1.08\\ \\text{kV}' },
            { text: `**Levels:**`, tex: 'm_{phase} = 11, \\qquad m_{line} = 21' },
            { text: `**(c) MMC:**`, tex: 'N_{SM} = \\frac{640\\ \\text{kV}}{1.6\\ \\text{kV}} = 400 \\text{ per arm}, \\quad 2400 \\text{ in six arms}' },
          ],
          answer: `(a) At least 9.3 kV of DC link; NPC devices block 4.7 kV, so 6.5 kV IGBTs. (b) Cells of about 1.1 kV (1700 V devices, with margin) give 11 phase levels and 21 line levels. (c) 400 submodules per arm, 2400 in the converter — each switching only a few times per cycle.`,
          check: `Both medium-voltage topologies avoid series-connecting devices. The NPC uses few, high-voltage devices and a simple transformer; the CHB uses many low-voltage devices, an elaborate multi-winding transformer, and gets a much cleaner output and input. The MMC's 400 levels make the output nearly sinusoidal without any AC filter — impossible at 320 kV any other way.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where each topology is used',
      blocks: [
        { kind: 'prose', text: `**Two-level three-phase:** low-voltage industrial drives, EV traction, PV and battery inverters, UPSs, active front ends — the overwhelming majority of inverters by number.

**Three-level NPC/ANPC and T-type:** medium-voltage drives (2.3–6.6 kV), and increasingly 1000–1500 V solar and storage inverters, where the lower switching loss and smaller filter pay for the extra devices.

**Cascaded H-bridge:** medium-voltage drives for pumps, fans and compressors up to tens of megawatts; STATCOMs for reactive power compensation (each cell needs only a capacitor, since a STATCOM exchanges no real power).

**Modular multilevel converter:** VSC-HVDC links, offshore wind connections, grid interconnectors, large STATCOMs, and railway power supplies ([[ps-01|grid structure]]).

**Flying capacitor:** niche medium-voltage applications and, at low voltage, multilevel DC–DC converters in phones and data centres.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing three-phase converters',
      blocks: [
        { kind: 'prose', text: `**DC link with margin.** Above the $\\sqrt2V_{LL}$ minimum, allow for grid overvoltage (often +10 %), control headroom and the voltage drop across filter inductors.

**Balance actively.** NPC midpoint, MMC submodule and CHB cell balancing are control functions that must work under all loads, including unbalanced faults.

**Use redundancy.** Large converters carry spare cells or submodules with bypass switches, so a failed module is shorted out and the converter continues running — essential for HVDC availability.

**Design the transformer with the converter.** CHB drives use phase-shifting multi-winding transformers that cancel input harmonics (18-, 30-, even 54-pulse); two-level drives connect directly with an input reactor.

**Mind the stray inductance of every commutation loop**, which in NPC converters includes paths through four devices; laminated busbars are essential.

**Plan cooling for unequal losses.** Inner and outer devices, clamps and submodules heat differently.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'The price of levels',
      blocks: [
        { kind: 'prose', text: `**Component count.** More switches, drivers, capacitors and sensors; more potential failure points, offset by redundancy.

**Control complexity.** Balancing, redundant state selection and circulating-current control add layers to the controller.

**Capacitor energy.** MMC submodule capacitors are large and dominate the converter's volume and cost; CHB cells need large DC capacitors too.

**Unequal loss distribution** (NPC) limits output at some operating points, particularly low speed with high torque.

**Cost at low voltage.** Below about 1 kV, the two-level bridge with modern devices is usually cheapest; multilevel topologies win only where their efficiency or filter savings repay the extra parts.

**Fault behaviour.** A DC-side short circuit in a half-bridge MMC or two-level VSC cannot be blocked by the converter: the antiparallel diodes feed it from the AC side. HVDC grids therefore need DC breakers or full-bridge submodules, which can insert negative voltage and block faults — at the cost of double the semiconductors.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'p8q1', type: 'numeric',
      prompt: `What minimum DC-link voltage, in kV, does a three-phase converter need to produce 11 kV line-to-line in the linear range with space-vector modulation?`,
      answer: 15.56, unit: 'kV', tolerance: 0.01,
      solution: `$$V_{dc} \\ge \\sqrt2 \\times 11 = 15.56\\ \\text{kV}$$`,
      hint: `$V_{LL,rms,max} = V_{dc}/\\sqrt2$.`,
    },
    {
      id: 'p8q2', type: 'mcq',
      prompt: `Why does a three-level NPC converter allow lower-voltage devices than a two-level converter on the same DC link?`,
      choices: [
        { text: `Because it uses half the DC link voltage`, why: 'It uses the whole link; each device blocks half of it.' },
        { text: `Because each leg has two switches in series per half, with clamp diodes fixing their junction to the DC midpoint, so each switch blocks only half the link`, correct: true, why: 'Correct. The clamping structure guarantees the voltage division.' },
        { text: `Because its switches are made of silicon carbide`, why: 'Device material is independent of topology.' },
        { text: `Because it switches less often`, why: 'Switching frequency does not change blocking voltage.' },
      ],
      solution: `In an NPC leg, the clamp diodes connect the midpoints of each half-leg to the DC neutral. Whatever the switch state, no single switch is ever exposed to more than $V_{dc}/2$. Series-connected devices in a two-level converter would also share the voltage — but only if their switching and leakage were perfectly matched; the NPC enforces the sharing structurally.`,
    },
    {
      id: 'p8q3', type: 'numeric',
      prompt: `A cascaded H-bridge converter has 4 cells per phase. How many voltage levels does its line-to-line voltage have?`,
      answer: 17, unit: 'levels', tolerance: 0.001,
      solution: `Each phase has $2N + 1 = 9$ levels. Line-to-line voltages, as differences of two phases, have $4N + 1 = 17$ levels.`,
      hint: `$m_{line} = 4N + 1$.`,
    },
    {
      id: 'p8q4', type: 'mcq',
      prompt: `Why did the modular multilevel converter (MMC) become the standard for voltage-source HVDC?`,
      choices: [
        { text: `It uses thyristors, which are cheap`, why: 'MMCs use IGBTs; thyristor HVDC is the older line-commutated technology.' },
        { text: `Hundreds of identical submodules per arm produce an almost sinusoidal output with very low switching frequency per device, need no AC filters, and scale to hundreds of kilovolts without series-connecting devices that switch simultaneously`, correct: true, why: 'Correct. Modularity, scalability, low losses and near-perfect waveforms together.' },
        { text: `It needs no capacitors`, why: 'It needs many: every submodule has one.' },
        { text: `It can block DC faults in its basic half-bridge form`, why: 'Half-bridge MMCs cannot block DC faults; full-bridge versions can.' },
      ],
      solution: `Earlier VSC-HVDC converters were two- or three-level, with long strings of series IGBTs switching together at kilohertz, large AC filters and high losses. The MMC replaced simultaneous switching with sequential insertion of many small submodules: the output becomes a fine staircase, each device switches only a little, losses approach those of thyristor HVDC, and the design scales by adding identical modules. Redundant submodules give high availability.`,
    },
    {
      id: 'p8q5', type: 'mcq',
      prompt: `Which team published the neutral-point-clamped inverter in 1981?`,
      choices: [
        { text: `Marquardt and Lesnicar`, why: 'They proposed the MMC in 2003.' },
        { text: `Nabae, Takahashi and Akagi`, correct: true, why: 'Correct. Their 1981 paper introduced the NPC PWM inverter.' },
        { text: `Meynard and Foch`, why: 'They proposed the flying-capacitor converter in 1992.' },
        { text: `Schönung and Stemmler`, why: 'They described carrier-based sinusoidal PWM in 1964.' },
      ],
      solution: `Akira Nabae, Isao Takahashi and Hirofumi Akagi's "A new neutral-point-clamped PWM inverter" (IEEE Transactions on Industry Applications, 1981) introduced the three-level diode-clamped topology, which became the workhorse of medium-voltage drives.`,
    },
  ],

  problems: [
    {
      id: 'p8p1', level: 1,
      statement: `A two-level 690 V drive and a three-level NPC drive both have a DC link of 1050 V and switch their devices at 4 kHz. Compare the voltage step at each transition, the device blocking voltage, and the $dv/dt$ if each transition takes 200 ns.`,
      solution: `**Two-level:** each transition is the full link, 1050 V; devices block 1050 V (1700 V class needed); $dv/dt = 1050/200\\ \\text{ns} = 5.25\\ \\text{kV}/\\mu\\text{s}$.

**Three-level NPC:** each transition is $V_{dc}/2 = 525\\ \\text{V}$; devices block 525 V (so 1200 V, or even 650 V with careful design); $dv/dt = 2.6\\ \\text{kV}/\\mu\\text{s}$.

The NPC halves both the stress on the motor insulation and the step that excites cable reflections, and its harmonic ripple at the same 4 kHz is substantially lower — at the cost of twice as many switches and the midpoint balancing problem.`,
      answer: `Two-level: 1050 V steps, 1050 V blocking, 5.3 kV/µs. NPC: 525 V steps, 525 V blocking, 2.6 kV/µs.`,
    },
    {
      id: 'p8p2', level: 2,
      statement: `A cascaded H-bridge drive with 5 cells per phase switches each device at 600 Hz with phase-shifted carriers. What is the effective switching frequency at the output? If a two-level converter needed 6 kHz to achieve similar ripple, compare the switching losses, assuming each transition costs the same energy per kV switched.`,
      solution: `**Effective frequency:** $2Nf_{sw} = 2 \\times 5 \\times 600 = 6\\ \\text{kHz}$.

**Switching energy.** Per output cycle, each CHB device switches its cell voltage (about 1.1 kV) at 600 Hz; the two-level converter's devices switch the whole link (about 9.3 kV, in series strings) at 6 kHz.

Loss scales roughly with (voltage switched) × (number of transitions per second):

- CHB: $1.1\\ \\text{kV} \\times 600\\ \\text{Hz}$ per device, and there are $N = 5$ cells (each a full bridge) per phase.
- Two-level: $9.3\\ \\text{kV} \\times 6000\\ \\text{Hz}$ per leg.

Per phase: CHB $\\approx 5 \\times 1.1 \\times 600 = 3300$; two-level $\\approx 9.3 \\times 6000 = 55\\,800$ (in units of kV·Hz).

The CHB's switching loss is roughly **seventeen times smaller** for the same output ripple frequency. That is the essential economics of multilevel conversion at medium voltage: the output sees the sum of many small, staggered transitions, while each device does very little work.`,
      answer: `6 kHz effective. Switching loss per phase scales as roughly 3300 vs 55 800 kV·Hz — the CHB's is about seventeen times smaller for the same output ripple frequency.`,
    },
    {
      id: 'p8p3', level: 3,
      statement: `In a 1000 MVA MMC with 400 submodules per arm at 1.6 kV, each arm's capacitors exchange an energy swing of about 2.3 MJ every cycle (the arm current and arm voltage are not in phase, so energy flows in and out). If each submodule's voltage ripple must stay within ±10 %, estimate the capacitance per submodule, the total stored energy and the stored energy per MVA. Why are MMCs physically so large?`,
      solution: `**Swing per submodule:** $2.3\\ \\text{MJ}/400 = 5.8\\ \\text{kJ}$.

For a capacitor at $V_0$ with ripple $\\pm\\varepsilon V_0$, the energy swing is $\\tfrac12C[(1 + \\varepsilon)^2 - (1 - \\varepsilon)^2]V_0^2 = 2\\varepsilon CV_0^2$:

$$C = \\frac{5800}{2 \\times 0.1 \\times 1600^2} = \\frac{5800}{512\\,000} = 11\\ \\text{mF}$$

**Stored energy per submodule:**

$$\\tfrac12 \\times 0.011 \\times 1600^2 = 14\\ \\text{kJ}$$

**Total:** six arms of 400 submodules: $2400 \\times 14\\ \\text{kJ} = 34\\ \\text{MJ}$, i.e. **about 34 kJ per MVA** — in line with the 30–40 kJ/MVA typical of real MMC designs.

**Why MMC halls are enormous.** Each of the 2400 submodules carries an 11 mF, 1.6 kV capacitor bank — a large film-capacitor block — plus its switches, gate driver, bypass switch, power supply and cooling, and all of them must be insulated from each other and from earth for hundreds of kilovolts. Capacitors and insulation distances, not semiconductors, fill the valve halls: buildings the size of a cathedral for a gigawatt converter. The capacitors are unavoidable, because the MMC builds its output voltage from stored charge, cycle by cycle, and must ride through the energy swing between its upper and lower arms.`,
      answer: `About 11 mF per submodule (≈14 kJ each); roughly 34 MJ in total, about 34 kJ/MVA. Capacitors and insulation, not switches, dominate MMC size.`,
    },
  ],
}
