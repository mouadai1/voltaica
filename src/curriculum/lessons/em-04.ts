import type { WrittenLesson } from './index'

export const em04: WrittenLesson = {
  id: 'em-04',
  sections: [
    {
      stage: 'history',
      title: 'Twenty-ninth of August, 1831',
      blocks: [
        { kind: 'prose', text: `When Ørsted showed in 1820 that a current deflects a compass needle, the obvious question presented itself at once: does it work the other way? Can a magnet produce a current?

Many people tried. Most of them placed a magnet near a circuit, connected a galvanometer, and observed nothing — because nothing is what a stationary magnet does. Michael Faraday himself failed at it repeatedly across a decade; the phrase *convert magnetism into electricity* appears in his notebook as an intention years before he achieved it.

On 29 August 1831 he wound two separate coils of wire on opposite sides of a soft iron ring. One coil he connected to a battery through a switch; the other to a galvanometer. On closing the switch the galvanometer needle kicked, settled back to zero while the current flowed steadily, and kicked the other way when the switch was opened.

That asymmetry — a response at make and at break, nothing in between — is the entire content of the discovery. Induction is not caused by magnetic flux. It is caused by magnetic flux *changing*.` },
        { kind: 'figure', figure: 'faraday-ring', caption: 'Faraday\u2019s induction ring, after the 29 August 1831 experiment. Two windings share one iron core. The galvanometer responds only while the primary current is changing \u2014 which is why a decade of experiments with steady currents and stationary magnets had found nothing.' },
        { kind: 'prose', text: `Faraday followed it up within weeks. In October he showed that simply thrusting a bar magnet into a coil produced the same effect with no battery at all, and on 28 October he built the first electrical generator: a copper disc rotating between the poles of a magnet, with brushes at the axle and the rim, delivering a continuous current. Four months earlier, electricity had come only from chemistry.

Joseph Henry in America found self-induction independently around 1832, and had in fact observed mutual induction in 1830 without publishing. Emil Lenz supplied the crucial sign in 1834. Faraday, who had almost no mathematical training, expressed the whole thing in terms of lines of force; it was Maxwell, thirty years later, who wrote it as an equation.` },
      ],
    },
    {
      stage: 'need',
      title: 'What was at stake',
      blocks: [
        { kind: 'prose', text: `In 1831 all electricity came from batteries. A voltaic pile consumes its own electrodes: the zinc dissolves, the output falls, and when it is finished you buy more zinc. Electricity was therefore a laboratory curiosity and a telegraph signal, and it could never be an industrial energy supply, because there was no way to make it from anything abundant.

Induction changed the category of the problem. If a changing magnetic field produces an EMF, then anything that can turn a shaft can produce electricity: falling water, burning coal, wind, later steam from a nuclear reaction. Electricity stopped being a chemical product and became a conversion of mechanical work.

Essentially all electrical energy generated on Earth today — hydro, thermal, nuclear, wind — is produced by Faraday's law. The exception, photovoltaics, is the only large-scale generation technology that does not use it.

The second consequence took fifty years to exploit. If a changing current in one winding induces an EMF in another, the ratio of the EMFs can be set by the ratio of the turns. That is [[mach-01|the transformer]], and it is what made high-voltage transmission possible and settled the AC/DC argument.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Isolating the variable',
      blocks: [
        { kind: 'prose', text: `Faraday's experimental programme over the following months reads like a textbook on controlled variation, and it is worth retracing because the conclusions are the law.

**Change the current in a neighbouring coil** — an EMF appears while it changes. This is mutual induction, and it is the transformer.

**Move a magnet relative to a coil** — an EMF appears while it moves. Stop moving it, anywhere, and the EMF is zero, even with the magnet fully inside the coil where the flux is greatest.

**Reverse the direction of motion** — the EMF reverses.

**Move faster** — the EMF is larger, in proportion.

**Add turns to the coil** — the EMF is larger, in proportion to the number of turns.

**Move the coil instead of the magnet** — identical result. Only relative motion matters. (Einstein opens his 1905 relativity paper with precisely this observation, noting that the standard explanation of the two cases was asymmetric in a way the phenomenon was not.)

**Remove the iron core** — the effect persists but is much weaker, because the iron concentrates the flux.

Every one of these is a statement about the rate of change of flux linkage. Collect them and you have the law.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Flux, and why only its rate matters',
      blocks: [
        { kind: 'prose', text: `Picture magnetic flux as a number of lines threading through a loop of wire. The count depends on three things: how strong the field is, how big the loop is, and how the loop is tilted relative to the field. Any of the three can change.

Now the key idea. The loop does not respond to how many lines pass through it. It responds to lines being *cut* — to the count changing. A loop sitting in the strongest field in the world, perfectly still, produces nothing.

Why should that be? Here is the most useful way to see it. A changing magnetic field creates a circulating electric field around itself, in loops, whether or not any wire is present. If you happen to have put a wire where those loops are, the circulating electric field pushes charges around it, and you call the result an EMF. The wire is a detector, not a participant: the induced electric field exists in empty space regardless.

That reframing matters, because it explains why the EMF depends on the *rate*. The circulating electric field is proportional to how fast the magnetic field is changing — not to its value. Nothing to change, nothing to circulate, no EMF.` },
        { kind: 'sim', sim: 'induction-lab', title: 'Faraday\u2019s experiment, on the bench', caption: 'Drag the magnet through the coil. The flux is computed from an on-axis dipole model and the EMF from its numerical time derivative, so a stationary magnet genuinely produces zero.', task: 'Three things to confirm, in order. (1) Hold the magnet still at the centre of the coil: flux is maximum, EMF is zero. (2) Move it in slowly, then quickly \u2014 same flux change, different EMF, because only the rate matters. (3) Press "Oscillate" and watch the trace become a sinusoid. You have just built an alternator: that is why grid electricity is AC, and it is a consequence of rotation rather than a design choice.' },
        { kind: 'callout', tone: 'intuition', title: 'Why the grid is sinusoidal', text: `Rotate a coil at constant speed in a uniform field and the flux through it varies as the cosine of the angle, so the angle varies linearly with time and the induced EMF is a sinusoid. Nobody chose the sine wave for its mathematical convenience \u2014 it is what uniform rotation produces. The convenience, which turns out to be enormous, came free. See [[circ-11|sinusoidal steady state]].` },
      ],
    },
    {
      stage: 'physics',
      title: 'What is physically happening',
      blocks: [
        { kind: 'prose', text: `There is a subtlety here that most introductory treatments quietly skip, and it is worth meeting properly because it explains some otherwise baffling cases.

The single statement "EMF equals minus the rate of change of flux" covers two physically different mechanisms.

**Motional EMF.** The circuit moves through a static field. Each charge carrier in the moving conductor experiences the magnetic part of the Lorentz force, $q\\vec{v}\\times\\vec{B}$, which pushes charges along the wire. No electric field is needed in the laboratory frame; the field is magnetic and the force arises from motion.

**Transformer EMF.** The circuit is stationary and the field changes. Now there is no $\\vec{v}$, so the Lorentz magnetic force cannot be responsible. Instead the changing magnetic field induces a genuine circulating electric field, which exerts an electric force on the charges.

These are different physics. One is the Lorentz force law; the other is a field equation. Yet the flux rule gives the right answer for both, and gives the same answer for a magnet moved towards a coil as for a coil moved towards a magnet — even though the first case is transformer EMF and the second is motional EMF.

That coincidence is not a coincidence. It is a consequence of relativity: electric and magnetic fields are components of a single object, and which one you see depends on your frame of reference. Einstein's 1905 paper begins with exactly this asymmetry in the textbook explanations, and resolving it was part of the motivation for special relativity.` },
        { kind: 'callout', tone: 'rigour', title: 'The flux rule is a convenience, not a fundamental law', text: `Because it packages two mechanisms into one statement, the flux rule has exceptions \u2014 cases where the flux through "the circuit" changes but no EMF appears, or vice versa, usually when the circuit's identity becomes ambiguous (sliding contacts, rocking plates, the Faraday disc). What has no exceptions is the pair of fundamental statements: the Lorentz force law, and $\\nabla\\times\\vec{E} = -\\partial\\vec{B}/\\partial t$. When a problem involving moving conductors with sliding contacts gives a confusing answer, go back to those two. See the limitations section below.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The law, in three forms',
      blocks: [
        { kind: 'equation',
          tex: '\\mathcal{E} = -\\frac{\\dd \\Phi_B}{\\dd t}, \\qquad \\Phi_B = \\int_S \\vec{B}\\cdot \\dd\\vec{A}',
          name: 'Faraday\u2019s law of induction',
          meaning: `The EMF around a closed loop equals minus the rate of change of magnetic flux through any surface bounded by that loop. Flux is the field integrated over area, counting only the component perpendicular to the surface. The minus sign is Lenz's law and is not decoration: it is required by energy conservation, and it is covered in [[em-05|Lenz's law and the origin of load]].`,
          symbols: [
            { sym: '\\mathcal{E}', desc: 'electromotive force around the loop', unit: 'V' },
            { sym: '\\Phi_B', desc: 'magnetic flux through the loop', unit: 'Wb' },
            { sym: '\\vec{B}', desc: 'magnetic flux density', unit: 'T = Wb/m\u00b2' },
          ] },
        { kind: 'equation',
          tex: '\\mathcal{E} = -N\\frac{\\dd \\Phi_B}{\\dd t} = -\\frac{\\dd \\lambda}{\\dd t}',
          name: 'With N turns: flux linkage',
          meaning: `Each turn encircles the flux, so the EMFs of the turns add in series. The product $\\lambda = N\\Phi_B$ is called flux linkage and is the more fundamental quantity for a real winding, because in a practical coil not every turn links exactly the same flux — the shortfall is leakage, and it is what gives a transformer its series reactance.`,
          symbols: [
            { sym: 'N', desc: 'number of series turns', unit: '' },
            { sym: '\\lambda', desc: 'flux linkage', unit: 'Wb-turns' },
          ] },
        { kind: 'equation',
          tex: '\\nabla\\times\\vec{E} = -\\frac{\\partial\\vec{B}}{\\partial t}',
          name: 'Differential form \u2014 the third Maxwell equation',
          meaning: `The local statement, valid at every point in space with no circuit mentioned anywhere: a time-varying magnetic field is accompanied by an electric field that curls around it. This is the form used in field solvers, in deriving [[em-08|electromagnetic waves]], and in every eddy-current calculation. The integral form follows by applying Stokes' theorem over a surface.`,
          symbols: [
            { sym: '\\nabla\\times', desc: 'curl \u2014 local circulation per unit area', unit: '' },
          ] },
        { kind: 'derivation',
          title: 'Motional EMF: the Blv rule',
          steps: [
            { tex: '\\vec{F} = q\\vec{v}\\times\\vec{B}', why: 'A charge carrier inside a conductor moving with velocity $\\vec{v}$ through field $\\vec{B}$ feels the magnetic Lorentz force. No external electric field is involved.' },
            { tex: 'F = qvB \\quad (\\vec{v}\\perp\\vec{B})', why: 'Taking the velocity perpendicular to the field, which maximises the cross product and is the usual arrangement in a machine.' },
            { tex: '\\mathcal{E} = \\frac{W}{q} = \\frac{F\\ell}{q} = B\\ell v', why: 'EMF is work per unit charge. Moving a charge along the length $\\ell$ of the conductor against nothing but this force gives $F\\ell/q$.' },
            { tex: '\\mathcal{E} = \\frac{\\dd\\Phi}{\\dd t} = \\frac{B\\,\\dd A}{\\dd t} = \\frac{B\\ell\\,\\dd x}{\\dd t} = B\\ell v', why: 'And the flux-rule route to the same answer: the circuit\u2019s area sweeps at rate $\\ell\\,\\dd x/\\dd t$. Two different physical arguments, one result \u2014 which is the consistency noted above.' },
          ],
          result: `$\\mathcal{E} = B\\ell v$ is the design equation for every linear generator and the starting point for rotating machines, where $v = \\omega r$ for a conductor at radius $r$. A generator's output is set by field strength, active conductor length and speed \u2014 which is why machines are long, why the air gap is kept small, and why speed is fixed by the required frequency.` },
      ],
    },
    {
      stage: 'mathematics',
      title: 'The equation engineers actually use',
      blocks: [
        { kind: 'prose', text: `In power engineering the field is almost always sinusoidal, and specialising Faraday's law to that case gives the single most-used formula in transformer and machine design.` },
        { kind: 'derivation',
          title: 'The EMF equation for sinusoidal flux',
          steps: [
            { tex: '\\Phi(t) = \\Phi_{\\max}\\sin\\omega t', why: 'Assume sinusoidal flux at angular frequency $\\omega = 2\\pi f$. In a transformer this is imposed by the applied voltage; in a machine it results from rotation.' },
            { tex: 'e(t) = -N\\frac{\\dd\\Phi}{\\dd t} = -N\\omega\\Phi_{\\max}\\cos\\omega t', why: 'Differentiating. Note the EMF leads the flux by 90\u00b0 \u2014 which is where the magnetising current\u2019s quadrature relationship comes from.' },
            { tex: 'E_{\\max} = N\\omega\\Phi_{\\max} = 2\\pi f N \\Phi_{\\max}', why: 'The peak value of the cosine term.' },
            { tex: 'E_{\\mathrm{rms}} = \\frac{2\\pi f N \\Phi_{\\max}}{\\sqrt{2}} = 4.44\\, f N \\Phi_{\\max}', why: 'Converting to RMS, since every rating plate and every measurement is in RMS. The constant $2\\pi/\\sqrt{2} = 4.44$ is worth memorising.' },
            { tex: 'E_{\\mathrm{rms}} = 4.44\\, f N B_{\\max} A_{\\mathrm{core}}', why: 'Writing the flux as flux density \u00d7 core area, because $B_{\\max}$ is what the core material limits and $A$ is what the designer chooses.' },
          ],
          result: `This one relation drives the whole sizing chain. The core material saturates at a particular $B_{\\max}$ — around 1.7 T for grain-oriented silicon steel. Frequency is given. So for a required voltage, the product $N \\cdot A$ is fixed: more turns or a bigger core, trading copper against iron. It also explains why aircraft and military systems use 400 Hz: at eight times the frequency, the same voltage needs one eighth of the $NA$ product, so the transformer is dramatically smaller and lighter.` },
        { kind: 'example',
          title: 'Turns for a transformer winding',
          given: `A single-phase 50 Hz transformer has a core of cross-sectional area $A = 0.012\\ \\text{m}^2$, made of silicon steel operated at a peak flux density of $1.6\\ \\text{T}$. The primary is to be rated $11\\ \\text{kV}$ and the secondary $400\\ \\text{V}$.`,
          find: `The turns on each winding, the volts per turn, and what happens if the same transformer is energised from a 60 Hz supply at the same voltage.`,
          steps: [
            { text: `**Volts per turn** follows directly from the EMF equation with $N = 1$:`,
              tex: 'E_{\\text{turn}} = 4.44 \\times 50 \\times 1.6 \\times 0.012 = 4.26\\ \\mathrm{V/turn}' },
            { text: `**Primary turns:**`,
              tex: 'N_1 = \\frac{11000}{4.26} = 2581\\ \\text{turns}' },
            { text: `**Secondary turns:**`,
              tex: 'N_2 = \\frac{400}{4.26} = 93.9 \\to 94\\ \\text{turns}' },
            { text: `**Rounding matters.** Turns must be whole numbers. Taking $N_2 = 94$ and keeping the ratio exact gives $N_1 = 94 \\times 11000/400 = 2585$ turns. The resulting flux density is $1.6 \\times 2581/2585 = 1.598\\ \\text{T}$ — a negligible change, but on a small transformer with few turns the rounding can shift $B_{\\max}$ by several per cent and must be checked against saturation.` },
            { text: `**At 60 Hz, same voltage.** Rearranging the EMF equation for flux density with $N$, $A$ and $V$ all fixed, $B_{\\max} \\propto 1/f$:`,
              tex: 'B_{\\max,60} = 1.6 \\times \\frac{50}{60} = 1.33\\ \\mathrm{T}' },
          ],
          answer: `About 2585 primary turns and 94 secondary turns, at $4.26\\ \\text{V/turn}$. Run at 60 Hz on the same voltage the core works at only 1.33 T — further from saturation, with lower magnetising current and lower hysteresis loss per cycle.`,
          check: `The reverse case is the dangerous one, and it is a classic field error. A transformer designed for 60 Hz and energised at the same voltage on a 50 Hz supply sees $B_{\\max}$ rise by 60/50 = 1.2, from 1.6 T to 1.92 T. That is deep into saturation: the magnetising current ceases to be sinusoidal and rises sharply, the transformer draws heavy distorted current, overheats and hums loudly. This is why nameplates specify frequency as firmly as voltage, and why the volts-per-hertz ratio is the quantity that must be respected \u2014 the same constraint that governs V/f control of induction motors in [[mach-04|machine torque-speed behaviour]].` },
      ],
    },
    {
      stage: 'applications',
      title: 'What is built on this',
      blocks: [
        { kind: 'prose', text: `**Generation.** Every synchronous generator in every power station. A rotating field sweeps past stationary stator windings, and the flux linking each winding varies sinusoidally. Hydro, coal, gas, nuclear and wind all differ only in what turns the shaft.

**Transformers.** Mutual induction between windings on a shared core, with the turns ratio setting the voltage ratio. The device that made the grid economic.

**Induction motors.** A rotating stator field induces current in a short-circuited rotor, which then experiences a force. Faraday's law supplies the rotor current and the Lorentz force supplies the torque. See [[mach-03|the induction motor]].

**Current measurement without contact.** A current transformer is a Faraday-law device: the primary conductor's field links a secondary winding, giving a scaled replica of the current with galvanic isolation. A Rogowski coil does the same without an iron core, so it cannot saturate and is suited to very large or fast currents.

**Inductive power transfer.** Electric toothbrushes, phone charging pads, and megawatt-scale charging for buses — all loosely coupled transformers with an air gap.

**Metal detection and eddy-current testing.** A changing field induces currents in nearby conductors; those currents produce their own field, which is detected. The same principle finds buried pipes, inspects aircraft structures for cracks, and sorts non-ferrous metal in recycling plants.

**Eddy-current braking.** Moving a conductor through a field induces currents that oppose the motion, giving a frictionless, wear-free retarder used on trains and roller coasters. It cannot hold a vehicle stationary, because at zero speed there is no rate of change — a direct consequence of the law.

**Induction heating and cooking.** Driving a coil at tens of kilohertz induces heavy eddy currents in a conducting pan, heating it directly. Industrially the same method melts metal in a crucible the furnace never touches.

**Transformerless hazards.** The same law induces voltages where you did not want them: in a de-energised line parallel to a live one, in instrument cabling near a busbar, and in pipelines running alongside AC railways. Induced-voltage assessment is a standard part of substation and railway design.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing with it, and against it',
      blocks: [
        { kind: 'prose', text: `**Volts per hertz is the real constraint.** As the worked example shows, $B_{\\max} \\propto V/f$. Every transformer, every machine and every variable-speed drive respects this. A VFD reducing motor speed reduces voltage proportionally for exactly this reason: hold V/f constant and the flux stays constant, which keeps the available torque constant and the core out of saturation.

**Energisation is worse than steady state.** Close a transformer onto a supply at an unfavourable point in the voltage cycle, with residual magnetism in the core from the last de-energisation, and the flux can approach twice its normal peak. The core saturates, the magnetising current rises to several times rated current for a few cycles, and the protection must be designed not to trip on it. Inrush restraint in differential relays exists solely because of this, and point-on-wave switching is used where it matters.

**Leakage flux is not an error, it is a parameter.** Not all flux produced by one winding links the other. The shortfall gives leakage inductance, which appears as series reactance and limits short-circuit current. Transformer designers *choose* the leakage, trading voltage regulation against fault current limitation. See [[mach-02|the transformer equivalent circuit]].

**Eddy currents must be designed against.** The induced electric field also drives currents in the core itself, which dissipate power. Laminating the core — thin sheets, individually insulated — breaks the available loop area and reduces eddy loss roughly as the square of the lamination thickness. At high frequency even laminations are too lossy and ferrite is used instead.

**Loop area governs interference.** Any loop in a signal circuit is an unintentional secondary winding, with EMF proportional to its area and to the rate of change of nearby fields. The standard countermeasures all reduce effective loop area: twisted pairs, routing go and return conductors together, and keeping a solid ground plane under signal traces. This is why a layout mistake can be an EMC failure.

**Open-circuiting a current transformer is dangerous.** A CT's secondary is designed to operate into a near-short. Open it with primary current flowing and the core drives towards saturation, developing a very high voltage across the secondary terminals — potentially lethal, and destructive to the CT. CT secondaries are shorted before any work is done on the circuit.

**Measurement loading changes the measurement.** A search coil or a Rogowski coil draws energy from the field it measures. For most purposes this is negligible; in a high-Q resonant circuit it is not.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where the flux rule misleads',
      blocks: [
        { kind: 'prose', text: `**The circuit must be well defined.** The flux rule requires an unambiguous loop whose enclosed area you can compute. With sliding contacts, rotating discs or deformable circuits, "the circuit" may not be identifiable, and the rule can give the wrong answer. The Faraday disc is the standard example: a rotating conducting disc in an axial field generates a steady EMF between axle and rim, yet there is no obvious changing flux through any fixed loop. The resolution is to abandon the flux rule and use the Lorentz force on the carriers in the moving material, which gives the correct answer immediately.

Feynman gives two further examples — a rocking conducting plate making intermittent contact, and a circuit whose geometry changes discontinuously — where the flux changes but no EMF appears. His conclusion is the one to adopt: the flux rule is a useful consolidation of two laws, not a law in itself.

**Only quasi-static problems are circuit problems.** Faraday's law as written here ignores the displacement-current term that completes [[em-07|Maxwell's equations]]. For circuits small compared with the wavelength this is harmless. Once the dimensions approach a wavelength, the system radiates and must be treated as a field problem, which is where antennas come from.

**Nonlinear and lossy cores break the proportionality.** The derivations above assume flux proportional to current, which fails above saturation and is complicated by hysteresis and eddy currents at all levels. Real design work uses measured B–H curves and loss data, not a constant permeability. See [[em-09|magnetic materials, hysteresis and core loss]].

**Flux linkage, not flux.** For a multi-turn winding it is tempting to write $N\\Phi$ and move on, but in a real coil the turns link different amounts of flux — more at the centre of a solenoid, less at the ends, and differently again with a gapped core. Using $\\lambda$ as the primary quantity and treating $N\\Phi$ as an idealisation avoids a class of errors in machine and transformer work.

**Superconducting loops are a special case.** In a perfectly conducting closed loop, the flux linkage cannot change at all: any attempt induces a current that exactly cancels the change. This is flux conservation, and it is the basis of persistent-current magnets and SQUID magnetometers.` },
        { kind: 'callout', tone: 'limit', title: 'The two statements that never fail', text: `When a problem involving motion and magnetic fields gives a confusing or contradictory answer, stop using the flux rule and go back to the Lorentz force law, $\\vec{F} = q(\\vec{E} + \\vec{v}\\times\\vec{B})$, together with $\\nabla\\times\\vec{E} = -\\partial\\vec{B}/\\partial t$. Those two have no known exceptions. Everything in this lesson is a consequence of them, specialised to circuits that hold still long enough to be called circuits.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'e4q1', type: 'mcq',
      prompt: `A bar magnet is held motionless exactly at the centre of a coil, where the flux linking the coil is at its maximum. The induced EMF is:`,
      choices: [
        { text: `Maximum, because the flux is maximum`, why: 'This is the single most common misconception about induction. The EMF depends on the derivative of the flux, not its value.' },
        { text: `Zero, because the flux is not changing`, correct: true, why: 'Correct. $\\mathcal{E} = -\\dd\\Phi/\\dd t$, and a constant flux has zero derivative however large it is.' },
        { text: `Half its maximum value`, why: 'There is no mechanism that would produce a fraction; a stationary magnet produces nothing at all.' },
        { text: `Maximum but of reversed polarity`, why: 'Reversal applies when the direction of flux change reverses. With no change, there is nothing to reverse.' },
      ],
      solution: `Faraday's law involves the rate of change of flux. A stationary magnet produces a static flux, so $\\dd\\Phi/\\dd t = 0$ and the EMF is zero regardless of the field strength.

This is exactly what Faraday's ring experiment demonstrated on 29 August 1831: the galvanometer kicked when the primary circuit was made and again when it was broken, and read zero while a large steady current flowed. A decade of failed attempts by various experimenters had used steady currents and stationary magnets, which is why nothing had been found.

You can confirm it directly in the induction bench above — hold the magnet still at the coil centre and the EMF trace sits flat at zero.`,
    },
    {
      id: 'e4q2', type: 'numeric',
      prompt: `A 150-turn coil of area $40\\ \\text{cm}^2$ sits in a field perpendicular to its plane. The flux density falls uniformly from $0.80\\ \\text{T}$ to $0.20\\ \\text{T}$ in $30\\ \\text{ms}$. What is the magnitude of the induced EMF, in volts?`,
      answer: 12, unit: 'V', tolerance: 0.02,
      solution: `Flux is $\\Phi = BA$ with $A = 40\\ \\text{cm}^2 = 40\\times10^{-4}\\ \\text{m}^2$.

$$\\Delta\\Phi = \\Delta B \\cdot A = (0.80 - 0.20) \\times 40\\times10^{-4} = 2.4\\times10^{-3}\\ \\text{Wb}$$

$$|\\mathcal{E}| = N\\frac{\\Delta\\Phi}{\\Delta t} = 150 \\times \\frac{2.4\\times10^{-3}}{30\\times10^{-3}} = 150 \\times 0.08 = 12\\ \\text{V}$$

Two things to notice. The change is stated as uniform, so the derivative equals the average and $\\Delta\\Phi/\\Delta t$ is exact rather than an approximation — if the decay were exponential the instantaneous EMF would vary throughout. And the area conversion from cm² to m² is a factor of $10^{-4}$, not $10^{-2}$; getting that wrong gives 1200 V and is a common slip.`,
      hint: `Convert the area to square metres first, then find the total flux change before dividing by the time.`,
    },
    {
      id: 'e4q3', type: 'mcq',
      prompt: `A transformer is designed for 400 V, 60 Hz. It is energised at 400 V from a 50 Hz supply. What happens, and why?`,
      choices: [
        { text: `Nothing significant; the turns ratio is unaffected by frequency`, why: 'The turns ratio is indeed unchanged, but the core flux density is not \u2014 and that is what limits the design.' },
        { text: `Peak flux density rises by 20 %, driving the core towards saturation and causing excessive magnetising current and overheating`, correct: true, why: 'Correct. From the EMF equation, $B_{\\max} \\propto V/f$, so lowering $f$ at fixed $V$ raises $B_{\\max}$ by 60/50 = 1.2.' },
        { text: `The secondary voltage falls by 20 %`, why: 'The voltage ratio is set by the turns ratio, which frequency does not change. The problem appears in the magnetising branch, not the ratio.' },
        { text: `Core loss falls because the frequency is lower`, why: 'Loss per cycle does depend on frequency, but the dominant effect here is the rise in flux density, which increases hysteresis loss steeply and saturates the core.' },
      ],
      solution: `From $E_{\\text{rms}} = 4.44 f N B_{\\max} A$, with $E$, $N$ and $A$ fixed, $B_{\\max} \\propto 1/f$. Reducing the frequency from 60 Hz to 50 Hz raises the peak flux density by a factor of 1.2.

If the design sat at 1.6 T — typical for grain-oriented silicon steel — it now operates at 1.92 T, well into saturation. Above saturation the magnetising current is no longer approximately sinusoidal and its peak rises sharply, so the transformer draws heavy distorted current, dissipates excess core loss, overheats and audibly hums.

The reverse substitution, a 50 Hz design on 60 Hz, is safe from a flux standpoint, which is why 50 Hz equipment can often be used at 60 Hz but not the other way round. The quantity that must be respected is the volts-per-hertz ratio — the same constraint that governs V/f control in variable-speed drives.`,
    },
    {
      id: 'e4q4', type: 'mcq',
      prompt: `Transformer cores are built from thin insulated laminations rather than solid steel. What problem does this solve, and which law creates it?`,
      choices: [
        { text: `It reduces hysteresis loss, caused by domain realignment`, why: 'Hysteresis loss depends on the material and the flux swing, not on how the core is subdivided. Laminating does not help it.' },
        { text: `It reduces eddy-current loss, caused by Faraday\u2019s law inducing circulating currents in the conductive core itself`, correct: true, why: 'Correct. The changing flux induces an EMF in the core material as readily as in a winding, and the core conducts. Subdividing it breaks up the available current loops.' },
        { text: `It makes the core mechanically flexible to absorb vibration`, why: 'Laminations do affect noise, but that is incidental. The reason for lamination is electrical.' },
        { text: `It increases the permeability of the core`, why: 'Permeability is a material property. Lamination actually slightly reduces the effective permeability, through the stacking factor.' },
      ],
      solution: `The induced electric field from a changing flux does not care whether it is inside a copper winding or inside the steel core. Since silicon steel is a conductor, that field drives circulating currents in the core — eddy currents — which dissipate power as heat and also partially oppose the flux.

Laminating restricts the area of any available loop. The eddy loss per unit volume scales roughly with the square of the lamination thickness, so halving the thickness cuts eddy loss by about four. Power transformer laminations are typically 0.23 to 0.35 mm thick, and each sheet carries a thin insulating coating.

At higher frequencies even thin laminations become too lossy, because eddy loss also grows with the square of frequency. Ferrites — ceramic magnetic materials that are electrical insulators — are used instead, which is why a switching converter's transformer looks nothing like a 50 Hz one.`,
    },
    {
      id: 'e4q5', type: 'mcq',
      prompt: `Why is the flux rule $\\mathcal{E} = -\\dd\\Phi/\\dd t$ best regarded as a consolidation of two laws rather than a fundamental law in its own right?`,
      choices: [
        { text: `Because it only applies to sinusoidal quantities`, why: 'It applies to any waveform; the sinusoidal EMF equation is a special case derived from it.' },
        { text: `Because it packages motional EMF (Lorentz force) and transformer EMF (induced electric field) into one statement, and has exceptions when the circuit is not well defined`, correct: true, why: 'Correct. Two different mechanisms give the same answer in ordinary cases, but the packaging fails for sliding contacts, rotating discs and similar geometries.' },
        { text: `Because the minus sign is only an empirical observation`, why: 'The minus sign follows from energy conservation and is on firm ground \u2014 it is Lenz\u2019s law.' },
        { text: `Because flux cannot be measured directly`, why: 'Measurability is not the issue; the logical structure of the law is.' },
      ],
      solution: `Two physically distinct mechanisms produce an EMF. When a circuit moves through a static field, the magnetic part of the Lorentz force $q\\vec{v}\\times\\vec{B}$ drives the carriers. When a stationary circuit sits in a changing field, a genuine induced electric field does it, per $\\nabla\\times\\vec{E} = -\\partial\\vec{B}/\\partial t$.

The flux rule gives the right answer in both cases, which is useful and not accidental — it reflects the fact that electric and magnetic fields are frame-dependent aspects of one object, an observation Einstein used as the opening motivation of his 1905 relativity paper.

But the consolidation requires an unambiguous circuit whose enclosed area can be computed. Where that breaks down — the Faraday disc with its sliding contacts, a rocking plate making intermittent contact — the flux rule can give a wrong answer while the Lorentz force law and the curl equation remain correct. Those two are the fundamental statements; the flux rule is the engineering convenience built from them.`,
    },
  ],

  problems: [
    {
      id: 'e4p1', level: 1,
      statement: `A rectangular loop of wire, $25\\ \\text{cm}$ by $15\\ \\text{cm}$, lies in a uniform field of $0.45\\ \\text{T}$ perpendicular to its plane. In $0.12\\ \\text{s}$ it is rotated through $90°$ so its plane becomes parallel to the field.

Find the average EMF induced. Then explain why a generator rotates continuously rather than through a single quarter turn.`,
      solution: `**Initial flux.** With the field perpendicular to the plane, the flux is maximum:

$$\\Phi_1 = BA = 0.45 \\times (0.25 \\times 0.15) = 0.45 \\times 0.0375 = 1.6875\\times10^{-2}\\ \\text{Wb}$$

**Final flux.** With the plane parallel to the field, no field component passes through the loop:

$$\\Phi_2 = 0$$

**Average EMF.** For a single turn:

$$|\\mathcal{E}_{\\text{avg}}| = \\frac{|\\Delta\\Phi|}{\\Delta t} = \\frac{1.6875\\times10^{-2}}{0.12} = 0.141\\ \\text{V}$$

**Why continuous rotation.** A single quarter turn gives one pulse of EMF and then stops, which is useless as a power source. Continuous rotation makes the flux vary as $\\Phi = \\Phi_{\\max}\\cos\\omega t$, so the EMF is $\\mathcal{E} = \\Phi_{\\max}\\omega\\sin\\omega t$ — a sustained sinusoid.

Two further points follow. First, the EMF is proportional to $\\omega$, so a faster machine of the same size produces more voltage; this is why generators run at high speed and why a hydro generator with a slow turbine needs many poles to reach grid frequency. Second, the peak EMF here would be $\\Phi_{\\max}\\omega$ rather than the average $0.141\\ \\text{V}$: for a quarter turn in 0.12 s, $\\omega = (\\pi/2)/0.12 = 13.1\\ \\text{rad/s}$, giving a peak of $1.6875\\times10^{-2} \\times 13.1 = 0.221\\ \\text{V}$. The average over a quarter cycle is $2/\\pi$ of the peak, which checks out: $0.221 \\times 0.637 = 0.141\\ \\text{V}$.`,
      answer: `$0.141\\ \\text{V}$ average. Continuous rotation converts a single pulse into a sustained sinusoid whose amplitude is proportional to speed.`,
    },
    {
      id: 'e4p2', level: 2,
      statement: `A conducting bar of length $\\ell = 0.40\\ \\text{m}$ slides on frictionless rails at $v = 6.0\\ \\text{m/s}$ through a field $B = 0.30\\ \\text{T}$ perpendicular to the plane of the rails. The rails are connected through a resistance $R = 2.4\\ \\Omega$; the bar and rails are ideal.

Find the EMF, the current, the power dissipated, and the mechanical force needed to keep the bar moving at constant speed. Show explicitly that mechanical input equals electrical output.`,
      solution: `**EMF, by the motional rule:**

$$\\mathcal{E} = B\\ell v = 0.30 \\times 0.40 \\times 6.0 = 0.72\\ \\text{V}$$

**Current:**

$$I = \\frac{\\mathcal{E}}{R} = \\frac{0.72}{2.4} = 0.30\\ \\text{A}$$

**Electrical power dissipated:**

$$P_{\\text{elec}} = I^2 R = 0.09 \\times 2.4 = 0.216\\ \\text{W}$$

**Force on the bar.** The bar now carries current $I$ in field $B$, so it experiences a force $F = BI\\ell$:

$$F = 0.30 \\times 0.30 \\times 0.40 = 0.036\\ \\text{N}$$

By [[em-05|Lenz's law]] this force opposes the motion. To maintain constant speed, an external agent must supply an equal and opposite force of $0.036\\ \\text{N}$.

**Mechanical power:**

$$P_{\\text{mech}} = Fv = 0.036 \\times 6.0 = 0.216\\ \\text{W}$$

**The two agree exactly.** This is not a coincidence and it is worth seeing algebraically:

$$P_{\\text{mech}} = Fv = (BI\\ell)v = I(B\\ell v) = I\\mathcal{E} = P_{\\text{elec}}$$

**Why this matters.** This is a complete generator in miniature, and it demonstrates the mechanism by which electrical load becomes mechanical load. Increase $R$ and the current falls, the opposing force falls, and the bar becomes easier to push — but delivers less power. Short the rails ($R \\to 0$) and the current, the opposing force and the required mechanical power all rise sharply.

That is exactly what happens in a real generator: switching on more electrical load makes the turbine harder to turn. Without the minus sign in Faraday's law there would be no opposing force, the bar would need no pushing, and we would have unlimited free electricity. The sign is energy conservation expressing itself, and this problem is the cleanest demonstration of it in the whole subject.`,
      answer: `$\\mathcal{E} = 0.72\\ \\text{V}$, $I = 0.30\\ \\text{A}$, $P = 0.216\\ \\text{W}$, $F = 0.036\\ \\text{N}$ — and $Fv = I\\mathcal{E}$ identically, which is the generator principle in one line.`,
    },
    {
      id: 'e4p3', level: 3,
      statement: `A current transformer has a toroidal core of mean circumference $0.18\\ \\text{m}$ and cross-section $2.4\\ \\text{cm}^2$, with 200 secondary turns wound on it and a single primary conductor passing through. It is specified for 1000 A primary at 50 Hz, with a secondary burden of $1.0\\ \\Omega$ (including the lead resistance). The core saturates at $1.5\\ \\text{T}$.

Find the secondary current and the voltage developed across the burden. Then estimate the voltage that would appear if the secondary were accidentally open-circuited at rated primary current, and explain the mechanism and the hazard.`,
      solution: `**Secondary current.** A CT works on ampere-turn balance: the primary and secondary ampere-turns are equal and opposite, apart from the small magnetising component.

$$I_2 = I_1 \\frac{N_1}{N_2} = 1000 \\times \\frac{1}{200} = 5.0\\ \\text{A}$$

This is why CT secondaries are conventionally rated 5 A or 1 A.

**Burden voltage in normal operation:**

$$V_2 = I_2 Z_b = 5.0 \\times 1.0 = 5.0\\ \\text{V}$$

**Core flux in normal operation.** Rearranging the EMF equation:

$$\\Phi_{\\max} = \\frac{V_2}{4.44 f N_2} = \\frac{5.0}{4.44 \\times 50 \\times 200} = 1.126\\times10^{-4}\\ \\text{Wb}$$

$$B_{\\max} = \\frac{\\Phi_{\\max}}{A} = \\frac{1.126\\times10^{-4}}{2.4\\times10^{-4}} = 0.47\\ \\text{T}$$

Comfortably below the 1.5 T saturation limit, with a factor of about three in hand — which is roughly what a CT's accuracy limit factor is protecting.

**Now open-circuit the secondary.** The secondary current is forced to zero, so its opposing ampere-turns vanish. The primary's 1000 A·turns are now entirely magnetising ampere-turns, with nothing to cancel them. The core is driven hard into deep saturation on every half cycle.

**What the secondary voltage becomes.** In saturation the flux can no longer follow the magnetising force, so $\\Phi$ becomes a roughly trapezoidal waveform: nearly flat at $\\pm\\Phi_{\\text{sat}}$ for most of the cycle, with very rapid transitions as the core reverses. Since $e = -N\\,\\dd\\Phi/\\dd t$, the EMF becomes a train of narrow, very tall spikes at each reversal.

Estimate the magnitude. If the full saturation flux swing $2\\Phi_{\\text{sat}}$ occurs in a fraction $k$ of a half cycle:

$$\\Phi_{\\text{sat}} = B_{\\text{sat}}A = 1.5 \\times 2.4\\times10^{-4} = 3.6\\times10^{-4}\\ \\text{Wb}$$

$$e_{\\text{peak}} \\approx N_2\\frac{2\\Phi_{\\text{sat}}}{k \\times 0.01} = 200 \\times \\frac{7.2\\times10^{-4}}{0.01k} = \\frac{14.4}{k}\\ \\text{V}$$

For a reasonably abrupt transition occupying perhaps 2 % of the half cycle, $k = 0.02$ and the peak is of order 700 V. For a sharper transition it is higher still, and real measurements on open-circuited CTs routinely show peaks of several kilovolts.

**The hazard, stated plainly.** Several kilovolts of peak voltage appears across the secondary terminals of a device whose insulation is designed for a few volts, in a location where a technician may be working with a terminal block in hand. The consequences are electric shock, flashover, destruction of the CT insulation, and permanent magnetisation of the core which degrades its accuracy even after the fault is cleared.

**Why the mechanism is specific to current transformers.** A voltage transformer is a voltage-driven device: the applied primary voltage fixes the flux, and opening the secondary simply removes the load, leaving only magnetising current. A CT is a *current-driven* device: the primary current is imposed by the power circuit and is utterly unaffected by anything the CT does. There is no mechanism by which the CT can reduce its own excitation. The secondary short circuit is not a load — it is the condition the device requires in order to function.

**Hence the rule.** CT secondaries are fitted with shorting links, and the link is closed before any work on the secondary circuit. The inverse rule applies to voltage transformers: never short a VT secondary. Both rules follow from which quantity the device is driven by, which is why they are opposite and why conflating them is dangerous.`,
      answer: `$I_2 = 5.0\\ \\text{A}$ into $5.0\\ \\text{V}$ across the burden, with the core at 0.47 T against a 1.5 T limit. Open-circuited, the core saturates and the secondary EMF becomes a spike train of order 700 V peak or more — lethal, and destructive to the CT. CT secondaries are shorted before work; VT secondaries never are.`,
    },
  ],
}
