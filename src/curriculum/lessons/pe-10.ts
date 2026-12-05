import type { WrittenLesson } from './index'

export const pe10: WrittenLesson = {
  id: 'pe-10',
  sections: [
    {
      stage: 'history',
      title: 'Converters fail where they are hot',
      blocks: [
        { kind: 'prose', text: `Early power semiconductors were usually limited by a simple rule: keep the junction below its maximum temperature, and it will survive. Thyristors and diodes in press-pack housings, clamped between heavy copper poles, had huge thermal mass and saw slow temperature changes.

The **IGBT module**, introduced in the 1980s and dominant from the 1990s, changed the picture. Inside, silicon chips are soldered to ceramic substrates, which are soldered to a copper baseplate, and the chips' tops are connected by thin aluminium **bond wires**. Every layer expands at a different rate when heated. Traction drives in trains and trams, which heat and cool their modules with every acceleration and stop, began to fail from **thermal cycling fatigue**: bond wires lifted off the chips, and solder layers cracked, years before the components were expected to wear out.

In the 1990s the European **LESIT** project and others ran millions of power cycles on modules and published lifetime models — the number of cycles to failure falling steeply with the temperature swing — that became the basis of reliability design. Since then, loss calculation has been followed by *temperature-swing* calculation, and modules have gained sintered silver, copper bonds and better substrates to survive it.

Today the thermal design of a converter is as central as its electrical design: the size, cost and lifetime of a drive, inverter or charger are mostly decided by how its losses become heat and how that heat leaves.` },
      ],
    },
    {
      stage: 'need',
      title: 'Every watt has to go somewhere',
      blocks: [
        { kind: 'prose', text: `A 100 kW inverter at 98 % efficiency still produces 2 kW of heat, concentrated in semiconductor chips of a few square centimetres. Those chips must stay below about 150–175 °C (silicon) or the device stops blocking voltage, leaks, and runs away thermally ([[elec-01|intrinsic carriers]]). And because heating and cooling fatigue the module's joints, the *swings* in temperature must be limited too.

The engineer must therefore:

1. Calculate the losses of every device at every operating point — conduction and switching, term by term.
2. Model the thermal path from junction to ambient and find the steady junction temperature.
3. Check the transient temperatures under overload and cycling.
4. Choose the heatsink, airflow or liquid cooling that keeps both within limits.
5. Estimate the lifetime under the expected load profile.

Most converters are thermally limited, not electrically limited: the same silicon could carry far more current if the heat could be removed.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Loss terms and thermal circuits',
      blocks: [
        { kind: 'prose', text: `**Losses split cleanly into terms** ([[pe-01|why switches lose a little]]):

- **Conduction loss** in each device, computed from its on-state characteristic and its current waveform: for IGBTs and diodes a threshold voltage plus a slope resistance; for MOSFETs a resistance.
- **Switching loss** — turn-on and turn-off energies of the switches, and reverse-recovery energy of the diodes — each measured by the manufacturer at a reference voltage and current, scaled to the operating point, and multiplied by the switching frequency.
- **Gate-drive, blocking-leakage and passive losses**, smaller but not negligible.

**Heat flow is a circuit.** Temperature difference drives heat flow through thermal resistance exactly as voltage drives current through electrical resistance: $\\Delta T = P R_{th}$. The path from junction to ambient is a chain of thermal resistances in series — junction to case, case to heatsink (through thermal paste or pad), heatsink to ambient — and devices sharing a heatsink share its resistance, like parallel current sources into one resistor.

**Thermal mass is capacitance.** Each layer stores heat, so temperatures respond to load changes with time constants: milliseconds for the chip, seconds for the baseplate, minutes for the heatsink. The **transient thermal impedance** $Z_{th}(t)$, given in datasheets as a curve or a sum of exponential terms, describes this.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Heat flowing downhill through narrow pipes',
      blocks: [
        { kind: 'prose', text: `Picture the chip as a spring at the top of a hill, the ambient air as the sea at the bottom, and heat as water flowing down a sequence of pipes. Each pipe's narrowness is a thermal resistance. The pressure needed to push a given flow through all the pipes is the temperature rise.

The narrowest pipes dominate. Often the heatsink-to-air stage is the narrowest, so a bigger heatsink or more airflow helps most. But for a small, high-power chip the junction-to-case resistance can dominate, and no heatsink can fix it.

Several chips share one heatsink: their flows join in the last pipe, raising the "water level" (heatsink temperature) for all of them. A chip's junction temperature is the shared heatsink temperature plus its own drop through its own private pipes.

And the pipes have tanks along them (thermal capacitance). A short burst of extra flow fills the small tank near the chip quickly — the junction jumps in milliseconds — while the big heatsink tank rises slowly over minutes. That is why short overloads are tolerated and long ones are not, and why fast repeated pulses make the junction temperature swing even while the heatsink barely moves.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Loss mechanisms in an inverter, and how chips wear out',
      blocks: [
        { kind: 'prose', text: `**Conduction in a sinusoidal inverter.** In one leg of a PWM inverter, each IGBT carries one half-cycle of the load current, modulated by its duty cycle; the diodes carry the rest. With an IGBT modelled as $V_{CE0} + r_{CE}i$, its conduction loss depends on the average and RMS of the current it carries, which depend on modulation index and power factor. Motoring at high power factor loads the IGBTs more; regenerating loads the diodes more.

**Switching.** The turn-on energy $E_{on}$, turn-off energy $E_{off}$ and diode recovery energy $E_{rr}$ scale roughly linearly with current and with DC-link voltage (relative to the datasheet test conditions), and rise with temperature. Averaged over a sinusoidal current, each device switches the full range of currents from zero to peak; the average switched current is $I_{pk}/\\pi$ per device.

**Temperature dependence.** IGBT and diode losses rise with temperature, and MOSFET $R_{DS(on)}$ roughly doubles between 25 °C and 150 °C. Loss and temperature must be iterated together ([[elec-04|thermal iteration]]).

**Wear-out.** Each temperature swing $\\Delta T_j$ strains the bond between materials with different expansion coefficients — silicon (≈3 ppm/K), aluminium bond wires (≈23 ppm/K), copper (≈17 ppm/K). Cracks grow cycle by cycle until a bond wire lifts or a solder layer delaminates, raising thermal resistance and accelerating the next stage of failure. The number of cycles to failure follows a Coffin–Manson-type law, falling roughly with the fifth power of the swing in commonly used models — so halving the swing multiplies life by about thirty.

**Low-frequency operation.** At low output frequency (a motor starting, or held at standstill with torque), each half-cycle lasts long enough for the chip to heat up and cool down within it: the junction temperature swings at the output frequency with large amplitude, and the peak temperature is far higher than the average. Drives derate their current near zero speed for this reason.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Loss and thermal equations',
      blocks: [
        { kind: 'equation',
          tex: 'P_{cond} = V_{CE0}\\,I_{avg} + r_{CE}\\,I_{rms}^2',
          name: 'IGBT or diode conduction loss',
          meaning: `With the device modelled as a threshold plus slope resistance. For a MOSFET, $P = R_{DS(on)}I_{rms}^2$.`,
          symbols: [
            { sym: 'V_{CE0}', desc: 'threshold (knee) voltage', unit: 'V' },
            { sym: 'r_{CE}', desc: 'slope resistance', unit: 'Ω' },
          ] },
        { kind: 'equation',
          tex: 'P_{sw} = f_s\\left(E_{on} + E_{off} + E_{rr}\\right)\\frac{I_{sw}}{I_{ref}}\\frac{V_{dc}}{V_{ref}}',
          name: 'Switching loss scaled from datasheet energies',
          meaning: `Datasheet energies at reference conditions, scaled linearly by the switched current and voltage. For a sinusoidal current, the average switched current is $I_{pk}/\\pi$.`,
          symbols: [
            { sym: 'E_{on}, E_{off}', desc: 'switching energies at reference conditions', unit: 'J' },
            { sym: 'E_{rr}', desc: 'diode reverse-recovery energy', unit: 'J' },
          ] },
        { kind: 'equation',
          tex: 'T_j = T_a + P_{total}R_{th,ha} + P_{dev}\\left(R_{th,jc} + R_{th,ch}\\right)',
          name: 'Steady junction temperature on a shared heatsink',
          meaning: `All devices' losses flow through the heatsink-to-ambient resistance; each device's own losses then flow through its private junction-to-case and case-to-heatsink resistances.`,
          symbols: [
            { sym: 'R_{th,jc}, R_{th,ch}, R_{th,ha}', desc: 'junction–case, case–heatsink, heatsink–ambient resistances', unit: 'K/W' },
          ] },
        { kind: 'equation',
          tex: 'N_f \\propto \\Delta T_j^{-n}\\,e^{E_a/kT_{j,m}}, \\qquad n \\approx 5',
          name: 'Power-cycling lifetime (Coffin–Manson–Arrhenius form)',
          meaning: `Cycles to failure fall steeply with the junction temperature swing and also with the mean temperature. The exponent and constants depend on the module technology.`,
          symbols: [
            { sym: 'N_f', desc: 'cycles to failure', unit: '' },
            { sym: '\\Delta T_j', desc: 'junction temperature swing', unit: 'K' },
          ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'An inverter leg, from losses to junction temperature',
      blocks: [
        { kind: 'example',
          title: 'One IGBT in a 600 V inverter',
          given: `An IGBT in a three-phase inverter carries a half-sine current of 100 A peak (simplified: conducting for the whole half-cycle). $V_{CE0} = 0.9\\ \\text{V}$, $r_{CE} = 10\\ \\text{m}\\Omega$. Datasheet $E_{on} + E_{off} = 10\\ \\text{mJ}$ at 600 V and 100 A; the link is 600 V; switching at 10 kHz. Thermal: $R_{th,jc} = 0.25$, $R_{th,ch} = 0.05$, heatsink $R_{th,ha} = 0.08\\ \\text{K/W}$ shared by six IGBTs and six diodes dissipating 600 W in total. Ambient 40 °C.`,
          find: `The conduction and switching losses, and the junction temperature.`,
          steps: [
            { text: `**Average and RMS** of a half-sine of 100 A peak over a full cycle:`, tex: 'I_{avg} = \\frac{100}{\\pi} = 31.8\\ \\text{A}, \\qquad I_{rms} = \\frac{100}{2} = 50\\ \\text{A}' },
            { text: `**Conduction loss:**`, tex: 'P_{cond} = 0.9 \\times 31.8 + 0.010 \\times 50^2 = 28.6 + 25.0 = 53.6\\ \\text{W}' },
            { text: `**Switching loss**, with average switched current $100/\\pi$ (energy ∝ current):`, tex: 'P_{sw} = 10^4 \\times 10\\ \\text{mJ} \\times \\frac{31.8}{100} = 31.8\\ \\text{W}' },
            { text: `**Total per IGBT:** $85.4\\ \\text{W}$. **Heatsink temperature:**`, tex: 'T_h = 40 + 600 \\times 0.08 = 88\\ °\\text{C}' },
            { text: `**Junction:**`, tex: 'T_j = 88 + 85.4 \\times (0.25 + 0.05) = 113.6\\ °\\text{C}' },
          ],
          answer: `53.6 W conduction plus 31.8 W switching = 85.4 W per IGBT; heatsink at 88 °C; junction at about 114 °C — inside a 150 °C rating with 36 K of margin for overload and the hot-temperature rise in losses.`,
          check: `The heatsink-to-air stage contributes 48 K of the 74 K rise: it is the narrowest pipe, so a better heatsink (or more airflow) pays off most. Halving the switching frequency would save 16 W per IGBT and about 5 K at the junction — or the same frequency could be kept with SiC devices of much lower switching energy.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Cooling technologies',
      blocks: [
        { kind: 'prose', text: `**Natural convection heatsinks:** small chargers, solar microinverters and anything that must be silent or sealed. Typically 0.5–2 K/W for a hand-sized extrusion.

**Forced air:** most industrial drives and PV string inverters. Fans raise heat transfer several times but add noise, dust and a wear part.

**Liquid cooling:** EV traction inverters, wind converters, traction drives, data-centre supplies. Cold plates or pin-fin baseplates in direct contact with coolant reach very low thermal resistances in a small volume.

**Double-sided cooling:** modules cooled through both top and bottom, cutting junction-to-coolant resistance substantially; used in high-density EV inverters.

**Press-pack devices:** HVDC thyristors and IGBTs clamped between water-cooled heatsinks, with no bond wires to fatigue.

**Thermal interface materials:** pastes, pads and phase-change materials between module and heatsink; often a significant fraction of the total resistance, and a frequent source of failures when poorly applied.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Thermal design practice',
      blocks: [
        { kind: 'prose', text: `**Calculate at the worst case.** Maximum ambient, minimum airflow (dirty filters, failed fan), maximum load and overload, highest switching frequency, hottest parameters.

**Iterate losses with temperature.** Losses at 125 °C, not 25 °C.

**Check transients.** Use the transient thermal impedance for overloads and short pulses; check low-speed operation of motor drives, where the junction temperature swings at the output frequency.

**Estimate lifetime.** Convert the mission profile (a day of driving, a year of irradiance) into a temperature history, count the cycles by amplitude (rainflow counting), and sum their damage against the module's power-cycling curve.

**Measure, don't assume.** Instrument prototypes with thermocouples on the baseplate and heatsink; estimate junction temperature from temperature-sensitive electrical parameters (e.g. on-state voltage at low current) or from built-in NTC sensors and models.

**Derate deliberately.** Running devices at 125 °C instead of 150 °C at full load costs some silicon but can multiply lifetime.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where the thermal model is approximate',
      blocks: [
        { kind: 'prose', text: `**Thermal resistances are not constant.** They depend on mounting pressure, interface material ageing, airflow, coolant flow and temperature. Datasheet values assume ideal mounting.

**Chips heat unevenly.** A single junction temperature is an average; hot spots in the chip and between paralleled chips can be considerably hotter.

**Thermal coupling.** Devices on a shared baseplate heat each other directly, not only through the heatsink; simple series models underestimate the hottest device.

**Switching energies are measured in a test circuit.** In your layout, with different stray inductance, gate resistance and temperature, they can differ by tens of per cent. Measure in the real circuit for accurate designs.

**Lifetime models are statistical.** They predict a failure fraction (e.g. 10 % failed at $N$ cycles) for a population, under test conditions that differ from service. Margins are essential.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'p10q1', type: 'numeric',
      prompt: `A device dissipates 40 W. Its junction-to-case resistance is 0.4 K/W, case-to-heatsink 0.1 K/W and heatsink-to-ambient 1.0 K/W (heatsink used by this device alone). With ambient at 35 °C, what is the junction temperature, in °C?`,
      answer: 95, unit: '°C', tolerance: 0.01,
      solution: `$$T_j = 35 + 40 \\times (0.4 + 0.1 + 1.0) = 35 + 60 = 95\\ °\\text{C}$$`,
      hint: `Thermal resistances in series add; ΔT = P × R.`,
    },
    {
      id: 'p10q2', type: 'numeric',
      prompt: `A MOSFET with $R_{DS(on)} = 20\\ \\text{m}\\Omega$ carries an RMS current of 15 A. What is its conduction loss, in watts?`,
      answer: 4.5, unit: 'W', tolerance: 0.01,
      solution: `$$P = I_{rms}^2R_{DS(on)} = 225 \\times 0.020 = 4.5\\ \\text{W}$$

Use the RMS current, not the average, and the on-resistance at the expected junction temperature.`,
      hint: `$P = I_{rms}^2R$.`,
    },
    {
      id: 'p10q3', type: 'numeric',
      prompt: `An IGBT's datasheet gives $E_{on} + E_{off} = 6\\ \\text{mJ}$ at 600 V, 50 A. Estimate its switching loss, in watts, at 400 V, 30 A and 16 kHz.`,
      answer: 38.4, unit: 'W', tolerance: 0.01,
      solution: `Scale linearly with voltage and current:

$$E = 6\\ \\text{mJ} \\times \\frac{400}{600} \\times \\frac{30}{50} = 2.4\\ \\text{mJ}, \\qquad P = 2.4\\times10^{-3} \\times 16\\,000 = 38.4\\ \\text{W}$$`,
      hint: `Scale the energy by the voltage and current ratios, then multiply by the switching frequency.`,
    },
    {
      id: 'p10q4', type: 'numeric',
      prompt: `Using a power-cycling law $N_f \\propto \\Delta T_j^{-5}$, by what factor does the expected number of cycles change if the junction temperature swing rises from 40 K to 60 K?`,
      answer: 0.132, unit: '× life', tolerance: 0.02,
      solution: `$$\\frac{N_{60}}{N_{40}} = \\left(\\frac{40}{60}\\right)^5 = 0.132$$

A 50 % larger swing cuts the life to about an eighth.`,
      hint: `Ratio of swings to the power −5.`,
    },
    {
      id: 'p10q5', type: 'mcq',
      prompt: `Why do motor drives reduce their permitted current near zero output frequency?`,
      choices: [
        { text: `Because the motor needs less current at standstill`, why: 'Holding torque at standstill can need full current.' },
        { text: `Because at very low output frequency each device conducts for a long time per half-cycle, so its junction temperature swings up to a high peak instead of averaging out over many cycles`, correct: true, why: 'Correct. The chip’s thermal time constant is short compared with the output period, so it follows the current’s slow variation.' },
        { text: `Because switching losses vanish`, why: 'Switching continues at the carrier frequency regardless of output frequency.' },
        { text: `Because the DC link voltage falls`, why: 'The DC link is unaffected by output frequency.' },
      ],
      solution: `At 50 Hz the current in each device alternates every 10 ms, faster than the chip's thermal response, so the junction temperature settles near an average. At 1 Hz or at standstill, one device carries the peak current for hundreds of milliseconds or indefinitely; its junction heats up to the steady value for that peak current, which is much higher than the average. Drives therefore derate current at low speed, or switch at lower frequency there to reduce losses.`,
    },
  ],

  problems: [
    {
      id: 'p10p1', level: 1,
      statement: `For the inverter of the worked example, what heatsink-to-ambient thermal resistance is needed to keep the hottest IGBT's junction at or below 110 °C at 40 °C ambient?`,
      solution: `**Budget:** $T_j - T_a = 70\\ \\text{K}$.

**Private drop** of one IGBT: $85.4 \\times 0.30 = 25.6\\ \\text{K}$.

**Remaining for the heatsink:** $70 - 25.6 = 44.4\\ \\text{K}$ with 600 W flowing through it:

$$R_{th,ha} \\le \\frac{44.4}{600} = 0.074\\ \\text{K/W}$$

Slightly better than the 0.08 K/W used: a modest increase in fan speed or fin area. At these values, forced-air heatsinks are already large; liquid cooling would make it easy.`,
      answer: `$R_{th,ha} \\le 0.074\\ \\text{K/W}$.`,
    },
    {
      id: 'p10p2', level: 2,
      statement: `A MOSFET's $R_{DS(on)}$ is 10 mΩ at 25 °C and follows $R(T) = R_{25}[1 + 0.007(T_j - 25)]$. It carries 30 A RMS, with 3 W of switching loss that does not vary with temperature, and its total thermal resistance to ambient is 4 K/W at 50 °C ambient. Find the junction temperature by iteration, and the result if the thermal resistance were 8 K/W.`,
      solution: `**Model:** $T_j = 50 + 4[3 + 900 \\times 0.010(1 + 0.007(T_j - 25))]$.

$$T_j = 50 + 4[3 + 9(1 + 0.007T_j - 0.175)] = 50 + 4[3 + 7.425 + 0.063T_j]$$

$$T_j = 50 + 41.7 + 0.252T_j \\;\\Rightarrow\\; T_j = \\frac{91.7}{0.748} = 122.6\\ °\\text{C}$$

(Losses: $R = 10(1 + 0.007 \\times 97.6) = 16.8\\ \\text{m}\\Omega$, conduction 15.2 W, total 18.2 W.)

**With 8 K/W:** the coefficient becomes $8 \\times 0.063 = 0.504$:

$$T_j = \\frac{50 + 8 \\times 10.425}{1 - 0.504} = \\frac{133.4}{0.496} = 269\\ °\\text{C}$$

— far beyond any rating; in reality the device would fail. Notice the denominator $1 - R_{th}\\cdot dP/dT$: as it approaches zero, temperature diverges. That is **thermal runaway**, the electrothermal analogue of the BJT runaway ([[elec-03|thermal runaway]]): the loop gain of the positive temperature coefficient times the thermal resistance must stay well below one.`,
      answer: `About 123 °C with 4 K/W. With 8 K/W the iteration gives an impossible 269 °C — the loop gain approaches 0.5 and the design is unacceptable; with a little more it would run away.`,
    },
    {
      id: 'p10p3', level: 3,
      statement: `A city bus's traction inverter IGBTs experience a junction swing of about 50 K at each of 200 accelerations per hour, 16 hours a day. A module is qualified for $2\\times10^6$ cycles at $\\Delta T_j = 40\\ \\text{K}$ (same mean temperature). Using $N_f \\propto \\Delta T_j^{-5}$, estimate its life. What design changes would extend it to 15 years?`,
      solution: `**Cycles to failure at 50 K:**

$$N_f = 2\\times10^6 \\times \\left(\\frac{40}{50}\\right)^5 = 2\\times10^6 \\times 0.328 = 6.55\\times10^5$$

**Cycles per year:** $200 \\times 16 \\times 365 = 1.17\\times10^6$.

**Life:** $6.55\\times10^5/1.17\\times10^6 = 0.56\\ \\text{years}$ — about seven months. Unacceptable.

**Target:** 15 years needs $15 \\times 1.17\\times10^6 = 1.75\\times10^7$ cycles, i.e. 8.8 times the qualified $2\\times10^6$ at 40 K. Required swing:

$$\\Delta T_j = 40 \\times 8.8^{-1/5} = 40 \\times 0.647 = 26\\ \\text{K}$$

**Ways to cut the swing from 50 K to about 26 K:**

1. **More silicon** — a larger module or paralleled devices lower current density and losses per chip; the swing falls roughly in proportion to loss.
2. **Lower thermal impedance near the chip** — better substrates, sintered die attach, double-sided cooling. Note that a bigger heatsink barely helps: the swing during a 10-second acceleration is set mainly by the fast chip-to-baseplate part of $Z_{th}$.
3. **Lower switching losses** — SiC devices, or reducing the switching frequency during acceleration.
4. **More robust technology** — modules with copper bond wires or sintered silver tolerate several times more cycles at the same swing, raising the qualification curve itself.

In practice traction inverters combine all four, and are sized by their cycling lifetime, not by their rated current.`,
      answer: `About 6.6 × 10⁵ cycles against 1.17 × 10⁶ per year: roughly seven months. For 15 years the swing must fall to about 26 K, by more silicon, lower near-chip thermal impedance, lower switching loss and cycling-robust module technology.`,
    },
  ],
}
