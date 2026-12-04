import type { WrittenLesson } from './index'

export const org09: WrittenLesson = {
  id: 'org-09',
  story: 'By 1840 the phenomena are known. What is missing is agreement: two laboratories measuring the same wire get numbers that cannot be compared, because nobody has agreed what a unit of resistance is.',
  sections: [
    {
      stage: 'history',
      title: 'Six laws in forty years',
      blocks: [
        { kind: 'prose', text: `Between 1827 and 1865 the subject acquired its laws. Each one turned a qualitative observation into an equation, and each made something calculable that had only been describable before.

- **Ohm, 1827.** Current is proportional to the driving voltage, and inversely to a property of the conductor. See [[circ-01|Ohm's law]].
- **Faraday, 1831.** A changing magnetic flux induces an EMF. See [[org-07|the ring and the disc]].
- **Lenz, 1834.** The induced current opposes the change that caused it.
- **Joule, 1841.** The heat developed in a conductor is proportional to the square of the current and to the resistance.
- **Kirchhoff, 1845.** At any junction the currents sum to zero; around any loop the voltages sum to zero. He published them as a student at Königsberg.
- **Maxwell, 1865.** All of the above, together with a new term — the displacement current — as one set of field equations that predicts waves travelling at the speed of light. See [[em-07|Maxwell's equations]].

In the same period Helmholtz stated the conservation of energy in general form (1847), and Joule spent most of the 1840s measuring the mechanical equivalent of heat with paddle wheels, weights and very good thermometers. Without conservation of energy, the laws above are a collection; with it, they are a system.` },
        { kind: 'callout', tone: 'history', title: 'The part of the history that is usually left out', text: `Laws are not enough. In 1850 a resistance measured in Berlin and one measured in London could not be compared, because each laboratory used its own reference: a particular length of a particular wire, a column of mercury, a coil on a shelf. The units came from industry rather than from science \u2014 from telegraph companies losing money on cables they could not test. The British Association set up a committee in 1861, with William Thomson and James Clerk Maxwell among its members, to define a unit of resistance tied to absolute mechanical units. In 1881 the first International Electrical Congress in Paris adopted the ohm, the volt and the ampere, and electrical quantities became comparable everywhere.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why a field without equations cannot be engineered',
      blocks: [
        { kind: 'prose', text: `Consider what an engineer in 1845 could not do without these laws.

They could not say how thick a telegraph wire had to be for a signal to arrive readably at the far end — that is Ohm and Kirchhoff. They could not say how hot a conductor would run at a given current — that is Joule. They could not say how much voltage a generator would produce at a given speed, or how hard it would be to turn — that is Faraday and Lenz. Every one of those questions could be answered only by building the thing and seeing.

Building and seeing is how craft works, and it is slow and expensive and does not scale. A law lets you answer the question on paper, before anything is built, and compare alternatives that will never be built at all. That is the difference between a craft and an engineering discipline, and it is why this short period matters more than its length suggests.

The units mattered for the same reason. A law with no agreed units is a law nobody else can check, and a specification nobody else can meet. The telegraph industry found this out on the first long submarine cables, where locating a fault depended on comparing a measured resistance with a known resistance per kilometre — which was impossible if the two were in different units.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'How each law was found',
      blocks: [
        { kind: 'table',
          caption: 'Each law, what was measured, and what the measurement required. Notice how often the limiting factor was the instrument rather than the idea.',
          head: ['Law', 'Year', 'What was measured', 'What made it possible'],
          rows: [
            ['Ohm', '1827', 'Current through wires of different length and section', 'A thermocouple source steady enough to hold a fixed voltage'],
            ['Faraday', '1831', 'Galvanometer deflection at make and break', 'A sensitive galvanometer and the idea that change was required'],
            ['Lenz', '1834', 'Direction of the induced current', 'Faraday\u2019s apparatus, read with attention to sign'],
            ['Joule', '1841', 'Temperature rise of a wire in water at known current', 'Precise thermometry; current measured by a tangent galvanometer'],
            ['Kirchhoff', '1845', 'Currents and voltages in branched networks', 'Ohm\u2019s law plus conservation of charge and of energy'],
            ['Maxwell', '1865', 'Nothing new \u2014 a synthesis', 'Weber and Kohlrausch\u2019s 1856 measurement of the ratio of electrostatic to electromagnetic units'],
          ] },
        { kind: 'prose', text: `The last row deserves a closer look, because it is the most remarkable piece of evidence in the subject.

Charge can be measured in two ways: electrostatically, by the force between charges, or electromagnetically, by the force between currents that carry it. Each method gives its own unit. In 1856 Wilhelm Weber and Rudolf Kohlrausch measured the ratio between the two units, and it came out as a *speed* — about $3.1 \\times 10^8$ m/s.

That is, within experimental error, the speed of light, which had been measured independently by Fizeau in 1849 and Foucault in 1850. Nobody at the time had any reason to connect light with electricity. Maxwell took the coincidence seriously, and his field equations explained it: the ratio of the two units is $1/\\sqrt{\\mu_0\\varepsilon_0}$, and that is the speed at which electromagnetic disturbances propagate. Light is one of them.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'They are all conservation laws in disguise',
      blocks: [
        { kind: 'prose', text: `Laid side by side, these laws look like a list. They are better understood as two conservation principles applied to circuits and fields.

**Conservation of charge** gives Kirchhoff's current law directly. Charge cannot pile up at a junction of wires, so whatever flows in must flow out.

**Conservation of energy** gives almost everything else:

- Kirchhoff's voltage law: going round a closed loop and back to the start, you cannot have gained or lost energy per unit charge.
- Joule's law: the energy a current loses in a resistance does not vanish; it appears as heat, at exactly the rate $I^2R$.
- Lenz's law: the induced current must oppose the change, or a generator would deliver energy for nothing.

**Ohm's law is the odd one out.** It is not a conservation law. It is a statement about how a particular class of materials behaves, and many materials do not obey it. That distinction matters: the conservation laws are never violated, while Ohm's law is violated every time you use a diode.

Faraday's law is the bridge between the two worlds — it is the statement that mechanical work and electrical energy can be converted into each other, with Lenz's sign ensuring the books balance.` },
        { kind: 'callout', tone: 'intuition', title: 'A test you can apply to any circuit', text: `Whenever you have solved a circuit, add up the power delivered by every source and the power absorbed by every element. They must match exactly. If they do not, there is an error somewhere \u2014 usually a sign. It takes thirty seconds and catches a large fraction of all mistakes.` },
      ],
    },
    {
      stage: 'physics',
      title: 'What makes a unit trustworthy',
      blocks: [
        { kind: 'prose', text: `A unit is only as good as the thing it is tied to. The history of electrical units is a sequence of attempts to tie them to something more stable.

**Artefacts.** The earliest units were physical objects: a particular coil, a particular length of wire. Werner von Siemens proposed in 1860 a unit of resistance defined by a column of mercury one metre long and one square millimetre in section at 0 °C — reproducible in any laboratory with clean mercury, which was a large step forward.

**Mechanical definitions.** The British Association units of the 1860s defined electrical units in terms of the metre, the gram and the second through the laws themselves. This is the "absolute" system: the ohm is not a wire on a shelf but a ratio defined by mechanics.

**Force between wires.** From 1948 the ampere was defined as the current which, in two infinitely long parallel wires one metre apart, produces a force of exactly $2 \\times 10^{-7}$ N per metre. Correct, but impossible to realise directly.

**Fundamental constants.** Since 2019 the SI fixes the elementary charge at exactly $1.602176634 \\times 10^{-19}$ C and the Planck constant at an exact value. Electrical units are now realised through quantum effects — the Josephson effect for the volt and the quantum Hall effect for the ohm — which give the same values in every laboratory, because they depend on nothing but the constants of nature.

A consequence worth noting: since 2019, $\\mu_0$ is no longer exactly $4\\pi \\times 10^{-7}$ H/m. It is a measured quantity, equal to that value to about one part in ten billion.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The laws, written down',
      blocks: [
        { kind: 'equation',
          tex: '\\sum_{\\text{node}} I_k = 0, \\qquad \\sum_{\\text{loop}} V_k = 0',
          name: 'Kirchhoff\u2019s laws',
          meaning: `The currents into any junction sum to zero — conservation of charge. The voltages around any closed loop sum to zero — conservation of energy. Neither depends on what the components are, which is why these two laws, unlike Ohm's, hold for diodes, transistors and every nonlinear element. They are developed fully in [[circ-02|Kirchhoff's laws]].`,
          symbols: [
            { sym: 'I_k', desc: 'current in branch k, signed by direction', unit: 'A' },
            { sym: 'V_k', desc: 'voltage across element k, signed by direction of travel', unit: 'V' },
          ] },
        { kind: 'equation',
          tex: 'Q = I^{2}Rt',
          name: 'Joule\u2019s law of heating',
          meaning: `The heat developed in a resistance in time $t$. Its essential feature is the *square*: double the current and the heating quadruples. This single exponent dictates cable sizing, fuse design, transmission voltages and the thermal design of every power device.`,
          symbols: [
            { sym: 'Q', desc: 'heat developed', unit: 'J' },
            { sym: 'I', desc: 'current', unit: 'A' },
            { sym: 't', desc: 'time', unit: 's' },
          ] },
        { kind: 'equation',
          tex: 'c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}',
          name: 'The ratio Weber and Kohlrausch measured',
          meaning: `Two constants that appear in electrostatics and magnetostatics respectively combine to give a speed, and that speed is the speed of light. Maxwell's synthesis explains why: electromagnetic disturbances propagate at exactly this speed. See [[em-08|electromagnetic waves]].`,
          symbols: [
            { sym: '\\mu_0', desc: 'permeability of free space', unit: 'H/m' },
            { sym: '\\varepsilon_0', desc: 'permittivity of free space', unit: 'F/m' },
          ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'All of them at once',
      blocks: [
        { kind: 'example',
          title: 'A generator, a line and two loads',
          given: `A generator has an EMF of $12\\ \\text{V}$ and internal resistance $0.4\\ \\Omega$. It feeds, through leads totalling $0.1\\ \\Omega$, two loads of $6\\ \\Omega$ and $3\\ \\Omega$ in parallel.`,
          find: `Every current, the power in every element, and the mechanical power that must be supplied to the shaft.`,
          steps: [
            { text: `**Reduce the loads** (Ohm, applied to a parallel pair):`,
              tex: 'R_{\\parallel} = \\frac{6 \\times 3}{6 + 3} = 2.0\\ \\Omega' },
            { text: `**Total current** (Kirchhoff's voltage law around the single loop that remains):`,
              tex: 'I = \\frac{12}{0.4 + 0.1 + 2.0} = 4.8\\ \\mathrm{A}' },
            { text: `**Load voltage and branch currents** (Ohm):`,
              tex: 'V_{L} = 4.8 \\times 2.0 = 9.6\\ \\mathrm{V},\\quad I_6 = 1.6\\ \\mathrm{A},\\quad I_3 = 3.2\\ \\mathrm{A}' },
            { text: `**Check the junction** (Kirchhoff's current law): $1.6 + 3.2 = 4.8$ A. ✓` },
            { text: `**Heat in each element** (Joule):`,
              tex: 'P_{\\text{int}} = 4.8^{2}(0.4) = 9.22,\\quad P_{\\text{lead}} = 4.8^{2}(0.1) = 2.30,\\quad P_{6} = 15.36,\\quad P_{3} = 30.72\\ \\mathrm{W}' },
            { text: `**Power balance:** the source delivers $\\mathcal{E}I = 12 \\times 4.8 = 57.6$ W, and the elements absorb $9.22 + 2.30 + 15.36 + 30.72 = 57.6$ W. ✓` },
          ],
          answer: `$4.8\\ \\text{A}$ total, splitting $1.6$ and $3.2\\ \\text{A}$; $9.6\\ \\text{V}$ at the loads; $46.1\\ \\text{W}$ delivered usefully, $11.5\\ \\text{W}$ lost in the generator and leads. By Faraday and Lenz, the shaft must supply **57.6 W** plus friction — every watt of electrical power is a watt of mechanical work against the opposing torque.`,
          check: `Five laws were used and the power balance closes exactly. Notice that 20 % of the output is wasted before it reaches the loads, and that the internal resistance alone wastes 16 %. A source whose internal resistance is a fifth of the load resistance is a poor source; [[org-05|the voltaic pile]] was usually much worse.` },
      ],
    },
    {
      stage: 'applications',
      title: 'What having laws made possible',
      blocks: [
        { kind: 'prose', text: `**Fault location.** Once resistance had a unit, a cable fault could be located from the end of the cable, without digging it up, by comparing a measured resistance with the known resistance per kilometre. The telegraph companies' insistence on this is a large part of why the units were standardised at all. The modern descendants — impedance-based and travelling-wave fault location on power lines — are covered in [[pq-06|the locators block]].

**Design before construction.** A telegraph line, a lighting circuit or a generator could now be specified on paper and its performance predicted. The modern engineering design process exists because of this.

**Interchangeable equipment.** A lamp rated in volts from one maker works on a supply rated in volts from another. Standards bodies, ratings plates and type testing all depend on agreed units.

**Instrumentation.** Ammeters, voltmeters and Wheatstone bridges calibrated in agreed units — and therefore comparable — became manufacturable products.

**Prediction of new phenomena.** Maxwell's equations predicted electromagnetic waves twenty years before Hertz produced them in 1887. Radio, radar and all wireless communication follow from a prediction made on paper.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Using the laws as a practising engineer',
      blocks: [
        { kind: 'prose', text: `**Know which laws are conservation laws.** Kirchhoff's laws and energy balance are never wrong. Ohm's law is a model and is wrong for many components. When a measurement disagrees with a calculation, suspect the model before the conservation law.

**Always close the power balance.** In any circuit or system calculation, sum the power in and the power out. It is the cheapest error check available, and it is the check that load-flow programs perform internally on every iteration.

**Units are a tool, not a formality.** Carry units through every step. A dimensionally inconsistent equation is wrong regardless of the numbers, and checking dimensions catches errors before any arithmetic is done.

**Trace every value back to a standard.** In professional work, a measurement is only as good as its calibration chain: your instrument against a laboratory reference, against a national standard, against the defining constants. Calibration certificates exist to document that chain, and a commissioning test with an uncalibrated meter proves nothing.

**Respect the square.** Joule's $I^2$ governs more engineering decisions than any other single exponent: conductor sizes, fuse ratings, transmission voltage, switching device thermal limits, motor starting. When a current doubles, check the heating, not just the current rating.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where the nineteenth-century laws stop',
      blocks: [
        { kind: 'prose', text: `**Kirchhoff's laws assume a lumped circuit.** They hold when the circuit is small compared with the wavelength of the signals in it. At high frequency, or over very long lines, current at one end of a wire is not the current at the other end at the same instant, and the circuit must be treated as a field or transmission-line problem.

**Ohm's law is a material property, not a law of nature.** Semiconductors, arcs, discharges, superconductors and electrolytes all violate it.

**Joule's law gives total heat, not where it goes.** Real thermal design needs to know temperature, which depends on how heat flows out: thermal resistance, convection, radiation and transients. $I^2R$ is the input to that calculation, not its answer.

**Classical electrodynamics fails at atomic scale.** It cannot explain why electrons in a metal behave as they do, why semiconductors have a band gap, or why charge comes in units of $e$. Quantum mechanics is required, which is where [[phys-01|matter, atoms and electrons]] begins.

**The units themselves evolved.** Definitions changed in 1881, 1893, 1948 and 2019, and old literature uses older units — the CGS electrostatic and electromagnetic systems, the "international ohm" of 1893. Reading historical data or older textbooks requires care with which system is in use.` },
        { kind: 'callout', tone: 'limit', title: 'Where this leaves you', text: `By 1865 the subject had its laws, its units and a theory that predicted a new phenomenon. What it still lacked was any account of *what* carries the current or *why* a copper wire conducts and a glass rod does not. That required the discovery of the electron in 1897, and it is where School I begins.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'o9q1', type: 'mcq',
      prompt: `Of Ohm's law, Kirchhoff's current law, Kirchhoff's voltage law and Joule's law, which one is **not** a consequence of a conservation principle?`,
      choices: [
        { text: `Ohm's law`, correct: true, why: 'Correct. It describes how a particular class of materials behaves, and many components violate it.' },
        { text: `Kirchhoff's current law`, why: 'This is conservation of charge: charge cannot accumulate at a junction.' },
        { text: `Kirchhoff's voltage law`, why: 'This is conservation of energy: a charge returning to its starting point cannot have gained or lost energy.' },
        { text: `Joule's law`, why: 'This is conservation of energy: the energy a current loses in a resistance appears as heat.' },
      ],
      solution: `Kirchhoff's laws follow from conservation of charge and of energy, and Joule's law is energy conservation applied to a resistance. Ohm's law is different in kind: it is a *constitutive relation* that describes a particular class of materials — metals at constant temperature — rather than a law every circuit must obey.

The practical consequence is a rule of thumb for debugging. When measurement disagrees with calculation, the conservation laws are not the problem; the model of some component probably is.`,
    },
    {
      id: 'o9q2', type: 'numeric',
      prompt: `A current of $2.5\\ \\text{A}$ flows through a $12\\ \\Omega$ heating element for $15$ minutes. How much heat is developed, in kilojoules?`,
      answer: 67.5, unit: 'kJ', tolerance: 0.02,
      solution: `$$Q = I^2Rt = 2.5^2 \\times 12 \\times (15 \\times 60) = 6.25 \\times 12 \\times 900 = 67\\,500\\ \\text{J} = 67.5\\ \\text{kJ}$$

That is enough to raise the temperature of about 1.6 litres of water by 10 °C. Joule did exactly this kind of measurement in 1841, with a wire immersed in a known mass of water, and found the heat proportional to $I^2$ rather than to $I$.`,
      hint: `Convert the time to seconds before multiplying.`,
    },
    {
      id: 'o9q3', type: 'mcq',
      prompt: `In 1856 Weber and Kohlrausch measured the ratio between the electrostatic and the electromagnetic units of charge. Why was the result so significant?`,
      choices: [
        { text: `It proved that charge is quantised`, why: 'Quantisation was established much later, with the electron and Millikan\u2019s experiments.' },
        { text: `The ratio came out as a speed equal, within error, to the speed of light — linking light to electromagnetism`, correct: true, why: 'Correct. Maxwell took the coincidence seriously, and his equations explained it.' },
        { text: `It fixed the value of the ohm`, why: 'The ohm was defined later, by the British Association and then the 1881 Congress.' },
        { text: `It showed that magnetic and electric forces have the same strength`, why: 'It showed something more specific: that their ratio has the dimensions and value of a velocity.' },
      ],
      solution: `Measuring the same charge by electrostatic force and by electromagnetic force gives two units whose ratio has the dimensions of a speed. Weber and Kohlrausch obtained about $3.1 \\times 10^8$ m/s — essentially the speed of light, which Fizeau and Foucault had measured optically a few years earlier.

There was no theoretical reason to connect electricity with light. Maxwell's equations provided one: the ratio is $1/\\sqrt{\\mu_0\\varepsilon_0}$, which is precisely the speed at which electromagnetic waves propagate. Light is an electromagnetic wave. A careful measurement of a ratio of units turned out to contain one of the most important discoveries in physics.`,
    },
    {
      id: 'o9q4', type: 'mcq',
      prompt: `Why did the telegraph industry, more than academic science, drive the standardisation of the unit of resistance?`,
      choices: [
        { text: `Telegraph companies had more money than universities`, why: 'Funding was part of it, but not the reason the unit mattered.' },
        { text: `Locating a cable fault from the shore required comparing a measured resistance with a known resistance per kilometre, which is impossible without agreed units`, correct: true, why: 'Correct. A broken submarine cable that cannot be located from the end has to be dragged up and inspected, at enormous cost.' },
        { text: `Telegraph signals were too weak to measure otherwise`, why: 'Weak signals were a problem, but solved with sensitive receivers, not with units.' },
        { text: `Governments required it for taxation`, why: 'There is no such connection.' },
      ],
      solution: `If a submarine cable develops a fault, the cable has to be grappled from the sea bed and repaired at the right place. Find the place by measuring the resistance from the shore end to the fault, and divide by the known resistance per kilometre — but only if both numbers are in the same unit, measured against the same standard.

When every company and laboratory used its own reference coil, that comparison was unreliable, and the cost of an error was a repair ship searching in the wrong place. Industry needed agreed units for commercial reasons, and the British Association committee of 1861 was the result. The modern descendant of exactly this measurement is impedance-based fault location on power lines.`,
    },
    {
      id: 'o9q5', type: 'mcq',
      prompt: `Since the 2019 redefinition of the SI, how are electrical units realised in a national standards laboratory?`,
      choices: [
        { text: `By comparison with a platinum-iridium reference resistor kept in Paris`, why: 'There was never such a reference resistor, and the kilogram artefact itself has been retired.' },
        { text: `From the force between two current-carrying wires one metre apart`, why: 'That was the 1948 definition of the ampere, which was impossible to realise directly.' },
        { text: `Through quantum effects — the Josephson effect and the quantum Hall effect — which depend only on fixed fundamental constants`, correct: true, why: 'Correct. With e and h fixed exactly, these effects give the volt and the ohm identically everywhere.' },
        { text: `By measuring the speed of light`, why: 'The speed of light defines the metre, not the electrical units.' },
      ],
      solution: `The 2019 redefinition fixed the elementary charge $e$ and the Planck constant $h$ at exact numerical values. Two quantum effects then realise electrical units directly: the Josephson effect relates voltage to frequency through $2e/h$, and the quantum Hall effect gives resistance in multiples of $h/e^2$. Since frequency can be measured extraordinarily precisely, so can voltage and resistance.

The point is that these realisations depend on nothing but constants of nature, so they give the same values in every laboratory in the world — which is exactly what the telegraph engineers of 1860 were trying to achieve with a column of mercury.`,
    },
  ],

  problems: [
    {
      id: 'o9p1', level: 1,
      statement: `A $24\\ \\text{V}$ battery of internal resistance $0.5\\ \\Omega$ supplies a $10\\ \\Omega$ and a $15\\ \\Omega$ resistor connected in parallel.

Find the current in each resistor, the terminal voltage, and verify that the power balance closes.`,
      solution: `**Parallel combination:**

$$R_{\\parallel} = \\frac{10 \\times 15}{25} = 6.0\\ \\Omega$$

**Total current** (KVL around the loop):

$$I = \\frac{24}{0.5 + 6.0} = 3.692\\ \\text{A}$$

**Terminal voltage:**

$$V = 24 - 3.692 \\times 0.5 = 22.15\\ \\text{V}$$

**Branch currents:**

$$I_{10} = 22.15/10 = 2.215\\ \\text{A}, \\qquad I_{15} = 22.15/15 = 1.477\\ \\text{A}$$

KCL check: $2.215 + 1.477 = 3.692$ A ✓.

**Power balance:**

- Delivered by the EMF: $24 \\times 3.692 = 88.62$ W
- Internal resistance: $3.692^2 \\times 0.5 = 6.82$ W
- 10 Ω: $2.215^2 \\times 10 = 49.07$ W
- 15 Ω: $1.477^2 \\times 15 = 32.72$ W
- Sum absorbed: $6.82 + 49.07 + 32.72 = 88.61$ W ✓

The 0.01 W discrepancy is rounding. A balance that closes to rounding error is strong evidence the solution is right.`,
      answer: `$2.21\\ \\text{A}$ and $1.48\\ \\text{A}$; terminal voltage $22.15\\ \\text{V}$; $88.6\\ \\text{W}$ delivered and absorbed.`,
    },
    {
      id: 'o9p2', level: 2,
      statement: `A 40 km underground cable has a conductor resistance of $6.5\\ \\Omega/\\text{km}$. It has developed a fault to earth somewhere along its length, through an unknown fault resistance. Measured from end A to earth, the resistance is $118\\ \\Omega$; measured from end B to earth, it is $196\\ \\Omega$.

Locate the fault and find the fault resistance. Then explain why measuring from both ends is essential, and what would make the answer unreliable.`,
      solution: `**Set up the two measurements.** Let the fault be at distance $x$ km from end A, with fault resistance $R_f$. Measuring from each end through the conductor to the fault and then to earth:

$$R_A = rx + R_f = 118, \\qquad R_B = r(L - x) + R_f = 196$$

with $r = 6.5\\ \\Omega/\\text{km}$ and $L = 40$ km.

**Subtract to eliminate the unknown fault resistance:**

$$R_B - R_A = r(L - 2x) \;\\Rightarrow\; 78 = 6.5(40 - 2x) \;\\Rightarrow\; 40 - 2x = 12 \;\\Rightarrow\; x = 14.0\\ \\text{km}$$

**Fault resistance:**

$$R_f = 118 - 6.5 \\times 14 = 118 - 91 = 27\\ \\Omega$$

Check from the other end: $6.5 \\times 26 + 27 = 169 + 27 = 196\\ \\Omega$ ✓.

**Why both ends are essential.** From one end alone, you have one equation and two unknowns. A measured 118 Ω could be a dead short at 18.2 km, or a 27 Ω fault at 14 km, or a 66 Ω fault at 8 km — and in practice the fault resistance is never zero and never known. The second measurement provides the second equation, and the unknown fault resistance cancels in the subtraction. This is the logic of the Murray and Varley loop tests, which do the same thing with a bridge circuit.

**What makes it unreliable.**

- *The resistance per kilometre must be right.* It depends on conductor temperature, at about 0.4 % per kelvin for copper. A cable at 30 °C measured against a 20 °C figure gives a location error of about 4 %, which at 14 km is over half a kilometre.
- *The fault resistance must be stable.* Faults in damp ground or arcing faults change resistance during the measurement, so the two readings may not refer to the same $R_f$.
- *Joints and splices* add resistance that is not distributed uniformly.
- *Multiple faults* break the model entirely.
- *The cable route is not the map route.* Even with the electrical distance right, finding the fault requires knowing where the cable actually runs, including slack and detours.

In practice a resistance or bridge method gives an approximate location, and a time-domain reflectometer or an acoustic method pinpoints it. This is exactly the impedance-based location problem in [[pq-06|block B4 of the diagnostic chain]], in its simplest DC form.`,
      answer: `Fault at $14.0\\ \\text{km}$ from A, with $R_f = 27\\ \\Omega$. Two-ended measurement is essential because the unknown fault resistance cancels only when both equations are available; temperature, unstable fault resistance and joints all degrade the result.`,
    },
    {
      id: 'o9p3', level: 3,
      statement: `Using $\\mu_0 = 4\\pi \\times 10^{-7}\\ \\text{H/m}$ and $\\varepsilon_0 = 8.854 \\times 10^{-12}\\ \\text{F/m}$:

(a) Show from the units alone that $1/\\sqrt{\\mu_0\\varepsilon_0}$ is a speed, and compute it.

(b) Weber and Kohlrausch obtained about $3.107 \\times 10^8$ m/s in 1856. Fizeau's optical measurement of 1849 gave about $3.13 \\times 10^8$ m/s. Discuss how strong the evidence for a link between light and electromagnetism really was in 1856, and what made Maxwell's argument convincing rather than a numerical coincidence.`,
      solution: `**(a) Units.**

The henry is a volt-second per ampere, so $\\mu_0$ has units of $\\text{V}\\cdot\\text{s}/(\\text{A}\\cdot\\text{m})$. The farad is a coulomb per volt, and a coulomb is an ampere-second, so $\\varepsilon_0$ has units of $\\text{A}\\cdot\\text{s}/(\\text{V}\\cdot\\text{m})$.

$$\\mu_0\\varepsilon_0: \\quad \\frac{\\text{V}\\cdot\\text{s}}{\\text{A}\\cdot\\text{m}} \\times \\frac{\\text{A}\\cdot\\text{s}}{\\text{V}\\cdot\\text{m}} = \\frac{\\text{s}^2}{\\text{m}^2}$$

so $1/\\sqrt{\\mu_0\\varepsilon_0}$ has units of m/s. It is a speed, and the electrical units cancel completely, which is itself a remarkable statement: two constants from apparently unrelated domains combine to give a pure kinematic quantity.

**Value:**

$$\\mu_0\\varepsilon_0 = 4\\pi \\times 10^{-7} \\times 8.854 \\times 10^{-12} = 1.1127 \\times 10^{-17}\\ \\text{s}^2/\\text{m}^2$$

$$c = \\frac{1}{\\sqrt{1.1127 \\times 10^{-17}}} = 2.998 \\times 10^8\\ \\text{m/s}$$

**(b) How strong was the evidence?**

Taken alone, in 1856, not very strong. Two numbers agreed to within about 1 %, and each was uncertain by a few per cent. Coincidences of that order happen; the history of physics contains several that turned out to mean nothing. A sceptic would have been entirely reasonable.

What made it compelling was not the agreement of the numbers but **three things Maxwell added**.

1. *A mechanism that predicted the number, rather than merely noting it.* Maxwell's equations, with the displacement current term he introduced, imply a wave equation whose propagation speed is $1/\\sqrt{\\mu_0\\varepsilon_0}$. The agreement is no longer a coincidence to be noticed; it is a prediction derived from the structure of the theory.

2. *Further consequences that could be checked independently.* The theory predicted that light is a transverse wave, consistent with known polarisation; that the refractive index of a transparent medium should relate to its dielectric properties; and that electromagnetic waves of other wavelengths should exist and could be generated electrically. Each of these is testable separately, and a coincidence does not make further predictions.

3. *The decisive test.* In 1887 Heinrich Hertz generated electromagnetic waves with a spark-gap oscillator, detected them across a room, and showed they could be reflected, refracted and polarised like light, with a measured speed consistent with $c$. That is the point at which the link moved from persuasive to established.

**The general lesson.** A numerical agreement is evidence only to the extent that it is *predicted* by a theory that also makes other, independently checkable predictions. This is precisely the standard to apply to a modern result — including a diagnostic model that reports 98 % accuracy. The number alone means little. What matters is whether the model explains *why* it should work, and whether it continues to work on cases it was not built to fit.`,
      answer: `(a) The electrical units cancel to s²/m², giving $c = 2.998 \\times 10^8$ m/s. (b) The 1856 agreement alone was suggestive but weak; it became compelling because Maxwell's theory derived the number from its structure, made further independent predictions, and was confirmed directly by Hertz in 1887.`,
    },
  ],
}
