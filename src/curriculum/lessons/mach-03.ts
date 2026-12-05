import type { WrittenLesson } from './index'

export const mach03: WrittenLesson = {
  id: 'mach-03',
  sections: [
    {
      stage: 'history',
      title: 'A field that turns by itself',
      blocks: [
        { kind: 'prose', text: `By the mid-1880s transformers had made alternating current the natural choice for distributing electricity, but there was no good AC motor. DC motors needed a commutator, which does not work on AC; the early AC motors were synchronous machines that could not start themselves. Industry ran on DC or on belts from steam engines, and an AC network could light a town but not drive its factories.

Two people solved the problem at almost the same time, apparently independently.

**Galileo Ferraris**, professor at the Royal Industrial Museum in Turin, experimented in 1885 with two coils at right angles fed with currents a quarter-cycle apart. The combined field rotated, and a copper cylinder placed inside it turned with it. He did not seek patents and published in March 1888 in a paper titled *Rotazioni elettrodinamiche*.

**Nikola Tesla**, a Serbian-American engineer who had left Edison's company, filed a series of US patents on polyphase motors and distribution in late 1887; they were granted in May 1888. On 16 May 1888 he lectured to the American Institute of Electrical Engineers on "A New System of Alternate Current Motors and Transformers". George Westinghouse bought the patents that year.

The form that conquered industry came a little later. **Mikhail Dolivo-Dobrovolsky**, working for AEG in Berlin, built a three-phase motor with a squirrel-cage rotor in 1889 — robust, cheap, with no sliding contacts — and in 1891 AEG and Oerlikon transmitted three-phase power about 175 km from Lauffen to the Frankfurt Electrical Exhibition at around 15 kV. After Lauffen–Frankfurt, three-phase AC with induction motors was the obvious system for new networks across the world.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why a motor with no brushes mattered',
      blocks: [
        { kind: 'prose', text: `A factory in 1890 had one big steam engine driving a line shaft along the ceiling, and every machine took its power off that shaft by a leather belt. Power was wasted in friction everywhere; one broken belt stopped a row of machines; the layout of the building was dictated by the shaft.

Electric motors promised to put power exactly where it was needed. DC motors could do it, but the commutator and brushes sparked, wore out, needed constant attention and could not be used in explosive atmospheres. They also tied the factory to a DC supply, and DC could not be distributed far.

What was wanted was a motor that would run directly from the AC network, start under load, need almost no maintenance, and cost little. The induction motor met every requirement. Today induction motors consume something like a third to half of all electricity generated worldwide — pumps, fans, compressors, conveyors, machine tools.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Two ideas: a rotating field, and a rotor that needs no connection',
      blocks: [
        { kind: 'prose', text: `**The rotating field.** Place three coils round a circle, 120° apart, and feed them with three-phase currents, which are themselves 120° apart in time. At each instant the three fields add up to a single resultant. As the currents cycle, that resultant keeps the same strength and turns steadily round the circle, completing one revolution per cycle for a two-pole winding. Stationary coils, no moving parts, and a field that spins.

Ferraris used two phases at 90°; Tesla's patents covered two- and three-phase systems. Three phases give a smoother field with less copper and became the standard.

**Induction in the rotor.** Put a conducting rotor in that field. If the rotor is slower than the field, its conductors are cut by moving flux, EMFs are induced ([[em-04|Faraday's law]]), currents flow, and those currents in the field feel a force ([[em-06|the Lorentz force]]) that drags the rotor after the field. No electrical connection to the rotor is needed at all: power crosses the air gap exactly as it crosses the gap between transformer windings.

**The cage.** Dolivo-Dobrovolsky's rotor was a set of bars in slots, shorted by rings at each end — a "squirrel cage". It has no insulation to fail, no brushes, no commutator. It is still how most motors in the world are built, with the bars now usually cast aluminium.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Chasing the field, and never quite catching it',
      blocks: [
        { kind: 'prose', text: `Think of the rotating field as a magnet spun round the outside of the rotor.

If the rotor turned at exactly the field's speed, the field would be stationary relative to the rotor bars. No change in flux, no induced EMF, no current, no force. So a motor cannot run at the field's speed — that speed is called **synchronous speed** — under its own power.

As the rotor slows below synchronous, the field sweeps past the bars at the difference in speed. That relative motion induces current, and the current produces torque. A little lag gives a little torque; more lag gives more. The motor settles at whatever lag produces the torque the load demands.

That lag, as a fraction of synchronous speed, is the **slip**. A typical motor at full load runs with 2–5 % slip: a four-pole motor on 50 Hz, whose field turns at 1500 rpm, runs at perhaps 1440–1470 rpm. Load it more and it slows a little more, producing more torque. It regulates itself.

Notice what this means for the rotor currents. The field passes a rotor bar at the slip speed, not the synchronous speed. So the rotor currents are alternating at a very low frequency — **slip times supply frequency**, a couple of hertz at full load. A transformer whose secondary is spinning, at a frequency set by how fast it is falling behind.` },
        { kind: 'callout', tone: 'intuition', title: 'The induction motor is a transformer', text: `Stator = primary, rotor = secondary, air gap = a rather poor core joint. At standstill it really is a transformer with a shorted secondary, which is why starting current is five to eight times running current. As it speeds up the rotor frequency falls and the "secondary" becomes less and less coupled. [[mach-04|The next lesson]] builds the equivalent circuit on exactly this analogy.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Where the torque comes from',
      blocks: [
        { kind: 'prose', text: `**Stator.** Three-phase windings distributed in slots round the bore produce a magnetomotive force that is, to a good approximation, sinusoidal round the air gap. Each phase alone produces a stationary field that pulsates in strength. Three of them, displaced in space and time, sum to a field of constant amplitude that rotates.

**Air gap.** Kept as small as manufacturing allows — a fraction of a millimetre in small motors, a few millimetres in large ones — because the magnetising current needed to push flux across it is proportional to its length. Unlike a transformer, an induction motor cannot avoid an air gap, so its magnetising current is much larger: 25–50 % of rated current, against a few per cent for a transformer. That is why induction motors run at lagging power factor, typically 0.8–0.9 at full load and much worse at light load.

**Rotor.** The rotating flux cuts the cage bars at slip speed. The induced EMF in each bar is proportional to that relative speed and to the flux. At small slip the rotor circuit is mostly resistive, so the bar currents are nearly in phase with their EMFs, and current and flux line up to give the maximum force. At large slip (near standstill) the rotor frequency is high, the rotor's leakage reactance dominates, the currents lag, and much of the current produces little torque. That is why the starting current is huge while the starting torque is only moderate.

**Power flow.** The power that crosses the air gap, $P_{ag}$, divides in a fixed proportion: a fraction $s$ is lost as heat in the rotor bars, and the rest, $(1-s)$, becomes mechanical power. A motor running at 3 % slip loses 3 % of its air-gap power in the rotor; one running at 50 % slip loses half. Running an induction motor at low speed by allowing large slip is therefore inherently wasteful.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Speed, slip and the power split',
      blocks: [
        { kind: 'equation',
          tex: 'n_s = \\frac{120 f}{p}\\ \\text{rpm}, \\qquad \\omega_s = \\frac{4\\pi f}{p}\\ \\text{rad/s}',
          name: 'Synchronous speed',
          meaning: `The field makes one revolution per cycle for a two-pole winding, half a revolution for four poles, and so on. $p$ is the number of poles (always even).`,
          symbols: [
            { sym: 'n_s', desc: 'synchronous speed', unit: 'rpm' },
            { sym: 'f', desc: 'supply frequency', unit: 'Hz' },
            { sym: 'p', desc: 'number of poles', unit: '' },
          ] },
        { kind: 'equation',
          tex: 's = \\frac{n_s - n}{n_s}, \\qquad f_r = s f',
          name: 'Slip and rotor frequency',
          meaning: `Slip is the rotor's lag as a fraction of synchronous speed: 1 at standstill, 0 at synchronous speed, a few per cent in normal running. The rotor currents alternate at slip frequency.`,
          symbols: [
            { sym: 's', desc: 'slip', unit: '' },
            { sym: 'n', desc: 'rotor speed', unit: 'rpm' },
            { sym: 'f_r', desc: 'rotor current frequency', unit: 'Hz' },
          ] },
        { kind: 'equation',
          tex: 'P_{rcu} = s\\,P_{ag}, \\qquad P_{mech} = (1 - s)\\,P_{ag}, \\qquad T = \\frac{P_{ag}}{\\omega_s}',
          name: 'The air-gap power split',
          meaning: `Of the power crossing the gap, the fraction $s$ heats the rotor and $(1-s)$ is converted to mechanical work. Torque equals air-gap power divided by synchronous angular speed — a result that makes torque calculations unusually simple.`,
          symbols: [
            { sym: 'P_{ag}', desc: 'air-gap power', unit: 'W' },
            { sym: 'P_{rcu}', desc: 'rotor copper loss', unit: 'W' },
            { sym: 'T', desc: 'electromagnetic torque', unit: 'N·m' },
          ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Proving the field rotates',
      blocks: [
        { kind: 'derivation',
          title: 'Three pulsating fields make one rotating field',
          steps: [
            { tex: 'F_a(\\theta, t) = F_m \\cos\\omega t\\, \\cos\\theta', why: 'Phase A’s winding produces an MMF distributed sinusoidally round the gap (angle $\\theta$), whose amplitude follows its current, $\\cos\\omega t$. On its own it pulsates in place.' },
            { tex: 'F_b = F_m \\cos(\\omega t - 120^\\circ)\\cos(\\theta - 120^\\circ), \\quad F_c = F_m \\cos(\\omega t + 120^\\circ)\\cos(\\theta + 120^\\circ)', why: 'Phases B and C are displaced by 120° both in space (their winding axes) and in time (their currents).' },
            { tex: '\\cos x \\cos y = \\tfrac12[\\cos(x - y) + \\cos(x + y)]', why: 'Expand each product with the product-to-sum identity.' },
            { tex: 'F_a + F_b + F_c = \\tfrac32 F_m \\cos(\\theta - \\omega t) + \\tfrac12 F_m \\sum_{k=0}^{2} \\cos(\\theta + \\omega t - 240^\\circ k)', why: 'The difference terms $\\cos(\\theta - \\omega t)$ are identical for all three phases and add. The sum terms carry phase shifts of 0°, 240° and 480° (= 120°).' },
            { tex: '\\sum_{k=0}^{2} \\cos(\\theta + \\omega t - 240^\\circ k) = 0', why: 'Three equal cosines 120° apart sum to zero.' },
            { tex: 'F(\\theta, t) = \\tfrac32 F_m \\cos(\\theta - \\omega t)', why: 'A wave of constant amplitude whose peak sits at $\\theta = \\omega t$: it travels round the gap at angular speed $\\omega$ (for a two-pole winding).' },
          ],
          result: `Three stationary windings fed with balanced three-phase current produce a field of constant amplitude, $\\tfrac32$ of one phase's peak, rotating at synchronous speed. Swapping any two supply leads reverses the sequence and reverses the rotation — which is how every three-phase motor is reversed.` },
        { kind: 'example',
          title: 'Reading a nameplate',
          given: `A three-phase motor nameplate reads $50\\ \\text{Hz}$, $1460\\ \\text{rpm}$, $15\\ \\text{kW}$. At rated load the air-gap power is $15.6\\ \\text{kW}$.`,
          find: `The number of poles, the slip, the rotor current frequency, the rotor copper loss and the torque.`,
          steps: [
            { text: `**Poles.** The rated speed is just below a synchronous speed. Candidates at 50 Hz are 3000, 1500, 1000, 750 rpm; 1460 is just below 1500, so:`, tex: 'p = \\frac{120 \\times 50}{1500} = 4' },
            { text: `**Slip:**`, tex: 's = \\frac{1500 - 1460}{1500} = 0.0267 = 2.67\\ \\%' },
            { text: `**Rotor frequency:**`, tex: 'f_r = 0.0267 \\times 50 = 1.33\\ \\text{Hz}' },
            { text: `**Rotor copper loss:**`, tex: 'P_{rcu} = 0.0267 \\times 15\\,600 = 416\\ \\text{W}' },
            { text: `**Electromagnetic torque.** $\\omega_s = 2\\pi \\times 1500/60 = 157.1\\ \\text{rad/s}$:`, tex: 'T = \\frac{15\\,600}{157.1} = 99.3\\ \\text{N·m}' },
          ],
          answer: `Four poles; slip 2.67 %; rotor currents at 1.33 Hz; 416 W lost in the rotor; electromagnetic torque 99.3 N·m.`,
          check: `Mechanical power developed is $(1 - s)P_{ag} = 15.18\\ \\text{kW}$; the rated 15 kW at the shaft is what remains after friction, windage and stray losses of about 180 W. Torque from the shaft side: $15\\,000 / (2\\pi \\times 1460/60) = 98.1\\ \\text{N·m}$ — slightly less than the electromagnetic torque, by the same mechanical losses.` },
      ],
    },
    {
      stage: 'applications',
      title: 'The workhorse',
      blocks: [
        { kind: 'prose', text: `**Pumps, fans and compressors** — the largest group by far, from domestic boiler pumps to multi-megawatt pipeline compressors. Their loads rise steeply with speed, which suits the induction motor's stiff speed characteristic.

**Conveyors, mills, crushers, machine tools** — anywhere a robust constant-speed drive is wanted.

**Variable-speed drives.** With an inverter supplying variable frequency, the synchronous speed itself becomes adjustable, and the induction motor becomes a precise variable-speed machine. Most new industrial motors are now inverter-fed. See [[mach-04|torque–speed and control]] and the power electronics school.

**Traction.** Many electric trains and some electric cars use inverter-fed induction motors: Tesla's early cars did, as do numerous locomotives. A cage rotor tolerates heat, vibration and overload well and needs no rare-earth magnets.

**Single-phase motors.** One winding alone produces a pulsating, not rotating, field and has no starting torque. Household appliances use an auxiliary winding with a capacitor, or a shaded pole, to create a crude rotating field for starting.

**Induction generators.** Driven above synchronous speed, slip becomes negative and the machine feeds power back into the network. Many older wind turbines are simple induction generators; modern ones use doubly fed induction machines with power electronics on the rotor.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Applying induction motors',
      blocks: [
        { kind: 'prose', text: `**Choose the poles for the speed.** On a fixed-frequency supply, speed is nearly fixed by the pole count: 2, 4, 6 or 8 poles give roughly 3000, 1500, 1000 or 750 rpm at 50 Hz (3600, 1800, 1200, 900 at 60 Hz). Four-pole motors are the most common and generally the cheapest per kilowatt.

**Size for the load, not more.** Efficiency and especially power factor fall at light load, because the magnetising current is drawn regardless. An oversized motor running at 30 % load is a poor power-factor load and a wasteful one.

**Check the supply can stand the start.** Direct-on-line starting draws five to eight times rated current for several seconds. On a weak supply that dips the voltage for everyone else. Starters that reduce the starting current are covered in [[mach-08|control and protection]].

**Efficiency classes.** Standards (IEC 60034-30-1) classify motors IE1 to IE4 and beyond. Since a motor's lifetime electricity cost is usually fifty to a hundred times its purchase price, a higher-efficiency motor almost always pays back.

**Direction.** Swap any two phases to reverse. On pumps and compressors, check rotation before coupling the load: many will be damaged by running backwards.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What the induction motor cannot do',
      blocks: [
        { kind: 'prose', text: `**It cannot run at synchronous speed.** Torque requires slip. For constant exact speed, use a [[mach-06|synchronous machine]].

**Its speed is nearly fixed on a fixed supply.** Speed varies only a few per cent from no load to full load. Before power electronics, wide speed control meant wasteful methods (adding rotor resistance) or DC motors.

**Poor power factor, especially lightly loaded.** The air gap needs magnetising current, all of it reactive. Industrial sites full of induction motors are the main reason for power-factor correction ([[circ-15|reactive power]]).

**High starting current, moderate starting torque.** At standstill the motor is a transformer with a shorted secondary.

**Single-phase operation is a fault condition.** If one supply phase is lost, a running three-phase motor keeps turning on the remaining two (now effectively single-phase) but draws much higher current and overheats; a stopped one will not restart. Phase-loss protection exists for exactly this.

**Sensitivity to voltage.** Torque at any slip goes as the square of the applied voltage. A 10 % voltage dip removes about 19 % of the available torque, and a heavily loaded motor may stall.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'm3q1', type: 'mcq',
      prompt: `Why can an induction motor never run at exactly synchronous speed under its own power?`,
      choices: [
        { text: `Because friction always slows it slightly`, why: 'Friction is real, but even an ideal frictionless motor could not reach synchronous speed and still produce torque.' },
        { text: `Because at synchronous speed the field does not move relative to the rotor, so no EMF is induced, no rotor current flows and there is no torque`, correct: true, why: 'Correct. Torque requires induced rotor current, which requires relative motion — slip.' },
        { text: `Because the stator field weakens at high speed`, why: 'The stator field amplitude is set by the supply voltage and is nearly constant.' },
        { text: `Because the rotor bars would melt`, why: 'At synchronous speed the rotor current would be zero, so it would run cold.' },
      ],
      solution: `Torque comes from current induced in the rotor, and current is induced only if flux is changing relative to the rotor bars. At synchronous speed the field and rotor move together; there is no relative motion, no induced EMF, no current and therefore no torque.

So the rotor always runs a little slower than the field — enough to induce the current the load requires. That lag is slip, and it is the reason the machine is called *asynchronous*.`,
    },
    {
      id: 'm3q2', type: 'numeric',
      prompt: `A 4-pole induction motor on a $50\\ \\text{Hz}$ supply runs with 5 % slip. What is its speed, in rpm?`,
      answer: 1425, unit: 'rpm', tolerance: 0.005,
      solution: `$$n_s = \\frac{120 \\times 50}{4} = 1500\\ \\text{rpm}$$

$$n = n_s(1 - s) = 1500 \\times 0.95 = 1425\\ \\text{rpm}$$`,
      hint: `Find synchronous speed from the poles and frequency, then take off the slip.`,
    },
    {
      id: 'm3q3', type: 'numeric',
      prompt: `A 6-pole, $60\\ \\text{Hz}$ induction motor runs at $1164\\ \\text{rpm}$. What is the frequency of the currents in its rotor bars, in hertz?`,
      answer: 1.8, unit: 'Hz', tolerance: 0.02,
      solution: `$$n_s = \\frac{120 \\times 60}{6} = 1200\\ \\text{rpm}, \\qquad s = \\frac{1200 - 1164}{1200} = 0.03$$

$$f_r = s f = 0.03 \\times 60 = 1.8\\ \\text{Hz}$$

The rotor currents alternate slowly because the field sweeps past the bars only at slip speed.`,
      hint: `The rotor sees the field moving at slip speed, so its frequency is slip times supply frequency.`,
    },
    {
      id: 'm3q4', type: 'mcq',
      prompt: `A motor's air-gap power is $20\\ \\text{kW}$. Which statement about its rotor copper loss is correct?`,
      choices: [
        { text: `It is fixed by the rotor resistance and does not depend on speed`, why: 'The loss depends on the rotor current, which depends on slip.' },
        { text: `It equals slip × 20 kW, so it is 1 kW at 5 % slip and 10 kW at 50 % slip`, correct: true, why: 'Correct. $P_{rcu} = sP_{ag}$: running at large slip wastes a large share of the air-gap power.' },
        { text: `It is always about 3 % of the output`, why: 'Only at a slip of about 3 %. The fraction is the slip itself.' },
        { text: `It is zero, because the rotor has no electrical connection`, why: 'Current is induced in the rotor and flows through its resistance; it has losses like any winding.' },
      ],
      solution: `Power crossing the air gap divides exactly: a fraction $s$ is dissipated in the rotor's resistance and $(1 - s)$ is converted to mechanical power. At 5 % slip, 1 kW of the 20 kW heats the rotor. At 50 % slip — running at half speed by adding rotor resistance, say — 10 kW does.

That is why speed control by increasing slip is inherently inefficient, and why variable-frequency drives, which move synchronous speed instead, replaced it.`,
    },
    {
      id: 'm3q5', type: 'mcq',
      prompt: `How is the direction of rotation of a three-phase induction motor reversed?`,
      choices: [
        { text: `By reversing the polarity of the rotor`, why: 'A cage rotor has no external connections and no fixed polarity.' },
        { text: `By interchanging any two of the three supply connections`, correct: true, why: 'Correct. That reverses the phase sequence, and the field rotates the other way.' },
        { text: `By reducing the supply frequency`, why: 'Lower frequency lowers synchronous speed; it does not reverse it.' },
        { text: `By reversing all three supply connections`, why: 'Rotating all three leads leaves the sequence unchanged (ABC → BCA is the same rotation).' },
      ],
      solution: `The rotating field turns in the direction of the phase sequence: A→B→C round the winding. Swapping any two leads makes it A→C→B, and the field — and so the rotor — turns the other way.

Moving all three leads one place round (A→B, B→C, C→A) is not a reversal; it is the same sequence starting from a different phase.`,
    },
  ],

  problems: [
    {
      id: 'm3p1', level: 1,
      statement: `List the synchronous speeds of 2-, 4-, 6- and 8-pole machines on 50 Hz and 60 Hz supplies. A motor nameplate reads 2950 rpm at 50 Hz. How many poles does it have, and what is its full-load slip?`,
      solution: `$n_s = 120f/p$:

- 2 poles: 3000 rpm at 50 Hz, 3600 rpm at 60 Hz
- 4 poles: 1500 and 1800 rpm
- 6 poles: 1000 and 1200 rpm
- 8 poles: 750 and 900 rpm

2950 rpm is just below 3000, so the motor has **2 poles**, and

$$s = \\frac{3000 - 2950}{3000} = 0.0167 = 1.67\\ \\%$$

Rated speed is always a little below a synchronous speed; finding the nearest synchronous speed above it gives the pole count.`,
      answer: `Synchronous speeds 3000/1500/1000/750 rpm at 50 Hz and 3600/1800/1200/900 at 60 Hz. The 2950 rpm motor has 2 poles and 1.67 % slip.`,
    },
    {
      id: 'm3p2', level: 2,
      statement: `A 4-pole, 50 Hz induction motor takes $45\\ \\text{kW}$ from the supply. Stator copper loss is $1.2\\ \\text{kW}$, core loss $0.9\\ \\text{kW}$, and friction and windage $0.6\\ \\text{kW}$. It runs at $1455\\ \\text{rpm}$. Find the air-gap power, rotor copper loss, shaft output, efficiency and shaft torque.`,
      solution: `**Slip:** $s = (1500 - 1455)/1500 = 0.03$.

**Air-gap power** — input minus stator losses (copper and core):

$$P_{ag} = 45 - 1.2 - 0.9 = 42.9\\ \\text{kW}$$

**Rotor copper loss:**

$$P_{rcu} = sP_{ag} = 0.03 \\times 42.9 = 1.287\\ \\text{kW}$$

**Mechanical power developed:**

$$P_{mech} = 42.9 - 1.287 = 41.61\\ \\text{kW}$$

**Shaft output** — less friction and windage:

$$P_{out} = 41.61 - 0.6 = 41.01\\ \\text{kW}$$

**Efficiency:**

$$\\eta = \\frac{41.01}{45} = 91.1\\ \\%$$

**Shaft torque**, at $\\omega = 2\\pi \\times 1455/60 = 152.4\\ \\text{rad/s}$:

$$T = \\frac{41\\,010}{152.4} = 269\\ \\text{N·m}$$

(The electromagnetic torque, $P_{ag}/\\omega_s = 42\\,900/157.1 = 273\\ \\text{N·m}$, is slightly higher; the difference is friction and windage.)`,
      answer: `$P_{ag} = 42.9\\ \\text{kW}$, rotor loss $1.29\\ \\text{kW}$, output $41.0\\ \\text{kW}$, efficiency 91.1 %, shaft torque 269 N·m.`,
    },
    {
      id: 'm3p3', level: 3,
      statement: `A 4-pole, 50 Hz motor drives a fan. At full load it runs at 1470 rpm with an air-gap power of $30\\ \\text{kW}$. To reduce the fan speed to 1050 rpm, an engineer proposes either (a) adding resistance to the rotor circuit (a wound-rotor motor) so it runs at higher slip, or (b) a variable-frequency drive.

A fan's power demand goes approximately as the cube of speed. Estimate the rotor copper loss and the electrical input at 1050 rpm for each method, ignoring stator and mechanical losses. What does this tell you?`,
      solution: `**At full speed:** $s = 30/1500 = 0.02$. Mechanical power $= (1 - 0.02) \\times 30 = 29.4\\ \\text{kW}$.

**Fan power at 1050 rpm**, by the cube law:

$$P_{fan} = 29.4 \\times \\left(\\frac{1050}{1470}\\right)^3 = 29.4 \\times 0.3644 = 10.71\\ \\text{kW}$$

**(a) Rotor resistance.** Synchronous speed is still 1500 rpm, so

$$s = \\frac{1500 - 1050}{1500} = 0.30$$

$$P_{ag} = \\frac{P_{mech}}{1 - s} = \\frac{10.71}{0.70} = 15.30\\ \\text{kW}, \\qquad P_{rcu} = 0.30 \\times 15.30 = 4.59\\ \\text{kW}$$

The input (ignoring stator losses) is about 15.3 kW, and 30 % of it is burned in the rotor resistors.

**(b) Variable frequency.** The drive lowers the synchronous speed so that the motor again runs at small slip. Suppose the slip at this lighter load is about 1.5 %. Then $n_s \\approx 1050/0.985 = 1066\\ \\text{rpm}$, a frequency of about 35.5 Hz, and

$$P_{ag} = \\frac{10.71}{0.985} = 10.87\\ \\text{kW}, \\qquad P_{rcu} = 0.015 \\times 10.87 = 0.16\\ \\text{kW}$$

The input is about 10.9 kW (plus a few per cent for the drive's own losses).

**Comparison.** The same fan duty costs about 15.3 kW with rotor resistance and about 11 kW with a drive — a saving of roughly 4.4 kW, or 30 %, continuously. Over a year of operation that is around 38 MWh.

**What this tells you.** An induction motor's rotor loss is always the slip times the air-gap power. Any speed-control method that works by increasing slip wastes the speed reduction as heat. Methods that move the synchronous speed — changing frequency, or changing poles — keep slip small and the rotor loss small. This is the single biggest reason variable-frequency drives took over industrial fans and pumps, where the cube law makes the savings at reduced speed so large.`,
      answer: `(a) Rotor resistance: $s = 0.30$, input ≈ 15.3 kW with 4.6 kW lost in the rotor. (b) VFD: input ≈ 10.9 kW with about 0.16 kW rotor loss. Speed control by slip wastes the slip fraction of air-gap power; control by frequency does not.`,
    },
  ],
}
