import type { WrittenLesson } from './index'

export const elec04: WrittenLesson = {
  id: 'elec-04',
  sections: [
    {
      stage: 'history',
      title: 'The idea that waited thirty years',
      blocks: [
        { kind: 'prose', text: `The field-effect transistor is older than the bipolar one. In 1925–28 **Julius Edgar Lilienfeld**, an Austro-Hungarian physicist working in the United States, patented devices in which a voltage on an insulated electrode would control the conductivity of a thin semiconductor film beneath it. Nobody could make one work: the semiconductor surfaces of the time were covered in traps that soaked up the field. Shockley's own attempt at Bell Labs in 1945 failed for the same reason, and led instead to the bipolar transistor ([[elec-03|December 1947]]).

The fix was a perfect interface. In 1957–59 **Mohamed Atalla** at Bell Labs showed that a thermally grown layer of silicon dioxide passivated the silicon surface, tying up the dangling bonds. In 1959 Atalla and **Dawon Kahng** used it to build the first working **metal–oxide–semiconductor field-effect transistor**, presented in 1960. At first it was slower than bipolar transistors and Bell Labs saw little use for it.

Its advantages were about scale. In 1963 **Frank Wanlass** and **Chih-Tang Sah** at Fairchild showed **CMOS**: an n-channel and a p-channel MOSFET in series, one always off, so that a logic gate drew almost no current except while switching. Every microprocessor, memory and phone chip since is built from CMOS.

Power followed. Vertical power MOSFETs reached the market in the late 1970s — International Rectifier's HEXFET in 1978 among the first. For high voltage and high current, **B. Jayant Baliga** at General Electric combined a MOSFET's insulated gate with a bipolar transistor's conductivity, producing the **insulated-gate bipolar transistor**, introduced by GE in 1983. IGBTs now switch the traction motors of trains and cars, industrial drives and most medium-power converters.` },
      ],
    },
    {
      stage: 'need',
      title: 'Control without a current',
      blocks: [
        { kind: 'prose', text: `A bipolar transistor needs a continuous base current to stay on. For a logic gate that is wasted power; for a 50 A power switch with a gain of 10 it means a 5 A driver.

The ideal switch would be controlled by a *voltage*, draw no current at all while held on or off, turn on with almost no voltage across it, block high voltage when off, and switch between the two in nanoseconds. A MOSFET's gate is insulated by glass: it draws essentially no steady current. Once its gate capacitance is charged, it stays on for free.

That property makes possible two things that define modern technology: billions of logic gates on a chip without melting it, and power converters switching hundreds of kilohertz, making them small enough to fit in a phone charger ([[pe-01|switching as a design principle]]).` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Making a channel with a field',
      blocks: [
        { kind: 'prose', text: `Take p-type silicon. On top, a thin layer of insulating oxide; on that, a conducting **gate**. At either side of the gate, two heavily doped n-type regions: the **source** and the **drain**.

With zero gate voltage, source and drain are separated by p-type silicon: two back-to-back pn junctions. No current flows. The transistor is **off**.

Apply a positive voltage to the gate. It is a capacitor plate; the silicon beneath is the other plate. The positive gate repels holes from the surface and attracts electrons. Above a **threshold voltage** $V_{th}$, so many electrons gather at the surface that it *inverts*: a thin layer just under the oxide becomes n-type. That **inversion layer** connects source to drain: a channel. The transistor is **on**, and the more the gate voltage exceeds threshold, the more electrons the channel holds and the lower its resistance.

Nothing flows into the gate except the charge needed to charge its capacitance. The control is electrostatic.

**Saturation.** With a larger drain voltage, the channel near the drain is starved, because the gate-to-channel voltage there is smaller. When $V_{DS}$ exceeds $V_{GS} - V_{th}$, the channel "pinches off" at the drain end; further drain voltage hardly increases the current. The MOSFET then behaves as a voltage-controlled current source — the region used for amplification, and confusingly called *saturation* (the opposite of a BJT's saturation).` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A tap that opens with pressure, not flow',
      blocks: [
        { kind: 'prose', text: `Compare the two transistors as valves.

The **bipolar** transistor is a valve held open by a small continuous flow: stop the base current and it closes. To keep a big valve open you need a steady trickle forever.

The **MOSFET** is a valve held open by pressure on a sealed diaphragm. You have to push some fluid in to build the pressure (charge the gate), and pull it out to close (discharge the gate). In between, holding it open costs nothing.

For switching that is exactly what you want. The cost of a MOSFET switch is not in staying on, it is in *changing state*: every transition requires moving the gate charge, and every transition spends a moment half-on, with both voltage and current present, dissipating power. That is why switching losses grow with frequency, and why so much of power-electronics design is about switching fast and cleanly.

When fully on, a power MOSFET is simply a resistor, $R_{DS(on)}$, of milliohms. Losses are $I^2R$. Its resistance *rises* with temperature, so if two MOSFETs are in parallel, the hotter one takes less current — they share naturally, unlike BJTs.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Power devices: MOSFET and IGBT',
      blocks: [
        { kind: 'prose', text: `**Vertical structure.** A logic MOSFET is lateral: source, channel and drain on the surface. A power MOSFET is vertical: the current flows down through the wafer, from source contacts on top, through millions of tiny channels in parallel, into a thick lightly doped **drift region** that supports the blocking voltage, to the drain on the back.

**The blocking–resistance trade-off.** To block more voltage, the drift region must be thicker and more lightly doped ([[elec-02|depletion width]]). Both raise its resistance. For silicon, on-resistance rises roughly as the 2.5th power of breakdown voltage. A 40 V MOSFET can have 1 mΩ; a 600 V one of the same area perhaps 100 times more. Above a few hundred volts, silicon MOSFETs become uneconomic for high current — the "silicon limit". Superjunction structures and wide-gap materials (SiC, GaN) push the limit far out ([[elec-01|wide-gap materials]]).

**The IGBT.** Add a p-type layer below the drift region. When the device is on, this layer injects holes into the drift region, flooding it with carriers of both types — **conductivity modulation** — so that its resistance collapses. The on-state voltage becomes a nearly fixed 1.5–2.5 V, almost independent of the blocking voltage. The price: when turned off, those stored carriers must recombine, giving a **tail current** that slows turn-off and adds switching loss. IGBTs therefore win at high voltage and moderate frequency (up to a few tens of kHz); MOSFETs at lower voltage or higher frequency.

**Body diode.** The vertical MOSFET structure contains a pn junction from source to drain: an inherent antiparallel diode. Useful as a freewheeling path in bridges, but often with poor reverse recovery. IGBTs have none and are packaged with a separate diode.

**Gate charge.** The gate looks like a non-linear capacitor. During switching, the drain voltage swings while the gate voltage pauses on a "Miller plateau", because the gate must charge the gate–drain capacitance as the drain moves. The total gate charge $Q_g$, from datasheets, sets the driver current needed for a given switching time.` },
      ],
    },
    {
      stage: 'principles',
      title: 'MOSFET equations and loss estimates',
      blocks: [
        { kind: 'equation',
          tex: 'I_D = \\tfrac12 k\'\\frac{W}{L}\\,(V_{GS} - V_{th})^2 \\quad (V_{DS} \\ge V_{GS} - V_{th})',
          name: 'Square law in saturation',
          meaning: `The long-channel model: drain current grows with the square of the gate overdrive. $k' = \\mu_n C_{ox}$ is the process transconductance parameter; $W/L$ is the channel's width-to-length ratio. Short modern transistors depart from it (velocity saturation), but it is the basis of analogue intuition.`,
          symbols: [
            { sym: 'V_{th}', desc: 'threshold voltage', unit: 'V' },
            { sym: "k'", desc: 'μ C_ox', unit: 'A/V²' },
            { sym: 'W/L', desc: 'channel aspect ratio', unit: '' },
          ] },
        { kind: 'equation',
          tex: 'R_{DS(on)} \\approx \\frac{1}{k\'\\frac{W}{L}(V_{GS} - V_{th})} \\quad (\\text{small } V_{DS}), \\qquad P_{cond} = I_{rms}^2 R_{DS(on)}',
          name: 'On-state resistance and conduction loss',
          meaning: `With a small drain voltage the channel is a resistor controlled by the gate. Power switches are driven to a gate voltage well above threshold (often 10–15 V) so that $R_{DS(on)}$ is at its minimum.`,
          symbols: [{ sym: 'R_{DS(on)}', desc: 'on-state resistance', unit: 'Ω' }] },
        { kind: 'equation',
          tex: 'P_{sw} \\approx \\tfrac12 V I\\,(t_r + t_f)\\,f_{sw}, \\qquad P_{gate} = Q_g V_{drive} f_{sw}',
          name: 'Switching and gate-drive loss',
          meaning: `During each transition voltage and current overlap; the energy lost per transition, times the switching frequency, is switching loss. Charging and discharging the gate each cycle costs the driver $Q_gV$ per cycle.`,
          symbols: [
            { sym: 't_r, t_f', desc: 'current/voltage rise and fall times', unit: 's' },
            { sym: 'Q_g', desc: 'total gate charge', unit: 'C' },
          ] },
        { kind: 'equation',
          tex: 'P_{cond,IGBT} \\approx V_{CE(sat)}\\, I_{avg} + r_{CE} I_{rms}^2',
          name: 'IGBT conduction loss',
          meaning: `An IGBT on-state is modelled as a fixed voltage drop plus a small resistance: loss grows nearly linearly with current, not with its square.`,
          symbols: [{ sym: 'V_{CE(sat)}', desc: 'on-state voltage', unit: 'V' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Choosing a switch for a 400 V converter',
      blocks: [
        { kind: 'example',
          title: 'MOSFET versus IGBT at 20 A',
          given: `A switch in a 400 V DC-link converter carries 20 A while on (treat as DC for simplicity, 100 % of the time for conduction comparison). Candidate A: a 600 V silicon MOSFET with $R_{DS(on)} = 100\\ \\text{m}\\Omega$ at 25 °C, rising to 1.6 times at 125 °C, $Q_g = 60\\ \\text{nC}$. Candidate B: an IGBT with $V_{CE(sat)} = 1.7\\ \\text{V}$. Switching at 100 kHz, with combined rise and fall times of 80 ns; gate driven at 12 V.`,
          find: `The conduction losses, the gate-drive power and average gate current for 50 ns gate transitions, and the switching loss.`,
          steps: [
            { text: `**MOSFET conduction**, cold and hot:`, tex: 'P = 20^2 \\times 0.100 = 40\\ \\text{W}, \\qquad P_{hot} = 40 \\times 1.6 = 64\\ \\text{W}' },
            { text: `**IGBT conduction:**`, tex: 'P = 1.7 \\times 20 = 34\\ \\text{W}' },
            { text: `**Gate drive** for the MOSFET:`, tex: 'P_{gate} = 60\\times10^{-9} \\times 12 \\times 10^5 = 72\\ \\text{mW}, \\qquad I_{gate} \\approx \\frac{60\\ \\text{nC}}{50\\ \\text{ns}} = 1.2\\ \\text{A}' },
            { text: `**Switching loss** (same transition times assumed for both, to compare):`, tex: 'P_{sw} = \\tfrac12 \\times 400 \\times 20 \\times 80\\times10^{-9} \\times 10^5 = 32\\ \\text{W}' },
          ],
          answer: `Conduction: MOSFET 40 W cold and 64 W hot; IGBT 34 W. Gate drive 72 mW average but 1.2 A peak. Switching loss about 32 W at 100 kHz — comparable to conduction loss.`,
          check: `At 400 V a silicon MOSFET's on-resistance makes it lose to the IGBT in conduction, especially hot. But an IGBT's tail current would make its real switching loss at 100 kHz several times larger than the 32 W estimated with equal transition times, so at this frequency neither is good: this is exactly the region where SiC MOSFETs (perhaps 25 mΩ and fast) are now chosen. At 10 kHz the IGBT's switching loss would be a tenth and it would win; at 48 V a silicon MOSFET of 2 mΩ would lose under 1 W.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where each device lives',
      blocks: [
        { kind: 'prose', text: `**CMOS logic and memory** — the overwhelming majority of transistors ever made, now numbering in the sextillions. [[elec-07|Digital logic]] develops it.

**Low-voltage power MOSFETs** (20–200 V): synchronous buck converters on motherboards, battery protection, USB chargers, motor drives in tools and drones, 48 V automotive systems. On-resistances below a milliohm.

**High-voltage MOSFETs** (500–900 V superjunction, and SiC up to 1700 V and beyond): PC and server power supplies, solar inverters, EV on-board chargers and, in SiC, EV traction inverters.

**GaN transistors**: very fast lateral switches at 100–650 V, enabling the small fast chargers that switch at hundreds of kilohertz to megahertz.

**IGBTs** (600 V–6.5 kV): industrial drives, traction converters for trains and trams, wind and solar inverters, induction heating, welders, and HVDC converter valves built from thousands of press-pack devices.

**Analogue MOSFETs**: CMOS op-amps, ADCs and RF front ends in every phone, where their near-infinite input resistance and easy integration outweigh their lower transconductance.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Driving and protecting switches',
      blocks: [
        { kind: 'prose', text: `**Drive the gate hard and fast.** A gate driver must source and sink amps for tens of nanoseconds. Slow edges increase switching loss; a weak driver allows the Miller capacitance to turn the device back on when the other device in a bridge switches. Negative turn-off voltage or a Miller clamp is used for IGBTs and SiC.

**Mind the threshold and the gate limits.** Logic-level MOSFETs are fully on at 4.5 V; standard ones need 10 V. The oxide fails above about ±20 V: one spike can destroy the device. Gate resistors and clamp zeners are standard.

**Layout is part of the circuit.** Fast $di/dt$ through a few nanohenries of loop inductance makes volts of overshoot ($V = L\\,di/dt$: 10 nH at 1 A/ns is 10 V). Power loops are kept tiny, and decoupling capacitors sit right at the switch.

**Dead time in bridges.** Two switches in a half-bridge must never be on together, or they short the supply ("shoot-through"). Drivers insert a dead time of tens to hundreds of nanoseconds.

**Thermal design.** Junction temperature $T_j = T_a + P(R_{th,jc} + R_{th,cs} + R_{th,sa})$ must stay below 150–175 °C with margin; $R_{DS(on)}$ must be taken at the hot value, which may be 1.5–2 times the 25 °C figure.

**Avalanche and short-circuit ratings.** Inductive turn-off without a clamp drives the device into avalanche; IGBTs are usually rated to survive a short circuit for about 10 µs, long enough for desaturation protection in the driver to switch them off.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What these devices cannot do',
      blocks: [
        { kind: 'prose', text: `**Switching is never free.** Every transition costs energy in voltage–current overlap, gate charge, output capacitance ($\\tfrac12 C_{oss}V^2$ dissipated at hard turn-on) and diode recovery. Above some frequency these dominate, which is why soft-switching topologies exist.

**Silicon's trade-off is fundamental.** On-resistance against blocking voltage is set by the material's critical field. Clever structures bend the curve; only wider-gap materials move it substantially.

**IGBTs carry stored charge.** Their tail current limits frequency and adds loss; they cannot conduct in reverse without a separate diode.

**Threshold falls with temperature.** A MOSFET's $V_{th}$ drops several millivolts per kelvin. In linear operation (as in electronic loads or hot-swap circuits), at low gate overdrive, current *increases* with temperature, and paralleled devices can run away despite the positive coefficient of $R_{DS(on)}$. Datasheets show a "zero-temperature-coefficient" point that matters here.

**The square law is a teaching model.** Short-channel effects, velocity saturation, subthreshold conduction and leakage dominate nanometre devices. For design, foundry models (BSIM) are used.

**Gate oxides wear out.** High gate voltage, high temperature and radiation shift thresholds and eventually break down the oxide — a particular reliability concern for SiC.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'e4q1', type: 'mcq',
      prompt: `Why does a MOSFET draw essentially no gate current once it is switched on?`,
      choices: [
        { text: `Because its gate is insulated from the channel by a layer of oxide; once the gate capacitance is charged, no further current is needed`, correct: true, why: 'Correct. The gate is one plate of a capacitor. Current flows only to change its charge.' },
        { text: `Because the channel is very short`, why: 'Channel length affects speed and current, not the gate current.' },
        { text: `Because it is made of germanium`, why: 'MOSFETs are almost always silicon (or SiC, GaN); the insulated gate is the reason.' },
        { text: `Because its threshold voltage is zero`, why: 'Threshold voltages are typically 1–4 V; it is the insulation that matters.' },
      ],
      solution: `The gate–oxide–semiconductor sandwich is a capacitor. The gate voltage controls the channel through the electric field, not through any current. Charge must be delivered to change the gate voltage — at switching instants — but holding a steady state costs no power, apart from tiny leakage. That is the fundamental advantage over a bipolar transistor, which needs a continuous base current.`,
    },
    {
      id: 'e4q2', type: 'numeric',
      prompt: `A power MOSFET with $R_{DS(on)} = 8\\ \\text{m}\\Omega$ carries 25 A continuously. What is its conduction loss, in watts?`,
      answer: 5, unit: 'W', tolerance: 0.01,
      solution: `$$P = I^2 R_{DS(on)} = 25^2 \\times 0.008 = 5.0\\ \\text{W}$$

Remember to use the hot value of $R_{DS(on)}$ in a real design: at 125 °C it might be 1.5–1.7 times higher.`,
      hint: `When fully on, a MOSFET is a resistor.`,
    },
    {
      id: 'e4q3', type: 'numeric',
      prompt: `A MOSFET with total gate charge $Q_g = 40\\ \\text{nC}$ is driven at 10 V and switched at 200 kHz. What average power does the gate driver supply, in mW?`,
      answer: 80, unit: 'mW', tolerance: 0.01,
      solution: `$$P = Q_g V_{drive} f = 40\\times10^{-9} \\times 10 \\times 200\\times10^3 = 0.080\\ \\text{W} = 80\\ \\text{mW}$$

Half of this is dissipated charging the gate and half discharging it, almost all in the driver and gate resistors rather than the MOSFET.`,
      hint: `Each cycle the driver delivers charge $Q_g$ from a supply of $V_{drive}$.`,
    },
    {
      id: 'e4q4', type: 'mcq',
      prompt: `What makes an IGBT's on-state voltage nearly independent of its voltage rating, unlike a MOSFET's on-resistance?`,
      choices: [
        { text: `It has a thinner drift region`, why: 'An IGBT needs a drift region as thick as a MOSFET’s for the same blocking voltage.' },
        { text: `Its p+ collector layer injects holes into the drift region when on, flooding it with carriers (conductivity modulation) so its resistance collapses`, correct: true, why: 'Correct. The lightly doped drift region, which sets a MOSFET’s resistance, is swamped with injected carriers in an IGBT.' },
        { text: `It switches faster`, why: 'IGBTs are generally slower, because of stored charge.' },
        { text: `It has no gate`, why: 'It has an insulated gate — that is half its name.' },
      ],
      solution: `In a MOSFET, current through the drift region is carried by the few majority carriers set by its light doping, so a thick, lightly doped (high-voltage) region has high resistance. In an IGBT, the bottom p+ layer injects minority carriers that fill the drift region far above its doping level. Its resistance falls dramatically, leaving a nearly constant junction-like drop of 1.5–2.5 V. The stored carriers are also why IGBTs turn off with a tail current.`,
    },
    {
      id: 'e4q5', type: 'mcq',
      prompt: `What made CMOS logic, demonstrated by Wanlass and Sah in 1963, so important?`,
      choices: [
        { text: `It switched faster than any bipolar logic of the time`, why: 'Early CMOS was slower than bipolar logic.' },
        { text: `In each gate one transistor of the complementary pair is always off, so the gate draws almost no current except while switching`, correct: true, why: 'Correct. Near-zero static power is what allows billions of gates on a single chip.' },
        { text: `It did not need a power supply`, why: 'It needs a supply; it just draws little current from it when idle.' },
        { text: `It used vacuum tubes`, why: 'CMOS is entirely solid-state.' },
      ],
      solution: `A CMOS inverter is an n-channel MOSFET to ground and a p-channel MOSFET to the supply, sharing a gate. For either logic input, one is on and the other off, so no path exists from supply to ground except during the brief transition. Static power is essentially leakage only. That is what makes it possible to integrate billions of transistors without the chip dissipating kilowatts — and why CMOS displaced bipolar logic once its speed caught up.`,
    },
  ],

  problems: [
    {
      id: 'e4p1', level: 1,
      statement: `An n-channel MOSFET has $V_{th} = 1.0\\ \\text{V}$ and $k'W/L = 2\\ \\text{mA/V}^2$. Find the drain current in saturation at $V_{GS} = 3\\ \\text{V}$, and the on-resistance for small $V_{DS}$ at the same gate voltage.`,
      solution: `**Saturation current:**

$$I_D = \\tfrac12 \\times 2\\times10^{-3} \\times (3 - 1)^2 = 4.0\\ \\text{mA}$$

This holds for $V_{DS} \\ge V_{GS} - V_{th} = 2\\ \\text{V}$.

**On-resistance at small $V_{DS}$:**

$$R_{DS(on)} = \\frac{1}{2\\times10^{-3} \\times (3 - 1)} = 250\\ \\Omega$$

A logic-size transistor. A power MOSFET achieves milliohms by having a $W/L$ millions of times larger — millions of cells in parallel — and by being driven to $V_{GS} = 10\\ \\text{V}$.`,
      answer: `$I_D = 4.0\\ \\text{mA}$ in saturation; $R_{DS(on)} = 250\\ \\Omega$ in the linear region.`,
    },
    {
      id: 'e4p2', level: 2,
      statement: `A MOSFET dissipates a total of $12\\ \\text{W}$. Its junction-to-case thermal resistance is $0.8\\ \\text{K/W}$, the thermal pad $0.3\\ \\text{K/W}$, and the heatsink-to-air $4\\ \\text{K/W}$. Ambient is 45 °C. Find the junction temperature. If $R_{DS(on)}$ at that temperature is 1.5 times the value used to estimate the 12 W (mostly conduction loss), what really happens?`,
      solution: `**First estimate:**

$$T_j = 45 + 12(0.8 + 0.3 + 4) = 45 + 61.2 = 106\\ \\text{°C}$$

**The catch.** If the 12 W was calculated with the 25 °C on-resistance, the real conduction loss at about 106 °C is roughly 1.45 times greater (the coefficient grows towards 1.5 at 125 °C). Say the loss becomes about 17 W:

$$T_j = 45 + 17 \\times 5.1 = 132\\ \\text{°C}$$

At 132 °C the factor is a bit over 1.5, giving about 18 W and

$$T_j \\approx 45 + 18 \\times 5.1 = 137\\ \\text{°C}$$

The iteration converges near **137 °C** — about 30 K hotter than the naive estimate, and inside a 150 °C rating with little margin. In a worse thermal design it might not converge at all: that would be thermal runaway.

**Lesson.** Always iterate losses and temperature together, using the on-resistance at the temperature you expect, not the 25 °C headline value.`,
      answer: `Naive estimate 106 °C. Iterating with the hot on-resistance gives about 137 °C — little margin below 150 °C. Use hot parameters from the start.`,
    },
    {
      id: 'e4p3', level: 3,
      statement: `A half-bridge switches 400 V with 10 nH of stray inductance in its power loop. The current of 20 A falls to zero in 20 ns at turn-off. Estimate the voltage overshoot on the switch. The device is rated 600 V. What happens if the switching is made twice as fast to halve the switching loss, and what are the options?`,
      solution: `**Overshoot:**

$$V = L\\frac{di}{dt} = 10\\times10^{-9} \\times \\frac{20}{20\\times10^{-9}} = 10\\ \\text{V}$$

The switch sees about 410 V peak plus ringing — comfortable below 600 V.

**Twice as fast:** $di/dt$ doubles, the overshoot becomes 20 V. Still acceptable here. But in a real converter with 50 nH of poor layout and 100 A at 5 ns:

$$V = 50\\times10^{-9} \\times \\frac{100}{5\\times10^{-9}} = 1000\\ \\text{V}$$

— enough to destroy a 600 V device in one switching event. Even below destruction, fast edges ring with the loop inductance and the device capacitance at tens to hundreds of megahertz, radiating interference.

**The trade-off.** Faster switching lowers switching loss ($P \\propto t_{sw}$) but raises overshoot ($\\propto L/t_{sw}$) and electromagnetic interference. The options:

1. **Reduce loop inductance** — the most effective. Laminated busbars, decoupling capacitors placed directly at the switch, low-inductance packages and modules. Modern SiC modules achieve a few nanohenries.
2. **Snubbers** — small RC or RCD networks across the switch that absorb the energy of the stray inductance, at some loss.
3. **Controlled gate resistance** — slow the edges deliberately, accepting more switching loss.
4. **Soft switching** — resonant topologies that switch at zero voltage or zero current, avoiding the overlap altogether ([[pe-01|switching]]).

This is why wide-gap devices, which can switch in a few nanoseconds, require far more careful layout than the silicon IGBTs they replace.`,
      answer: `About 10 V of overshoot at 20 ns, 20 V at 10 ns — fine here, but $L\\,di/dt$ grows with speed and can reach destructive levels with poor layout. Reduce loop inductance first; then snubbers, gate resistance or soft switching.`,
    },
  ],
}
