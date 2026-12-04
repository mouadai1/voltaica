import type { WrittenLesson } from './index'

export const org02: WrittenLesson = {
  id: 'org-02',
  story: 'Two stones that misbehave. One pulls at straw after it has been rubbed; the other pulls at iron without being touched at all. For two thousand years nobody can say whether they are the same thing.',
  sections: [
    {
      stage: 'history',
      title: 'Two anomalies, two thousand years apart from any use',
      blocks: [
        { kind: 'prose', text: `The written record begins with amber. Later writers attribute to Thales of Miletus, around 600 BC, the observation that amber rubbed with fur or cloth will pick up light objects — straw, chaff, a feather. The Greek for amber is *\u1f24\u03bb\u03b5\u03ba\u03c4\u03c1\u03bf\u03bd*, which is where the word electricity eventually comes from.

The second anomaly is the lodestone: naturally magnetised magnetite, which attracts iron with no rubbing and no preparation at all. It was known in Greece, in China and in India, and by the eleventh century the Chinese scholar Shen Kuo describes a magnetised needle used for direction-finding and notes that it does not point exactly to true south.

In 1269 Petrus Peregrinus wrote the *Epistola de magnete*, a careful experimental study of the lodestone. He identified poles, showed that like poles repel, and found that breaking a magnet in half produces two complete magnets rather than two separated poles.

Then, essentially, nothing for three centuries.` },
        { kind: 'callout', tone: 'history', title: 'Why nothing happened for so long', text: `It is tempting to read this as a failure of curiosity. It is better read as a failure of *instrument*. Both effects are weak, both are qualitative, and neither can be made larger at will. Until somebody built a device that produced the effect on demand and an instrument that measured it, there was nothing to do with either observation but repeat it. The history of this subject is largely a history of instruments, and that pattern does not stop in 1600.` },
      ],
    },
    {
      stage: 'need',
      title: 'What finally made the question urgent',
      blocks: [
        { kind: 'prose', text: `The lodestone acquired a use long before it acquired an explanation: navigation. By the time European ships were crossing oceans, the compass was indispensable, and its oddities had become commercially important. Why does the needle not point exactly north? Why does the deviation change with where you are? Why does a needle, freely suspended, also dip downwards?

These were not idle questions. A navigator who misunderstood magnetic variation could be hundreds of kilometres from where he believed himself to be.

Amber, meanwhile, had no use at all. It was a curiosity performed at dinner tables. That contrast matters: the magnetic effect got two thousand years of attention because it was useful, and the electric effect got almost none. When the two were finally investigated together, it was by someone who began from the magnetic side.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Gilbert, 1600, and the first instrument',
      blocks: [
        { kind: 'prose', text: `William Gilbert was physician to Elizabeth I, and he spent nearly twenty years on experiments that he published in 1600 as *De Magnete*. It is generally regarded as the first major work of experimental physical science — not because its conclusions all survived, but because it argues from experiment rather than from authority, and says so explicitly.

Three results matter here.

**The Earth is a magnet.** Gilbert ground a lodestone into a sphere, which he called a *terrella*, and moved a small compass needle over its surface. The needle's behaviour — direction, and dip — reproduced what navigators observed on the Earth's surface. The conclusion, that the Earth itself is a great magnet, replaced the prevailing idea that the compass was drawn by a celestial pole or by a mountain of lodestone at the north.

**Many materials can be electrified, not just amber.** Gilbert rubbed glass, sulphur, sealing wax, resin and precious stones, and found the amber effect in all of them. He called such substances *electrics*, from the Greek, and that coinage is the origin of the word.

**The two effects are different.** This is the result that mattered most for everything that follows, and he established it by listing differences, not by asserting them.` },
        { kind: 'table',
          caption: 'Gilbert\u2019s comparison, which is still the right way to tell the two phenomena apart on a bench.',
          head: ['Property', 'The amber effect', 'The lodestone'],
          rows: [
            ['Needs preparation', 'yes \u2014 must be rubbed', 'no \u2014 permanent'],
            ['What it attracts', 'almost anything light', 'iron and a few other metals only'],
            ['Effect of heat', 'destroyed', 'destroyed only at high temperature'],
            ['Effect of a flame nearby', 'discharged', 'unaffected'],
            ['Blocked by paper or cloth', 'yes', 'no'],
            ['Has distinct poles', 'no', 'yes \u2014 and they cannot be separated'],
            ['Attracts and repels', 'attracts (as then observed)', 'both, depending on pole'],
          ] },
        { kind: 'prose', text: `Gilbert also built the first electrical instrument: the *versorium*, a light metal needle pivoted on a point, free to turn. Bring an electrified body near and the needle swings towards it. It is a detector rather than a measuring device, but it is the ancestor of the electroscope and therefore of every electrical instrument since.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Why they really are different \u2014 and also not',
      blocks: [
        { kind: 'prose', text: `Gilbert's separation was correct, important, and in a deep sense temporary. It is worth holding both halves of that at once.

**They are different in the way that matters for the bench.** Charge sits still and can be moved onto an object; magnetism cannot be poured onto something, and magnetic poles always come in pairs. You can isolate a positive charge. Nobody has ever isolated a north pole — Peregrinus found that out in 1269 by breaking a magnet, and no experiment since has contradicted him.

**They are the same in the way that matters for the theory.** In 1820 [[org-06|Ørsted]] showed that an electric current produces magnetism, and in 1831 [[org-07|Faraday]] showed that changing magnetism produces electricity. By 1865 [[em-07|Maxwell]] had written them as one structure. The modern view is that magnetism is what electric charge looks like when it moves — the two are components of a single field, and which one you observe depends partly on your frame of reference.

So Gilbert was right to separate them in 1600, because without the separation neither could be studied properly, and the reunification two centuries later is the single most consequential result in the subject. Both the separation and the reunion were necessary.` },
        { kind: 'callout', tone: 'intuition', title: 'The question Gilbert could not have asked', text: `Notice that the reunification required something Gilbert did not have and could not have imagined: a **sustained current**. Every one of his electrical experiments involved charge sitting on a surface, or discharging in an instant. \u00d8rsted\u2019s discovery is impossible with static electricity, because the effect needs a current flowing for long enough to see a needle move. This is why the two fields could not be joined before 1800: the instrument that would join them, [[org-05|the pile]], did not exist.` },
      ],
    },
    {
      stage: 'physics',
      title: 'What is actually happening when you rub amber',
      blocks: [
        { kind: 'prose', text: `Rubbing two different insulating materials together transfers electrons from one to the other. Which direction depends on the pair: materials can be put in a rough order — the triboelectric series — such that a material higher in the list gives up electrons to one lower down.

Amber rubbed with fur takes electrons from the fur and becomes negatively charged. Glass rubbed with silk gives up electrons and becomes positively charged. This is exactly the two kinds of electricity that [[org-03|du Fay]] would identify in 1733 and call resinous and vitreous.

Note how small the quantities are. A vigorously rubbed rod might carry a few nanocoulombs — of order $10^{10}$ excess electrons. That is an enormous number of electrons and a trivial quantity of charge, which is a useful calibration to carry: the elementary charge is very small indeed.

The reason the effect only works on insulators is that charge deposited on a conductor would immediately spread out and leak away through your hand. The amber keeps its charge because the charge cannot move. This is the distinction [[phys-03|conductors and insulators]] develops properly, and Stephen Gray established it experimentally in 1729 by transmitting the "electric virtue" hundreds of feet along a suspended thread.` },
        { kind: 'callout', tone: 'rigour', title: 'Why the straw is attracted even though it is uncharged', text: `A charged rod attracts *neutral* objects, which looks like it should be impossible. The mechanism is induction: the rod\u2019s field pulls the object\u2019s own charges slightly apart, bringing opposite charge closer to the rod than like charge. Since the Coulomb force falls with distance, the attraction on the near side wins and the net force is attractive. This is why a charged rod picks up paper, dust and hair indiscriminately \u2014 and it is also the mechanism behind the electrophorus, electrostatic precipitators and the image-charge problems in [[phys-04|Coulomb\u2019s law]].` },
      ],
    },
    {
      stage: 'principles',
      title: 'What was established, and what was merely believed',
      blocks: [
        { kind: 'prose', text: `By 1600, the following were genuinely established by experiment:

1. Several materials, not just amber, can be put into an attractive state by friction.
2. That state is destroyed by heat, by flame, and by contact with certain other materials.
3. The lodestone's attraction is a different phenomenon, by the list of differences above.
4. A magnet has two poles, they cannot be separated, and like poles repel.
5. The Earth behaves as a magnet, demonstrated by the terrella.

And the following were believed but not established:

- That the electric effect was caused by an *effluvium* — a material emanation streaming from the rubbed body. Gilbert held this; it is wrong, and it took until the field concept of the nineteenth century to replace properly.
- That electric attraction had no repulsive counterpart. Repulsion between like charges would be reported later in the century, and systematised by du Fay in 1733.

Separating the two lists is the historian's job, but it is also the engineer's. Distinguishing what a measurement demonstrates from what the surrounding story asserts is the same skill in both cases.` },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Putting a number on a nanocoulomb',
      blocks: [
        { kind: 'example',
          title: 'How many electrons are on a rubbed rod?',
          given: `A vigorously rubbed plastic rod carries a charge of about $-4\\ \\text{nC}$. The elementary charge is $e = 1.602\\times10^{-19}\\ \\text{C}$.`,
          find: `The number of excess electrons, and the mass they represent.`,
          steps: [
            { text: `**Number of electrons:**`,
              tex: 'N = \\frac{4\\times10^{-9}}{1.602\\times10^{-19}} = 2.5\\times10^{10}' },
            { text: `**Mass**, with the electron mass $9.11\\times10^{-31}\\ \\text{kg}$:`,
              tex: 'm = 2.5\\times10^{10} \\times 9.11\\times10^{-31} = 2.3\\times10^{-20}\\ \\mathrm{kg}' },
          ],
          answer: `About $2.5\\times10^{10}$ excess electrons — twenty-five billion — weighing some $2\\times10^{-20}\\ \\text{kg}$, which is around a hundred-million-millionth of a microgram.`,
          check: `Two things worth extracting. First, "a few nanocoulombs" sounds negligible and corresponds to tens of billions of particles: the coulomb is an enormous unit at this scale. Second, the mass transfer is utterly unmeasurable, which is why friction electrification looks like nothing is happening. It also explains why Gilbert\u2019s effluvium theory was reasonable: something *is* being transferred, it just has no detectable weight.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where these two still show up',
      blocks: [
        { kind: 'prose', text: `**Static electricity, as a nuisance and a hazard.** Walking across a carpet can put several kilovolts on a person. That is harmless to the person and fatal to a MOSFET, which is why electronics handling has grounded mats, wrist straps and conductive packaging. In fuel handling, powder processing and printing, the same charge accumulation is an ignition source and bonding is mandatory.

**Static electricity, used deliberately.** Electrostatic precipitators clean flue gas; laser printers and photocopiers place toner; powder coating holds paint on a part before curing; inkjet printers deflect charged droplets. All of them are the amber effect, industrialised.

**The compass.** Still carried, still used, and still subject to the variation Gilbert explained. Magnetic declination is published on every chart and changes year by year as the Earth's field drifts.

**Magnetic materials.** The lodestone's descendants — ferrites, alnico, samarium-cobalt, neodymium-iron-boron — are the enabling component of every permanent-magnet motor and generator, and therefore of most electric vehicles and direct-drive wind turbines. See [[em-09|magnetic materials]].

**Magnetic recording and sensing.** Hall sensors, magnetoresistive heads, current sensors, and the magnetic position encoders in almost every servo drive.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'What a practising engineer takes from this',
      blocks: [
        { kind: 'prose', text: `**Charge accumulates wherever insulators move against each other.** Belts, pneumatic conveying of powders, fuel through a hose, plastic film on a roller. The engineering answer is almost never to prevent the charging, which is impractical, but to provide a controlled path to earth so that the charge never accumulates to a dangerous potential. Bonding and earthing are the design response.

**Dissipative is better than conductive.** An ESD wrist strap contains a resistor of around a megohm. Too conductive and it becomes a shock hazard to the person; too insulating and it does not drain the charge. Controlled dissipation, not a short circuit, is the design target.

**Humidity matters.** Surface moisture provides a leakage path, so static problems are a winter phenomenon in heated buildings and a dry-climate phenomenon generally. Many "intermittent" electronics faults are seasonal for this reason.

**Magnetic materials have a temperature limit.** Every permanent magnet has a Curie temperature above which it loses its magnetisation irreversibly, and a lower practical limit above which it begins to demagnetise under load. Motor design has to respect both, which is why rotor temperature is monitored in permanent-magnet machines.

**Do not use the two phenomena loosely in the same sentence.** Gilbert's separation is still the right working distinction on a bench. A charged object and a magnetised object behave differently, are measured differently and are made safe differently.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What this stage of the subject could not do',
      blocks: [
        { kind: 'prose', text: `**No quantities.** Gilbert could say that one substance attracted more strongly than another. He could not say how much more, and had no unit in which to express it. Without measurement there is no law, and without a law there is no engineering. [[phys-04|Coulomb]] supplied the first quantitative law 185 years later.

**No control of the amount.** Rubbing produces whatever it produces. [[org-03|Friction machines]] would make the quantity adjustable; the [[org-04|Leyden jar]] would make it storable.

**No sustained effect.** Everything is a transient. Charge a rod and it begins leaking immediately; its effect is spent in the instant it touches something.

**No theory with predictive power.** The effluvium picture accounts for attraction in a hand-waving way and predicts nothing. It cannot be used to design anything, which is the only test that matters here.

**And the wrong conclusion about repulsion.** Gilbert's framework had electric bodies attracting and had no clear place for repulsion. Making room for two kinds of electricity required another 130 years and a better instrument.

That list is a reasonable description of any field before it acquires measurement. The step from this chapter to the next is not a cleverer idea; it is a machine that produces the effect on demand.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'o2q1', type: 'mcq',
      prompt: `Which of Gilbert's observations most cleanly separates the amber effect from the lodestone, using apparatus available in 1600?`,
      choices: [
        { text: `The lodestone is heavier`, why: 'Mass has nothing to do with it, and both effects occur in materials of many densities.' },
        { text: `The amber effect requires rubbing and is destroyed by a nearby flame; the lodestone needs neither preparation nor is affected by flame`, correct: true, why: 'Correct, and both halves are easy to demonstrate. A flame ionises the surrounding air, which drains the charge \u2014 and does nothing at all to a magnet.' },
        { text: `Only the lodestone attracts paper`, why: 'The reverse: the amber effect attracts paper and many other light materials, while a lodestone ignores them.' },
        { text: `Only amber has poles`, why: 'Poles are the lodestone\u2019s signature property. A charged body has no poles.' },
      ],
      solution: `Gilbert built his case from a list of differences, and the two sharpest are preparation and persistence. Amber must be rubbed and loses its state readily — to heat, to flame, to a damp atmosphere, to contact. The lodestone is permanently magnetised and is unaffected by any of these at ordinary temperatures.

The flame test is particularly elegant with 1600 apparatus: a candle brought near a charged body discharges it within seconds, because the flame ionises the air and provides a conducting path. The same candle brought near a magnet does precisely nothing.`,
    },
    {
      id: 'o2q2', type: 'mcq',
      prompt: `Why can a charged rod attract a small piece of *uncharged* paper?`,
      choices: [
        { text: `The paper must already carry a small charge of the opposite sign`, why: 'The effect works on freshly cut paper of any history, and on neutral conductors too. No pre-existing charge is needed.' },
        { text: `The rod\u2019s field separates the paper\u2019s own charges, bringing opposite charge nearer than like charge, so the attraction wins`, correct: true, why: 'Correct. Because the force falls with distance, the nearer, opposite charge dominates and the net force is attractive.' },
        { text: `Air pressure pushes the paper towards the rod`, why: 'No pressure difference is produced; the effect works in a vacuum.' },
        { text: `Paper is magnetic`, why: 'Paper is not magnetic, and the effect works equally well on a neutral metal object.' },
      ],
      solution: `This is induction. The rod's field polarises the paper — displacing charge within its molecules, and in a conductor moving free electrons outright. The surface nearest the rod ends up with charge of the opposite sign, the far surface with like charge.

Since the Coulomb force falls as $1/r^2$, the attraction on the nearer, opposite charge exceeds the repulsion on the more distant, like charge. The net force is therefore always attractive, which is why a charged rod picks up dust, hair and paper indiscriminately without caring about their sign.

The same mechanism is behind Volta's electrophorus, electrostatic precipitators, and the attraction of a charge to an earthed metal plate.`,
    },
    {
      id: 'o2q3', type: 'numeric',
      prompt: `A rubbed rod carries $-6.0\\ \\text{nC}$. How many excess electrons does it hold, in units of $10^{10}$?`,
      answer: 3.75, unit: '\u00d710\u00b9\u2070 electrons', tolerance: 0.03,
      solution: `$$N = \\frac{6.0\\times10^{-9}}{1.602\\times10^{-19}} = 3.75\\times10^{10}$$

Thirty-seven billion electrons, for a charge small enough that most multimeters cannot measure it directly.

Two consequences follow. The coulomb is a very large unit for electrostatic work, which is why Coulomb's law gives forces of micronewtons for nanocoulomb charges at bench distances. And the mass transferred is of order $10^{-20}\\ \\text{kg}$, far below anything weighable — which is exactly why the phenomenon looked like an immaterial "virtue" or "effluvium" to everyone before the nineteenth century.`,
      hint: `Divide the total charge by the elementary charge, $1.602\\times10^{-19}\\ \\text{C}$.`,
    },
    {
      id: 'o2q4', type: 'mcq',
      prompt: `Peregrinus broke a lodestone in half in 1269 and found two complete magnets rather than a separated north and south. What modern statement does this observation correspond to?`,
      choices: [
        { text: `Magnetic field lines are closed; no magnetic monopole has ever been observed`, correct: true, why: 'Correct. In Maxwell\u2019s equations this is $\\nabla\\cdot\\vec{B} = 0$ \u2014 a statement that magnetic field lines have no beginning and no end.' },
        { text: `Magnetism is caused by electric current only`, why: 'True of the microscopic origin, but it is not what the breaking experiment shows.' },
        { text: `Iron is the only magnetic material`, why: 'Many materials are magnetic, and this experiment says nothing about which.' },
        { text: `Magnets lose strength when broken`, why: 'They do become weaker individually, but the significant result is that each piece is still a complete dipole.' },
      ],
      solution: `Breaking a magnet always yields two dipoles, never an isolated pole. Repeat it indefinitely and you never obtain a monopole; even a single atom behaves as a tiny dipole.

In Maxwell's formulation this appears as $\\nabla\\cdot\\vec{B} = 0$: magnetic field lines have no sources or sinks, so they must close on themselves. Compare it with $\\nabla\\cdot\\vec{E} = \\rho/\\varepsilon_0$, where electric field lines do begin and end on charges — which is exactly the asymmetry Peregrinus stumbled on 600 years early.

Monopoles are not forbidden by theory and some extensions of physics predict them, but none has ever been observed. Peregrinus's result has survived longer than almost any other experimental statement in the subject.`,
    },
    {
      id: 'o2q5', type: 'mcq',
      prompt: `Gilbert separated electricity from magnetism in 1600, and Ørsted reunited them in 1820. Why could that reunification not have happened earlier?`,
      choices: [
        { text: `Nobody thought to try`, why: 'Several people did try, and the connection had been suspected for decades before 1820.' },
        { text: `The connection requires a sustained current, and no source of one existed before the pile in 1800`, correct: true, why: 'Correct. \u00d8rsted\u2019s effect needs current flowing for long enough to move a needle \u2014 impossible with an electrostatic discharge lasting microseconds.' },
        { text: `Compass needles were not sensitive enough`, why: 'Compasses of the period were perfectly adequate. The missing ingredient was on the electrical side.' },
        { text: `The mathematics had not been developed`, why: '\u00d8rsted\u2019s discovery was purely experimental and needed no mathematics at all. Amp\u00e8re supplied that afterwards.' },
      ],
      solution: `A static discharge is over in microseconds and delivers a tiny quantity of charge. A compass needle has far too much inertia to respond to it, so the magnetic effect of electrostatic electricity is essentially undetectable with eighteenth-century apparatus.

Ørsted's experiment needs a current flowing steadily for seconds — and that became possible only with [[org-05|Volta's pile]] in 1800. Twenty years then passed before anyone placed the needle in the right orientation, because the deflection is *perpendicular* to the wire, and earlier searchers had looked for an attraction along it.

The general point is one this chapter keeps making: the limiting factor is usually the instrument, not the idea.`,
    },
  ],

  problems: [
    {
      id: 'o2p1', level: 1,
      statement: `Design a test, using only materials available in 1600, that distinguishes a charged glass rod from a magnetised iron rod to someone who is told nothing about either.

Give at least three independent tests, and say what each one rules out.`,
      solution: `**Test 1 — what it picks up.** Offer each rod to a scatter of chaff, paper, thread and dust, then to an iron nail and a steel needle.

- The charged rod picks up the light material of any kind and ignores the nail.
- The magnetised rod picks up the nail and the needle and ignores the chaff entirely.

This alone nearly settles it, and it rules out any explanation in which both effects are the same force of different strength.

**Test 2 — the flame.** Pass each rod slowly through the flame of a candle, then repeat test 1.

- The charged rod is now inert. The flame ionises the surrounding air and drains the charge.
- The magnetised rod is unchanged. Only sustained heat near red heat would demagnetise it.

This rules out the idea that the effect is a property of the material's shape or surface, and shows the electric state is something that can be removed.

**Test 3 — barriers and persistence.** Interpose a sheet of paper or glass between rod and target, and separately leave each rod untouched overnight.

- The charged rod's effect is suppressed by an intervening object it can discharge to, and in any case decays over hours as charge leaks away.
- The magnet works through paper and glass unchanged, and is as strong the next morning.

**Test 4 — polarity (the decisive one).** Suspend each rod by a thread so it can turn freely, and bring a second specimen of the same kind near each end.

- The magnetised rod has two distinct ends: one is attracted and the other repelled by a given end of the second magnet, and the suspended rod settles pointing roughly north.
- The charged rod shows no such two-endedness and does not orient itself to any direction.

**What this shows collectively.** Two phenomena with different carriers, different persistence, different sensitivity to the environment, and a structural difference — poles — that one has and the other does not. Gilbert's conclusion from a list very like this one was correct and was the necessary first step.`,
      answer: `What it attracts, the flame test, persistence and barriers, and the orientation of a suspended specimen. The fourth is decisive: only the magnet has poles and seeks a direction.`,
    },
    {
      id: 'o2p2', level: 2,
      statement: `A plastic film is unwound from a roll at $4\\ \\text{m/s}$ in a dry printing hall. Measurements show the film reaching a surface potential of about $15\\ \\text{kV}$ relative to the earthed frame, with an effective capacitance to earth of $220\\ \\text{pF}$.

Estimate the stored energy and decide whether it constitutes an ignition hazard in an atmosphere whose minimum ignition energy is $0.25\\ \\text{mJ}$. Then propose a mitigation, and explain why the obvious one is wrong.`,
      solution: `**Stored energy.**

$$W = \\tfrac{1}{2}CV^{2} = \\tfrac{1}{2} \\times 220\\times10^{-12} \\times (15\\times10^{3})^{2}$$

$$W = \\tfrac{1}{2} \\times 220\\times10^{-12} \\times 2.25\\times10^{8} = 0.0248\\ \\text{J} = 24.8\\ \\text{mJ}$$

**Compare with the ignition energy.**

$$\\frac{24.8\\ \\text{mJ}}{0.25\\ \\text{mJ}} \\approx 100$$

The stored energy is about a hundred times the minimum ignition energy of the atmosphere. If any appreciable fraction of it is released in a single spark — and a spark discharge from an isolated conductor typically releases most of it — this is unambiguously an ignition hazard. The installation is not acceptable.

**The obvious mitigation, and why it is wrong.** The instinctive answer is to earth the film, or to make it conductive. Neither works:

- The film is an insulator, so earthing one point drains only that point. Charge on an insulator does not move to meet an earth connection.
- Making the film conductive changes the product, and in many cases is impossible.

Worse, an isolated *conductive* object in a charging environment is the most dangerous configuration of all, because it accumulates charge over its whole area and then releases the lot in a single spark. Partial measures can make the hazard worse.

**Mitigations that do work.**

1. *Active static neutralisation.* Ionising bars along the web produce ions of both signs; the charged film attracts whichever sign it needs and neutralises continuously. This is the standard answer for moving webs and is effective because it addresses charge on an insulator, which nothing passive can.
2. *Humidity control.* Raising relative humidity above roughly 50 % provides a surface conduction path that bleeds charge as fast as it is generated. Cheap, and the reason these faults are seasonal.
3. *Bond and earth every conductive item.* Rollers, frames, guards, the operator. This does not help the film itself but removes the much worse isolated-conductor case.
4. *Reduce the generation.* Lower the speed, change the roller material, reduce separation forces. Attacking the source is always worth considering, though it usually costs throughput.
5. *Eliminate the atmosphere.* If the flammable atmosphere can be purged or ventilated below its lower explosive limit, the ignition source stops mattering. Removing one leg of the fire triangle is often cheaper than policing another.

**The general principle.** You cannot usually stop charge being generated, and you cannot drain an insulator by earthing it. Control the hazard by neutralising at the source, by providing controlled dissipation, and by never leaving a conductive object isolated.`,
      answer: `$W = 24.8\\ \\text{mJ}$, about 100× the minimum ignition energy — a clear hazard. Earthing the film does nothing, because charge on an insulator cannot migrate to an earth point; the correct answers are active ionisation, humidity, and bonding every conductive part.`,
    },
    {
      id: 'o2p3', level: 3,
      statement: `Gilbert concluded in 1600 that electricity and magnetism are distinct phenomena. Modern physics holds that they are two aspects of one field.

Make the case that Gilbert was nonetheless *right*, in the sense that matters for science — and identify what specifically changed between 1600 and 1865 that made the unification both possible and necessary. Then say what this implies about how to treat a current scientific separation you believe might be temporary.`,
      solution: `**Why Gilbert's separation was right, and necessary.**

A scientific claim is not simply true or false; it is adequate or inadequate to the evidence and the purposes at hand. Judged that way, the separation was correct on all three counts that matter.

*It matched every available observation.* The list in the lesson — rubbing, flame sensitivity, what is attracted, barriers, persistence, poles — is a genuine empirical difference across every experiment performable in 1600. A theory that said they were the same thing would have had to explain away all of it with no mechanism, which is not unification but hand-waving.

*It was productive.* Separating them created two tractable research programmes. Magnetism proceeded to terrestrial magnetism, declination and dip, and improved compasses. Electricity proceeded to friction machines, the distinction between conductors and insulators, two kinds of charge, the Leyden jar, and eventually Coulomb's law. Neither could have advanced inside a confused single subject, and the unification when it came required the mature results of both.

*It made a prediction that could fail.* "These are different" is testable, and it was eventually tested and refined. A vague claim of underlying unity in 1600 could not have been tested at all.

**What specifically changed.** Three things, in order, and the order matters.

1. **A sustained current became possible (1800).** Volta's pile. Every effect that links the two requires charge *in motion over time*, and before 1800 all electricity was either at rest or discharging in microseconds. This is the enabling condition, and nothing could have happened without it.
2. **The link was observed (1820, 1831).** Ørsted found that current deflects a needle; Faraday found that changing magnetism induces a current. These are experimental facts, not interpretations, and they made the separation untenable — because a phenomenon that produces the other cannot be wholly unrelated to it.
3. **A mathematical language existed to express the unity (1820\u20131865).** Ampère's force law, then field theory, then vector calculus. Maxwell's synthesis is not a verbal claim that they are the same; it is a set of equations in which the same field quantities appear in both, coupled by their time derivatives. Without the mathematics, "they are aspects of one thing" is a slogan.

Note that the unification was *forced by evidence*, not chosen for elegance. That is the signature of a real unification as opposed to a fashionable one.

**What follows for a separation you suspect is temporary.**

- *Keep the distinction while it is doing work.* If two phenomena behave differently under every test you can perform, treating them as one costs you predictive power and gains you nothing but a feeling of tidiness.
- *State the separation as empirical, not metaphysical.* Gilbert's list of differences is honest and refutable. "They are fundamentally different in nature" is neither.
- *Look for the missing instrument.* The reason the two could not be joined before 1800 was not a missing idea but a missing device. When a field seems stuck, the productive question is usually what cannot currently be measured or produced on demand.
- *Expect the unification to arrive through a new regime,* not through re-examining old data. Nothing in the electrostatic experiments of the eighteenth century contained the link; it appeared only when a genuinely new condition — steady current — became available.

The pattern is worth holding onto because it is still running. In the subject you will reach at the end of this curriculum, model-based and data-driven diagnosis are currently treated as separate approaches with separate literatures. Whether that separation is Gilbert's kind — correct, productive, and temporary — is an open question, and the answer will probably arrive with an instrument rather than an argument.`,
      answer: `The separation matched all available evidence, created two tractable programmes whose mature results the unification required, and was refutable. Unification needed a sustained current (1800), the observed couplings (1820, 1831) and a field mathematics (1865) — in that order, and forced by evidence rather than chosen for elegance.`,
    },
  ],
}
