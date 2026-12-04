import type { WrittenLesson } from './index'

export const circ09: WrittenLesson = {
  id: 'circ-09',
  sections: [
    {
      stage: 'history',
      title: 'The Atlantic cable, and a crisis of timing',
      blocks: [
        { kind: 'prose', text: `Until the 1850s nothing in electrical practice was fast enough for the finite speed of a circuit's response to matter. Then came the submarine telegraph, and the problem arrived all at once.

In 1854 Michael Faraday examined a long telegraph cable and noticed that a sharp pulse sent in at one end emerged at the other smeared out and delayed — an effect contemporaries called retardation. A cable is a conductor surrounded by insulation surrounded by seawater: that is a capacitor distributed along its whole length, charged through the conductor's own resistance. The cable was an RC network, and nobody had intended to build one.

William Thomson — later Lord Kelvin — analysed it in 1855 and derived what became known as the law of squares: the time for a signal to reach a recognisable level grows with the *square* of the cable's length. Doubling the length of an Atlantic cable would quarter its signalling rate. This was not an inconvenience; it was a commercial threat to a project costing a substantial fraction of a national budget.` },
        { kind: 'callout', tone: 'history', title: 'The expensive way to learn circuit theory', text: `The 1858 Atlantic cable did work, briefly. The project's chief electrician, Wildman Whitehouse, rejected Kelvin's analysis and attacked the retardation problem by brute force, applying induction-coil pulses of around 2 kV to push signals through faster. The insulation failed within weeks and the cable was destroyed. The successful 1866 cable used Kelvin's approach instead: a sensitive mirror galvanometer that could detect a very small, slow signal, rather than a large, fast one. Understanding the time constant was worth more than any amount of voltage.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why a theory of transients became unavoidable',
      blocks: [
        { kind: 'prose', text: `[[circ-01|Ohm's law]] and [[circ-02|Kirchhoff's laws]] describe circuits in which nothing is changing. That covers a great deal of nineteenth-century practice and almost nothing of modern practice.

Three forces made transient analysis compulsory. Telegraphy and then telephony needed to know how fast a circuit could signal. Power switching needed to know what happens in the instant a circuit is made or broken — because that instant is when equipment is destroyed. And instrumentation needed to know how long to wait before a reading is trustworthy.

All three questions are the same question: given a circuit containing an element that stores energy, how does it get from one steady state to another? The answer, for a single storage element, is always the same exponential, and it is characterised by a single number.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'What a capacitor and an inductor each refuse to do',
      blocks: [
        { kind: 'prose', text: `Everything in this lesson follows from two constitutive relations, and each one implies a constraint that the rest of the circuit must accommodate.

For a capacitor, charge is proportional to voltage, so current is proportional to the *rate of change* of voltage:

A capacitor's voltage cannot change instantaneously, because that would require infinite current.

For an inductor, flux linkage is proportional to current, and [[em-04|Faraday's law]] makes voltage proportional to the rate of change of current:

An inductor's current cannot change instantaneously, because that would require infinite voltage.

These two statements are the *continuity conditions*, and they are what makes transient problems solvable: they tell you the value of one variable at the instant immediately after a switching event, which is exactly the initial condition the differential equation needs.` },
        { kind: 'equation',
          tex: 'i_C = C\\frac{\\dd v_C}{\\dd t}, \\qquad v_L = L\\frac{\\dd i_L}{\\dd t}',
          name: 'The two storage elements',
          meaning: `Each element relates a variable to the derivative of another. Insert either into a loop equation and the loop equation becomes a differential equation — which is the entire reason transients exist as a topic. Note the duality: the two expressions are the same statement with voltage and current exchanged, and C exchanged for L. Every result in this lesson comes in a pair for the same reason.`,
          symbols: [
            { sym: 'C', desc: 'capacitance', unit: 'F' },
            { sym: 'L', desc: 'inductance', unit: 'H' },
            { sym: 'v_C, i_L', desc: 'the continuous variables \u2014 those that cannot jump', unit: 'V, A' },
          ] },
      ],
    },
    {
      stage: 'intuition',
      title: 'Why exponential, and nothing else',
      blocks: [
        { kind: 'prose', text: `Consider a capacitor charging through a resistor towards a supply voltage $V_s$. At any instant, the current is set by how much voltage is *left* across the resistor — that is, by how far the capacitor still has to go. And that current is what closes the remaining gap.

So the rate of approach is proportional to the distance remaining.

That single sentence has exactly one family of solutions, and it is the exponential. Any process in which the speed of change is proportional to how much change is left produces the same curve: radioactive decay, a cooling cup of coffee, a bank balance under compound interest, a capacitor charging. It is the most common curve in physics for a structural reason, not a coincidental one.

Two consequences follow immediately, and both are worth internalising.

**The process never formally finishes.** The gap shrinks by the same *fraction* in each equal interval, so it never reaches zero. Engineering convention takes five time constants — 99.3 % — as settled.

**The time constant does not depend on how hard you drive it.** Double the supply voltage and every value on the curve doubles, but the timing is untouched. The time constant is a property of the network; the drive only sets the scale.` },
        { kind: 'sim', sim: 'rc-transient', title: 'First-order transient bench', caption: 'The same exponential, in RC and RL form. Switch between them and watch which variable rises and which decays \u2014 that swap is duality made visible.', task: 'Set R = 1 k\u03a9 and C = 100 \u00b5F and find \u03c4 on the trace, then confirm the curve passes 63 % there. Now double R and double C in turn: both double \u03c4, as the product says they must. Finally change the supply voltage and watch the timing stay exactly where it was \u2014 \u03c4 belongs to the network, not to the drive.' },
      ],
    },
    {
      stage: 'physics',
      title: 'Where the energy actually goes',
      blocks: [
        { kind: 'prose', text: `A capacitor stores energy in the electric field in its dielectric; an inductor stores it in the magnetic field in and around its winding. During a transient, energy moves between the source, the store and the resistance — and the accounting holds a genuine surprise.` },
        { kind: 'derivation',
          title: 'The charging efficiency of an RC circuit',
          steps: [
            { tex: 'W_{\\text{source}} = \\int_0^{\\infty} V_s\\, i\\,\\dd t = V_s \\int_0^{\\infty} \\frac{V_s}{R}\\e^{-t/RC}\\dd t = V_s \\cdot C V_s = C V_s^{2}', why: 'Total energy delivered by the source: the integral of its voltage times the current it supplies. The integral of the exponential is $RC$, and the $R$ cancels.' },
            { tex: 'W_{C} = \\tfrac{1}{2} C V_s^{2}', why: 'Energy finally stored in the capacitor, from the standard expression. This is half of what the source supplied.' },
            { tex: 'W_{R} = W_{\\text{source}} - W_C = \\tfrac{1}{2} C V_s^{2}', why: 'The remainder must have been dissipated in the resistance \u2014 and it is exactly the other half.' },
          ],
          result: `Charging a capacitor from a fixed voltage source through a resistance is **50 % efficient, regardless of the resistance**. Halve $R$ and the transient is twice as fast with twice the peak current, and precisely the same energy is lost. There is no way to improve it by choosing a better resistor, which is a genuinely counter-intuitive result and an important one: it is why high-current capacitor charging is done with a switching converter or an inductor rather than a resistor, and why pre-charge resistors in a DC link are sized for *energy* as well as current.` },
        { kind: 'callout', tone: 'rigour', title: 'The inductive counterpart is nastier', text: `Break the current in an inductor and the stored $\\frac{1}{2}LI^2$ has to go somewhere in whatever time the switch takes to open. Since $v_L = L\\,\\dd i/\\dd t$, a fast interruption produces a very large voltage \u2014 which is what strikes an arc across opening contacts, punches through a transistor, or, used deliberately, fires a spark plug or a flyback converter. An inductor carrying current is a loaded spring; opening the circuit is releasing it.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The first-order solution',
      blocks: [
        { kind: 'derivation',
          title: 'Solving the series RC circuit',
          steps: [
            { tex: 'V_s = v_R + v_C = iR + v_C', why: 'Kirchhoff\u2019s voltage law around the loop after the switch closes.' },
            { tex: 'V_s = RC\\frac{\\dd v_C}{\\dd t} + v_C', why: 'Substituting $i = C\\,\\dd v_C/\\dd t$. One unknown, one first-order linear ODE.' },
            { tex: 'RC\\frac{\\dd v_C}{\\dd t} = V_s - v_C \;\\Rightarrow\; \\frac{\\dd v_C}{V_s - v_C} = \\frac{\\dd t}{RC}', why: 'Separating variables \u2014 legitimate because the equation is linear with constant coefficients.' },
            { tex: '-\\ln(V_s - v_C) = \\frac{t}{RC} + k', why: 'Integrating both sides. $k$ is fixed by the initial condition.' },
            { tex: 'v_C(0^{+}) = 0 \;\\Rightarrow\; k = -\\ln V_s', why: 'The continuity condition: the capacitor was uncharged, and its voltage cannot jump, so it is still zero immediately after the switch closes. This is the step that makes the problem well posed.' },
            { tex: 'v_C(t) = V_s\\left(1 - \\e^{-t/RC}\\right)', why: 'Rearranging. The time constant $\\tau = RC$ appears as the natural unit of time for this circuit.' },
            { tex: 'i(t) = C\\frac{\\dd v_C}{\\dd t} = \\frac{V_s}{R}\\e^{-t/RC}', why: 'Differentiating gives the current, which starts at $V_s/R$ \u2014 as though the capacitor were a short circuit \u2014 and decays to zero, as though it were an open circuit. Those two limits are worth remembering as a shortcut.' },
          ],
          result: `The general first-order response can be written down without solving anything, once you know three quantities: the initial value, the final value and the time constant.` },
        { kind: 'equation',
          tex: 'x(t) = x_{\\infty} + \\left(x_{0} - x_{\\infty}\\right)\\e^{-t/\\tau}',
          name: 'The universal first-order response',
          meaning: `Every single-storage-element transient has this form, for any variable $x$ in the circuit. Find the value just after switching ($x_0$, using the continuity condition), find the value long after ($x_\\infty$, by DC analysis with the capacitor open or the inductor shorted), find the time constant, and write the answer down. No differential equation needs to be solved again.`,
          symbols: [
            { sym: 'x_0', desc: 'value immediately after the switching event', unit: '' },
            { sym: 'x_{\\infty}', desc: 'final steady-state value', unit: '' },
            { sym: '\\tau', desc: 'RC, or L/R', unit: 's' },
          ] },
        { kind: 'table',
          caption: 'Settling against time constants. The right-hand column is why oscilloscope probes, ADC front ends and relay timing are all specified in time constants.',
          head: ['Elapsed time', 'Fraction of final value', 'Fraction remaining'],
          rows: [
            ['1 \u03c4', '63.2 %', '36.8 %'],
            ['2 \u03c4', '86.5 %', '13.5 %'],
            ['3 \u03c4', '95.0 %', '5.0 %'],
            ['5 \u03c4', '99.33 %', '0.67 %'],
            ['7 \u03c4', '99.91 %', '0.09 %'],
            ['10 \u03c4', '99.995 %', '45 ppm \u2014 about 14-bit settling'],
          ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Technique, and the shortcut',
      blocks: [
        { kind: 'prose', text: `For any first-order circuit, however it is drawn, the procedure is mechanical:

1. Find the state variable's value just before switching, and carry it across using continuity: $v_C(0^+) = v_C(0^-)$ and $i_L(0^+) = i_L(0^-)$.
2. Find the final steady state, treating the capacitor as an open circuit or the inductor as a short.
3. Find $\\tau$ from the resistance *seen by the storage element* with sources suppressed — which is a [[circ-07|Thévenin resistance]] calculation, not simply whatever resistor is drawn next to it.
4. Write the universal form.

Step 3 is where mistakes happen. The time constant uses the equivalent resistance across the element's terminals, with independent voltage sources replaced by short circuits and current sources by open circuits.` },
        { kind: 'example',
          title: 'Pre-charging a DC link',
          given: `A 400 V DC bus feeds a converter with a $2200\\ \\mu\\text{F}$ link capacitor. To avoid a destructive inrush at power-up, the capacitor is charged through a pre-charge resistor of $47\\ \\Omega$, which is then bypassed by a contactor.`,
          find: `The peak inrush current, the time to reach 95 % of 400 V, the energy dissipated in the resistor, and whether a 5 W resistor is adequate.`,
          steps: [
            { text: `**Peak current.** At $t=0^+$ the capacitor voltage is still zero, so the full 400 V appears across the resistor:`,
              tex: 'I_{\\text{peak}} = \\frac{400}{47} = 8.51\\ \\mathrm{A}' },
            { text: `**Time constant:**`,
              tex: '\\tau = RC = 47 \\times 2200\\times10^{-6} = 0.1034\\ \\mathrm{s}' },
            { text: `**Time to 95 %** is three time constants:`,
              tex: 't_{95\\%} = 3\\tau = 0.310\\ \\mathrm{s}' },
            { text: `**Energy in the resistor.** From the result derived above, it equals the energy stored, independent of $R$:`,
              tex: 'W_R = \\tfrac{1}{2}CV^{2} = \\tfrac{1}{2}\\times 2200\\times10^{-6}\\times 400^{2} = 176\\ \\mathrm{J}' },
            { text: `**Is 5 W adequate?** The question is wrong as posed — this is a pulse, not continuous dissipation. 176 J delivered in about 0.3 s is an average of nearly 570 W during the event. What matters is the resistor's single-pulse energy rating and its thermal mass, not its continuous power rating.` },
          ],
          answer: `$8.5\\ \\text{A}$ peak, $0.31\\ \\text{s}$ to 95 %, and $176\\ \\text{J}$ into the resistor on every power-up. A 5 W resistor is the wrong specification to be looking at: you need a pulse-rated wirewound part specified in joules, and you must also check the duty cycle — if the system is power-cycled repeatedly the resistor may not cool between events.`,
          check: `Sanity check the peak current against the alternative: without the resistor, the inrush would be limited only by supply and wiring impedance, perhaps tens of milliohms, giving thousands of amperes. That would weld the contactor contacts and very likely rupture the capacitor. The resistor reduces an uncontrolled fault-level current to a manageable 8.5 A, at the cost of 176 J and a third of a second \u2014 which is exactly the trade every pre-charge circuit makes.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where first-order transients are the whole design',
      blocks: [
        { kind: 'prose', text: `**Deliberate delay.** RC networks set timing in oscillators, monostables, power-on reset circuits and switch debouncing. A mechanical switch bounces for a few milliseconds; a 10 ms RC plus a Schmitt trigger makes the bounce invisible.

**Snubbers.** An RC snubber across a switch or a diode absorbs the energy of circuit inductance at turn-off, limiting the voltage rate of rise and preventing both arcing and device failure. Sizing one is a first-order energy calculation.

**Pre-charge and soft start.** As in the worked example, for any converter with a large DC link.

**Measurement front ends.** A sample-and-hold or an ADC input must settle to within the converter's resolution before conversion. Twelve-bit settling needs about $8.3\\tau$; sixteen-bit needs about $11.1\\tau$. This is why high-speed data acquisition demands low source impedance, and why probing a circuit with a long cable corrupts the measurement.

**Oscilloscope probes.** A 10:1 probe is a compensated divider: the resistive ratio and the capacitive ratio must give the same division, or the step response overshoots or sags. The adjustment screw on a probe is matching two time constants.

**Transmission line charging.** The Ferranti effect — a lightly loaded long line having a higher receiving-end voltage than sending-end — is the distributed cousin of the capacitor charging problem, treated in [[ps-02|transmission and distribution lines]].

**Protection timing.** Electromechanical and static relays use RC timing for definite-time and inverse-time characteristics, and the grading study in [[ps-08|protection coordination]] is a timing analysis at heart.

**Safety.** A charged DC link capacitor is lethal, and it discharges on its own time constant through whatever leakage path exists — which may be hours. Bleeder resistors are fitted so that the time constant is bounded; standards typically require discharge to a safe voltage within a specified time after isolation.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Judgement, not just arithmetic',
      blocks: [
        { kind: 'prose', text: `**Pick the right dominant pole.** Real circuits have many time constants — parasitic capacitances, lead inductances, layers of filtering. Usually one dominates and the rest can be ignored, and recognising which one is a judgement that separates a usable estimate from an unusable simulation. If two time constants are within a factor of about three of each other, you no longer have a first-order problem.

**Beware the component that is not what it says.** A Class 2 ceramic capacitor marked $10\\ \\mu\\text{F}$ X7R can lose more than half its capacitance under DC bias at its rated voltage, and more again with temperature and ageing. Timing designed on the nameplate value will be wrong by a factor approaching two. Film and Class 1 ceramic parts behave; Class 2 parts are for decoupling, not timing.

**Beware the inductor that saturates.** $\\tau = L/R$ assumes constant $L$. Past the saturation current, the core's permeability collapses, inductance falls sharply, and the current rises much faster than predicted — often to destruction. This is a leading failure mode in switching converters and is why inductor datasheets plot inductance against current.

**Account for real parasitics.** An electrolytic capacitor's equivalent series resistance adds to the circuit resistance and, more importantly, dissipates ripple power internally and heats the part. Series inductance limits how fast it can respond at all. For a fast transient, an electrolytic is not a capacitor so much as an RLC network.

**Dielectric absorption is real and sometimes dangerous.** Discharge a large capacitor to zero, disconnect the shunt, and the terminal voltage will recover over minutes as charge trapped in the dielectric relaxes — potentially to tens of volts on a high-voltage part. Maintenance procedure is therefore to short the terminals and *leave the short in place*, not simply to check for zero volts. In precision sample-and-hold circuits the same effect appears as a slow error that is not explained by leakage.

**Check the lumped assumption.** Treating a circuit as R, L and C elements requires it to be electrically small compared with the wavelengths involved. At 50 Hz the wavelength is 6000 km, so a substation is comfortably lumped. At 1 GHz the wavelength is 30 cm, and a 5 cm PCB trace is a transmission line, not a wire. Kelvin's cable problem was precisely a case where the lumped model fails and a distributed one is required.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Where the first-order model stops',
      blocks: [
        { kind: 'prose', text: `**Two storage elements make it second order.** Add an inductor to an RC circuit and the response can overshoot, ring or be critically damped. It is no longer characterised by a single number but by a damping ratio and a natural frequency. That is [[circ-10|the RLC circuit]], and the behaviour is qualitatively different — a first-order circuit can never overshoot its final value, while a second-order one routinely does.

**Distributed systems have no single time constant.** A long cable is not one R and one C but a continuum of both, and its response is governed by a partial differential equation. Kelvin's law of squares is the signature of a diffusion process, not an exponential one.

**Nonlinearity breaks superposition.** A circuit containing a diode, a saturating inductor or a bias-dependent capacitor cannot be solved by the universal first-order form. Piecewise analysis — treating the circuit as linear within each interval and matching conditions at the boundaries — is the standard tool, and it is how every switching converter in [[pe-03|the buck converter]] is analysed.

**Switching is not instantaneous.** The analysis assumes an ideal switch changing state in zero time. A real transistor takes tens of nanoseconds, during which it is neither on nor off and is dissipating heavily. For slow circuits this is irrelevant; for [[pe-10|switching loss calculations]] it is the entire subject.

**Initial conditions may not be what you assume.** The continuity conditions are exact, but only if you have correctly identified the state just before switching. A capacitor you believe to be discharged may not be, and a circuit that has been running may have stored energy in places the schematic does not emphasise. Most transient-analysis errors in practice are initial-condition errors, not algebra errors.` },
        { kind: 'callout', tone: 'limit', title: 'What to take forward', text: `The first-order exponential is the simplest non-trivial dynamic behaviour in all of electrical engineering, and it is worth knowing cold \u2014 because every more complicated response is built out of it. A second-order circuit is two first-order modes; a transfer function is a collection of poles, each contributing one exponential; the state-space models in [[adv-02|state-space modelling]] are a matrix of coupled first-order equations. Learn this curve properly and a great deal of later material becomes recognition rather than new work.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'c9q1', type: 'mcq',
      prompt: `A capacitor charges through a resistor from a 10 V supply with $\\tau = 2\\ \\text{ms}$. The supply is changed to 20 V and the circuit is reset. The time taken to reach 63 % of the final value is now:`,
      choices: [
        { text: `1 ms \u2014 the higher voltage drives it faster`, why: 'Doubling the drive doubles both the current and the target, so the timing is unchanged.' },
        { text: `2 ms \u2014 unchanged`, correct: true, why: 'Correct. $\\tau = RC$ contains no reference to the source. The curve rescales vertically and keeps its timing.' },
        { text: `4 ms \u2014 there is more voltage to accumulate`, why: 'There is twice as much to accumulate, but twice the current is available to do it. They cancel exactly.' },
        { text: `It depends on the capacitor\u2019s voltage rating`, why: 'The rating is a limit on safe operation, not a parameter in the response.' },
      ],
      solution: `$\\tau = RC$ depends only on the network. Doubling $V_s$ doubles the initial current ($V_s/R$) and doubles the final charge ($CV_s$), and the ratio that sets the timing is unchanged.

This is the practical content of linearity: scaling the input scales the output without distorting it in time. It is also a useful diagnostic — if changing the drive level changes the observed timing, something in the circuit is nonlinear, and a bias-dependent ceramic capacitor is the usual culprit.`,
    },
    {
      id: 'c9q2', type: 'mcq',
      prompt: `In a series RL circuit with a switch that opens, why can a voltage far exceeding the supply voltage appear across the switch contacts?`,
      choices: [
        { text: `The inductor stores charge, which is released as a voltage spike`, why: 'Inductors store energy in a magnetic field; they do not store charge. The distinction matters here.' },
        { text: `Inductor current cannot change instantaneously, so a near-instantaneous interruption forces a very large $L\\,\\dd i/\\dd t$`, correct: true, why: 'Correct. The inductor opposes the change in current with whatever voltage that requires, and a fast interruption makes $\\dd i/\\dd t$ enormous.' },
        { text: `The resistance of the open switch is infinite, so by Ohm\u2019s law the voltage is infinite`, why: 'The arc that forms makes the resistance finite, and in any case the current is not held constant by Ohm\u2019s law here \u2014 it is constrained by the inductor.' },
        { text: `Energy is created at the moment of switching`, why: 'Energy is conserved. What is happening is that stored energy is being dissipated very quickly.' },
      ],
      solution: `From $v_L = L\\,\\dd i/\\dd t$, forcing the current to fall from its steady value to zero in a very short time produces a very large voltage of reversed polarity. The inductor is attempting to maintain its current, and will develop whatever voltage is needed to do so.

In practice the voltage rises until something breaks down — usually the air between the opening contacts, which strikes an arc and provides a path. The arc dissipates the stored $\\frac{1}{2}LI^2$ and erodes the contacts. This is why switching inductive loads is far harder on contacts than switching resistive loads of the same current, why DC contactors are rated far below their AC ratings, and why a flyback diode, varistor or RC snubber across an inductive load is standard practice.`,
      hint: `Which variable is the inductor unable to change abruptly, and what does the element do to prevent it?`,
    },
    {
      id: 'c9q3', type: 'numeric',
      prompt: `A $470\\ \\mu\\text{F}$ capacitor charged to 325 V must be discharged to below 50 V within 5 s after isolation, using a bleeder resistor. What is the largest resistance, in kilohms, that meets the requirement?`,
      answer: 5.68, unit: 'k\u03a9', tolerance: 0.04,
      solution: `The discharge is $v(t) = V_0 \\e^{-t/RC}$. Requiring $v(5) \\le 50$ with $V_0 = 325$:

$$\\e^{-5/RC} \\le \\frac{50}{325} = 0.1538 \;\\Rightarrow\; \\frac{5}{RC} \\ge \\ln\\frac{1}{0.1538} = 1.872$$

$$RC \\le \\frac{5}{1.872} = 2.671\\ \\text{s} \;\\Rightarrow\; R \\le \\frac{2.671}{470\\times10^{-6}} = 5683\\ \\Omega$$

So $R \\le 5.68\\ \\text{k}\\Omega$; choose a standard $5.6\\ \\text{k}\\Omega$ or lower.

**The design is not finished at that number.** Check the continuous dissipation while the link is energised: $P = V^2/R = 325^2/5600 = 18.9\\ \\text{W}$. That is a substantial permanent loss and a significant heat source, so a real design trades the discharge time against it, often using a switched bleeder that only connects on isolation. Also check the pulse energy, $\\frac{1}{2}CV^2 = 24.8\\ \\text{J}$, against the resistor's single-pulse rating.`,
      hint: `Start from $v(t) = V_0\\e^{-t/RC}$ and solve the inequality for $RC$ before substituting the capacitance.`,
    },
    {
      id: 'c9q4', type: 'mcq',
      prompt: `A capacitor is charged from a fixed voltage source through a resistor. Which statement about the energy is correct?`,
      choices: [
        { text: `Using a smaller resistor wastes less energy, because the loss is $I^2R$`, why: 'Tempting, but wrong: a smaller $R$ gives a proportionally larger current for a proportionally shorter time, and the total energy lost is identical.' },
        { text: `Exactly half the energy drawn from the source is dissipated in the resistor, whatever its value`, correct: true, why: 'Correct, and worth remembering. The source delivers $CV^2$; the capacitor keeps $\\frac{1}{2}CV^2$; the resistor dissipates the other half.' },
        { text: `All the energy from the source ends up in the capacitor if the resistor is ideal`, why: 'The resistor is dissipative by definition. An ideal *resistor* still converts energy to heat \u2014 ideal means linear, not lossless.' },
        { text: `The loss depends on the capacitor\u2019s voltage rating`, why: 'The loss depends on the capacitance and the charging voltage, not on the component\u2019s rating.' },
      ],
      solution: `Integrating the source current gives total charge $CV_s$, so the source delivers $CV_s^2$. The capacitor stores $\\frac{1}{2}CV_s^2$. The difference, $\\frac{1}{2}CV_s^2$, is dissipated in the resistance — and the derivation shows $R$ cancels completely.

The engineering consequence is important: resistive charging of a capacitor from a fixed-voltage source is inherently 50 % efficient and no choice of resistor improves it. Getting past 50 % requires changing the topology, not the component value — use an inductor to make the transfer resonant, or a switching converter to vary the applied voltage as the capacitor charges. This is one of the reasons capacitor-charging power supplies for pulsed loads are built as switch-mode converters.`,
    },
    {
      id: 'c9q5', type: 'mcq',
      prompt: `An ADC input must settle to within $\\frac{1}{2}$ LSB of 12-bit full scale. Roughly how many time constants must elapse?`,
      choices: [
        { text: `About 5 \u03c4`, why: '5\u03c4 leaves 0.67 % error \u2014 roughly 7-bit accuracy, nowhere near 12 bits.' },
        { text: `About 8 to 9 \u03c4`, correct: true, why: 'Correct. $\\frac{1}{2}$ LSB of 12 bits is 1 part in 8192, and $\\ln 8192 = 9.0$.' },
        { text: `About 12 \u03c4, one per bit`, why: 'A reasonable-sounding rule but not the right one; the requirement is logarithmic in the error, and $\\ln 8192 \\approx 9$.' },
        { text: `About 20 \u03c4`, why: 'That gives around 29-bit settling \u2014 far more than required, and a costly over-specification in acquisition time.' },
      ],
      solution: `The remaining error after $n$ time constants is $\\e^{-n}$. For $\\frac{1}{2}$ LSB at 12 bits, the allowable fractional error is $1/2^{13} = 1/8192$:

$$\\e^{-n} = \\frac{1}{8192} \;\\Rightarrow\; n = \\ln 8192 = 9.0$$

A useful rule follows: settling to $\\frac{1}{2}$ LSB of an $N$-bit converter takes about $0.69(N+1)$ time constants. Twelve bits needs 9, sixteen bits needs 11.8, twenty bits needs 14.6.

This is why high-speed acquisition requires a low source impedance driving the ADC, and why a high-impedance sensor needs a buffer amplifier in front of the converter rather than a direct connection. The sample period and the input time constant together set the achievable resolution, regardless of how many bits the converter claims.`,
    },
  ],

  problems: [
    {
      id: 'c9p1', level: 1,
      statement: `In a series RL circuit, $V_s = 24\\ \\text{V}$, $R = 12\\ \\Omega$ and $L = 60\\ \\text{mH}$. The switch closes at $t = 0$ with no initial current.

Find the time constant, the final current, the current at $t = 3\\ \\text{ms}$, and the voltage across the inductor at that instant.`,
      solution: `**Time constant:**

$$\\tau = \\frac{L}{R} = \\frac{60\\times10^{-3}}{12} = 5.0\\ \\text{ms}$$

**Final current.** In the steady state the inductor behaves as a short circuit, so:

$$I_{\\infty} = \\frac{V_s}{R} = \\frac{24}{12} = 2.0\\ \\text{A}$$

**Current at 3 ms.** Using the universal form with $i_0 = 0$:

$$i(3\\,\\text{ms}) = 2.0\\left(1 - \\e^{-3/5}\\right) = 2.0(1 - 0.5488) = 0.902\\ \\text{A}$$

**Inductor voltage.** Two equivalent routes. By KVL, $v_L = V_s - iR = 24 - 0.902(12) = 13.2\\ \\text{V}$. Or directly, $v_L$ decays as $V_s\\e^{-t/\\tau} = 24(0.5488) = 13.2\\ \\text{V}$. Agreement between the two is a good check.

**Note on the shape.** The inductor voltage starts at the full supply voltage — at $t=0^+$ the inductor forces the current to be zero, so no voltage appears across the resistor and all of it falls across the inductor. This is the exact dual of the RC case, where the capacitor starts as a short and the resistor initially takes everything.`,
      answer: `$\\tau = 5.0\\ \\text{ms}$, $I_\\infty = 2.0\\ \\text{A}$, $i = 0.902\\ \\text{A}$ and $v_L = 13.2\\ \\text{V}$ at $t = 3\\ \\text{ms}$.`,
    },
    {
      id: 'c9p2', level: 2,
      statement: `A relay coil of $R_{\\text{coil}} = 180\\ \\Omega$ and $L = 0.90\\ \\text{H}$ is driven from 24 V by a transistor. It must release within 20 ms of the drive being removed, and the transistor is rated for 60 V collector–emitter.

Design the turn-off path. Compare a plain flyback diode against a resistor, decide which meets the specification, and verify the transistor is protected.`,
      solution: `**The problem.** Steady coil current is $I_0 = 24/180 = 133\\ \\text{mA}$, and the stored energy is $\\frac{1}{2}LI_0^2 = \\frac{1}{2}(0.9)(0.133)^2 = 8.0\\ \\text{mJ}$. With no path for the current, the collapsing current generates a voltage spike that will exceed 60 V and destroy the transistor. Something must conduct the current while the energy is dissipated.

**Option 1: flyback diode across the coil.** The diode conducts as soon as the coil voltage reverses, clamping it to about 0.7 V. The decay then happens through the coil's own resistance:

$$\\tau = \\frac{L}{R_{\\text{coil}}} = \\frac{0.90}{180} = 5.0\\ \\text{ms}$$

A relay typically releases when the current falls to around 20–30 % of its hold value. Taking 25 %: $t = \\tau\\ln 4 = 5.0 \\times 1.386 = 6.9\\ \\text{ms}$. That meets the 20 ms specification with margin, and the transistor sees only $24 + 0.7 \\approx 25\\ \\text{V}$ — comfortably inside its 60 V rating.

**Option 2: resistor in the decay path.** Adding $R_f$ in series with the diode speeds the decay:

$$\\tau = \\frac{L}{R_{\\text{coil}} + R_f}$$

but the transistor now sees $V_s + I_0 R_f + 0.7$. The constraint is the transistor rating. Allowing a 20 % margin, take a 48 V ceiling:

$$I_0 R_f \\le 48 - 24 - 0.7 = 23.3\\ \\text{V} \;\\Rightarrow\; R_f \\le \\frac{23.3}{0.133} = 175\\ \\Omega$$

With $R_f = 175\\ \\Omega$, $\\tau = 0.90/355 = 2.5\\ \\text{ms}$ and the release time drops to about 3.5 ms — twice as fast, at the cost of a higher stress on the switch.

**Which to choose.** The plain diode already meets the 20 ms specification, costs one component, and keeps the transistor at 25 V. Choose it. The resistor variant exists for applications where release time is critical — fast-cycling contactors, or a relay inside a protection trip path where every millisecond counts — and it is a conscious trade of switch voltage rating against speed.

**Checks a real design still needs.** The diode must be rated for the coil current continuously (it carries the full $I_0$ at the instant of turn-off) and for the supply voltage in reverse; a 1 A, 100 V part is ample. Its reverse recovery is irrelevant at these speeds. And note that 8 mJ per operation at a high cycling rate becomes real average power: at 50 operations per second it is 0.4 W, which must go somewhere.

**The deeper point.** The flyback diode does not make the energy disappear. It provides a path so that the energy is dissipated in the coil's own resistance over milliseconds, instead of in an arc or an avalanching transistor over nanoseconds. Every snubber, clamp and freewheeling path in power electronics is the same idea.`,
      answer: `A plain flyback diode gives $\\tau = 5.0\\ \\text{ms}$ and release in about 6.9 ms with the transistor at only 25 V — specification met. A $175\\ \\Omega$ series resistor would halve the release time to ~3.5 ms but raise the transistor stress to 48 V; unnecessary here.`,
    },
    {
      id: 'c9p3', level: 3,
      statement: `A 10:1 oscilloscope probe is a compensated divider: a $9\\ \\text{M}\\Omega$ probe resistance in parallel with an adjustable capacitance $C_p$, feeding a scope input of $1\\ \\text{M}\\Omega$ in parallel with $20\\ \\text{pF}$. The cable adds $90\\ \\text{pF}$ in parallel with the scope input.

Derive the condition for a distortion-free step response, find the required $C_p$, and determine the probe's input impedance at 1 MHz. Then explain what you would see on screen if the compensation were 30 % low, and why a 1:1 probe cannot be made to work this way.`,
      solution: `**Set up the divider.** Call the probe arm $Z_1$ ($R_1 = 9\\ \\text{M}\\Omega \\parallel C_p$) and the scope arm $Z_2$ ($R_2 = 1\\ \\text{M}\\Omega \\parallel C_2$, where $C_2 = 20 + 90 = 110\\ \\text{pF}$). The transfer function is

$$H(s) = \\frac{Z_2}{Z_1+Z_2}, \\qquad Z_i = \\frac{R_i}{1+sR_iC_i}$$

**Impose frequency independence.** Substituting and simplifying, $H(s)$ loses its frequency dependence precisely when the two time constants are equal:

$$R_1 C_p = R_2 C_2$$

When this holds, $H = R_2/(R_1+R_2) = 1/10$ at every frequency, from DC to the limit of the lumped model. This is the compensation condition, and it is the whole reason the adjustment screw exists.

**Required $C_p$:**

$$C_p = \\frac{R_2 C_2}{R_1} = \\frac{10^{6} \\times 110\\times10^{-12}}{9\\times10^{6}} = 12.2\\ \\text{pF}$$

**Input impedance at 1 MHz.** Once compensated, the probe presents $R_1 + R_2 = 10\\ \\text{M}\\Omega$ at DC, but the capacitive path dominates at high frequency. The effective input capacitance is the series combination along the signal path:

$$C_{\\text{in}} = \\frac{C_p C_2}{C_p + C_2} = \\frac{12.2 \\times 110}{122.2} = 11.0\\ \\text{pF}$$

At 1 MHz:

$$|Z| \\approx \\frac{1}{2\\pi f C_{\\text{in}}} = \\frac{1}{2\\pi \\times 10^{6} \\times 11.0\\times10^{-12}} = 14.5\\ \\text{k}\\Omega$$

**This is the result that matters practically.** The 10 MΩ on the probe body is a DC figure. At 1 MHz the probe loads the circuit with 14.5 kΩ, and at 100 MHz with 145 Ω. Probing a high-impedance node at high frequency changes the circuit you are trying to measure — and if the node is part of an oscillator or a high-impedance feedback path, the measurement can stop the circuit working. This is the single most common way an oscilloscope lies to its user.

**Under-compensation by 30 %.** With $C_p = 8.5\\ \\text{pF}$ instead of 12.2 pF, the probe arm's time constant is shorter than the scope arm's, so the high-frequency division ratio is not 1/10. Specifically the capacitive divider gives $C_p/(C_p+C_2) = 8.5/118.5 = 0.0717$, below the resistive 0.100.

The circuit now behaves as two distinct dividers: the capacitive one acts immediately, the resistive one takes over as the capacitors charge. A displayed step therefore jumps to only 72 % of its correct amplitude and then creeps up to full over roughly $R_2C_2 = 110\\ \\mu\\text{s}$ — a rounded, sagging leading edge. Over-compensation gives the mirror image: an overshoot that decays back down. This is exactly why probe adjustment is done against a square-wave calibrator while watching the corners, and why a flat top is the criterion.

**Why 1:1 cannot work.** The compensation condition requires $R_1 C_p = R_2 C_2$ with a non-zero $R_1$. A 1:1 probe has $R_1 = 0$ — the tip connects to the cable directly — so there is nothing to compensate *with*. The scope and cable capacitance therefore appear at the probe tip unmitigated, typically 100 pF or more, giving an impedance of only 1.6 kΩ at 1 MHz. A 1:1 probe trades a factor of ten in sensitivity against roughly a factor of ten in loading capacitance. The right choice depends entirely on whether your measurement is limited by noise or by circuit loading — which is a judgement about the circuit, not about the probe.`,
      answer: `Condition: $R_1C_p = R_2C_2$, giving $C_p = 12.2\\ \\text{pF}$. Input impedance is $10\\ \\text{M}\\Omega$ at DC but only $14.5\\ \\text{k}\\Omega$ at 1 MHz ($C_{\\text{in}} = 11\\ \\text{pF}$). Under-compensation shows a step rising to 72 % then creeping up over ~110 µs. A 1:1 probe has no series resistance, so there is nothing to compensate and the full cable capacitance loads the tip.`,
    },
  ],
}
