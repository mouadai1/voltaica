import type { WrittenLesson } from './index'

export const em08: WrittenLesson = {
  id: 'em-08',
  story: 'In a darkened Karlsruhe lecture room in 1887, a spark jumped across a tiny gap in a loop of wire that was connected to nothing \u2014 driven by another spark a few metres away. Hertz had made Maxwell\u2019s waves, and the same physics, it turned out, carries every watt from the power station to your kettle.',
  sections: [
    {
      stage: 'history',
      title: 'Hertz, Poynting and Marconi',
      blocks: [
        { kind: 'prose', text: `Maxwell died in 1879 without seeing his waves confirmed. Between 1886 and 1888, Heinrich Hertz at Karlsruhe built a spark-gap oscillator \u2014 an induction coil driving a gap between two conductors \u2014 and detected its radiation with a loop of wire with a tiny gap of its own, in which faint sparks appeared. He measured standing waves reflected from a metal wall, found their wavelength, and computed their speed: comparable to the speed of light. He showed the waves could be reflected, refracted and polarised, exactly like light. Asked about applications, he is reported to have said he saw none.

Meanwhile, in 1884, John Henry Poynting in Birmingham showed from Maxwell's equations that electromagnetic energy flows through space with a power density given by the cross product of the electric and magnetic fields \u2014 and drew the startling conclusion that the energy delivered by a circuit flows not through the wires, but through the space around them.

Within a decade, Guglielmo Marconi had turned Hertz's waves into wireless telegraphy, crossing the Atlantic in 1901. Radio, radar, television, mobile phones, Wi-Fi and satellite links followed.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why an electrical engineer needs waves',
      blocks: [
        { kind: 'prose', text: `Communication engineers obviously do. But power engineers need them too:

- **Energy flow.** Understanding where energy actually flows explains cable screens, return paths, the role of insulation and why the load receives power through a field, not a stream of electrons ([[phys-09|drift velocity]]).
- **Surges.** Lightning strikes and switching operations launch travelling waves along lines and cables at nearly the speed of light. Insulation coordination and surge arrester placement depend on how those waves travel and reflect.
- **Fast power electronics.** Steep switching edges radiate and reflect; EMC design is applied wave theory.
- **Fault location.** Travelling-wave fault locators time the arrival of fault-generated waves at the line ends to locate faults to within a tower span.
- **Exposure.** Radio-frequency exposure limits are written in terms of field strength and power density.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Fields that sustain each other',
      blocks: [
        { kind: 'prose', text: `A changing electric field creates a magnetic field ([[em-07|Ampère\u2013Maxwell]]); a changing magnetic field creates an electric field ([[em-04|Faraday]]). In empty space, each can generate the other indefinitely: a self-sustaining disturbance that travels away from its source. That is an electromagnetic wave.

In a plane wave far from its source:

- $\\vec{E}$ and $\\vec{B}$ are perpendicular to each other and to the direction of travel (the wave is **transverse**);
- they oscillate in phase;
- their magnitudes are locked in a fixed ratio, $E = cB$, or $E/H = \\eta_0 \\approx 377\\ \\Omega$ \u2014 the **impedance of free space**;
- the wave travels at $c = 1/\\sqrt{\\mu_0\\varepsilon_0}$ in vacuum, and at $c/\\sqrt{\\varepsilon_r\\mu_r}$ in a material.

Frequency and wavelength are related by $c = f\\lambda$. The whole electromagnetic spectrum \u2014 power-frequency fields (6000 km), radio (metres), microwaves (centimetres), infrared, visible light (half a micrometre), X-rays \u2014 is one phenomenon at different scales.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Energy flows around the wire, not inside it',
      blocks: [
        { kind: 'prose', text: `Consider a battery connected to a resistor by two long wires. The electric field points from the positive wire to the negative one through the space between them; the magnetic field circles each wire. Their cross product \u2014 the Poynting vector \u2014 points along the wires, from battery to load, **in the space between the conductors**. The wires guide the energy; they do not carry it.

At the resistor, the field geometry changes: the Poynting vector points *into* the resistor's surface from all sides, and that inflow equals exactly the $I^2R$ dissipated inside. At the battery, it points out.

This sounds like a curiosity, but it explains engineering facts. A coaxial cable carries all its energy in the dielectric between the core and the screen \u2014 which is why that dielectric must be designed for the field, and why the screen must be continuous. A transformer transfers energy from primary to secondary through the field in the space between the windings. And the electrons themselves, drifting at a fraction of a millimetre per second, are plainly not what carries the energy at nearly the speed of light.` },
        { kind: 'callout', tone: 'units', title: 'Two impedances called Z\u2080', text: `The **impedance of free space**, $\\eta_0 = \\sqrt{\\mu_0/\\varepsilon_0} \\approx 377\\ \\Omega$, is the ratio $E/H$ in a plane wave. The **characteristic (surge) impedance** of a line, $Z_0 = \\sqrt{L/C}$ per unit length, is the ratio $V/I$ of a wave travelling along it \u2014 typically 50\u201375 \u03a9 for coax, 300\u2013400 \u03a9 for an overhead line, 20\u201360 \u03a9 for a power cable. Both are wave impedances, not resistances: no energy is dissipated by them, only carried.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Waves on lines',
      blocks: [
        { kind: 'prose', text: `A pair of conductors \u2014 a coaxial cable, an overhead line above ground, two PCB traces \u2014 guides a wave in which the voltage between the conductors and the current along them travel together. The line's inductance and capacitance per metre set its speed, $v = 1/\\sqrt{LC}$, and its surge impedance, $Z_0 = \\sqrt{L/C}$. For an overhead line in air, $v \\approx c$; for a cable with a dielectric, $v \\approx c/\\sqrt{\\varepsilon_r}$, typically half to two-thirds of $c$.

**Reflections.** When a wave reaches a point where the impedance changes \u2014 the end of a line, a transformer, a junction with a cable \u2014 part of it is reflected. The reflection coefficient is $\\Gamma = (Z_L - Z_0)/(Z_L + Z_0)$:

- an open end ($Z_L = \\infty$): $\\Gamma = +1$, the voltage doubles;
- a short ($Z_L = 0$): $\\Gamma = -1$, the voltage reverses;
- a matched load ($Z_L = Z_0$): no reflection, all energy absorbed.

This is why the transformer at the end of a line, which looks like a near-open circuit to a fast surge, can see up to twice the incoming surge voltage, and why arresters are placed as close to it as possible.

**Radiation.** Accelerating charges radiate. An antenna is a conductor arranged so that its currents radiate efficiently \u2014 dimensions comparable to the wavelength. At 50 Hz, radiation from power lines is utterly negligible: their dimensions are a tiny fraction of the wavelength.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Wave relations',
      blocks: [
        { kind: 'equation',
          tex: 'c = f\\lambda = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}}, \\qquad \\frac{E}{H} = \\eta_0 = \\sqrt{\\frac{\\mu_0}{\\varepsilon_0}} \\approx 377\\ \\Omega',
          name: 'Plane wave in free space',
          meaning: `Speed, wavelength\u2013frequency relation, and the fixed ratio of electric to magnetic field strengths. Any plane wave in vacuum has $E = 377H$.`,
          symbols: [
            { sym: '\\lambda', desc: 'wavelength', unit: 'm' },
            { sym: '\\eta_0', desc: 'impedance of free space', unit: '\u03a9' },
          ] },
        { kind: 'equation',
          tex: '\\vec{S} = \\vec{E}\\times\\vec{H}, \\qquad \\bar S = \\frac{E_{\\text{rms}}^2}{\\eta_0}',
          name: 'The Poynting vector',
          meaning: `Electromagnetic power flowing per square metre, in the direction of $\\vec{E}\\times\\vec{H}$. For a plane wave, its average is the RMS electric field squared over 377 \u03a9.`,
          symbols: [{ sym: '\\vec{S}', desc: 'power density', unit: 'W/m\u00b2' }] },
        { kind: 'derivation',
          title: 'Poynting\u2019s theorem for a resistor',
          steps: [
            { tex: 'E = \\frac{V}{\\ell}, \\qquad H = \\frac{I}{2\\pi a}', why: 'At the surface of a cylindrical resistor of length $\\ell$ and radius $a$: the electric field along it, and the magnetic field around it (Ampère).' },
            { tex: 'S = EH = \\frac{VI}{2\\pi a\\ell}, \\ \\text{pointing inward}', why: '$\\vec{E}$ is along the axis and $\\vec{H}$ circles it, so $\\vec{E}\\times\\vec{H}$ points radially into the resistor.' },
            { tex: 'P = S \\times 2\\pi a\\ell = VI', why: 'Multiply by the surface area: the power flowing in through the surface is exactly $VI = I^2R$.' },
          ],
          result: `The energy dissipated in a resistor enters through its sides from the surrounding field. The same accounting, applied everywhere, is Poynting's theorem: electromagnetic energy is conserved, flowing through space at $\\vec{E}\\times\\vec{H}$.` },
        { kind: 'equation',
          tex: 'v = \\frac{1}{\\sqrt{LC}}, \\qquad Z_0 = \\sqrt{\\frac{L}{C}}, \\qquad \\Gamma = \\frac{Z_L - Z_0}{Z_L + Z_0}',
          name: 'Transmission-line waves',
          meaning: `Speed and surge impedance of a lossless line from its inductance and capacitance per metre, and the reflection coefficient at a termination.`,
          symbols: [
            { sym: 'Z_0', desc: 'surge (characteristic) impedance', unit: '\u03a9' },
            { sym: '\\Gamma', desc: 'voltage reflection coefficient', unit: '\u2014' },
          ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'The fields in sunlight',
      blocks: [
        { kind: 'example',
          title: 'How strong are the fields of sunlight?',
          given: `Above the atmosphere, sunlight delivers about 1361 W/m\u00b2.`,
          find: `The RMS electric and magnetic fields of an equivalent plane wave.`,
          steps: [
            { text: `**Electric field:**`, tex: 'E_{\\text{rms}} = \\sqrt{\\bar S\\,\\eta_0} = \\sqrt{1361\\times376.7} = 716\\ \\mathrm{V/m}' },
            { text: `**Magnetic field:**`, tex: 'H = \\frac{E}{\\eta_0} = 1.90\\ \\mathrm{A/m}, \\quad B = \\mu_0 H = 2.39\\ \\mu\\mathrm{T}' },
          ],
          answer: `About 716 V/m and 2.4 \u00b5T (RMS equivalents) \u2014 a sizeable electric field, a magnetic field one-twentieth of the Earth\u2019s, together carrying 1.36 kW through every square metre.`,
          check: `Sunlight is not a single-frequency plane wave but a broad spectrum of incoherent waves; these are effective values. The point stands: a modest electric field and a tiny magnetic field, together, carry a lot of power, because they travel at $c$.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Waves in electrical engineering',
      blocks: [
        { kind: 'prose', text: `**Communications:** radio, mobile networks, Wi-Fi, satellite links, radar \u2014 and the power-line carrier and microwave links used for protection signalling between substations.

**Travelling-wave protection and fault location:** fault-generated surges are time-stamped at both ends of a line; the arrival-time difference times the propagation speed locates the fault, often to within a few hundred metres.

**Insulation coordination:** lightning and switching surges are analysed with travelling-wave methods (electromagnetic transient programs) to place surge arresters and choose insulation levels.

**Time-domain reflectometry (TDR):** a pulse sent into a cable reflects from faults, joints and open ends; the echo's delay and sign locate and characterise them. Standard for cable fault finding.

**Microwave heating, RFID, wireless charging, medical imaging** \u2014 all applications of Maxwell's waves.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Surges, reflections and exposure',
      blocks: [
        { kind: 'prose', text: `**Place arresters close.** A surge arriving at a transformer (a near-open circuit to fast waves) can double. The voltage at the transformer exceeds the arrester's clamping voltage by an amount proportional to the separation distance and the steepness of the surge; arresters are mounted as close to the protected equipment as possible.

**Cable\u2013line junctions.** A surge passing from an overhead line ($Z_0 \\approx 400\\ \\Omega$) into a cable ($Z_0 \\approx 40\\ \\Omega$) is partly reflected with negative sign and transmitted reduced; but at the cable's far end it may reflect positively. Arresters are often fitted at both ends of cable sections.

**Terminate fast signals.** Communication buses (RS-485, CAN, Ethernet) use terminating resistors equal to the line's impedance to suppress reflections.

**RF exposure.** Limits (ICNIRP 2020 for 100 kHz\u2013300 GHz) are expressed as power density or field strength. Near antennas, compliance distances are calculated from the transmitter power and antenna gain.

**Shielding at high frequency** works well with thin metal (skin depth is micrometres) as long as apertures and seams are small compared with the wavelength ([[phys-06|shielding]]).` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Approximations in the wave picture',
      blocks: [
        { kind: 'prose', text: `**Plane waves are idealisations.** Near a source (within about a wavelength) the fields have reactive near-field components; $E/H$ is not 377 \u03a9 and power density formulas do not apply simply. Power-frequency fields near lines are entirely near-field.

**Lossy lines.** Real lines have resistance and dielectric loss; waves attenuate and their fronts become less steep as they travel (higher frequencies are attenuated more). Corona on overhead lines further distorts lightning surges.

**Frequency-dependent parameters.** Line inductance and resistance vary with frequency (skin effect in conductors and earth return), which accurate transient models include.

**Quantum effects.** At very high frequencies and low intensities, light shows its photon nature, which classical waves do not describe \u2014 the basis of photovoltaics ([[ren-01|PV cell physics]]).` },
      ],
    },
  ],

  quiz: [
    {
      id: 'e8q1', type: 'numeric',
      prompt: `What is the free-space wavelength at 2.4 GHz, in centimetres?`,
      answer: 12.5, unit: 'cm', tolerance: 0.01,
      solution: `$\\lambda = c/f = 3\\times10^{8}/2.4\\times10^{9} = 0.125$ m = 12.5 cm. Wi-Fi antennas are a few centimetres long \u2014 a quarter wavelength.`,
      hint: `$\\lambda = c/f$.`,
    },
    {
      id: 'e8q2', type: 'mcq',
      prompt: `In a DC circuit of a battery and a resistor, where does the energy flow from battery to resistor?`,
      choices: [
        { text: `Inside the copper wires, carried by the electrons`, why: 'The electrons drift slowly; the energy flow is in the field.' },
        { text: `Through the space around and between the wires, as given by the Poynting vector`, correct: true, why: 'Correct.' },
        { text: `Through the insulation only, by conduction`, why: 'It flows through the field, not by electrical conduction.' },
        { text: `Nowhere; energy is created in the resistor`, why: 'Energy is conserved and flows from the battery.' },
      ],
      solution: `The electric field between the wires and the magnetic field around them combine to give $\\vec{E}\\times\\vec{H}$ pointing from battery to resistor in the space around the conductors. At the resistor, the flow enters through its surface and equals $I^2R$. The wires guide the energy; the field carries it.`,
    },
    {
      id: 'e8q3', type: 'mcq',
      prompt: `A voltage surge reaches the open end of a line. What is the voltage at the open end?`,
      choices: [
        { text: `Zero`, why: 'That is a short-circuited end.' },
        { text: `Twice the incident surge`, correct: true, why: 'Correct. $\\Gamma = +1$, incident plus reflected.' },
        { text: `The same as the incident surge`, why: 'That is a matched termination.' },
        { text: `Half the incident surge`, why: 'No.' },
      ],
      solution: `At an open end, the current must be zero, so the reflected current cancels the incident current; the reflected voltage equals the incident voltage and adds to it. The voltage doubles. Transformers and open breakers look nearly open to fast surges, which is why they need surge arresters close by.`,
    },
    {
      id: 'e8q4', type: 'mcq',
      prompt: `A plane wave has an RMS electric field of 61.4 V/m. What is its power density?`,
      choices: [
        { text: `About 10 W/m\u00b2`, correct: true, why: 'Correct. $61.4^2/377 = 10.0$ W/m\u00b2.' },
        { text: `About 0.16 W/m\u00b2`, why: 'That divides $E$ by 377 without squaring.' },
        { text: `About 3770 W/m\u00b2`, why: 'Check the arithmetic.' },
        { text: `It cannot be found without the magnetic field`, why: 'In a plane wave, $H = E/377$, so $E$ alone suffices.' },
      ],
      solution: `$\\bar S = E_{\\text{rms}}^2/\\eta_0 = 3770/377 = 10$ W/m\u00b2 \u2014 the ICNIRP general-public reference level for frequencies above about 2 GHz is of this order. Measuring one field component is enough in the far field because the other is locked to it.`,
    },
    {
      id: 'e8q5', type: 'mcq',
      prompt: `How does a travelling-wave fault locator determine the distance to a fault on a 200 km line?`,
      choices: [
        { text: `By measuring the fault current magnitude`, why: 'That is affected by fault resistance and source strength.' },
        { text: `By measuring the arrival times of the fault-generated wavefront at both line ends and using the known propagation speed`, correct: true, why: 'Correct.' },
        { text: `By measuring the impedance at 50 Hz`, why: 'That is distance protection, a different method.' },
        { text: `By sending a pulse and waiting for a reply from the fault`, why: 'That is TDR, used offline on cables; online locators use fault-generated waves.' },
      ],
      solution: `A fault launches surges in both directions at nearly the speed of light. With GPS-synchronised clocks at both ends, the difference in arrival times gives the position: $x = \\tfrac12(\\ell + v\\Delta t)$ from one end. A timing accuracy of 1 \u00b5s corresponds to about 150 m. The method is largely immune to fault resistance and load.`,
    },
  ],

  problems: [
    {
      id: 'e8p1', level: 1,
      statement: `A 1 kW transmitter radiates equally in all directions. Find the power density and RMS electric field at 100 m and at 1 km.`,
      solution: `$\\bar S = P/(4\\pi r^2)$.

At 100 m: $1000/(4\\pi \\times 10^4) = 7.96$ mW/m\u00b2; $E = \\sqrt{7.96\\times10^{-3} \\times 377} = 1.73$ V/m.

At 1 km: a hundredth of the power density, $79.6\\ \\mu$W/m\u00b2; $E = 0.173$ V/m.

Field strength falls as $1/r$, power density as $1/r^2$. Real antennas concentrate power in some directions (gain), raising the field in the main beam accordingly.`,
      answer: `100 m: 8.0 mW/m\u00b2, 1.73 V/m. 1 km: 80 \u00b5W/m\u00b2, 0.17 V/m.`,
    },
    {
      id: 'e8p2', level: 2,
      statement: `A coaxial cable has inductance 250 nH/m and capacitance 100 pF/m. Find its propagation speed, surge impedance and the delay over 30 m. A step travels down it into an unterminated end: describe the voltage at the far end and at the source, if the source has a 50 \u03a9 internal resistance.`,
      solution: `$v = 1/\\sqrt{2.5\\times10^{-7} \\times 10^{-10}} = 1/\\sqrt{2.5\\times10^{-17}} = 2.0\\times10^{8}$ m/s (two-thirds of $c$; dielectric $\\varepsilon_r \\approx 2.25$).

$Z_0 = \\sqrt{2.5\\times10^{-7}/10^{-10}} = 50\\ \\Omega$.

Delay over 30 m: $30/2\\times10^{8} = 150$ ns.

**Step behaviour.** A source step of $V_s$ behind 50 \u03a9 sees the line's 50 \u03a9: it launches $V_s/2$ down the line. At the open far end, $\\Gamma = +1$: the voltage there jumps to $V_s$ at $t = 150$ ns. The reflection travels back and reaches the source at 300 ns, raising the source-end voltage from $V_s/2$ to $V_s$; the source is matched, so there is no further reflection. Steady state is reached in one round trip.

This is exactly how a TDR instrument reads a cable: a step at the source, a delayed rise (open end) or fall (short) whose timing gives the distance to the discontinuity.`,
      answer: `$v = 2.0\\times10^8$ m/s, $Z_0 = 50\\ \\Omega$, 150 ns delay. The far end jumps to $V_s$ at 150 ns; the source end sits at $V_s/2$ until the reflection returns at 300 ns, then rises to $V_s$.`,
    },
    {
      id: 'e8p3', level: 3,
      statement: `An overhead line conductor has $L = 1.3\\ \\mu$H/m and $C = 8.5$ pF/m. A 20 kA lightning stroke hits it directly.

Find the surge impedance and speed, and the surge voltage on the conductor. Compare it with a basic insulation level (BIL) of 650 kV. Explain how shield wires and surge arresters protect the line and the substation, and why the transformer is especially exposed.`,
      solution: `**Surge parameters.**

$$Z_0 = \\sqrt{\\frac{1.3\\times10^{-6}}{8.5\\times10^{-12}}} = 391\\ \\Omega, \\qquad v = \\frac{1}{\\sqrt{1.3\\times10^{-6} \\times 8.5\\times10^{-12}}} = 3.0\\times10^{8}\\ \\text{m/s}$$

**Surge voltage.** The stroke current divides, half travelling each way along the conductor, each half seeing $Z_0$. So the conductor's voltage rises to

$$V = \\frac{I}{2}Z_0 = 10\\,000 \\times 391 = 3.9\\ \\text{MV}$$

Six times the 650 kV BIL. The insulator strings flash over to the tower almost immediately; the line trips, and the fault arc must be cleared (often successfully reclosed).

**Shield wires.** Earthed conductors strung above the phases intercept strokes. The stroke current then flows into the shield wire and down the towers to earth. The danger becomes **back-flashover**: if the tower footing resistance is high, the tower top rises to (stroke current) \u00d7 (tower impedance and footing resistance), possibly exceeding the insulation strength from tower to phase. Low footing resistance (often aimed at tens of ohms or less) is the defence.

**Surge arresters.** Metal-oxide arresters conduct heavily above a threshold, clamping voltage. At substations, they limit the surges arriving from the line to well below equipment BIL.

**Why the transformer is especially exposed.** To a fast front, a transformer winding looks nearly like an open circuit (its capacitance is small compared with the time scale and its inductance large), so the incoming surge reflects with $\\Gamma \\approx +1$ and the voltage at the terminals approaches double. Moreover, the voltage at the transformer exceeds the arrester's clamping level by roughly $2S\\,d/v$ (twice the front steepness $S$ times the travel time over the separation $d$): at 1000 kV/\u00b5s and 10 m separation, that is about 67 kV extra. Hence arresters sit at the transformer terminals, leads are short, and transformer insulation has margins above the arrester protective level.

**System view.** Insulation coordination chooses equipment insulation levels and arrester ratings together, using EMT simulations of credible strokes and switching events \u2014 wave physics turned into a specification.`,
      answer: `$Z_0 \\approx 391\\ \\Omega$, $v \\approx 3\\times10^8$ m/s; a direct 20 kA stroke raises the conductor to ~3.9 MV, six times the 650 kV BIL \u2014 flashover. Shield wires intercept strokes (low footing resistance prevents back-flashover); arresters clamp surges. Transformers look nearly open to fast fronts, so voltages approach doubling and grow with arrester distance: arresters go at the terminals.`,
    },
  ],
}
