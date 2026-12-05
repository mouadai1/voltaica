import type { WrittenLesson } from './index'

export const elec02: WrittenLesson = {
  id: 'elec-02',
  sections: [
    {
      stage: 'history',
      title: 'From a valve to a junction',
      blocks: [
        { kind: 'prose', text: `The first practical one-way valve for current was not a semiconductor. In 1904 **John Ambrose Fleming**, adviser to Marconi, patented the *oscillation valve*: a heated filament and a metal plate in a vacuum bulb. Electrons boiled off the filament could reach the plate, but nothing could flow back. For forty years thermionic diodes rectified mains in every radio set.

The semiconductor version was the crystal detector, which worked without anyone knowing why ([[elec-01|semiconductor physics]]). Its theory began with **Walter Schottky**, who explained rectification at a metal–semiconductor contact in 1938–39, and with **Nevill Mott** working on the same problem in Britain. **Clarence Zener** explained in 1934 how a very strong field could tear electrons out of their bonds — the mechanism later used in voltage-reference diodes that bear his name.

The pn junction itself was found by **Russell Ohl** in 1940. Its full theory was published in 1949 by **William Shockley** at Bell Labs, who derived the exponential current–voltage law from the physics of minority carriers diffusing across the junction. That equation, $I = I_S(e^{V/V_T} - 1)$, is the most used non-linear equation in electronics. Silicon junction rectifiers replaced vacuum diodes and selenium plates through the 1950s and 1960s, and today a single wafer carries billions of junctions.` },
      ],
    },
    {
      stage: 'need',
      title: 'One direction only',
      blocks: [
        { kind: 'prose', text: `Almost every electronic circuit needs DC, and almost all electricity is delivered as AC. Something must let current through one way and block it the other: a **rectifier**.

The same one-way property is needed everywhere else: protecting circuits from reversed batteries, catching the inductive kick when a relay switches off ([[circ-08|inductor transients]]), detecting radio signals, clamping voltages, and steering current in every power converter. Diodes also give a voltage that depends predictably on temperature (thermometers), a nearly constant voltage in reverse breakdown (references and protection), light (LEDs) and a current from light (photodiodes, solar cells).

To use any of these well you must know how a junction behaves forward, backward, and in transition between the two.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'What happens when p meets n',
      blocks: [
        { kind: 'prose', text: `Join p-type silicon, full of holes, to n-type silicon, full of electrons. At the boundary the concentrations are wildly unequal, so carriers diffuse: holes into the n side, electrons into the p side, where they recombine.

Each carrier that leaves exposes a fixed ionised dopant atom it can no longer neutralise: negative acceptors on the p side, positive donors on the n side. A thin layer on each side of the junction is stripped of free carriers — the **depletion region** — and filled with this fixed charge. The charge creates an electric field pointing from n to p, which pushes carriers back the way they came.

Equilibrium is reached when the field's drift exactly balances diffusion. The field corresponds to a **built-in potential** of about 0.6–0.9 V across a silicon junction — a step in potential energy that most carriers cannot climb.

**Forward bias** (p positive): the applied voltage lowers the step. The number of carriers with enough energy to cross grows *exponentially* with the reduction, because carriers' energies follow the Boltzmann distribution. Holes pour into the n side and electrons into the p side, becoming minority carriers there, diffusing and recombining. That flow is the forward current.

**Reverse bias** (n positive): the step grows; almost nobody crosses. What remains is a tiny current of minority carriers that wander up to the junction and are swept across by the field — the saturation current $I_S$, often femtoamps to nanoamps.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A hill that the voltage raises and lowers',
      blocks: [
        { kind: 'prose', text: `Imagine carriers as marbles rattling around in a box, with a hill in the middle. Their jiggling energies follow a steep distribution: most have little energy, very few have a lot. Only marbles with more energy than the hill's height get over.

Lower the hill by a small amount, and a much larger share gets over — not twice as many, but exponentially more. With silicon at room temperature, every 60 mV off the hill multiplies the number getting over by **ten**. That is why a diode seems to do "nothing" up to about 0.5 V and then conducts heavily by 0.7 V: across that 0.2 V the current has risen by a factor of about 2000.

So the familiar "0.7 V drop" is not a threshold. It is simply where an exponential curve happens to reach milliamps for a typical small diode. At microamps the same diode sits at 0.45 V; at an amp at perhaps 0.9 V.

Raise the hill (reverse bias) and almost nothing crosses — until the field in the thin depletion region becomes so strong that it either tears electrons from bonds (Zener tunnelling, below about 5 V) or accelerates carriers enough to knock out more carriers in an avalanche (above about 6 V). Then the current rises abruptly at an almost fixed voltage: **breakdown**. Normal diodes are never meant to reach it; Zener and avalanche diodes are designed to live there.` },
        { kind: 'sim', sim: 'diode-lab', title: 'The diode bench', caption: 'A silicon diode with a series resistor on an adjustable supply. Blue is the diode’s law; yellow is the load line; the operating point is where they meet.', task: 'Four experiments. (1) Switch to the log axis: the exponential becomes a straight line, one decade per 59 mV. (2) Raise the supply from 2 V to 10 V: the current quadruples but the diode voltage rises only about 40 mV. (3) Heat the junction from 25 °C to 125 °C at fixed supply: the forward voltage falls about 1.7 mV per kelvin. (4) Raise the ideality factor to 2: the slope halves — that is what recombination in the depletion region does to a real diode at low current.' },
      ],
    },
    {
      stage: 'physics',
      title: 'Inside the junction',
      blocks: [
        { kind: 'prose', text: `**The depletion region** extends further into the more lightly doped side, because the total exposed charge on each side must balance: $N_A x_p = N_D x_n$. Its width is a fraction of a micrometre in typical junctions and grows with the square root of reverse voltage. The more lightly doped side therefore sets the breakdown voltage: power diodes have a long, lightly doped "drift" region precisely to spread the field out.

**Junction capacitance.** The depletion region is a layer of separated charge, like a capacitor whose plate spacing grows with reverse voltage. Its capacitance falls as reverse bias rises — the basis of the **varactor** used to tune oscillators electronically.

**Stored charge and reverse recovery.** Under forward conduction, the neutral regions fill with excess minority carriers. When the voltage is suddenly reversed, these carriers must be removed before the junction can block: for a short time the diode conducts *backwards*, a **reverse-recovery** current, before the field re-establishes. In fast converters this transient causes losses and electromagnetic noise. Fast-recovery diodes shorten lifetime deliberately ([[elec-01|lifetime]]); **Schottky diodes**, made from a metal–semiconductor contact with majority carriers only, have essentially none.

**Temperature.** $I_S$ grows very rapidly with temperature (it contains $n_i^2$). At constant current the forward voltage therefore falls — typically 1.5–2 mV per kelvin for silicon. A diode is a thermometer.

**Light.** In direct-gap materials, forward-current recombination emits photons at $E_g$: an LED. In any material, photons absorbed near the junction create carriers that the built-in field separates, giving a current with no bias at all: a photodiode or solar cell.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The diode equations',
      blocks: [
        { kind: 'equation',
          tex: 'I = I_S\\left(e^{V/nV_T} - 1\\right), \\qquad V_T = \\frac{kT}{q} \\approx 25.7\\ \\text{mV at } 25\\,°\\text{C}',
          name: 'Shockley diode equation',
          meaning: `Current rises exponentially with forward voltage and saturates at $-I_S$ in reverse. The ideality factor $n$ is 1 for ideal diffusion current and approaches 2 where recombination in the depletion region dominates.`,
          symbols: [
            { sym: 'I_S', desc: 'saturation current', unit: 'A' },
            { sym: 'n', desc: 'ideality factor (1–2)', unit: '' },
            { sym: 'V_T', desc: 'thermal voltage', unit: 'V' },
          ] },
        { kind: 'equation',
          tex: '\\Delta V = nV_T \\ln\\frac{I_2}{I_1} \\quad\\Rightarrow\\quad 59\\ \\text{mV per decade of current} \\;(n = 1)',
          name: 'Voltage per decade',
          meaning: `Inverting the exponential: every tenfold change in current changes the voltage by $nV_T\\ln 10$. This is why diode voltage is so insensitive to current.`,
          symbols: [] },
        { kind: 'equation',
          tex: 'V_{bi} = V_T \\ln\\frac{N_A N_D}{n_i^2}, \\qquad W = \\sqrt{\\frac{2\\varepsilon_s (V_{bi} + V_R)}{q}\\left(\\frac{1}{N_A} + \\frac{1}{N_D}\\right)}',
          name: 'Built-in potential and depletion width',
          meaning: `The built-in step and the width of the depletion region for an abrupt junction under reverse bias $V_R$.`,
          symbols: [
            { sym: 'V_{bi}', desc: 'built-in potential', unit: 'V' },
            { sym: 'W', desc: 'depletion width', unit: 'm' },
            { sym: '\\varepsilon_s', desc: 'permittivity of silicon (11.7 ε₀)', unit: 'F/m' },
          ] },
        { kind: 'equation',
          tex: 'r_d = \\frac{dV}{dI} = \\frac{nV_T}{I}',
          name: 'Small-signal resistance',
          meaning: `For small changes around an operating current, the diode looks like a resistance that falls as current rises: about 26 Ω at 1 mA, 2.6 Ω at 10 mA.`,
          symbols: [{ sym: 'r_d', desc: 'dynamic resistance', unit: 'Ω' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Solving a diode circuit',
      blocks: [
        { kind: 'example',
          title: 'Operating point by iteration',
          given: `A silicon diode with $I_S = 10^{-14}\\ \\text{A}$, $n = 1$, at 25 °C ($V_T = 25.69\\ \\text{mV}$), in series with $1\\ \\text{k}\\Omega$ across a $5\\ \\text{V}$ supply. (This is the bench's default setting.)`,
          find: `The diode voltage at 1 mA, the operating point, and the voltage change for a tenfold current change.`,
          steps: [
            { text: `**At 1 mA**, invert the equation:`, tex: 'V = V_T \\ln\\frac{I}{I_S} = 0.02569 \\ln\\frac{10^{-3}}{10^{-14}} = 0.651\\ \\text{V}' },
            { text: `**Operating point.** The diode and resistor must agree: $I = (5 - V)/1000$. Guess $V = 0.7\\ \\text{V}$:`, tex: 'I = \\frac{5 - 0.7}{1000} = 4.30\\ \\text{mA} \\;\\Rightarrow\\; V = 0.02569 \\ln\\frac{4.30\\times10^{-3}}{10^{-14}} = 0.688\\ \\text{V}' },
            { text: `**Iterate once more:**`, tex: 'I = \\frac{5 - 0.688}{1000} = 4.312\\ \\text{mA} \\;\\Rightarrow\\; V = 0.688\\ \\text{V} \\quad (\\text{converged})' },
            { text: `**Per decade:**`, tex: '\\Delta V = 0.02569 \\ln 10 = 59.2\\ \\text{mV}' },
          ],
          answer: `0.651 V at 1 mA; operating point 0.688 V and 4.31 mA (about 3 mW in the diode); 59.2 mV per decade of current.`,
          check: `The iteration converges in two steps because the diode voltage depends only logarithmically on current: a 10 % error in the current guess moves the voltage by only 2.4 mV. The "0.7 V" rule of thumb is good to 2 %. The bench, at its default settings, shows the same point.` },
        { kind: 'example',
          title: 'Depletion region of a junction',
          given: `An abrupt silicon junction with $N_A = 10^{17}$ and $N_D = 10^{16}\\ \\text{cm}^{-3}$, $n_i = 10^{10}\\ \\text{cm}^{-3}$, at 300 K ($V_T = 25.85\\ \\text{mV}$), no applied bias.`,
          find: `The built-in potential and the depletion width, and how it divides between the two sides.`,
          steps: [
            { text: `**Built-in potential:**`, tex: 'V_{bi} = 0.02585 \\ln\\frac{10^{17}\\times10^{16}}{10^{20}} = 0.02585 \\times 29.93 = 0.774\\ \\text{V}' },
            { text: `**Width**, with $\\varepsilon_s = 11.7 \\times 8.854\\times10^{-14} = 1.036\\times10^{-12}\\ \\text{F/cm}$:`, tex: 'W = \\sqrt{\\frac{2 \\times 1.036\\times10^{-12} \\times 0.774}{1.602\\times10^{-19}}\\left(10^{-17} + 10^{-16}\\right)} = 3.32\\times10^{-5}\\ \\text{cm} = 0.332\\ \\mu\\text{m}' },
            { text: `**Split**, from charge balance $N_Ax_p = N_Dx_n$:`, tex: 'x_n = W\\frac{N_A}{N_A + N_D} = 0.302\\ \\mu\\text{m}, \\qquad x_p = 0.030\\ \\mu\\text{m}' },
          ],
          answer: `$V_{bi} = 0.774\\ \\text{V}$; $W = 0.33\\ \\mu\\text{m}$, of which 91 % lies on the lightly doped n side.`,
          check: `The depletion region is a third of a micrometre — about a thousand atoms — and sits almost entirely in the lighter-doped side. Reverse bias of 10 V would widen it by $\\sqrt{10.77/0.774} = 3.7$ times. High-voltage diodes exploit exactly this, with drift regions tens of micrometres thick.` },
      ],
    },
    {
      stage: 'applications',
      title: 'What diodes do',
      blocks: [
        { kind: 'prose', text: `**Rectification.** A half-wave rectifier uses one diode; a **full-wave bridge** uses four, so both half-cycles charge a reservoir capacitor. Between peaks the capacitor supplies the load and its voltage sags by the **ripple** $\\Delta V \\approx I/(2fC)$ for a full-wave bridge. Diodes conduct only in short, high pulses near each peak — which is why rectifier-capacitor power supplies draw distorted current from the mains ([[pe-02|rectifiers]]).

**Freewheeling and clamping.** A diode across a relay coil or inductive load gives the stored current a path when the switch opens, preventing a destructive voltage spike. In every switching converter a diode (or a transistor acting as one) carries the inductor current during the off-time.

**Voltage references and protection.** Zener diodes hold a nearly constant reverse voltage; transient-voltage-suppressor diodes absorb surges.

**Signal and logic.** Detectors in radios, clamps on inputs, and diode logic in early computers.

**Sensing.** The forward voltage's temperature coefficient makes the diode — usually a transistor's base–emitter junction — the temperature sensor inside almost every integrated circuit.

**Light.** LEDs for lighting and displays, laser diodes for fibre optics, photodiodes for communication and measurement, and solar cells — large-area photodiodes run in their power-generating quadrant ([[ren-01|photovoltaics]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Choosing and using diodes',
      blocks: [
        { kind: 'prose', text: `**Ratings that matter.** Repetitive peak reverse voltage ($V_{RRM}$), average and surge forward current, forward voltage at rated current, reverse leakage at high temperature, reverse-recovery time and charge, and junction-to-case thermal resistance.

**Dissipation.** Power in a conducting diode is roughly $V_F \\times I$: a 1 A rectifier at 1 V dissipates a watt, which must be conducted away. Forward voltage falls with temperature, so paralleled diodes do *not* share current well — the hotter one takes more and gets hotter still. Parallel them only with care, or with ballast resistance.

**Choose by speed.** Standard rectifiers (microseconds of recovery) for 50/60 Hz; fast-recovery or ultrafast diodes for switching converters; Schottky diodes for low voltage (lower forward drop, no recovery, but higher leakage and voltage limited to around 200 V in silicon); silicon-carbide Schottkys for high-voltage fast switching.

**Margin on reverse voltage.** Choose $V_{RRM}$ well above the highest working reverse voltage, including surges and ringing — commonly 1.5–2 times.

**Respect leakage when hot.** A Schottky diode leaking milliamps at 125 °C can, in a poorly cooled design, heat itself into thermal runaway.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where the diode equation is not enough',
      blocks: [
        { kind: 'prose', text: `**Series resistance.** At high current the voltage across the neutral regions, contacts and leads adds to the junction voltage, and the I–V curve bends from exponential towards linear. Datasheets show this.

**High injection.** When injected minority carriers approach the majority density, the ideality factor rises towards 2 again.

**Reverse current is not $I_S$.** In silicon at room temperature, generation in the depletion region and surface leakage usually exceed the ideal saturation current by orders of magnitude.

**Dynamic behaviour.** The static equation says nothing about junction capacitance, stored charge or reverse recovery. In fast circuits these dominate.

**Breakdown is outside the model.** The equation predicts a constant reverse current forever; real diodes break down at a voltage the equation does not contain.

**Temperature changes everything at once.** $I_S$, $V_T$, leakage and series resistance all move with temperature, and with them the operating point. Self-heating at high current can make a static calculation wrong by tens of millivolts.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'e2q1', type: 'mcq',
      prompt: `Why is the "0.7 V" forward voltage of a silicon diode not a true threshold?`,
      choices: [
        { text: `Because the current rises exponentially with voltage at all voltages; 0.7 V is merely where it reaches milliamps for a typical small diode`, correct: true, why: 'Correct. There is no voltage at which conduction switches on; at 0.45 V a small diode passes microamps, at 0.7 V milliamps.' },
        { text: `Because diodes conduct equally in both directions below 0.7 V`, why: 'Below forward conduction the diode still blocks reverse current; the two directions are never symmetrical.' },
        { text: `Because the threshold is actually 0.3 V`, why: '0.3 V is a rough figure for germanium or Schottky diodes at milliamps, and also not a threshold.' },
        { text: `Because it depends only on temperature`, why: 'It depends on current, device area ($I_S$) and temperature.' },
      ],
      solution: `$I = I_S e^{V/V_T}$ increases by a factor of ten for every 59 mV, at every voltage. Plotted on a linear scale from 0 to 1 V with a milliamp scale, the curve hugs zero and then shoots up near 0.6–0.7 V, giving the impression of a threshold. On a log scale it is a straight line with no corner at all. The "0.7 V" is a good working approximation for small diodes at milliamps, nothing more.`,
    },
    {
      id: 'e2q2', type: 'numeric',
      prompt: `A diode carries 1 mA at 0.650 V. Assuming $n = 1$ and $V_T = 25.7\\ \\text{mV}$, what is its forward voltage at 100 mA (ignore series resistance)?`,
      answer: 0.768, unit: 'V', tolerance: 0.005,
      solution: `Two decades of current at 59.2 mV per decade:

$$V = 0.650 + 0.0257 \\ln 100 = 0.650 + 0.118 = 0.768\\ \\text{V}$$

In a real diode, series resistance would add to this at 100 mA.`,
      hint: `Each tenfold current increase adds $V_T\\ln 10$.`,
    },
    {
      id: 'e2q3', type: 'numeric',
      prompt: `A full-wave bridge rectifier on 50 Hz feeds a reservoir capacitor of $4700\\ \\mu\\text{F}$ supplying a steady 1 A load. Estimate the peak-to-peak ripple voltage, in volts.`,
      answer: 2.13, unit: 'V', tolerance: 0.02,
      solution: `The capacitor is recharged twice per mains cycle (every 10 ms) and supplies the load in between:

$$\\Delta V \\approx \\frac{I}{2fC} = \\frac{1}{2 \\times 50 \\times 4700\\times10^{-6}} = 2.13\\ \\text{V}$$

This slightly overestimates, because the recharge pulse takes part of the interval; it is the standard design estimate.`,
      hint: `$\\Delta V = I\\,\\Delta t / C$ with $\\Delta t = 1/(2f)$.`,
    },
    {
      id: 'e2q4', type: 'mcq',
      prompt: `What causes reverse-recovery current in a pn diode?`,
      choices: [
        { text: `Excess minority carriers stored in the neutral regions during forward conduction, which must be removed before the junction can block`, correct: true, why: 'Correct. Until the stored charge is swept out or recombines, the diode conducts in reverse.' },
        { text: `Breakdown of the junction`, why: 'Breakdown happens at high reverse voltage, not at every turn-off.' },
        { text: `The resistance of the leads`, why: 'Lead resistance cannot make current flow backwards.' },
        { text: `It occurs only in Schottky diodes`, why: 'The opposite: Schottky diodes carry majority carriers only and have essentially no stored charge.' },
      ],
      solution: `Forward current fills the neutral regions near the junction with injected minority carriers. When the applied voltage reverses, those carriers are still there; they flow back across the junction as a reverse current until they are removed, after which the depletion region re-forms and the diode blocks. The charge removed, $Q_{rr}$, and the time taken, $t_{rr}$, cause switching losses and noise in converters.`,
    },
    {
      id: 'e2q5', type: 'mcq',
      prompt: `Who derived the exponential current–voltage law of the pn junction from minority-carrier diffusion, and when?`,
      choices: [
        { text: `Fleming, 1904`, why: 'Fleming invented the thermionic valve diode.' },
        { text: `Shockley, 1949`, correct: true, why: 'Correct. Shockley’s 1949 paper on pn junctions and junction transistors derived the ideal diode equation.' },
        { text: `Ohl, 1940`, why: 'Ohl discovered the junction experimentally; he did not derive its law.' },
        { text: `Zener, 1934`, why: 'Zener explained field-induced breakdown, not forward conduction.' },
      ],
      solution: `Ohl found the pn junction in 1940; Schottky and Mott had explained metal–semiconductor rectifiers in 1938–39. William Shockley's 1949 paper derived the ideal pn junction equation from carrier diffusion and recombination, laying the theoretical basis for the junction transistor he had conceived the year before.`,
    },
  ],

  problems: [
    {
      id: 'e2p1', level: 1,
      statement: `An LED with a forward voltage of about 2.0 V at 10 mA is to be run at 10 mA from a 5 V supply. Find the series resistor and its dissipation. Why must LEDs be driven through a resistor or current source rather than directly from a voltage?`,
      solution: `**Resistor:**

$$R = \\frac{5 - 2.0}{0.010} = 300\\ \\Omega$$

The nearest standard value is 300 Ω (E24) or 330 Ω (E12), which gives about 9 mA.

**Dissipation:** $P = I^2R = 0.010^2 \\times 300 = 30\\ \\text{mW}$ — a quarter-watt resistor is ample.

**Why a resistor.** An LED is a diode: current depends exponentially on voltage. A few tens of millivolts change the current by a factor of ten, and the forward voltage varies between devices and falls with temperature. Connected directly to 2.0 V, one LED might pass 1 mA and the next 50 mA, and as it heats its voltage falls and its current rises further. The resistor converts the steep exponential into a gentle linear dependence on supply voltage, so the current is set mainly by $R$.`,
      answer: `$300\\ \\Omega$ (or 330 Ω), dissipating about 30 mW. A resistor or current source is needed because the diode's exponential law makes current extremely sensitive to voltage and temperature.`,
    },
    {
      id: 'e2p2', level: 2,
      statement: `The diode of the worked example ($I_S = 10^{-14}\\ \\text{A}$ at 25 °C) carries a constant 4.31 mA. Between 25 °C and 125 °C its saturation current grows by a factor of about $1.23\\times10^5$ (from the standard temperature law), and $V_T$ rises to 34.3 mV. Find the forward voltage at 125 °C and the average temperature coefficient. Then explain how a diode can be used as a thermometer, and why two currents are better than one.`,
      solution: `**At 125 °C:** $I_S = 10^{-14} \\times 1.23\\times10^5 = 1.23\\times10^{-9}\\ \\text{A}$.

$$V = 0.0343 \\ln\\frac{4.31\\times10^{-3}}{1.23\\times10^{-9}} = 0.0343 \\times 15.07 = 0.517\\ \\text{V}$$

The bench gives the same value. From 0.688 V at 25 °C:

$$\\frac{\\Delta V}{\\Delta T} = \\frac{0.517 - 0.688}{100} = -1.7\\ \\text{mV/K}$$

Two effects compete: $V_T$ rises with $T$ (pushing $V$ up), but $I_S$ rises far faster (pulling it down). The second wins.

**As a thermometer.** At constant current, forward voltage falls almost linearly with temperature. But its absolute value depends on $I_S$, which varies from device to device — so a single diode needs individual calibration.

**Two currents.** Measure the voltage at two currents with a fixed ratio $N = I_2/I_1$:

$$V_2 - V_1 = nV_T\\ln N = \\frac{nk\\ln N}{q}\\,T$$

$I_S$ cancels. With $N = 8$ the difference is 53.8 mV at 300 K and changes by 0.179 mV per kelvin, proportional to *absolute* temperature and set only by physical constants, the ideality factor and a current ratio. This PTAT principle is how the temperature sensor inside almost every processor works, and the basis of bandgap voltage references.`,
      answer: `0.517 V at 125 °C, a coefficient of about −1.7 mV/K. Using two currents, $\\Delta V = (nkT/q)\\ln N$ removes $I_S$ and gives a voltage proportional to absolute temperature.`,
    },
    {
      id: 'e2p3', level: 3,
      statement: `A bridge rectifier and capacitor supply a 12 V, 2 A load from a 50 Hz transformer secondary. The regulator after the capacitor needs at least 14 V at its input. Each conducting diode drops 0.9 V at the peak current. Choose the reservoir capacitor for a ripple of 2 V, find the required transformer secondary RMS voltage, and estimate the peak diode current if conduction occupies about 2 ms of each 10 ms half-cycle.`,
      solution: `**Capacitor.** For 2 V ripple:

$$C = \\frac{I}{2f\\Delta V} = \\frac{2}{2 \\times 50 \\times 2} = 10\\,000\\ \\mu\\text{F}$$

**Peak voltage needed.** The trough of the ripple must stay at 14 V, so the capacitor peaks at $14 + 2 = 16\\ \\text{V}$. Two diodes conduct at a time in a bridge, so the secondary peak must be

$$V_{pk} = 16 + 2 \\times 0.9 = 17.8\\ \\text{V} \\;\\Rightarrow\\; V_{RMS} = \\frac{17.8}{\\sqrt2} = 12.6\\ \\text{V}$$

Allow for mains voltage 10 % low: choose a $14\\ \\text{V}$ RMS secondary, or more.

**Peak diode current.** The charge delivered to the load in each 10 ms half-cycle, $2\\ \\text{A} \\times 10\\ \\text{ms} = 20\\ \\text{mC}$, must be replaced in roughly 2 ms. If the pulse were rectangular its height would be 10 A; real pulses are roughly half-sinusoidal or triangular, so the peak is perhaps **15–20 A** — eight to ten times the load current.

**Consequences.**

- Choose diodes rated for this repetitive peak (and for the much larger inrush when the capacitor charges from empty at switch-on).
- The transformer secondary RMS current is far larger than 2 A — commonly 1.6–1.8 times the DC current — so the transformer must be sized on RMS current, and it runs hotter than its DC output suggests.
- The capacitor's ripple current rating must cover these pulses.
- The mains current is a train of narrow pulses rich in harmonics: the reason why above a few hundred watts, regulations require power-factor correction ([[pe-02|rectifier harmonics]]).`,
      answer: `About 10 000 µF; secondary at least 12.6 V RMS (14 V with margin); peak diode current roughly 15–20 A for a 2 A load, which drives the diode, transformer and capacitor ratings.`,
    },
  ],
}
