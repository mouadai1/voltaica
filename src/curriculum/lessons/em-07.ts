import type { WrittenLesson } from './index'

export const em07: WrittenLesson = {
  id: 'em-07',
  story: 'Everything in the last two schools \u2014 Coulomb, Gauss, Ampère, Faraday \u2014 can be written as four short equations. Writing them down together in the 1860s, Maxwell found one of them inconsistent, fixed it with a single new term, and out of the corrected set fell a prediction: light is an electromagnetic wave.',
  sections: [
    {
      stage: 'history',
      title: 'Maxwell\u2019s synthesis',
      blocks: [
        { kind: 'prose', text: `By 1860 the laws of electricity and magnetism had been found piece by piece: Coulomb's force, Gauss's flux law, Ampère's law for currents, Faraday's induction. James Clerk Maxwell, then at King's College London, set out to express Faraday's picture of fields in mathematics.

In "On Physical Lines of Force" (1861\u201362) he built a mechanical model of the ether and, to make it consistent, introduced a new quantity: a **displacement current**, produced by a changing electric field, that creates a magnetic field just as a conduction current does. Calculating the speed of transverse waves in his model, he found it agreed with the measured speed of light to within experimental error, and wrote that light consists of transverse undulations of the same medium that causes electric and magnetic phenomena.

"A Dynamical Theory of the Electromagnetic Field" (1865) dropped the mechanical model and gave the field equations directly; the *Treatise* of 1873 developed them fully. Maxwell's original formulation had some twenty equations in components. Oliver Heaviside and, independently, Josiah Willard Gibbs recast them in vector notation in the 1880s as the four equations used today. Heinrich Hertz confirmed the predicted waves experimentally in 1887\u201388 ([[em-08|electromagnetic waves]]).` },
      ],
    },
    {
      stage: 'need',
      title: 'Why put it all together',
      blocks: [
        { kind: 'prose', text: `Each law so far was found under restricted conditions: static charges, steady currents, slowly changing fields. Combining them reveals whether they are consistent \u2014 and they were not. Ampère's law, as stated, contradicts the conservation of charge whenever charge accumulates somewhere, as on a capacitor plate.

The corrected set is complete. With the Lorentz force, it describes every classical electromagnetic phenomenon: circuits, machines, transformers, antennas, light, radio, radar, optical fibres and the propagation of a voltage step along a cable. For engineers it also explains when the simpler tools \u2014 circuit theory, magnetic circuits, quasi-static fields \u2014 are valid, and when they are not.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'The missing term',
      blocks: [
        { kind: 'prose', text: `Charge a capacitor through a wire. Draw a loop around the wire and apply Ampère's law: the circulation of $\\vec{B}$ equals $\\mu_0 I$. Now stretch the surface bounded by that loop so that it passes between the capacitor plates instead of cutting the wire. No conduction current crosses this surface. Ampère's law, applied to the same loop, now says the circulation is zero. Both cannot be true.

Maxwell's resolution: between the plates the electric field is changing as charge accumulates. If a changing electric flux contributes to the circulation of $\\vec{B}$ exactly as a current does, the two surfaces agree. The required term, $\\varepsilon_0\\,\\dd\\Phi_E/\\dd t$, is the **displacement current**. Between the plates it equals the conduction current in the wire, so "current" is continuous all the way round the circuit, partly as moving charge and partly as changing field.

With that term, Ampère's law becomes consistent with charge conservation ([[phys-02|the continuity equation]]). And with it, the equations become symmetric: a changing magnetic field makes an electric field (Faraday), and a changing electric field makes a magnetic field (Maxwell). Each can sustain the other, travelling through empty space \u2014 a wave.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Four sentences',
      blocks: [
        { kind: 'prose', text: `Read in words, the four equations are:

1. **Gauss's law** ([[phys-06|lesson]]): electric field lines start and end on charges. The electric flux out of a closed surface is proportional to the charge inside.
2. **Gauss's law for magnetism**: magnetic field lines never start or end. The magnetic flux out of any closed surface is zero \u2014 there are no magnetic charges.
3. **Faraday's law** ([[em-04|lesson]]): a changing magnetic flux through a loop produces an electric field circulating around it.
4. **Ampère\u2013Maxwell law** ([[em-02|lesson]]): an electric current, or a changing electric flux, produces a magnetic field circulating around it.

The first two say where fields come from. The second two say how they curl around changes. Each has an integral form (about surfaces and loops, which is how they were discovered) and a differential form (about each point in space, which is how they are used in field solvers and wave theory).` },
        { kind: 'callout', tone: 'intuition', title: 'Divergence and curl, in plain words', text: `The **divergence** of a field at a point measures how much it spreads out from there \u2014 a source or a sink. The **curl** measures how much it swirls around there. Maxwell\u2019s equations say: electric fields diverge from charges and curl around changing magnetic fields; magnetic fields never diverge, and curl around currents and changing electric fields. That is the whole of electromagnetism in two pictures.` },
      ],
    },
    {
      stage: 'physics',
      title: 'What the equations contain',
      blocks: [
        { kind: 'prose', text: `**Charge conservation.** Take the divergence of the Ampère\u2013Maxwell law: the divergence of a curl is always zero, so the divergence of the current must balance the rate of change of $\\varepsilon_0\\nabla\\cdot\\vec{E}$, which by Gauss's law is the rate of change of charge density. Charge conservation is built in.

**Waves.** In empty space, with no charges or currents, taking the curl of Faraday's law and substituting the Ampère\u2013Maxwell law gives a wave equation for $\\vec{E}$ (and similarly for $\\vec{B}$), with speed $1/\\sqrt{\\mu_0\\varepsilon_0} = 2.998\\times10^{8}$ m/s. Two constants measured in benchtop experiments on capacitors and coils predict the speed of light.

**Energy flow.** The equations imply that electromagnetic energy flows through space with power density $\\vec{S} = \\vec{E}\\times\\vec{H}$, the Poynting vector (1884). In a circuit, energy does not travel inside the wires: it flows through the space around them, guided by them, into the load ([[em-08|electromagnetic waves]]).

**Circuit theory as a limit.** When a circuit is small compared with the wavelength at its frequencies, the displacement current outside capacitors and the propagation delay are negligible. Then Faraday's law reduces to KVL (with inductors as lumped elements), Ampère\u2013Maxwell to KCL (with capacitors lumped), and fields can be replaced by voltages and currents. That is the **quasi-static** approximation behind all of School II.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Maxwell\u2019s equations',
      blocks: [
        { kind: 'equation',
          tex: '\\oint_S \\vec{E}\\cdot\\dd\\vec{A} = \\frac{Q_{\\text{enc}}}{\\varepsilon_0} \\qquad \\nabla\\cdot\\vec{E} = \\frac{\\rho}{\\varepsilon_0}',
          name: 'Gauss\u2019s law',
          meaning: `Electric flux out of a closed surface equals the enclosed charge over $\\varepsilon_0$. Charges are the sources and sinks of the electric field.`,
          symbols: [{ sym: '\\rho', desc: 'charge density', unit: 'C/m\u00b3' }] },
        { kind: 'equation',
          tex: '\\oint_S \\vec{B}\\cdot\\dd\\vec{A} = 0 \\qquad \\nabla\\cdot\\vec{B} = 0',
          name: 'Gauss\u2019s law for magnetism',
          meaning: `Net magnetic flux out of any closed surface is zero: field lines are closed loops and there are no magnetic monopoles.`,
          symbols: [] },
        { kind: 'equation',
          tex: '\\oint_C \\vec{E}\\cdot\\dd\\vec{l} = -\\frac{\\dd\\Phi_B}{\\dd t} \\qquad \\nabla\\times\\vec{E} = -\\frac{\\partial\\vec{B}}{\\partial t}',
          name: 'Faraday\u2019s law',
          meaning: `The circulation of $\\vec{E}$ round a loop equals minus the rate of change of magnetic flux through it. When nothing changes, the electric field is conservative and potential is well defined.`,
          symbols: [{ sym: '\\Phi_B', desc: 'magnetic flux', unit: 'Wb' }] },
        { kind: 'equation',
          tex: '\\oint_C \\vec{B}\\cdot\\dd\\vec{l} = \\mu_0\\left(I_{\\text{enc}} + \\varepsilon_0\\frac{\\dd\\Phi_E}{\\dd t}\\right) \\qquad \\nabla\\times\\vec{B} = \\mu_0\\vec{J} + \\mu_0\\varepsilon_0\\frac{\\partial\\vec{E}}{\\partial t}',
          name: 'Ampère\u2013Maxwell law',
          meaning: `The circulation of $\\vec{B}$ equals $\\mu_0$ times the conduction current plus the displacement current through the loop. Maxwell\u2019s term $\\varepsilon_0\\,\\dd\\Phi_E/\\dd t$ makes the law consistent with charge conservation and makes electromagnetic waves possible.`,
          symbols: [
            { sym: '\\vec{J}', desc: 'current density', unit: 'A/m\u00b2' },
            { sym: '\\Phi_E', desc: 'electric flux', unit: 'V\u00b7m' },
          ] },
        { kind: 'derivation',
          title: 'The wave equation and the speed of light',
          steps: [
            { tex: '\\nabla\\times(\\nabla\\times\\vec{E}) = -\\frac{\\partial}{\\partial t}\\nabla\\times\\vec{B}', why: 'Take the curl of Faraday\u2019s law in empty space.' },
            { tex: '\\nabla(\\nabla\\cdot\\vec{E}) - \\nabla^2\\vec{E} = -\\mu_0\\varepsilon_0\\frac{\\partial^2\\vec{E}}{\\partial t^2}', why: 'Use the vector identity for the curl of a curl on the left, and substitute the Ampère\u2013Maxwell law with $\\vec{J} = 0$ on the right.' },
            { tex: '\\nabla^2\\vec{E} = \\mu_0\\varepsilon_0\\frac{\\partial^2\\vec{E}}{\\partial t^2}', why: 'In empty space $\\nabla\\cdot\\vec{E} = 0$ by Gauss\u2019s law. What remains is the wave equation.' },
            { tex: 'c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = 2.998\\times10^{8}\\ \\mathrm{m/s}', why: 'The wave equation\u2019s speed is the inverse square root of the coefficient.' },
          ],
          result: `Without the displacement current the second step would have no time derivative on the right, and there would be no wave. One added term turned electricity, magnetism and optics into one subject.` },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Displacement current in a real capacitor',
      blocks: [
        { kind: 'example',
          title: 'A 10 \u00b5F capacitor on the mains',
          given: `A 10 \u00b5F parallel-plate-equivalent capacitor across 230 V, 50 Hz.`,
          find: `The conduction current in its leads and the displacement current between its plates.`,
          steps: [
            { text: `**Conduction current** (RMS):`, tex: 'I = \\omega CV = 314.2\\times10^{-5}\\times230 = 0.723\\ \\mathrm{A}' },
            { text: `**Electric flux between the plates.** For a parallel-plate capacitor, $E = \\sigma/\\varepsilon$ and $\\Phi_E = EA = Q/\\varepsilon$, so`, tex: '\\varepsilon\\frac{\\dd\\Phi_E}{\\dd t} = \\frac{\\dd Q}{\\dd t} = I' },
          ],
          answer: `0.72 A flows in the leads, and exactly 0.72 A of displacement current "flows" between the plates. The magnetic field around the capacitor\u2019s gap is the same as around its leads.`,
          check: `Inside a dielectric, the displacement current uses $\\varepsilon = \\varepsilon_r\\varepsilon_0$, and part of it is the actual motion of bound charges as the dielectric polarises. In vacuum, it is purely a changing field \u2014 and still produces a magnetic field.` },
      ],
    },
    {
      stage: 'applications',
      title: 'What the full equations are needed for',
      blocks: [
        { kind: 'prose', text: `**Antennas and radio.** Radiation exists only because of the displacement current. Every wireless system is designed from Maxwell's equations.

**Transmission lines and cables.** Signals and surges travel along lines at finite speed; reflections at impedance discontinuities, travelling-wave fault location, and lightning surge studies all rest on the wave solutions.

**Field solvers.** Finite-element and finite-difference programs solve Maxwell's equations numerically for machines, transformers, insulation systems, antennas and EMC problems.

**Electromagnetic compatibility.** Radiated emissions, coupling between cables and PCB layout rules come from the full equations.

**Optics and photonics.** Optical fibres, lasers, solar cells' light trapping: all Maxwell.

**Power engineering, mostly quasi-static.** At 50 Hz, a 6000 km wavelength makes almost everything quasi-static. The exceptions are long lines and cables, lightning and switching surges, and the fast edges of power electronics, which are why surge arresters, insulation coordination and converter EMC are distinct specialities.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Knowing when circuit theory is enough',
      blocks: [
        { kind: 'prose', text: `**Rule of thumb:** lumped circuit theory is adequate when the largest dimension of the circuit is less than about a tenth of the shortest wavelength of interest (some use a twentieth). At 50 Hz, $\\lambda = 6000$ km. At 1 MHz, 300 m. At 1 GHz, 30 cm.

**Rise time, not repetition rate.** For switching waveforms, what matters is the edge: a 10 ns rise time contains significant energy up to about $0.35/t_r = 35$ MHz, wavelength about 8.6 m, so a few tens of centimetres of wiring is already a transmission line. Inverter-fed motors with long cables see voltage doubling at the motor terminals from reflections, which is why output filters or cable-length limits are specified.

**Use field solvers for fields, circuits for systems.** Compute inductances, capacitances and stress distributions with field tools; then put the extracted parameters into circuit models.

**Follow the energy.** Power flows where $\\vec{E}\\times\\vec{H}$ points. Cables and their screens, busbars and their returns, all shape that flow; poor return paths make energy flow through places it should not, which is the root of most interference problems.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Beyond Maxwell',
      blocks: [
        { kind: 'prose', text: `**Materials.** In matter, the equations are usually written with $\\vec{D}$ and $\\vec{H}$ and constitutive relations ($\\vec{D} = \\varepsilon\\vec{E}$, $\\vec{B} = \\mu\\vec{H}$, $\\vec{J} = \\sigma\\vec{E}$) that summarise complicated, sometimes non-linear, frequency-dependent and anisotropic material behaviour.

**Quantum electrodynamics.** At the level of individual photons and atoms, the classical fields are replaced by a quantum theory. Maxwell's equations emerge as its classical limit and are exact for all engineering purposes.

**Relativity.** Maxwell's equations are already consistent with special relativity \u2014 indeed, they motivated it. Electric and magnetic fields are two parts of a single electromagnetic field whose split depends on the observer.

**Magnetic monopoles.** None has ever been observed; if one were, the second equation would gain a source term.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'e7q1', type: 'numeric',
      prompt: `The voltage across a 1.0 nF capacitor rises at $10^6$ V/s. What displacement current flows between its plates, in milliamperes?`,
      answer: 1.0, unit: 'mA', tolerance: 0.01,
      solution: `$i = C\\,\\dd v/\\dd t = 10^{-9} \\times 10^{6} = 1.0$ mA. The displacement current between the plates equals the conduction current in the leads.`,
      hint: `$i = C\\,\\dd v/\\dd t$.`,
    },
    {
      id: 'e7q2', type: 'mcq',
      prompt: `What inconsistency did the displacement current resolve?`,
      choices: [
        { text: `Coulomb\u2019s law predicted infinite forces`, why: 'Not the issue.' },
        { text: `Ampère\u2019s law gave different answers for different surfaces bounded by the same loop when charge accumulated, violating charge conservation`, correct: true, why: 'Correct.' },
        { text: `Faraday\u2019s law had the wrong sign`, why: 'Lenz had settled the sign.' },
        { text: `Gauss\u2019s law did not hold for moving charges`, why: 'It does hold.' },
      ],
      solution: `For a charging capacitor, a surface cutting the wire encloses current; one passing between the plates encloses none. The original Ampère law gives two different circulations for the same loop. Adding $\\varepsilon_0\\,\\dd\\Phi_E/\\dd t$ makes both surfaces give the same answer and makes the law consistent with the continuity equation.`,
    },
    {
      id: 'e7q3', type: 'mcq',
      prompt: `Which of Maxwell\u2019s equations says there are no magnetic charges?`,
      choices: [
        { text: `Gauss\u2019s law`, why: 'That concerns electric charges.' },
        { text: `Gauss\u2019s law for magnetism, $\\nabla\\cdot\\vec{B} = 0$`, correct: true, why: 'Correct.' },
        { text: `Faraday\u2019s law`, why: 'That concerns induction.' },
        { text: `Ampère\u2013Maxwell law`, why: 'That concerns sources of circulation.' },
      ],
      solution: `Zero divergence means magnetic field lines never begin or end: the net flux out of any closed surface is zero. Every magnet has both poles, and cutting it in half gives two smaller magnets with both poles.`,
    },
    {
      id: 'e7q4', type: 'mcq',
      prompt: `A 400 kV overhead line is 500 km long. Can it be treated as a lumped circuit at 50 Hz?`,
      choices: [
        { text: `Yes, always, at power frequency`, why: 'Its length is a twelfth of the wavelength; distributed effects are significant.' },
        { text: `Only approximately: at 500 km it is about a twelfth of a wavelength, so distributed models (or several π-sections) are needed for accurate voltages`, correct: true, why: 'Correct.' },
        { text: `No, it must be treated as an antenna`, why: 'Radiation is negligible; distributed parameters are what matter.' },
        { text: `It depends only on the voltage`, why: 'It depends on length relative to wavelength.' },
      ],
      solution: `At 50 Hz, $\\lambda \\approx 6000$ km (slightly less on a real line). 500 km is about $\\lambda/12$, beyond the $\\lambda/10$ to $\\lambda/20$ rule of thumb. A single lumped model misses effects such as the Ferranti rise (receiving-end voltage exceeding sending-end voltage on a lightly loaded line). Long lines are modelled with distributed parameters or several π-sections.`,
    },
    {
      id: 'e7q5', type: 'mcq',
      prompt: `What predicted that light is an electromagnetic wave?`,
      choices: [
        { text: `Measuring the speed of radio waves`, why: 'Radio waves were not yet known.' },
        { text: `The speed $1/\\sqrt{\\mu_0\\varepsilon_0}$, computed from constants measured in electrical experiments, matching the measured speed of light`, correct: true, why: 'Correct.' },
        { text: `The photoelectric effect`, why: 'That came later and concerns quanta.' },
        { text: `Faraday\u2019s rotation of polarised light`, why: 'Suggestive, but not the prediction of the speed.' },
      ],
      solution: `Maxwell's equations predict waves travelling at $1/\\sqrt{\\mu_0\\varepsilon_0}$. Using values of the constants obtained from measurements on capacitors and coils (Weber and Kohlrausch's ratio of electrical units, 1856), Maxwell found a speed close to the measured speed of light, and concluded that light is an electromagnetic phenomenon.`,
    },
  ],

  problems: [
    {
      id: 'e7p1', level: 1,
      statement: `Show that the units of $\\varepsilon_0\\,\\dd\\Phi_E/\\dd t$ are amperes, and compute $1/\\sqrt{\\mu_0\\varepsilon_0}$ from $\\mu_0 = 4\\pi\\times10^{-7}$ H/m and $\\varepsilon_0 = 8.854\\times10^{-12}$ F/m.`,
      solution: `**Units.** $\\Phi_E$ is in V\u00b7m (field times area). $\\varepsilon_0$ is in F/m = C/(V\u00b7m). So $\\varepsilon_0\\Phi_E$ is in coulombs, and its time derivative in C/s = A. \u2713

**Speed:** $\\mu_0\\varepsilon_0 = 1.2566\\times10^{-6} \\times 8.854\\times10^{-12} = 1.1127\\times10^{-17}$ s\u00b2/m\u00b2. $1/\\sqrt{\\ } = 1/3.3356\\times10^{-9} = 2.998\\times10^{8}$ m/s.`,
      answer: `$\\varepsilon_0\\Phi_E$ is in coulombs, so its rate is in amperes; $c = 2.998\\times10^{8}$ m/s.`,
    },
    {
      id: 'e7p2', level: 2,
      statement: `A capacitor with circular plates of radius 5.0 cm is charged by a current of 1.0 A. Find the magnetic field at a radius of 5.0 cm from the axis in the gap between the plates, and at 2.5 cm. Compare with the field at 5.0 cm from the lead wire.`,
      solution: `Between the plates the displacement current is uniformly distributed over the plate area (ignoring fringing). The Ampère\u2013Maxwell law on a circle of radius $r$ within the gap encloses a fraction $r^2/R^2$ of it:

$$B(r) = \\frac{\\mu_0 I}{2\\pi r}\\cdot\\frac{r^2}{R^2} = \\frac{\\mu_0 I r}{2\\pi R^2} \\quad (r \\le R)$$

At $r = R = 5$ cm: $B = 2\\times10^{-7} \\times 1/0.05 = 4.0\\ \\mu$T.

At $r = 2.5$ cm: half that, $2.0\\ \\mu$T.

Around the lead wire at 5 cm: $B = 2\\times10^{-7} \\times 1/0.05 = 4.0\\ \\mu$T \u2014 the same as at the edge of the gap, as it must be, since the full displacement current is enclosed there.

This magnetic field between the plates was measured directly only in the twentieth century; it is small, but it exists, and with it the "current" is continuous round the circuit.`,
      answer: `4.0 \u00b5T at the plate edge (same as 5 cm from the lead), 2.0 \u00b5T at 2.5 cm.`,
    },
    {
      id: 'e7p3', level: 3,
      statement: `Using the rule of thumb that lumped models are valid for sizes below about $\\lambda/10$ of the highest significant frequency, assess each case: (a) a 50 Hz distribution feeder of 20 km; (b) a 400 kV line of 500 km at 50 Hz; (c) the 30 m cable between a motor and a SiC inverter with 20 ns voltage edges (cable propagation speed about $1.5\\times10^{8}$ m/s); (d) a 5 cm PCB trace carrying a 1 GHz clock (propagation about $1.5\\times10^{8}$ m/s).

For each that fails, describe the consequence and the remedy.`,
      solution: `**(a)** $\\lambda = 3\\times10^{8}/50 = 6000$ km in free space (about 5000 km on a line). 20 km is $\\lambda/250$. Lumped: fine.

**(b)** 500 km \u2248 $\\lambda/10$ to $\\lambda/12$. At the edge of validity. Consequences: on light load, the line's distributed capacitance raises the receiving-end voltage above the sending end (Ferranti effect, several per cent); a single lumped impedance misestimates voltages and reactive flows. Remedy: distributed-parameter (ABCD) models or several cascaded π-sections; shunt reactors to absorb the charging current.

**(c)** Significant frequency $\\approx 0.35/t_r = 17.5$ MHz. Wavelength on the cable $= 1.5\\times10^{8}/1.75\\times10^{7} = 8.6$ m. $\\lambda/10 = 0.86$ m; the cable is 30 m \u2014 about 3.5 wavelengths. Not lumped. Consequences: each voltage edge travels to the motor in $30/1.5\\times10^{8} = 200$ ns, where the motor's high surge impedance reflects it; the terminal voltage can approach twice the DC-link voltage, with ringing. That overvoltage stresses the first turns of the winding and can cause partial discharges and premature insulation failure. Remedies: dv/dt or sine-wave filters at the inverter, cable-length limits, motors with reinforced (inverter-grade) insulation, or slower switching edges at a cost in losses.

**(d)** At 1 GHz, plus harmonics of a square clock up to several GHz: $\\lambda = 15$ cm at 1 GHz. 5 cm is $\\lambda/3$. Not lumped. Consequences: reflections and ringing, crosstalk, radiation. Remedy: controlled-impedance traces over a solid ground plane, terminated in their characteristic impedance; short return paths.

**The general lesson.** Whether an element is "lumped" depends on its size relative to the wavelength of the fastest signals, not on what it is. The same cable is a lumped wire at 50 Hz and a transmission line for a fast switching edge. Maxwell's equations decide which description applies.`,
      answer: `(a) lumped; (b) borderline \u2014 use distributed/π-section models (Ferranti rise); (c) not lumped \u2014 reflections roughly double the motor terminal voltage: use dv/dt or sine filters, shorter cables, inverter-grade insulation; (d) not lumped \u2014 use controlled-impedance, terminated traces with good return paths.`,
    },
  ],
}
