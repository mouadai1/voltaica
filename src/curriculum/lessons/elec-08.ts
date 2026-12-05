import type { WrittenLesson } from './index'

export const elec08: WrittenLesson = {
  id: 'elec-08',
  sections: [
    {
      stage: 'history',
      title: 'Turning the world into volts',
      blocks: [
        { kind: 'prose', text: `In 1821 **Thomas Johann Seebeck** in Berlin noticed that a compass needle was deflected near a closed loop of two different metals when one junction was heated. He thought he had found a link between heat and magnetism; in fact a current was flowing. The **thermoelectric effect** became the thermocouple, and by the 1880s **Henri Le Chatelier**'s platinum–rhodium couple could measure furnace temperatures reproducibly.

In 1843 **Charles Wheatstone** popularised the bridge circuit that **Samuel Hunter Christie** had described ten years earlier: four resistances in a diamond, balanced so that a detector across the middle reads zero. Comparing an unknown with a standard by nulling, rather than by reading a deflection, became the basis of precision measurement. In 1887 **Hugh Longbourne Callendar** showed that the resistance of pure platinum was so stable and reproducible that it could define a temperature scale — the platinum resistance thermometer, still the reference instrument between about −259 °C and 962 °C.

In 1879 **Edwin Hall**, a graduate student at Johns Hopkins, found that a magnetic field across a current-carrying gold strip produced a small voltage at right angles to both. A century later, Hall sensors in semiconductors measure current without touching the conductor.

In 1938 **Edward Simmons** at Caltech and **Arthur Ruge** at MIT independently developed the bonded wire **strain gauge**, glued to a surface so that its resistance changes as the surface stretches. With it, every load cell, pressure transmitter and structural test became possible.

What unites these is a single idea: find a physical effect that converts the quantity you care about into an electrical one, then understand every other thing that effect responds to.` },
      ],
    },
    {
      stage: 'need',
      title: 'Control is only as good as its measurements',
      blocks: [
        { kind: 'prose', text: `Every protection relay, motor drive, battery manager, grid controller and energy meter acts on measurements. A drive controlling torque needs current to within a percent; a battery management system needs cell voltages to millivolts, because state of charge depends on them; a revenue meter must be accurate to a fraction of a percent, because money depends on it; a protection relay must measure current faithfully up to twenty times rated, through CT saturation.

A sensor never measures only what you want. A thermocouple's voltage depends on the temperature at *both* ends; a shunt's resistance changes with its own heating; a Hall sensor drifts with temperature and saturates. **Instrumentation** is the discipline of knowing what a measurement really represents, how wrong it might be, and how to show that the error is small enough — the **error budget** and **calibration**.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Transduction, and everything else it responds to',
      blocks: [
        { kind: 'prose', text: `Every sensor relies on one physical effect:

- **Resistance changes** — RTDs and thermistors (temperature), strain gauges (strain), photoresistors (light).
- **Thermoelectric voltage** — thermocouples: a voltage proportional to the temperature *difference* between two junctions.
- **Magnetic effects** — Hall sensors and magnetoresistive sensors (field, hence current); current transformers and Rogowski coils (changing current, by [[em-04|Faraday's law]]); fluxgates (very precise DC field).
- **Capacitance changes** — humidity, proximity, pressure, liquid level.
- **Piezoelectric charge** — vibration and dynamic pressure.
- **Optical counting** — encoders that count slots on a disc for position and speed.

And every sensor also responds to things you did *not* want: temperature (almost always), supply voltage, ageing, its own heating, mechanical stress, stray fields. A good measurement chooses a sensor whose wanted response is large and whose unwanted responses are small, then *cancels* the remaining unwanted ones: by using a bridge (so that equal changes cancel), by compensating with a second sensor, or by measuring the disturbing quantity and correcting for it.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Accuracy is a budget, not a number',
      blocks: [
        { kind: 'prose', text: `Ask "how accurate is this measurement?" and the honest answer is a list.

The sensor's tolerance. Its drift with temperature over the range you'll use it. Its non-linearity. Its noise. The amplifier's offset and gain error ([[elec-05|op-amps]]). The ADC's resolution and reference error ([[elec-09|ADCs]]). Lead resistance. Self-heating. The reference standard used to calibrate it.

Each contributes. Independent random contributions add as the root of the sum of squares (RSS), because they are unlikely all to be at their worst together; systematic contributions that always push the same way add directly. A good engineer writes the list down, finds the one or two largest items, and spends effort *there*. Improving the ADC from 0.01 % to 0.001 % is pointless if the sensor drifts by 0.5 %.

And a number on a display means nothing without **traceability**: a chain of calibrations, each with stated uncertainty, back to national standards. That is how a kilowatt-hour on a meter in one country agrees with one in another.` },
      ],
    },
    {
      stage: 'physics',
      title: 'The main sensors of electrical engineering',
      blocks: [
        { kind: 'prose', text: `**Resistance temperature detectors (RTDs).** Platinum's resistance rises almost linearly with temperature: the standard Pt100 is 100.00 Ω at 0 °C and has a mean coefficient of 0.00385 per kelvin between 0 and 100 °C. The measuring current heats it (self-heating), and lead resistance adds to it, so precise measurements use **four-wire** (Kelvin) connections: two leads carry the current, two sense the voltage and carry none.

**Thermistors.** Semiconducting oxides with large, non-linear coefficients (−4 % per kelvin for NTC types): very sensitive over a limited range; used for battery and winding temperature and inrush limiting.

**Thermocouples.** Two dissimilar metals joined at the measuring point produce a voltage that depends on the temperature difference between that junction and the **reference (cold) junction** where the wires meet copper. Type K (chromel–alumel) gives about 41 µV/K and works to 1200 °C. The reference junction's temperature must be measured and its voltage added back — **cold-junction compensation**.

**Current shunts.** Low-value resistors of alloys with tiny temperature coefficients (manganin), with four terminals. Simple and accurate from DC to high frequency, but they dissipate power and are not isolated ([[elec-06|isolation]]).

**Current transformers.** For AC, a toroid around the conductor with a many-turn secondary: isolated, rugged, with no insertion loss; but no DC, and saturation under fault or DC offset ([[mach-08|protection CTs]]). Rogowski coils (air-cored) never saturate and need an integrator.

**Hall-effect and fluxgate sensors.** Measure the magnetic field around a conductor: DC and AC, isolated. Open-loop Hall sensors are simple but drift; closed-loop designs drive a compensating winding to null the field, so the secondary current is an accurate copy of the primary. Fluxgates reach parts per million.

**Encoders and resolvers.** Incremental encoders give pulses per revolution (with two channels in quadrature for direction); absolute encoders give a code; resolvers are rotary transformers whose output amplitudes encode angle, rugged enough for traction motors.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Sensor equations and error arithmetic',
      blocks: [
        { kind: 'equation',
          tex: 'R(T) = R_0\\,(1 + \\alpha T) \\quad (\\text{Pt100: } R_0 = 100\\ \\Omega,\\ \\alpha = 0.00385\\ \\text{K}^{-1})',
          name: 'RTD, linear approximation',
          meaning: `Adequate from about 0 to 100 °C. The full Callendar–Van Dusen equation adds quadratic (and below 0 °C cubic) terms.`,
          symbols: [
            { sym: 'R_0', desc: 'resistance at 0 °C', unit: 'Ω' },
            { sym: '\\alpha', desc: 'mean temperature coefficient', unit: 'K⁻¹' },
          ] },
        { kind: 'equation',
          tex: 'V_{meas} = E(T_{hot}) - E(T_{cj}) \\;\\Rightarrow\\; E(T_{hot}) = V_{meas} + E(T_{cj})',
          name: 'Thermocouple with cold-junction compensation',
          meaning: `$E(T)$ is the standard reference table voltage for that thermocouple type (relative to 0 °C). Measure the cold-junction temperature, add its table voltage, then invert the table.`,
          symbols: [{ sym: 'E(T)', desc: 'reference EMF at T', unit: 'V' }] },
        { kind: 'equation',
          tex: 'u_c = \\sqrt{u_1^2 + u_2^2 + \\cdots + u_n^2}',
          name: 'Combined standard uncertainty (independent contributions)',
          meaning: `The Guide to the Expression of Uncertainty in Measurement (GUM) method: independent standard uncertainties, each converted to the output quantity, combine as root-sum-square. Correlated or systematic terms add linearly.`,
          symbols: [{ sym: 'u_i', desc: 'individual standard uncertainties', unit: '' }] },
        { kind: 'equation',
          tex: '\\frac{\\Delta P}{P} \\approx \\tan\\phi\\;\\Delta\\phi',
          name: 'Phase error in power measurement',
          meaning: `A small phase error $\\Delta\\phi$ (radians) between voltage and current channels causes a power error proportional to $\\tan\\phi$: negligible at unity power factor, large at low power factor.`,
          symbols: [{ sym: '\\phi', desc: 'load power-factor angle', unit: 'rad' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Measurements, worked',
      blocks: [
        { kind: 'example',
          title: 'An RTD and a thermocouple',
          given: `(a) A Pt100 read with 1 mA at 100 °C; its self-heating coefficient in still air is 0.4 K/mW. Each lead has 0.1 Ω. (b) A type K thermocouple at 400 °C with its cold junction at 25 °C. Table values: $E(400\\ °\\text{C}) = 16.397\\ \\text{mV}$, $E(25\\ °\\text{C}) = 1.000\\ \\text{mV}$.`,
          find: `(a) The resistance, the self-heating error and the two-wire lead error. (b) The voltage measured and the error if cold-junction compensation is forgotten.`,
          steps: [
            { text: `**(a) Resistance:**`, tex: 'R = 100(1 + 0.00385 \\times 100) = 138.5\\ \\Omega' },
            { text: `**Self-heating:** power $= I^2R$, temperature rise from the coefficient:`, tex: 'P = (10^{-3})^2 \\times 138.5 = 0.139\\ \\text{mW} \\;\\Rightarrow\\; \\Delta T = 0.4 \\times 0.139 = 0.055\\ \\text{K}' },
            { text: `**Two-wire lead error:** 0.2 Ω of leads read as extra RTD resistance, at 0.385 Ω/K:`, tex: '\\Delta T = \\frac{0.2}{0.385} = 0.52\\ \\text{K}' },
            { text: `**(b) Measured voltage:**`, tex: 'V = 16.397 - 1.000 = 15.397\\ \\text{mV}' },
            { text: `**Without compensation**, 15.397 mV read straight from the table is about $1.000/0.041 \\approx 24\\ \\text{K}$ too low:`, tex: 'T_{read} \\approx 376\\ °\\text{C} \\quad (\\text{error} \\approx -24\\ \\text{K})' },
          ],
          answer: `(a) 138.5 Ω; self-heating adds 0.055 K; two-wire leads add 0.52 K — ten times worse, which is why precise RTDs use four wires. (b) 15.397 mV measured; forgetting cold-junction compensation reads about 24 K low.`,
          check: `A thermocouple is a differential thermometer: it never measures temperature, only a difference between two places. The cold-junction error equals the cold-junction temperature itself (roughly), and it changes as the room warms — a 24 K error today may be 30 K in summer. Every thermocouple instrument therefore contains a second, absolute sensor at its terminals.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Sensors in power and energy systems',
      blocks: [
        { kind: 'prose', text: `**Motor drives and inverters**: phase currents by shunts, Hall or fluxgate sensors; DC-link voltage by isolated dividers; rotor position by encoders or resolvers; heatsink and winding temperature by NTCs.

**Battery systems**: every cell's voltage to a few millivolts, pack current by shunt or Hall sensor integrated over time (coulomb counting), and dozens of temperature sensors.

**Protection and metering**: instrument transformers (CTs and VTs) scale grid quantities to 1 A/5 A and 100/110 V. Metering CTs are accurate at normal load and saturate early, deliberately protecting meters; protection CTs stay linear to twenty times rated and are less accurate at low current. Low-power instrument transformers and optical current sensors are used in digital substations.

**Transformers and machines**: winding hot-spot by fibre-optic sensors, oil temperature by RTDs, partial discharge by acoustic and high-frequency sensors, vibration by piezoelectric accelerometers.

**Grid monitoring**: phasor measurement units timestamp voltage and current phasors to microseconds of GPS time ([[ps-14|PMUs]]).

**Renewables**: irradiance by pyranometers, wind by anemometers, used for performance and forecasting.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Building an honest measurement',
      blocks: [
        { kind: 'prose', text: `**Write the error budget first.** List every contribution, convert each to the output quantity, separate random from systematic, and find the dominant terms before choosing parts.

**Use four-wire connections** for low resistances and RTDs: shunts have separate sense terminals for a reason.

**Use ratiometric measurement.** Excite a bridge from the same voltage that serves as the ADC's reference; excitation variations then cancel.

**Keep sensor power low.** Self-heating is an error; pulse the excitation if needed.

**Calibrate, and say against what.** A two-point calibration (zero and span) removes offset and gain error; multi-point calibration removes non-linearity. Record the reference used and its own uncertainty; recalibrate at intervals.

**Respect the sensor's bandwidth and range.** A CT used beyond its knee point, a Hall sensor near saturation or a thermocouple in a fast transient all mislead quietly.

**Mind thermoelectric voltages.** Every junction of dissimilar metals — copper to solder to resistor lead — is a thermocouple of a few µV/K. In microvolt measurements, keep junctions in pairs at equal temperatures.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What sensors cannot tell you',
      blocks: [
        { kind: 'prose', text: `**A sensor measures itself.** A temperature sensor tells you its own temperature, which may lag or differ from the thing you care about (the winding hot spot, the gas in a pipe). Placement and thermal contact matter as much as the sensor.

**Resolution is not accuracy.** A display with six digits may be accurate to two. Resolution says how finely you can see changes; accuracy says how close you are to the truth.

**Calibration expires.** Drift, ageing and mechanical shock move sensors after calibration. Uncertainty statements carry a date.

**Some quantities are inferred.** State of charge, rotor temperature, flux and torque in many drives are estimated from models and other measurements, inheriting the model's errors.

**Bandwidth and aliasing.** A sensor that is perfectly accurate at DC may be useless for transients, and any fast content not filtered before sampling will alias ([[elec-06|anti-aliasing]]).

**The act of measuring disturbs.** A shunt adds resistance to the circuit; a voltmeter loads a high-impedance node; a probe's capacitance slows an edge. The disturbance must be small compared with the uncertainty you claim.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'e8q1', type: 'mcq',
      prompt: `Why do precise RTD measurements use four wires?`,
      choices: [
        { text: `To carry more current`, why: 'More current would increase self-heating.' },
        { text: `So that the voltage is sensed on two wires that carry no current, eliminating the lead resistance from the measurement`, correct: true, why: 'Correct. The current flows on one pair; the voltage is measured on the other, where no current means no voltage drop.' },
        { text: `For redundancy in case one breaks`, why: 'A broken wire in a four-wire circuit still breaks the measurement.' },
        { text: `To cancel thermocouple effects`, why: 'Thermoelectric voltages are a separate issue, handled by current reversal or matched junctions.' },
      ],
      solution: `With two wires, the measured resistance includes both leads. A Pt100 changes by only 0.385 Ω per kelvin, so 0.2 Ω of leads is a 0.5 K error, and it varies with the leads' own temperature. With four wires, the excitation current flows through one pair and the voltage is sensed across the RTD by the other pair, which carries essentially no current and so drops no voltage. The lead resistance drops out.`,
    },
    {
      id: 'e8q2', type: 'numeric',
      prompt: `A Pt100 ($R_0 = 100\\ \\Omega$, $\\alpha = 0.00385\\ \\text{K}^{-1}$) reads $119.25\\ \\Omega$. What is its temperature, in °C, using the linear approximation?`,
      answer: 50, unit: '°C', tolerance: 0.01,
      solution: `$$T = \\frac{R/R_0 - 1}{\\alpha} = \\frac{1.1925 - 1}{0.00385} = 50.0\\ °\\text{C}$$`,
      hint: `Invert $R = R_0(1 + \\alpha T)$.`,
    },
    {
      id: 'e8q3', type: 'numeric',
      prompt: `A shunt is rated $100\\ \\text{A}$ for $75\\ \\text{mV}$. What is its resistance, in mΩ?`,
      answer: 0.75, unit: 'mΩ', tolerance: 0.01,
      solution: `$$R = \\frac{0.075\\ \\text{V}}{100\\ \\text{A}} = 0.75\\ \\text{m}\\Omega$$

At full current it dissipates $0.075 \\times 100 = 7.5\\ \\text{W}$ — which is why shunts are rated at 75 mV or less, and why their temperature coefficient matters.`,
      hint: `$R = V/I$.`,
    },
    {
      id: 'e8q4', type: 'numeric',
      prompt: `Three independent error contributions of 0.1 %, 0.2 % and 0.05 % affect a measurement. What is the combined uncertainty by root-sum-square, in per cent?`,
      answer: 0.229, unit: '%', tolerance: 0.01,
      solution: `$$u_c = \\sqrt{0.1^2 + 0.2^2 + 0.05^2} = \\sqrt{0.0525} = 0.229\\ \\%$$

The 0.2 % term dominates: removing the 0.05 % term entirely would change the total only to 0.224 %.`,
      hint: `Square, add, square-root.`,
    },
    {
      id: 'e8q5', type: 'mcq',
      prompt: `A thermocouple instrument shows 376 °C while a reference thermometer at the same point reads 400 °C. The room is at 25 °C. What is the most likely fault?`,
      choices: [
        { text: `The thermocouple is open-circuit`, why: 'An open thermocouple would read nonsense or a fixed rail value, not 376 °C.' },
        { text: `Cold-junction compensation is missing or broken, so the reading is low by roughly the reference-junction temperature`, correct: true, why: 'Correct. A thermocouple measures the difference between hot and cold junctions; without adding back the cold junction, the reading is low by about its temperature.' },
        { text: `The ADC has too little resolution`, why: 'Resolution would produce small steps, not a 24 K offset.' },
        { text: `The RTD lead resistance is too high`, why: 'This is a thermocouple, not an RTD.' },
      ],
      solution: `A type K thermocouple produces about 41 µV/K of *difference* between its measuring junction and the point where its wires meet copper. At 400 °C with a 25 °C cold junction it produces $E(400) - E(25) = 15.397\\ \\text{mV}$. Read directly against the 0 °C-referenced table, that is about 376 °C. The instrument must measure its terminal temperature and add $E(25\\ °\\text{C}) = 1.000\\ \\text{mV}$. An offset roughly equal to room temperature is the signature of missing compensation.`,
    },
  ],

  problems: [
    {
      id: 'e8p1', level: 1,
      statement: `An incremental encoder has 2048 lines per revolution and is decoded in quadrature (×4). What angular resolution does it give? If counted over a 1 ms window, what is the speed resolution in rpm, and why does this method fail at low speed?`,
      solution: `**Counts per revolution:** $2048 \\times 4 = 8192$.

**Angular resolution:** $360°/8192 = 0.044°$.

**Speed resolution** with a 1 ms counting window: one count in 1 ms is $1/8192$ revolution per ms:

$$\\Delta n = \\frac{1}{8192} \\times 1000 \\times 60 = 7.3\\ \\text{rpm}$$

**At low speed.** At 10 rpm the motor produces only about 1.4 counts per millisecond; the measured speed jumps between 0 and 7.3 and 14.6 rpm — useless for control. The remedies: lengthen the window (slower update), measure the *time between* edges instead of counting them (precise at low speed, poor at high speed), or combine the two; drives switch methods with speed, or use sinusoidal encoders interpolated to far higher resolution.`,
      answer: `8192 counts per revolution, 0.044°; 7.3 rpm resolution in a 1 ms window. At low speed too few counts arrive per window; measure edge period instead, or interpolate.`,
    },
    {
      id: 'e8p2', level: 2,
      statement: `A strain-gauge load cell is excited with 10 V from a supply that varies ±1 %. Its output is digitised by an ADC with a separate 2.5 V reference that is accurate to 0.05 %. Compare the error from excitation variation with a ratiometric design where the ADC reference is derived from the excitation itself.`,
      solution: `**Bridge output** is proportional to excitation: $V_{out} = k\\,V_{ex}\\,F$, where $F$ is the force.

**Non-ratiometric.** The ADC measures $V_{out}$ against a fixed reference. A 1 % change in $V_{ex}$ changes the reading by 1 %: the excitation's variation appears directly as a 1 % gain error, twenty times the reference's 0.05 %.

**Ratiometric.** The ADC result is $V_{out}/V_{ref}$. If $V_{ref} = m V_{ex}$ (a divided-down copy of the excitation), then

$$\\frac{V_{out}}{V_{ref}} = \\frac{k V_{ex} F}{m V_{ex}} = \\frac{k}{m}F$$

$V_{ex}$ cancels completely. The remaining errors are the divider ratio $m$ (resistor matching and temperature coefficient, perhaps 0.01–0.02 %) and the bridge itself.

**Lesson.** When the sensor's output is proportional to an excitation, measuring the ratio rather than the absolute value removes the excitation's error entirely, and lets an ordinary supply replace a precision reference.`,
      answer: `Non-ratiometric: ±1 % error from the supply. Ratiometric: excitation cancels; only the divider ratio (≈0.01–0.02 %) remains.`,
    },
    {
      id: 'e8p3', level: 3,
      statement: `A power analyser measures a load at power factor 0.5 lagging. The voltage channel is accurate to 0.2 %, the current channel (a CT) to 0.5 %, and the CT introduces a phase error of 0.5°. Estimate the uncertainty in real power. Repeat for unity power factor. What does this imply for measuring transformer no-load losses?`,
      solution: `**Phase-error contribution** at $\\phi = 60°$ ($\\cos\\phi = 0.5$):

$$\\frac{\\Delta P}{P} = \\tan 60° \\times 0.5° \\times \\frac{\\pi}{180} = 1.732 \\times 0.00873 = 1.51\\ \\%$$

**Combined (RSS):**

$$u = \\sqrt{0.2^2 + 0.5^2 + 1.51^2} = 1.60\\ \\%$$

The phase error dominates.

**At unity power factor**, $\\tan 0 = 0$; the phase error contributes nothing to first order:

$$u = \\sqrt{0.2^2 + 0.5^2} = 0.54\\ \\%$$

**Transformer no-load losses.** In an open-circuit test the current is mostly magnetising current, at a power factor of perhaps 0.05–0.15 — an angle of 81–87°, where $\\tan\\phi$ is 6–19 ([[mach-02|open-circuit test]]). A 0.5° phase error then produces a 5–17 % error in the measured core loss, far exceeding anything the amplitude errors contribute. Loss measurement at low power factor demands instruments and transducers specified for phase accuracy to hundredths of a degree, which is why transformer test laboratories use special low-power-factor wattmeters and calibrated current transducers, and why IEC 60076 allows a tolerance on guaranteed losses that reflects measurement difficulty.`,
      answer: `About 1.6 % at power factor 0.5 (phase error dominates); 0.54 % at unity. At the very low power factors of no-load tests, phase error multiplies by $\\tan\\phi$ ≈ 6–19, so phase accuracy decides the result.`,
    },
  ],
}
