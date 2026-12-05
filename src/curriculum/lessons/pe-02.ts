import type { WrittenLesson } from './index'

export const pe02: WrittenLesson = {
  id: 'pe-02',
  sections: [
    {
      stage: 'history',
      title: 'From arcs in mercury to valves of silicon',
      blocks: [
        { kind: 'prose', text: `Industry needed large DC currents long before electronics: for electrolysis of aluminium and chlorine, for electric railways, and for DC motors in mills. At first the only way to get DC from an AC network was a **motor–generator set** or a **rotary converter** — rotating machines that were heavy, noisy and needed constant maintenance.

The **mercury-arc rectifier** (Cooper Hewitt, 1902) replaced them. Large steel-tank versions with six or twelve anodes rectified thousands of amperes for tramways and electrochemical plants from the 1910s onward, and with control grids added they could delay the start of conduction in each cycle and so *control* the DC voltage. The theory of these controlled multi-phase rectifiers — firing angle, commutation overlap, harmonic currents — was worked out in the 1920s and 1930s and applies unchanged to modern thyristor bridges.

The silicon diode and, from 1957, the **thyristor** ([[pe-01|switching]]) made the same circuits compact, efficient and maintenance-free. Thyristor bridges took over DC motor drives in the 1960s, and in 1970 the HVDC link between Sweden and Gotland was upgraded with thyristor valves, the first in commercial HVDC service. Many of today's largest converters — multi-gigawatt line-commutated HVDC stations — are still thyristor bridges.` },
      ],
    },
    {
      stage: 'need',
      title: 'Getting DC from the grid',
      blocks: [
        { kind: 'prose', text: `Nearly every electronic load, every battery and every variable-speed drive begins with a rectifier: the grid supplies AC, the load needs DC.

The simplest rectifiers use diodes, and their output voltage is fixed by the supply. Many applications need more: a DC motor drive must vary its armature voltage ([[mach-05|DC machines]]); an electrolyser must regulate its current; an HVDC terminal must control the power it transmits and even reverse its direction. **Controlled rectifiers** use thyristors to choose when each device starts conducting, and so set the average output.

Rectifiers also matter for what they do to the grid. They do not draw sinusoidal current: they draw pulses or blocks, rich in harmonics, and controlled rectifiers draw it lagging. Understanding the input current is as important as understanding the output voltage.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Whichever is highest, conducts',
      blocks: [
        { kind: 'prose', text: `**The diode bridge.** In a single-phase bridge, four diodes connect the load to whichever supply terminal is more positive at the top and whichever is more negative at the bottom. The load sees $|v_s|$: both half-cycles, folded upward. In a **three-phase six-pulse bridge**, three diodes on the top rail connect the load's positive end to whichever phase is most positive; three on the bottom connect its negative end to whichever is most negative. The output is the highest line-to-line voltage at each instant: six humps per cycle, with a much smaller ripple.

**The thyristor bridge.** Replace the diodes with thyristors. A thyristor conducts only once it is forward-biased *and* has received a gate pulse. Delay the gate pulse by an angle $\\alpha$ after the point where a diode would have started conducting, and each device conducts for a later part of the waveform. The average output voltage falls as $\\cos\\alpha$.

Beyond $\\alpha = 90°$ the average output becomes *negative*. With a load that can maintain current in the same direction — a DC motor being overhauled by its load, or the far end of an HVDC link — the converter now takes power from the DC side and feeds it into the AC grid: **inversion**. One converter, two directions of power flow, chosen by the firing angle.

**Commutation.** Current must transfer from one device to the next. Because the supply has inductance, the transfer is not instantaneous: for a short **overlap angle** $\\mu$, two devices conduct at once, briefly short-circuiting two phases. The output voltage loses a slice during each overlap — a voltage drop proportional to load current.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A row of gates on a river with tides',
      blocks: [
        { kind: 'prose', text: `Picture three canals whose water levels rise and fall in turn, like tides a third of a cycle apart. A lock gate connects each canal to a reservoir, and water always flows from the highest canal.

With **diode** gates, each opens automatically the moment its canal becomes the highest: the reservoir always fills from the top of the tide. That is the uncontrolled bridge, delivering the highest average level possible.

With **thyristor** gates, each gate stays shut until a keeper opens it — and the keeper deliberately waits. The canal has already started to fall from its peak before the gate opens. The reservoir fills from lower water: its average level is lower. Wait a quarter of the cycle and the average is zero. Wait longer and the canals are actually *lower* than the reservoir when connected; water flows back into them.

The keeper's delay is the firing angle. Notice its cost: the current is always drawn later in the cycle than the voltage. The grid sees a lagging current, a poor **displacement power factor** — and it sees blocky, not sinusoidal, current.` },
      ],
    },
    {
      stage: 'physics',
      title: 'The input current and its harmonics',
      blocks: [
        { kind: 'prose', text: `**With a large DC inductance** (a motor armature, a smoothing reactor), the DC current is nearly constant. Each supply phase then carries rectangular blocks: $+I_d$ for 120°, zero for 60°, $-I_d$ for 120°, zero for 60°.

That waveform contains a fundamental and harmonics of orders $h = 6k \\pm 1$ — the 5th, 7th, 11th, 13th and so on — with amplitudes ideally $1/h$ of the fundamental (20 %, 14 %, 9 %, 8 %…). Their total harmonic distortion is 31 % ([[pe-09|harmonics]]). Third and other triplen harmonics are absent, because a three-wire bridge provides no path for them. A **twelve-pulse** arrangement — two bridges fed from transformer windings 30° apart — cancels the 5th and 7th, leaving $12k \\pm 1$.

**With a capacitor on the DC side** instead (as in most drives and power supplies), the diodes conduct only near the voltage peaks, as the capacitor tops up. The current is a train of narrow pulses — distortion much worse than the rectangular blocks, often 80–120 % THD for single-phase.

**Displacement.** The fundamental of the input current lags the voltage by approximately $\\alpha$ (plus about half the overlap angle). A thyristor drive running a DC motor at low speed, with large $\\alpha$, draws large reactive power.

**Power factor** therefore has two parts: the displacement factor $\\cos\\phi_1$ and the distortion factor $I_1/I_{rms}$ (0.955 for six-pulse rectangular current). The grid must supply the full RMS current regardless.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Average voltage, overlap and power factor',
      blocks: [
        { kind: 'equation',
          tex: 'V_{d0} = \\frac{2\\sqrt2}{\\pi}V_s \\approx 0.90\\,V_s \\quad (\\text{1-phase}), \\qquad V_{d0} = \\frac{3\\sqrt2}{\\pi}V_{LL} \\approx 1.35\\,V_{LL} \\quad (\\text{3-phase})',
          name: 'Diode-bridge average output (ideal, inductive load)',
          meaning: `The mean of the rectified waveform. With a capacitor load and light current the output instead approaches the peak, $\\sqrt2 V$.`,
          symbols: [
            { sym: 'V_s', desc: 'RMS supply voltage (single-phase)', unit: 'V' },
            { sym: 'V_{LL}', desc: 'RMS line-to-line voltage', unit: 'V' },
          ] },
        { kind: 'equation',
          tex: 'V_d = V_{d0}\\cos\\alpha - \\frac{3\\omega L_s}{\\pi}I_d',
          name: 'Controlled six-pulse bridge with commutation overlap',
          meaning: `The firing delay scales the output by $\\cos\\alpha$; the supply inductance $L_s$ subtracts a drop proportional to current, like an internal resistance that dissipates nothing.`,
          symbols: [
            { sym: '\\alpha', desc: 'firing (delay) angle', unit: 'rad' },
            { sym: 'L_s', desc: 'supply (commutating) inductance per phase', unit: 'H' },
            { sym: 'I_d', desc: 'DC current', unit: 'A' },
          ] },
        { kind: 'equation',
          tex: 'h = 6k \\pm 1, \\qquad \\frac{I_h}{I_1} \\approx \\frac1h, \\qquad PF = \\frac{I_1}{I_{rms}}\\cos\\phi_1 \\approx \\frac{3}{\\pi}\\cos\\alpha',
          name: 'Six-pulse input harmonics and power factor',
          meaning: `Characteristic harmonics of a six-pulse bridge, their ideal amplitudes, and the overall power factor with smooth DC current and no overlap.`,
          symbols: [{ sym: 'h', desc: 'harmonic order', unit: '' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Bridges on 230 V and 400 V',
      blocks: [
        { kind: 'example',
          title: 'Output voltage, firing angle and overlap',
          given: `(a) A single-phase diode bridge on 230 V. (b) A three-phase six-pulse bridge on 400 V, 50 Hz, with supply inductance $L_s = 0.5\\ \\text{mH}$ per phase, carrying $I_d = 100\\ \\text{A}$ of smooth DC current.`,
          find: `(a) The average output. (b) The uncontrolled average, the output at firing angles of 30°, 60° and 120°, and the voltage lost to commutation overlap.`,
          steps: [
            { text: `**(a) Single-phase:**`, tex: 'V_{d0} = 0.900 \\times 230 = 207\\ \\text{V}' },
            { text: `**(b) Three-phase, uncontrolled:**`, tex: 'V_{d0} = 1.35 \\times 400 = 540\\ \\text{V}' },
            { text: `**With firing delay:**`, tex: 'V_d(30°) = 540\\cos 30° = 468\\ \\text{V}, \\quad V_d(60°) = 270\\ \\text{V}, \\quad V_d(120°) = -270\\ \\text{V}' },
            { text: `**Overlap drop:**`, tex: '\\Delta V = \\frac{3 \\times 2\\pi \\times 50 \\times 0.5\\times10^{-3}}{\\pi} \\times 100 = 15\\ \\text{V}' },
          ],
          answer: `(a) 207 V. (b) 540 V uncontrolled; 468 V, 270 V and −270 V at 30°, 60° and 120° (the last inverting); commutation overlap costs a further 15 V at 100 A.`,
          check: `At 120° the converter inverts: with 100 A still flowing in the same direction and −270 V average, it returns 27 kW to the grid — a DC motor braking, or the receiving end of an HVDC link. The overlap drop of 15 V is 2.8 % of 540 V: like a 0.15 Ω internal resistance, but lossless — it represents time lost during commutation, not heat.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where rectifiers work',
      blocks: [
        { kind: 'prose', text: `**Front ends of drives and power supplies.** A diode bridge and a DC-link capacitor feed almost every variable-frequency drive and every off-line supply; the input current distortion they cause is the main source of harmonics in modern buildings.

**DC motor drives.** Thyristor bridges controlled the armature voltage of DC machines in rolling mills, paper machines and mine winders for decades; four-quadrant drives use two antiparallel bridges.

**Electrochemistry and electrolysis.** Aluminium smelters, chlor-alkali plants and hydrogen electrolysers draw tens to hundreds of kiloamps from multi-pulse thyristor or diode rectifiers, often 24- or 48-pulse to keep harmonics low ([[ren-07|electrolysis]]).

**HVDC.** Line-commutated converter stations: thyristor bridges in twelve-pulse groups, rated up to several gigawatts at ±800 kV and above. The sending end rectifies ($\\alpha$ ≈ 15°); the receiving end inverts ($\\alpha$ near 140–150°, controlled by the extinction margin).

**Battery charging.** Industrial chargers and older EV chargers use controlled rectifiers; modern ones use active front ends.

**Welding and induction heating.** Controlled DC sources for arc welding.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Applying rectifiers',
      blocks: [
        { kind: 'prose', text: `**Rate devices for the peaks.** Diodes and thyristors must withstand the peak line-to-line voltage (565 V on a 400 V system) plus transients, so 1200 V or 1600 V devices are used; current ratings cover RMS, average and surge (inrush into a DC-link capacitor at switch-on is limited by a precharge resistor).

**Use line reactors or DC chokes.** A few per cent of inductance on the AC or DC side lengthens the conduction pulses of a capacitor-fed bridge, cutting harmonic current and peak current substantially.

**Multi-pulse for big loads.** Phase-shifting transformers (12-, 18-, 24-pulse) cancel low-order harmonics at the source.

**Snubbers and gate drive for thyristors.** RC snubbers limit $dv/dt$ (which can falsely trigger a thyristor) and absorb the reverse-recovery transient; gate pulses must be strong and long enough to latch the device.

**Check the network.** A large rectifier interacts with power-factor correction capacitors on the same bus: the harmonic currents can excite a parallel resonance ([[circ-15|resonance with capacitors]]). Harmonic studies are required for large installations.

**For inversion, watch the margin.** An inverting thyristor bridge must turn each device off with time to spare before its voltage reverses; if $\\alpha$ approaches 180° minus overlap, commutation fails and the converter short-circuits the DC source. HVDC inverters regulate a minimum extinction angle for exactly this reason.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Why active front ends are replacing them',
      blocks: [
        { kind: 'prose', text: `**Harmonics.** Diode and thyristor bridges inject characteristic harmonics that must be filtered or cancelled. Standards limit them ([[pe-09|harmonics and standards]]).

**Poor power factor at reduced output.** A controlled rectifier at large firing angle draws much reactive power; a capacitor-fed diode bridge has a poor distortion factor.

**Dependence on the grid.** Thyristors are turned off only by their current falling to zero — *line commutation*. They need a stiff AC voltage to commutate against; on a weak grid, commutation failures occur. They cannot supply a passive AC network.

**One-directional diodes.** A diode bridge cannot return energy from a braking motor; it must be burned in a brake resistor.

**The alternative.** An **active front end** — a PWM converter with transistors ([[pe-08|three-phase converters]]) — draws sinusoidal current at any power factor, can return power to the grid, and regulates its DC voltage. It costs more and switches at high frequency, but it is increasingly standard for drives with braking, EV fast chargers and voltage-source HVDC.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'p2q1', type: 'numeric',
      prompt: `What is the ideal average DC output, in volts, of a three-phase six-pulse diode bridge on a 690 V (line-to-line) supply with a large DC inductance?`,
      answer: 931.8, unit: 'V', tolerance: 0.01,
      solution: `$$V_{d0} = \\frac{3\\sqrt2}{\\pi} \\times 690 = 1.3505 \\times 690 = 932\\ \\text{V}$$`,
      hint: `$V_{d0} = 1.35\\,V_{LL}$.`,
    },
    {
      id: 'p2q2', type: 'numeric',
      prompt: `A six-pulse thyristor bridge has $V_{d0} = 540\\ \\text{V}$. At what firing angle, in degrees, is the average output 270 V (ignore overlap)?`,
      answer: 60, unit: '°', tolerance: 0.01,
      solution: `$$\\cos\\alpha = \\frac{270}{540} = 0.5 \\;\\Rightarrow\\; \\alpha = 60°$$`,
      hint: `$V_d = V_{d0}\\cos\\alpha$.`,
    },
    {
      id: 'p2q3', type: 'mcq',
      prompt: `What happens when a thyristor bridge driving a DC motor is fired at $\\alpha > 90°$ while the motor is being driven by its load (for example, a descending hoist)?`,
      choices: [
        { text: `The thyristors are destroyed`, why: 'This is a normal operating mode, provided the firing angle keeps a margin from 180°.' },
        { text: `The average DC voltage becomes negative while current keeps flowing in the same direction, so power flows from the DC side back into the AC grid`, correct: true, why: 'Correct. This is inversion: regenerative braking of the motor.' },
        { text: `The bridge rectifies normally at full voltage`, why: 'The average voltage is $V_{d0}\\cos\\alpha$, negative above 90°.' },
        { text: `The current reverses`, why: 'Thyristors conduct only one way; the current direction is fixed. The voltage reverses.' },
      ],
      solution: `Thyristors carry current in one direction only, so the DC current keeps its direction. Above 90° the average voltage $V_{d0}\\cos\\alpha$ is negative. With positive current and negative voltage, the DC side is a source and the AC side receives power — the motor brakes regeneratively. The same principle runs the receiving terminal of an HVDC link.`,
    },
    {
      id: 'p2q4', type: 'mcq',
      prompt: `Why does a three-phase six-pulse bridge produce no third-harmonic input current?`,
      choices: [
        { text: `Because the thyristors filter it out`, why: 'Semiconductor switches do not filter.' },
        { text: `Because its input current waveform has quarter- and half-wave symmetry with blocks of 120°, which contain only harmonics of order 6k ± 1; and a three-wire connection gives triplens no path`, correct: true, why: 'Correct. The 120° rectangular block has no triplen content, and without a neutral none could flow.' },
        { text: `Because the supply is 50 Hz`, why: 'Frequency does not determine which harmonic orders appear.' },
        { text: `Because the DC side has a capacitor`, why: 'The result holds with an inductive DC side; capacitors do not remove triplens.' },
      ],
      solution: `The idealised phase current is a symmetrical waveform of 120° positive blocks and 120° negative blocks separated by 60° gaps. Its Fourier series contains only odd harmonics that are not multiples of three: 5, 7, 11, 13… — the orders $6k \\pm 1$. Physically, triplen currents are zero-sequence and could only flow through a neutral, which a three-wire bridge does not have.`,
    },
    {
      id: 'p2q5', type: 'numeric',
      prompt: `A six-pulse bridge with smooth DC current runs at $\\alpha = 30°$. Ignoring overlap, what is its approximate input power factor?`,
      answer: 0.827, unit: '(power factor)', tolerance: 0.01,
      solution: `$$PF = \\frac{3}{\\pi}\\cos\\alpha = 0.955 \\times 0.866 = 0.827$$

The distortion factor (0.955) comes from the rectangular current waveform; the displacement factor (0.866) from the firing delay.`,
      hint: `Multiply the distortion factor $3/\\pi$ by $\\cos\\alpha$.`,
    },
  ],

  problems: [
    {
      id: 'p2p1', level: 1,
      statement: `A DC motor drive uses a six-pulse thyristor bridge on 400 V. The motor needs 400 V at full speed and 100 V at low speed, at 150 A. Ignoring overlap, find the firing angles and the input power factor at each speed.`,
      solution: `$V_{d0} = 540\\ \\text{V}$.

**Full speed:** $\\cos\\alpha = 400/540 = 0.741 \\Rightarrow \\alpha = 42.2°$. PF $= 0.955 \\times 0.741 = 0.707$.

**Low speed:** $\\cos\\alpha = 100/540 = 0.185 \\Rightarrow \\alpha = 79.3°$. PF $= 0.955 \\times 0.185 = 0.177$.

**What it means.** At low speed the drive draws the *same* AC current (set by the 150 A DC current) but delivers only a quarter of the power: the grid sees a large, mostly reactive load. A plant full of such drives running slowly needs heavy reactive compensation. This is one reason thyristor DC drives gave way to PWM drives, whose front end runs at nearly unity power factor at any speed.`,
      answer: `42.2° and PF 0.71 at full speed; 79.3° and PF 0.18 at low speed — the same current for a quarter of the power.`,
    },
    {
      id: 'p2p2', level: 2,
      statement: `For the 400 V, 100 A bridge of the worked example with $L_s = 0.5\\ \\text{mH}$, estimate the overlap angle $\\mu$ at $\\alpha = 30°$ using $\\cos\\alpha - \\cos(\\alpha + \\mu) = \\dfrac{2\\omega L_s I_d}{\\sqrt2 V_{LL}}$.`,
      solution: `**Right-hand side:**

$$\\frac{2 \\times 314.16 \\times 0.5\\times10^{-3} \\times 100}{\\sqrt2 \\times 400} = \\frac{31.42}{565.7} = 0.0555$$

**Solve:**

$$\\cos(30° + \\mu) = 0.866 - 0.0555 = 0.8105 \\;\\Rightarrow\\; 30° + \\mu = 35.9° \\;\\Rightarrow\\; \\mu = 5.9°$$

**Check against the voltage drop.** The average drop is $\\tfrac12 V_{d0}[\\cos\\alpha - \\cos(\\alpha + \\mu)] = 0.5 \\times 540 \\times 0.0555 = 15.0\\ \\text{V}$ — the same 15 V found from $3\\omega L_s I_d/\\pi$.

**Consequences.** For 5.9° in every sixth of a cycle, two phases are shorted through their inductances. The supply voltage at the converter terminals shows deep **commutation notches** at each overlap — which can disturb other equipment on the same bus — and the fundamental current lags by roughly $\\alpha + \\mu/2 = 33°$ rather than 30°. Near $\\alpha = 0$ overlap is longest (at the same current) because the commutating voltage is smallest; it matters even more for inverters approaching 180°.`,
      answer: `$\\mu \\approx 5.9°$, consistent with the 15 V drop; it produces commutation notches in the supply voltage and slightly more current lag.`,
    },
    {
      id: 'p2p3', level: 3,
      statement: `An aluminium smelter draws 300 MW at about 1000 V DC from a 33 kV supply. Explain why it uses multi-pulse (e.g. 24-pulse) rectification, estimate the harmonic content of six-pulse versus twelve-pulse operation using the first four characteristic harmonics, and estimate the DC current and the number of parallel diodes needed if each carries an average of 3 kA.`,
      solution: `**DC current:** $300\\ \\text{MW}/1000\\ \\text{V} = 300\\ \\text{kA}$.

**Diodes.** In a six-pulse bridge each diode conducts for a third of the cycle, so carries an average of $I_d/3$. If the plant were a single bridge, each position would carry 100 kA average, needing $100/3 \\approx 34$ diodes in parallel per position, or 200 in total for six positions — before redundancy. In practice the current is split among many rectifier units, each a bridge with several devices in parallel per arm.

**Six-pulse harmonics** (ideal, as fractions of the fundamental): 5th 20 %, 7th 14.3 %, 11th 9.1 %, 13th 7.7 %.

$$\\text{THD}_6 \\approx \\sqrt{0.20^2 + 0.143^2 + 0.091^2 + 0.077^2} = 27\\ \\%$$

(31 % including all orders.)

**Twelve-pulse:** two bridges on transformer windings shifted 30° cancel the 5th, 7th, 17th, 19th…, leaving 11th, 13th, 23rd, 25th:

$$\\text{THD}_{12} \\approx \\sqrt{0.091^2 + 0.077^2} = 12\\ \\%$$

**Twenty-four pulse** (four bridges shifted 15°) leaves only 23rd, 25th…: about 6 % from those two orders alone.

**Why it matters at this scale.** 31 % harmonic current at 300 MW is roughly 90 MVA of harmonic current flowing back into a 33 kV network — enough to overheat transformers and capacitors and distort the voltage for every other customer, and far beyond any utility's connection limits. Multi-pulse transformers cancel most of it inside the plant, where the remaining harmonics are filtered by tuned filters that also supply reactive power for the rectifiers' lagging displacement factor.`,
      answer: `300 kA DC; each bridge position carries $I_d/3$, so hundreds of diodes in parallel across the plant. THD about 27–31 % for six-pulse, 12 % for twelve-pulse, a few per cent for twenty-four-pulse — essential at 300 MW.`,
    },
  ],
}
