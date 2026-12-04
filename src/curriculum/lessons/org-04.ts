import type { WrittenLesson } from './index'

export const org04: WrittenLesson = {
  id: 'org-04',
  story: 'A jar of water, a nail, and a man who said he would not take that shock again for the whole kingdom of France.',
  sections: [
    {
      stage: 'history',
      title: 'Discovered twice, by accident, by electric shock',
      blocks: [
        { kind: 'prose', text: `In October 1745, Ewald Georg von Kleist, a cleric in Pomerania, was trying to electrify water in a bottle. He held the bottle in one hand, with a nail through the cork dipping into the water, and brought the nail to the conductor of a friction machine. When he touched the nail afterwards he received a shock violent enough that he reported being knocked down.

A few months later, in Leiden, Pieter van Musschenbroek and his collaborator Andreas Cunaeus repeated essentially the same arrangement, with the same result. Musschenbroek's account to a correspondent is the most quoted sentence in eighteenth-century electrical literature: he would not take the shock again for the whole kingdom of France.

Neither man understood what he had built. What they had was a capacitor: two conductors — the water inside, the hand outside — separated by the glass. The charge was far larger than anything a friction machine could put on an isolated conductor, because the glass allowed the two conductors to sit very close together.` },
        { kind: 'callout', tone: 'history', title: 'The demonstration that made it famous', text: `In 1746 the Abb\u00e9 Nollet, before the French court, discharged a Leyden jar through a line of Carthusian monks holding hands, reported as about 700 of them. They all jumped at once. It was a spectacle, but it was also a genuine experiment: it showed that the discharge propagates along the chain faster than anyone could perceive, which was the first evidence that electricity travels extremely quickly.` },
      ],
    },
    {
      stage: 'need',
      title: 'What a reservoir changes',
      blocks: [
        { kind: 'prose', text: `[[org-03|Friction machines]] had solved production. They had not solved quantity in any useful sense, because the charge sits on an isolated conductor of a few tens of picofarads and the energy is milli-joules.

What the Leyden jar supplied was a hundredfold increase in capacitance in a device the size of a jam jar, and therefore a hundredfold increase in stored charge at the same voltage. For the first time, an experimenter could accumulate electricity over a period and then release it all at once.

That unlocked a specific set of questions that could not be asked before:

- Does electricity take time to travel? (Nollet's monks, and later timing experiments over kilometres of wire.)
- Can electricity kill? (Yes; birds and small animals were killed in demonstrations, and the point was taken.)
- Is lightning the same phenomenon? (Franklin's sentry-box proposal of 1750, carried out in France by d'Alibard in May 1752, and the kite experiment the same year.)
- Can it decompose substances, produce light, magnetise steel? (All attempted; some succeeded.)

Every one of those needs a *quantity* of electricity delivered in a controlled way. The jar made it possible to accumulate slowly and spend quickly — which is exactly what a capacitor still does in every circuit you will ever design.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Franklin finds the charge in the glass',
      blocks: [
        { kind: 'prose', text: `The early understanding was that the jar stored electricity *in the water*. Benjamin Franklin tested this directly, in an experiment of remarkable simplicity.

He built a jar whose parts could be taken apart: an outer metal coating, a glass container, and an inner lining that could be lifted out. He charged it, then dismantled it. The metal parts, handled separately, showed almost no charge. He reassembled the jar from fresh metal parts and the original glass — and it discharged with nearly its full violence.

The charge was in the glass, not in the conductors.

That is the correct conclusion for the device as he built it, and it is the first clear recognition that the *dielectric* is where the action is. In modern terms, the energy is stored in the electric field within the insulating material, and the conductors merely establish and collect it.

Franklin also established two things that outlast the jar entirely:

**Conservation of charge.** Charging the jar puts as much positive charge on one coating as negative on the other. Nothing is created; electricity is moved from one place to another. This is one of the most thoroughly confirmed conservation laws in physics.

**The word "battery."** Franklin connected several jars together to increase the available charge, and borrowed the military term for a group of guns firing together. The word has outlived the device by two and a half centuries, and now means something different.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Why proximity is the whole trick',
      blocks: [
        { kind: 'prose', text: `Put charge on an isolated sphere and it repels itself. Every unit of charge you add makes it harder to add the next, because the potential rises. That is what capacitance measures: how much charge a geometry accepts per volt.

Now bring a second conductor close, carrying the opposite charge. The positive charge on one is now attracted to the negative charge a fraction of a millimetre away, and that attraction largely cancels the self-repulsion. The same quantity of charge now sits at a far lower potential — equivalently, you can put far more charge on it before reaching the same voltage.

That is the entire principle of the capacitor, and the Leyden jar is its first instance: two conductors as close together as an insulator will allow.

Three design consequences follow immediately, and they still govern capacitor design today:

- **Larger area** gives more capacitance, proportionally.
- **Thinner dielectric** gives more capacitance, proportionally — until it breaks down.
- **A better dielectric** gives more again, by the relative permittivity $\\varepsilon_r$, and may also raise the breakdown field.

Everything from a modern multilayer ceramic chip capacitor to a DC-link film capacitor is an exercise in pushing those three as far as the materials allow.` },
        { kind: 'callout', tone: 'intuition', title: 'The tension that never goes away', text: `Thinner dielectric means more capacitance *and* a higher field for the same voltage. Those two pull in opposite directions, and every capacitor ever made sits at a compromise between them. It is why a capacitor is specified by two numbers \u2014 capacitance and voltage rating \u2014 and why you cannot improve one without paying in the other or in volume.` },
      ],
    },
    {
      stage: 'physics',
      title: 'What the dielectric is doing',
      blocks: [
        { kind: 'prose', text: `An insulator between the plates does more than keep them apart. Its molecules polarise in the applied field: bound charges shift slightly, and in some materials permanent molecular dipoles rotate towards alignment.

The polarised material produces its own field, opposing the applied one. The net field between the plates is therefore reduced for the same charge on them — which, since $V = Ed$, means a lower voltage for the same charge, which means a higher capacitance. The factor is the relative permittivity $\\varepsilon_r$: about 5 to 10 for the glass of a Leyden jar, roughly 2.2 for polypropylene, and in the thousands for the ferroelectric ceramics used in modern chip capacitors.

Polarisation also explains two practical behaviours that catch people out.

**Dielectric absorption.** Some polarisation mechanisms relax slowly. Discharge a large capacitor fully, remove the short, and the terminal voltage creeps back up over minutes as trapped charge relaxes. On a high-voltage part this recovery can reach tens of volts and is genuinely dangerous — which is why maintenance procedure is to short the terminals and *leave the short in place*.

**Loss.** Polarisation that lags the applied field dissipates energy, appearing as a loss angle and as heating under ripple current. In a DC-link capacitor this loss, together with the resistance of the foils and terminations, sets how much ripple the part can take before it overheats.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The two equations that define a capacitor',
      blocks: [
        { kind: 'equation',
          tex: 'C = \\frac{Q}{V}, \\qquad C = \\varepsilon_r \\varepsilon_0 \\frac{A}{d}',
          name: 'Capacitance',
          meaning: `The first is the definition: capacitance is charge stored per volt applied, and it is a property of the geometry and material, not of how much charge happens to be on it. The second evaluates it for the parallel-plate case: proportional to area and to permittivity, inversely proportional to separation. A Leyden jar is a rolled-up version of exactly this.`,
          symbols: [
            { sym: 'C', desc: 'capacitance', unit: 'F' },
            { sym: 'A', desc: 'facing area of the plates', unit: 'm\u00b2' },
            { sym: 'd', desc: 'dielectric thickness', unit: 'm' },
            { sym: '\\varepsilon_r', desc: 'relative permittivity of the dielectric', unit: '\u2014' },
          ] },
        { kind: 'equation',
          tex: 'W = \\tfrac{1}{2}CV^{2} = \\tfrac{1}{2}QV = \\frac{Q^{2}}{2C}',
          name: 'Stored energy',
          meaning: `All three forms are the same statement; pick whichever variable you actually know. The factor of one half arises because the voltage rises from zero as the charge accumulates, so the *average* voltage during charging is half the final one. The dependence on $V^2$ is why raising the working voltage of a capacitor technology matters far more than raising its capacitance, and why DC-link voltages have crept upwards in every generation of power electronics.`,
          symbols: [{ sym: 'W', desc: 'energy stored in the field', unit: 'J' }] },
        { kind: 'prose', text: `A typical Leyden jar has a capacitance of roughly $1\\ \\text{nF}$ and will hold perhaps $20$ to $40\\ \\text{kV}$ before the glass or the surrounding air gives way. At 30 kV that is $0.45\\ \\text{J}$ — not large, but delivered in a few microseconds it is a peak power of order a hundred kilowatts, which is why the shock was memorable.` },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Sizing a jar, and sizing its descendant',
      blocks: [
        { kind: 'example',
          title: 'From a Leyden jar to a DC link',
          given: `A Leyden jar has an internal coating area of $0.055\\ \\text{m}^2$, glass $1.5\\ \\text{mm}$ thick, $\\varepsilon_r = 6$. Separately, a converter needs a DC-link capacitor holding $12\\ \\text{J}$ at $400\\ \\text{V}$.`,
          find: `The jar's capacitance and stored energy at $25\\ \\text{kV}$; then the capacitance the DC link requires, and the ratio between the two devices.`,
          steps: [
            { text: `**Jar capacitance:**`,
              tex: 'C = \\varepsilon_r\\varepsilon_0\\frac{A}{d} = \\frac{6 \\times 8.854\\times10^{-12} \\times 0.055}{1.5\\times10^{-3}} = 1.95\\ \\mathrm{nF}' },
            { text: `**Jar energy at 25 kV:**`,
              tex: 'W = \\tfrac{1}{2}(1.95\\times10^{-9})(2.5\\times10^{4})^{2} = 0.61\\ \\mathrm{J}' },
            { text: `**DC-link capacitance for 12 J at 400 V:**`,
              tex: 'C = \\frac{2W}{V^{2}} = \\frac{24}{1.6\\times10^{5}} = 150\\ \\mu\\mathrm{F}' },
            { text: `**Ratio of capacitance:**`,
              tex: '\\frac{150\\times10^{-6}}{1.95\\times10^{-9}} \\approx 77\\,000' },
          ],
          answer: `The jar: $1.95\\ \\text{nF}$ and $0.61\\ \\text{J}$. The DC link: $150\\ \\mu\\text{F}$, about **77 000 times** the capacitance, holding 20 times the energy at one sixtieth of the voltage — and fitting in a smaller volume than the jar.`,
          check: `The comparison is worth sitting with. The jar wins on voltage by a factor of 60; the modern part wins on capacitance by a factor of 77 000, and therefore on energy. That is what 275 years bought: not higher voltage, but vastly more capacitance per unit volume, through thin films, large rolled areas and better dielectrics. The underlying equation has not changed at all.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where the jar\u2019s descendants live now',
      blocks: [
        { kind: 'prose', text: `**Energy buffering.** Every switching converter has a capacitor across its DC link, holding energy between switching events and absorbing the difference between what the source supplies and what the load takes instant by instant. See [[pe-03|the buck converter]].

**Decoupling.** A capacitor beside every integrated circuit, supplying the sharp current demands of switching logic that the supply trace is too inductive to deliver. A modern board has hundreds.

**Filtering and smoothing.** Rectifier output smoothing, mains filters, anti-aliasing before a converter.

**Timing.** [[circ-09|RC transients]] set delays, oscillator frequencies and debounce intervals.

**Power factor correction.** Capacitor banks on industrial supplies, supplying reactive power locally rather than drawing it through the network. See [[circ-15|power factor and compensation]].

**Pulse power.** The jar's direct line of descent: capacitor banks for welding, electromagnetic forming, flash lamps, defibrillators, and the enormous banks used in fusion research — which are Leyden jars in the same sense that a power station is a waterwheel.

**Sensing.** Capacitive touchscreens, proximity sensors, humidity and level sensors all measure a capacitance that something has changed.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'What a capacitor will do to you if you let it',
      blocks: [
        { kind: 'prose', text: `**A charged capacitor is a hazard that gives no warning.** A DC-link capacitor at 400 V holding 12 J is lethal, and it holds that charge after the equipment is isolated, for as long as its leakage path allows. Standards require discharge to a safe voltage within a defined time, which is why bleeder resistors exist — and why you verify the discharge with a meter rather than assuming it.

**Dielectric absorption means "zero volts" is not the end.** Short the terminals and leave the short connected. A large capacitor measured at zero can recover to tens of volts over the following minutes.

**The rating you need is often not the one on the label.** A capacitor's ripple-current rating, not its capacitance, is what usually limits it in a converter. Internal losses in the foils, terminations and dielectric heat the part, and electrolytic lifetime roughly halves for every 10 K of core temperature rise.

**Ceramic capacitors lie about their capacitance.** A Class 2 ceramic (X7R, Y5V) can lose more than half its capacitance under DC bias at its rated voltage, plus more with temperature and age. For timing or filtering where the value matters, use Class 1 ceramic or film. For decoupling, where you only need "enough", Class 2 is fine.

**Series connection needs balancing.** Capacitors in series for a higher voltage rating share that voltage according to their leakage resistances, not their capacitances — and leakage varies widely. Without balancing resistors across each one, the highest-leakage unit takes the smallest share and the lowest-leakage unit may exceed its rating and fail, which then overloads the next.

**Inrush is limited only by what is in the way.** An uncharged capacitor is a short circuit. Connecting one directly across a supply gives a current limited only by source and wiring impedance — thousands of amperes in a DC link. This is what pre-charge circuits exist to prevent, as in [[circ-09|RC and RL transients]].` },
      ],
    },
    {
      stage: 'limitations',
      title: 'Why the jar was still not a power source',
      blocks: [
        { kind: 'prose', text: `The Leyden jar raised the stored energy by a factor of a hundred and still left the fundamental problem untouched.

**It is a buffer, not a source.** A jar holds what a friction machine put in. It generates nothing, and adding jars multiplies the stored quantity without changing the rate at which it can be filled — which remains microamperes of hand-cranked charge separation.

**The discharge is uncontrollable.** A jar does not deliver current steadily; it dumps everything in microseconds. There is no way to make it supply a milliampere for a minute, which is precisely what every interesting experiment required.

**The energy is still small.** Half a joule. A jar large enough to hold the energy of a torch battery would be the size of a room, and would flash over long before it got there.

**It leaks.** Surface films on the glass, humidity and dust all drain it over minutes to hours.

So the jar is the right answer to "how do I store charge" and no answer at all to "how do I obtain a current". Those are different problems, and the second one was solved fifty-five years later by a completely different route: a chemical reaction rather than a mechanical one. That is [[org-05|Volta's pile]], and it is the hinge of the whole story.

The capacitor's modern role tells you the same thing. Even now, with capacitance improved by five orders of magnitude, capacitors are used in power systems as *buffers* — smoothing, decoupling, filtering, holding energy between switching events — and essentially never as the primary energy store. The division of labour the eighteenth century discovered is still in force.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'o4q1', type: 'mcq',
      prompt: `Franklin took a Leyden jar apart after charging it, and found the charge had remained with the glass rather than the metal coatings. What does this demonstrate?`,
      choices: [
        { text: `Glass is a conductor`, why: 'Glass is an excellent insulator \u2014 which is exactly why it works as the dielectric.' },
        { text: `The energy is stored in the field within the dielectric, not in the conductors`, correct: true, why: 'Correct, and it is the first clear recognition of the dielectric\u2019s role. The conductors establish the field; the insulator holds it.' },
        { text: `The coatings were badly made`, why: 'The result is reproducible with well-made coatings; it is a property of the device, not a defect.' },
        { text: `Charge is destroyed when a jar is dismantled`, why: 'Nothing is destroyed. Charge conservation is one of the things Franklin himself established.' },
      ],
      solution: `Franklin's dissectible jar is a beautifully clean experiment. Charge it, separate the parts, handle the metal coatings — nearly no charge. Reassemble with *fresh* metal and the original glass, and it discharges with almost its full violence.

The conclusion is that the conductors are there to establish and collect the field, while the energy resides in the dielectric between them. In modern terms the energy density in the field is $\\frac{1}{2}\\varepsilon E^2$, integrated over the dielectric volume.

This is also the ancestor of dielectric absorption: the fact that charge can be genuinely held in the dielectric is why a large capacitor recovers voltage after being shorted and released.`,
    },
    {
      id: 'o4q2', type: 'mcq',
      prompt: `A Leyden jar holds vastly more charge at a given voltage than an isolated metal sphere of similar size. Why?`,
      choices: [
        { text: `Water conducts better than metal`, why: 'Water conducts far worse than metal; the water was simply a convenient inner conductor.' },
        { text: `A second conductor very close by, carrying opposite charge, cancels most of the self-repulsion, so the same charge sits at a much lower potential`, correct: true, why: 'Correct. Capacitance is governed by proximity, and the glass lets the two conductors sit a fraction of a millimetre apart.' },
        { text: `The glass generates additional charge`, why: 'The glass generates nothing; it polarises, which increases the capacitance by $\\varepsilon_r$ but does not create charge.' },
        { text: `The jar shape concentrates the field at the corners`, why: 'Field concentration at corners is a liability in high-voltage design, not the mechanism here.' },
      ],
      solution: `Charge on an isolated conductor repels itself, so the potential rises quickly as you add more. Bring an oppositely charged conductor close and that self-repulsion is largely offset by attraction across the gap. The same charge now corresponds to a much lower voltage — which is precisely the statement that the capacitance is much larger.

Quantitatively, $C = \\varepsilon_r \\varepsilon_0 A/d$: the capacitance is set by the facing area and the separation, and the glass allows a separation of about a millimetre over a large rolled area. An isolated sphere of 10 cm radius is about 11 pF; a Leyden jar is of order 1 nF — a factor of nearly a hundred, in a device of comparable size.`,
    },
    {
      id: 'o4q3', type: 'numeric',
      prompt: `A Leyden jar of $1.2\\ \\text{nF}$ is charged to $28\\ \\text{kV}$. If it discharges in $3\\ \\mu\\text{s}$, what is the average power delivered, in kilowatts?`,
      answer: 157, unit: 'kW', tolerance: 0.05,
      solution: `**Stored energy:**

$$W = \\tfrac{1}{2}CV^{2} = \\tfrac{1}{2} \\times 1.2\\times10^{-9} \\times (2.8\\times10^{4})^{2} = 0.470\\ \\text{J}$$

**Average power over the discharge:**

$$P = \\frac{W}{t} = \\frac{0.470}{3\\times10^{-6}} = 1.57\\times10^{5}\\ \\text{W} = 157\\ \\text{kW}$$

This is the character of a capacitor discharge and the reason Musschenbroek's shock was so memorable. Less than half a joule — about the energy of dropping a small apple a few centimetres — delivered in three microseconds becomes 157 kW of instantaneous power.

The same arithmetic runs through every pulse-power application since: a defibrillator, a photographic flash, a capacitor-discharge welder, an electromagnetic forming press. Modest energy, divided by very short time, equals large power. A capacitor's distinctive ability is not to hold much energy but to deliver what it holds extremely quickly.`,
      hint: `Find the stored energy first, then divide by the discharge time.`,
    },
    {
      id: 'o4q4', type: 'mcq',
      prompt: `A $450\\ \\text{V}$ DC-link capacitor has been isolated, shorted with a screwdriver, measured at zero volts, and the short removed. Ten minutes later it reads $38\\ \\text{V}$. What happened?`,
      choices: [
        { text: `The equipment was not properly isolated and has recharged`, why: 'Possible in principle and always worth checking \u2014 but the recovery pattern here, from zero to a modest fraction of the original, is the classic signature of something else.' },
        { text: `Dielectric absorption \u2014 slowly relaxing polarisation in the dielectric returns charge to the plates`, correct: true, why: 'Correct, and the reason maintenance procedure is to short the terminals and leave the short in place rather than simply verifying zero volts.' },
        { text: `The meter is faulty`, why: 'The effect is real, reproducible and specified by capacitor manufacturers.' },
        { text: `Capacitance increased as it cooled`, why: 'Capacitance does vary with temperature, but with zero charge on the plates there is nothing for a capacitance change to produce.' },
      ],
      solution: `Not all polarisation in a dielectric relaxes instantly. Some mechanisms have time constants of seconds to minutes, so a fast discharge removes the charge on the plates while leaving charge bound in the dielectric. When the short is removed, that charge redistributes and the terminal voltage recovers — typically to a few per cent of the original, which from 450 V is tens of volts.

Tens of volts across a large capacitance is a genuine hazard, and more importantly it will be unexpected by whoever measured zero and walked away.

The procedure that follows is: short the terminals, **leave the shorting link in place** for the duration of the work, and re-verify before touching. Manufacturers specify dielectric absorption as a percentage, and it is also why precision sample-and-hold circuits use polypropylene or PTFE capacitors, whose absorption is an order of magnitude lower than most.`,
    },
    {
      id: 'o4q5', type: 'mcq',
      prompt: `Why is the Leyden jar best described as a *buffer* rather than a source of electricity?`,
      choices: [
        { text: `It stores only what something else has put into it, and releases it uncontrollably in microseconds`, correct: true, why: 'Correct on both counts. It generates nothing, and it cannot deliver a sustained current.' },
        { text: `It produces alternating current`, why: 'A simple discharge is unidirectional, though a low-resistance discharge can ring.' },
        { text: `It needs a battery to operate`, why: 'It long predates the battery \u2014 it was charged from a friction machine.' },
        { text: `It cannot store more than a microjoule`, why: 'A typical jar holds around half a joule, which is small but far more than a microjoule.' },
      ],
      solution: `The jar is a reservoir with no pump. Whatever charge it holds was put there by a friction machine, at microampere rates, and it gives that charge back in a single microsecond-scale dump rather than as a controllable current.

Both halves of that remain the defining character of a capacitor. In a modern converter, the DC-link capacitor buffers energy between switching events and absorbs the mismatch between source and load, but the energy still comes from somewhere else and the capacitor still cannot sustain a current for long.

This is why the jar, despite being a hundredfold improvement in stored energy, did not solve the real problem. A continuous current needed something that converts another form of energy on an ongoing basis, and that arrived in 1800 as [[org-05|Volta's pile]].`,
    },
  ],

  problems: [
    {
      id: 'o4p1', level: 1,
      statement: `A parallel-plate capacitor has plates of $0.040\\ \\text{m}^2$ separated by $0.10\\ \\text{mm}$ of polypropylene, $\\varepsilon_r = 2.2$.

Find its capacitance, and the energy stored at $600\\ \\text{V}$. Then find the electric field in the dielectric and compare it with polypropylene's breakdown strength of roughly $500\\ \\text{MV/m}$.`,
      solution: `**Capacitance:**

$$C = \\varepsilon_r\\varepsilon_0\\frac{A}{d} = \\frac{2.2 \\times 8.854\\times10^{-12} \\times 0.040}{1.0\\times10^{-4}} = 7.79\\ \\text{nF}$$

**Stored energy at 600 V:**

$$W = \\tfrac{1}{2}CV^{2} = \\tfrac{1}{2} \\times 7.79\\times10^{-9} \\times 3.6\\times10^{5} = 1.40\\ \\text{mJ}$$

**Field in the dielectric:**

$$E = \\frac{V}{d} = \\frac{600}{1.0\\times10^{-4}} = 6.0\\ \\text{MV/m}$$

**Margin:**

$$\\frac{500}{6.0} \\approx 83$$

A safety factor of about 83 on the intrinsic breakdown strength.

**Why that enormous margin is not excessive.** Intrinsic breakdown strength is measured on pristine material under ideal conditions. A real capacitor has:

- *voids and inclusions* in the film, where partial discharge starts far below the bulk strength;
- *edge effects* at the ends of the metallisation, where the field concentrates;
- *ageing*, as partial discharge gradually erodes the film;
- *temperature*, which lowers strength;
- *transient overvoltages* from the circuit it sits in, which may be several times the nominal.

Film capacitors are also expected to last tens of thousands of hours, and lifetime is a steep function of field — typically going as $E$ to a power between 7 and 10, so a 20 % reduction in field can multiply life by five. Designing at a large margin is therefore an economic choice about lifetime, not timidity.`,
      answer: `$7.79\\ \\text{nF}$, $1.40\\ \\text{mJ}$ at 600 V, with a field of $6.0\\ \\text{MV/m}$ — a margin of about 83 on intrinsic strength, which is normal once voids, edges, ageing and lifetime are accounted for.`,
    },
    {
      id: 'o4p2', level: 2,
      statement: `A converter has a $470\\ \\mu\\text{F}$ DC link at $400\\ \\text{V}$. Safety rules require it to fall below $60\\ \\text{V}$ within $5\\ \\text{s}$ of isolation, and the continuous loss in the bleeder must not exceed $4\\ \\text{W}$.

Show that these two requirements conflict, and design something that satisfies both.`,
      solution: `**Requirement 1 — discharge time.** With a bleeder $R$ across the link, $v(t) = V_0\\e^{-t/RC}$:

$$60 = 400\\,\\e^{-5/(470\\times10^{-6}R)} \;\\Rightarrow\; \\frac{5}{470\\times10^{-6}R} = \\ln\\frac{400}{60} = 1.897$$

$$R = \\frac{5}{1.897 \\times 470\\times10^{-6}} = 5610\\ \\Omega$$

So $R \\le 5.61\\ \\text{k}\\Omega$.

**Requirement 2 — standing loss.**

$$P = \\frac{V^2}{R} \\le 4\\ \\text{W} \;\\Rightarrow\; R \\ge \\frac{400^2}{4} = 40\\,000\\ \\Omega$$

So $R \\ge 40\\ \\text{k}\\Omega$.

**The conflict.** The requirements demand $R \\le 5.6\\ \\text{k}\\Omega$ and $R \\ge 40\\ \\text{k}\\Omega$ simultaneously. No single resistor satisfies both — they are apart by a factor of about seven. With a fixed bleeder you must choose: 5.6 kΩ dissipates $400^2/5610 = 28.5\\ \\text{W}$ continuously, which is both wasteful and a significant heat source inside the enclosure; 40 kΩ takes $40\\,000 \\times 470\\times10^{-6} \\times 1.897 = 35.7\\ \\text{s}$ to reach 60 V, seven times too slow.

**Resolution: make the bleeder conditional.** The two requirements apply at different times — one during operation, one after isolation — so the resistor should not be the same in both states.

*Design.* Fit a **switched active discharge**:

- A permanent high-value bleeder of $100\\ \\text{k}\\Omega$ for fail-safe discharge, dissipating $400^2/100\\,000 = 1.6\\ \\text{W}$ continuously — comfortably inside the 4 W budget. On its own it discharges in about 89 s, which is the fallback if everything else fails.
- A $2.2\\ \\text{k}\\Omega$ discharge resistor in series with a MOSFET or relay, switched on only when loss of input is detected. This gives $RC = 1.03\\ \\text{s}$ and reaches 60 V in $1.03 \\times 1.897 = 1.96\\ \\text{s}$ — inside the 5 s requirement with margin.
- The discharge resistor must be rated for the **pulse**, not for continuous duty: it absorbs the full stored energy $\\frac{1}{2}CV^2 = \\frac{1}{2}(470\\times10^{-6})(400)^2 = 37.6\\ \\text{J}$ in about 2 s, an average of roughly 19 W during the event with a peak of $400^2/2200 = 73\\ \\text{W}$ at the first instant. Specify a pulse-rated wirewound part by its single-pulse joule rating, and check the duty cycle if the equipment is power-cycled frequently.

*Checks a real design still needs.* The detection circuit must be powered from the link itself so that it works when the input is gone. The switch must fail safe — if it fails open, the 100 kΩ bleeder still discharges the link, which is why it is there. And the whole function must be verifiable: a test point and a documented procedure, because a discharge circuit that has silently failed is more dangerous than none at all, since people will have come to rely on it.

**The general principle.** When two requirements conflict, check whether they actually apply at the same time. Here they do not, and the resolution is a circuit that has two states rather than a compromise value that satisfies neither.`,
      answer: `Discharge needs $R \\le 5.6\\ \\text{k}\\Omega$ and the loss budget needs $R \\ge 40\\ \\text{k}\\Omega$ — irreconcilable with one resistor. Use a $100\\ \\text{k}\\Omega$ permanent bleeder (1.6 W) plus a switched $2.2\\ \\text{k}\\Omega$ active discharge giving 1.96 s, pulse-rated for 37.6 J.`,
    },
    {
      id: 'o4p3', level: 3,
      statement: `Compare the Leyden jar with a modern lithium-ion cell as energy stores, on energy per unit volume, energy per unit mass, peak power, and how each delivers its energy.

Then explain why capacitors have not displaced batteries despite 275 years of development, and identify the one application where they have.`,
      solution: `**Putting numbers on both.**

A Leyden jar: roughly 1 nF at 30 kV gives $\\frac{1}{2}CV^2 = 0.45\\ \\text{J}$, in a volume of perhaps $10^{-3}\\ \\text{m}^3$ and a mass of about 0.5 kg.

$$\\text{Energy density} \\approx 450\\ \\text{J/m}^3 = 0.45\\ \\text{kJ/m}^3, \\qquad 0.9\\ \\text{J/kg}$$

A modern film capacitor: a $470\\ \\mu\\text{F}$, 450 V DC-link part holds $\\frac{1}{2}(470\\times10^{-6})(450)^2 = 47.6\\ \\text{J}$ in roughly $3\\times10^{-4}\\ \\text{m}^3$ and 0.3 kg:

$$\\approx 1.6\\times10^{5}\\ \\text{J/m}^3, \\qquad 160\\ \\text{J/kg}$$

A lithium-ion cell: about 250 Wh/kg is $9\\times10^{5}\\ \\text{J/kg}$, and roughly $6\\times10^{8}\\ \\text{J/m}^3$.

| | Leyden jar | Film capacitor | Supercapacitor | Li-ion cell |
|---|---|---|---|---|
| Energy per kg | ~0.9 J | ~160 J | ~20 kJ | ~900 kJ |
| Peak power per kg | enormous | very high | high | moderate |
| Cycle life | unlimited | unlimited | ~10⁶ | ~10³ |
| Self-discharge | minutes–hours | days | days | months |
| Delivery | microseconds, uncontrolled | sub-millisecond | seconds | hours |

**Energy density is the whole story.** Li-ion beats a film capacitor by a factor of about 5600 per kilogram, and even a supercapacitor by about 45. That gap is not an engineering shortfall waiting to be closed; it is structural.

**Why the gap is structural.** A capacitor stores energy in an electric field in a dielectric, and the energy density is $\\frac{1}{2}\\varepsilon E^2$. The field is hard-capped by the dielectric strength of the material — a few hundred MV/m for the best polymers — because above it the material fails. A battery stores energy in chemical bonds, where the relevant energy per unit volume is set by electron binding energies and is orders of magnitude higher. You are not comparing two engineering solutions; you are comparing field energy with chemical energy, and chemistry wins by construction.

**What capacitors win on, decisively.**

- *Power density.* A capacitor delivers its energy in microseconds; a battery is limited by reaction kinetics and internal resistance.
- *Cycle life.* Nothing is consumed, so a capacitor can be charged and discharged indefinitely. A Li-ion cell degrades from the first cycle.
- *Efficiency and temperature range.* Round-trip efficiency near unity, and operation where battery chemistry struggles.
- *Predictability.* The stored energy is exactly $\\frac{1}{2}CV^2$, with no dependence on state of health, temperature history or discharge rate.

**So the division of labour is permanent**, and it is the same one the eighteenth century discovered: the jar buffers, the pile supplies. Capacitors are used wherever the requirement is *power*, and batteries wherever it is *energy*.

**The application where they have displaced batteries.** Where the requirement is high power for a short time, many times over, a capacitor wins outright:

- *Regenerative braking buffers* in trams, buses and cranes. A braking event lasts seconds, repeats thousands of times a day, and would destroy a battery through cycling. Supercapacitors handle it for the life of the vehicle.
- *Pulse power* — welding, electromagnetic forming, flash lamps, defibrillators, fusion research. A defibrillator needs 200 J in 10 ms, which is 20 kW; no battery of that size can deliver it, and a capacitor charged over several seconds by a small battery does so easily. That combination — battery for energy, capacitor for power — is the architecture, and it is the eighteenth-century division of labour expressed in a modern device.
- *Ride-through* in converters and UPS systems, covering milliseconds-to-seconds supply interruptions.
- *Memory backup and real-time clocks*, where a supercapacitor's indefinite cycle life beats a coin cell that must be replaced.

Even in these, the capacitor almost always sits alongside a battery rather than replacing it. The jar never did become a source, and it never will.`,
      answer: `Li-ion exceeds a film capacitor by a factor of ~5600 in energy per kilogram, and the gap is structural — field energy is capped by dielectric strength, chemical energy is not. Capacitors win on power density, cycle life and predictability, so they have displaced batteries only where the requirement is high power repeated often: regenerative braking, pulse power and ride-through.`,
    },
  ],
}
