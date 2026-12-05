import type { WrittenLesson } from './index'

export const ps07: WrittenLesson = {
  id: 'ps-07',
  sections: [
    {
      stage: 'history',
      title: 'Fortescue\'s three balanced systems',
      blocks: [
        { kind: 'prose', text: `A balanced three-phase fault is easy to calculate: by symmetry one phase tells the whole story. But most faults are not balanced. A lightning flashover from one phase to a tower, a branch touching one conductor, a broken insulator — about 70–80 % of faults on overhead lines involve a single phase and earth. Calculating such faults in a network of rotating machines, transformers and coupled lines was formidable.

In 1918 **Charles LeGeyt Fortescue**, an engineer at Westinghouse, presented a paper to the AIEE with a deceptively simple theorem: any set of three unbalanced phasors can be written as the sum of three *balanced* sets — one rotating in the normal phase sequence (**positive**), one in reverse (**negative**), and one of three equal phasors in step (**zero sequence**). Each balanced set can be analysed with ordinary single-phase methods; the results add back up.

The method was taken up by engineers including **Edith Clarke** at General Electric, whose 1943 textbook *Circuit Analysis of A-C Power Systems* made it standard practice, and who herself devised transformations for transient analysis. **Robert Evans and C. F. Wagner** extended it to fault calculations in the 1920s and 1930s. Symmetrical components remain the language of every fault study and every protection relay manual.` },
      ],
    },
    {
      stage: 'need',
      title: 'How big is the current when things go wrong?',
      blocks: [
        { kind: 'prose', text: `When a fault occurs, current rises to many times its normal value, limited only by the impedance of the network back to the sources. We need to know it in advance to:

- **Rate equipment**: circuit breakers must interrupt it; busbars, cables and transformers must survive its forces and heat ([[ps-04|substations]]).
- **Set protection**: relays must distinguish a fault from heavy load, and grade with each other ([[ps-08|protection]]).
- **Design earthing**: earth-fault current sets step and touch voltages ([[ps-09|earthing]]).
- **Check voltage depressions** during faults, which ride-through requirements for generators and sensitive loads depend on.

Both **maximum** (for ratings) and **minimum** (for protection sensitivity) fault currents are needed, under different network conditions.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Positive, negative and zero',
      blocks: [
        { kind: 'prose', text: `With $a = 1\\angle 120°$, the phase currents are built from sequence currents:

$$I_a = I_0 + I_1 + I_2, \\quad I_b = I_0 + a^2I_1 + aI_2, \\quad I_c = I_0 + aI_1 + a^2I_2$$

Each component sees its own impedance:

- **Positive sequence** $Z_1$: the normal per-phase impedance. Only this network contains the sources (generator EMFs).
- **Negative sequence** $Z_2$: usually equal to $Z_1$ for lines and transformers; for rotating machines, close to the subtransient reactance.
- **Zero sequence** $Z_0$: three in-phase currents must return through earth or a neutral. $Z_0$ depends heavily on how neutrals are earthed and how transformers are connected: a delta winding blocks zero-sequence current from passing through but provides a path within the delta; an unearthed star blocks it entirely. On lines, $Z_0$ is typically 2–4 times $Z_1$ because of the earth return.

**Connecting the sequence networks.** Each fault type corresponds to a connection of the three networks at the fault point:

- **Three-phase:** positive network only. $I = E/Z_1$.
- **Single line to ground (SLG):** all three in series. $I_1 = I_2 = I_0 = E/(Z_1 + Z_2 + Z_0 + 3Z_f)$; fault current $3I_0$.
- **Line to line:** positive and negative in parallel opposition. $|I| = \\sqrt3 E/|Z_1 + Z_2|$.
- **Double line to ground:** positive in series with negative and zero in parallel.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'What each sequence means physically',
      blocks: [
        { kind: 'prose', text: `Positive-sequence current is the normal kind: it produces a magnetic field rotating with the rotor. Negative-sequence current produces a field rotating *backwards*, which induces double-frequency currents in a generator's rotor and heats it — which is why generators have negative-sequence protection. Zero-sequence current is the same in all three phases: it does not rotate at all, and it can only flow if it has somewhere to return — the earth, a neutral wire, a delta winding.

That last point makes earth faults different. Whether a single-phase-to-earth fault draws a huge current or almost none depends on the zero-sequence path, i.e. on how the system's neutrals are earthed. Solidly earthed systems give earth-fault currents comparable to three-phase faults; isolated or resonant-earthed systems give a few amperes, letting the system ride through earth faults at the cost of higher voltages on the healthy phases.

And at the start of every fault comes an **asymmetry**: current in an inductive circuit cannot jump, so a fault at the wrong instant produces a decaying DC offset on top of the AC, nearly doubling the first peak. Its decay time is $L/R$: high X/R networks keep it longer.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Sources and how their contribution evolves',
      blocks: [
        { kind: 'prose', text: `**Synchronous generators** contribute a current that decays through three stages as the rotor's flux adjusts: **subtransient** (first few cycles, $X''_d$, 0.12–0.25 pu), **transient** (up to a second or so, $X'_d$, 0.2–0.4 pu) and **steady state** ($X_d$, 1–2 pu, often smaller than load current if excitation does not boost) ([[mach-06|synchronous machines]]).

**Induction motors** contribute for a few cycles, until their rotor flux collapses ([[mach-04|induction machines]]).

**Inverter-based resources** (solar, wind, batteries) contribute only what their controls allow — typically 1.0–1.5 times rated current — often with programmed negative-sequence behaviour. A grid dominated by them has lower fault levels, which challenges protection ([[ps-12|distributed generation]]).

**Peak current.** The first peak includes the DC offset: $i_p = \\kappa\\sqrt2 I''_k$, with $\\kappa = 1.02 + 0.98e^{-3R/X}$ (IEC 60909) — up to 2.0 for purely reactive circuits.

**Fault resistance.** Arcs and earth paths add resistance (a few ohms for arcs, tens to hundreds for high-impedance faults such as a conductor on dry ground), reducing current — sometimes below what protection can detect.

**Standards.** IEC 60909 and IEEE C37/ANSI methods simplify the calculation with a voltage factor $c$ (1.1 for maximum, 1.0 or 0.95 for minimum currents at HV) instead of a detailed prefault load flow.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Fault formulas',
      blocks: [
        { kind: 'equation',
          tex: '\\begin{bmatrix} I_0 \\\\ I_1 \\\\ I_2 \\end{bmatrix} = \\frac13\\begin{bmatrix} 1 & 1 & 1 \\\\ 1 & a & a^2 \\\\ 1 & a^2 & a \\end{bmatrix}\\begin{bmatrix} I_a \\\\ I_b \\\\ I_c \\end{bmatrix}',
          name: 'Symmetrical-component transformation (Fortescue)',
          meaning: `Decomposes three unbalanced phasors into zero, positive and negative sequence components.`,
          symbols: [{ sym: 'a', desc: 'rotation operator 1∠120°', unit: '—' }] },
        { kind: 'equation',
          tex: 'I_{3\\phi} = \\frac{cE}{Z_1}, \\quad I_{SLG} = \\frac{3cE}{Z_1 + Z_2 + Z_0 + 3Z_f}, \\quad I_{LL} = \\frac{\\sqrt3\\,cE}{Z_1 + Z_2}',
          name: 'Fault currents',
          meaning: `Prefault voltage $E$ (1 pu) times the IEC voltage factor $c$. $Z_1, Z_2, Z_0$ are the Thevenin sequence impedances at the fault.`,
          symbols: [{ sym: 'Z_f', desc: 'fault impedance', unit: 'pu' }] },
        { kind: 'equation',
          tex: 'i_p = \\kappa\\sqrt2\\,I_k\'\', \\qquad \\kappa = 1.02 + 0.98\\,e^{-3R/X}',
          name: 'Peak short-circuit current (IEC 60909)',
          meaning: `Includes the DC offset; sets the making capacity of breakers and mechanical forces.`,
          symbols: [{ sym: '\\kappa', desc: 'peak factor', unit: '—' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Four faults at a 132 kV bus',
      blocks: [
        { kind: 'example',
          title: 'Three-phase, single-line-to-ground, line-to-line and peak current',
          given: `At a 132 kV bus the Thevenin sequence reactances on 100 MVA are $X_1 = X_2 = 0.10$, $X_0 = 0.15$ pu, with $X/R = 14$. Prefault voltage 1.0 pu.`,
          find: `The three-phase, SLG and line-to-line fault currents in kA, and the peak current for the three-phase fault.`,
          steps: [
            { text: `**Base current:**`, tex: 'I_b = \\frac{100\\times10^6}{\\sqrt3 \\times 132\\times10^3} = 437.4\\ \\text{A}' },
            { text: `**Three-phase:**`, tex: 'I = \\frac{1}{0.10} = 10\\ \\text{pu} = 4.37\\ \\text{kA}' },
            { text: `**SLG:**`, tex: 'I = \\frac{3}{0.10 + 0.10 + 0.15} = 8.57\\ \\text{pu} = 3.75\\ \\text{kA}' },
            { text: `**Line to line:**`, tex: 'I = \\frac{\\sqrt3}{0.20} = 8.66\\ \\text{pu} = 3.79\\ \\text{kA}' },
            { text: `**Peak factor and peak current:**`, tex: '\\kappa = 1.02 + 0.98e^{-3/14} = 1.811, \\quad i_p = 1.811 \\times \\sqrt2 \\times 4.37 = 11.2\\ \\text{kA}' },
          ],
          answer: `3φ: 4.37 kA; SLG: 3.75 kA; LL: 3.79 kA (always $\\sqrt3/2$ of the 3φ value when $Z_2 = Z_1$). The first peak of the three-phase fault reaches 11.2 kA.`,
          check: `The SLG fault is smaller than the three-phase one because $X_0 > X_1$; near solidly earthed transformers, where $X_0 < X_1$, it can be larger — and then the earth fault sets the breaker duty. On the healthy phases during the SLG fault the voltage rises to 1.08 pu: with $X_0/X_1 = 1.5$ the system is "effectively earthed" (rise below 1.4 pu), which allows lower-rated surge arresters.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where fault studies are used',
      blocks: [
        { kind: 'prose', text: `**Switchgear selection:** breaking and making capacity against maximum fault currents for present and future networks ([[ps-04|substations]]).

**Protection settings and grading** with both maximum and minimum fault currents ([[ps-08|protection]]).

**Earthing design:** earth-fault current and its split between earth grid and cable sheaths or overhead earth wires ([[ps-09|earthing]]).

**Arc-flash studies:** incident energy at switchgear (IEEE 1584), deciding the protective clothing workers wear.

**Cable sizing:** short-circuit thermal withstand, $I^2t \\le k^2S^2$.

**Voltage-dip studies:** how deep and how widespread a fault's voltage depression is, for ride-through of generators and sensitive processes ([[ps-11|power quality]]).

**Fault location:** comparing measured currents and voltages with calculated ones to locate faults along lines.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Doing fault studies properly',
      blocks: [
        { kind: 'prose', text: `**Model the zero-sequence network carefully.** Transformer vector groups, neutral earthing impedances and line mutual coupling decide earth-fault currents. Errors here are the commonest source of wrong earth-fault protection settings.

**Calculate maximum and minimum cases.** Maximum: all generation and parallel paths in, $c = 1.1$, motors contributing. Minimum: light-load generation, outages, fault resistance — protection must still operate.

**Track the 30° shifts** of delta–star transformers when currents or voltages are referred across them; they rotate positive and negative sequences in opposite directions and block zero sequence.

**Include inverter-based resources with their real behaviour** — not as synchronous sources — and their grid-code fault-current injection.

**Plan for growth.** New generation and interconnection raise fault levels year after year; switchgear margins must be checked regularly.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where the classical method strains',
      blocks: [
        { kind: 'prose', text: `**Linear models.** Symmetrical components assume a linear, symmetrical network. Saturation, untransposed lines and converter control break these assumptions.

**Converter-dominated grids.** Inverter fault currents are controlled, limited and can change in milliseconds; sequence-network models need control-specific representations, and standards are still evolving.

**Arcs are non-linear.** Arc resistance varies with current and length; high-impedance faults can be nearly invisible to calculations and to relays.

**Simultaneous and evolving faults** (a fault spreading from one phase to two, a broken conductor that also touches earth) need more general methods.

**Transients.** The phasor method gives RMS values; detailed transient studies (EMT) are needed for breaker TRV, CT saturation and converter behaviour.` },
      ],
    },
  ],

  quiz: [
    {
      id: 's7q1', type: 'mcq',
      prompt: `For a single-line-to-ground fault, how are the sequence networks connected?`,
      choices: [
        { text: `In series`, correct: true, why: 'Correct; I1 = I2 = I0.' },
        { text: `In parallel`, why: 'That applies to the negative and zero networks in a double-line-to-ground fault.' },
        { text: `Positive and negative only`, why: 'That is a line-to-line fault.' },
        { text: `Positive only`, why: 'That is a three-phase fault.' },
      ],
      solution: `With $I_b = I_c = 0$ and $V_a = 0$ at the fault, the transformation gives $I_0 = I_1 = I_2 = I_a/3$ and $V_0 + V_1 + V_2 = 0$ — exactly a series connection of the three networks. The fault current is $3I_0$.`,
    },
    {
      id: 's7q2', type: 'numeric',
      prompt: `At a bus, $X_1 = X_2 = 0.2$ pu and $X_0 = 0.1$ pu. What is the single-line-to-ground fault current in per unit?`,
      answer: 6, unit: 'pu', tolerance: 0.01,
      solution: `$$I = \\frac{3}{0.2 + 0.2 + 0.1} = \\frac{3}{0.5} = 6\\ \\text{pu}$$

Larger than the three-phase fault ($1/0.2 = 5$ pu), because $X_0 < X_1$.`,
      hint: `$3E/(Z_1 + Z_2 + Z_0)$.`,
    },
    {
      id: 's7q3', type: 'mcq',
      prompt: `Why can zero-sequence current not pass through a star–delta transformer from the star side to the delta-side network?`,
      choices: [
        { text: `Because the in-phase currents circulate within the delta winding and no zero-sequence current can leave its line terminals`, correct: true, why: 'Correct.' },
        { text: `Because delta windings have higher resistance`, why: 'Resistance is not the reason.' },
        { text: `Because the transformer saturates`, why: 'It is a connection property.' },
        { text: `It can; transformers pass all sequences equally`, why: 'Not zero sequence through a delta.' },
      ],
      solution: `Three equal in-phase currents in the star windings induce equal in-phase currents in the delta windings, which simply circulate around the delta. The line currents out of the delta are differences of winding currents, which cancel for zero sequence. So the delta side's network does not see zero-sequence current from the other side, while the delta provides a zero-sequence path for the earthed star side.`,
    },
    {
      id: 's7q4', type: 'numeric',
      prompt: `Using the IEC formula, what is the peak factor κ for a circuit with X/R = 10?`,
      answer: 1.746, unit: '—', tolerance: 0.01,
      solution: `$$\\kappa = 1.02 + 0.98e^{-3/10} = 1.02 + 0.98 \\times 0.741 = 1.746$$`,
      hint: `$\\kappa = 1.02 + 0.98e^{-3R/X}$.`,
    },
    {
      id: 's7q5', type: 'mcq',
      prompt: `Who presented the method of symmetrical components in 1918?`,
      choices: [
        { text: `Charles LeGeyt Fortescue`, correct: true, why: 'Correct, at Westinghouse.' },
        { text: `Edith Clarke`, why: 'Clarke developed and taught the method extensively, and devised her own transformation.' },
        { text: `Steinmetz`, why: 'Steinmetz introduced complex-number AC analysis.' },
        { text: `Heaviside`, why: 'Heaviside worked on line theory and operational calculus.' },
      ],
      solution: `Fortescue's 1918 AIEE paper "Method of Symmetrical Co-ordinates Applied to the Solution of Polyphase Networks" showed that any unbalanced set of phasors decomposes into balanced sequence sets.`,
    },
  ],

  problems: [
    {
      id: 's7p1', level: 1,
      statement: `Phase currents during a fault are $I_a = 10\\angle 0°$, $I_b = 0$, $I_c = 0$ A. Find the sequence components and interpret.`,
      solution: `$$I_0 = \\frac{10 + 0 + 0}{3} = 3.33\\ \\text{A}, \\quad I_1 = \\frac{10 + a \\cdot 0 + a^2 \\cdot 0}{3} = 3.33\\ \\text{A}, \\quad I_2 = 3.33\\ \\text{A}$$

All three are equal and in phase: $3.33\\angle 0°$ A. Check: $I_b = I_0 + a^2I_1 + aI_2 = 3.33(1 + a^2 + a) = 0$ ✓.

This is the signature of a single-phase-to-earth fault on phase a: equal sequence currents, consistent with the series connection of the networks. Earth-fault relays measure $3I_0 = 10$ A — the residual current.`,
      answer: `I0 = I1 = I2 = 3.33∠0° A — the signature of a phase-a earth fault (residual 3I0 = 10 A).`,
    },
    {
      id: 's7p2', level: 2,
      statement: `For the 132 kV bus of the worked example, find the SLG fault current through a fault resistance of 10 Ω, and the double-line-to-ground fault current and neutral (earth) current for a bolted fault.`,
      solution: `**SLG with $R_f$.** $Z_b = 132^2/100 = 174.2\\ \\Omega$, so $R_f = 0.0574$ pu, $3R_f = 0.172$ pu:

$$|I| = \\frac{3}{|0.172 + j0.35|} = \\frac{3}{0.390} = 7.69\\ \\text{pu} = 3.36\\ \\text{kA}$$

A 10 Ω arc reduces the current by 10 %.

**DLG (b and c to earth).** $Z_2 \\parallel Z_0 = 0.10 \\times 0.15/0.25 = 0.06$:

$$I_1 = \\frac{1}{j(0.10 + 0.06)} = -j6.25, \\quad I_2 = -I_1\\frac{0.15}{0.25} = j3.75, \\quad I_0 = -I_1\\frac{0.10}{0.25} = j2.50$$

Phase current $I_b = I_0 + a^2I_1 + aI_2$: magnitude 9.44 pu = 4.13 kA. Earth current $3I_0 = 7.5$ pu = 3.28 kA.`,
      answer: `SLG through 10 Ω: 7.69 pu ≈ 3.36 kA. DLG: phase current ≈ 9.44 pu (4.13 kA), earth current 7.5 pu (3.28 kA).`,
    },
    {
      id: 's7p3', level: 3,
      statement: `An 11 kV cable of 240 mm² copper (k = 143 A·s½/mm²) is protected by a relay and breaker clearing faults in 0.5 s. The maximum fault current is 18 kA. Is the cable thermally adequate? What clearing time would it tolerate, and what if a backup relay takes 1.2 s?`,
      solution: `**Thermal withstand:** $I^2t \\le k^2S^2$.

$$k^2S^2 = (143 \\times 240)^2 = (34\\,320)^2 = 1.178\\times10^9\\ \\text{A}^2\\text{s}$$

$$I^2t = (18\\,000)^2 \\times 0.5 = 1.62\\times10^8\\ \\text{A}^2\\text{s}$$

Adequate, with a large margin. Maximum tolerable time:

$$t_{max} = \\frac{1.178\\times10^9}{(18\\,000)^2} = 3.6\\ \\text{s}$$

**Backup at 1.2 s:** $I^2t = 3.89\\times10^8$, still within the limit. The cable survives even if the main protection fails.

**But** check the cable's metallic screen, which carries earth-fault current and is often much smaller (e.g. 35 mm² copper wires: $k^2S^2 = 2.5\\times10^7$, allowing only $\\approx 25$ kA²·s). An earth fault of 8 kA for 1.2 s ($7.7\\times10^7$) would overheat the screen. Screen sizing and earth-fault clearing times are where cable short-circuit problems usually appear.`,
      answer: `Adequate: I²t = 1.6×10⁸ A²s against 1.18×10⁹; tolerable time ≈ 3.6 s, so a 1.2 s backup is fine for the core — but the cable's screen must be checked separately for earth faults.`,
    },
  ],
}
