import type { WrittenLesson } from './index'

export const org10: WrittenLesson = {
  id: 'org-10',
  story: 'Everything in this chapter was first done with apparatus a careful amateur could build. Before moving on, build it again — with a multimeter, and a notebook, and the discipline of changing one thing at a time.',
  sections: [
    {
      stage: 'history',
      title: 'The original apparatus was homemade',
      blocks: [
        { kind: 'prose', text: `It is easy to forget how improvised the founding experiments were. Gray transmitted electricity along a damp thread hung on silk loops. Volta's pile was coins and wet card. Ørsted used a compass that happened to be on the lecture bench. Sturgeon's first electromagnet was a varnished horseshoe and eighteen turns of bare wire. Faraday's first motor was a wire hanging in a dish of mercury.

None of this required a laboratory. It required patience, controlled variation, and an instrument that could tell you whether something had happened — and the instruments were usually built by the experimenter as well.

That is the reason this lesson exists. Each of the ten experiments below reproduces a discovery from this chapter with materials found in a kitchen, a hardware shop or a school laboratory, and each comes with something to *measure*, not merely to watch. Watching a phenomenon is a demonstration. Measuring it, and getting a number you can compare with a prediction, is an experiment.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why rebuild what is already known',
      blocks: [
        { kind: 'prose', text: `Three reasons, and the third is the one that matters most.

**It fixes the ideas.** Reading that a stationary magnet induces nothing is not the same as holding one inside a coil and watching a millivoltmeter sit at zero. The first is a fact you know; the second is a fact you believe.

**It teaches measurement.** Every experiment here goes slightly wrong. The pile reads lower than predicted, the electromagnet lifts fewer clips than expected, the induced voltage is smaller than the formula says. Working out *why* — contact resistance, polarisation, the meter's own effect, a flux that is weaker than assumed — is exactly the skill that commissioning, testing and diagnosis require.

**It calibrates your intuition for magnitude.** After you have measured 40 mV from a magnet pushed through a coil by hand, you will never again believe that an LED can be lit that way without a great many more turns, and you will know roughly how many. That sense of scale — what is milliamps and what is amps, what is millivolts and what is volts — is the most underrated skill in the subject.` },
        { kind: 'callout', tone: 'warning', title: 'Safety, before anything else', text: `**Use alkaline AA, C or D cells only.** Several experiments here deliberately short-circuit the cell for a few seconds. An alkaline cell limits itself to a few amperes and gets warm. A **lithium-ion cell, power bank, phone battery or car battery** can deliver tens or hundreds of amperes into the same wire, which then glows, burns or causes the cell to vent or ignite. Never substitute them.

**Short circuits for seconds only.** The wire and the cell heat quickly. Connect, observe, disconnect.

**Never use mains electricity** or any mains-powered supply for these experiments.

**Neodymium magnets** pinch skin hard enough to injure, shatter if they snap together, and are dangerous if swallowed — two magnets can attract through the intestinal wall. Keep them away from children, pacemakers, bank cards and phones.

**The Leyden jar is charged only by rubbing**, never from any high-voltage source. Discharge it through an insulated wire, not your hand.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'The ten experiments',
      blocks: [
        { kind: 'table',
          caption: 'Each experiment, its original, what you need, and what to measure. Notes on each follow in the sections below.',
          head: ['#', 'Experiment', 'Original', 'You need', 'Measure'],
          rows: [
            ['1', 'Foil electroscope', 'Bennet, 1787', 'glass jar, card lid, paper clip, kitchen foil', 'leaf angle against distance of a charged rod'],
            ['2', 'Triboelectric ladder', 'du Fay 1733; Wilcke 1757', 'balloon, wool, cling film, paper, PVC pipe', 'sign of the charge each pair produces'],
            ['3', 'Cup Leyden jar', 'Musschenbroek, 1746', 'two plastic cups, foil, wire, PVC pipe', 'spark length against number of charging strokes'],
            ['4', 'Coin pile', 'Volta, 1800', 'copper coins, zinc-plated washers, card, vinegar or salt water', 'volts per cell; volts for 2, 4, 6 cells'],
            ['5', 'Internal resistance', 'the source model', 'your pile, a 1 kΩ resistor, multimeter', 'open-circuit and loaded voltage → r'],
            ['6', 'Ørsted’s needle', 'Ørsted, 1820', 'AA cell, wire, compass', 'deflection direction; reverse the current'],
            ['7', 'Nail electromagnet', 'Sturgeon 1825; Henry 1831', 'iron nail, 0.3–0.5 mm enamelled wire, AA cell', 'paper clips lifted against number of turns'],
            ['8', 'Induction coil', 'Faraday, 1831', '150+ turns on a tube, strong magnet, multimeter on mV', 'peak mV against speed; zero when still'],
            ['9', 'Homopolar motor', 'Faraday 1821; Barlow 1822', 'AA alkaline cell, neodymium disc magnet, bare copper wire', 'direction of rotation; reverse the magnet'],
            ['10', 'Commutated coil motor', 'the 1830s commutator', 'enamelled wire coil, two paper clips, magnet, D cell', 'speed; what happens if both leads are fully stripped'],
          ] },
        { kind: 'figure', figure: 'homopolar-motor', caption: 'Experiment 9, the homopolar motor. Current flows down the wire and radially across the face of the magnet, where it crosses the magnet’s axial field. The resulting force is tangential, so the wire turns. It is the simplest motor that can be built, and Faraday’s 1821 rotation in a single afternoon.' },
      ],
    },
    {
      stage: 'intuition',
      title: 'What each one is really showing you',
      blocks: [
        { kind: 'prose', text: `**1 — Electroscope.** The leaves carry the same sign of charge and repel. Bring a charged rod *near* without touching and they still diverge: that is induction, charge redistributing inside the conductor. Touch the top briefly with a finger while the rod is near, remove the finger, then the rod — and the leaves stay apart with the *opposite* charge. That is charging by induction, and it is how Volta's electrophorus works.

**2 — Triboelectric ladder.** Use the electroscope charged with a known sign (PVC rubbed with wool is reliably negative) and see whether each new rubbed object makes the leaves close (opposite sign) or open further (same sign). You are reproducing the first ordering of materials by charging tendency.

**3 — Cup Leyden jar.** Charge stored between two conductors separated by an insulator. The more strokes, the longer the spark — until it stops increasing, because the jar leaks as fast as you charge it. Make it humid and it barely charges at all.

**4 and 5 — Coin pile.** Each cell gives a fraction of a volt, they add in series, and the internal resistance is large. Loading the pile with a resistor shows the terminal voltage sag that made the pile useless as a power source.

**6 — Ørsted.** The needle turns *across* the wire. Reverse the current and it turns the other way. Place the wire below the compass instead of above and the deflection reverses again.

**7 — Electromagnet.** More turns, more clips — but not in proportion, for a reason worked out in the first problem below.

**8 — Induction.** The voltmeter reads only while the magnet moves. Faster gives more. Hold it still at the centre, where the flux is largest, and it reads zero. This is the single most important observation in the chapter.

**9 — Homopolar motor.** Current crossing a magnetic field feels a sideways force. Flip the magnet and the rotation reverses.

**10 — Commutated motor.** Stripping the enamel from only *half* of one lead means current flows only during the half-turn that produces torque in the useful direction. Strip both leads fully and the coil just rocks back and forth: you have removed the commutator.` },
        { kind: 'sim', sim: 'induction-lab', title: 'Before experiment 8: predict, then measure', caption: 'The same physics as your coil and magnet, in normalised units. Use it to predict the shape of what your multimeter should show.', task: 'Move the magnet in and out at the speed you will use by hand. Note that the trace is a pair of opposite pulses, not a steady reading — then check whether your real multimeter can even follow pulses that brief. Most cannot, which is why a meter with a min/max capture, or a cheap oscilloscope, makes this experiment far more convincing.' },
      ],
    },
    {
      stage: 'physics',
      title: 'Why these particular materials work',
      blocks: [
        { kind: 'prose', text: `**Why copper coins and zinc washers.** The cell voltage comes from the difference in electrode potential between the two metals: about $1.1$ V for zinc against copper in ideal conditions. "Galvanised" washers are zinc-coated steel. Vinegar or salt water is the electrolyte. Expect $0.5$ to $0.9$ V per cell in practice, because the electrolyte is weak, the contact area is small, and the surfaces are oxidised.

**Why enamelled wire.** The enamel is a thin insulating coat. It lets turns lie touching each other without short-circuiting — Henry's insight from 1831, now standard on every motor winding. It must be removed with fine sandpaper wherever you need electrical contact.

**Why an iron nail.** Iron has a relative permeability in the hundreds or thousands, so it multiplies the field of the coil enormously. Use plain steel; stainless steel nails are often barely magnetic.

**Why neodymium.** The homopolar motor needs a strong field crossed by a large current, in a geometry that cannot multiply either with turns. Neodymium magnets give around a tesla at the surface; a fridge magnet gives a few tens of millitesla and will not work.

**Why an alkaline cell and not a lithium one.** An alkaline AA has an internal resistance of roughly a tenth to a few tenths of an ohm, so its short-circuit current is limited to a few amperes and it gets warm. A lithium-ion cell has milliohms. Into the same wire it delivers tens of amperes, and the energy goes into heating the wire red and the cell into thermal runaway. The *chemistry* sets the safety, and this is a real engineering principle: a source's internal impedance determines its fault current.` },
      ],
    },
    {
      stage: 'principles',
      title: 'How to measure without fooling yourself',
      blocks: [
        { kind: 'prose', text: `Every one of these experiments depends on using a multimeter correctly, and the mistakes are always the same.

- **A voltmeter goes across** the thing being measured, in parallel. Its internal resistance is very high — typically $10\\ \\text{M}\\Omega$ — so it draws almost no current and barely disturbs the circuit.
- **An ammeter goes in line**, in series, so the current passes through it. Its internal resistance is very low. **Never connect an ammeter directly across a cell**: it is then a near short circuit, and it will blow the meter's fuse or, on a range without a fuse, damage the meter.
- **Start on the highest range** and work down.
- **Use the millivolt range for induction.** The signals are tens of millivolts.
- **Repeat every reading at least three times.** Contacts move, cells polarise, hands shake. The spread tells you your uncertainty.
- **Change one thing at a time.** If you change the number of turns *and* the cell, you cannot say which caused the difference. Ohm had to replace the pile with a thermocouple precisely to achieve this.
- **Write down the units.** "3.4" is not a measurement.` },
        { kind: 'equation',
          tex: 'r = \\frac{V_{\\text{oc}} - V_{L}}{V_{L}/R_{L}}',
          name: 'Internal resistance from two readings',
          meaning: `Measure the open-circuit voltage with nothing connected, then the voltage with a known load resistor across the terminals. The missing voltage was dropped inside the source, and the current is the load voltage divided by the load resistance. This is experiment 5, and it is the same method used to test the health of a car battery or a grid-scale storage installation.`,
          symbols: [
            { sym: 'V_{\\text{oc}}', desc: 'open-circuit voltage', unit: 'V' },
            { sym: 'V_{L}', desc: 'voltage with the load connected', unit: 'V' },
            { sym: 'R_{L}', desc: 'known load resistance', unit: 'Ω' },
          ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Predicting before you measure',
      blocks: [
        { kind: 'example',
          title: 'How much voltage should experiment 8 give?',
          given: `A coil of $150$ turns wound on a tube of cross-section $4\\ \\text{cm}^2$. A neodymium magnet whose field near its face is about $0.3\\ \\text{T}$ is pushed into the coil in about $0.1\\ \\text{s}$. Assume only about half of the magnet's flux actually threads the coil.`,
          find: `An estimate of the induced EMF, and whether it could light an LED.`,
          steps: [
            { text: `**Flux linked at the end of the push** — the field times the area, times the fraction that links:`,
              tex: '\\Phi \\approx 0.5 \\times 0.3 \\times 4\\times10^{-4} = 6\\times10^{-5}\\ \\mathrm{Wb}' },
            { text: `**Average EMF over the push**, from Faraday's law:`,
              tex: '\\mathcal{E} \\approx N\\frac{\\Delta\\Phi}{\\Delta t} = 150 \\times \\frac{6\\times10^{-5}}{0.1} = 0.09\\ \\mathrm{V}' },
          ],
          answer: `About $90\\ \\text{mV}$ on average, with a brief peak somewhat higher. A red LED needs about $1.8\\ \\text{V}$ before it conducts at all, so **it will not light** — but the millivolt range of a multimeter will show it clearly.`,
          check: `If your measurement comes out at 20 to 60 mV, that is consistent: the field falls off quickly away from the magnet face, and the fraction of flux linking the coil is usually less than half. If it comes out at several volts, the meter is not on the range you think it is. Getting within a factor of two of a back-of-the-envelope estimate is a good result for an improvised experiment.` },
        { kind: 'sim', sim: 'voltaic-pile', title: 'Before experiment 4: what to expect from a coin pile', caption: 'Set the metal pair to Zn/Cu, then raise the resistance per cell until the open-circuit EMF and the loaded terminal voltage look like your measurements.', task: 'Measure your real pile open-circuit and across 1 kΩ, then adjust the simulator’s cell resistance until it matches. You have just fitted a model to data — and the cell resistance you land on is your pile’s, estimated a second way.' },
      ],
    },
    {
      stage: 'applications',
      title: 'What each experiment became',
      blocks: [
        { kind: 'table',
          caption: 'The industrial descendants. None of these involve new physics beyond what the ten experiments show.',
          head: ['Experiment', 'Its descendants'],
          rows: [
            ['Electroscope', 'electrostatic voltmeters, ESD field meters, charge detection in particle physics'],
            ['Triboelectric ladder', 'xerography and laser printing, electrostatic separation, ESD hazard assessment'],
            ['Leyden jar', 'every capacitor: DC links, decoupling, power factor correction, pulse power'],
            ['Coin pile', 'every battery, from AA to grid storage'],
            ['Internal resistance', 'battery state-of-health testing, Thévenin modelling of any source'],
            ['Ørsted’s needle', 'galvanometers, current sensors, the compass-safe distance rules near busbars'],
            ['Electromagnet', 'relays, contactors, solenoid valves, lifting magnets, MRI'],
            ['Induction coil', 'generators, transformers, current transformers, wireless charging'],
            ['Homopolar motor', 'homopolar generators for very high currents, electromagnetic launchers'],
            ['Commutated motor', 'every brushed DC motor, and the reason brushless drives exist'],
          ] },
      ],
    },
    {
      stage: 'engineering',
      title: 'Working like an engineer at the kitchen table',
      blocks: [
        { kind: 'prose', text: `**Keep a notebook.** For each experiment: what you expected and why, a sketch of the setup, every reading with its unit, what changed between readings, and what you think happened. Real test reports have exactly this structure, and the habit is worth more than any single result.

**Estimate first.** Before switching on, write down what you expect the meter to read, to within a factor of two or three. If the reading disagrees by a factor of ten, stop and find out why before going further — that discipline catches more wiring mistakes than any other.

**Plot, don't tabulate.** Clips against turns, voltage against number of cells, millivolts against speed. A straight line, a curve that flattens, or a scatter with no trend each tells you something a table hides.

**Look for the systematic error.** If every reading is 20 % low, something is consistently wrong: corroded contacts, a weak cell, the wrong range. Random scatter and systematic offset have different causes and different cures.

**Take the result seriously when it disagrees.** The disagreement is usually the most informative part. Faraday's whole discovery was a galvanometer reading that should not have returned to zero, and did.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What these experiments cannot show',
      blocks: [
        { kind: 'prose', text: `**Quantitative precision.** Contact resistance, oxidised surfaces, polarisation, field non-uniformity and the meter itself all introduce errors of tens of per cent. These experiments verify *laws* — proportionalities, signs, the existence of effects — not *constants*.

**Fast phenomena.** A multimeter averages over a fraction of a second. The induced pulse in experiment 8 lasts about as long, so the meter often misses most of it. An oscilloscope, even a cheap USB one, shows what is actually happening.

**Power-scale behaviour.** Nothing here involves enough energy to show what matters most in practice: heating limits, arcing on interruption, insulation breakdown, fault currents. Those are exactly the phenomena that should *not* be demonstrated at home, and the reason School VII exists.

**Anything involving the mains.** Shock, arc flash and fire risks make mains experiments unsuitable without proper training, isolation and test equipment. Every mains-related phenomenon in this curriculum is taught through simulation for that reason.

**The atomic picture.** You can see that charge moves, that currents make fields and that changing fields make currents. You cannot see *what* is moving or *why* copper conducts and glass does not. That needs the electron and the band structure of solids, which is where [[phys-01|School I]] begins.` },
        { kind: 'callout', tone: 'limit', title: 'The end of the chapter', text: `You now have the whole arc: from amber to the generator and back to the motor, with the laws and units that made it a science, and the apparatus rebuilt with your own hands. Chapter I asks the question this chapter could not: what is actually moving in a wire, and why.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'o10q1', type: 'mcq',
      prompt: `In the homopolar motor, which part of the circuit is responsible for producing the torque?`,
      choices: [
        { text: `The battery, which pushes the wire round electrostatically`, why: 'The battery supplies the current; it exerts no electrostatic force on the wire that could turn it.' },
        { text: `Wherever the current has a component crossing the magnet’s field — chiefly the radial current at the magnet face, crossing the axial field`, correct: true, why: 'Correct. $\\vec{F} = I\\vec{\\ell}\\times\\vec{B}$ is tangential there, so it produces torque about the axis.' },
        { text: `The magnet attracts the copper wire because copper is magnetic`, why: 'Copper is not ferromagnetic. A magnet does not attract a copper wire that carries no current.' },
        { text: `Heat from the short circuit creates convection currents that turn it`, why: 'The wire does warm, but the rotation reverses instantly when the magnet is flipped — thermal effects would not.' },
      ],
      solution: `The force on a current-carrying conductor is $\\vec{F} = I\\vec{\\ell}\\times\\vec{B}$. At the face of the magnet the current spreads radially from the wire's contact point, and the magnet's field there is largely axial. The cross product of radial and axial is tangential, so the force pushes the conductor round the axis.

The decisive test is flipping the magnet: the field reverses, the cross product reverses, and the rotation reverses. Nothing thermal or electrostatic would respond to the magnet's orientation like that.

It is Faraday's 1821 rotation and Barlow's 1822 wheel, in their simplest possible form.`,
    },
    {
      id: 'o10q2', type: 'mcq',
      prompt: `You set your multimeter to the 10 A range and connect its probes directly across a fresh AA cell to "see how much current it gives". What actually happens?`,
      choices: [
        { text: `You measure the cell’s rated current safely`, why: 'There is no such thing as a cell’s "rated current" waiting to be read; the current is whatever the circuit draws.' },
        { text: `The meter’s low-resistance shunt short-circuits the cell, so you read the short-circuit current — several amperes — while heating the cell and risking the meter’s fuse`, correct: true, why: 'Correct. An ammeter is a near-zero resistance; across a source it is a short circuit.' },
        { text: `Nothing, because the meter has infinite resistance on current ranges`, why: 'It is the voltage ranges that have very high resistance; current ranges have very low resistance.' },
        { text: `You measure the cell voltage`, why: 'On a current range the meter is a shunt, not a voltmeter.' },
      ],
      solution: `On a current range the meter contains a shunt of a few milliohms, so that inserting it into a circuit barely disturbs the current. Connect that across a cell and it becomes a short circuit: the current is limited only by the cell's internal resistance and the leads, typically several amperes for an alkaline AA.

You will read a number, but it is the short-circuit current, not anything meaningful about normal operation, and you are heating the cell and stressing the meter's fuse. On a lithium-ion cell the same mistake can be dangerous.

The rule is absolute: an ammeter goes in series with a load, never across a source.`,
    },
    {
      id: 'o10q3', type: 'numeric',
      prompt: `A six-cell coin pile reads $4.2\\ \\text{V}$ open circuit and $3.3\\ \\text{V}$ with a $1\\ \\text{k}\\Omega$ resistor connected. What is the pile’s internal resistance, in ohms?`,
      answer: 273, unit: 'Ω', tolerance: 0.03,
      solution: `**Current through the load:**

$$I = \\frac{3.3}{1000} = 3.3\\ \\text{mA}$$

**Voltage lost inside the pile:** $4.2 - 3.3 = 0.9$ V.

**Internal resistance:**

$$r = \\frac{0.9}{3.3\\times10^{-3}} = 273\\ \\Omega$$

That is about 45 Ω per cell. Compare an alkaline AA at a few tenths of an ohm: the coin pile's internal resistance is roughly a thousand times higher, which is why it can drive a multimeter but not a lamp.`,
      hint: `Find the current from the loaded voltage and the known resistor first.`,
    },
    {
      id: 'o10q4', type: 'mcq',
      prompt: `In experiment 8, a student connects an LED to the coil instead of a multimeter and pushes the magnet in vigorously. The LED never lights. What is the most likely reason?`,
      choices: [
        { text: `The LED is connected the wrong way round`, why: 'Possible, but pulling the magnet out reverses the EMF, so one direction of motion would still work if the voltage were sufficient.' },
        { text: `The induced EMF is tens of millivolts, while an LED needs about 1.8 V before it conducts at all`, correct: true, why: 'Correct. The estimate in this lesson gives about 90 mV — some twenty times too little.' },
        { text: `Induction only works with AC`, why: 'Moving a magnet produces a changing flux, which is all induction requires.' },
        { text: `The magnet is too strong`, why: 'A stronger magnet would only help.' },
      ],
      solution: `With 150 turns, a few square centimetres of area and a hand-speed push, the EMF is of order tens of millivolts. An LED is a diode: below its forward voltage of roughly 1.8 V for red, it conducts essentially nothing and emits no light. The LED sees a voltage about twenty times too small.

Both orientations of the LED would fail, since pulling the magnet out reverses the EMF and would forward-bias it in the other direction. That rules out the polarity explanation.

The second problem in this lesson works out what it would take: well over a thousand turns, which is exactly what a shake-powered torch uses.`,
    },
    {
      id: 'o10q5', type: 'mcq',
      prompt: `In the commutated coil motor, the enamel is removed from one lead only on one side, so the lead conducts for only half of each revolution. What happens if you strip that lead all the way round instead?`,
      choices: [
        { text: `It spins twice as fast, since current flows all the time`, why: 'Current would flow all the time — but for half the revolution the torque would act backwards.' },
        { text: `It stops at a dead point or rocks back and forth, because the torque reverses every half-turn`, correct: true, why: 'Correct. The half-stripped lead is a commutator: it removes current during the half-turn whose torque would oppose rotation.' },
        { text: `It reverses direction`, why: 'Reversal would need the torque to be consistently in the opposite sense; instead it alternates.' },
        { text: `Nothing changes`, why: 'The partial stripping is the essential part of the design.' },
      ],
      solution: `As the coil turns, the angle between its plane and the magnetic field changes, and after half a revolution the same current produces torque in the opposite direction. With current flowing continuously, the coil is pushed forwards for half a turn and backwards for the other half, so it settles at a dead point or oscillates.

The half-stripped lead switches the current off for exactly the half-turn in which the torque would be backwards. The coil coasts through that half on its momentum and is pushed again on the next.

This is the commutator in its crudest form. A real DC motor reverses the current rather than merely switching it off, so it gets torque on both halves of the revolution — which is the function of the split-ring commutator described in [[org-08|the motor lesson]].`,
    },
  ],

  problems: [
    {
      id: 'o10p1', level: 1,
      statement: `You build three nail electromagnets with 20, 40 and 80 turns of $0.4\\ \\text{mm}$ copper wire (resistance $0.137\\ \\Omega/\\text{m}$) on a nail where each turn is about $2.0\\ \\text{cm}$ long, plus $0.3\\ \\text{m}$ of leads. Each is driven by an alkaline AA cell of EMF $1.5\\ \\text{V}$ and internal resistance $0.15\\ \\Omega$. They lift 3, 7 and 12 paper clips.

Calculate the ampere-turns for each, and explain why doubling the turns does not double the effect. What is the largest number of ampere-turns this cell could ever drive through such a winding?`,
      solution: `**Wire resistance for each winding** (turns × turn length + leads, times resistance per metre):

- 20 turns: $(20 \\times 0.02 + 0.3) \\times 0.137 = 0.700 \\times 0.137 = 0.0959\\ \\Omega$
- 40 turns: $(0.8 + 0.3) \\times 0.137 = 0.1507\\ \\Omega$
- 80 turns: $(1.6 + 0.3) \\times 0.137 = 0.2603\\ \\Omega$

**Current**, including the cell's internal resistance:

- 20 turns: $1.5 / (0.15 + 0.0959) = 6.10$ A
- 40 turns: $1.5 / 0.3007 = 4.99$ A
- 80 turns: $1.5 / 0.4103 = 3.66$ A

**Ampere-turns:**

- 20 turns: $122$ A-turns
- 40 turns: $200$ A-turns
- 80 turns: $292$ A-turns

**Why the effect does not double.** Each extra turn adds wire, and therefore resistance, so the current falls as the turns rise. The product $NI$ still increases, but more and more slowly. The clip counts (3 : 7 : 12) track this: lifting force goes roughly as $B^2$, hence as $(NI)^2$, which predicts 1 : 2.7 : 5.7, and the measured 1 : 2.3 : 4 is close given that the nail also begins to saturate and contact with the clips is imperfect.

**The ceiling.** As $N$ becomes large, the winding resistance dominates and

$$NI \\to \\frac{\\mathcal{E}}{\\ell_{\\text{turn}} \\, r_{\\text{per m}}} = \\frac{1.5}{0.02 \\times 0.137} = 547\\ \\text{A-turns}$$

No number of turns of this wire on this nail can exceed it. This is the same result as the relay-coil design problem in [[org-06|the electromagnet lesson]]: with a fixed voltage, the ampere-turns depend on the wire's cross-section and the turn length, not on the number of turns.

**An important practical note.** At 20 turns the cell delivers about 6 A and dissipates $6.1^2 \\times 0.15 = 5.6$ W internally. It will become hot within seconds and be flat within minutes. Connect briefly.`,
      answer: `About 122, 200 and 292 ampere-turns. Each added turn adds resistance, so current falls and $NI$ rises sub-linearly towards a ceiling of about 547 A-turns, set by the cell voltage and the wire's resistance per turn.`,
    },
    {
      id: 'o10p2', level: 2,
      statement: `Redesign experiment 8 so that shaking the magnet through the coil can flash a red LED (forward voltage about $1.8\\ \\text{V}$, needs a few milliamperes to be visible).

Assume the magnet gives about $0.3\\ \\text{T}$ at its face, half the flux links the coil, the coil former is $13\\ \\text{mm}$ in diameter, and a vigorous shake passes the magnet through in about $0.05\\ \\text{s}$. You have $0.2\\ \\text{mm}$ enamelled wire ($0.548\\ \\Omega/\\text{m}$). Estimate the turns needed and check whether the LED will actually draw enough current.`,
      solution: `**Flux linked.** The former's cross-section is $\\pi \\times 0.0065^2 = 1.33\\times10^{-4}\\ \\text{m}^2$. A larger magnet face is irrelevant; only the coil's area links the flux. With half the field linking:

$$\\Phi \\approx 0.5 \\times 0.3 \\times 1.33\\times10^{-4} = 2.0\\times10^{-5}\\ \\text{Wb}$$

**Turns for a target EMF.** Aim for about $2.2$ V, so that there is some voltage left over after the LED's 1.8 V to drive current:

$$N = \\frac{\\mathcal{E}\\,\\Delta t}{\\Delta\\Phi} = \\frac{2.2 \\times 0.05}{2.0\\times10^{-5}} = 5500\\ \\text{turns}$$

That is a lot, and it is roughly what commercial shake torches use.

**Coil resistance.** Each turn on a 13 mm former is about $\\pi \\times 0.013 = 0.041$ m, but a thick multilayer winding has a larger mean diameter — say 20 mm average, $0.063$ m per turn:

$$\\ell \\approx 5500 \\times 0.063 = 346\\ \\text{m}, \\qquad R \\approx 346 \\times 0.548 = 190\\ \\Omega$$

**Does the LED draw enough current?**

$$I \\approx \\frac{2.2 - 1.8}{190} = 2.1\\ \\text{mA}$$

Briefly — and only at the peak of the pulse. A high-efficiency red LED is just visible at a milliampere or two in dim light, so you would see a faint flash on each pass.

**How to do better**, in order of effect:

1. *Shake faster.* Halving $\\Delta t$ doubles the EMF at no cost in resistance.
2. *Use a stronger, longer magnet* sliding in a closely fitting tube, so more of the flux links and the change is sharper.
3. *Use thicker wire for fewer, lower-resistance turns* only if the EMF margin allows — the trade between turns and resistance is the same one as the previous problem.
4. *Add a rectifier and a capacitor.* A bridge rectifier captures both directions of travel, and a capacitor accumulates charge over several shakes and then drives the LED steadily. That is exactly the circuit inside a commercial shake torch, and it turns a series of millisecond pulses into usable light.

**The lesson in scale.** A demonstration that produces 90 mV needs roughly sixty times more turns, and the resistance that comes with them, before it can do the simplest useful thing. Generators reach useful voltages by combining many turns, strong fields in iron, and high, steady speed — all three at once.`,
      answer: `About 5500 turns, giving roughly 190 Ω of winding and only about 2 mA through the LED at peak — a faint flash. Faster shaking, a better-coupled magnet, and a rectifier with a storage capacitor are what make a practical shake torch work.`,
    },
    {
      id: 'o10p3', level: 3,
      statement: `In the homopolar motor, the wire rotates while the magnet sits still. But some builders let the battery and magnet spin while holding the wire, and that works too.

Explain, using the force on current elements and Newton's third law, why both versions work. Estimate the force on the conductor for a current of $2\\ \\text{A}$ crossing about $5\\ \\text{mm}$ of the magnet face in a $0.3\\ \\text{T}$ field, and discuss what this famous puzzle reveals about where the "reaction" to a magnetic force actually acts.`,
      solution: `**Why the wire turns.** The force on a current element is $\\dd\\vec{F} = I\\,\\dd\\vec{\\ell}\\times\\vec{B}$. Where current crosses the magnet's face radially, and the field there is mainly axial, the force is tangential. Summed over the current path, there is a net torque about the axis, and a free wire turns.

**Estimate.**

$$F \\approx BI\\ell = 0.3 \\times 2 \\times 0.005 = 3\\ \\text{mN}$$

acting at a radius of a few millimetres, giving a torque of order $10^{-5}$ N·m. That is small, but the wire weighs about a gram and turns on a point contact with very little friction, so it spins up quickly — usually to several revolutions per second.

**Why holding the wire and freeing the magnet also works.** Newton's third law requires an equal and opposite reaction somewhere. The force on the current is produced by the magnet's field, so the reaction acts on the *sources* of that field — the magnet itself. If the wire is held fixed, the magnet (and the battery attached to it) experiences the opposite torque and turns instead.

**What the puzzle reveals.** This is a version of what is known as the Faraday paradox, and it has produced a surprising amount of argument. The difficulty is that it is tempting to imagine the magnetic field as something attached to the magnet that rotates with it, or as something fixed in space through which the magnet rotates. Neither picture is needed, and both lead to confusion.

The clean answer is the one the lesson on [[em-04|Faraday's law]] recommends whenever moving conductors and magnets get confusing: drop the field-line picture and apply two laws that have no exceptions.

1. **The Lorentz force on each current element**, computed in a single, consistent reference frame: $\\dd\\vec{F} = I\\,\\dd\\vec{\\ell}\\times\\vec{B}$. This gives the torque on whatever carries the current.
2. **Conservation of angular momentum** for the closed system of wire, magnet and battery. With no external torque, whatever turns one way, something else must turn the other way.

From these two, both versions follow directly, and the system as a whole conserves angular momentum: if both wire and magnet were free, they would rotate in opposite directions with equal and opposite angular momenta.

**The engineering echo.** Every motor has this property. The stator of a motor experiences exactly the reaction torque the rotor delivers to the load, which is why motor mounts must be designed for the full torque, why large machines have holding-down bolts sized for short-circuit torque transients, and why an unbolted motor started on a bench will try to rotate itself. The reaction torque on the "stationary" part is not a curiosity; it is a design load.`,
      answer: `Both work because the Lorentz force on the current has an equal and opposite reaction on the magnet that produces the field; whichever part is free turns. The force is about 3 mN, giving ~10⁻⁵ N·m. Resolving the puzzle needs only the Lorentz force in one frame plus angular momentum conservation — and the reaction torque it reveals is a real design load on every motor mount.`,
    },
  ],
}
