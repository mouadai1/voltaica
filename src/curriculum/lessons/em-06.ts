import type { WrittenLesson } from './index'

export const em06: WrittenLesson = {
  id: 'em-06',
  story: 'A coil opposes changes in its own current, and it can push a current in another coil that it never touches. These two facts, wrapped into two numbers \u2014 self-inductance and mutual inductance \u2014 turn the field theory of Faraday into circuit elements you can buy, measure and design with.',
  sections: [
    {
      stage: 'history',
      title: 'Henry\u2019s spark and Neumann\u2019s formula',
      blocks: [
        { kind: 'prose', text: `In 1832 Joseph Henry, teaching at the Albany Academy in New York, noticed that when he broke the circuit of a long coil connected to a battery, a bright spark jumped at the break \u2014 far brighter than with a short wire. The coil was inducing a voltage in itself. Henry published the observation of **self-induction** in 1832; Faraday, unaware of it, studied the same effect in 1834 and explained it in terms of his lines of force. The SI unit of inductance, the henry, honours Henry.

**Mutual** induction was Faraday's original discovery of 1831 \u2014 the ring with two coils ([[org-07|Faraday's ring]]): a changing current in one coil induced a current in the other.

In 1845 Franz Neumann gave the formula for the mutual inductance between two circuits as a double integral over their shapes, establishing that inductance is purely a matter of geometry (in non-magnetic surroundings). Maxwell treated self- and mutual inductances as the "electrokinetic" coefficients of a system of circuits, analogous to masses in mechanics \u2014 an analogy that still guides intuition.` },
      ],
    },
    {
      stage: 'need',
      title: 'From fields to circuit elements',
      blocks: [
        { kind: 'prose', text: `[[em-04|Faraday's law]] describes induction in terms of flux and fields. Circuit analysis needs something simpler: a relation between voltage and current at a pair of terminals. Inductance provides it.

**Self-inductance** $L$ links a coil's current to the flux it produces in itself, so that $v = L\\,\\dd i/\\dd t$. It is the element behind every [[circ-09|RL transient]], [[circ-10|resonant circuit]] and reactance.

**Mutual inductance** $M$ links one coil's current to the flux it produces in another, so that a changing current in one induces a voltage in the other. It is the basis of transformers, current transformers, wireless charging and, unwanted, of crosstalk and inductive interference.

These two quantities let engineers model machines, transformers, lines and cables as networks of inductances, and solve them with circuit theory.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Flux linkage per ampere',
      blocks: [
        { kind: 'prose', text: `A coil of $N$ turns carrying current $i$ produces flux $\\Phi$ through each of its turns. The total **flux linkage** is $\\lambda = N\\Phi$. In a linear magnetic environment, flux is proportional to current, so flux linkage is too:

$$\\lambda = Li$$

The constant of proportionality is the self-inductance. By Faraday's law, the induced voltage is $\\dd\\lambda/\\dd t = L\\,\\dd i/\\dd t$, opposing changes in current ([[em-05|Lenz]]).

Bring a second coil nearby. Some of the first coil's flux passes through the second. The flux linkage in coil 2 due to current in coil 1 is proportional to $i_1$:

$$\\lambda_{21} = M i_1$$

A remarkable fact (it follows from energy conservation, and Neumann's formula makes it explicit) is that $M_{21} = M_{12}$: the coupling is the same in both directions, however different the coils.

From the magnetic-circuit viewpoint ([[em-03|magnetic circuits]]), $L = N^2/\\mathcal{R}$, and for two coils sharing a core, $M = N_1N_2/\\mathcal{R}$ for the shared flux.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Inertia for current',
      blocks: [
        { kind: 'prose', text: `Inductance behaves like mass. A heavy object resists changes in velocity; an inductor resists changes in current. To change a current quickly you need a large voltage, just as a large force is needed to change velocity quickly. And just as a moving mass stores kinetic energy $\\tfrac12 mv^2$, a current in an inductor stores magnetic energy $\\tfrac12 Li^2$.

Try to stop that current instantly and the inductor produces whatever voltage it takes to keep it flowing for a moment \u2014 Henry's spark. Every relay coil, contactor and motor winding does this when switched off.

**Coupling coefficient.** Not all of one coil's flux reaches the other. The fraction is expressed by $k = M/\\sqrt{L_1L_2}$, between 0 (no coupling) and 1 (perfect coupling). Power transformers on a common iron core reach $k > 0.99$; air-cored coils a few centimetres apart may have $k$ of 0.1\u20130.3; wireless chargers typically 0.1\u20130.3.

**Dots.** On circuit diagrams, a dot at one end of each coupled winding marks ends that rise in voltage together. Current entering both dotted ends produces fluxes that add.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Energy, and where inductance comes from',
      blocks: [
        { kind: 'prose', text: `**Energy storage.** Building a current from zero to $I$ against the self-induced voltage requires work $\\int Li\\,\\dd i = \\tfrac12 LI^2$. This energy is stored in the magnetic field, at density $B^2/2\\mu$ throughout space ([[em-03|magnetic circuits]]); computing the field energy is an independent way to find $L$.

For two coupled coils, the stored energy is $\\tfrac12 L_1i_1^2 + \\tfrac12 L_2i_2^2 + Mi_1i_2$. Energy can never be negative for any combination of currents, which requires $M^2 \\le L_1L_2$, i.e. $k \\le 1$.

**Inductance is geometry.** In non-magnetic surroundings, inductance depends only on shape and size. More turns, larger area and shorter magnetic path raise it; it scales as $N^2$. With iron, it also depends on permeability and, through saturation, on current.

**Every conductor has inductance.** A straight wire about 1 mm across has roughly 1 \u00b5H per metre of length (depending on where the return path is). At 50 Hz this is trivial; at nanosecond switching edges it is not: a 10 cm lead with 100 nH and a current changing at 100 A/\u00b5s develops 10 V. Fast power electronics are designed around stray inductance.

**Leakage inductance.** In coupled windings, flux that links one winding but not the other behaves like a separate inductance in series with each winding. It limits short-circuit current in transformers, sets commutation times in rectifiers, and is either minimised or deliberately used.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The inductance relations',
      blocks: [
        { kind: 'equation',
          tex: 'v_1 = L_1\\frac{\\dd i_1}{\\dd t} + M\\frac{\\dd i_2}{\\dd t}, \\qquad v_2 = M\\frac{\\dd i_1}{\\dd t} + L_2\\frac{\\dd i_2}{\\dd t}',
          name: 'Coupled coils',
          meaning: `The voltage across each winding is its own self-induced voltage plus the voltage induced by the other\u2019s changing current. Signs follow the dot convention. In phasor form, $\\underline{V}_1 = j\\omega L_1\\underline{I}_1 + j\\omega M\\underline{I}_2$, and so on.`,
          symbols: [
            { sym: 'M', desc: 'mutual inductance', unit: 'H' },
            { sym: 'L_1, L_2', desc: 'self-inductances', unit: 'H' },
          ] },
        { kind: 'equation',
          tex: 'k = \\frac{M}{\\sqrt{L_1 L_2}}, \\qquad 0 \\le k \\le 1',
          name: 'Coupling coefficient',
          meaning: `The fraction of flux shared between two windings. Its upper limit of 1 follows from the requirement that stored magnetic energy is never negative.`,
          symbols: [{ sym: 'k', desc: 'coupling coefficient', unit: '\u2014' }] },
        { kind: 'equation',
          tex: 'W = \\tfrac12 L I^2, \\qquad L_{\\text{series}} = L_1 + L_2 \\pm 2M',
          name: 'Energy, and coupled coils in series',
          meaning: `Energy stored in an inductor. Two coupled coils connected in series have total inductance $L_1 + L_2 + 2M$ if their fluxes aid, and $L_1 + L_2 - 2M$ if they oppose. Measuring both gives $M$.`,
          symbols: [] },
        { kind: 'equation',
          tex: '\\frac{L}{\\ell} \\approx \\frac{\\mu_0}{\\pi}\\left[\\ln\\frac{d}{r} + \\frac14\\right]',
          name: 'Inductance of a two-wire line (per unit length, loop)',
          meaning: `For two parallel round conductors of radius $r$ at centre spacing $d \\gg r$, carrying go and return current. The logarithm comes from the external field; the $\\tfrac14$ from the field inside the conductors (uniform current). Closer spacing means less inductance \u2014 the reason cables have lower reactance than overhead lines.`,
          symbols: [
            { sym: 'd', desc: 'centre spacing', unit: 'm' },
            { sym: 'r', desc: 'conductor radius', unit: 'm' },
          ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Measuring coupling',
      blocks: [
        { kind: 'example',
          title: 'Two coils, two connections',
          given: `Two coils of 10 mH and 40 mH are wound on a common former with coupling coefficient 0.9.`,
          find: `Their mutual inductance and the total inductance when connected in series aiding and in series opposing.`,
          steps: [
            { text: `**Mutual inductance:**`, tex: 'M = k\\sqrt{L_1L_2} = 0.9\\sqrt{10\\times40} = 18\\ \\mathrm{mH}' },
            { text: `**Series aiding:**`, tex: 'L_a = 10 + 40 + 36 = 86\\ \\mathrm{mH}' },
            { text: `**Series opposing:**`, tex: 'L_o = 10 + 40 - 36 = 14\\ \\mathrm{mH}' },
          ],
          answer: `$M = 18$ mH; 86 mH aiding and 14 mH opposing.`,
          check: `Run it backwards: measuring 86 and 14 mH gives $4M = 72$, $M = 18$ mH. This is the standard way to measure mutual inductance with nothing but an inductance meter \u2014 and to find which ends of two windings to dot.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Self and mutual inductance at work',
      blocks: [
        { kind: 'prose', text: `**Transformers** ([[mach-01|the transformer]]): tightly coupled windings on a common core.

**Current transformers and Rogowski coils:** mutual inductance between a conductor and a measuring winding.

**Wireless power:** loosely coupled resonant coils for phone chargers, electric-vehicle pads and implanted medical devices (Problem 3).

**Ignition coils:** a coupled pair that converts an interrupted low-voltage current into tens of kilovolts.

**Inductors** for filters, energy storage in converters, current limiting (series reactors in substations), and harmonic tuning.

**Unwanted coupling:** crosstalk between adjacent cables and PCB traces; induced voltages on pipelines and telecommunication lines running parallel to power lines (a safety issue during earth faults); ground loops.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing with (and against) inductance',
      blocks: [
        { kind: 'prose', text: `**Suppress switching transients.** Every inductive load needs a path for its current when switched off: a freewheeling diode for DC coils, an RC snubber or varistor for AC coils and switches.

**Minimise loop inductance in fast circuits.** In power converters, the commutation loop \u2014 switch, diode, DC-link capacitor \u2014 is laid out as small as possible, often with laminated busbars where positive and negative conductors are separated by a thin insulating film, so their fields cancel. Overvoltage at turn-off is $L_{\\text{stray}}\\,\\dd i/\\dd t$.

**Use coupling deliberately.** Common-mode chokes couple two windings so that differential (load) current cancels its own flux while common-mode (noise) current sees high inductance.

**Watch saturation.** Inductance with iron falls when the core saturates; a choke rated for 10 mH may provide a fraction of that at high current.

**Induced voltages on parallel structures.** Long parallel runs of power cables and pipelines or telecom lines are assessed for induced voltage under fault conditions; mitigation includes separation, screening and bonding.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where a constant L is not enough',
      blocks: [
        { kind: 'prose', text: `**Non-linearity.** With iron, $L$ depends on current (saturation) and history (hysteresis). Circuit models then use a flux\u2013current curve rather than a constant.

**Frequency dependence.** At high frequency, current crowds to conductor surfaces, reducing internal inductance slightly and increasing resistance substantially; winding capacitance eventually dominates above the self-resonant frequency.

**Distributed effects.** For long lines and large windings, inductance and capacitance are spread out and the lumped model breaks down at high frequency \u2014 for example in the fast voltage surges between the turns of inverter-fed motor windings.

**Moving parts.** In machines, mutual inductances between stator and rotor change with rotor position; that variation is what produces torque, and machine models are built around it ([[mach-06|synchronous machines]]).` },
      ],
    },
  ],

  quiz: [
    {
      id: 'e6q1', type: 'numeric',
      prompt: `How much energy is stored in a 50 mH inductor carrying 4 A?`,
      answer: 0.4, unit: 'J', tolerance: 0.01,
      solution: `$W = \\tfrac12 LI^2 = \\tfrac12 \\times 0.05 \\times 16 = 0.40$ J. If interrupted, this energy must go somewhere \u2014 into an arc, a snubber, a diode path or a clamp.`,
      hint: `$\\tfrac12 LI^2$.`,
    },
    {
      id: 'e6q2', type: 'mcq',
      prompt: `How does a coil\u2019s self-inductance change if its turns are doubled on the same core?`,
      choices: [
        { text: `It doubles`, why: 'Inductance goes as $N^2$.' },
        { text: `It quadruples`, correct: true, why: 'Correct. $L = N^2/\\mathcal{R}$.' },
        { text: `It halves`, why: 'More turns mean more inductance.' },
        { text: `It is unchanged`, why: 'Turns matter strongly.' },
      ],
      solution: `Doubling the turns doubles the MMF and so the flux, and each unit of flux is linked by twice as many turns: four times the flux linkage per ampere.`,
    },
    {
      id: 'e6q3', type: 'mcq',
      prompt: `Two coils have $L_1 = 4$ mH and $L_2 = 9$ mH. What is the largest possible mutual inductance between them?`,
      choices: [
        { text: `13 mH`, why: 'That is the sum.' },
        { text: `6 mH`, correct: true, why: 'Correct. $M_{\\max} = \\sqrt{L_1L_2} = 6$ mH at $k = 1$.' },
        { text: `36 mH`, why: 'That is the product, without the square root.' },
        { text: `It has no limit`, why: 'Energy considerations limit $k \\le 1$.' },
      ],
      solution: `$M = k\\sqrt{L_1L_2}$ with $k \\le 1$, so $M \\le \\sqrt{36} = 6$ mH. A larger $M$ would allow currents for which the stored energy is negative, which is impossible.`,
    },
    {
      id: 'e6q4', type: 'mcq',
      prompt: `Why does a relay coil need a freewheeling diode when driven by a transistor?`,
      choices: [
        { text: `To speed up switching on`, why: 'It actually slows release slightly; the reason is protection.' },
        { text: `Because when the transistor turns off, the coil\u2019s inductance tries to keep the current flowing and would produce a large voltage spike across the transistor`, correct: true, why: 'Correct.' },
        { text: `To reduce the coil\u2019s resistance`, why: 'The diode does not affect resistance.' },
        { text: `To make the relay work on AC`, why: 'Not its purpose.' },
      ],
      solution: `$v = L\\,\\dd i/\\dd t$: interrupting the current abruptly makes $\\dd i/\\dd t$ huge and the voltage enormous \u2014 enough to destroy the transistor. The diode gives the current a path to circulate and decay through the coil's resistance, clamping the voltage to about one diode drop above the supply.`,
    },
    {
      id: 'e6q5', type: 'mcq',
      prompt: `Why do underground cables have much lower series inductance per kilometre than overhead lines?`,
      choices: [
        { text: `Because cables use copper and lines aluminium`, why: 'Inductance depends on geometry, not conductor metal.' },
        { text: `Because the conductors are much closer together, so less flux links the loop between them`, correct: true, why: 'Correct. Inductance grows with $\\ln(d/r)$.' },
        { text: `Because the soil absorbs the field`, why: 'Soil does not significantly affect the magnetic field at 50 Hz.' },
        { text: `Because cables are shorter`, why: 'Per kilometre, length does not matter.' },
      ],
      solution: `Loop inductance per unit length depends on $\\ln(d/r)$. Overhead phases are metres apart; cable cores, centimetres. The cable's inductance is typically a third or less of an overhead line's, while its capacitance is much higher \u2014 which is why long cables need reactive compensation.`,
    },
  ],

  problems: [
    {
      id: 'e6p1', level: 1,
      statement: `A 50 mH coil carries 2.0 A when its switch opens, interrupting the current in about 10 \u00b5s. Estimate the induced voltage and the energy that must be dissipated. What does a freewheeling diode change?`,
      solution: `$v \\approx L\\,\\Delta i/\\Delta t = 0.05 \\times 2/10^{-5} = 10$ kV. Energy $= \\tfrac12 \\times 0.05 \\times 4 = 0.1$ J.

That voltage would arc across the opening contacts or break down a transistor. With a freewheeling diode, the current continues through the diode and coil, decaying with time constant $L/R$; the voltage across the switch is clamped near the supply voltage, and the 0.1 J is dissipated harmlessly in the coil's resistance. The price is a slower release of the relay; a diode plus Zener speeds release while still clamping.`,
      answer: `About 10 kV spike, 0.1 J to dissipate; a diode clamps the voltage and lets the energy decay in the coil\u2019s resistance.`,
    },
    {
      id: 'e6p2', level: 2,
      statement: `A single-phase overhead line has two conductors of 5 mm radius at 0.30 m spacing. Find its loop inductance and reactance per kilometre at 50 Hz. Compare with a cable whose conductors (same radius) are 15 mm apart.`,
      solution: `**Overhead line:**

$$\\frac{L}{\\ell} = \\frac{\\mu_0}{\\pi}\\left[\\ln\\frac{0.30}{0.005} + \\tfrac14\\right] = 4\\times10^{-7}\\,[4.094 + 0.25] = 1.74\\ \\mu\\text{H/m}$$

Per km: 1.74 mH; reactance $2\\pi \\times 50 \\times 1.74\\times10^{-3} = 0.55\\ \\Omega$/km.

**Cable, 15 mm spacing:**

$$4\\times10^{-7}\\,[\\ln 3 + 0.25] = 4\\times10^{-7} \\times 1.349 = 0.54\\ \\mu\\text{H/m}$$

Per km: 0.54 mH; reactance 0.17 \u03a9/km \u2014 under a third of the line's.

The logarithm makes inductance only weakly sensitive to spacing: a twenty-fold reduction in spacing cuts it by a factor of about 3. The consequence for voltage drop is real: on a feeder with the same resistance, the cable has a much smaller $XQ/V$ term.`,
      answer: `Overhead: 1.74 mH/km, 0.55 \u03a9/km at 50 Hz. Cable: 0.54 mH/km, 0.17 \u03a9/km \u2014 under a third.`,
    },
    {
      id: 'e6p3', level: 3,
      statement: `An electric-vehicle wireless charger uses two identical 24 \u00b5H coils at 85 kHz, with coupling $k = 0.20$ and coil quality factors $Q = 300$. Both are tuned with series capacitors.

Find the mutual inductance, the tuning capacitance, and the maximum link efficiency using $\\eta_{\\max} = \\frac{k^2Q_1Q_2}{\\left(1 + \\sqrt{1 + k^2Q_1Q_2}\\right)^2}$. How does efficiency change if misalignment drops $k$ to 0.10? Explain why resonance is essential with such weak coupling.`,
      solution: `**Mutual inductance:** $M = k\\sqrt{L_1L_2} = 0.2 \\times 24 = 4.8\\ \\mu$H.

**Tuning capacitance:** $C = 1/(\\omega^2L) = 1/((2\\pi \\times 85\\,000)^2 \\times 24\\times10^{-6}) = 1/(2.852\\times10^{11} \\times 2.4\\times10^{-5}) = 146$ nF.

**Efficiency at $k = 0.20$:** $k^2Q_1Q_2 = 0.04 \\times 90\\,000 = 3600$; $\\sqrt{3601} = 60.0$.

$$\\eta = \\frac{3600}{61.0^2} = \\frac{3600}{3721} = 96.7\\ \\%$$

**At $k = 0.10$:** $k^2Q^2 = 900$; $\\sqrt{901} = 30.0$; $\\eta = 900/31.0^2 = 93.6$ %.

Halving the coupling costs only about three points of link efficiency \u2014 because the figure of merit $kQ$ is still large (30). The load and converter must, however, re-tune their operating point to stay at the optimum, and the currents in the coils rise.

**Why resonance is essential.** With $k = 0.2$, 80 % of the primary's flux misses the secondary; the uncoupled part acts as a large leakage inductance. Without compensation, driving enough current through that inductance would require a huge reactive power, and the secondary would deliver little real power for its size. Series capacitors resonate with each coil's inductance, cancelling its reactance at 85 kHz. The source then sees mostly the reflected load resistance, and real power is transferred efficiently through the weak mutual coupling. The product $kQ$ \u2014 coupling times quality \u2014 is what matters, not coupling alone: high-Q coils compensate for weak coupling.

**Design consequences:** litz wire and ferrite backing plates to raise $Q$ and $k$; aluminium shielding to contain stray fields; frequency or impedance tuning to track misalignment; and limits on stray field for human exposure and on foreign metal objects heating in the gap.`,
      answer: `$M = 4.8\\ \\mu$H; $C \\approx 146$ nF; $\\eta_{\\max} \\approx 96.7$ % at $k = 0.2$ and \u2248 93.6 % at $k = 0.1$. Resonant tuning cancels the large leakage reactance so that the weak mutual coupling can transfer real power; the figure of merit is $kQ$.`,
    },
  ],
}
