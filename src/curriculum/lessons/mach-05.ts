import type { WrittenLesson } from './index'

export const mach05: WrittenLesson = {
  id: 'mach-05',
  sections: [
    {
      stage: 'history',
      title: 'The dynamo, and the discovery that it runs backwards',
      blocks: [
        { kind: 'prose', text: `Faraday's disc of 1831 delivered a continuous current, but a tiny one at a few volts. For the next forty years generators were magneto machines with permanent magnets: weak, heavy, and expensive per watt.

Two advances turned the generator into an industrial machine.

**Self-excitation.** In 1866–67 **Werner von Siemens** in Berlin, and independently **Charles Wheatstone** and **Samuel Alfred Varley** in England, showed that a generator could feed its own field electromagnets from its own output. The small residual magnetism left in the iron gives a small EMF, which drives a small field current, which strengthens the field, which raises the EMF — building up until the iron saturates. Siemens called the result a *dynamo-electric machine*. Permanent magnets were no longer needed.

**A good armature.** In 1871 **Zénobe Gramme**, a Belgian working in Paris, built a dynamo with a ring-wound armature and a commutator of many segments that gave a nearly steady current. In 1872–73 **Friedrich von Hefner-Alteneck** at Siemens produced the drum armature, with all the conductors on the surface where the field is strongest — the form every DC machine has used since.

At the Vienna Exhibition of 1873, Gramme's partner **Hippolyte Fontaine** connected the output of one running Gramme dynamo to a second idle one. The second machine began to turn. Whether the connection was a deliberate demonstration or an accident remains disputed, but it showed publicly what the physics already implied: a dynamo and a motor are the same machine. Energy could be generated in one place and turned back into motion in another.

DC motors then drove the first electric railways and lifts. **Frank Sprague** equipped the Richmond, Virginia streetcar system in 1888, the first large successful electric street railway, and in 1891 **Harry Ward Leonard** patented the motor–generator speed-control scheme that ran rolling mills, mine winders and elevators for most of the next century.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why DC motors ruled variable speed for a hundred years',
      blocks: [
        { kind: 'prose', text: `An induction motor on a fixed supply runs at nearly fixed speed ([[mach-03|the rotating field]]). Industry needed far more than that: trains that start heavily loaded and run fast on the level; rolling mills that reverse in a second; paper machines whose sections must keep exact relative speeds; lifts that stop level with the floor.

The DC machine does all of these naturally. Its speed is proportional to armature voltage; its torque is proportional to armature current; and the two are almost independent. Turn a knob that raises voltage, and the motor speeds up in proportion, at whatever torque the load demands. Until power electronics made AC drives practical in the 1980s and 1990s, the DC motor was *the* variable-speed drive.

It is still everywhere at small sizes: brushed DC motors in car windows, toys, tools and pumps, and its electronically commutated cousin, the brushless DC motor, in drones, fans and hard drives.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'The commutator: a mechanical rectifier',
      blocks: [
        { kind: 'prose', text: `A coil rotating in a magnetic field always produces alternating EMF: as it turns, the flux through it rises and falls, and the EMF reverses every half turn ([[em-04|Faraday's law]]). There is no such thing as a rotating coil that generates DC by itself.

The **commutator** fixes this mechanically. It is a cylinder of copper segments, insulated from each other, turning with the armature, with each coil end connected to a segment. Stationary carbon **brushes** press on it. As a coil's EMF reverses, the segments it is connected to pass from one brush to the other, so its connection to the outside circuit reverses at the same moment. The external circuit always sees the same polarity.

With many coils and many segments, each coil is switched as it passes the point where its EMF is zero, and at any instant most coils are in the strong-field region contributing EMF. The output ripple becomes very small.

Run as a motor, the same commutator switches the current in each coil so that the conductors under a north pole always carry current in one direction and those under a south pole in the other. Every conductor's force pushes the same way round, and the torque is continuous.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'The back-EMF governor',
      blocks: [
        { kind: 'prose', text: `Apply a voltage to a DC motor at rest. The armature has only a fraction of an ohm of resistance, so a large current flows and produces a large torque. The motor accelerates.

But a spinning armature is also a generator. Its conductors cut the field and develop an EMF — the **back-EMF** — that opposes the applied voltage. The faster it spins, the larger the back-EMF and the smaller the net voltage driving current. The motor speeds up until back-EMF almost equals the applied voltage, leaving just enough net voltage to push the current the load requires.

That gives both of the DC motor's famous properties at once.

**Speed follows voltage.** Back-EMF is proportional to speed. At equilibrium it is nearly equal to the applied voltage. So the speed settles at nearly whatever the applied voltage dictates.

**Torque follows current, and the motor finds the current itself.** Add load and the motor slows a little; back-EMF falls a little; more current flows; more torque is produced; it settles slightly slower. Remove load and it speeds up, back-EMF rises, the current falls to just what is needed to overcome friction.

It is also why a stalled DC motor burns out: no speed, no back-EMF, and nothing but the armature resistance to limit the current.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Field, armature and the trouble at the brushes',
      blocks: [
        { kind: 'prose', text: `**The field.** Stationary poles, wound with field coils or made of permanent magnets, produce a steady flux $\\Phi$ across the air gap.

**The armature.** A rotating laminated drum with conductors in slots. Each conductor carrying current $I$ in the field feels a force, and the sum of their moments is the torque. Each conductor moving through the field also develops an EMF. Both are proportional to flux.

**Armature reaction.** The armature current produces its own magnetic field, at right angles to the main field. It distorts the main field — strengthening one tip of each pole and weakening the other — and shifts the neutral zone where the coils should be switched. In large machines it also slightly reduces the total flux. **Interpoles** (small poles between the main poles carrying armature current) and **compensating windings** (in the pole faces) cancel it.

**Commutation.** As a coil passes under a brush, its current must reverse completely in the fraction of a millisecond the segment takes to pass. The coil's inductance resists that, and if the reversal is incomplete the remaining current is broken as an arc at the trailing edge of the brush. Sparking erodes the commutator and brushes and is the main limit on DC machine speed, voltage and maintenance interval. It is why brushes are carbon: their contact resistance helps force the reversal, and they wear instead of the copper.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Four equations',
      blocks: [
        { kind: 'equation',
          tex: 'E_a = K\\Phi\\,\\omega',
          name: 'Armature EMF',
          meaning: `The generated (or back) EMF is proportional to flux per pole and speed. $K$ is a machine constant, $K = pZ/(2\\pi a)$ for $p$ poles, $Z$ armature conductors and $a$ parallel paths.`,
          symbols: [
            { sym: 'E_a', desc: 'armature EMF', unit: 'V' },
            { sym: 'K\\Phi', desc: 'machine constant × flux', unit: 'V·s/rad = N·m/A' },
            { sym: '\\omega', desc: 'speed', unit: 'rad/s' },
          ] },
        { kind: 'equation',
          tex: 'T = K\\Phi\\, I_a',
          name: 'Electromagnetic torque',
          meaning: `Torque is proportional to flux and armature current, with the same constant. That is no coincidence: $E_a I_a = T\\omega$ is the conversion of electrical to mechanical power.`,
          symbols: [{ sym: 'I_a', desc: 'armature current', unit: 'A' }] },
        { kind: 'equation',
          tex: 'V = E_a + I_a R_a \\ (\\text{motor}), \\qquad V = E_a - I_a R_a \\ (\\text{generator})',
          name: 'Armature circuit',
          meaning: `The terminal voltage differs from the EMF by the drop in armature resistance (plus a brush drop of a volt or two, often folded into $R_a$).`,
          symbols: [{ sym: 'R_a', desc: 'armature circuit resistance', unit: 'Ω' }] },
        { kind: 'equation',
          tex: '\\omega = \\frac{V - I_a R_a}{K\\Phi} = \\frac{V}{K\\Phi} - \\frac{R_a}{(K\\Phi)^2}\\,T',
          name: 'Speed–torque line',
          meaning: `For a separately excited or shunt motor at constant flux, speed falls linearly with torque from a no-load value set by $V/K\\Phi$. Raising $V$ moves the line up; weakening $\\Phi$ moves it up and makes it steeper.`,
          symbols: [] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A separately excited motor, worked through',
      blocks: [
        { kind: 'example',
          title: 'Speed, torque, starting and field weakening',
          given: `A separately excited DC motor: $220\\ \\text{V}$ armature supply, $R_a = 0.40\\ \\Omega$. At rated load it takes $I_a = 50\\ \\text{A}$ and runs at $1500\\ \\text{rpm}$.`,
          find: `$K\\Phi$; rated torque and power; no-load speed; the starting current direct on line and the series resistance needed to limit it to twice rated; and the speed if the field is weakened by 20 % at the same load torque.`,
          steps: [
            { text: `**Back-EMF and the machine constant.** $\\omega = 2\\pi \\times 1500/60 = 157.1\\ \\text{rad/s}$:`, tex: 'E_a = 220 - 50 \\times 0.40 = 200\\ \\text{V}, \\qquad K\\Phi = \\frac{200}{157.1} = 1.273\\ \\text{V·s/rad}' },
            { text: `**Torque and power developed:**`, tex: 'T = 1.273 \\times 50 = 63.7\\ \\text{N·m}, \\qquad P = E_a I_a = 200 \\times 50 = 10.0\\ \\text{kW}' },
            { text: `**No-load speed** ($I_a \\approx 0$):`, tex: '\\omega_0 = \\frac{220}{1.273} = 172.8\\ \\text{rad/s} = 1650\\ \\text{rpm}' },
            { text: `**Starting current, direct on line** ($E_a = 0$ at standstill):`, tex: 'I_{start} = \\frac{220}{0.40} = 550\\ \\text{A} \\quad (11\\times \\text{rated})' },
            { text: `**Starting resistor** for $100\\ \\text{A}$:`, tex: 'R_{total} = \\frac{220}{100} = 2.2\\ \\Omega \\;\\Rightarrow\\; R_{ext} = 2.2 - 0.4 = 1.8\\ \\Omega' },
            { text: `**Field weakened to 80 %.** $K\\Phi = 0.8 \\times 1.273 = 1.019$. For the same torque, the armature current must rise:`, tex: 'I_a = \\frac{63.7}{1.019} = 62.5\\ \\text{A}, \\quad E_a = 220 - 62.5 \\times 0.40 = 195\\ \\text{V}, \\quad \\omega = \\frac{195}{1.019} = 191.4\\ \\text{rad/s}' },
          ],
          answer: `$K\\Phi = 1.273\\ \\text{V·s/rad}$; 63.7 N·m and 10.0 kW at rated load; no-load speed 1650 rpm; starting current 550 A direct on line, limited to 100 A by 1.8 Ω in series; with the field at 80 % the motor runs at 1828 rpm but draws 62.5 A.`,
          check: `Power check: $63.7 \\times 157.1 = 10.0\\ \\text{kW} = E_aI_a$. ✓ Speed regulation from no load to full load is $(1650 - 1500)/1500 = 10\\ \\%$. Field weakening raised speed by 22 % but raised armature current by 25 % at the same torque — field weakening trades torque capability for speed, which is why it is used only above base speed.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where DC machines are and were',
      blocks: [
        { kind: 'prose', text: `**Connection types.** The field can be supplied in four ways, each giving a different characteristic:

- **Separately excited** — field from an independent source. Full, independent control of armature voltage and field: the basis of DC drives.
- **Shunt** — field in parallel with the armature. Nearly constant speed, like a separately excited motor on a fixed supply.
- **Series** — field in series with the armature, so flux rises with load current. Torque goes roughly as current squared, giving very high starting torque; speed falls steeply with load and rises dangerously at no load.
- **Compound** — both, combining features.

**Traction.** Series motors drove trams, trains and electric vehicles for a century, because their huge starting torque and naturally falling speed–torque curve suit vehicles. Many locomotives built before about 1990 still run on them.

**Automotive and small motors.** Permanent-magnet brushed DC motors in wipers, windows, seats, fuel pumps and power tools. Universal motors — series motors that also run on AC — in vacuum cleaners, drills and food mixers, because a series motor's torque does not reverse when the supply does.

**Industrial drives.** Thyristor-controlled DC drives on rolling mills, paper machines, cranes and winders; now mostly replaced by AC drives but still in service.

**Generators.** DC dynamos once powered every early lighting system and were later used as exciters for large alternators. Almost all have been replaced by alternators with rectifiers.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Running a DC drive',
      blocks: [
        { kind: 'prose', text: `**Two speed ranges.** Below **base speed**, hold rated field and raise armature voltage: speed rises in proportion and full rated torque is available — *constant-torque region*. Above base speed, armature voltage is at its maximum, so weaken the field: speed rises further but available torque falls as $1/\\omega$ for rated current — *constant-power region*.

**Limit starting current.** Never connect a large DC motor directly to full voltage; use a starting resistance cut out in steps as speed builds, or a controlled converter that raises voltage gradually.

**Never open the field of a running shunt or separately excited motor.** With $\\Phi$ falling towards zero (only residual magnetism left), the motor must speed up enormously to generate enough back-EMF. Field-loss protection trips the armature supply.

**Never unload a series motor.** Its flux falls with load current, so at no load it accelerates towards destruction. Series motors are always coupled to their load directly, never by belt.

**Brush and commutator maintenance.** The dominant running cost. Brush grade, spring pressure and commutator condition are inspected routinely; a smooth chocolate-brown film on the commutator is a sign of good commutation.

**Regenerative braking.** Reduce the armature voltage below the back-EMF and current reverses: the motor becomes a generator, braking the load and returning energy to the supply — if the converter can accept reverse power.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Why AC drives won',
      blocks: [
        { kind: 'prose', text: `**The commutator.** It limits peripheral speed, voltage between segments and current per brush; it needs maintenance; it sparks, so it cannot be used in explosive atmospheres; and it wears out. Every one of these limits disappears with an induction motor and an inverter.

**Cost and size.** For the same power a DC machine is larger and more expensive than a cage induction motor, because of the commutator and the more complex field and armature.

**Rotor heat.** The armature carries the load current and its losses are on the rotor, where they are harder to remove than from a stator.

**Speed limits.** Large DC machines are limited to a few thousand rpm by the commutator's mechanical integrity.

**What replaced it.** Vector-controlled induction motors and permanent-magnet synchronous motors now give DC-like control of torque and speed with no commutator. The *brushless DC motor* is in fact a permanent-magnet synchronous machine whose commutation is done electronically by transistors switched from a rotor-position sensor — the commutator's job, done without the commutator. See the power electronics school.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'm5q1', type: 'mcq',
      prompt: `What does the commutator of a DC machine do?`,
      choices: [
        { text: `It produces the magnetic field`, why: 'The field comes from the field poles. The commutator is on the armature.' },
        { text: `It reverses each armature coil's connection to the external circuit as the coil's EMF reverses, acting as a mechanical rectifier`, correct: true, why: 'Correct. A rotating coil always has an alternating EMF; the commutator switches it so the brushes see one polarity.' },
        { text: `It smooths the current like a capacitor`, why: 'Ripple is reduced by using many coils and segments, not by storage.' },
        { text: `It cools the armature`, why: 'No; it is a switching device, and its sparking is a source of heat and wear.' },
      ],
      solution: `Every coil rotating in a field generates an alternating EMF. The commutator's segments rotate with the armature and pass under stationary brushes, reversing each coil's connection at the moment its EMF reverses. The external circuit therefore always sees the same polarity: it is a rectifier made of copper and carbon.

In a motor the same switching ensures that conductors under each pole always carry current in the direction that gives torque in one sense.`,
    },
    {
      id: 'm5q2', type: 'numeric',
      prompt: `A DC motor on a $230\\ \\text{V}$ supply has armature resistance $0.50\\ \\Omega$ and draws $20\\ \\text{A}$. What is its back-EMF, in volts?`,
      answer: 220, unit: 'V', tolerance: 0.01,
      solution: `$$E_a = V - I_aR_a = 230 - 20 \\times 0.50 = 220\\ \\text{V}$$

Nearly all of the supply voltage is balanced by the back-EMF; only 10 V drives current through the armature resistance. At standstill there would be no back-EMF and the current would be $230/0.5 = 460\\ \\text{A}$.`,
      hint: `The supply voltage is shared between the back-EMF and the resistive drop.`,
    },
    {
      id: 'm5q3', type: 'numeric',
      prompt: `A separately excited DC generator produces $240\\ \\text{V}$ open-circuit at $1000\\ \\text{rpm}$. What will it produce at $1200\\ \\text{rpm}$ with the same field current?`,
      answer: 288, unit: 'V', tolerance: 0.01,
      solution: `With constant field current the flux is constant, and $E_a = K\\Phi\\omega$ is proportional to speed:

$$E_a = 240 \\times \\frac{1200}{1000} = 288\\ \\text{V}$$`,
      hint: `At constant flux, EMF is proportional to speed.`,
    },
    {
      id: 'm5q4', type: 'mcq',
      prompt: `Why must a DC series motor never be run with no mechanical load?`,
      choices: [
        { text: `Its field current, which is the armature current, becomes very small, so the flux collapses and the motor accelerates dangerously to generate enough back-EMF`, correct: true, why: 'Correct. With little load current there is little flux; speed $\\approx V/K\\Phi$ rises without limit until friction or destruction intervenes.' },
        { text: `It draws excessive current at no load`, why: 'The opposite — it draws very little current, and that is the problem.' },
        { text: `It reverses direction`, why: 'Direction is set by connections, not by load.' },
        { text: `Its commutator overheats from too little current`, why: 'Low current does not overheat the commutator; overspeed may destroy it mechanically.' },
      ],
      solution: `In a series motor the same current flows through the armature and the field. At light load that current is small, so the flux is small. To balance the supply voltage the back-EMF $K\\Phi\\omega$ must still be nearly $V$, so with small $\\Phi$ the speed $\\omega$ must be very large.

Unloaded, a large series motor will overspeed until the armature bursts. Series motors are therefore always coupled directly to their load — the wheels of a train, the drum of a winch — never by a belt that could slip off.`,
    },
    {
      id: 'm5q5', type: 'mcq',
      prompt: `What did Hippolyte Fontaine's demonstration at the 1873 Vienna Exhibition show?`,
      choices: [
        { text: `That AC is more efficient than DC`, why: 'Both machines were DC Gramme machines.' },
        { text: `That a dynamo connected to another dynamo's output will run as a motor — generator and motor are one machine`, correct: true, why: 'Correct. Power generated by one Gramme machine drove the second as a motor, showing electrical energy could be transmitted and reconverted to motion.' },
        { text: `That self-excitation was possible`, why: 'Self-excitation had been shown by Siemens, Wheatstone and Varley in 1866–67.' },
        { text: `The first transformer`, why: 'Transformers belong to the 1880s and to AC.' },
      ],
      solution: `At Vienna, one Gramme dynamo's output was connected to a second machine, which ran as a motor. Whether it was planned or an accident is still argued, but the result was public and widely reported: the same machine converts in both directions. It pointed directly at electrical power transmission — generating where energy was available and using it elsewhere.`,
    },
  ],

  problems: [
    {
      id: 'm5p1', level: 1,
      statement: `A shunt DC motor runs on $240\\ \\text{V}$ with armature resistance $0.25\\ \\Omega$. At no load it draws $4\\ \\text{A}$ armature current and runs at $1200\\ \\text{rpm}$. At full load it draws $60\\ \\text{A}$. Assuming constant flux, find the full-load speed and torque.`,
      solution: `**No load:** $E_{a0} = 240 - 4 \\times 0.25 = 239\\ \\text{V}$ at 1200 rpm.

**Full load:** $E_a = 240 - 60 \\times 0.25 = 225\\ \\text{V}$.

With constant flux, speed is proportional to $E_a$:

$$n = 1200 \\times \\frac{225}{239} = 1130\\ \\text{rpm}$$

**Torque.** $K\\Phi = E_{a0}/\\omega_0 = 239/(2\\pi \\times 1200/60) = 239/125.7 = 1.902\\ \\text{V·s/rad}$.

$$T = K\\Phi I_a = 1.902 \\times 60 = 114\\ \\text{N·m}$$

(This is electromagnetic torque; the shaft torque is slightly less after the friction torque implied by the 4 A no-load current, $1.902 \\times 4 = 7.6\\ \\text{N·m}$.)`,
      answer: `About 1130 rpm and 114 N·m electromagnetic torque (about 106 N·m at the shaft).`,
    },
    {
      id: 'm5p2', level: 2,
      statement: `The motor of the worked example ($220\\ \\text{V}$, $R_a = 0.40\\ \\Omega$, $K\\Phi = 1.273\\ \\text{V·s/rad}$) is to be started with a resistor cut out in steps, keeping current between $100\\ \\text{A}$ and $60\\ \\text{A}$. Find the first step: the initial resistance, and the speed at which the current has fallen to 60 A and the first section should be cut out.`,
      solution: `**Initial resistance** (standstill, $E_a = 0$, current 100 A):

$$R_1 = \\frac{220}{100} = 2.2\\ \\Omega \\quad (\\text{including } R_a)$$

**As the motor accelerates**, back-EMF rises and current falls. Current reaches 60 A when

$$E_a = 220 - 60 \\times 2.2 = 88\\ \\text{V} \\;\\Rightarrow\\; \\omega = \\frac{88}{1.273} = 69.1\\ \\text{rad/s} = 660\\ \\text{rpm}$$

**Cut out a section** so the current jumps back to 100 A at this speed. Speed cannot change instantly, so $E_a$ is still 88 V:

$$R_2 = \\frac{220 - 88}{100} = 1.32\\ \\Omega$$

**The pattern.** Each step multiplies the resistance by $60/100 = 0.6$: $2.2 \\to 1.32 \\to 0.792 \\to 0.475 \\to \\ldots$ until only $R_a = 0.40\\ \\Omega$ remains, after about four steps. Each step lets the current fall from 100 A to 60 A, keeping torque between 76 and 127 N·m throughout the start. This geometric series is how resistance starters were designed for a century.`,
      answer: `Start with 2.2 Ω total (1.8 Ω external). Cut the first section at 660 rpm, leaving 1.32 Ω. Each step multiplies the resistance by 0.6.`,
    },
    {
      id: 'm5p3', level: 3,
      statement: `A DC series motor for a tram draws $200\\ \\text{A}$ at $600\\ \\text{V}$ and runs at $600\\ \\text{rpm}$, with total armature and field resistance $0.20\\ \\Omega$. Assume the flux is proportional to current (no saturation).

(a) Find the torque at this point.
(b) Climbing a hill, the current rises to $300\\ \\text{A}$. Find the new torque and speed.
(c) Explain why this characteristic suits traction better than a shunt motor's.`,
      solution: `**(a)** $E_a = 600 - 200 \\times 0.20 = 560\\ \\text{V}$. $\\omega = 2\\pi \\times 600/60 = 62.83\\ \\text{rad/s}$.

$$K\\Phi = \\frac{560}{62.83} = 8.913\\ \\text{V·s/rad}, \\qquad T = 8.913 \\times 200 = 1783\\ \\text{N·m}$$

**(b)** With $\\Phi \\propto I$, $K\\Phi$ scales with current: $K\\Phi' = 8.913 \\times 300/200 = 13.37\\ \\text{V·s/rad}$.

$$T' = 13.37 \\times 300 = 4011\\ \\text{N·m} \\quad \\left(= 1783 \\times 1.5^2\\right)$$

$$E_a' = 600 - 300 \\times 0.20 = 540\\ \\text{V}, \\qquad \\omega' = \\frac{540}{13.37} = 40.4\\ \\text{rad/s} = 386\\ \\text{rpm}$$

**(c)** Torque rose by 2.25 times for 1.5 times the current, and speed fell by about a third. Power went from $560 \\times 200 = 112\\ \\text{kW}$ to $540 \\times 300 = 162\\ \\text{kW}$ — less than the 2.25-fold torque increase, because the motor slowed.

A shunt motor would hold almost constant speed on the hill and need the full increase in torque *at full speed*: power, and current, would rise far more. The series motor naturally slows on hills and speeds up on the level, roughly matching constant power, which is what a vehicle with a limited supply needs. It also gives very high torque for starting. That is why series motors drove trams and trains for a century — and why their one dangerous property, overspeed at no load, never arises when the motor is geared permanently to a heavy vehicle.`,
      answer: `(a) 1783 N·m. (b) 4011 N·m at about 386 rpm. (c) Torque rises as the square of current while speed falls, approximating constant power — what a vehicle needs.`,
    },
  ],
}
