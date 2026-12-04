import type { WrittenLesson } from './index'

export const org08: WrittenLesson = {
  id: 'org-08',
  story: 'A wire spins round a magnet in a dish of mercury. It does no useful work, it lifts nothing, and it is the first time in history that electricity produced continuous motion.',
  sections: [
    {
      stage: 'history',
      title: 'September 1821: the first rotation',
      blocks: [
        { kind: 'prose', text: `A year after [[org-06|Ørsted]], Michael Faraday was asked to write a review of the new electromagnetism for a journal. Reviewing it meant reproducing the experiments, and reproducing them meant thinking hard about what the circular field around a wire implied.

His conclusion was that if the field circles the wire, then a magnetic pole free to move near the wire should be driven *around* it continuously, rather than towards or away from it. On 3 September 1821 he built the apparatus to test it: a vertical magnet standing in a dish of mercury, and a wire hanging free so that its lower end dipped into the mercury beside the magnet. Pass a current and the wire swung round the magnet, and kept going.

He built the converse too, with the magnet free and the wire fixed, and it also rotated.

It is a toy. It lifts nothing and does no useful work. It is also the first conversion of electrical energy into continuous mechanical motion, and every motor since is a descendant.` },
        { kind: 'callout', tone: 'history', title: 'The episode that followed', text: `Faraday published quickly and without adequately acknowledging a conversation with William Hyde Wollaston, who had earlier suggested that a current-carrying wire might be made to rotate on its own axis. Wollaston\u2019s supporters took it badly; Humphry Davy, Faraday\u2019s own mentor, was among those unimpressed. The dispute shadowed Faraday for years and is usually read as the reason he avoided electromagnetism until 1831. Whether or not that is the whole explanation, the episode is a useful corrective to the tidy version of scientific history: priority disputes, wounded feelings and institutional politics are part of how the subject actually developed.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why a motor was obviously wanted, and quietly useless',
      blocks: [
        { kind: 'prose', text: `The attraction of an electric motor was understood immediately and by everyone. Steam engines are enormous, need a boiler, a fire, a stoker and a chimney, and cannot be made small. A machine that turns when you connect a wire would be transformative — small, clean, startable in an instant, and placeable anywhere a cable reaches.

Within fifteen years working motors existed. Thomas Davenport patented one in America in 1837. Moritz von Jacobi built one in St Petersburg in 1834 and, in 1838, used it to drive a boat carrying fourteen passengers along the Neva.

And none of it mattered commercially, for a reason that had nothing to do with the motors. They ran on batteries, and as [[org-05|the pile]] established, battery electricity costs of the order of a hundred times what coal costs per unit of energy. Jacobi's boat worked and was hopelessly uneconomic. He said so himself.

So the motor spent fifty years as a demonstration. What it was waiting for was not a better motor but [[org-07|a generator]] — and then another thirty years for generators to become efficient enough to compete.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'From a rotating wire to a usable machine',
      blocks: [
        { kind: 'prose', text: `Faraday's rotation cannot be geared to anything: the motion is a wire sweeping through mercury. Turning it into a machine took three further ideas.

**Barlow's wheel, 1822.** Peter Barlow replaced the hanging wire with a toothed copper wheel, its rim dipping into mercury, between the poles of a magnet. Current passes from the axle through a spoke to the rim, and the force on that radial conductor turns the wheel. It is a shaft that rotates — mechanically useful in principle, though still with negligible torque.

**The commutator, 1830s.** The fundamental problem with a rotating coil is that once it has turned half a revolution, the force reverses and the machine stops at a dead point. The commutator is a split ring with sliding contacts that reverses the current in the coil at exactly the moment the geometry reverses, so the torque stays in one direction. Sturgeon is usually credited with the first practical version. Every DC machine until the arrival of power electronics used one.

**Jacobi, 1834 and 1838.** A practical rotating machine developing real power, then a demonstration vessel on the Neva. Jacobi was also clear-eyed about the economics, which is to his credit.

**And then the decisive accident, Vienna 1873.** Zénobe Gramme's dynamos were on display, and — in the version generally told — one was connected to another already running, whereupon the second spun up as a motor. Whatever the exact circumstances, the point registered publicly: the *same machine* generates when driven and motors when supplied. One device, both directions.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'The same machine, run backwards',
      blocks: [
        { kind: 'prose', text: `This is the single most useful idea in the whole of electrical machines, and it is worth stating plainly.

**Generator.** Move a conductor through a magnetic field. The magnetic force on the charge carriers drives a current along the conductor: $\\mathcal{E} = B\\ell v$. You supply mechanical work; you get electrical energy.

**Motor.** Pass a current along a conductor sitting in a magnetic field. The force on the moving charges, transmitted to the conductor, pushes it sideways: $F = BI\\ell$. You supply electrical energy; you get mechanical work.

These are not two devices. They are one arrangement — conductor, field, relative motion — with the direction of energy flow reversed. Build a machine and it will do both, and which one it is doing at any instant depends only on whether the applied voltage exceeds its internal EMF.

That last sentence is the whole of machine operation. A motor turning under load is *also* generating an EMF that opposes the supply — the back-EMF. Current flows because the supply slightly exceeds it. Load the shaft, the machine slows, the back-EMF falls, more current flows, more torque is produced. The machine regulates itself, and nobody had to design that in.

Reverse the inequality — drive the shaft faster than the supply would — and the same machine becomes a generator, pushing power back into the supply. That is regenerative braking, and it is free: it is a consequence of the physics rather than a feature anybody added.` },
        { kind: 'callout', tone: 'intuition', title: 'Why a stalled motor burns out', text: `At standstill there is no motion, therefore no back-EMF, therefore nothing limiting the current except the winding resistance \u2014 which is deliberately small. A motor that would draw 5 A running might draw 40 A stalled, and dissipate sixty-four times the copper loss while producing no mechanical output at all to carry heat away. This is why motor protection is thermal rather than merely over-current, and why a jammed motor is a fire risk in a way that a jammed engine is not.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Where the torque comes from',
      blocks: [
        { kind: 'prose', text: `A conductor carrying current $I$ across a field $B$ experiences a force $F = BI\\ell$, perpendicular to both. In a machine, arrange the conductors on a rotor at radius $r$ and each contributes a torque $Fr$.

The microscopic picture is worth having. The current is charge carriers drifting along the conductor. Each carrier, moving with velocity $\\vec{v}_d$ through the field, feels the magnetic Lorentz force $q\\vec{v}_d\\times\\vec{B}$ — pushing it sideways, towards one side of the conductor. The carriers cannot leave, so they transfer that momentum to the lattice through collisions, and the conductor as a whole is pushed. The force on a wire is the sum of the sideways forces on its drifting electrons.

The same analysis in the other direction gives the generator. There, the conductor is moved bodily through the field, so the carriers have a velocity component along the motion, the Lorentz force drives them *along* the wire, and the result is an EMF.

The symmetry is exact, because it is the same force law with the velocity resolved differently.` },
        { kind: 'equation',
          tex: 'T = k\\Phi I_a, \\qquad \\mathcal{E}_b = k\\Phi\\omega',
          name: 'The two machine equations',
          meaning: `Torque is proportional to flux and armature current; back-EMF is proportional to flux and speed. The constant $k$ is the same in both, which is not a coincidence — it is the statement that mechanical and electrical power balance, $T\\omega = \\mathcal{E}_b I_a$. Together these two lines explain nearly everything a DC machine does, including why weakening the field makes it run *faster*, which surprises people every time.`,
          symbols: [
            { sym: 'T', desc: 'electromagnetic torque', unit: 'N\u00b7m' },
            { sym: '\\Phi', desc: 'flux per pole', unit: 'Wb' },
            { sym: 'I_a', desc: 'armature current', unit: 'A' },
            { sym: '\\mathcal{E}_b', desc: 'back-EMF', unit: 'V' },
            { sym: 'k', desc: 'machine constant, from geometry and winding', unit: '\u2014' },
          ] },
      ],
    },
    {
      stage: 'principles',
      title: 'Reversibility, and the energy balance',
      blocks: [
        { kind: 'derivation',
          title: 'Why the machine constant is the same in both directions',
          steps: [
            { tex: '\\mathcal{E}_b = k\\Phi\\omega', why: 'The back-EMF generated by the rotating armature, from Faraday\u2019s law applied to the winding geometry.' },
            { tex: 'P_{\\text{elec}} = \\mathcal{E}_b I_a', why: 'Electrical power converted \u2014 that is, the power that does not simply heat the winding. Note it is the back-EMF, not the supply voltage, that appears here.' },
            { tex: 'P_{\\text{mech}} = T\\omega', why: 'Mechanical power developed at the shaft.' },
            { tex: 'T\\omega = \\mathcal{E}_b I_a = k\\Phi\\omega I_a \;\\Rightarrow\; T = k\\Phi I_a', why: 'Equating the two, since conversion is lossless by definition once the resistive losses are accounted for separately. The $\\omega$ cancels, and the same $k$ appears in the torque equation.' },
          ],
          result: `The identical constant in both equations is energy conservation expressing itself. It also gives the terminal relation $V = \\mathcal{E}_b + I_aR_a$: the supply must overcome the back-EMF *and* push current through the winding resistance. Rearranged, $I_a = (V - \\mathcal{E}_b)/R_a$ — which is the whole explanation of starting current, of speed regulation under load, and of why a DC machine is self-regulating.` },
        { kind: 'prose', text: `Three consequences fall out immediately, and each surprises somebody.

**Starting current is enormous.** At standstill $\\mathcal{E}_b = 0$, so $I_a = V/R_a$ with $R_a$ typically a fraction of an ohm. A machine drawing 20 A running might draw 300 A at the instant of starting. Hence starting resistors, soft starters and current-limited drives.

**Speed is set by voltage, torque by current.** From $\\mathcal{E}_b = k\\Phi\\omega$ and $V \\approx \\mathcal{E}_b$, speed follows the applied voltage. From $T = k\\Phi I_a$, torque follows current, which is set by the load. This clean separation is why DC machines dominated variable-speed drives for a century.

**Weakening the field speeds it up.** Reduce $\\Phi$ and the back-EMF falls, so more current flows until a new balance is reached at a higher $\\omega$. Field weakening is the standard way to run a machine above its base speed — at reduced torque, since $T = k\\Phi I_a$ has also fallen. And it is why losing field excitation on a lightly loaded DC machine is dangerous: the speed runs away.` },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Working the machine equations',
      blocks: [
        { kind: 'example',
          title: 'A DC motor under load, and at the moment of starting',
          given: `A separately excited DC motor runs from $220\\ \\text{V}$ with armature resistance $R_a = 0.45\\ \\Omega$. At rated load it draws $18\\ \\text{A}$ and runs at $1450\\ \\text{rpm}$.`,
          find: `The back-EMF, the developed torque, the mechanical power, and the current if the machine were switched directly onto the supply at standstill.`,
          steps: [
            { text: `**Back-EMF at rated load:**`,
              tex: '\\mathcal{E}_b = V - I_aR_a = 220 - 18 \\times 0.45 = 211.9\\ \\mathrm{V}' },
            { text: `**Angular velocity:**`,
              tex: '\\omega = \\frac{2\\pi \\times 1450}{60} = 151.8\\ \\mathrm{rad/s}' },
            { text: `**Developed mechanical power** (before friction and windage):`,
              tex: 'P = \\mathcal{E}_b I_a = 211.9 \\times 18 = 3814\\ \\mathrm{W}' },
            { text: `**Torque:**`,
              tex: 'T = \\frac{P}{\\omega} = \\frac{3814}{151.8} = 25.1\\ \\mathrm{N\\cdot m}' },
            { text: `**Starting current, direct on line.** At standstill $\\omega = 0$, so $\\mathcal{E}_b = 0$:`,
              tex: 'I_{\\text{start}} = \\frac{V}{R_a} = \\frac{220}{0.45} = 489\\ \\mathrm{A}' },
          ],
          answer: `$211.9\\ \\text{V}$ back-EMF, $25.1\\ \\text{N}\\cdot\\text{m}$, $3.81\\ \\text{kW}$ — and a starting current of **489 A**, which is 27 times the rated current.`,
          check: `That starting figure is why DC machines are never switched directly onto the supply above the smallest sizes. 489 A through a 0.45 Ω armature dissipates 108 kW, flashes the commutator, and produces a torque transient that can shear a key or snap a coupling. The classic remedy is a starting resistance in series, progressively shorted out as the machine accelerates and its back-EMF rises; the modern one is a controlled converter that limits current directly. Note also that the copper loss at rated load is only $18^2 \\times 0.45 = 146\\ \\text{W}$ against 3.81 kW converted \u2014 the machine is efficient precisely *because* the back-EMF takes almost all the applied voltage.` },
      ],
    },
    {
      stage: 'applications',
      title: 'What the motor became',
      blocks: [
        { kind: 'prose', text: `Electric motors consume roughly **half of all electricity generated worldwide**. No other single class of device comes close, and almost all of it is invisible.

**Industry.** Pumps, fans, compressors, conveyors, machine tools, mixers, extruders. Unit drive — a motor on each machine — is what freed factory layout from the geometry of a line shaft, and the productivity consequences in the early twentieth century were enormous.

**Transport.** Electric and hybrid vehicles, trains, trams, metros, ships' propulsion, and the hundreds of small motors inside a conventional car.

**Buildings.** Lifts, escalators, ventilation, air conditioning, pumps. In a commercial building, motors are usually the largest electrical load.

**Domestic.** Refrigeration compressors, washing machines, vacuum cleaners, fans, power tools.

**Information technology.** Every hard disc drive, optical drive, printer and cooling fan.

**Precision.** Servo motors and steppers in robotics, machine tools, semiconductor manufacturing and medical equipment.

And in almost all of these, the reversibility matters as much as the motoring. Lifts regenerate on the way down. Trains regenerate into the catenary under braking. Electric vehicles recover a useful fraction of their braking energy. The generator is not a separate machine — it is the same one, with the sign of the power reversed.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'What motor engineering is actually about',
      blocks: [
        { kind: 'prose', text: `**It is a thermal problem.** A motor's continuous rating is a temperature statement: how much $I^2R$ and iron loss the winding can dissipate before the insulation degrades. Insulation life roughly halves for every 8 to 10 K of excess temperature, so a motor run 20 K hot has a small fraction of its design life. Everything about ratings, duty cycles and cooling follows from this.

**Starting is a separate design problem from running.** Direct-on-line starting draws many times rated current, with mechanical shock to match. Star-delta starters, autotransformer starters, soft starters and variable-frequency drives all exist to manage the gap between starting and running conditions.

**Match the machine to the load's torque-speed characteristic.** A fan's torque rises as the square of speed and its power as the cube; a conveyor needs near-constant torque; a reciprocating compressor needs high breakaway torque. Choosing a machine without knowing the load curve is how burnt-out motors happen.

**Efficiency matters enormously in aggregate.** Because motors consume half of all electricity, a few percentage points of efficiency across a fleet is a national-scale quantity of energy. This is why motor efficiency classes are regulated, and why replacing an oversized, lightly loaded motor with a correctly sized one is one of the highest-return energy measures available.

**Variable speed usually beats throttling.** A fan or pump controlled by a damper or valve wastes the difference; one controlled by varying its speed does not, and since power goes as the cube of speed, a 20 % speed reduction cuts power by about half. This single observation justifies a large share of all installed variable-frequency drives.

**Protect it thermally, not just against overcurrent.** A stalled motor draws high current and a slowly overloaded one may not. Thermal overload relays model the heating; thermistors embedded in the winding measure it directly.

**And design for the reversibility.** If the load can drive the machine — a hoist lowering, a vehicle braking, a fan windmilling — then it will generate, and the supply must be able to absorb that power or dissipate it in a braking resistor. Converters that cannot regenerate will trip on overvoltage instead. See [[pe-06|inverters]].` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What the commutator cost, and how it was escaped',
      blocks: [
        { kind: 'prose', text: `The DC machine's commutator is a brilliant solution with a permanent price.

**It wears.** Brushes are consumable, and the commutator surface needs periodic skimming. Any machine with sliding contacts has a maintenance schedule, and in a dusty or wet environment it has a short one.

**It sparks.** Switching current in an inductive winding produces arcing at the brushes, which erodes them, generates radio interference, and makes the machine unusable in a flammable atmosphere without special enclosure.

**It limits speed and voltage.** Centrifugal force on the commutator segments and the maximum safe volts-per-segment both cap the machine.

**It is expensive to make.** A commutator is a precision assembly of insulated copper segments.

These constraints are the reason the industry moved to AC. [[mach-03|The induction motor]] of 1888 has no commutator, no brushes, and nothing on the rotor but a cage of conductors — nothing to wear out at all. It became the workhorse of industry and remains so.

The irony is that the induction motor's weakness — speed tied to supply frequency — was the DC machine's strength, so DC drives survived wherever variable speed was needed. That lasted until power electronics could synthesise a variable-frequency supply, at which point the induction motor got variable speed too, and the DC machine finally retreated to niches. See [[pe-07|PWM]] and [[mach-04|induction machine control]].

**One further limitation worth naming**, because it still shapes design: a motor produces torque, and torque at low speed is where the heat is. A machine delivering full torque at low speed has full copper loss with little cooling airflow, so it must either be derated or force-cooled. The sizing of a drive for a hoist or a traction application is dominated by this, not by the rated power.` },
        { kind: 'trial', trial: 'workbench-1800', note: 'You now have the whole chain, from amber to the generator and back to the motor. The trial asks you to rebuild it \u2014 choosing the apparatus for each objective in the order history met them.' },
      ],
    },
  ],

  quiz: [
    {
      id: 'o8q1', type: 'mcq',
      prompt: `What does the back-EMF of a motor physically represent, and why does a stalled motor overheat?`,
      choices: [
        { text: `Resistance of the windings; a stalled motor overheats because the resistance rises`, why: 'Winding resistance is separate from back-EMF and changes only modestly with temperature.' },
        { text: `The voltage the machine generates by its own rotation; at standstill it is zero, so nothing limits the current but the small winding resistance`, correct: true, why: 'Correct. The back-EMF is what normally absorbs most of the supply voltage, and it disappears entirely at zero speed.' },
        { text: `A loss term that wastes energy`, why: 'The opposite \u2014 the power associated with the back-EMF, $\\mathcal{E}_bI_a$, is precisely the power converted to mechanical work.' },
        { text: `The voltage drop across the brushes`, why: 'Brush drop is a real but small effect, typically a volt or two.' },
      ],
      solution: `A rotating armature is a conductor moving in a field, so by Faraday's law it generates an EMF. By Lenz's law that EMF opposes the supply, hence "back-EMF".

In normal running it absorbs nearly all the applied voltage: in the worked example, 211.9 V of a 220 V supply. The current is set by the *difference*, $I_a = (V - \\mathcal{E}_b)/R_a$, which is why a healthy motor draws a modest current despite having a very low armature resistance.

At standstill $\\omega = 0$, so $\\mathcal{E}_b = 0$ and the full supply appears across $R_a$ alone. In that example the current rises from 18 A to 489 A — twenty-seven times rated — and the copper loss from 146 W to 108 kW, with no rotation to drive cooling air and no mechanical output carrying energy away.

This is why motor protection must be thermal, and why a jammed motor is a fire risk in a way that a jammed engine is not.`,
    },
    {
      id: 'o8q2', type: 'mcq',
      prompt: `A DC machine is connected to a supply and driven mechanically faster than its no-load speed. What happens?`,
      choices: [
        { text: `It burns out`, why: 'Not inherently \u2014 within its ratings this is a normal and useful operating mode.' },
        { text: `Its back-EMF exceeds the supply voltage, current reverses, and it generates power back into the supply`, correct: true, why: 'Correct. This is regenerative operation, and it is the basis of regenerative braking.' },
        { text: `It stops`, why: 'It continues turning; what reverses is the direction of power flow.' },
        { text: `The field collapses`, why: 'A separately excited field is unaffected by armature conditions.' },
      ],
      solution: `From $I_a = (V - \\mathcal{E}_b)/R_a$: if the machine is driven fast enough that $\\mathcal{E}_b > V$, the current reverses. Reversed current with unchanged field reverses the torque, so the machine now opposes the rotation — it brakes — while delivering power back to the supply.

The same machine, same connections, same field. Only the sign of the power has changed.

This is regenerative braking, and it is used in lifts, cranes, trains and electric vehicles. The important engineering caveat is that the supply must be able to *absorb* the returned power. A battery can. A diode rectifier cannot, so the DC link voltage rises until something trips — which is why regenerative drives need either an active front end or a braking resistor to dump the energy as heat.`,
    },
    {
      id: 'o8q3', type: 'numeric',
      prompt: `A DC motor runs from $180\\ \\text{V}$ with armature resistance $0.60\\ \\Omega$, drawing $14\\ \\text{A}$ at $1200\\ \\text{rpm}$. What is the developed torque, in newton-metres?`,
      answer: 19.2, unit: 'N\u00b7m', tolerance: 0.04,
      solution: `**Back-EMF:**

$$\\mathcal{E}_b = V - I_aR_a = 180 - 14 \\times 0.60 = 171.6\\ \\text{V}$$

**Angular velocity:**

$$\\omega = \\frac{2\\pi \\times 1200}{60} = 125.7\\ \\text{rad/s}$$

**Developed power:**

$$P = \\mathcal{E}_bI_a = 171.6 \\times 14 = 2402\\ \\text{W}$$

**Torque:**

$$T = \\frac{P}{\\omega} = \\frac{2402}{125.7} = 19.1\\ \\text{N}\\cdot\\text{m}$$

Note that the power used for torque is $\\mathcal{E}_bI_a$, not $VI_a$. The difference, $I_a^2R_a = 118\\ \\text{W}$, is copper loss and produces no torque at all.

This is the developed torque at the air gap. The torque available at the shaft is lower by the friction and windage losses, which must be measured rather than calculated.`,
      hint: `Find the back-EMF first; the power that becomes torque is $\\mathcal{E}_bI_a$, not $VI_a$.`,
    },
    {
      id: 'o8q4', type: 'mcq',
      prompt: `Working motors existed by the 1830s and Jacobi drove a passenger boat with one in 1838. Why did the electric motor remain commercially insignificant for another fifty years?`,
      choices: [
        { text: `The motors were too inefficient`, why: 'Early motors were imperfect but adequate; Jacobi\u2019s boat demonstrably worked.' },
        { text: `They ran on batteries, and battery energy cost roughly a hundred times what coal energy cost`, correct: true, why: 'Correct. The obstacle was the source, not the machine, and Jacobi said so himself.' },
        { text: `No one had thought of useful applications`, why: 'Applications were proposed immediately, including traction and machine drives.' },
        { text: `Suitable magnets did not exist`, why: 'Magnets of the period were weak but workable; electromagnets were already lifting hundreds of kilograms.' },
      ],
      solution: `Jacobi's boat is the clearest illustration. It carried fourteen passengers along the Neva and worked exactly as intended. It was also hopelessly uneconomic, because every joule it delivered came from dissolving zinc — a material costing of order a hundred times what coal costs per unit of energy.

The motor was never the bottleneck. What was missing was a cheap source, and that meant [[org-07|a generator]] efficient enough to be worth running. Faraday supplied the principle in 1831; Pacinotti, Gramme and Siemens supplied the practical machines through the 1860s and 1870s; and the motor became commercially significant almost immediately afterwards.

The transferable lesson is one this chapter keeps returning to: a technology that *works* is not the same as a technology that is *viable*, and the gap is usually the cost of its input rather than any defect in the device.`,
    },
    {
      id: 'o8q5', type: 'mcq',
      prompt: `What is the function of a commutator in a DC machine, and what did its elimination make possible?`,
      choices: [
        { text: `It converts AC to DC at the terminals; eliminating it allowed higher voltages`, why: 'It does act as a mechanical rectifier, but that framing misses the reason it is needed, which is about torque direction.' },
        { text: `It reverses the armature current as the coil passes the neutral plane, so the torque stays unidirectional; eliminating it gave a machine with nothing on the rotor to wear out`, correct: true, why: 'Correct. The induction motor needs no commutator, no brushes and no electrical connection to the rotor at all.' },
        { text: `It regulates the field current`, why: 'Field regulation is done separately, by a field rheostat or a controlled supply.' },
        { text: `It stores energy between revolutions`, why: 'It stores nothing; it is a switching arrangement.' },
      ],
      solution: `Once a current-carrying coil has rotated past the neutral plane, the force on it would reverse and the machine would stall at a dead point. The commutator — a split ring with sliding brushes — reverses the current in each coil at exactly that moment, so the torque continues in one direction.

It works, and every DC machine for a century used one. The price is permanent: brushes wear, the contacts spark and generate interference, speed and voltage are limited, and manufacture is expensive.

[[mach-03|The induction motor]] of 1888 escapes all of it. A rotating stator field induces currents in a short-circuited rotor cage, which then experiences a force. There is no electrical connection to the rotor whatever — nothing to wear, nothing to spark, nothing to maintain. That is why it became, and remains, the workhorse of industry.

The compensation is that its speed is tied to the supply frequency. DC machines therefore survived in variable-speed applications until power electronics could synthesise a variable-frequency supply — at which point the induction motor gained variable speed as well, and the DC machine retreated to niches.`,
    },
  ],

  problems: [
    {
      id: 'o8p1', level: 1,
      statement: `A DC motor has $R_a = 0.35\\ \\Omega$ and runs from $110\\ \\text{V}$. On no load it draws $2.0\\ \\text{A}$ at $1800\\ \\text{rpm}$.

Find the machine constant $k\\Phi$, then find the speed when the armature current rises to $25\\ \\text{A}$ under load.`,
      solution: `**No-load back-EMF:**

$$\\mathcal{E}_b = 110 - 2.0 \\times 0.35 = 109.3\\ \\text{V}$$

**No-load angular velocity:**

$$\\omega = \\frac{2\\pi \\times 1800}{60} = 188.5\\ \\text{rad/s}$$

**Machine constant:**

$$k\\Phi = \\frac{\\mathcal{E}_b}{\\omega} = \\frac{109.3}{188.5} = 0.580\\ \\text{V}\\cdot\\text{s/rad}$$

**Loaded back-EMF at 25 A:**

$$\\mathcal{E}_b = 110 - 25 \\times 0.35 = 101.25\\ \\text{V}$$

**Loaded speed:**

$$\\omega = \\frac{101.25}{0.580} = 174.6\\ \\text{rad/s} \;\\Rightarrow\; n = \\frac{174.6 \\times 60}{2\\pi} = 1667\\ \\text{rpm}$$

**Speed regulation:**

$$\\frac{1800 - 1667}{1667} = 8.0\\%$$

**Comment.** The machine slows by 7.4 % from no load to a 25 A load, which is good regulation and typical of a shunt or separately excited DC machine. The reason it is so stable is that $R_a$ is small: the back-EMF is forced to stay close to the supply voltage, and since $\\mathcal{E}_b = k\\Phi\\omega$ with $\\Phi$ held constant, the speed has little room to move.

Note also the useful by-product: $k\\Phi$ is the same constant in $T = k\\Phi I_a$, so the torque at 25 A is $0.580 \\times 25 = 14.5\\ \\text{N}\\cdot\\text{m}$ without any further measurement.`,
      answer: `$k\\Phi = 0.580\\ \\text{V}\\cdot\\text{s/rad}$; the speed falls to $1667\\ \\text{rpm}$ at 25 A, a regulation of 8 %.`,
    },
    {
      id: 'o8p2', level: 2,
      statement: `The motor of the previous problem is to be started from rest on its $110\\ \\text{V}$ supply, with the starting current limited to twice its $25\\ \\text{A}$ rated value.

Design a starting resistance, and determine at what speed it may be fully removed. Explain why a multi-step starter was used historically and what replaced it.`,
      solution: `**Required total armature-circuit resistance at standstill.** With $\\mathcal{E}_b = 0$ and a current limit of 50 A:

$$R_{\\text{total}} = \\frac{V}{I_{\\max}} = \\frac{110}{50} = 2.20\\ \\Omega$$

**Starting resistance to add:**

$$R_{\\text{start}} = 2.20 - 0.35 = 1.85\\ \\Omega$$

**When can it be removed?** The resistor may be fully shorted out once the back-EMF has risen enough that the current would not exceed 50 A with $R_a$ alone:

$$\\mathcal{E}_b \\ge V - I_{\\max}R_a = 110 - 50 \\times 0.35 = 92.5\\ \\text{V}$$

$$\\omega = \\frac{92.5}{0.580} = 159.5\\ \\text{rad/s} \;\\Rightarrow\; n = 1523\\ \\text{rpm}$$

So the full resistance can only be removed at about 1523 rpm — which is 85 % of no-load speed.

**Why a multi-step starter.** Removing the resistance in one step at a lower speed would cause a current surge beyond the limit; waiting until 1523 rpm means the machine accelerates the whole way with 1.85 Ω in circuit, dissipating a great deal of energy and accelerating slowly. Neither is acceptable.

The historical answer is a **multi-step starter**: several resistance sections shorted out in sequence as the machine accelerates. Each step is sized so that shorting it brings the current back up to the 50 A limit without exceeding it, and the current therefore saw-tooths between an upper and a lower bound while the speed climbs steadily. Four or five steps is typical. The steps follow a geometric progression, each section being a fixed ratio of the one before.

**Dissipation.** During starting, the resistor carries up to 50 A. At the first instant it dissipates $50^2 \\times 1.85 = 4.6\\ \\text{kW}$. The total energy dissipated during a start is comparable with the kinetic energy given to the rotating mass, so for frequent starting the resistor must be rated on energy and duty cycle, not on continuous power.

**What replaced it.** A controlled power-electronic converter. A thyristor or transistor converter regulates the armature voltage directly, raising it as the machine accelerates so that the current stays at its limit without any resistance at all. The energy that a resistor would have wasted is simply never supplied.

The advantages are decisive: no wasted energy, continuous rather than stepped current control, the ability to control torque precisely at all speeds, and regeneration on deceleration. This is why starting resistors are now found only in legacy installations, and it is a good illustration of the general pattern in [[pe-01|power electronics]] — replacing a dissipative control element with a switching one.`,
      answer: `$R_{\\text{start}} = 1.85\\ \\Omega$, fully removable only at about 1523 rpm. Historically a multi-step starter kept the current saw-toothing near the limit; a controlled converter now does the same job without dissipating anything, and can regenerate as well.`,
    },
    {
      id: 'o8p3', level: 3,
      statement: `A tram of mass $42\\ \\text{t}$ brakes from $45\\ \\text{km/h}$ to rest in $8\\ \\text{s}$, roughly 60 times an hour in service. Its traction motors can regenerate.

Calculate the kinetic energy and the average braking power. Then evaluate three ways of handling that energy: return it to the supply, dissipate it in a resistor, or store it on board — and recommend one, with reasoning that an operator would accept.`,
      solution: `**Kinetic energy.**

$$v = \\frac{45}{3.6} = 12.5\\ \\text{m/s}$$

$$E = \\tfrac{1}{2}mv^{2} = \\tfrac{1}{2} \\times 42\\,000 \\times 12.5^{2} = 3.28\\ \\text{MJ}$$

**Average braking power:**

$$P = \\frac{3.28\\times10^{6}}{8} = 410\\ \\text{kW}$$

with a peak roughly twice that if the braking effort is constant in force rather than in power.

**Energy available per hour:** $60 \\times 3.28 = 197\\ \\text{MJ/h} = 54.7\\ \\text{kWh/h}$. Over an 18-hour operating day, about 985 kWh per vehicle — a substantial quantity, and typically 25 to 35 % of the traction energy the vehicle consumes.

**Option 1 — return it to the supply (line regeneration).**

*For:* no extra equipment on the vehicle beyond what the traction converter already provides; the full energy is recovered; another tram accelerating nearby uses it directly.

*Against:* it only works if something is drawing power at that moment. A DC traction supply fed through diode rectifiers cannot push power back into the AC grid, so if no other vehicle is accelerating, the line voltage rises until the vehicle's converter detects overvoltage and gives up — reverting to friction braking, unpredictably. Receptivity therefore depends on the timetable, and is worst exactly when traffic is light.

*Fixes:* inverting substations that can return power to the AC grid, or wayside storage at substations. Both are infrastructure investments with their own business case.

**Option 2 — dissipate it in a braking resistor.**

*For:* simple, cheap, always available, completely predictable. Braking performance never depends on what else is on the network.

*Against:* the entire 985 kWh per vehicle per day becomes heat, with nothing recovered. The resistor and its cooling occupy space and mass on the roof, and dump heat into tunnels and stations where it must then be ventilated — which itself costs energy.

*Role:* essential as a **backup** whatever else is fitted, because braking must never fail for want of somewhere to send the energy. Safety-critical braking cannot depend on network receptivity.

**Option 3 — store it on board (supercapacitors or flywheel).**

*For:* always receptive, so the full energy is captured regardless of what else is on the line; the energy is returned on the next acceleration, when the vehicle needs it most, which also reduces peak demand on the supply; it enables catenary-free running over short sections.

*Sizing:* 3.28 MJ is about 0.91 kWh. At roughly 5 Wh/kg for a supercapacitor system including packaging and power electronics, that is of order 180 kg plus converter — practical for a tram, where the mass is a fraction of a per cent of the vehicle.

*Against:* capital cost, mass, volume, and a thermal management requirement. Supercapacitors are, however, extremely well suited to this duty: 60 cycles an hour is over a million cycles in a decade, which would destroy a battery and barely affects a supercapacitor.

**Recommendation.**

Fit **line regeneration as the primary path**, **on-board supercapacitor storage as the receptivity buffer**, and **a braking resistor as the guaranteed backup** — in that priority order, managed by the traction control.

The reasoning an operator will accept:

1. *Braking is a safety function and must never depend on the network.* The resistor is not optional, so it is a fixed cost in every scheme.
2. *Line regeneration is nearly free* once the converter is bidirectional, and captures most of the energy during busy periods when another vehicle is usually accelerating.
3. *The storage pays for the gap.* It converts the 20 to 40 % of braking events that would otherwise be lost to receptivity into recovered energy, and simultaneously shaves the peak demand on the supply — which often has a separate tariff value, and may defer a substation upgrade.
4. *The cycle life suits the duty exactly.* This is the application supercapacitors were made for, and it is one of the few where they genuinely displace a battery.

**The connection back to this lesson.** All three options exist only because the machine is reversible: the traction motor becomes a generator the instant the tram decelerates, with no change to the hardware. The engineering question is never *whether* the energy is generated — Faraday's law sees to that — but where to send it.`,
      answer: `$3.28\\ \\text{MJ}$ and $410\\ \\text{kW}$ average, about 985 kWh per vehicle per day. Recommend line regeneration first, on-board supercapacitor storage to cover poor receptivity, and a braking resistor as the mandatory backup — because braking is a safety function that must not depend on the network.`,
    },
  ],
}
