import type { WrittenLesson } from './index'

export const circ01: WrittenLesson = {
  id: 'circ-01',
  sections: [
    {
      stage: 'history',
      title: 'A schoolteacher, a thermocouple and a hostile reception',
      blocks: [
        { kind: 'prose', text: `By 1820 electricity had a source — [[phys-06|Volta's pile]] — and a detector, the galvanometer, courtesy of Ørsted's discovery that current deflects a compass needle. What it did not have was a single quantitative law relating cause to effect.

Georg Simon Ohm was a mathematics teacher at a Jesuit gymnasium in Cologne with no laboratory budget and no academic position. Between 1825 and 1827 he worked out, and then published in *Die galvanische Kette, mathematisch bearbeitet*, the relationship that current in a conductor is proportional to the driving voltage and inversely proportional to a property of the conductor he called resistance.

Henry Cavendish had found much the same thing around 1781, using the strength of the shock through his own body as the measuring instrument. He did not publish. Maxwell printed the notes a century later.` },
        { kind: 'callout', tone: 'history', title: 'It was rejected', text: `Ohm's work was received badly. The dominant German school of *Naturphilosophie* regarded a bare mathematical relation as superficial; one review called it a web of naked fancies. Ohm resigned his teaching post and spent years in obscurity. Recognition came from abroad — the Royal Society awarded him the Copley Medal in 1841 — and he finally obtained a professorship at Munich in 1852, two years before his death. The unit was named for him in 1881.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why the law was hard to find',
      blocks: [
        { kind: 'prose', text: `It is reasonable to ask why a proportionality this simple took twenty-seven years after the invention of the battery to establish. The answer is instrumentation, and it is instructive.

A voltaic pile does not hold a steady voltage. Its output drifts as the electrodes polarise and the electrolyte is consumed, falling noticeably over the minutes an experiment takes. Anyone trying to plot current against voltage with a pile was measuring two things that were both changing, and the scatter buried the relationship.

Ohm's decisive move was to change the source. On a suggestion from Poggendorff he replaced the pile with a thermocouple: a bismuth–copper junction with one end in boiling water and the other in melting ice. A thermoelectric source holds its EMF as long as the temperature difference is maintained, which is for as long as you care to top up the ice. With a stable cause, he could vary the conductor — swapping in wires of different lengths and cross-sections — and read the effect on a torsion galvanometer.

The lesson generalises. The limiting factor in establishing a quantitative law is almost never the idea; it is finding a measurement in which only one thing varies at a time.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'What Ohm actually established',
      blocks: [
        { kind: 'prose', text: `Ohm's experiments produced three findings, and it is worth separating them because they are logically independent.

1. **Current is proportional to the applied voltage** for a given metallic conductor at constant temperature. This is the law proper.
2. **Resistance is proportional to length and inversely proportional to cross-sectional area.** This makes resistance a geometric property of a specimen rather than a mysterious constant.
3. **The remaining factor is a property of the material alone** — what we now call resistivity. Copper and iron of identical dimensions have different resistances, reproducibly.

Taken together these three turn the conductor from an obstacle of unknown character into a component that can be specified, manufactured to a tolerance and designed with. That is the step that created electrical engineering as distinct from electrical experiment.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'What is actually proportional to what',
      blocks: [
        { kind: 'prose', text: `The usual analogy is water in a pipe: voltage is pressure, current is flow rate, resistance is the narrowness of the pipe. It is serviceable and it gets the proportionalities right, so use it — but notice where it misleads, because those places matter later.

A better mental image for what a resistor *is* comes from thinking about what happens inside. Apply a field along a copper wire and every free electron feels a force and begins to accelerate. If that were all, the current would climb without limit. It does not, because an accelerating electron almost immediately scatters — off a lattice vibration, an impurity, a grain boundary — and loses its accumulated drift. Then it accelerates again, and scatters again.

The result is a steady state, not an equilibrium: electrons reach a constant average drift speed in which the energy gained from the field between collisions is exactly the energy dumped into the lattice at each collision. That dumped energy is the heat. And because the drift speed settles proportional to the field, the current is proportional to the voltage.

So Ohm's law is a statement about **friction-like, scattering-limited transport**. Whenever that picture holds, the law holds. When it does not — in a vacuum tube, a semiconductor junction, an arc, a filament hot enough to change its own scattering rate — the law does not, and no amount of insisting will make it.` },
        { kind: 'figure', figure: 'drift-velocity', caption: 'Electron motion in a current-carrying conductor. The random thermal motion is fast and dominant; the field superimposes a very slow net drift. Both are present at once — the drift is a tiny bias on a violent random walk.' },
        { kind: 'callout', tone: 'intuition', title: 'Three speeds, routinely confused', text: `In a 1 mm² copper wire carrying 1 A: the *drift speed* of the electrons is about 0.07 mm/s — slower than a snail. Their *random* speed is far larger — the Fermi velocity, about $1.6\\times10^6$ m/s in copper — but it points every which way and cancels. (A classical thermal estimate gives about $10^5$ m/s; the true figure is higher because electrons in a metal obey quantum statistics.) The *signal*, which is a change in the electromagnetic field, travels at a substantial fraction of the speed of light. The lamp lights immediately not because electrons rushed from the switch to the filament, but because the field propagated and electrons already in the filament started drifting.` },
      ],
    },
    {
      stage: 'physics',
      title: 'From scattering to conductivity',
      blocks: [
        { kind: 'prose', text: `The qualitative picture above can be made quantitative with surprisingly little machinery. The classical version is the Drude model, and although it is wrong in its foundations — electrons in a metal obey Fermi–Dirac statistics, not classical ones — it predicts the right functional form and is the standard first account.` },
        { kind: 'derivation',
          title: 'Ohm’s law from electron scattering (Drude)',
          steps: [
            { tex: 'm\\frac{\\dd v}{\\dd t} = -eE - \\frac{m v}{\\tau}', why: 'Newton’s second law for one electron: the electric force, plus a drag term that represents scattering. The mean time between collisions is $\\tau$, so momentum is lost at an average rate $mv/\\tau$.' },
            { tex: 'v_d = -\\frac{eE\\tau}{m}', why: 'In steady state the acceleration is zero, so the two terms balance. The drift velocity is proportional to the field — this proportionality is where the whole law comes from.' },
            { tex: 'J = -n e v_d = \\frac{n e^{2}\\tau}{m} E', why: 'Current density is charge per carrier × carrier concentration × drift velocity. The two minus signs cancel: conventional current flows along the field even though the electrons move against it.' },
            { tex: '\\sigma = \\frac{n e^{2}\\tau}{m}, \\qquad J = \\sigma E', why: 'Collecting the material constants into one symbol gives conductivity. This is Ohm’s law in its local, microscopic form — a statement about a point in a material, with no mention of wires or terminals.' },
            { tex: 'I = JA = \\sigma \\frac{A}{L} V \;\\Rightarrow\; R = \\frac{L}{\\sigma A} = \\frac{\\rho L}{A}', why: 'Integrating over a uniform wire of length $L$ and area $A$, with $E = V/L$. The familiar circuit form drops out, and Ohm’s experimental finding about length and area is explained rather than merely recorded.' },
          ],
          result: `Two things are worth extracting. First, conductivity depends on the material through the carrier density $n$ and the scattering time $\\tau$ — which is why copper conducts about $10^{20}$ times better than glass, overwhelmingly because of $n$. Second, $\\tau$ falls as temperature rises, because there are more lattice vibrations to scatter from; this is the physical origin of the positive temperature coefficient of metals.` },
        { kind: 'callout', tone: 'rigour', title: 'Where the Drude model is wrong', text: `It treats electrons as a classical gas, predicts the wrong specific heat by two orders of magnitude, and gets the temperature dependence of $\\tau$ wrong in detail. The quantum treatment replaces the classical gas with a Fermi sea in which only electrons near the Fermi surface participate, and replaces collisions with lattice ions by scattering from *deviations* from perfect periodicity — phonons, impurities, defects. A perfect, cold, pure crystal would have essentially infinite conductivity. Remarkably, the quantum theory returns the same expression $\\sigma = ne^2\\tau/m$ with reinterpreted symbols, which is why the classical derivation survives in textbooks.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The law, three ways',
      blocks: [
        { kind: 'equation',
          tex: 'V = IR',
          name: 'Ohm’s law, circuit form',
          meaning: `For an ohmic conductor at constant temperature, the voltage across it is proportional to the current through it. The constant of proportionality is the resistance. This is not a universal law of nature: it is a constitutive relation describing a class of materials, in the same way that Hooke's law describes a class of springs.`,
          symbols: [
            { sym: 'V', desc: 'potential difference across the element', unit: 'V' },
            { sym: 'I', desc: 'current through the element', unit: 'A' },
            { sym: 'R', desc: 'resistance', unit: 'Ω' },
          ] },
        { kind: 'equation',
          tex: '\\vec{J} = \\sigma \\vec{E}',
          name: 'Ohm’s law, local form',
          meaning: `The physically primary statement: at every point in a conducting material, current density is proportional to the local electric field. The circuit form is what you get after integrating this over a particular geometry. When you later meet eddy currents, skin effect or earthing resistance, this is the version you need — all three are problems where the current distribution inside the conductor is the question.`,
          symbols: [
            { sym: '\\vec{J}', desc: 'current density', unit: 'A/m²' },
            { sym: '\\sigma', desc: 'conductivity', unit: 'S/m' },
            { sym: '\\vec{E}', desc: 'electric field at that point', unit: 'V/m' },
          ] },
        { kind: 'equation',
          tex: 'R = \\rho \\frac{L}{A}, \\qquad \\rho(T) = \\rho_{20}\\left[1 + \\alpha (T - 20^{\\circ}\\mathrm{C})\\right]',
          name: 'Resistance from geometry and material',
          meaning: `Resistance separates cleanly into a material property and a shape. The temperature relation is a linear approximation, good for metals over the range of a few hundred kelvin that engineering cares about. For copper $\\alpha \\approx 0.0039\\ \\mathrm{K^{-1}}$, meaning resistance rises about 0.39 % per kelvin — so a conductor at 90 °C has roughly 27 % more resistance than the same conductor at 20 °C, which is why cable ratings are stated at a defined operating temperature.`,
          symbols: [
            { sym: '\\rho', desc: 'resistivity, 1/σ', unit: 'Ω·m' },
            { sym: 'L, A', desc: 'length and cross-sectional area', unit: 'm, m²' },
            { sym: '\\alpha', desc: 'temperature coefficient of resistance', unit: 'K⁻¹' },
          ] },
        { kind: 'table',
          caption: 'Resistivities at 20 °C. The span from silver to fused quartz is more than twenty-four orders of magnitude — the widest range of any common physical property.',
          head: ['Material', 'ρ [Ω·m]', 'α [K⁻¹]', 'Note'],
          rows: [
            ['Silver', '1.59×10⁻⁸', '0.0038', 'best metallic conductor; too costly for bulk use'],
            ['Copper (annealed)', '1.68×10⁻⁸', '0.0039', 'the reference conductor for power work'],
            ['Aluminium', '2.65×10⁻⁸', '0.0039', 'about 61 % of copper’s conductivity, a third of its density'],
            ['Iron', '9.7×10⁻⁸', '0.0050', 'used for its magnetic properties, not its conduction'],
            ['Nichrome', '1.1×10⁻⁶', '0.0004', 'heating elements: high ρ, nearly flat with temperature'],
            ['Silicon (intrinsic)', '~2.3×10³', 'negative', 'resistance falls with temperature — opposite sign to metals'],
            ['Fused quartz', '>10¹⁶', '—', 'insulator'],
          ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Working with it',
      blocks: [
        { kind: 'prose', text: `The algebra is trivial; the discipline is in the units and in knowing which form to use. Combined with the power relation it gives four expressions you should be able to move between without thinking:` },
        { kind: 'equation',
          tex: 'P = VI = I^{2}R = \\frac{V^{2}}{R}',
          name: 'Power dissipated in a resistance',
          meaning: `All three forms are the same statement; which one to reach for depends on what is held fixed. In a series circuit the current is common, so $I^2R$ tells you immediately where the heat goes. Across a parallel bus the voltage is common, so $V^2/R$ tells you which branch draws most. In transmission, the fact that loss goes as $I^2$ while delivered power goes as $VI$ is the entire argument for high-voltage transmission — and for the transformer.`,
          symbols: [{ sym: 'P', desc: 'power converted to heat', unit: 'W' }] },
        { kind: 'sim', sim: 'ohm-lab', title: 'Ohm’s law bench', caption: 'A source and a resistor. The carrier animation runs at a speed set by the current; the resistor heats with the dissipated power; the characteristic is computed, not drawn by hand.', task: 'Set R = 220 Ω and sweep V from 1 to 24 V, watching the operating point trace the straight line. Now hold V = 12 V and sweep R. Two things to notice: the characteristic pivots about the origin rather than shifting, and power rises much faster than current when you lower R — at 10 Ω you are dissipating over 14 W in a component that is probably rated for a quarter of one watt.' },
        { kind: 'example',
          title: 'Voltage drop in a cable run',
          given: `A 12 V DC supply feeds a load drawing 8.0 A through 25 m of two-core copper cable with conductor cross-section $2.5\\ \\text{mm}^2$. Copper resistivity $1.68\\times10^{-8}\\ \\Omega\\text{m}$ at 20 °C. The load needs at least 11.0 V at its terminals.`,
          find: `The voltage at the load, the power lost in the cable, and whether the installation is acceptable.`,
          steps: [
            { text: `**Get the conductor length right.** Current flows out along one core and back along the other, so the resistive path is twice the run length: $L = 50\\ \\text{m}$. Forgetting the return conductor is the most common error in this calculation and it halves the answer.` },
            { text: `**Cable resistance:**`,
              tex: 'R = \\frac{\\rho L}{A} = \\frac{1.68\\times10^{-8}\\times 50}{2.5\\times10^{-6}} = 0.336\\ \\Omega' },
            { text: `**Voltage drop:**`,
              tex: 'V_{\\text{drop}} = IR = 8.0 \\times 0.336 = 2.69\\ \\mathrm{V}' },
            { text: `**Load voltage:**`,
              tex: 'V_{\\text{load}} = 12.0 - 2.69 = 9.31\\ \\mathrm{V}' },
            { text: `**Power lost in the cable:**`,
              tex: 'P_{\\text{cable}} = I^{2}R = 8.0^{2}\\times 0.336 = 21.5\\ \\mathrm{W}' },
          ],
          answer: `Only $9.31\\ \\text{V}$ reaches the load — a 22 % drop, well outside the 11.0 V requirement. The cable itself dissipates $21.5\\ \\text{W}$, which is 22 % of the 96 W drawn from the supply. **The installation fails.**`,
          check: `What to do about it is instructive. Trebling the cross-section to $7.5\\ \\text{mm}^2$ cuts the drop to 0.90 V and the loss to 7.2 W — workable, but expensive in copper. Alternatively, supplying the same power at 48 V instead of 12 V quarters the current to 2 A, which cuts the drop to 0.67 V and the loss to 1.3 W *with the original cable*. The second fix is sixteen times more effective on losses than the first and costs nothing in conductor. That asymmetry, scaled up by six orders of magnitude, is why the grid runs at hundreds of kilovolts and why [[mach-01|the transformer]] decided the AC/DC contest.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where it is used, and used deliberately',
      blocks: [
        { kind: 'prose', text: `**As a design constraint.** Every cable sizing calculation is Ohm's law plus a thermal limit. Conductors are chosen against two independent criteria: the current-carrying capacity set by temperature rise, and the voltage drop set by $IR$ over the run. On long runs the drop usually governs; on short runs the thermal limit does.

**As a measurement.** A current shunt is a precision low-value resistor; measure the millivolts across it and divide by its resistance. A platinum resistance thermometer inverts the temperature relation, using resistance to read temperature — a Pt100 reads 100 Ω at 0 °C and about 138.5 Ω at 100 °C. Strain gauges do the same with geometry instead of temperature.

**As a heater.** Nichrome, kanthal and similar alloys are chosen for high resistivity and a nearly flat temperature coefficient, so the element's power does not run away as it heats.

**As a protective element.** Inrush limiting resistors, gate resistors on MOSFETs, bleeder resistors across DC link capacitors, and earthing resistors in a resistance-earthed system all exist to turn an uncontrolled current into a controlled one.

**As a diagnostic.** Insulation resistance testing, winding resistance measurement on transformers and machines, and earth electrode resistance measurement all detect faults through a resistance that has changed from its commissioned value. This is the ancestor of the condition-monitoring work in [[adv-10|predictive maintenance]].` },
        { kind: 'callout', tone: 'units', title: 'Four-wire measurement', text: `To measure a resistance of a few milliohms — a shunt, a busbar joint, a machine winding — you cannot use two wires, because the test leads' own resistance and the contact resistance are comparable to what you are measuring. The Kelvin or four-wire method forces current through one pair of leads and senses voltage with a separate pair, so that no appreciable current flows in the sense leads and their resistance drops out. Any time you see four terminals on a shunt, that is why.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'How this shapes real design',
      blocks: [
        { kind: 'prose', text: `**Heat is the real limit, not voltage.** A resistor fails thermally. A $\\frac{1}{4}$ W resistor asked to dissipate 1 W will reach several hundred degrees and drift, char or open. Size resistors on $I^2R$ with a derating factor, and check the ambient temperature and airflow they will actually see rather than the datasheet's still-air laboratory figure.

**Resistance rises with temperature, so losses rise with load.** Copper at 90 °C has about 27 % more resistance than at 20 °C. A cable sized on cold resistance will drop more voltage and dissipate more power than calculated once loaded — and the extra dissipation raises the temperature further. In cable sizing this is handled by rating at a defined conductor temperature; in machine design it appears as the distinction between cold and hot winding resistance, and it is why a winding resistance measurement is always reported with its temperature.

**Contact resistance is where things fail.** A joint, terminal or connector has resistance that is a function of contact pressure, surface oxide and area. It increases with time and thermal cycling, dissipates $I^2R$ locally, heats, oxidises further, and increases again. This positive feedback loop is the mechanism behind a large share of electrical fires. Thermographic inspection of switchboards is looking for exactly this.

**Aluminium versus copper is a real engineering trade.** Aluminium has about 1.6 times the resistivity of copper, so an aluminium conductor needs roughly 1.6 times the cross-section for the same resistance — but it is about a third of the density, so the same resistance weighs about half as much. Overhead lines are therefore aluminium, almost universally; building wiring is usually copper, because aluminium creeps under terminal pressure and forms an insulating oxide, which brings you straight back to contact resistance.

**At high frequency, geometry changes.** Skin effect confines current to a surface layer, so the effective cross-section shrinks and the AC resistance exceeds the DC value. The local form $\\vec{J} = \\sigma\\vec{E}$ still holds everywhere; what fails is the assumption of uniform current density that produced $R = \\rho L / A$. This is treated properly in [[em-09|magnetic materials and core loss]] and matters for every busbar, transformer winding and switching converter.` },
        { kind: 'trial', trial: 'circuit-forge', note: 'Four contracts. Each gives you a specification rather than a question \u2014 meet the target, stay inside every component\u2019s rating, and survive the supply range you are given.' },
      ],
    },
    {
      stage: 'limitations',
      title: 'What is not ohmic',
      blocks: [
        { kind: 'prose', text: `Ohm's law describes a material behaviour, and plenty of important materials and devices do not have it. Being precise about this prevents a large class of errors.` },
        { kind: 'figure', figure: 'ohmic-vs-nonohmic', caption: 'Three current–voltage characteristics. Only the resistor’s is a straight line through the origin. The diode and the lamp both have a well-defined resistance at every operating point — but it is a different value at every point, so a single R cannot describe them.' },
        { kind: 'prose', text: `**Semiconductor junctions.** A diode's current depends exponentially on voltage, not linearly. It still has a *differential* resistance $\\dd V/\\dd I$ at any operating point, and small-signal analysis uses exactly that — but writing $V = IR$ for a diode is simply wrong. See [[elec-02|the pn junction and the diode]].

**Anything that heats itself significantly.** An incandescent filament runs around 2500 °C, where its resistance is roughly ten times its cold value. Its characteristic is curved because the measurement changes the thing being measured. This is also why filament lamps have large inrush current, and why their failure is usually at switch-on.

**Negative differential resistance.** In an electric arc, and in devices like tunnel diodes and some gas discharges, current *increases* as voltage falls over part of the range. Arcs must therefore be run with a series ballast or they are unstable — a fact that governs welding sets, discharge lighting and arc furnaces, and that makes arc faults difficult to model.

**Varistors, by design.** A metal-oxide varistor is built to be as non-ohmic as possible: effectively insulating at normal voltage, strongly conducting above its clamping voltage. Surge protection depends on that nonlinearity.

**Superconductors.** Below a critical temperature the resistance is not small but exactly zero, and the whole framework is replaced. A persistent current in a superconducting loop has been observed to run for years without measurable decay.

**Electrolytes and plasmas,** where carriers are created and destroyed and concentration gradients matter.` },
        { kind: 'callout', tone: 'limit', title: 'The habit to carry forward', text: `Every time you write $V = IR$, you are asserting two things: that this element is ohmic over the range you are using it, and that its temperature is what you assumed. Most of the time both are fine. The occasions when they are not — a cold filament, a hot cable, a joint that has aged, a device operating near breakdown — are exactly where the surprising failures live. [[circ-06|Superposition and linearity]] inherits this constraint wholesale: every technique in circuit theory that relies on linearity is only as valid as the ohmic assumption underneath it.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'c1q1', type: 'mcq',
      prompt: `A length of copper wire has resistance $R$. It is drawn out uniformly until its length has doubled, conserving the volume of metal. Its new resistance is:`,
      choices: [
        { text: `$2R$`, why: 'This accounts for the length change but ignores that the wire must get thinner to conserve volume.' },
        { text: `$4R$`, correct: true, why: 'Correct. Length doubles and area halves, and both act in the same direction: $R = \\rho L / A$ gives a factor of $2 / (1/2) = 4$.' },
        { text: `$R/2$`, why: 'Resistance increases when a conductor is made longer and thinner, not decreases.' },
        { text: `$R$, since the amount of copper is unchanged`, why: 'Resistance depends on shape, not only on the quantity of material — which is exactly what Ohm established in 1827.' },
      ],
      solution: `Volume $V = LA$ is fixed. Doubling $L$ therefore halves $A$. Then

$$R' = \\rho\\frac{2L}{A/2} = 4\\rho\\frac{L}{A} = 4R$$

Resistance scales as $L^2$ for a wire drawn at constant volume, which is why drawing wire finer increases its resistance so sharply.`,
      hint: `What must happen to the cross-section if the length doubles and no metal is added or removed?`,
    },
    {
      id: 'c1q2', type: 'mcq',
      prompt: `A tungsten filament lamp rated 60 W at 230 V is measured cold with a multimeter, which reads about 70 Ω. Dividing $230^2$ by 70 suggests 756 W. Why does the lamp not draw 756 W in service?`,
      choices: [
        { text: `The multimeter is inaccurate at low resistance`, why: 'A 70 Ω reading is well within an ordinary meter’s capability; the reading is correct for a cold filament.' },
        { text: `The filament heats to around 2500 °C, where its resistance is roughly ten times the cold value`, correct: true, why: 'Correct. The operating resistance is about 880 Ω, giving 60 W. Tungsten has a strongly positive temperature coefficient, so the lamp is not an ohmic device across its operating range.' },
        { text: `The lamp is rated in RMS while the calculation used peak voltage`, why: 'Both 230 V and the rating are RMS; no conversion error is involved.' },
        { text: `Some of the 756 W is converted to light rather than heat`, why: 'Light output is part of the power drawn, not a reduction in it — and an incandescent lamp converts only a few per cent to visible light anyway.' },
      ],
      solution: `The filament's resistance is a strong function of its own temperature. Cold it is about 70 Ω; at its operating temperature of roughly 2500 °C it is around $230^2/60 = 882\\ \\Omega$, a factor of about 12.6 higher.

The practical consequence is inrush: at the instant of switch-on the filament is cold, so the current is briefly over ten times the steady-state value. This is why filament lamps nearly always fail at switch-on, and why circuits feeding many of them need to tolerate a large momentary current. It also makes the lamp a textbook non-ohmic device, despite being made of a metal.`,
    },
    {
      id: 'c1q3', type: 'numeric',
      prompt: `A 30 m run of two-core copper cable with $4.0\\ \\text{mm}^2$ conductors carries 15 A. Taking $\\rho = 1.68\\times10^{-8}\\ \\Omega\\text{m}$, what is the voltage drop along the cable, in volts?`,
      answer: 3.78, unit: 'V', tolerance: 0.03,
      solution: `The resistive path is out and back, so $L = 60\\ \\text{m}$, not 30 m.

$$R = \\frac{\\rho L}{A} = \\frac{1.68\\times10^{-8}\\times 60}{4.0\\times10^{-6}} = 0.252\\ \\Omega$$

$$V_{\\text{drop}} = IR = 15 \\times 0.252 = 3.78\\ \\text{V}$$

For reference, the power lost in the cable is $I^2R = 225 \\times 0.252 = 56.7\\ \\text{W}$, dissipated along its length. On a 230 V circuit a 3.78 V drop is 1.6 %, comfortably inside typical limits; on a 24 V circuit the same cable would be unusable.`,
      hint: `How long is the conductor path, given that current has to return?`,
    },
    {
      id: 'c1q4', type: 'mcq',
      prompt: `In the microscopic form $\\vec{J} = \\sigma\\vec{E}$, the conductivity of a metal falls as temperature rises. Within the Drude picture, which quantity is primarily responsible?`,
      choices: [
        { text: `The carrier concentration $n$, which falls as electrons escape the metal`, why: 'In a metal, $n$ is essentially fixed by the valence of the atoms and barely changes with temperature. Electrons do not leave in significant numbers below thermionic emission temperatures.' },
        { text: `The mean free time $\\tau$, which shortens as lattice vibrations increase`, correct: true, why: 'Correct. Hotter lattice means more phonons, more scattering, shorter $\\tau$, and since $\\sigma = ne^2\\tau/m$, lower conductivity.' },
        { text: `The electron mass $m$, which increases relativistically`, why: 'Drift speeds are of order $10^{-4}$ m/s. Relativistic effects are utterly negligible.' },
        { text: `The electron charge $e$, which is screened more at high temperature`, why: 'The elementary charge is a constant; it is exactly $1.602176634\\times10^{-19}$ C by definition of the SI ampere.' },
      ],
      solution: `$\\sigma = n e^2 \\tau / m$. Of these, $e$ and $m$ are constants and $n$ is fixed by the material's atomic structure. Only $\\tau$ is temperature-dependent: raising the temperature excites more lattice vibrations, giving an electron more to scatter from between collisions and shortening the mean free time.

This also explains the contrast with semiconductors. There, $n$ is small and thermally activated, so raising the temperature creates carriers far faster than it shortens $\\tau$ — and resistance *falls* with temperature. Metals and semiconductors have opposite temperature coefficients for this reason.`,
    },
    {
      id: 'c1q5', type: 'mcq',
      prompt: `Transmitting the same power at ten times the voltage reduces the current by a factor of ten. The $I^2R$ loss in the line changes by what factor, and what limits how far this strategy can be pushed?`,
      choices: [
        { text: `Loss falls 10×; limited by conductor cost`, why: 'The current falls by 10, but loss depends on current *squared*.' },
        { text: `Loss falls 100×; limited by insulation and clearance requirements`, correct: true, why: 'Correct. $I^2$ gives a factor of 100. The ceiling is set by insulation: higher voltage needs more clearance, bigger insulators and better corona control, and each of those costs money and space.' },
        { text: `Loss is unchanged, because the power delivered is the same`, why: 'Delivered power goes as $VI$; line loss goes as $I^2R$. They do not scale together — that asymmetry is the entire point.' },
        { text: `Loss falls 100×, with no practical limit`, why: 'There is a very real limit. Air breaks down at about 3 MV/m, and corona loss, insulator size and switchgear cost all climb steeply with voltage.' },
      ],
      solution: `For fixed delivered power $P = VI$, raising $V$ by a factor of 10 cuts $I$ by 10, and the line loss $I^2R$ by 100.

This is the central economic fact of power transmission, and the reason [[mach-01|the transformer]] settled the AC/DC argument of the 1880s: AC could be transformed to a high voltage for the journey and back down for use, while low-voltage DC could not.

The limit is dielectric. Clearances, insulator strings, bushing design and switchgear all scale with voltage, as does corona loss from conductor surfaces. The economic optimum trades line loss against insulation and equipment cost, which is why transmission voltages cluster at standard levels — 132, 225, 400, 765 kV — rather than rising without bound.`,
    },
  ],

  problems: [
    {
      id: 'c1p1', level: 1,
      statement: `A $470\\ \\Omega$ resistor is specified at $\\frac{1}{4}\\ \\text{W}$.

What is the maximum voltage that may be applied across it, and the corresponding current? If you wanted to operate it at no more than half its rated dissipation for reliability, what voltage does that allow?`,
      solution: `**Maximum voltage at full rating.** From $P = V^2/R$:

$$V_{\\max} = \\sqrt{PR} = \\sqrt{0.25 \\times 470} = \\sqrt{117.5} = 10.84\\ \\text{V}$$

**Corresponding current:**

$$I = \\frac{V}{R} = \\frac{10.84}{470} = 23.1\\ \\text{mA}$$

Check with the other form: $I^2R = (0.0231)^2 \\times 470 = 0.25\\ \\text{W}$. Consistent.

**At half rating (125 mW).** Power goes as $V^2$, so the voltage scales as $\\sqrt{0.5} = 0.707$:

$$V = \\sqrt{0.125 \\times 470} = 7.66\\ \\text{V}, \\qquad I = 16.3\\ \\text{mA}$$

**Comment.** Derating to 50 % is normal practice, and not conservatism for its own sake. The rated dissipation assumes a specified ambient temperature in still air on a test board; a resistor in a crowded enclosure at 50 °C ambient is already thermally compromised before any derating is applied. Manufacturers publish a derating curve against ambient temperature for exactly this reason, typically with the allowable dissipation falling linearly to zero at around 155 °C.`,
      answer: `$10.8\\ \\text{V}$ and $23.1\\ \\text{mA}$ at full rating; $7.66\\ \\text{V}$ and $16.3\\ \\text{mA}$ at half.`,
    },
    {
      id: 'c1p2', level: 2,
      statement: `A copper winding in a motor measures $0.420\\ \\Omega$ at an ambient temperature of $22\\ ^{\\circ}\\text{C}$ before the machine is started. After running at rated load until the temperature stabilises, the same winding measures $0.538\\ \\Omega$.

Estimate the average winding temperature. Comment on why this is the standard method for determining machine temperature rise, and on what it cannot tell you. Take $\\alpha = 0.00393\\ \\text{K}^{-1}$ at $20\\ ^{\\circ}\\text{C}$ for copper.`,
      solution: `**Set up the ratio.** Using $R = R_{20}[1+\\alpha(T-20)]$ for both measurements, the unknown $R_{20}$ cancels:

$$\\frac{R_2}{R_1} = \\frac{1+\\alpha(T_2-20)}{1+\\alpha(T_1-20)}$$

**Substitute.** With $R_1 = 0.420$ at $T_1 = 22\\ ^{\\circ}\\text{C}$ and $R_2 = 0.538$:

$$\\frac{0.538}{0.420} = 1.281 = \\frac{1+0.00393(T_2-20)}{1+0.00393(2)} = \\frac{1+0.00393(T_2-20)}{1.00786}$$

$$1 + 0.00393(T_2-20) = 1.291 \;\\Rightarrow\; T_2 - 20 = \\frac{0.291}{0.00393} = 74.1$$

$$T_2 = 94\\ ^{\\circ}\\text{C}$$

The temperature rise is about $72\\ \\text{K}$ above the 22 °C ambient — consistent with a Class F insulated machine, which permits a rise of 105 K.

**Why resistance is the standard method.** It is the only practical way to measure the temperature of the copper itself. A thermocouple can only be placed on an accessible surface — the slot wall, the end winding, the frame — and all of those are cooler than the conductor interior. Since insulation life is governed by the hottest copper, measuring the copper is what matters. The resistance method also averages over the entire winding automatically, which is a genuine advantage: it cannot be fooled by probe placement.

**What it cannot tell you.** It gives the *average* temperature of the winding, and nothing about the distribution. The hot spot — typically in the end winding or at the bottom of a slot — can be 10 to 20 K above the average, and it is the hot spot that determines insulation life. Standards therefore apply a hot-spot allowance on top of the measured average rise. The method also requires the machine to be stopped and the measurement taken quickly, since the winding begins cooling immediately; test standards specify an extrapolation back to the instant of shutdown.

**A design consequence worth noting.** Winding resistance at 94 °C is 28 % higher than at 22 °C, so the copper loss $I^2R$ at operating temperature is 28 % higher than a cold-resistance calculation would predict. Efficiency figures must be quoted at operating temperature, or they are optimistic.`,
      answer: `About $94\\ ^{\\circ}\\text{C}$, a rise of roughly 72 K. The method gives a true average over the copper but says nothing about the hot spot, which is what actually limits insulation life.`,
    },
    {
      id: 'c1p3', level: 3,
      statement: `A DC distribution bus 40 m long is fed at one end at 48 V. Three identical loads of 5 A each are tapped off at 10 m, 25 m and 40 m. The cable has resistance $1.2\\ \\text{m}\\Omega/\\text{m}$ per conductor, and the return path is a second conductor of the same cable running the full length back to the supply at each tap.

Find the voltage at each load. Then determine whether it would be better, for the same total mass of copper, to use a uniform cable or to taper it, and quantify the improvement.`,
      solution: `**Set up the segment currents.** Working from the source, the current carried by each segment is the sum of all loads downstream of it:

- Segment 1, source to 10 m: carries all three loads, $15\\ \\text{A}$
- Segment 2, 10 m to 25 m: carries two loads, $10\\ \\text{A}$
- Segment 3, 25 m to 40 m: carries one load, $5\\ \\text{A}$

**Segment resistances**, remembering both conductors (out and back), so $2 \\times 1.2 = 2.4\\ \\text{m}\\Omega/\\text{m}$ of run:

- $R_1 = 2.4 \\times 10 = 24\\ \\text{m}\\Omega$
- $R_2 = 2.4 \\times 15 = 36\\ \\text{m}\\Omega$
- $R_3 = 2.4 \\times 15 = 36\\ \\text{m}\\Omega$

**Cumulative voltage drops:**

- At 10 m: $\\Delta V_1 = 15 \\times 0.024 = 0.360\\ \\text{V}$, so $V = 47.64\\ \\text{V}$
- At 25 m: add $10 \\times 0.036 = 0.360\\ \\text{V}$, total $0.720\\ \\text{V}$, so $V = 47.28\\ \\text{V}$
- At 40 m: add $5 \\times 0.036 = 0.180\\ \\text{V}$, total $0.900\\ \\text{V}$, so $V = 47.10\\ \\text{V}$

**Total loss:** $15^2(0.024) + 10^2(0.036) + 5^2(0.036) = 5.40 + 3.60 + 0.90 = 9.90\\ \\text{W}$, against $48 \\times 15 = 720\\ \\text{W}$ delivered at the source — about 1.4 %.

**Now the tapering question.** Loss in a segment is $I_k^2 \\rho L_k / A_k$ and copper mass is $\\sum A_k L_k$. Minimising total loss subject to fixed total mass is a constrained optimisation; forming the Lagrangian

$$\\mathcal{L} = \\sum_k \\frac{I_k^2 \\rho L_k}{A_k} + \\lambda\\sum_k A_k L_k$$

and setting $\\partial\\mathcal{L}/\\partial A_k = 0$ gives $-I_k^2\\rho L_k / A_k^2 + \\lambda L_k = 0$, hence

$$A_k \\propto I_k$$

**Kelvin's law for conductor grading: cross-section should be proportional to the current carried.** Note that the segment lengths drop out entirely, which is not obvious in advance.

**Quantify it.** Scale the areas as $15:10:5$, i.e. $A_k = c I_k$, with the same total mass as the uniform case:

$$\\sum A_k L_k = c(15\\times10 + 10\\times15 + 5\\times15) = c(150+150+75) = 375c$$

The uniform case with $A$ over 40 m has mass $\\propto 40A$, so $c = 40A/375 = 0.1067A$. The segment areas are then $1.600A$, $1.067A$ and $0.533A$.

New loss, scaling each original segment loss by $A/A_k$:

$$P = \\frac{5.40}{1.600} + \\frac{3.60}{1.067} + \\frac{0.90}{0.533} = 3.375 + 3.375 + 1.688 = 8.44\\ \\text{W}$$

**A 15 % reduction in loss for the same copper.** Equivalently, the same loss could be achieved with about 15 % less copper. The drop at the far load improves to roughly $0.78\\ \\text{V}$.

**Engineering judgement.** The optimum is real but shallow, and three cable sizes mean three sets of terminations, three stock items, extra joints — and every joint is a contact resistance that will degrade. For a 15 % saving on 10 W, nobody would taper this bus. The same calculation on a 400 kV transmission corridor, where losses are megawatts and conductor is bought by the hundred tonne, is worth millions, and Kelvin's law is applied routinely there. The principle is the same; what changes is whether the saving exceeds the cost of the complexity. Recognising which regime you are in is most of practical engineering.`,
      answer: `$47.64\\ \\text{V}$, $47.28\\ \\text{V}$ and $47.10\\ \\text{V}$; total loss $9.90\\ \\text{W}$. Optimal grading sets $A \\propto I$ (Kelvin's law), cutting loss to $8.44\\ \\text{W}$ — 15 % better for identical copper mass, but rarely worth the complication at this scale.`,
    },
  ],
}
