import type { WrittenLesson } from './index'

export const ps03: WrittenLesson = {
  id: 'ps-03',
  sections: [
    {
      stage: 'history',
      title: 'Making transformers disappear',
      blocks: [
        { kind: 'prose', text: `By the 1920s power networks contained generators at 11 kV, transmission at 132 kV and more, distribution at 33 and 11 kV, and transformers between every level. Calculating anything — a voltage drop, a fault current — meant referring every impedance across every transformer with its turns ratio squared ([[mach-01|impedance reflection]]), tracking which side each quantity belonged to, and checking it all again. Errors were routine.

Engineers at the major manufacturers and utilities, notably at **General Electric** and **Westinghouse**, adopted a simple device: express every quantity as a fraction of a chosen **base** value — *per unit*. Choose one power base for the whole system and a voltage base in each zone that follows the transformer ratios, and the ideal transformers vanish from the calculation. Machine and transformer impedances, which vary enormously in ohms, fall into narrow per-unit ranges that experienced engineers know by heart.

The method became standard in the 1920s and 1930s, coinciding with the network analysers — room-sized analogue models of power systems — that used it to scale real networks onto laboratory components. Edith Clarke's 1943 textbook made it systematic. Every power-system calculation since, by hand or by software, is done in per unit.` },
      ],
    },
    {
      stage: 'need',
      title: 'Too many voltages, too many ratios',
      blocks: [
        { kind: 'prose', text: `Consider a fault at a 13.8 kV bus fed from a generator through a step-up transformer, a 138 kV line and a step-down transformer. In ohms, the generator's reactance belongs to one voltage level, the line's to another; before adding them, each must be referred to a common side through two transformer ratios.

Now multiply by a network with dozens of voltage levels and hundreds of transformers, some with off-nominal taps. The bookkeeping dominates the physics.

The per-unit system fixes this. It also gives engineering intuition: a transformer impedance of "8 %" or a generator subtransient reactance of "0.2 per unit" tells you immediately how much fault current it will pass relative to its rating, whatever its size. And it keeps numbers near 1, which helped slide-rule calculation then and numerical conditioning now.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Choose bases, and the ratios go away',
      blocks: [
        { kind: 'prose', text: `**Two bases are chosen; the rest follow.** Pick a system-wide power base $S_b$ (commonly 100 MVA) and a voltage base $V_b$ in one zone. Base current and impedance then follow from circuit laws:

$$I_b = \\frac{S_b}{\\sqrt3 V_b}, \\qquad Z_b = \\frac{V_b^2}{S_b}$$

(three-phase power and line-to-line voltage).

**Voltage bases follow the transformers.** Crossing a transformer, the voltage base changes in exactly the transformer's ratio. A 13.8/138 kV transformer separates a 13.8 kV zone from a 138 kV zone.

**Why the transformer vanishes.** An impedance $Z$ on the high side, referred to the low side, becomes $Z/a^2$. But the low-side base impedance is also the high-side base divided by $a^2$. So its per-unit value is the same on both sides. An ideal transformer has per-unit ratio 1:1 and drops out of the diagram; only its leakage impedance remains, as a series element.

**Nameplate values convert.** Equipment impedances are given in per unit (or per cent) on their own rating. To move them onto the system base:

$$Z_{pu,new} = Z_{pu,old}\\,\\frac{S_{b,new}}{S_{b,old}}\\left(\\frac{V_{b,old}}{V_{b,new}}\\right)^2$$` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Measuring everything in fractions of its own size',
      blocks: [
        { kind: 'prose', text: `Saying a road is "5 km" means nothing until you know whether you are walking or driving; saying it is "ten minutes" is more useful for planning. Per unit is the "ten minutes" of power systems: every quantity is expressed relative to a natural reference.

A transformer with 6 % impedance means: at rated current, 6 % of rated voltage is dropped across it, and if its terminals were shorted with full voltage applied, it would pass $1/0.06 \\approx 17$ times rated current. That is true of a 1 MVA distribution transformer and of a 1000 MVA generator transformer alike. In ohms the two would differ by a thousand.

Typical per-unit values become familiar landmarks:

- Transformers: 0.04–0.18 pu.
- Generator synchronous reactance: 1–2 pu; transient 0.2–0.4; subtransient 0.12–0.25.
- Induction motor locked-rotor impedance: about 0.15–0.2 pu (starting current 5–7 × rated).
- Voltages normally 0.95–1.05 pu.

When a calculation returns a transformer impedance of 3 pu or a bus voltage of 1.4 pu, you know at once that something has gone wrong.` },
      ],
    },
    {
      stage: 'physics',
      title: 'What per unit preserves, and what it does not',
      blocks: [
        { kind: 'prose', text: `**Ohm's law and power are preserved.** Since the bases themselves satisfy $V_b = I_bZ_b$ and $S_b = \\sqrt3V_bI_b$, per-unit quantities obey the same equations: $V = IZ$, $S = VI^*$ — without the $\\sqrt3$ in three-phase power, which the base absorbs.

**Phase and line values coincide.** With line-to-line voltage base for line-to-line voltages and phase voltage base ($V_b/\\sqrt3$) for phase voltages, both become the same per-unit number. Per-unit three-phase and single-phase (per-phase) calculations are identical.

**Off-nominal taps do not vanish.** If a transformer's actual ratio differs from the ratio of the base voltages (a tap at +5 %, or a 138/13.2 kV transformer between 138 and 13.8 kV zones), a per-unit ratio of $1.05:1$ remains, modelled as an ideal transformer in the per-unit circuit (or as a π equivalent in the admittance matrix — [[ps-05|network modelling]]).

**Phase shifts do not vanish.** A delta–star transformer shifts positive-sequence quantities by 30°. In balanced load flow this is often ignored; in fault and protection studies it must be tracked ([[ps-07|short-circuit calculation]]).

**Machine bases.** A machine's impedance in per unit on its own rating reflects its design and changes little with size within a class; on the system base it scales inversely with its rating — a large machine has a small per-unit impedance on a 100 MVA base.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The per-unit relations',
      blocks: [
        { kind: 'equation',
          tex: 'x_{pu} = \\frac{x_{actual}}{x_{base}}, \\qquad I_b = \\frac{S_b}{\\sqrt3V_b}, \\qquad Z_b = \\frac{V_b^2}{S_b}',
          name: 'Definitions (three-phase)',
          meaning: `Every quantity divided by its base. Power base is three-phase MVA; voltage base is line-to-line kV.`,
          symbols: [
            { sym: 'S_b', desc: 'three-phase power base', unit: 'VA' },
            { sym: 'V_b', desc: 'line-to-line voltage base', unit: 'V' },
          ] },
        { kind: 'equation',
          tex: 'Z_{pu,new} = Z_{pu,old}\\,\\frac{S_{b,new}}{S_{b,old}}\\left(\\frac{V_{b,old}}{V_{b,new}}\\right)^2',
          name: 'Change of base',
          meaning: `Moves a nameplate impedance (on the equipment's own rating) onto the system base.`,
          symbols: [] },
        { kind: 'equation',
          tex: 'I_{sc,pu} = \\frac{V_{pu}}{Z_{pu}}, \\qquad S_{sc} = \\frac{S_b}{Z_{pu}}',
          name: 'Fault current and fault level',
          meaning: `With 1 pu prefault voltage, the three-phase fault current is the inverse of the Thevenin impedance in per unit; the fault level in MVA is the base divided by it.`,
          symbols: [{ sym: 'S_{sc}', desc: 'short-circuit power (fault level)', unit: 'VA' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A generator, two transformers and a line',
      blocks: [
        { kind: 'example',
          title: 'Fault at a distribution bus',
          given: `Generator 100 MVA, 13.8 kV, $X'' = 0.20$ pu. Transformer T1: 100 MVA, 13.8/138 kV, $X = 0.10$ pu. Line: 50 Ω (reactive) at 138 kV. Transformer T2: 50 MVA, 138/13.8 kV, $X = 8\\ \\%$. A three-phase fault occurs at T2's 13.8 kV terminals; prefault voltage 1.0 pu. System base 100 MVA, 13.8 kV in the generator zone.`,
          find: `All impedances on the system base, the fault current in per unit and in kiloamperes.`,
          steps: [
            { text: `**Voltage bases:** 13.8 kV (generator zone), 138 kV (line zone), 13.8 kV (load zone). Generator and T1 are already on 100 MVA at their own voltages: **0.20** and **0.10**.` },
            { text: `**Line:** $Z_b = 138^2/100 = 190.4\\ \\Omega$:`, tex: 'X_{line} = \\frac{50}{190.4} = 0.263\\ \\text{pu}' },
            { text: `**T2** from its 50 MVA rating to 100 MVA:`, tex: 'X_{T2} = 0.08 \\times \\frac{100}{50} = 0.16\\ \\text{pu}' },
            { text: `**Total and fault current:**`, tex: 'X = 0.20 + 0.10 + 0.263 + 0.16 = 0.723\\ \\text{pu}, \\qquad I = \\frac{1}{0.723} = 1.38\\ \\text{pu}' },
            { text: `**In amperes** at 13.8 kV:`, tex: 'I_b = \\frac{100\\times10^6}{\\sqrt3 \\times 13\\,800} = 4184\\ \\text{A} \\;\\Rightarrow\\; I = 1.38 \\times 4184 = 5.79\\ \\text{kA}' },
          ],
          answer: `On 100 MVA: generator 0.20, T1 0.10, line 0.263, T2 0.16; total 0.723 pu. The fault current is 1.38 pu = 5.79 kA at 13.8 kV, a fault level of 138 MVA.`,
          check: `Doing it in ohms would require referring the generator and T1 reactances up to 138 kV, adding the line, then referring everything down again through T2 — and the answer would be the same. Notice the result: no ratio appeared anywhere in the per-unit calculation. The 50 MVA transformer, at 0.16 pu on the system base, is the largest single limit after the line.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where per unit is used',
      blocks: [
        { kind: 'prose', text: `**Every power-system study**: load flow, short-circuit, stability and harmonic software all store and compute in per unit on a system base ([[ps-06|load flow]], [[ps-07|faults]], [[ps-10|stability]]).

**Equipment specification**: transformer impedance, generator reactances, motor starting currents and CT/VT burdens are specified and tested in per cent or per unit.

**Protection settings**: relay pickups expressed as multiples of rated current.

**Machine and converter control**: drives and grid-connected inverters run their control algorithms in per unit, making the same software work for different ratings ([[pe-12|grid-connected converters]]).

**Grid codes**: voltage and frequency limits, reactive-power capability and fault-ride-through curves are given in per unit.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Avoiding per-unit mistakes',
      blocks: [
        { kind: 'prose', text: `**State the bases.** Every per-unit number is meaningless without its base. Write the system MVA base and the voltage base of each zone on the one-line diagram.

**Follow the transformers' rated ratios for voltage bases.** If two transformers in a loop have inconsistent ratios, you cannot choose consistent bases — model the off-nominal ratio explicitly.

**Convert nameplate values before adding them.** A 20 MVA motor's 0.25 pu reactance is 1.25 pu on a 100 MVA base.

**Watch for rated voltages that differ from the base.** A generator rated at 13.2 kV in a 13.8 kV zone: rebase its reactance with the voltage ratio squared.

**Convert back carefully.** Per-unit currents need the base current *of the zone where you want the answer*.

**Check against intuition.** Fault levels, voltage drops and losses should land in familiar ranges; if not, look for a base error first.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What per unit does not do',
      blocks: [
        { kind: 'prose', text: `**It does not change the physics.** It is bookkeeping; every per-unit result has an ohms-and-amperes equivalent.

**It hides off-nominal effects only if you let it.** Tap positions, phase shifts and non-standard ratios must still be represented.

**Mixed conventions confuse.** Some software uses phase rather than line bases, some single-phase power bases, some per cent rather than per unit; data from different sources must be reconciled.

**It hides absolute magnitudes.** A 1.5 pu current means very different things in a 400 kV and a 400 V system; equipment ratings and safety are always assessed in real units in the end.` },
      ],
    },
  ],

  quiz: [
    {
      id: 's3q1', type: 'numeric',
      prompt: `What is the base impedance, in ohms, at 11 kV on a 100 MVA base?`,
      answer: 1.21, unit: 'Ω', tolerance: 0.01,
      solution: `$$Z_b = \\frac{V_b^2}{S_b} = \\frac{11^2}{100} = 1.21\\ \\Omega$$

With kV and MVA, the units work out to ohms directly.`,
      hint: `$Z_b = V_b^2/S_b$.`,
    },
    {
      id: 's3q2', type: 'numeric',
      prompt: `A 20 MVA motor has a locked-rotor reactance of 0.25 pu on its own rating at the system's base voltage. What is it on a 100 MVA base, in per unit?`,
      answer: 1.25, unit: 'pu', tolerance: 0.01,
      solution: `$$Z_{new} = 0.25 \\times \\frac{100}{20} = 1.25\\ \\text{pu}$$`,
      hint: `Scale by the ratio of power bases (voltage bases unchanged).`,
    },
    {
      id: 's3q3', type: 'mcq',
      prompt: `Why does an ideal transformer disappear from a per-unit diagram?`,
      choices: [
        { text: `Because transformers have no impedance`, why: 'Their leakage impedance remains; the ideal ratio is what disappears.' },
        { text: `Because the voltage bases on its two sides are in its turns ratio, so its per-unit ratio is 1:1, and an impedance has the same per-unit value on either side`, correct: true, why: 'Correct. Referral by a² and the change in base impedance by a² cancel.' },
        { text: `Because power is not conserved in transformers`, why: 'Power is conserved; that is part of why the method works.' },
        { text: `Because per-unit only works for single-voltage systems`, why: 'Per unit exists precisely for multi-voltage systems.' },
      ],
      solution: `Referring an impedance across a transformer multiplies or divides it by $a^2$. Choosing voltage bases in the transformer's ratio makes the base impedances on the two sides differ by exactly $a^2$ too. So the per-unit impedance is identical on both sides, and the ideal transformer has nothing left to do: it becomes a 1:1 connection, leaving only its series leakage impedance.`,
    },
    {
      id: 's3q4', type: 'numeric',
      prompt: `A bus has a Thevenin impedance of 0.05 pu on a 100 MVA base. What is its three-phase fault level, in MVA?`,
      answer: 2000, unit: 'MVA', tolerance: 0.01,
      solution: `$$S_{sc} = \\frac{S_b}{Z_{pu}} = \\frac{100}{0.05} = 2000\\ \\text{MVA}$$`,
      hint: `Fault level = base MVA / Thevenin impedance in pu.`,
    },
    {
      id: 's3q5', type: 'numeric',
      prompt: `A generator rated 13.2 kV has a subtransient reactance of 0.20 pu on its own rating (100 MVA). What is it on a 100 MVA, 13.8 kV base, in per unit?`,
      answer: 0.183, unit: 'pu', tolerance: 0.01,
      solution: `$$X_{new} = 0.20 \\times \\left(\\frac{13.2}{13.8}\\right)^2 = 0.20 \\times 0.915 = 0.183\\ \\text{pu}$$

The same ohms are a smaller fraction of the larger base impedance.`,
      hint: `Scale by the square of old over new voltage base.`,
    },
  ],

  problems: [
    {
      id: 's3p1', level: 1,
      statement: `A 33/11 kV, 20 MVA transformer has 10 % impedance. Find its impedance in ohms referred to each side, and its per-unit impedance on a 100 MVA base. What fault current would it pass into a bolted fault at its 11 kV terminals from an infinite 33 kV source?`,
      solution: `**Own base:** $Z_b(11) = 11^2/20 = 6.05\\ \\Omega$; $Z_b(33) = 33^2/20 = 54.45\\ \\Omega$.

**In ohms:** $0.10 \\times 6.05 = 0.605\\ \\Omega$ (11 kV side); $0.10 \\times 54.45 = 5.445\\ \\Omega$ (33 kV side). Ratio $5.445/0.605 = 9 = 3^2$ ✓.

**On 100 MVA:** $0.10 \\times 100/20 = 0.50\\ \\text{pu}$.

**Fault current:** $I = 1/0.10 = 10$ times rated current on its own base. Rated current at 11 kV: $20\\times10^6/(\\sqrt3 \\times 11\\,000) = 1050\\ \\text{A}$, so $I_{sc} = 10.5\\ \\text{kA}$ (fault level 200 MVA).`,
      answer: `0.605 Ω (11 kV side), 5.45 Ω (33 kV side); 0.50 pu on 100 MVA; 10.5 kA into a bolted 11 kV fault.`,
    },
    {
      id: 's3p2', level: 2,
      statement: `In the worked example, a 20 MVA induction motor at the 13.8 kV fault bus contributes fault current through its locked-rotor reactance of 0.25 pu (own rating). Find the total fault current with the motor's contribution.`,
      solution: `**Motor on the system base:** $0.25 \\times 100/20 = 1.25\\ \\text{pu}$.

**Contributions** (both sources at 1.0 pu behind their reactances, in parallel at the fault):

$$I_{grid} = \\frac{1}{0.723} = 1.383\\ \\text{pu}, \\qquad I_{motor} = \\frac{1}{1.25} = 0.80\\ \\text{pu}$$

$$I_{total} = 2.18\\ \\text{pu} = 2.18 \\times 4184 = 9.13\\ \\text{kA}$$

The motor adds 58 % to the initial fault current — significant for the breaker's making and breaking duty. Motor contribution decays within a few cycles as the flux in its rotor collapses, which standards (IEC 60909, IEEE C37) account for with decay factors.`,
      answer: `Motor 1.25 pu on 100 MVA contributes 0.80 pu; total 2.18 pu ≈ 9.1 kA, 58 % more than the network alone.`,
    },
    {
      id: 's3p3', level: 3,
      statement: `Two zones are joined by two transformers in parallel: T1 rated 132/33 kV and T2 rated 132/34.65 kV (its tap set 5 % high), each 30 MVA with 10 % impedance. On bases of 100 MVA, 132 kV and 33 kV, represent T2's off-nominal ratio and estimate the circulating current between the transformers with no load connected.`,
      solution: `**Per-unit impedances** on 100 MVA: each $0.10 \\times 100/30 = 0.333\\ \\text{pu}$.

**Off-nominal ratio.** With bases 132/33 kV, T1's ratio is 1:1 per unit; T2's is $34.65/33 = 1.05$: it produces 1.05 pu on the 33 kV side for 1.0 pu on the 132 kV side.

**Circulating current.** With no load, the two transformers form a loop. The open-circuit voltage difference driving current around it is $1.05 - 1.00 = 0.05$ pu, through the two impedances in series:

$$I_{circ} = \\frac{0.05}{0.333 + 0.333} = 0.075\\ \\text{pu}$$

On the 33 kV side, $I_b = 100\\times10^6/(\\sqrt3 \\times 33\\,000) = 1750\\ \\text{A}$, so $I_{circ} = 131\\ \\text{A}$ — about 25 % of each transformer's rated current of 525 A, flowing continuously with no load at all, mostly reactive.

**Lessons.** Off-nominal taps do not vanish in per unit; they appear as a residual ratio that must be modelled. Paralleled transformers must have matched ratios (and impedances), or their tap changers must be controlled together (master–follower or circulating-current minimisation schemes) — otherwise losses and heating rise and capacity is wasted ([[mach-01|paralleling]]).`,
      answer: `T2 appears as a 1.05:1 ideal ratio; circulating current ≈ 0.075 pu ≈ 131 A on the 33 kV side, about 25 % of each transformer's rating, with no load connected.`,
    },
  ],
}
