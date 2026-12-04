import type { WrittenLesson } from './index'

export const circ08: WrittenLesson = {
  id: 'circ-08',
  story: 'Every source has a load that extracts the most power from it. Radio engineers chase that load relentlessly. Power engineers avoid it at all costs. Both are right, and understanding why is the difference between a technician and an engineer.',
  sections: [
    {
      stage: 'history',
      title: 'Jacobi’s law and Edison’s refusal',
      blocks: [
        { kind: 'prose', text: `Around 1840 Moritz Hermann von Jacobi, working on electric motors driven by batteries in St Petersburg, noticed that a battery delivers the most power to a motor when the motor's resistance equals the battery's own. The result became known as **Jacobi's law** or the maximum power theorem. For a while it was read as a design rule: match the load to the source.

It is also, at that point, an efficiency of exactly 50 %. Half the energy is dissipated inside the source. Early dynamo designers who matched their machines to their loads built generators that wasted half their output as heat. Thomas Edison's team at Menlo Park around 1879 took the opposite view, and designed dynamos with very low internal resistance feeding loads of much higher resistance. Some contemporaries, reasoning from Jacobi's law, doubted it could be efficient; it was, at efficiencies well above what matching allows, and it set the pattern for power engineering ever since.

In communications the opposite choice prevailed. A telephone line, an antenna or a weak signal source has little power to spare, and the goal is to capture as much as possible. Matching became the central practice of telephone and radio engineering, extended in the twentieth century to complex impedances (conjugate matching) and to the reflectionless termination of transmission lines.` },
      ],
    },
    {
      stage: 'need',
      title: 'Two different objectives',
      blocks: [
        { kind: 'prose', text: `"Get the most out of this source" can mean two different things:

- **Maximum power** to the load, regardless of how much is wasted in the source. Right when the source is weak and its energy is free or unavoidable: an antenna, a sensor, an energy harvester, the last stage of a radio transmitter.
- **Maximum efficiency**, delivering the required power while wasting as little as possible. Right when the source's energy costs money or its losses must be removed as heat: the grid, a battery-powered device, a power converter.

These objectives demand opposite designs. Knowing which applies is the whole point of this lesson.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Where the power peaks',
      blocks: [
        { kind: 'prose', text: `Take a source with [[circ-07|Thévenin equivalent]] $V_{\\text{th}}$ behind $R_{\\text{th}}$, feeding a load $R_L$. 

With $R_L = 0$, the current is maximum but the load voltage is zero: no power. With $R_L$ infinite, the voltage is maximum but the current is zero: no power. In between, the power must peak.

Calculus shows it peaks at $R_L = R_{\\text{th}}$. There the load receives half the open-circuit voltage and half the short-circuit current, and the power is $V_{\\text{th}}^2/4R_{\\text{th}}$ — one quarter of the product of open-circuit voltage and short-circuit current.

But the same current flows through $R_{\\text{th}}$. With equal resistances, equal power is dissipated inside the source as in the load. Efficiency is 50 %. And as $R_L$ grows above $R_{\\text{th}}$, efficiency rises towards 100 % even though the delivered power falls.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A tug of war between current and voltage',
      blocks: [
        { kind: 'prose', text: `Power is voltage times current. Drawing more current from a source lowers its terminal voltage. Push too far either way and one of the two factors collapses. The peak is where the gain in current exactly balances the loss of voltage: half of each.

On the source's straight $V$–$I$ line, the power delivered at any point is the area of the rectangle under that point. The biggest rectangle that fits under a straight line sits at its midpoint.

Efficiency is a different question: what fraction of the energy the source produces ends up in the load? That is $R_L/(R_L + R_{\\text{th}})$ — the load's share of a series circuit. It depends only on the resistance ratio, and it is high only if the load is much larger than the source resistance. A power station connected through a few ohms of line to a city representing far less than an ohm of equivalent load would be absurd; real grids are designed so that the network's resistance is a tiny fraction of the load's.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Complex sources, and non-linear ones',
      blocks: [
        { kind: 'prose', text: `**AC sources.** With a source impedance $Z_s = R_s + jX_s$, maximum power transfer requires the load to be the **complex conjugate**, $Z_L = R_s - jX_s$: equal resistance, and opposite reactance so that the reactances cancel and the current is maximised. This is conjugate matching, central to [[circ-13|AC network analysis]] and radio design.

**Transmission lines.** A different notion of matching: terminating a line in its characteristic impedance means no reflection, so all incident power is absorbed. Mismatches cause reflections, standing waves and, for high power, local overvoltages. Coaxial systems are built around 50 or 75 Ω for this reason.

**Non-linear sources.** A solar cell or a wind turbine has a curved characteristic, not a straight line, and its curve moves with irradiance, temperature or wind speed. There is still a maximum power point, but it is not at a fixed load resistance. The condition becomes: the load's static resistance $V/I$ equals the source's incremental resistance $-\\dd V/\\dd I$. Since the curve keeps moving, the power converter must search for the peak continually: **maximum power point tracking** (MPPT). For a solar array, whose energy is free and whose cost is fixed, maximum power is exactly the right objective — and the converter itself is designed for maximum efficiency. Both objectives in one product.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The theorem and its price',
      blocks: [
        { kind: 'equation',
          tex: 'P_L = \\frac{V_{\\text{th}}^2\\,R_L}{(R_{\\text{th}} + R_L)^2}',
          name: 'Power delivered to a load',
          meaning: `Load power as a function of load resistance, for a source with Thévenin equivalent $V_{\\text{th}}$, $R_{\\text{th}}$. It rises from zero, peaks, and falls back to zero.`,
          symbols: [{ sym: 'P_L', desc: 'power in the load', unit: 'W' }] },
        { kind: 'derivation',
          title: 'Finding the peak',
          steps: [
            { tex: '\\frac{\\dd P_L}{\\dd R_L} = V_{\\text{th}}^2\\frac{(R_{\\text{th}} + R_L)^2 - 2R_L(R_{\\text{th}} + R_L)}{(R_{\\text{th}} + R_L)^4}', why: 'Differentiate with the quotient rule.' },
            { tex: '(R_{\\text{th}} + R_L) - 2R_L = 0 \;\\Rightarrow\; R_L = R_{\\text{th}}', why: 'Set the numerator to zero (the denominator is always positive) and cancel one factor.' },
            { tex: 'P_{\\max} = \\frac{V_{\\text{th}}^2}{4R_{\\text{th}}}', why: 'Substitute back. The second derivative is negative there, so this is a maximum.' },
          ],
          result: `Maximum power is delivered when the load equals the source resistance, and it is a quarter of $V_{\\text{th}}^2/R_{\\text{th}}$. The derivative is zero at the peak, so the power is insensitive to small mismatches: a load 20 % off the matched value still receives over 99 % of the maximum.` },
        { kind: 'equation',
          tex: '\\eta = \\frac{R_L}{R_L + R_{\\text{th}}}',
          name: 'Efficiency',
          meaning: `The fraction of the source's generated power that reaches the load. 50 % at the matched point; approaching 100 % only as the load resistance becomes much larger than the source’s.`,
          symbols: [{ sym: '\\eta', desc: 'efficiency', unit: '—' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Power and efficiency across the range',
      blocks: [
        { kind: 'example',
          title: 'A 9 V source behind 3 kΩ',
          given: `The divider of [[circ-07|the previous lesson]]: $V_{\\text{th}} = 9$ V, $R_{\\text{th}} = 3$ kΩ.`,
          find: `Load power and efficiency for loads of 1, 3, 9 and 30 kΩ.`,
          steps: [
            { text: `**1 kΩ:** current $9/4 = 2.25$ mA.`, tex: 'P = 2.25^2\\times1 = 5.06\\ \\mathrm{mW}, \\quad \\eta = 25\\ \\%' },
            { text: `**3 kΩ (matched):** current $1.5$ mA.`, tex: 'P = 1.5^2\\times3 = 6.75\\ \\mathrm{mW}, \\quad \\eta = 50\\ \\%' },
            { text: `**9 kΩ:** current $0.75$ mA.`, tex: 'P = 0.75^2\\times9 = 5.06\\ \\mathrm{mW}, \\quad \\eta = 75\\ \\%' },
            { text: `**30 kΩ:** current $0.273$ mA.`, tex: 'P = 0.273^2\\times30 = 2.23\\ \\mathrm{mW}, \\quad \\eta = 91\\ \\%' },
          ],
          answer: `The power peaks at 6.75 mW with the matched 3 kΩ load, at 50 % efficiency. Loads of 1 kΩ and 9 kΩ receive the same 5.06 mW — but at 25 % and 75 % efficiency respectively.`,
          check: `Symmetry: loads of $R_{\\text{th}}/k$ and $kR_{\\text{th}}$ receive equal power. If you need a given power and have the choice, take the larger load: same power, much less waste. That is the whole of power-engineering practice in one observation.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Who matches, and who does not',
      blocks: [
        { kind: 'prose', text: `**Matched:** radio receivers and antennas; RF amplifier stages; transmission lines terminated in their characteristic impedance to prevent reflections; energy harvesters (thermoelectric, piezoelectric, small RF) where every microwatt counts; audio and telephone lines historically (600 Ω).

**Tracked to the maximum power point:** solar arrays and wind turbines, whose energy is free, through converters that continuously adjust the effective load.

**Deliberately unmatched (load ≫ source):** the power grid, where network resistance is a small fraction of load resistance and transmission efficiency is well above 90 %; batteries, whose internal resistance is kept far below the load to limit heating and voltage sag; voltage amplifiers and instruments, whose input resistance is far above the source's to avoid loading; and audio amplifiers, whose output impedance is far below the loudspeaker's so that the amplifier controls the speaker's motion.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Choosing the objective',
      blocks: [
        { kind: 'prose', text: `**Ask what the scarce resource is.** If source energy is free and limited in power (sunlight, a received signal, waste heat), maximise power. If source energy costs money, or its heat must be removed, or the source must hold its voltage, maximise efficiency.

**Batteries.** Discharging a battery into a matched load would deliver its peak power, but it would dissipate the same power internally — overheating it, and in lithium cells risking thermal runaway. Battery systems are rated for currents far below the matched condition.

**Grid stiffness.** Distribution and transmission networks are designed so that load and generation changes cause only small voltage changes, which requires a source impedance far below the load impedance. Operating near the maximum-power condition of a line corresponds to the edge of voltage collapse; voltage stability studies of [[ps-10|stability]] are, at heart, about staying far from it.

**Matching networks.** Where matching is wanted but the impedances differ, transformers and LC networks transform one impedance into another without loss (ideally), so a 50 Ω amplifier can drive a 300 Ω antenna, or a low-voltage high-current source can be matched to a high-voltage load.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where the theorem misleads',
      blocks: [
        { kind: 'prose', text: `**It assumes the source is fixed.** The theorem tells you which *load* gets most power from a given source. If you can redesign the source, lowering $R_{\\text{th}}$ always increases both power and efficiency. Edison's insight was precisely to change the source rather than match to it.

**Linear sources only.** For non-linear sources, matching means equal static and incremental resistances at an operating point that moves; it must be tracked, not fixed.

**Current and voltage limits.** Real sources may not survive operation at the matched point: batteries overheat, converters current-limit, fuses blow.

**Efficiency is not in the theorem.** A designer who quotes "maximum power transfer" as a goal for a power system has misread it.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'c8q1', type: 'numeric',
      prompt: `A source has $V_{\\text{th}} = 24$ V and $R_{\\text{th}} = 2\\ \\Omega$. What is the maximum power it can deliver to a resistive load?`,
      answer: 72, unit: 'W', tolerance: 0.01,
      solution: `$P_{\\max} = V_{\\text{th}}^2/4R_{\\text{th}} = 576/8 = 72$ W, with a 2 Ω load. The source dissipates another 72 W internally.`,
      hint: `$V_{\\text{th}}^2/4R_{\\text{th}}$.`,
    },
    {
      id: 'c8q2', type: 'mcq',
      prompt: `What is the efficiency of power transfer when the load is matched to the source resistance?`,
      choices: [
        { text: `100 %`, why: 'Half the power is dissipated in the source.' },
        { text: `50 %`, correct: true, why: 'Correct. Equal resistances in series carry the same current and dissipate equal power.' },
        { text: `25 %`, why: 'Efficiency is $R_L/(R_L + R_{\\text{th}})$, which is 50 % when they are equal.' },
        { text: `It depends on the voltage`, why: 'Efficiency depends only on the resistance ratio.' },
      ],
      solution: `At the matched point, $R_L = R_{\\text{th}}$, the same current flows through both, so they dissipate equal power: 50 % efficiency. Maximum power and maximum efficiency are different objectives.`,
    },
    {
      id: 'c8q3', type: 'mcq',
      prompt: `Why are power grids designed so that network resistance is much smaller than load resistance, rather than matched?`,
      choices: [
        { text: `Because matching is impossible at high voltage`, why: 'Possible, just undesirable.' },
        { text: `To achieve high efficiency and a stiff voltage, since generated energy costs money and its loss heats the network`, correct: true, why: 'Correct.' },
        { text: `Because loads are non-linear`, why: 'Even for linear loads, matching would waste half the energy.' },
        { text: `Because maximum power transfer only applies to DC`, why: 'It applies to AC too, as conjugate matching.' },
      ],
      solution: `A matched grid would lose half of all generated energy in its lines and its voltage would collapse with load. Real networks lose a few per cent. The objective is efficiency and voltage regulation, which require $R_L \\gg R_{\\text{th}}$.`,
    },
    {
      id: 'c8q4', type: 'mcq',
      prompt: `For an AC source with impedance $10 + j5\\ \\Omega$, what load impedance receives maximum average power?`,
      choices: [
        { text: `$10 + j5\\ \\Omega$`, why: 'Equal reactances would add, not cancel.' },
        { text: `$10 - j5\\ \\Omega$`, correct: true, why: 'Correct: the complex conjugate.' },
        { text: `$11.2\\ \\Omega$ resistive`, why: 'Matching the magnitude with a pure resistance gives less than the maximum.' },
        { text: `$0\\ \\Omega$`, why: 'A short receives no power.' },
      ],
      solution: `Conjugate matching: equal resistance, opposite reactance. The reactances cancel round the loop, maximising current, and the resistances are matched, maximising the load's share. If only a resistive load is possible, the best choice is $|Z_s| = 11.2\\ \\Omega$, which gets less power than the conjugate load.`,
    },
    {
      id: 'c8q5', type: 'mcq',
      prompt: `Why must a solar inverter track the maximum power point continuously rather than set a fixed load once?`,
      choices: [
        { text: `Because the panel’s characteristic moves with irradiance and temperature, so the optimum operating point moves too`, correct: true, why: 'Correct.' },
        { text: `Because maximum power transfer is illegal for solar`, why: 'Not a thing.' },
        { text: `Because the grid voltage changes`, why: 'The inverter decouples the array from the grid; the array’s own curve is what moves.' },
        { text: `To keep efficiency at 50 %`, why: 'MPPT maximises array output; converter efficiency is a separate matter, typically 96–99 %.' },
      ],
      solution: `A solar array is a non-linear source whose I–V curve shifts as irradiance and temperature change: more light raises current, more heat lowers voltage. The maximum power point therefore moves throughout the day and with every passing cloud. The converter perturbs its operating point and follows the peak — maximum power tracking. Since sunlight is free, extracting maximum power is the right goal, while the converter itself is designed for maximum efficiency.`,
    },
  ],

  problems: [
    {
      id: 'c8p1', level: 1,
      statement: `A thermoelectric generator on a hot pipe produces 2.0 V open-circuit and has an internal resistance of $4.0\\ \\Omega$. Find the maximum power it can deliver and the load that achieves it. What power does a $12\\ \\Omega$ load receive, and at what efficiency?`,
      solution: `**Matched load:** $4.0\\ \\Omega$. $P_{\\max} = 2.0^2/(4 \\times 4.0) = 0.25$ W.

**12 Ω load:** $I = 2.0/16 = 0.125$ A; $P = 0.125^2 \\times 12 = 0.1875$ W; efficiency $12/16 = 75$ %.

For an energy harvester, the heat is waste anyway, so maximum power (matched load, 0.25 W) is the right objective. The 12 Ω load loses a quarter of the available power for an efficiency that does not matter.`,
      answer: `0.25 W into a matched 4 Ω load; 0.19 W at 75 % efficiency into 12 Ω. Matching is right here because the heat is free.`,
    },
    {
      id: 'c8p2', level: 2,
      statement: `A battery pack (open-circuit 400 V, internal resistance $0.10\\ \\Omega$) drives an electric-vehicle motor inverter. Find the theoretical maximum power, and the current and efficiency at that point. Then find the efficiency and pack heating at a realistic peak of 150 kW. Why is the vehicle never operated near the theoretical maximum?`,
      solution: `**Theoretical maximum:** matched load $0.10\\ \\Omega$ equivalent.

$$P_{\\max} = \\frac{400^2}{4 \\times 0.10} = 400\\ \\text{kW}, \\quad I = 2000\\ \\text{A}, \\quad V = 200\\ \\text{V}, \\quad \\eta = 50\\ \\%$$

The pack would also dissipate 400 kW internally.

**At 150 kW.** Solve $P = VI = (400 - 0.1I)I = 150\\,000$:

$$0.1I^2 - 400I + 150\\,000 = 0 \;\\Rightarrow\; I = \\frac{400 - \\sqrt{160\\,000 - 60\\,000}}{0.2} = \\frac{400 - 316.2}{0.2} = 419\\ \\text{A}$$

Terminal voltage $400 - 41.9 = 358$ V. Pack heating $0.1 \\times 419^2 = 17.6$ kW. Efficiency $358/400 = 89.5$ %.

**Why never near the maximum.**
- 400 kW of heat in a battery would destroy it in seconds; even the 17.6 kW at 150 kW is only tolerable for short bursts with active cooling.
- The voltage would sag to half, below the inverter's minimum operating voltage.
- Cell current ratings (and lithium plating, ageing) set limits far below 2000 A.
- Range: every joule dissipated in the pack is a joule not delivered to the wheels.

The design objective is efficiency, so the pack's internal resistance is made as low as practical (many cells in parallel, good interconnects) and the operating current stays well below the matched condition.`,
      answer: `Theoretical 400 kW at 2000 A and 50 % efficiency. At 150 kW: 419 A, 358 V, 17.6 kW of pack heating, 89.5 % efficiency. Heat, voltage limits, cell ratings and range all forbid operating near the matched point.`,
    },
    {
      id: 'c8p3', level: 3,
      statement: `A solar module’s measured I–V curve at fixed irradiance is: (0 V, 9.00 A), (10, 8.95), (20, 8.85), (25, 8.70), (28, 8.50), (30, 8.20), (32, 7.60), (34, 6.00), (36, 2.50).

Find the maximum power point and the corresponding load resistance. Show that it does not satisfy the linear matching rule with any single "internal resistance", and explain the condition that does hold. Then describe how a perturb-and-observe tracker finds it, and one way it can be fooled.`,
      solution: `**Power at each point** ($P = VI$): 0, 89.5, 177, 217.5, 238, **246**, 243.2, 204, 90 W.

**Maximum power point:** about 30 V, 8.2 A, **246 W**, with load resistance $30/8.2 = 3.66\\ \\Omega$. (A finer curve would place the peak between 30 and 32 V.)

**No single internal resistance.** If the module were a linear source, its "internal resistance" would be $V_{\\text{oc}}/I_{\\text{sc}} \\approx 36.6/9.0 = 4.1\\ \\Omega$, and the matched point would be at half the open-circuit voltage, about 18 V — where the real module delivers only about 160 W. The curve is not a straight line: nearly flat (current-source-like) at low voltage, steep (voltage-source-like) near open circuit. No fixed $R_{\\text{th}}$ describes it.

**The condition that does hold.** At the peak, $\\dd P/\\dd V = 0$:

$$\\frac{\\dd(VI)}{\\dd V} = I + V\\frac{\\dd I}{\\dd V} = 0 \;\\Rightarrow\; \\frac{V}{I} = -\\frac{\\dd V}{\\dd I}$$

The load's static resistance equals the module's *incremental* resistance at that point. From the data around 30 V: $-\\dd V/\\dd I \\approx (32 - 28)/(8.50 - 7.60) = 4.4\\ \\Omega$, against $V/I = 3.66\\ \\Omega$ — close, given the coarse data, and consistent with the peak lying slightly above 30 V. Matching is a local, incremental condition for a non-linear source.

**Perturb and observe.** The converter nudges its operating voltage by a small step, measures power, and keeps stepping in the same direction if power rose, reversing if it fell. It settles into a small oscillation around the peak.

**How it is fooled.**
- *Fast irradiance change.* If a cloud edge raises irradiance during a step, power rises even if the step went the wrong way; the tracker can walk away from the peak until conditions settle. Remedies: compare at consistent sampling, use incremental-conductance methods (which test $\\dd I/\\dd V = -I/V$ directly), or adaptive step sizes.
- *Partial shading.* With bypass diodes, a shaded string has several local maxima. Perturb-and-observe climbs the nearest one, which may not be the global peak. Remedies: periodic global sweeps of the whole voltage range.

**The engineering point.** The source objective is maximum power (sunlight is free), achieved by a tracker; the converter's own design objective is maximum efficiency (its losses are real). Both principles of this lesson coexist in one box.`,
      answer: `MPP ≈ 30 V, 8.2 A, 246 W, load ≈ 3.66 Ω — not at half $V_{\\text{oc}}$ as linear matching would predict. At the peak $V/I = -\\dd V/\\dd I$ (static equals incremental resistance). P&O steps and keeps direction while power rises; it is fooled by rapid irradiance changes and by multiple peaks under partial shading.`,
    },
  ],
}
