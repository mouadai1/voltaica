import type { WrittenLesson } from './index'

export const em05: WrittenLesson = {
  id: 'em-05',
  story: 'Spin a generator with nothing connected and it turns easily. Close the switch to a load and the shaft suddenly fights back. Drop a magnet down a copper pipe and it drifts down like a feather. Both are the same law, and that law is the reason energy cannot be created from nothing.',
  sections: [
    {
      stage: 'history',
      title: 'Lenz\u2019s rule',
      blocks: [
        { kind: 'prose', text: `[[em-04|Faraday's law]] (1831) said how large an induced EMF would be, but working out its direction in each new arrangement was a matter of careful reasoning case by case. In 1834 Heinrich Friedrich Emil Lenz, a Baltic German physicist working in St Petersburg, gave a single rule: the induced current always flows in the direction that opposes the change that produced it. Lenz also studied the heating of wires by current, independently of Joule ([[phys-10|Joule heating]]).

Two decades later, in 1855, Léon Foucault showed that a copper disc spun between the poles of an electromagnet slowed sharply when the magnet was switched on, and that the disc heated up as the mechanical energy disappeared. The circulating currents responsible are still called **Foucault currents** in French; in English, **eddy currents**.

In 1847 Hermann von Helmholtz showed that Lenz's rule is no separate law at all, but a consequence of the conservation of energy, which he had just formulated.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why the sign matters',
      blocks: [
        { kind: 'prose', text: `Faraday's law gives the magnitude of an induced EMF; Lenz's law gives its sign. That sign is the difference between a working machine and a perpetual-motion fantasy.

It tells you:

- why a generator needs more mechanical torque as its electrical load increases \u2014 and therefore why turbines must be controlled to match demand;
- why a motor draws more current when its mechanical load increases;
- why transformer secondary current is accompanied by a matching primary current;
- why eddy currents heat cores, and how to suppress or exploit them;
- which way the currents flow in induction heating, eddy-current brakes and induction motors.

The sign also appears explicitly in the circuit law of the inductor, $v = L\\,\\dd i/\\dd t$, which is the electrical expression of an inductor's opposition to change.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Opposing the change, not the field',
      blocks: [
        { kind: 'prose', text: `The precise statement is easy to misread. The induced current opposes the **change** in flux, not the flux itself.

- Push a magnet's north pole towards a coil: the flux through the coil increases. The induced current creates a north pole facing the approaching magnet, repelling it. You must do work to push the magnet in.
- Pull the magnet away: the flux decreases. Now the induced current creates a south pole facing the retreating magnet, attracting it back. You must do work to pull it away.

In both cases the induced current tries to keep the flux as it was. Mechanically, it always resists the motion. Electrically, the energy you put in by pushing or pulling appears as current in the coil and, in the end, as heat in its resistance.

A conducting sheet or block is a coil with an infinity of possible paths, and induced currents swirl in closed loops within it \u2014 eddies \u2014 each opposing the local flux change.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'The universe pushes back',
      blocks: [
        { kind: 'prose', text: `Suppose the induced current went the other way, reinforcing the change. Push a magnet towards a coil, and the coil would pull it in harder, increasing the flux faster, inducing more current, pulling harder still. A tiny nudge would accelerate the magnet and produce current from nothing. That runaway would create energy without limit. Lenz's law is nature forbidding it.

**The magnet in the copper pipe.** Drop a strong magnet down a copper or aluminium tube. As it falls, the flux through each ring of the tube below it increases and through each ring above it decreases. Eddy currents in the rings ahead repel the magnet; those behind attract it. Both slow it. It settles to a slow terminal velocity at which the energy dissipated as heat in the tube equals the rate at which gravity does work. Copper is not magnetic; it is the motion that makes it respond.

**The loaded generator.** With an open circuit, no current flows and there is no opposing force: the shaft turns freely (apart from friction and core losses). Connect a load, and current flows in the armature; its interaction with the field produces a torque opposing rotation \u2014 the same Lorentz force that drives a motor, now acting as a brake. The more electrical power drawn, the larger the counter-torque, and the more mechanical power the turbine must supply.` },
        { kind: 'sim', sim: 'induction-lab', title: 'Induction bench', caption: 'Move the magnet and watch the EMF. The sign of the EMF \u2014 and so the direction of the induced current \u2014 depends on whether the flux is rising or falling.', task: 'Move the magnet towards the coil and note the sign of the EMF; then away, and note it reverses. Hold the magnet still at any position: the EMF is zero, however strong the flux. Lenz\u2019s law is about the change, and so is the reading.' },
      ],
    },
    {
      stage: 'physics',
      title: 'Lenz from energy conservation',
      blocks: [
        { kind: 'prose', text: `Faraday's law with its sign reads $\\mathcal{E} = -\\dd\\Phi/\\dd t$, where the EMF is measured round the loop in the direction related by the right-hand rule to the direction in which flux is counted positive. The minus sign is Lenz's law in mathematical form.

**Energy balance in a moving conductor.** A rod of length $L$ slides at speed $v$ along rails in a field $B$, closing a circuit of resistance $R$. The motional EMF is $BLv$, driving current $I = BLv/R$. That current in the field feels a force $BIL$ \u2014 and, by Lenz, it points against the motion. The mechanical power needed to keep the rod moving is

$$F v = BIL \\cdot v = \\frac{(BLv)^2}{R} = I^2R$$

exactly the electrical power dissipated. Had the force pointed along the motion, the rod would accelerate and generate heat at the same time \u2014 energy from nothing.

**Eddy-current loss.** In a conducting body in an alternating field, the induced EMF in each closed path is proportional to frequency and flux density; the power dissipated in a sheet of thickness $t$ scales as $(fBt)^2$ times its conductivity. That scaling is why transformer cores are made of thin laminations, insulated from one another, and why high-frequency cores use ferrite, an insulating magnetic ceramic.

**Self-induction.** A coil opposes changes in its own current too. When current in it rises, the coil's own changing flux induces an EMF opposing the rise; when the current falls, the EMF tries to maintain it. That self-induced opposition is inductance ([[em-06|self and mutual inductance]]), and it is why breaking an inductive circuit produces a spark.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The sign and its consequences',
      blocks: [
        { kind: 'equation',
          tex: '\\mathcal{E} = -\\frac{\\dd\\Phi}{\\dd t}',
          name: 'Faraday\u2019s law with Lenz\u2019s sign',
          meaning: `The induced EMF round a loop is minus the rate of change of the flux through it. The minus sign means the induced current, if a path exists, produces a flux that opposes the change.`,
          symbols: [
            { sym: '\\mathcal{E}', desc: 'induced EMF', unit: 'V' },
            { sym: '\\Phi', desc: 'flux through the loop', unit: 'Wb' },
          ] },
        { kind: 'derivation',
          title: 'Electrical power equals mechanical power',
          steps: [
            { tex: '\\mathcal{E} = BLv, \\quad I = \\frac{BLv}{R}', why: 'Motional EMF of a rod moving across a field, and the current it drives through a resistance $R$.' },
            { tex: 'F = BIL\\ \\text{(opposing } v\\text{)}', why: 'The Lorentz force on the current-carrying rod; Lenz fixes its direction against the motion.' },
            { tex: 'Fv = \\frac{B^2L^2v^2}{R} = \\mathcal{E}I = I^2R', why: 'Mechanical power in equals electrical power generated equals heat dissipated.' },
          ],
          result: `Generators and motors are the same energy converter run in opposite directions, and Lenz's law guarantees the books balance: $\\tau\\omega = EI$ in every electrical machine, as shown in [[em-01|the Lorentz force lesson]].` },
        { kind: 'equation',
          tex: 'P_{\\text{eddy}} \\propto \\sigma\\,(f\\,B_{\\text{pk}}\\,t)^2 \\times \\text{volume}',
          name: 'Eddy-current loss scaling (thin laminations)',
          meaning: `In a lamination of thickness $t$ small compared with the skin depth, eddy loss per unit volume grows with conductivity and with the square of frequency, peak flux density and thickness. Halving lamination thickness quarters the eddy loss.`,
          symbols: [
            { sym: '\\sigma', desc: 'electrical conductivity of the core', unit: 'S/m' },
            { sym: 't', desc: 'lamination thickness', unit: 'm' },
          ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'The torque of a loaded generator',
      blocks: [
        { kind: 'example',
          title: 'From open circuit to full load',
          given: `A small generator turns at 1500 rpm. On open circuit, friction and core losses require 0.4 kW of shaft power. It is then loaded to deliver 10 kW, with 0.6 kW of copper losses.`,
          find: `The shaft torque on open circuit and on load.`,
          steps: [
            { text: `**Angular speed:**`, tex: '\\omega = \\frac{2\\pi\\times1500}{60} = 157.1\\ \\mathrm{rad/s}' },
            { text: `**Open circuit:**`, tex: '\\tau_0 = \\frac{400}{157.1} = 2.5\\ \\mathrm{N\\,m}' },
            { text: `**On load** \u2014 shaft power is output plus all losses:`, tex: '\\tau = \\frac{10\\,000 + 600 + 400}{157.1} = 70.0\\ \\mathrm{N\\,m}' },
          ],
          answer: `The torque rises from 2.5 N\u00b7m to 70 N\u00b7m when the load is connected \u2014 the counter-torque of the armature current, by Lenz\u2019s law.`,
          check: `If the driving engine cannot supply the extra torque immediately, the generator slows. On a power system, every load increase is first felt as a slight deceleration of all the synchronous machines together, which is why system frequency falls when demand rises ([[ps-10|stability]]).` },
      ],
    },
    {
      stage: 'applications',
      title: 'Opposition, put to use',
      blocks: [
        { kind: 'prose', text: `**Eddy-current brakes.** Trains, trucks, roller coasters and exercise bikes use the drag of eddy currents in a rail, disc or drum: contactless, wear-free, and strongest at high speed. (They cannot hold a vehicle stationary: no motion, no change, no force.)

**Regenerative braking.** Electric trains and vehicles run their traction motors as generators when braking. The counter-torque slows the vehicle, and the energy flows back to the supply or a battery instead of becoming heat in friction brakes (Problem 3).

**Induction heating and cooking.** A high-frequency alternating field induces eddy currents in a metal workpiece or pan, heating it directly. Used for hardening, melting, brazing and cooking.

**Induction motors.** The rotating field induces currents in the rotor bars; by Lenz, those currents create forces that drag the rotor along with the field, trying to reduce the relative motion ([[mach-03|the induction motor]]).

**Metal detectors and eddy-current testing.** A changing field induces eddies in nearby metal; their opposing field is detected. Non-destructive testing uses the same principle to find cracks in aircraft skins and tubes.

**Damping.** Analog meter movements and seismometers use eddy-current damping to settle quickly without oscillating.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Opposition, designed around',
      blocks: [
        { kind: 'prose', text: `**Laminate, or use insulating magnetics.** Transformer and machine cores use steel laminations typically 0.23\u20130.5 mm thick at 50 Hz, coated with insulation, with silicon added to raise resistivity. High-frequency magnetics use ferrite or powdered cores.

**Avoid eddy paths around conductors.** A single-phase conductor passing through a steel plate or gland plate induces circulating currents in the steel around it, heating it. Three-phase cables pass together through the same hole, so their fields cancel; when single cores must be separated, non-magnetic plates with slots are used.

**Inductive kick.** Interrupting current in an inductor induces a large voltage opposing the interruption. Relay and contactor coils need freewheeling diodes or snubbers; switching devices in converters need protection against overvoltage; breakers must handle the arc.

**Generator and turbine control.** Because electrical load appears instantly as mechanical torque, governors must respond to frequency changes; sudden loss of load leaves the turbine's torque unopposed and the set accelerates, so overspeed protection is essential.

**Rotating machines in fields.** Conductive parts moving in strong fields (shields, end rings, retaining rings) carry eddy currents and heat; their design accounts for this.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What Lenz\u2019s law does not say',
      blocks: [
        { kind: 'prose', text: `**It gives direction, not magnitude.** The size of the effect comes from Faraday's law and the circuit's resistance and inductance.

**It is not always "full" opposition.** The induced current opposes the change but does not cancel it, except in a perfect conductor. In a superconductor, flux through a closed loop is held exactly constant; in ordinary metals, resistance lets the flux change, at a rate set by the time constant $L/R$ of the eddy paths.

**Complex geometry.** In bulk conductors, eddy-current distributions are three-dimensional, frequency-dependent and limited by skin depth; quantitative design needs field solvers.

**Not a separate law.** It is a consequence of energy conservation and the structure of Maxwell's equations, not an independent principle. Treat it as a reasoning aid and a check on signs.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'e5q1', type: 'numeric',
      prompt: `A rod 0.5 m long moves at 4 m/s across a 0.6 T field on rails connected through a total resistance of 0.2 \u03a9. What force is needed to keep it moving at constant speed?`,
      answer: 1.8, unit: 'N', tolerance: 0.02,
      solution: `EMF $= BLv = 0.6 \\times 0.5 \\times 4 = 1.2$ V. Current $= 1.2/0.2 = 6$ A. Opposing force $= BIL = 0.6 \\times 6 \\times 0.5 = 1.8$ N, equivalently $B^2L^2v/R$.

Check the energy: mechanical power $Fv = 1.8 \\times 4 = 7.2$ W; electrical power $I^2R = 36 \\times 0.2 = 7.2$ W. Every watt pushed in comes out as heat.`,
      hint: `Find the EMF, the current, then $BIL$.`,
    },
    {
      id: 'e5q2', type: 'mcq',
      prompt: `The north pole of a magnet is pulled away from a coil. What pole does the induced current create on the face of the coil nearest the magnet?`,
      choices: [
        { text: `North, to repel the magnet`, why: 'That would speed the magnet\u2019s departure, aiding the change.' },
        { text: `South, attracting the magnet back and opposing the decrease in flux`, correct: true, why: 'Correct.' },
        { text: `No pole, because the flux is decreasing`, why: 'A decreasing flux induces a current just as an increasing one does.' },
        { text: `It depends on the coil\u2019s resistance`, why: 'Resistance affects the magnitude, not the direction.' },
      ],
      solution: `Pulling the magnet away decreases the flux through the coil. The induced current tries to maintain it, producing flux in the same direction \u2014 which means a south pole facing the departing north pole, attracting it back. You must do work to pull the magnet away.`,
    },
    {
      id: 'e5q3', type: 'mcq',
      prompt: `Why does a generator require more mechanical torque when its electrical load increases?`,
      choices: [
        { text: `Because friction increases with load`, why: 'Friction is roughly constant.' },
        { text: `Because the armature current, by Lenz\u2019s law, produces a torque opposing the rotation, proportional to the current`, correct: true, why: 'Correct.' },
        { text: `Because the field weakens`, why: 'The field is held roughly constant.' },
        { text: `It does not; generators run at constant torque`, why: 'Torque tracks electrical power.' },
      ],
      solution: `With no load, there is no armature current and no electromagnetic counter-torque. Load current in the armature, sitting in the field, experiences a Lorentz force that opposes the rotation. Electrical power out equals mechanical power in (minus losses), so the shaft torque rises in proportion to the load.`,
    },
    {
      id: 'e5q4', type: 'mcq',
      prompt: `Why can an eddy-current brake not hold a train stationary on a slope?`,
      choices: [
        { text: `Because it overheats`, why: 'Heat is not the issue at standstill.' },
        { text: `Because with no motion there is no change of flux, so no eddy currents and no braking force`, correct: true, why: 'Correct.' },
        { text: `Because it is only effective on steel rails`, why: 'It works on any conductor; the issue is motion.' },
        { text: `Because the field reverses`, why: 'No.' },
      ],
      solution: `Eddy currents depend on the rate of change of flux, which is proportional to speed. At standstill there is no change, no current and no force. Eddy-current brakes are therefore combined with friction brakes for the final stop and for parking.`,
    },
    {
      id: 'e5q5', type: 'mcq',
      prompt: `By roughly what factor does eddy-current loss fall if lamination thickness is halved, with the same flux density and frequency?`,
      choices: [
        { text: `Halved`, why: 'Loss per volume goes as thickness squared.' },
        { text: `Quartered`, correct: true, why: 'Correct.' },
        { text: `Unchanged`, why: 'Thickness matters strongly.' },
        { text: `Doubled`, why: 'Thinner laminations reduce loss.' },
      ],
      solution: `In a thin lamination, the induced EMF around an eddy path is proportional to the path's width (thickness), and the current to EMF over resistance. Loss per unit volume scales as $(fBt)^2$. Halving $t$ quarters it, at the cost of more laminations, more insulation (lower stacking factor) and more manufacturing effort.`,
    },
  ],

  problems: [
    {
      id: 'e5p1', level: 1,
      statement: `A 100-turn coil has its flux increase uniformly from 0 to 2.0 mWb in 50 ms. Find the induced EMF magnitude and explain its direction relative to the change. If the coil\u2019s circuit resistance is 4 \u03a9, what current flows?`,
      solution: `$\\mathcal{E} = N\\,\\Delta\\Phi/\\Delta t = 100 \\times 0.002/0.05 = 4.0$ V.

Direction: the induced current circulates so that its own flux opposes the increase \u2014 pointing opposite to the applied flux inside the coil.

Current: $4.0/4 = 1.0$ A (neglecting the coil's own inductance, which would slow the current's rise).`,
      answer: `4.0 V, driving 1.0 A in the sense that opposes the rising flux.`,
    },
    {
      id: 'e5p2', level: 2,
      statement: `An aluminium disc ($\\sigma = 3.5\\times10^{7}$ S/m) passes between the poles of a brake magnet. Under the pole, a region 20 mm \u00d7 20 mm \u00d7 5 mm thick sees a field of 0.5 T, moving at 10 m/s.

Estimate the braking power and force using the upper-bound approximation $P \\approx \\sigma v^2 B^2 \\times \\text{volume}$, and explain why the real value is lower. How would the force change at 5 m/s?`,
      solution: `**Approximation.** In the region under the pole, the motional field $vB$ drives current density $J = \\sigma vB$ (if the eddies could close without resistance outside the pole). Dissipation per volume $= J^2/\\sigma = \\sigma v^2B^2$.

$$P \\approx 3.5\\times10^{7} \\times 100 \\times 0.25 \\times (0.02 \\times 0.02 \\times 0.005) = 3.5\\times10^{7} \\times 25 \\times 2\\times10^{-6} = 1750\\ \\text{W}$$

Braking force $= P/v = 175$ N.

**Why the real value is lower.** The eddy currents must return through the disc outside the pole region, which adds resistance and reduces the current \u2014 typically by a factor of two or more for a pole of this size. At high speed, the eddy currents' own magnetic field opposes the applied field (skin effect in the moving conductor), weakening it further, so force eventually peaks and then falls with speed.

**At 5 m/s** (in the low-speed regime): $P \\propto v^2$, so $P$ falls to a quarter (\u2248 440 W) and the force $P/v$ halves (\u2248 88 N). Force proportional to speed is the signature of eddy-current braking at moderate speeds \u2014 it behaves like viscous damping.`,
      answer: `Upper bound \u2248 1.75 kW and 175 N at 10 m/s; real values are lower because of the return-path resistance and the eddies\u2019 own opposing field. At 5 m/s the force roughly halves (\u2248 88 N).`,
    },
    {
      id: 'e5p3', level: 3,
      statement: `A 400 t high-speed trainset brakes from 300 km/h to rest at a steady 0.5 m/s\u00b2. Its traction system can absorb up to 9 MW electrically when braking.

Find the kinetic energy, the braking power required at the start and when the electric brake can take all of it, and the fraction of the energy that can be recovered electrically (ignore losses and running resistance). Explain the role of Lenz\u2019s law and what the supply must be able to do with the returned energy.`,
      solution: `**Kinetic energy.** $v_0 = 300/3.6 = 83.3$ m/s.

$$E = \\tfrac12 \\times 4\\times10^{5} \\times 83.3^2 = 1.39\\times10^{9}\\ \\text{J} \\approx 386\\ \\text{kWh}$$

**Braking power.** Force $= ma = 4\\times10^{5} \\times 0.5 = 200$ kN, constant. Power $= Fv$:

- at the start: $200\\,000 \\times 83.3 = 16.7$ MW;
- the electric brake can take all of it once $Fv \\le 9$ MW, i.e. below $v = 45$ m/s (162 km/h).

**Recoverable fraction.** Above 45 m/s the electric brake supplies 9 MW and friction brakes the rest; below, the electric brake does everything.

Time to slow from 83.3 to 45 m/s: $(83.3 - 45)/0.5 = 76.7$ s, during which the electric brake absorbs $9\\ \\text{MW} \\times 76.7\\ \\text{s} = 690$ MJ.

Energy below 45 m/s: $\\tfrac12 \\times 4\\times10^{5} \\times 45^2 = 405$ MJ, all electric (ignoring the last few km/h, where the motors' braking effort fades).

Electric total $\\approx 1095$ MJ of 1390 MJ: **about 79 %**. In practice losses in motors, converters and transformers, running resistance, and the low-speed fade reduce the energy actually returned.

**Lenz's law.** The traction motors are driven as generators by the wheels. Current flows in their windings, and its interaction with the field produces a torque opposing rotation: the braking force. The converter controls that current to set the braking effort. The energy flows electrically out of the motors.

**What the supply must do.** Recovered energy must go somewhere:
- on a 25 kV AC electrification, the train's converters feed it back into the catenary, where it can supply other trains or flow back through the substation transformer into the grid, if the substation and grid are set up to accept it;
- on DC systems, substations are usually rectifiers that cannot return power, so the energy is useful only if another train is drawing current nearby at that moment, or if the system has storage or reversible substations;
- if the line is not "receptive", the train must dump the energy in on-board braking resistors \u2014 still saving brake wear, but not energy.

Receptivity of the electrification, and the power-quality effect of large returned power on the network, are system-level design questions for any electrified railway.`,
      answer: `KE \u2248 1.39 GJ (386 kWh). Braking needs 16.7 MW at 300 km/h; the 9 MW electric brake takes it all below ~162 km/h; about 79 % is recoverable electrically before losses. Lenz\u2019s law provides the opposing torque; the supply must be receptive (AC feedback, other trains, storage or reversible substations), or the energy is burned in on-board resistors.`,
    },
  ],
}
