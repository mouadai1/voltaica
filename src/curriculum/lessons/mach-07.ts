import type { WrittenLesson } from './index'

export const mach07: WrittenLesson = {
  id: 'mach-07',
  sections: [
    {
      stage: 'history',
      title: 'Why a machine’s rating is a temperature',
      blocks: [
        { kind: 'prose', text: `Early electrical machines failed in one way above all others: their insulation burned. Cotton, silk, paper, shellac and varnish char when hot, and once insulation between turns fails, the winding short-circuits.

Engineers spent the first half of the twentieth century learning to quantify how heat destroys insulation. In 1892 **Charles Steinmetz** published his empirical law for hysteresis loss in iron, $P \\propto B^{1.6}$, which let designers predict core heating before building a machine. In 1930 **V. M. Montsinger** of General Electric reported that the life of oil-impregnated paper insulation roughly halved for every few degrees of extra temperature — the first quantitative "ageing rule". In 1948 **Thomas Dakin** of Westinghouse showed that insulation ageing follows the Arrhenius law of chemical reaction rates, putting the rule on a physical footing.

From this came the **insulation classes** still stamped on every machine nameplate: each class names a maximum continuous temperature at which a material system gives an acceptable life. A machine is rated in kilowatts or kVA, but what that number really states is the load at which the hottest spot in the winding reaches its class limit.` },
      ],
    },
    {
      stage: 'need',
      title: 'Losses are money, heat is life',
      blocks: [
        { kind: 'prose', text: `Every machine converts most of its input to useful output and a small fraction to heat. "Small" is deceptive.

**Losses cost money.** Electric motors use something like 40–45 % of all electricity worldwide. A motor running 6000 hours a year consumes, over its life, energy worth fifty to a hundred times its purchase price. One percentage point of efficiency is worth more than the motor.

**Losses become heat, and heat limits output.** The losses must flow out through the insulation, the iron and the cooling air or oil. The temperature rise needed to drive them out is what limits how much load the machine can carry. Halve the losses and you can nearly double the load for the same temperature — or keep the load and double the insulation life.

**Heat consumes the machine.** Insulation ages continuously, faster when hotter. A machine run 10 K above its design temperature for its whole life will last roughly half as long.

So the engineer has to know where each watt of loss arises, how it scales with load, voltage and speed, and how it turns into temperature.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Separating the losses',
      blocks: [
        { kind: 'prose', text: `The losses in any electrical machine fall into a few groups, each with its own physics and its own dependence on operating conditions. Tests can separate them, as the [[mach-02|transformer open- and short-circuit tests]] do.

**Copper (I²R) losses** in stator and rotor windings. Proportional to the square of current — to the square of load, roughly.

**Core (iron) losses** in the laminations: hysteresis plus eddy currents. They depend on flux density and frequency, so on voltage and speed, but hardly at all on load.

**Mechanical losses**: bearing friction and windage (air drag, plus the cooling fan). They depend on speed.

**Stray load losses**: everything else that grows with load — eddy currents in conductors and structural parts from leakage flux, harmonic fields, surface losses. Hard to calculate; in motors they are found as the residue when all the other losses are subtracted from the measured total, typically 0.5–2 % of output.

The crucial separation is between losses that are **constant** (core, mechanical — present whenever the machine runs) and losses that **grow with load** (copper, stray). Their ratio decides where a machine is most efficient.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'A bucket with a hole',
      blocks: [
        { kind: 'prose', text: `Think of a machine's temperature like the water level in a bucket with a hole in the bottom. Losses pour heat in; cooling lets heat out, faster as the machine gets hotter. The level rises until outflow matches inflow — the steady-state temperature rise.

Two consequences follow immediately.

**The final temperature is proportional to the losses.** Double the losses, double the temperature rise above ambient (roughly — cooling is not perfectly linear).

**It takes time to get there.** A big machine has a lot of iron and copper to heat — a big bucket — so its temperature approaches the final value exponentially with a **thermal time constant** of tens of minutes for a medium motor, hours for a large transformer. That is why machines can carry overloads for a while: the temperature has not caught up yet. It is also why a machine started repeatedly, or overloaded briefly many times, can overheat even though each event alone was harmless.

And the insulation does not care about the load; it cares about the temperature, and about how long it spends there.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Where each loss comes from',
      blocks: [
        { kind: 'prose', text: `**Copper loss.** Ohmic heating of conductors: $P = I^2R$, with $R$ rising about 0.39 % per kelvin for copper. At power frequency in large conductors, skin and proximity effects push current towards conductor surfaces and raise the effective AC resistance; this is why large windings use stranded, transposed conductors.

**Hysteresis loss.** Each magnetisation cycle drags the magnetic domains round the B–H loop, and the energy enclosed by the loop is dissipated as heat ([[em-09|magnetic materials]]). Loss per cycle depends on the material and on the peak flux density; loss per second is that times frequency.

**Eddy-current loss.** The alternating flux induces EMFs in the conducting steel itself ([[em-04|Faraday's law]]), driving circulating currents. In a thin lamination of thickness $t$ these currents are confined to the sheet; the loss grows with the square of thickness, frequency and flux density, and falls with resistivity. Silicon is added to electrical steel (around 3 %) mainly to raise its resistivity.

**Excess (anomalous) loss.** Measured core losses exceed the sum of classical hysteresis and eddy predictions, because domain walls move in jumps and concentrate eddy currents locally. Modern loss models include a third term for it.

**Mechanical losses.** Bearing friction grows roughly with speed; windage roughly with the cube of speed. The cooling fan of a self-ventilated motor is a significant part of windage loss — and its cooling falls off at low speed, which matters when an inverter runs the motor slowly.

**How heat leaves.** Conduction through the insulation to the core, then to the frame; convection to cooling air or oil; radiation from the surface. The insulation, a poor conductor of heat by its nature, sits in the hottest part of the path. That is why the winding's hottest spot, not its average, is what limits the rating.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The laws of loss and ageing',
      blocks: [
        { kind: 'equation',
          tex: 'P_h = k_h\\, f\\, B_{\\max}^{\\,n}\\, V_{core}, \\quad n \\approx 1.6\\text{–}2',
          name: 'Hysteresis loss (Steinmetz)',
          meaning: `Energy per cycle depends on the peak flux density raised to an empirical exponent; multiply by frequency for power. Steinmetz's original exponent was 1.6.`,
          symbols: [
            { sym: 'k_h', desc: 'material constant', unit: '' },
            { sym: 'B_{\\max}', desc: 'peak flux density', unit: 'T' },
          ] },
        { kind: 'equation',
          tex: 'p_e = \\frac{\\pi^2 f^2 B_{\\max}^2 t^2}{6\\rho}',
          name: 'Classical eddy loss in a lamination',
          meaning: `Loss per unit volume in a thin sheet with sinusoidal flux. The squares of frequency and thickness are why laminations are thin and why high-frequency cores are ferrite.`,
          symbols: [
            { sym: 't', desc: 'lamination thickness', unit: 'm' },
            { sym: '\\rho', desc: 'resistivity of the steel', unit: 'Ω·m' },
            { sym: 'p_e', desc: 'eddy loss per unit volume', unit: 'W/m³' },
          ] },
        { kind: 'equation',
          tex: '\\eta = \\frac{P_{out}}{P_{out} + P_{loss}} = 1 - \\frac{P_{loss}}{P_{in}}',
          name: 'Efficiency',
          meaning: `Efficiency is better measured through losses than through two large nearly equal powers: a 0.5 % error in measuring input and output separately can make a 95 % machine look 94 % or 96 %, while losses can be measured directly to a few per cent.`,
          symbols: [] },
        { kind: 'equation',
          tex: '\\theta(t) = \\theta_\\infty + (\\theta_0 - \\theta_\\infty)\\,e^{-t/\\tau}, \\qquad \\theta_\\infty \\propto P_{loss}',
          name: 'First-order thermal model',
          meaning: `Temperature rise approaches its steady value exponentially with the thermal time constant $\\tau$. Crude but surprisingly useful; overload relays are built on it.`,
          symbols: [
            { sym: '\\theta', desc: 'temperature rise above ambient', unit: 'K' },
            { sym: '\\tau', desc: 'thermal time constant', unit: 's' },
          ] },
        { kind: 'equation',
          tex: 'L \\propto e^{E_a/k_B T} \\quad\\approx\\quad L = L_0 \\cdot 2^{-(T - T_0)/\\Delta T}',
          name: 'Insulation life (Arrhenius, and the halving rule)',
          meaning: `Ageing is a chemical reaction whose rate rises exponentially with absolute temperature. Over a working range it reduces to a rule of thumb: life halves for every $\\Delta T$ of extra temperature — commonly taken as about 10 K for motor insulation and 6 K for transformer paper.`,
          symbols: [
            { sym: 'L', desc: 'expected insulation life', unit: 'h' },
            { sym: '\\Delta T', desc: 'halving interval', unit: 'K' },
          ] },
        { kind: 'table', caption: 'Thermal classes of insulation (IEC 60085)', head: ['Class', 'Maximum temperature', 'Typical use'], rows: [
          ['A (105)', '105 °C', 'older small machines, oil-paper'],
          ['E (120)', '120 °C', 'small motors'],
          ['B (130)', '130 °C', 'general motors (often the allowed rise)'],
          ['F (155)', '155 °C', 'most modern industrial motors'],
          ['H (180)', '180 °C', 'traction, high-temperature duties'],
        ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Putting numbers on loss',
      blocks: [
        { kind: 'example',
          title: 'Eddy loss in a lamination',
          given: `Silicon steel laminations $0.35\\ \\text{mm}$ thick, resistivity $0.50\\ \\mu\\Omega\\text{·m}$, density $7650\\ \\text{kg/m}^3$, operated at $B_{\\max} = 1.5\\ \\text{T}$, 50 Hz.`,
          find: `The classical eddy loss per kilogram, and what it would be with laminations 0.50 mm thick.`,
          steps: [
            { text: `**Per unit volume:**`, tex: 'p_e = \\frac{\\pi^2 \\times 50^2 \\times 1.5^2 \\times (0.35\\times10^{-3})^2}{6 \\times 0.50\\times10^{-6}} = 2267\\ \\text{W/m}^3' },
            { text: `**Per kilogram:**`, tex: '\\frac{2267}{7650} = 0.296\\ \\text{W/kg}' },
            { text: `**At 0.50 mm**, loss scales with $t^2$:`, tex: '0.296 \\times \\left(\\frac{0.50}{0.35}\\right)^2 = 0.604\\ \\text{W/kg}' },
          ],
          answer: `About $0.30\\ \\text{W/kg}$ at 0.35 mm and $0.60\\ \\text{W/kg}$ at 0.50 mm — thicker sheet doubles the eddy loss.`,
          check: `Measured total losses for good grain-oriented steel at 1.5 T, 50 Hz are around 0.8–1.0 W/kg: the classical eddy term is roughly a third, the rest being hysteresis and excess loss. A 100-tonne transformer core at about 1 W/kg loses about 100 kW continuously — every hour it is energised, for decades.` },
        { kind: 'example',
          title: 'What an efficiency point is worth',
          given: `A 30 kW motor runs 6000 hours a year at full load. Electricity costs 0.15 per kWh. An IE2 motor has efficiency 92.9 %; an IE3 motor 93.6 %.`,
          find: `The annual saving from choosing the IE3 motor.`,
          steps: [
            { text: `**Input powers:**`, tex: 'P_{in,IE2} = \\frac{30}{0.929} = 32.29\\ \\text{kW}, \\qquad P_{in,IE3} = \\frac{30}{0.936} = 32.05\\ \\text{kW}' },
            { text: `**Difference:**`, tex: '\\Delta P = 0.242\\ \\text{kW}' },
            { text: `**Annual energy and cost:**`, tex: '0.242 \\times 6000 = 1449\\ \\text{kWh}, \\qquad 1449 \\times 0.15 = 217\\ \\text{per year}' },
          ],
          answer: `About 1450 kWh and 217 currency units a year, for 0.7 percentage points of efficiency.`,
          check: `The losses fall from 2.29 kW to 2.05 kW — a 10 % cut in losses. With 10 % less loss, the IE3 motor's temperature rise is also about 10 % lower — some 8 K on an 80 K rise — which by the 10 K halving rule extends its insulation life by roughly 70 %. The price difference between the two motors is typically recovered in one to two years.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where loss and heat decide the design',
      blocks: [
        { kind: 'prose', text: `**Motor efficiency regulations.** IEC 60034-30-1 defines efficiency classes IE1 (standard) to IE4 (super premium), with IE5 defined separately; most countries now require at least IE3 for new motors in the common range. The step from IE1 to IE3 typically cuts losses by 20–40 %.

**Transformer loss regulations.** In the EU, the Ecodesign regulation for transformers sets maximum no-load and load losses; distribution transformers are one of the largest single sources of network losses because they are energised permanently.

**Overload relays and thermal models.** Motor protection relays run a thermal model of the motor, integrating current-squared over time against the motor's time constant, and trip before the modelled temperature exceeds the class limit — rather than tripping on current alone.

**Transformer loading guides.** IEC 60076-7 and IEEE C57.91 give methods to calculate hot-spot temperature and loss of life from a load profile and ambient temperature, so that a transformer can be overloaded deliberately for a few hours on a cold day without shortening its life.

**Cooling design.** TEFC motors (totally enclosed, fan-cooled), forced-air and water jackets; transformer cooling classes ONAN, ONAF, OFAF (oil natural/forced, air natural/forced). Adding fans to a transformer can raise its rating by a third.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing for heat',
      blocks: [
        { kind: 'prose', text: `**Rate by hot spot.** Standard practice is to allow a *temperature rise* one class below the insulation class — for example, class F insulation (155 °C) with a class B rise (80 K at 40 °C ambient). The margin absorbs hot-spot differences, voltage unbalance and harmonics, and buys long life.

**Mind altitude and ambient.** Ratings assume 40 °C ambient and up to 1000 m altitude. Thinner air at altitude cools less; hotter ambients leave less margin. Standards give derating factors.

**Derate on inverters.** Inverter supplies add harmonic losses and, at low speed, reduce the cooling from a shaft-mounted fan. A self-cooled motor driving a constant-torque load at low speed may need derating or a separate fan.

**Derate for unbalance.** A 3 % voltage unbalance can increase motor losses by around 20 %; NEMA MG1 recommends derating above 1 %.

**Respect starting duty.** Each start dumps heat equal to roughly the kinetic energy given to the load into the rotor. Motors are specified for a number of starts per hour.

**Measure losses, not efficiency.** IEC 60034-2-1 prefers methods that determine losses individually (summation of losses, with stray loss from test) rather than a direct input–output ratio, because the uncertainty in efficiency is then much smaller.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What the simple models miss',
      blocks: [
        { kind: 'prose', text: `**One time constant is not enough.** A real machine has several: the winding heats in minutes, the core and frame over an hour. A single-exponent model underestimates hot-spot temperature in short heavy overloads and overestimates it in long gentle ones. Better relays use two or more.

**Steinmetz's law is empirical.** The exponent varies with material and flux range, and the law ignores minor loops: distorted waveforms with small reversals cause extra hysteresis loss not captured by peak flux density alone. Inverter-fed machines see exactly such waveforms.

**The halving rule is an approximation.** Arrhenius ageing has a temperature-dependent halving interval, and moisture, oxygen, vibration and partial discharge age insulation too — often faster than heat. In high-voltage machines, partial discharge is frequently the life-limiting mechanism.

**Stray losses are hard to predict.** They depend on details of slot geometry, manufacturing tolerances and harmonics, and are usually measured, not calculated.

**Efficiency at the nameplate point is not the efficiency in service.** Motors often run at 50–70 % load, where their efficiency may be several points lower and their power factor much lower. Choosing a motor correctly sized for the actual load often saves more than choosing a higher class.` },
        { kind: 'callout', tone: 'limit', title: 'Temperature, not current, is the real limit', text: `A machine can carry well above rated current briefly and be undamaged, and can be destroyed at rated current if its cooling is blocked or its ambient is too hot. Protection that models temperature is better protection.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'm7q1', type: 'mcq',
      prompt: `Which of a motor's losses stay roughly constant from no load to full load?`,
      choices: [
        { text: `Copper losses in stator and rotor`, why: 'These go as the square of current, and so grow strongly with load.' },
        { text: `Core losses and friction and windage`, correct: true, why: 'Correct. Core loss depends on voltage and frequency; friction and windage on speed. All are nearly constant at constant speed and voltage.' },
        { text: `Stray load losses`, why: 'As the name says, they grow with load.' },
        { text: `None — all losses scale with load`, why: 'If that were true the machine would be equally efficient at every load, which it is not.' },
      ],
      solution: `At constant voltage and frequency the flux in the core is constant, so hysteresis and eddy losses are constant. A motor's speed changes only a few per cent with load, so friction and windage are nearly constant. These are the "fixed" losses.

Copper and stray load losses grow with the square of current. Efficiency peaks where variable losses equal fixed losses, and falls at light load, where fixed losses dominate.`,
    },
    {
      id: 'm7q2', type: 'numeric',
      prompt: `A motor takes $50\\ \\text{kW}$ from the supply and its total losses are $3.0\\ \\text{kW}$. What is its efficiency, in per cent?`,
      answer: 94, unit: '%', tolerance: 0.002,
      solution: `$$\\eta = 1 - \\frac{P_{loss}}{P_{in}} = 1 - \\frac{3.0}{50} = 0.94 = 94\\ \\%$$`,
      hint: `Output is input minus losses.`,
    },
    {
      id: 'm7q3', type: 'numeric',
      prompt: `Using the rule that motor insulation life halves for every 10 K rise in operating temperature, what percentage of its normal life would a motor achieve if it ran 20 K hotter throughout?`,
      answer: 25, unit: '%', tolerance: 0.01,
      solution: `Two halvings:

$$\\frac{L}{L_0} = 2^{-20/10} = 0.25 = 25\\ \\%$$

A motor expected to last 20 years at its design temperature would last about 5 years. Blocked cooling vents or a hot plant room can do this quietly.`,
      hint: `Each 10 K halves the life.`,
    },
    {
      id: 'm7q4', type: 'numeric',
      prompt: `If lamination thickness is halved, by what percentage of its original value does the classical eddy-current loss change (same steel, flux density and frequency)?`,
      answer: 25, unit: '%', tolerance: 0.01,
      solution: `Classical eddy loss per unit volume is proportional to $t^2$:

$$\\left(\\frac{1}{2}\\right)^2 = 0.25$$

The loss falls to 25 % of its original value. Hysteresis loss is unaffected, so total core loss falls by less.`,
      hint: `Eddy loss goes as the square of thickness.`,
    },
    {
      id: 'm7q5', type: 'mcq',
      prompt: `Why is a motor's rating fundamentally a temperature statement?`,
      choices: [
        { text: `Because electrical power is measured with thermometers`, why: 'Power is measured electrically; heat is what limits it.' },
        { text: `Because the load it can carry continuously is the load whose losses raise the winding hot spot to the insulation class limit at the stated ambient`, correct: true, why: 'Correct. The same motor can carry more load with better cooling or lower ambient, and less at altitude or in heat — the limit is temperature.' },
        { text: `Because copper melts at the rated current`, why: 'Insulation fails far below copper’s melting point.' },
        { text: `Because efficiency is defined by temperature`, why: 'Efficiency is a ratio of powers; temperature is the consequence of the losses.' },
      ],
      solution: `Nothing magnetic or electrical changes abruptly at rated load. What happens is that the losses at that load, flowing out through the cooling path, produce a steady-state hot-spot temperature at the limit of the insulation class, at a standard ambient (usually 40 °C) and altitude.

Change the cooling, the ambient or the altitude and the permissible load changes with it. That is why nameplates state an insulation class and ambient, and why derating tables exist.`,
    },
  ],

  problems: [
    {
      id: 'm7p1', level: 1,
      statement: `A 15 kW induction motor at full load has these losses: stator copper $520\\ \\text{W}$, rotor copper $330\\ \\text{W}$, core $280\\ \\text{W}$, friction and windage $150\\ \\text{W}$, stray load $120\\ \\text{W}$. Find the input power and efficiency. Then estimate the efficiency at half load, assuming copper and stray losses scale with the square of load and the rest are constant.`,
      solution: `**Full load.** Total losses $= 520 + 330 + 280 + 150 + 120 = 1400\\ \\text{W}$.

$$P_{in} = 15\\,000 + 1400 = 16\\,400\\ \\text{W}, \\qquad \\eta = \\frac{15\\,000}{16\\,400} = 91.5\\ \\%$$

**Half load.** Variable losses at full load: $520 + 330 + 120 = 970\\ \\text{W}$, so $970/4 = 243\\ \\text{W}$ at half load. Fixed losses: $280 + 150 = 430\\ \\text{W}$.

$$\\eta_{1/2} = \\frac{7500}{7500 + 243 + 430} = \\frac{7500}{8173} = 91.8\\ \\%$$

Slightly *better* than at full load: this motor's fixed and variable losses become equal at about $\\sqrt{430/970} = 67\\ \\%$ load, so its efficiency peaks between half and full load and is fairly flat in that range. At quarter load it would drop to about 88 %.`,
      answer: `Full load: 16.4 kW input, 91.5 %. Half load: about 91.8 %, because fixed and variable losses balance near two-thirds load.`,
    },
    {
      id: 'm7p2', level: 2,
      statement: `A motor with a thermal time constant of 40 minutes has a steady temperature rise of $80\\ \\text{K}$ at full load. At full load, 70 % of its losses are copper losses. Its winding may rise at most $105\\ \\text{K}$. The load increases to 130 %.

(a) Find the steady-state rise at 130 % load.
(b) How long can it carry the overload starting from cold?
(c) How long starting from its full-load temperature?`,
      solution: `**(a)** Losses at 130 % load, relative to full load: the copper part scales with $1.3^2 = 1.69$; the rest is constant.

$$\\frac{P_{loss}}{P_{loss,fl}} = 0.3 + 0.7 \\times 1.69 = 1.483$$

The steady rise is proportional to losses: $\\theta_\\infty = 80 \\times 1.483 = 118.6\\ \\text{K}$ — above the 105 K limit, so the overload cannot be continuous.

**(b) From cold** ($\\theta_0 = 0$):

$$105 = 118.6\\,(1 - e^{-t/40}) \\;\\Rightarrow\\; t = -40\\ln\\left(1 - \\frac{105}{118.6}\\right) = 86.5\\ \\text{min}$$

**(c) From full-load temperature** ($\\theta_0 = 80\\ \\text{K}$):

$$105 = 118.6 + (80 - 118.6)\\,e^{-t/40} \\;\\Rightarrow\\; t = -40\\ln\\frac{118.6 - 105}{118.6 - 80} = 41.7\\ \\text{min}$$

**The lesson.** The same overload is tolerable for twice as long if the machine starts cold. That is why overload relays model temperature, not current: a fixed current–time curve would either trip a cold motor needlessly or let a hot one burn.`,
      answer: `(a) 118.6 K steady rise. (b) About 87 minutes from cold. (c) About 42 minutes from full-load temperature.`,
    },
    {
      id: 'm7p3', level: 3,
      statement: `A plant has a 75 kW pump motor that is 25 years old with efficiency 91.0 %, running 7000 hours a year at an average of 80 % load (assume efficiency is unchanged at that load). A new IE4 motor would have 95.4 % efficiency and cost 6000 installed. Electricity costs 0.14 per kWh.

Find the simple payback. Then discuss what else should be checked before replacing it, and whether a variable-speed drive might be worth more than the motor.`,
      solution: `**Shaft power:** $0.8 \\times 75 = 60\\ \\text{kW}$.

**Input powers:**

$$P_{old} = \\frac{60}{0.910} = 65.93\\ \\text{kW}, \\qquad P_{new} = \\frac{60}{0.954} = 62.89\\ \\text{kW}$$

**Saving:** $3.04\\ \\text{kW} \\times 7000\\ \\text{h} = 21\\,280\\ \\text{kWh/year}$, worth $21\\,280 \\times 0.14 = 2979$ per year.

**Simple payback:** $6000/2979 = 2.0$ years.

**What else to check.**

- *Actual load and efficiency.* An old motor may have been rewound, often with some loss of efficiency; measure input power rather than trusting the nameplate. If it is really running at 50 % load, a smaller motor may be appropriate.
- *Speed.* High-efficiency motors usually have less slip and run a little faster. A centrifugal pump's power goes as roughly the cube of speed, so a 1 % rise in speed raises shaft power by about 3 % and can cancel much of the saving unless the impeller is trimmed or the pump is controlled.
- *Starting current.* Low-slip, high-efficiency motors often have higher inrush; check the protection and the supply.
- *Frame and mounting.* IE4 machines may be a different frame size or a permanent-magnet type requiring a drive.

**The drive question.** If the pump's flow is currently controlled by a throttling valve, the motor works against pressure that the valve then wastes. With a variable-speed drive, flow is controlled by speed, and power falls with roughly the cube of speed ([[mach-03|the cube law]]). Running at 80 % flow by speed rather than throttling can cut shaft power by a third or more — tens of kilowatts — dwarfing the 3 kW saved by motor efficiency. The right order is usually: fix the system (control method, oversizing), then the drive, then the motor.`,
      answer: `About 3.0 kW saved, 21 MWh and roughly 2980 a year: payback about 2 years. Check real load, speed change on a cube-law pump, inrush and frame first — and if flow is throttled, a variable-speed drive may save ten times more than the motor change.`,
    },
  ],
}
