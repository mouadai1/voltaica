import type { WrittenLesson } from './index'

export const mach06: WrittenLesson = {
  id: 'mach-06',
  sections: [
    {
      stage: 'history',
      title: 'Niagara, and the machines that set the clock of the grid',
      blocks: [
        { kind: 'prose', text: `The first AC generators of the 1880s were *alternators*: machines with a rotating set of DC-excited poles and stationary windings in which the passing poles induced alternating EMF. Their speed set their frequency exactly. Early systems used whatever frequency their designers liked — 125 Hz, 133 Hz, 60, 50, 40, 25 — and two alternators could only be connected together if they turned in step.

The project that showed what large alternators could do was **Niagara Falls**. In 1895 the Adams power station began generating with Westinghouse two-phase alternators of 5000 horsepower each at 25 Hz, the largest electrical machines yet built, using Tesla's polyphase patents. In November 1896 power reached Buffalo, about 40 km away, at 11 kV. The success settled the case for polyphase AC generation in North America.

Two design paths then separated. **Hydro generators** are driven by slow water turbines, so they need many poles to reach grid frequency and are built short and very wide, with *salient* poles that stick out from the rotor. **Turbo-generators** are driven by steam turbines at 3000 or 3600 rpm, so they have two or four poles; the rotor must withstand enormous centrifugal force, and around 1900 **Charles E. L. Brown** of Brown, Boveri & Cie developed the solid **cylindrical rotor** with its field winding in slots machined along its length. Every large thermal and nuclear generator since descends from it.

Today a single turbo-generator can exceed 1500 MW. Almost all electricity in the world flows first through the stator of a synchronous machine.` },
      ],
    },
    {
      stage: 'need',
      title: 'What a grid needs from its generators',
      blocks: [
        { kind: 'prose', text: `A grid needs three things from its generators that an induction machine cannot give.

**A fixed frequency.** Every clock, every motor speed and every transformer design assumes one frequency. A synchronous machine turns at exactly the speed that corresponds to that frequency — not approximately, exactly.

**Control of voltage and reactive power.** The grid's inductive loads — every motor, every transformer, every line — need reactive power. Someone must supply it, and must control it to hold voltage. A synchronous machine's field current gives exactly that control: one knob for reactive power, independent of the real power set by the turbine.

**Inertia and synchronising force.** When a load suddenly increases, the rotating masses of all the generators slow very slightly, releasing kinetic energy instantly, before any governor can react. And if one machine starts to drift ahead or behind the others, electrical forces pull it back. These two effects hold a grid together on the timescale of a second.

Power electronics can now emulate some of this, but the synchronous machine provides it naturally, which is why its behaviour underlies the stability of every AC network ([[ps-10|stability]]).` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Locking a rotor to a rotating field',
      blocks: [
        { kind: 'prose', text: `The synchronous machine combines two ideas already met.

**From the alternator:** a rotor carrying DC field windings (fed through slip rings, or from a brushless exciter on the same shaft) produces a field that turns with the rotor. Passing the stator's three-phase windings, it induces three-phase EMF at a frequency set by speed and poles: $f = pn/120$.

**From the induction motor:** three-phase current in the stator produces a field rotating at synchronous speed ([[mach-03|the rotating field]]).

When the machine is connected to a grid, both fields are present and both rotate at exactly synchronous speed. The rotor's field is locked to the stator's like two magnets on a turntable. The torque between them depends on the **angle between them**: no angle, no torque; a small angle, a small torque; the larger the angle, the larger the torque, up to a maximum at 90°.

As a **generator**, the turbine pushes the rotor field slightly *ahead* of the stator field. The magnetic coupling resists, absorbing the turbine's power and delivering it electrically. As a **motor**, the load drags the rotor field slightly *behind*, and the stator field pulls it round. Either way, the speed does not change at all — only the angle does.

This angle is the **power angle** or **load angle**, $\\delta$, and it is the most important quantity in the machine.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Two knobs: the throttle and the field',
      blocks: [
        { kind: 'prose', text: `An operator in a power station control room has two controls on each generator, and they do very different things.

**The turbine governor (steam valve or water gate).** Open it and more mechanical power reaches the shaft. The machine cannot speed up — it is locked to the grid — so instead the rotor advances a few degrees ahead, increasing the power angle until the electrical output equals the new mechanical input. *The throttle controls real power, through the angle.*

**The field current (excitation).** Raise it and the rotor's field gets stronger, so the internal EMF rises. Real power is still fixed by the turbine, so the rotor angle actually decreases slightly. What changes is the *reactive* power: an over-excited machine pushes reactive power out into the grid (lagging, like a capacitor would) and holds the voltage up; an under-excited machine absorbs reactive power. *The field controls voltage and reactive power.*

Real power by the shaft, reactive power by the field: this separation is what makes the synchronous machine the grid's voltage regulator as well as its energy source.

Push the throttle too far, so that the angle needs to exceed 90°, and the magnetic coupling can no longer hold. The rotor slips a pole — it falls out of step, or **loses synchronism** — with violent current and torque pulsations. Protection disconnects it. Keeping every machine well short of that limit, especially after a fault, is the core of power-system stability.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Rotor, stator and the synchronous reactance',
      blocks: [
        { kind: 'prose', text: `**Rotor.** A turbo-generator rotor is a forging of alloy steel, perhaps a metre across and ten long, with slots along it holding the field winding, retained against centrifugal force by non-magnetic steel wedges and end rings. A hydro rotor is a large wheel with dozens of bolted-on poles, each with its own coil.

**Stator.** A laminated core with a three-phase winding in slots, insulated for the generator voltage (typically 10–27 kV). Large machines are cooled by hydrogen gas — lighter and better at carrying heat than air — and their stator conductors often by water flowing inside hollow strands.

**Synchronous reactance.** When stator current flows, it produces its own rotating field — armature reaction — which adds to the rotor's field. Its effect on the terminal voltage looks exactly like a voltage drop across an inductance in series with the internal EMF. Combined with the stator's own leakage reactance, this gives the **synchronous reactance** $X_s$, typically 1.0–2.0 per unit for turbo-generators. It is large: at rated current it drops more than the rated voltage. Its resistance counterpart is so small (well under 1 % per unit) that it is usually ignored.

**Salient poles.** In a hydro machine the air gap is much larger between the poles than over them, so the reactance depends on whether the armature field lines up with the poles ($X_d$) or between them ($X_q$). That adds a small extra "reluctance torque" and is the reason salient-pole machines need a two-reactance model; cylindrical-rotor machines are adequately described by one.

**Transients.** Immediately after a sudden short circuit the field and damper windings oppose any change in flux, so the machine's effective reactance is much smaller at first — the *subtransient* ($X''_d$, ~0.15–0.25 per unit) and then *transient* ($X'_d$, ~0.2–0.4 per unit) reactances — and the fault current is several times what $X_s$ would predict. Breakers are rated for those first cycles.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The phasor model',
      blocks: [
        { kind: 'equation',
          tex: 'E_f = 4.44\\, f\\, N_{ph}\\, k_w\\, \\Phi',
          name: 'Internal EMF',
          meaning: `The open-circuit voltage per phase, from the EMF equation, with a winding factor $k_w$ (≈ 0.9–0.95) for the distribution of the coils in slots. $\\Phi$ is set by the field current, so $E_f$ is the excitation, expressed as a voltage.`,
          symbols: [
            { sym: 'E_f', desc: 'internal (excitation) EMF per phase', unit: 'V' },
            { sym: 'k_w', desc: 'winding factor', unit: '' },
          ] },
        { kind: 'equation',
          tex: '\\bar E_f = \\bar V + jX_s \\bar I_a \\quad (\\text{generator})',
          name: 'Per-phase equation',
          meaning: `The internal EMF equals the terminal voltage plus the drop across synchronous reactance. For a motor, $\\bar V = \\bar E_f + jX_s\\bar I_a$.`,
          symbols: [{ sym: 'X_s', desc: 'synchronous reactance', unit: 'Ω' }] },
        { kind: 'equation',
          tex: 'P = \\frac{3\\,V E_f}{X_s}\\sin\\delta, \\qquad Q = \\frac{3V}{X_s}\\left(E_f\\cos\\delta - V\\right)',
          name: 'Power-angle equations',
          meaning: `Real power depends on the angle; reactive power depends mostly on whether $E_f$ is larger or smaller than $V$. Maximum real power — the steady-state stability limit — is at $\\delta = 90°$. $V$ and $E_f$ are phase values.`,
          symbols: [
            { sym: '\\delta', desc: 'power (load) angle between E_f and V', unit: 'rad' },
            { sym: 'P, Q', desc: 'three-phase real and reactive output', unit: 'W, var' },
          ] },
        { kind: 'equation',
          tex: 'n_s = \\frac{120 f}{p}',
          name: 'Speed is fixed',
          meaning: `The machine turns at synchronous speed exactly, whatever its load. A 2-pole turbo-generator on 50 Hz turns at 3000 rpm; a 40-pole hydro generator at 150 rpm.`,
          symbols: [] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'A generator at rated load',
      blocks: [
        { kind: 'example',
          title: 'Excitation and power angle for a 50 MVA generator',
          given: `A three-phase, star-connected, $50\\ \\text{MVA}$, $11\\ \\text{kV}$, 50 Hz turbo-generator has synchronous reactance $X_s = 2.9\\ \\Omega$ per phase (resistance negligible). It supplies rated MVA at 0.85 power factor lagging.`,
          find: `The armature current, the internal EMF and power angle, the real and reactive output, and the maximum power at this excitation.`,
          steps: [
            { text: `**Phase voltage and current:**`, tex: 'V = \\frac{11\\,000}{\\sqrt3} = 6351\\ \\text{V}, \\qquad I_a = \\frac{50\\times10^6}{\\sqrt3 \\times 11\\,000} = 2624\\ \\text{A}' },
            { text: `**Current phasor** at 0.85 lagging, angle $-31.8°$; the reactance drop leads it by 90°:`, tex: 'jX_s\\bar I_a = 2.9 \\times 2624 \\angle 58.2° = 7611\\angle 58.2° = 4009 + j6469\\ \\text{V}' },
            { text: `**Internal EMF:**`, tex: '\\bar E_f = 6351 + 4009 + j6469 = 10\\,360 + j6469 = 12\\,214\\angle 32.0°\\ \\text{V}' },
            { text: `**Real power** from the power-angle equation:`, tex: 'P = \\frac{3 \\times 6351 \\times 12\\,214}{2.9}\\sin 32.0° = 42.5\\ \\text{MW}' },
            { text: `**Reactive power:**`, tex: 'Q = \\frac{3 \\times 6351}{2.9}(12\\,214 \\cos 32.0° - 6351) = 26.3\\ \\text{Mvar}' },
            { text: `**Maximum power** at this excitation ($\\delta = 90°$):`, tex: 'P_{\\max} = \\frac{3 \\times 6351 \\times 12\\,214}{2.9} = 80.2\\ \\text{MW}' },
          ],
          answer: `$I_a = 2624\\ \\text{A}$; $E_f = 12.2\\ \\text{kV}$ per phase (21.2 kV line), $\\delta = 32.0°$; output 42.5 MW and 26.3 Mvar; steady-state limit 80.2 MW.`,
          check: `$S\\cos\\phi = 50 \\times 0.85 = 42.5\\ \\text{MW}$ and $S\\sin\\phi = 50 \\times 0.527 = 26.3\\ \\text{Mvar}$ — the power-angle equations reproduce both. The internal EMF is 1.92 times the terminal voltage: an over-excited generator supplying lagging vars needs a lot of field current. $X_s$ is $2.9/2.42 = 1.2$ per unit on the machine base, typical of a turbo-generator.` },
        { kind: 'callout', tone: 'intuition', title: 'Reading the V-curve', text: `Hold real power constant and vary the field current. Armature current is smallest at unity power factor and rises on both sides — lagging (over-excited) on one side, leading (under-excited) on the other. Plotted, it looks like a V. A synchronous motor run over-excited on no mechanical load is a **synchronous condenser**: a rotating machine whose only job is to supply adjustable reactive power.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where synchronous machines work',
      blocks: [
        { kind: 'prose', text: `**Power-station generators** — thermal, nuclear, hydro, most gas turbines and many wind turbines. The overwhelming majority of the world's electricity.

**Synchronous condensers.** Machines with no prime mover, spinning on the grid to supply or absorb reactive power and, increasingly, to provide inertia and fault current to networks dominated by inverter-based renewables. Several grids are installing new ones for exactly that reason.

**Large synchronous motors.** Compressors, mills, pumps and ship propulsion in the megawatt range, where constant speed, high efficiency and the ability to run at leading power factor (correcting a plant's overall power factor) pay for the more complex machine.

**Permanent-magnet synchronous motors.** Replace the field winding with rare-earth magnets and supply the stator from an inverter: the motor in most electric cars, in modern lifts and in high-efficiency industrial drives. No rotor losses, very high power density.

**Small timing motors.** Clocks and turntables once used tiny synchronous motors, keeping time by the grid frequency.

**Wind turbines.** Many direct-drive turbines use large multi-pole permanent-magnet synchronous generators behind a full power converter.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Connecting and running a generator',
      blocks: [
        { kind: 'prose', text: `**Synchronising.** Before the breaker closes, the incoming machine's voltage must match the grid's in **magnitude, frequency, phase angle and phase sequence**. A synchroscope (or automatic synchroniser) shows the phase difference rotating slowly; the breaker is closed just as it passes zero. Closing out of phase applies a huge torque shock to the shaft and can damage the machine.

**The capability chart.** A generator's permissible operating region in the P–Q plane is bounded by stator heating (a circle of constant MVA), rotor heating (field-current limit, over-excited side), the turbine's power limit, and on the under-excited side a stability and stator-end heating limit. Operators work inside it.

**Excitation systems** hold terminal voltage with an automatic voltage regulator, and add a **power system stabiliser** that damps the slow rotor oscillations (around 0.5–2 Hz) between machines and areas.

**Margin from the 90° limit.** In steady state, power angles of 20–40° are typical. After a fault the rotor accelerates and the angle swings; the system must be designed so the swing turns back before the machine slips a pole. That is transient stability, and it is why fault clearing times are measured in tens of milliseconds.

**Protection** includes loss of excitation (the machine would draw reactive power from the grid and may lose synchronism), reverse power (the turbine has tripped and the machine is motoring), negative-sequence (unbalance heats the rotor surface) and out-of-step. See [[mach-08|machine protection]].` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What a synchronous machine cannot do',
      blocks: [
        { kind: 'prose', text: `**It cannot start itself as a motor.** At standstill, the stator field rotates past the rotor at synchronous speed and the average torque is zero. Synchronous motors start as induction motors using a damper (amortisseur) cage in the rotor poles, or by being brought up to speed by a variable-frequency supply, and only then lock in.

**It has a hard power limit.** Beyond 90° the machine loses synchronism. Weak excitation lowers the limit; long transmission lines, which add their reactance to $X_s$, lower it further.

**It oscillates.** Locked to the grid by a magnetic spring and carrying a heavy rotor, it is a mass-spring system with a natural frequency of around 1 Hz. Lightly damped, these oscillations can grow; inter-area oscillations have contributed to large blackouts.

**Its speed is the grid's speed.** For variable-speed applications — modern wind turbines, many drives — the machine must be decoupled from the grid by power electronics.

**The single-reactance model is approximate.** Saturation makes $X_s$ smaller at high excitation; salient-pole machines need $X_d$ and $X_q$; transients need $X'_d$ and $X''_d$. The steady-state phasor model in this lesson is the starting point, not the whole story.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'm6q1', type: 'mcq',
      prompt: `A synchronous generator is connected to a large grid. The operator opens the turbine steam valve further. What happens?`,
      choices: [
        { text: `The generator speeds up and its frequency rises`, why: 'Connected to a large grid, the machine is locked to the grid frequency. Its speed cannot change in steady state.' },
        { text: `The rotor advances to a larger power angle and the real power output increases`, correct: true, why: 'Correct. More mechanical input pushes the rotor field further ahead; $P = 3VE_f\\sin\\delta/X_s$ rises until it matches the input.' },
        { text: `The terminal voltage rises`, why: 'Terminal voltage is held by the grid; on a large grid it barely changes.' },
        { text: `The reactive power output increases`, why: 'Reactive power is controlled mainly by excitation. More real power at the same excitation actually tends to reduce the reactive output slightly.' },
      ],
      solution: `On an infinite bus the frequency and voltage are fixed. Extra mechanical torque cannot accelerate the rotor indefinitely: it advances by a few degrees relative to the grid, which increases $\\delta$, and the electrical output $P = 3VE_f\\sin\\delta/X_s$ rises until it equals the new mechanical input. Speed is unchanged in steady state.

Real power follows the turbine; reactive power follows the field.`,
    },
    {
      id: 'm6q2', type: 'numeric',
      prompt: `A hydro turbine turns at $125\\ \\text{rpm}$. How many poles must its generator have to supply a $50\\ \\text{Hz}$ grid?`,
      answer: 48, unit: 'poles', tolerance: 0.001,
      solution: `$$p = \\frac{120 f}{n} = \\frac{120 \\times 50}{125} = 48\\ \\text{poles}$$

Slow water turbines need many poles, which is why hydro generators are large-diameter, short machines — the opposite of the long, slim two-pole turbo-generators driven by steam at 3000 rpm.`,
      hint: `$n_s = 120f/p$; solve for $p$.`,
    },
    {
      id: 'm6q3', type: 'numeric',
      prompt: `A synchronous generator has phase voltage $V = 6350\\ \\text{V}$, internal EMF $E_f = 8000\\ \\text{V}$ per phase and $X_s = 4.0\\ \\Omega$. At a power angle of $20°$, what three-phase real power does it deliver, in MW?`,
      answer: 13.03, unit: 'MW', tolerance: 0.01,
      solution: `$$P = \\frac{3 V E_f}{X_s}\\sin\\delta = \\frac{3 \\times 6350 \\times 8000}{4.0}\\sin 20° = 38.1\\ \\text{MW} \\times 0.342 = 13.03\\ \\text{MW}$$

At this excitation the steady-state limit would be 38.1 MW, at $\\delta = 90°$.`,
      hint: `Use the power-angle equation with phase quantities and three phases.`,
    },
    {
      id: 'm6q4', type: 'mcq',
      prompt: `What does increasing the field current of a grid-connected synchronous generator (at constant turbine power) mainly change?`,
      choices: [
        { text: `Its real power output`, why: 'Real power is fixed by the turbine input; the field cannot create mechanical power.' },
        { text: `Its speed`, why: 'Speed is locked to the grid frequency.' },
        { text: `Its reactive power output, which becomes more lagging (supplying vars to the grid)`, correct: true, why: 'Correct. Higher $E_f$ relative to $V$ means $E_f\\cos\\delta - V$ grows, so $Q$ rises: the machine supplies reactive power.' },
        { text: `The grid frequency`, why: 'One generator on a large grid cannot change its frequency.' },
      ],
      solution: `With turbine power fixed, $P = 3VE_f\\sin\\delta/X_s$ must stay the same; raising $E_f$ therefore reduces $\\delta$ slightly. Reactive power, $Q = 3V(E_f\\cos\\delta - V)/X_s$, rises: an over-excited generator delivers lagging reactive power and supports the grid voltage. Under-excited, it absorbs reactive power. Generators' automatic voltage regulators use exactly this lever.`,
    },
    {
      id: 'm6q5', type: 'mcq',
      prompt: `Why can a synchronous motor not start by itself when connected directly to the supply?`,
      choices: [
        { text: `Its field winding is not energised at standstill`, why: 'Even with the field energised, the problem remains.' },
        { text: `At standstill the stator field sweeps past the rotor poles at synchronous speed, so the torque alternates rapidly and averages zero`, correct: true, why: 'Correct. The rotor, too heavy to follow a 50 Hz push-pull, just vibrates. Damper bars or a variable-frequency supply are used to bring it up to speed.' },
        { text: `It needs a capacitor`, why: 'Capacitor starting belongs to single-phase induction motors.' },
        { text: `Its synchronous reactance is infinite at standstill`, why: 'Reactance depends on frequency, not on rotor speed in this way.' },
      ],
      solution: `Torque in a synchronous machine depends on the angle between rotor and stator fields. At standstill the stator field rotates past the rotor at full synchronous speed, so that angle sweeps through 360° fifty times a second and the torque reverses every half revolution of the field. A heavy rotor cannot follow; the average is zero.

Large synchronous motors therefore carry a damper cage in their pole faces and start as induction motors, synchronising when near speed with the field applied; or they are brought up by a variable-frequency drive.`,
    },
  ],

  problems: [
    {
      id: 'm6p1', level: 1,
      statement: `Using the 50 MVA generator of the worked example ($V = 6351\\ \\text{V}$, $X_s = 2.9\\ \\Omega$), find the internal EMF and power angle needed to deliver $42.5\\ \\text{MW}$ at unity power factor.`,
      solution: `At unity power factor the current is in phase with the voltage:

$$I_a = \\frac{42.5\\times10^6}{3 \\times 6351} = 2231\\ \\text{A}$$

$$\\bar E_f = 6351 + j(2.9 \\times 2231) = 6351 + j6469\\ \\text{V}$$

$$|E_f| = \\sqrt{6351^2 + 6469^2} = 9065\\ \\text{V}, \\qquad \\delta = \\arctan\\frac{6469}{6351} = 45.5°$$

Compared with 0.85 lagging (12 214 V at 32.0°), unity power factor needs 26 % less excitation and sits at a larger power angle — closer to the stability limit. Less field means a weaker magnetic spring.`,
      answer: `$E_f = 9.07\\ \\text{kV}$ per phase at $\\delta = 45.5°$.`,
    },
    {
      id: 'm6p2', level: 2,
      statement: `A 2-pole, 50 Hz turbo-generator has a rotor of diameter $1.1\\ \\text{m}$. Find its rotational speed and the peripheral speed of the rotor surface. Why are turbo-generator rotors long and slim rather than short and wide?`,
      solution: `**Speed:** $n_s = 120 \\times 50/2 = 3000\\ \\text{rpm} = 50\\ \\text{rev/s}$.

**Peripheral speed:**

$$v = \\pi D n = \\pi \\times 1.1 \\times 50 = 173\\ \\text{m/s}$$

That is over 600 km/h at the surface of a forging weighing tens of tonnes.

**Why long and slim.** Centrifugal stress in a rotating cylinder scales with the square of peripheral speed, $\\sigma \\propto \\rho v^2$. With $v$ already near the limit set by the strength of rotor steel and of the retaining rings that hold the end windings, the diameter cannot grow. Power is proportional to rotor volume (roughly $D^2L$) at a given magnetic and electric loading, so more power has to come from more length — up to the point where the rotor's bending flexibility and critical speeds become the limit. A 1000 MW turbo-generator rotor may be 1.2 m in diameter and over 10 m long.

Hydro generators turn at 100–500 rpm, so their peripheral speed at a large diameter is moderate; they are built wide and short.`,
      answer: `3000 rpm; about 173 m/s at the rotor surface. Centrifugal stress (∝ v²) caps the diameter, so extra power comes from extra length.`,
    },
    {
      id: 'm6p3', level: 3,
      statement: `The generator of the worked example is delivering $42.5\\ \\text{MW}$ when a fault in its excitation system reduces the internal EMF to $7000\\ \\text{V}$ per phase. The turbine output does not change. Find the new power angle, the new steady-state limit, the stator current and the reactive power. Assess the situation.`,
      solution: `**New power angle.** Real power is unchanged:

$$\\sin\\delta = \\frac{P X_s}{3 V E_f} = \\frac{42.5\\times10^6 \\times 2.9}{3 \\times 6351 \\times 7000} = 0.924 \\;\\Rightarrow\\; \\delta = 67.5°$$

**New limit:**

$$P_{\\max} = \\frac{3 \\times 6351 \\times 7000}{2.9} = 46.0\\ \\text{MW}$$

The machine is running at 92 % of its stability limit, against 53 % before the fault.

**Stator current.** $\\bar I_a = (\\bar E_f - \\bar V)/(jX_s)$ with $\\bar E_f = 7000\\angle 67.5°$:

$$|I_a| = 2566\\ \\text{A}, \\text{ leading the voltage by } 29.6°$$

**Reactive power:**

$$Q = \\frac{3 \\times 6351}{2.9}(7000 \\cos 67.5° - 6351) = -24.2\\ \\text{Mvar}$$

The machine is now **absorbing** 24 Mvar from the grid.

**Assessment.** Three things have gone wrong at once.

1. The stability margin has nearly vanished: a 4 % increase in turbine output, or any disturbance that swings the rotor angle, would take it past 90° and it would slip a pole.
2. Instead of supporting voltage with 26 Mvar it now draws 24 Mvar: a swing of 50 Mvar that pulls down the voltage of the local network, which in turn lowers $V$ and the limit further.
3. Under-excited operation also heats the stator core ends, where leakage flux is strongest.

This is why generators carry **loss-of-excitation protection**, usually an impedance relay that detects the characteristic movement of the apparent impedance into the under-excited region, and trips the machine before it loses synchronism. A brief drop in excitation is tolerable; a sustained one is not.`,
      answer: `$\\delta = 67.5°$, limit 46.0 MW (92 % loaded), $I_a = 2.57\\ \\text{kA}$ leading, absorbing 24 Mvar. The machine is close to losing synchronism and is dragging down grid voltage: loss-of-excitation protection should trip it.`,
    },
  ],
}
