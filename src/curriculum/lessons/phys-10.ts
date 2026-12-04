import type { WrittenLesson } from './index'

export const phys10: WrittenLesson = {
  id: 'phys-10',
  story: 'A brewer\u2019s son in Salford, measuring how hot a wire got in a jar of water, found that the heat went up with the square of the current. A few years later he was spinning paddles in water to show that work and heat were the same thing. Every fuse, every heater and every loss calculation since rests on what James Joule measured.',
  sections: [
    {
      stage: 'history',
      title: 'Heat from current, and the unity of energy',
      blocks: [
        { kind: 'prose', text: `In 1840–41 James Prescott Joule, then in his early twenties and working in his family's brewery, immersed coils of wire in measured amounts of water, passed currents through them, and recorded the temperature rise. The heat produced was proportional to the resistance of the wire and to the **square** of the current. Emil Lenz in St Petersburg reached the same law independently in 1842; it is sometimes called the Joule–Lenz law.

Joule did not stop there. If electricity could make heat, and engines could turn heat into work, perhaps all three were forms of one thing. Through the 1840s he measured the heat produced by mechanical work in several ways — most famously with falling weights driving a paddle wheel in an insulated can of water — and found a fixed exchange rate: a definite amount of work always produced the same amount of heat. His 1850 value was within about one per cent of the modern figure of 4.186 joules per calorie.

In 1847 Hermann von Helmholtz published the general principle: energy is conserved. It changes form — mechanical, thermal, chemical, electrical — but its total does not change. The unit of energy now carries Joule's name.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why energy is the quantity that matters',
      blocks: [
        { kind: 'prose', text: `Customers do not buy volts or amperes. They buy energy, by the kilowatt-hour. Equipment does not fail because of a current as such, but because that current turns into heat faster than it can be removed. A transmission line is limited by how much its conductors heat and sag; a cable by the temperature its insulation tolerates; a semiconductor by its junction temperature; a fuse is designed to melt from exactly this heating.

Energy and power also connect electrical engineering to everything else: the mechanical power of a motor, the chemical energy of a battery, the thermal energy in a heat pump, the fuel burned in a power station. Conservation of energy is the bookkeeping that ties a whole system together — and, like [[phys-02|conservation of charge]], it lets you reason about a process without knowing its details.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'What happens to the energy of a moving charge',
      blocks: [
        { kind: 'prose', text: `Move a charge $q$ through a potential difference $V$ and its energy changes by $qV$, as [[phys-07|the lesson on potential]] showed. In a resistor, charge flows steadily from high to low potential. Each coulomb loses $V$ joules of potential energy. Where does it go?

Not into kinetic energy: the drift speed is constant, because the current is constant. In the [[phys-09|Drude picture]], each electron gains a little energy from the field between collisions and loses it to the lattice at the next collision, making the ions vibrate more. More lattice vibration is a higher temperature. The electrical energy has become heat.

The rate is easy to count. A current $I$ carries $I$ coulombs per second through the potential difference $V$, so energy is converted at $P = VI$ joules per second — watts. For a resistor obeying Ohm's law, $V = IR$, and therefore $P = I^2R = V^2/R$. The square of the current that Joule found in his jars of water drops straight out.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Why the square?',
      blocks: [
        { kind: 'prose', text: `Double the current through a resistor. Two things happen: twice as many charges pass each second, and (because the voltage across the resistor doubles too) each charge loses twice as much energy. Twice times twice is four. That is the whole origin of the square.

The square has consequences everywhere.

- **Losses grow much faster than load.** A cable at 120 % of its rated current produces 144 % of its rated heat.
- **Transmission voltage is high to keep current low.** For the same power, ten times the voltage means a tenth of the current and a hundredth of the resistive loss.
- **Short circuits heat things almost instantly.** A fault current twenty times normal produces four hundred times the heating.
- **Heating does not care about direction.** $I^2$ is positive whichever way the current flows, so alternating current heats just as DC does — which is why AC is rated by its root-mean-square value, the DC current that would produce the same heating.` },
        { kind: 'callout', tone: 'intuition', title: 'Not every power is heat', text: `$P = VI$ is the rate of electrical energy conversion in *any* device. Only in a resistor does it all become heat. In a motor most becomes mechanical work; in a battery being charged it becomes chemical energy; in a lamp, partly light. The $I^2R$ part of any device is its loss \u2014 in a motor, its copper loss; in a battery, its internal heating.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Power, energy and the heat balance',
      blocks: [
        { kind: 'prose', text: `Two quantities are easily confused. **Power** is a rate: joules per second, watts. **Energy** is an amount: power multiplied by time. The kilowatt-hour on a bill is the energy of one kilowatt for one hour, 3.6 megajoules.

Whether a conductor overheats depends on a balance. Heat is produced inside it at $I^2R$; heat leaves its surface by conduction, convection and radiation at a rate that rises with its temperature above the surroundings. It warms until the two balance. That steady temperature — not the current — is what limits a conductor's rating, and that is why cable ratings depend on installation: buried, in a duct, in free air, grouped with other cables.

Two complications matter. First, resistance rises with temperature, so a hotter conductor produces more heat for the same current — a mild positive feedback that still converges for metals, but must be included. Second, the heat balance takes time to reach: a conductor's mass and specific heat give it a **thermal time constant**, minutes for a cable, hours for a transformer, milliseconds for a semiconductor die. Short overloads are tolerated because the temperature has no time to rise.

For a very short event, such as a short circuit lasting a fraction of a second, there is no time for any heat to escape. All of it stays in the conductor: the heating is **adiabatic**. The temperature rise then depends only on $I^2t$ — the energy delivered per unit resistance — and on the conductor's cross-section.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The power relations, and the adiabatic limit',
      blocks: [
        { kind: 'equation',
          tex: 'P = VI = I^2R = \\frac{V^2}{R}',
          name: 'Electrical power and Joule heating',
          meaning: `$P = VI$ is the rate of energy conversion in any two-terminal device. For a resistor, all of it becomes heat, at a rate proportional to the square of the current or of the voltage.`,
          symbols: [{ sym: 'P', desc: 'power', unit: 'W' }] },
        { kind: 'equation',
          tex: 'W = \\int P\\,\\dd t, \\qquad 1\\ \\mathrm{kWh} = 3.6\\ \\mathrm{MJ}',
          name: 'Energy',
          meaning: `Energy is power accumulated over time. Electricity is sold by the kilowatt-hour; heating, battery capacity and losses are energies.`,
          symbols: [{ sym: 'W', desc: 'energy', unit: 'J' }] },
        { kind: 'derivation',
          title: 'Adiabatic heating of a conductor under fault',
          steps: [
            { tex: 'I^2 R\\,\\dd t = m c\\,\\dd T', why: 'In a short fault no heat escapes: all the Joule heat raises the conductor\u2019s temperature.' },
            { tex: 'I^2 \\frac{\\rho L}{S}\\dd t = (\\gamma S L) c\\,\\dd T', why: 'Write resistance and mass for a conductor of length $L$, cross-section $S$, resistivity $\\rho$ and density $\\gamma$.' },
            { tex: 'I^2\\,\\dd t = \\frac{\\gamma c S^2}{\\rho}\\,\\dd T', why: 'The length cancels: every metre heats identically. Note that $\\rho$ itself rises with temperature, which the standard method includes by integration.' },
            { tex: 'S \\ge \\frac{\\sqrt{I^2 t}}{k}', why: 'Integrating from the initial to the maximum permitted temperature lumps all material properties into one constant $k$. For copper with 70 \u00b0C PVC insulation, $k = 115$ A\u00b7s\u00bd/mm\u00b2.' },
          ],
          result: `The minimum cross-section that survives a fault depends only on the fault's $I^2t$ and on a material constant $k$, which encodes the conductor's resistivity, heat capacity and the temperature range from normal operation to the insulation's damage limit. This is the "adiabatic equation" used in wiring regulations worldwide to check that protective conductors survive until the protective device clears the fault.` },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Why transmission is high-voltage',
      blocks: [
        { kind: 'example',
          title: 'Transmitting 100 MW',
          given: `100 MW at unity power factor over a three-phase line with $5\\ \\Omega$ resistance per phase, at either 132 kV or 400 kV line voltage.`,
          find: `The line current and the total resistive loss in each case.`,
          steps: [
            { text: `**Current at 132 kV** \u2014 for three-phase, $P = \\sqrt{3}V_LI$:`, tex: 'I = \\frac{100\\times10^{6}}{\\sqrt{3}\\times132\\times10^{3}} = 437\\ \\mathrm{A}' },
            { text: `**Loss at 132 kV**, three phases:`, tex: 'P_{\\text{loss}} = 3I^2R = 3\\times437^2\\times5 = 2.87\\ \\mathrm{MW}' },
            { text: `**Current at 400 kV:**`, tex: 'I = \\frac{100\\times10^{6}}{\\sqrt{3}\\times400\\times10^{3}} = 144\\ \\mathrm{A}' },
            { text: `**Loss at 400 kV:**`, tex: 'P_{\\text{loss}} = 3\\times144^2\\times5 = 0.31\\ \\mathrm{MW}' },
          ],
          answer: `2.9 % of the transmitted power lost at 132 kV; 0.3 % at 400 kV. About three times the voltage gives about a ninth of the loss.`,
          check: `The ratio is $(400/132)^2 = 9.2$, as the square law predicts. In practice, higher voltage lines also use larger or bundled conductors, so their resistance is lower too. The price of high voltage is insulation \u2014 taller towers, longer insulator strings, larger clearances \u2014 which is why voltage levels are chosen by power and distance: tens of kilovolts for distribution, hundreds for bulk transmission.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Joule heating, wanted and unwanted',
      blocks: [
        { kind: 'prose', text: `**Wanted.** Electric heaters, kettles, ovens, water heaters, underfloor heating, de-icing of rails, points and aircraft surfaces, resistance welding, soldering irons, and the incandescent lamp, whose filament is heated until it glows. Electric arc furnaces melt steel with the heating of an arc; induction furnaces heat metal with Joule heating from induced eddy currents.

**Protective.** A **fuse** is a deliberately thin section of conductor that melts when $I^2t$ exceeds its design value, opening the circuit before the cable it protects overheats. Thermal overload relays and circuit-breaker thermal trips use the same heating to bend a bimetal strip.

**Unwanted.** Every loss in a power system: conductor losses in lines and cables (a few per cent of all electricity generated is lost in networks), copper losses in transformers and motors, conduction losses in semiconductors. Efficiency improvements are largely about reducing $I^2R$.

**Measurement.** Thermal power meters and RMS converters measure the heating effect directly; hot-wire anemometers measure airflow from the cooling of a heated wire.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Ratings are thermal',
      blocks: [
        { kind: 'prose', text: `**Cable current ratings** (IEC 60287 and the tables of wiring regulations) are the currents that bring the conductor to its maximum continuous temperature — 70 °C for PVC, 90 °C for XLPE — under specified installation conditions, with correction factors for ambient temperature, grouping and thermal insulation around the cable.

**Short-circuit ratings** come from the adiabatic equation: every conductor must withstand the $I^2t$ let through by its protective device. Protective devices publish let-through $I^2t$ curves; a current-limiting fuse may let through a tiny fraction of the prospective energy.

**Transformers and motors** are rated by temperature rise, limited by insulation class (see [[phys-03|conductors, insulators and dielectrics]]). Their thermal time constants permit short overloads, which modern protection relays model with thermal replicas.

**Semiconductors** have the shortest time constants of all: the die can heat in milliseconds. Datasheets give transient thermal impedance curves so that pulsed losses can be checked against the maximum junction temperature.

**Contact and joint heating.** A loose joint with even a milliohm of extra resistance dissipates watts at hundreds of amperes, concentrated in a small volume. Thermographic surveys of switchboards find these hot spots before they become fires.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What the simple law does not cover',
      blocks: [
        { kind: 'prose', text: `**AC losses exceed $I^2R_{\\text{DC}}$.** Skin and proximity effects raise the effective resistance; eddy currents in nearby metal and hysteresis in magnetic cores add losses not captured by the conductor's resistance at all.

**$P = VI$ is instantaneous.** With alternating voltage and current out of phase, the average power is less than the product of their RMS values. Real, reactive and apparent power are developed in [[circ-14|AC power]].

**Temperature is not uniform.** The heat balance gives an average temperature; hot spots exist where cooling is poor. Ratings and models include allowances for them.

**Very fast events.** In an arc or an exploding wire the conductor vaporises, its resistance changes by orders of magnitude, and the simple adiabatic equation no longer applies.

**Energy conservation includes everything.** Joule heating is one destination. A complete energy balance of a machine or converter counts mechanical, magnetic, switching and radiated energy too; efficiency is the fraction that goes where you want it.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'p10q1', type: 'numeric',
      prompt: `A 2.0 kW kettle runs for 3 minutes. How much energy does it use, in kilojoules?`,
      answer: 360, unit: 'kJ', tolerance: 0.01,
      solution: `$$W = Pt = 2000 \\times 180 = 360\\,000\\ \\text{J} = 360\\ \\text{kJ}$$

That is $0.1$ kWh. Heating a litre of water from 20 \u00b0C to 100 \u00b0C needs $4186 \\times 80 = 335$ kJ, so the kettle is about 93 % efficient if it boils a litre in that time \u2014 the rest heats the kettle and the air.`,
      hint: `Energy is power multiplied by time in seconds.`,
    },
    {
      id: 'p10q2', type: 'mcq',
      prompt: `A cable carries 20 % more than its rated current. How much more heat does it produce?`,
      choices: [
        { text: `20 % more`, why: 'Heat goes as the square of the current.' },
        { text: `44 % more`, correct: true, why: 'Correct. $1.2^2 = 1.44$, before allowing for the rise in resistance with temperature.' },
        { text: `40 % more`, why: 'Close, but $1.2^2$ is 1.44.' },
        { text: `It depends only on the voltage`, why: 'For a given conductor, the heat depends on the current through it.' },
      ],
      solution: `Joule heating is $I^2R$. At 1.2 times the current, the heating is $1.2^2 = 1.44$ times larger. And since resistance rises with temperature, the real increase is a little more. Modest overloads produce disproportionate heating, which is why sustained overload ages insulation quickly.`,
    },
    {
      id: 'p10q3', type: 'mcq',
      prompt: `Why does transmitting the same power at three times the voltage cut resistive losses to roughly a ninth?`,
      choices: [
        { text: `Because the resistance of the line falls to a ninth`, why: 'The same line has the same resistance; it is the current that changes.' },
        { text: `Because the current falls to a third, and loss goes as the square of the current`, correct: true, why: 'Correct.' },
        { text: `Because high voltage reduces the conductor temperature directly`, why: 'Temperature falls because loss falls, not the other way round.' },
        { text: `Because power factor improves`, why: 'Power factor is unrelated to the voltage level here.' },
      ],
      solution: `For the same power, $I = P/(\\sqrt{3}V)$: triple the voltage and the current falls to a third. Loss is $I^2R$, so it falls to a ninth. The square law is the entire economic case for high-voltage transmission.`,
    },
    {
      id: 'p10q4', type: 'mcq',
      prompt: `During a short-circuit lasting 0.1 s, why can heat loss from a cable be ignored in sizing calculations?`,
      choices: [
        { text: `Because cables cannot lose heat`, why: 'They do, continuously; the question is how much in 0.1 s.' },
        { text: `Because the conductor's thermal time constant is far longer than the fault, so almost no heat escapes before the fault is cleared`, correct: true, why: 'Correct. This is the adiabatic assumption, and it is conservative.' },
        { text: `Because fault currents do not produce heat`, why: 'They produce a great deal.' },
        { text: `Because the insulation absorbs it`, why: 'The insulation is what we are protecting; its heating is the problem.' },
      ],
      solution: `A cable's thermal time constant is minutes to tens of minutes. In a fraction of a second only a negligible fraction of the heat leaves the conductor, so assuming none does is both simple and slightly conservative. The temperature rise then depends only on $I^2t$ and the cross-section, which gives the adiabatic equation $S \\ge \\sqrt{I^2t}/k$.`,
    },
    {
      id: 'p10q5', type: 'mcq',
      prompt: `A 1 k\u03a9, 0.25 W resistor sits across a 24 V supply. Is it within its rating?`,
      choices: [
        { text: `Yes: 24 mW`, why: 'Check: $V^2/R = 576/1000$.' },
        { text: `No: it dissipates 0.576 W, more than twice its rating`, correct: true, why: 'Correct.' },
        { text: `Yes: resistors are rated by voltage, not power`, why: 'They have both a power and a voltage rating.' },
        { text: `No: it dissipates 24 W`, why: 'That would be $V \\times I$ with $I$ = 1 A, which is not the case.' },
      ],
      solution: `$$P = \\frac{V^2}{R} = \\frac{24^2}{1000} = 0.576\\ \\text{W}$$

More than twice the 0.25 W rating. The resistor will run very hot and fail. At 12 V it would dissipate 0.144 W, comfortably inside its rating. Doubling the voltage quadrupled the power.`,
    },
  ],

  problems: [
    {
      id: 'p10p1', level: 1,
      statement: `A 3 kW electric water heater runs on 230 V. Find its current and resistance, the energy used in 2 hours, and its cost at 1.2 MAD per kWh.

If the supply sags to 207 V (\u221210 %), what is its power?`,
      solution: `**Current:** $I = P/V = 3000/230 = 13.0$ A.

**Resistance:** $R = V^2/P = 230^2/3000 = 17.6\\ \\Omega$.

**Energy in 2 hours:** $3\\ \\text{kW} \\times 2\\ \\text{h} = 6$ kWh $= 21.6$ MJ.

**Cost:** $6 \\times 1.2 = 7.2$ MAD.

**At 207 V**, the resistance is the same, so

$$P = \\frac{207^2}{17.6} = 2.43\\ \\text{kW}$$

A 10 % voltage sag cuts the heater's power by 19 %, because power goes as the square of voltage. A resistive heater simply takes longer to heat its water; but this square-law sensitivity is why voltage quality matters for resistive loads, and why lamps dim noticeably during sags.`,
      answer: `13.0 A, 17.6 \u03a9, 6 kWh costing 7.2 MAD. At 207 V the power falls to about 2.43 kW, a 19 % drop.`,
    },
    {
      id: 'p10p2', level: 2,
      statement: `A final circuit is wired in $2.5\\ \\text{mm}^2$ copper with PVC insulation ($k = 115$). The prospective earth-fault current at the far end is $6\\ \\text{kA}$.

Is the conductor protected if the fault is cleared in 0.1 s? What is the longest clearing time it could survive? What does this say about the protective device needed?`,
      solution: `**Required cross-section at 0.1 s:**

$$S \\ge \\frac{\\sqrt{I^2t}}{k} = \\frac{\\sqrt{6000^2 \\times 0.1}}{115} = \\frac{1897}{115} = 16.5\\ \\text{mm}^2$$

A 2.5 mm\u00b2 conductor is far too small to survive 6 kA for 0.1 s. Its insulation would be damaged, possibly ignite.

**Longest survivable time** for 2.5 mm\u00b2:

$$t \\le \\left(\\frac{kS}{I}\\right)^2 = \\left(\\frac{115 \\times 2.5}{6000}\\right)^2 = (0.0479)^2 = 2.3\\ \\text{ms}$$

About a ninth of a half-cycle at 50 Hz.

**What this says about protection.** No ordinary device breaks a circuit within 2.3 ms in the conventional sense. Two things make such circuits safe in practice:

1. *Current limitation.* Fuses and current-limiting circuit-breakers do not let the full prospective current flow. They open within the first half-cycle and limit the actual let-through energy. The correct check is the device's **let-through $I^2t$** from its datasheet, not $I_{\\text{prospective}}^2 \\times t_{\\text{clear}}$. A small current-limiting MCB might let through a few tens of thousands of A\u00b2s at this fault level; the cable can withstand $(kS)^2 = (115 \\times 2.5)^2 = 82\\,700$ A\u00b2s.
2. *Lower real fault current.* 6 kA at a final circuit's far end is high; the circuit's own impedance usually reduces it considerably. The calculation should use the actual fault current at the point considered.

**Method.** Compare the cable's withstand $k^2S^2$ with the protective device's let-through $I^2t$ at the relevant fault current. The adiabatic equation tells you the budget; the device datasheet tells you the spend.`,
      answer: `No \u2014 0.1 s at 6 kA would need 16.5 mm\u00b2. The 2.5 mm\u00b2 conductor survives only about 2.3 ms at full prospective current, so it relies on a current-limiting device whose let-through $I^2t$ stays below the cable\u2019s withstand $(kS)^2 \\approx 82\\,700$ A\u00b2s.`,
    },
    {
      id: 'p10p3', level: 3,
      statement: `A bare copper busbar, $50 \\times 10\\ \\text{mm}$, runs horizontally in still air at 25 \u00b0C and carries 1000 A DC. Take a combined convection-and-radiation heat-transfer coefficient of $8\\ \\text{W/(m}^2\\text{K)}$, $\\rho_{20} = 1.72\\times10^{-8}\\ \\Omega\\,\\text{m}$ and $\\alpha = 0.00393\\ \\text{K}^{-1}$.

Find its steady-state temperature, iterating to account for resistance rising with temperature. Then discuss how the result changes if the bar is painted, carries 50 Hz AC, or is enclosed in a panel.`,
      solution: `**Heat balance per metre.** Generated: $I^2R'$, with $R' = \\rho(T)/S$. Removed: $h \\times p \\times (T - T_a)$, where $p$ is the perimeter.

$S = 5\\times10^{-4}$ m\u00b2; $p = 2(0.05 + 0.01) = 0.12$ m; $hp = 0.96$ W/(m\u00b7K).

**First guess, $T = 70$ \u00b0C:**

$\\rho = 1.72\\times10^{-8}[1 + 0.00393 \\times 50] = 2.058\\times10^{-8}$; $R' = 4.12\\times10^{-5}$ \u03a9/m; $P' = 41.2$ W/m.

$\\Delta T = 41.2/0.96 = 42.9$ K, so $T = 67.9$ \u00b0C.

**Second iteration at 67.9 \u00b0C:**

$\\rho = 1.72\\times10^{-8}[1 + 0.00393 \\times 47.9] = 2.044\\times10^{-8}$; $P' = 40.9$ W/m; $\\Delta T = 42.6$ K; $T = 67.6$ \u00b0C.

Converged: **about 68 \u00b0C**, a rise of about 43 K, with about 41 W dissipated per metre.

**Why it converges.** Each kelvin of rise adds about 0.3 % to the heat generated but adds 0.96 W/m to the heat removed. Removal grows much faster than generation, so the feedback is stable. (For semiconductors with negative temperature coefficients, or poorly cooled systems, it need not be \u2014 that is thermal runaway.)

**Painted.** Bare copper has a low emissivity (around 0.1 for a bright surface, higher when tarnished), so radiation is a small part of $h$. Matt paint raises emissivity towards 0.9 and can add several W/(m\u00b2K) to $h$. Painted busbars run noticeably cooler or carry more current for the same temperature \u2014 a standard technique in switchgear.

**50 Hz AC.** The skin depth in copper at 50 Hz is about 9.3 mm, comparable to the bar's 10 mm thickness, so current density is somewhat higher near the surfaces; the AC resistance is a few per cent above DC for one bar, more for thicker bars or several bars per phase close together (proximity effect). The heat rises correspondingly. Wide, thin bars, spaced apart, are used for AC.

**Enclosed.** Inside a panel, the air around the bar warms up \u2014 the local ambient might be 40\u201350 \u00b0C rather than 25 \u00b0C \u2014 and natural convection is restricted, lowering $h$. Both raise the bar's temperature, possibly by tens of kelvin. That is why switchgear ratings are verified by temperature-rise tests on the complete assembly, under the relevant assembly standard, rather than calculated from bar dimensions alone.

**General lesson.** A current rating is never a property of a conductor alone. It is a property of a conductor in its environment, set by a heat balance in which the square of the current is only half the story.`,
      answer: `About 68 \u00b0C (\u0394T \u2248 43 K, ~41 W/m) after two iterations; the feedback is stable. Paint raises emissivity and lowers the temperature; AC adds skin/proximity losses; an enclosure raises local ambient and reduces convection \u2014 ratings must be verified on the assembly.`,
    },
  ],
}
