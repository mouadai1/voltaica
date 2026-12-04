import type { WrittenLesson } from './index'

export const org07: WrittenLesson = {
  id: 'org-07',
  story: 'Eleven years of failure, then four months in which everything arrives at once: induction in August, the generator by the end of October.',
  sections: [
    {
      stage: 'history',
      title: 'The obvious question, and eleven years of no',
      blocks: [
        { kind: 'prose', text: `[[org-06|Ørsted's discovery]] in 1820 immediately raised its own converse. If a current produces magnetism, does magnetism produce a current?

Everyone asked it. Several good experimenters tried, including Ampère, and at least two came close enough that history records near-misses. Faraday's notebooks carry the ambition for years: *convert magnetism into electricity*.

They all failed for the same reason. They placed a magnet near a coil, connected a galvanometer, waited, and saw nothing. The experiment was correct in every respect except one: a stationary magnet produces nothing at all, and nobody expected that the effect would require *change*.

By 1831 Faraday had been Director of the Laboratory at the Royal Institution for six years, with a decade of chemistry behind him and the self-taught experimentalist's habit of changing one thing at a time.` },
      ],
    },
    {
      stage: 'need',
      title: 'What was riding on it',
      blocks: [
        { kind: 'prose', text: `Thirty years after [[org-05|the pile]], electricity had become genuinely useful — electrochemistry, electroplating, the first telegraph experiments, electromagnets lifting hundreds of kilograms. And it was still made by dissolving zinc.

That is a ceiling on the entire field, and it is an economic ceiling rather than a technical one. Per unit of energy, zinc costs of order a hundred times what coal costs. Electricity could therefore be a *signal*, which needs milliwatts, and it could be a laboratory *tool*. It could not be an energy supply at any price.

What was needed was a way to make electricity out of something abundant: falling water, burning coal, wind — in short, out of mechanical work. Anything that turns a shaft.

Nobody framed it that way in 1831, because nobody knew it was possible. But that is what was at stake, and it is why these four months matter more than almost any others in the subject.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Four months in 1831',
      blocks: [
        { kind: 'prose', text: `**29 August — the ring.** Faraday wound two separate coils on opposite sides of a soft iron ring. One went to a battery through a switch; the other to a galvanometer. On closing the switch the galvanometer kicked, returned to zero while the current flowed steadily, and kicked the other way when the switch opened.

That is the whole discovery, and the shape of the result is the discovery: a response at *make* and at *break*, and nothing in between. Induction is caused not by flux but by flux *changing*.

**17 October — the magnet and the helix.** If change is what matters, the change need not come from another circuit. Faraday thrust a bar magnet into a coil of wire and got a deflection — with no battery anywhere in the apparatus. Pull it out and the deflection reverses. Hold it still, anywhere, and nothing.

**28 October — the disc.** Faraday mounted a copper disc so that it rotated between the poles of a large permanent magnet, with one contact at the axle and one brushing the rim. Turning the disc produced a *continuous* current — not a transient kick, but a steady flow for as long as he turned the handle.

This is the first electrical generator. Two months earlier, every ampere in the world came from dissolving metal.` },
        { kind: 'figure', figure: 'faraday-disc', caption: 'The disc dynamo of 28 October 1831. Radial elements of the rotating copper disc cut across the field continuously, so the EMF between axle and rim is steady rather than alternating \u2014 the only common machine that produces genuine DC without a commutator.' },
        { kind: 'callout', tone: 'history', title: 'The anecdote, handled honestly', text: `Faraday is often quoted replying to a politician who asked what use the discovery was \u2014 variously "What use is a newborn baby?" or a remark about taxing it one day. The story is repeated everywhere and the evidence for it is thin; it appears decades later and the politician named changes between tellings. It is probably apocryphal. What is well documented is better anyway: Faraday\u2019s notebooks show him moving from the first observation to a working generator in sixty days, which tells you more about how he worked than any quip.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Why change, and only change',
      blocks: [
        { kind: 'prose', text: `Here is the way to hold it that makes the rest of the subject easy.

A changing magnetic field creates a circulating electric field around itself — in empty space, whether or not any wire is present. If you have put a conducting loop where that circulating field is, it pushes charges around the loop, and you call the result an EMF. The wire is a *detector*, not a participant.

Now the key point: the circulating electric field is proportional to how fast the magnetic field is changing, not to how large it is. A steady field, however enormous, creates nothing to circulate. This is why the galvanometer in the ring experiment reads zero while a large steady current flows in the primary — the flux is there, it is simply not changing.

Three practical consequences, each of which you can check in the induction bench:

**Faster means larger.** Move the magnet twice as quickly and the EMF doubles.

**Direction follows the direction of change.** In and out give opposite signs.

**Turns multiply.** Each turn of the coil encircles the same changing flux and contributes its own EMF; they add in series.` },
        { kind: 'sim', sim: 'induction-lab', title: 'Faraday\u2019s October experiment', caption: 'A magnet and a coil, with the EMF computed from the numerical time derivative of the flux \u2014 so a stationary magnet gives exactly zero, as it did for everyone who tried before 1831.', task: 'Do the experiment that failed for eleven years first: put the magnet inside the coil and hold it still. The flux reading is at its maximum and the EMF is zero. Then move it slowly, then quickly, over the same distance \u2014 identical flux change, different EMF. Finally press Oscillate: you have built an alternator, and the sinusoid on the trace is why grid electricity is AC.' },
      ],
    },
    {
      stage: 'physics',
      title: 'What the disc did that the coil did not',
      blocks: [
        { kind: 'prose', text: `The ring and the moving magnet both produce *transients*: a kick when something changes, then nothing. The disc produces a steady current, and understanding why is worth the effort.

In the disc, the field is constant and the conductor moves. Every free electron in the rotating copper is itself moving through the field, and therefore feels the magnetic part of the Lorentz force, $q\\vec{v}\\times\\vec{B}$. For a disc rotating in an axial field, that force is directed radially — so charge is driven from the axle towards the rim (or the reverse, depending on direction), continuously, for as long as rotation continues.

This is *motional* EMF, and it is physically different from the transformer EMF of the ring: there, the conductor is stationary and a genuine induced electric field does the work. The flux rule covers both, which is extremely convenient and slightly misleading, because they are different mechanisms. See the rigour note in [[em-04|Faraday's law]].

The disc also has an odd property worth noting: it is a *homopolar* machine, producing genuine DC with no commutator and no alternation. It is the only common machine that does. The price is that the EMF is tiny — a single radial conductor in a 1 T field at a few thousand rpm produces a fraction of a volt — while the current can be enormous, because the resistance of a copper disc is minute. Homopolar generators are still built for exactly that profile, supplying hundreds of kiloamperes at a few volts for electromagnetic launchers and welding.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The law, and the sign',
      blocks: [
        { kind: 'equation',
          tex: '\\mathcal{E} = -N\\frac{\\dd\\Phi}{\\dd t}',
          name: 'Faraday\u2019s law of induction',
          meaning: `The EMF induced in a coil of $N$ turns equals minus the rate of change of the magnetic flux through it. Note what the equation does *not* contain: the flux itself. Only its derivative appears, which is the entire content of the 29 August result and the reason a decade of experiments with steady fields found nothing. The minus sign is [[em-05|Lenz's law]], and it is not optional — it is energy conservation written into the equation.`,
          symbols: [
            { sym: '\\mathcal{E}', desc: 'induced EMF', unit: 'V' },
            { sym: 'N', desc: 'turns linking the flux', unit: '\u2014' },
            { sym: '\\Phi', desc: 'magnetic flux through one turn', unit: 'Wb' },
          ] },
        { kind: 'equation',
          tex: '\\mathcal{E} = B\\ell v',
          name: 'Motional EMF \u2014 the disc, and every generator since',
          meaning: `A conductor of length $\\ell$ moving at velocity $v$ perpendicular to a field $B$ develops this EMF along its length. For a rotating machine $v = \\omega r$, so output is proportional to field strength, to active conductor length, and to speed. This is the design equation of every generator: it says that to make more voltage you need a stronger field, longer conductors, or more speed — which is why machines are long, why the air gap is kept small, and why speed is fixed by the required frequency.`,
          symbols: [{ sym: 'v', desc: 'velocity perpendicular to the field', unit: 'm/s' }] },
        { kind: 'callout', tone: 'rigour', title: 'Why the minus sign is not a detail', text: `Suppose induction had no opposing sign. Turning a generator would produce current with no reaction force on the shaft, so you would get electrical energy out for no mechanical work in. The minus sign is what makes a loaded generator hard to turn \u2014 and the harder you load it electrically, the harder it is to turn mechanically. That correspondence is exact, and it is how the energy actually gets from the turbine to the customer. Every time a factory switches on, somewhere a turbine gets fractionally harder to spin.` },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Sizing the disc, and a reality check',
      blocks: [
        { kind: 'example',
          title: 'Faraday\u2019s disc, with numbers',
          given: `A copper disc of radius $R = 0.15\\ \\text{m}$ rotates at $600\\ \\text{rpm}$ in a uniform axial field of $B = 0.6\\ \\text{T}$. Contacts are at the axle and the rim.`,
          find: `The EMF between axle and rim, and what it tells you about the design of practical generators.`,
          steps: [
            { text: `**Angular velocity:**`,
              tex: '\\omega = \\frac{2\\pi \\times 600}{60} = 62.8\\ \\mathrm{rad/s}' },
            { text: `**EMF by integration.** An element at radius $r$ moves at $v = \\omega r$, so it contributes $\\dd\\mathcal{E} = B\\omega r\\,\\dd r$. Integrating from axle to rim:`,
              tex: '\\mathcal{E} = \\int_0^R B\\omega r\\,\\dd r = \\tfrac{1}{2}B\\omega R^{2}' },
            { text: `**Substituting:**`,
              tex: '\\mathcal{E} = \\tfrac{1}{2} \\times 0.6 \\times 62.8 \\times 0.15^{2} = 0.424\\ \\mathrm{V}' },
          ],
          answer: `About $0.42\\ \\text{V}$ — less than a single AA cell, from a disc the size of a dinner plate spinning at 600 rpm in a substantial field.`,
          check: `This is the crucial limitation of the homopolar machine and the reason it is a curiosity rather than the basis of the industry. There is only **one conductor** between the contacts \u2014 a single radial path through the disc \u2014 so there is no way to multiply the EMF by turns. To get 400 V you would need a thousand times the $B\\omega R^2$ product, which is not achievable. Every practical generator instead uses a **wound** armature, where $N$ turns in series multiply the EMF directly, at the cost of needing either slip rings or a commutator. That trade \u2014 many turns and a commutator, against one conductor and no commutator \u2014 is settled in favour of turns everywhere except in the few applications wanting kiloamperes at a few volts.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Essentially all of electrical generation',
      blocks: [
        { kind: 'prose', text: `**Every power station except photovoltaics.** Coal, gas, nuclear, hydro, wind, geothermal and concentrated solar all do exactly one thing: turn a shaft. The shaft turns a magnetic field past windings, and Faraday's law does the rest. The differences between a nuclear plant and a wind turbine are entirely in how the shaft is turned.

**Transformers.** A changing current in one winding changes the flux in a shared core, inducing an EMF in another. The device that made the grid economic. See [[mach-01|the transformer]].

**Induction motors.** A rotating stator field induces currents in a short-circuited rotor, which then experiences a force. See [[mach-03|the induction motor]].

**Current transformers and Rogowski coils**, which measure current without electrical contact — Faraday's law used as an instrument.

**Inductive charging**, from toothbrushes to electric buses.

**Eddy-current braking and induction heating**, where the induced currents are the point rather than the by-product.

**Homopolar machines**, the disc's direct descendants, supplying very large currents at low voltage for electromagnetic launch, welding and some research magnets.

**Metal detection and non-destructive testing**, detecting the field produced by currents induced in a nearby conductor.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'What generation engineers actually worry about',
      blocks: [
        { kind: 'prose', text: `**Speed sets frequency, so speed is not free.** For a machine with $p$ pole pairs, $f = p\\,n/60$ with $n$ in rpm. A two-pole machine on a 50 Hz system runs at 3000 rpm; a hydro turbine turning at 150 rpm needs twenty pole pairs. This is why a steam turbo-generator is a long thin cylinder and a hydro generator is a large flat ring.

**EMF per turn is fixed by flux and frequency, so the design is a trade.** From the sinusoidal form, $E = 4.44fN\\Phi_{\\max}$. Frequency is given and $\\Phi_{\\max}$ is capped by core saturation, so the voltage you want fixes $N\\Phi$: more turns of thinner wire, or fewer turns and a bigger core. Copper against iron, the oldest trade in machine design.

**The air gap is the enemy and must be small.** Flux has to cross it twice, and [[org-06|as the reluctance comparison shows]], a millimetre of air outweighs a great deal of iron. Machine air gaps are held to fractions of a millimetre, which is why rotor dynamics, bearing quality and thermal expansion all become generator design problems.

**Loading the generator loads the turbine.** This is the minus sign made operational. Grid frequency is the visible indicator: when demand exceeds generation, every machine on the system decelerates slightly and frequency falls. Frequency control is therefore a power-balance control loop with the entire grid as its plant.

**Eddy currents must be designed against.** The changing flux induces currents in the core iron as readily as in the windings. Lamination breaks up the available loops; the loss falls roughly as the square of lamination thickness.

**And the fault current comes from the same equation.** A generator's contribution to a short circuit is governed by its internal EMF and its reactances, which change over the first few cycles. This is the basis of the subtransient, transient and steady-state reactances used in [[ps-07|short-circuit calculation]].` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What Faraday had, and what the industry still needed',
      blocks: [
        { kind: 'prose', text: `It is easy to read 1831 as the moment the electrical industry begins. It is the moment it becomes *possible*; the industry is fifty years away, and the gap is instructive.

**The disc gives millivolts.** As calculated above: one conductor, no multiplication. Practical generation needed wound armatures, and therefore commutators or slip rings, with all the brush wear and sparking that implies.

**Permanent magnets of the period were weak.** The decisive improvement was self-excitation — using part of the machine's own output to energise its field winding, discovered independently by several people around 1866. Before that, a generator needed a separate magneto to excite it.

**Efficiency was poor.** Early machines wasted most of their input. Pacinotti's ring armature (1860) and Gramme's refinement (1871) made the flux distribution continuous and the efficiency respectable, which is what finally made central-station generation a commercial proposition.

**No way to change voltage.** A generator produces whatever voltage its design gives, and transmitting at that voltage limits you to about a kilometre before losses dominate. The [[mach-01|transformer]], in 1885, removed this, and only then did the modern grid become possible.

**Commutators wear out.** The DC machine needs brushes and a commutator, both of which are maintenance items and sources of sparking. This constraint drove the whole development of AC, and it was not fully escaped until [[mach-03|the induction motor]] in 1888.

The honest summary: Faraday supplied the principle, and it took fifty years of machine development, a transformer and a polyphase system before it became a power industry. Discovering the mechanism is rarely the bottleneck.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'o7q1', type: 'mcq',
      prompt: `In Faraday's ring experiment of 29 August 1831, the galvanometer kicked when the primary switch was closed, returned to zero while current flowed steadily, then kicked the other way when the switch opened. What does the behaviour *between* the kicks establish?`,
      choices: [
        { text: `The galvanometer was too insensitive to read a small steady current`, why: 'The deflections at make and break were clear; a steady effect of comparable size would have been visible.' },
        { text: `Induction depends on the rate of change of flux, not on flux itself`, correct: true, why: 'Correct, and this is why eleven years of experiments with steady fields had found nothing.' },
        { text: `The iron ring saturated while current flowed`, why: 'Saturation would alter the magnitude of the kicks, not eliminate a steady reading that physics does not predict.' },
        { text: `The two coils were not properly coupled`, why: 'They were well coupled through the iron \u2014 which is exactly why the make and break deflections were so clear.' },
      ],
      solution: `While the primary current is steady, the flux in the ring is large and constant. The secondary reads zero. The flux is unambiguously present; it is simply not changing.

This is the whole discovery in one observation, and it explains the previous decade of failure. Everyone had placed magnets near coils and waited. A stationary magnet produces a constant flux, and constant flux produces no EMF whatever its magnitude.

In the modern statement, $\\mathcal{E} = -N\\,\\dd\\Phi/\\dd t$ contains only the derivative. You can verify it directly in the induction bench: hold the magnet still at the centre of the coil, where flux is maximum, and the EMF trace sits exactly at zero.`,
    },
    {
      id: 'o7q2', type: 'mcq',
      prompt: `Faraday's disc produces a steady DC output with no commutator, which no other common machine manages. Why has it nonetheless never been used for ordinary generation?`,
      choices: [
        { text: `It produces a very low EMF, because there is only one conductor between the contacts and no way to multiply by turns`, correct: true, why: 'Correct. A dinner-plate-sized disc in a strong field at 600 rpm gives well under a volt, and there is no $N$ to multiply it.' },
        { text: `It cannot work with a permanent magnet`, why: 'Faraday\u2019s original used a permanent magnet, and it worked.' },
        { text: `It produces AC, not DC`, why: 'The opposite \u2014 it is the one machine that produces genuine DC without rectification.' },
        { text: `The disc overheats`, why: 'Heating is a consequence of the large currents it can carry, not the reason it is unsuitable.' },
      ],
      solution: `$\\mathcal{E} = \\frac{1}{2}B\\omega R^2$, and for realistic values this is a fraction of a volt. The problem is structural: between axle and rim there is a single radial conduction path, so unlike a wound armature there is no $N$ by which to multiply the EMF. You cannot put a thousand turns in series inside a solid disc.

So the homopolar machine gives low voltage and, because a copper disc has minute resistance, very high current. That profile is useless for general supply and excellent for a few specialised purposes: electromagnetic launchers, some welding processes, and research magnets, where hundreds of kiloamperes at a few volts is exactly what is wanted. Homopolar generators are still built for those.

Everything else uses a wound armature and accepts the commutator or slip rings that come with it.`,
    },
    {
      id: 'o7q3', type: 'numeric',
      prompt: `A copper disc of radius $0.20\\ \\text{m}$ rotates at $900\\ \\text{rpm}$ in an axial field of $0.45\\ \\text{T}$. What EMF appears between axle and rim, in volts?`,
      answer: 0.848, unit: 'V', tolerance: 0.04,
      solution: `**Angular velocity:**

$$\\omega = \\frac{2\\pi \\times 900}{60} = 94.25\\ \\text{rad/s}$$

**EMF**, integrating the motional contribution $B\\omega r\\,\\dd r$ from axle to rim:

$$\\mathcal{E} = \\tfrac{1}{2}B\\omega R^{2} = \\tfrac{1}{2} \\times 0.45 \\times 94.25 \\times 0.04 = 0.848\\ \\text{V}$$

Under a volt, from a 40 cm disc at 900 rpm in a field close to what a good permanent magnet provides. Note the $R^2$ dependence — doubling the radius quadruples the output, which is the only strong lever available, and it runs into mechanical limits quickly: the rim speed here is already $\\omega R = 18.9\\ \\text{m/s}$.

This is the calculation that explains why the disc, despite being the first generator ever built, was a dead end for ordinary supply.`,
      hint: `The velocity varies with radius, so integrate $B\\omega r\\,\\dd r$ from 0 to $R$.`,
    },
    {
      id: 'o7q4', type: 'mcq',
      prompt: `Why does switching on more electrical load make a turbine harder to turn?`,
      choices: [
        { text: `The generator\u2019s bearings heat up and gain friction`, why: 'A small secondary effect, and far too weak to account for the power transferred.' },
        { text: `The induced current creates a magnetic field opposing the change producing it, and so a force opposing the rotation`, correct: true, why: 'Correct \u2014 Lenz\u2019s law, which is the minus sign in Faraday\u2019s equation and the mechanism by which mechanical power becomes electrical power.' },
        { text: `The generator voltage rises, requiring more input`, why: 'Terminal voltage typically sags slightly under load; the increased torque is not driven by a voltage rise.' },
        { text: `More current means more copper losses, and that is the whole effect`, why: 'Copper loss is real but is a small fraction. The dominant effect is the opposing electromagnetic torque, which accounts for the useful power delivered.' },
      ],
      solution: `Drawing current from the armature produces its own magnetic field, which by Lenz's law opposes the change that caused it — producing a torque that opposes rotation. Maintaining speed against that torque requires more mechanical power from the turbine, and the extra power supplied is exactly what is delivered electrically, minus losses.

This is not an analogy; it is an identity. For the sliding-bar generator, $P_{\\text{mech}} = Fv = (BI\\ell)v = I(B\\ell v) = I\\mathcal{E} = P_{\\text{elec}}$.

Operationally, this is how energy gets from fuel to customer, and grid frequency is the visible indicator of the balance. When demand exceeds generation, every synchronous machine on the system decelerates slightly and the frequency falls — which is why frequency is monitored continuously and why frequency control is a power-balance loop with the whole grid as its plant.

Without the minus sign, a loaded generator would be no harder to turn than an unloaded one, and we would have unlimited free energy.`,
    },
    {
      id: 'o7q5', type: 'mcq',
      prompt: `Faraday demonstrated generation in 1831, yet the first central power stations date from 1882. What was the principal obstacle?`,
      choices: [
        { text: `Nobody saw a use for electricity`, why: 'Uses were obvious and discussed immediately; lighting and traction were proposed within years.' },
        { text: `Efficient machines, self-excitation and a way to change voltage all had to be developed`, correct: true, why: 'Correct. The principle was established in 1831; the engineering took five decades.' },
        { text: `Copper was unavailable in quantity`, why: 'Copper was mined and worked throughout the period, and the telegraph industry consumed it readily.' },
        { text: `Faraday\u2019s result was disbelieved`, why: 'It was accepted and reproduced almost immediately; Pixii built a practical magneto within a year.' },
      ],
      solution: `Three distinct problems had to be solved after the principle was known.

**Efficient machines.** Faraday's disc gives millivolts; early wound machines were inefficient and sparked badly. Pacinotti's ring armature (1860) and Gramme's development of it (1871) distributed the winding so that the output was continuous and the efficiency respectable.

**Self-excitation.** Early generators needed a separate source to energise their field magnets. Around 1866 several people independently realised the machine could excite itself from its own residual magnetism, which removed a whole subsystem.

**Voltage transformation.** A generator produces one voltage, and transmitting at low voltage limits the useful radius to about a kilometre. The [[mach-01|transformer]] in 1885 removed this constraint and made central generation at scale possible.

The pattern is worth carrying: discovering a mechanism is rarely the bottleneck. The fifty years between Faraday and Pearl Street were spent on efficiency, excitation and voltage — none of which required new physics, and all of which required engineering.`,
    },
  ],

  problems: [
    {
      id: 'o7p1', level: 1,
      statement: `A coil of 240 turns and area $18\\ \\text{cm}^2$ sits in a field perpendicular to its plane. The field is increased steadily from $0.10\\ \\text{T}$ to $0.70\\ \\text{T}$ over $40\\ \\text{ms}$.

Find the induced EMF. Then find what EMF would appear if the same change happened over $4\\ \\text{ms}$, and state what this demonstrates.`,
      solution: `**Flux change:**

$$\\Delta\\Phi = \\Delta B \\cdot A = (0.70 - 0.10) \\times 18\\times10^{-4} = 1.08\\times10^{-3}\\ \\text{Wb}$$

**EMF over 40 ms:**

$$|\\mathcal{E}| = N\\frac{\\Delta\\Phi}{\\Delta t} = 240 \\times \\frac{1.08\\times10^{-3}}{40\\times10^{-3}} = 240 \\times 0.027 = 6.48\\ \\text{V}$$

**EMF over 4 ms:** the flux change is identical, the time is ten times shorter:

$$|\\mathcal{E}| = 240 \\times \\frac{1.08\\times10^{-3}}{4\\times10^{-3}} = 64.8\\ \\text{V}$$

**What it demonstrates.** The *same* flux change produces ten times the EMF when it happens ten times faster. The induced voltage carries no information at all about how much flux changed in total — only about how fast.

Two practical corollaries follow directly.

*It is a hazard.* Interrupting a current in an inductive circuit quickly produces a very large voltage, which is why switching an inductive load arcs across contacts and why flyback protection is mandatory. The energy involved may be small; the voltage is not.

*It is a design lever.* Transformers and machines run at a chosen frequency precisely because frequency sets the rate of change. Raising the frequency from 50 Hz to 400 Hz lets the same voltage be produced from one eighth of the $N\\Phi$ product, which is why aircraft electrical systems use 400 Hz and why their transformers are so much smaller.`,
      answer: `$6.48\\ \\text{V}$ over 40 ms and $64.8\\ \\text{V}$ over 4 ms — identical flux change, tenfold EMF. Only the rate matters.`,
    },
    {
      id: 'o7p2', level: 2,
      statement: `A simple alternator has a rectangular coil of $N = 150$ turns, dimensions $0.12\\ \\text{m}$ by $0.08\\ \\text{m}$, rotating at $1500\\ \\text{rpm}$ in a uniform field of $0.85\\ \\text{T}$.

Find the peak and RMS EMF and the output frequency. Then determine what must change to produce $230\\ \\text{V}$ RMS at $50\\ \\text{Hz}$, and discuss which option a designer would actually choose.`,
      solution: `**Frequency.** One revolution produces one cycle in a two-pole machine:

$$f = \\frac{1500}{60} = 25\\ \\text{Hz}$$

**Angular velocity:**

$$\\omega = 2\\pi f = 157.1\\ \\text{rad/s}$$

**Peak EMF.** With $\\Phi = BA\\cos\\omega t$ and $A = 0.12 \\times 0.08 = 9.6\\times10^{-3}\\ \\text{m}^2$:

$$\\mathcal{E}_{\\max} = NBA\\omega = 150 \\times 0.85 \\times 9.6\\times10^{-3} \\times 157.1 = 192.3\\ \\text{V}$$

**RMS:**

$$\\mathcal{E}_{\\text{rms}} = \\frac{192.3}{\\sqrt{2}} = 136.0\\ \\text{V}$$

**Now the target: 230 V at 50 Hz.**

*Getting 50 Hz* requires either doubling the speed to 3000 rpm, or doubling the poles to four so that one revolution gives two cycles. Note that doubling the speed also doubles $\\omega$ and therefore the EMF, so the two routes are not equivalent.

*Route A — double the speed to 3000 rpm.* Frequency becomes 50 Hz and the EMF doubles to 272 V RMS, which overshoots. Reduce the turns to bring it back:

$$N = 150 \\times \\frac{230}{272} = 127\\ \\text{turns}$$

*Route B — four poles at 1500 rpm.* Frequency becomes 50 Hz with $\\omega$ unchanged, so the EMF stays at 136 V and must be raised by a factor of $230/136 = 1.69$. That means 1.69 times the $NBA$ product: 254 turns, or a larger coil, or a stronger field.

**Which a designer would choose, and why.**

- *Speed is usually not free.* In a real installation the prime mover sets the speed: a steam turbine runs fast and suits two poles; a hydro turbine or an engine-driven set runs slowly and needs many poles. The speed is an input to the design, not an output of it.
- *Flux density is capped.* $B$ cannot be raised much beyond 1.6 to 1.8 T without saturating the iron, so the field is close to a fixed ceiling in any well-used design. There is rarely headroom here.
- *Turns are the free variable, within limits.* More turns means thinner wire for the same slot area, hence more resistance and more $I^2R$ loss, and a higher synchronous reactance. The copper-against-iron trade again.
- *Area means a bigger machine*, which costs material and inertia.

**In practice the sequence is:** the prime mover fixes the speed; the required frequency then fixes the pole count; the flux density is set near the saturation limit of the chosen steel; and the turns are adjusted to give the required voltage, with the machine's physical size set by the power rating and thermal limits.

That is why a 50 Hz hydro generator with a 150 rpm turbine has twenty pole pairs and looks nothing like a 3000 rpm turbo-generator, despite both producing 50 Hz at the same voltage.`,
      answer: `$192\\ \\text{V}$ peak, $136\\ \\text{V}$ RMS at 25 Hz. For 230 V/50 Hz: either 3000 rpm with 127 turns, or four poles at 1500 rpm with 254 turns. In practice speed is fixed by the prime mover, poles follow from the frequency, flux is at the saturation limit, and turns are the adjustment.`,
    },
    {
      id: 'o7p3', level: 3,
      statement: `A 500 MW synchronous generator operates at 3000 rpm on a 50 Hz system. The grid frequency falls from 50.00 Hz to 49.85 Hz over four seconds following the sudden loss of another generating unit.

Explain, through Faraday's law and its sign, what is physically happening across the system. Estimate the power imbalance, given a total system inertia constant of $H = 4\\ \\text{s}$ on a $40\\ \\text{GW}$ base. Then explain why this calculation is becoming harder as inverter-based generation grows.`,
      solution: `**What is physically happening.**

Every synchronous generator on the system is magnetically locked to the grid frequency — its rotor turns in step with the rotating field, which is why it is called synchronous. When a unit is lost, demand instantaneously exceeds generation, and the deficit has to come from somewhere in the first instants, because electrical power cannot be stored in the network.

It comes from the *kinetic energy of the rotating masses*. Each remaining machine delivers more electrical power than its turbine is supplying, so the extra appears as an opposing electromagnetic torque — Lenz's law again — which decelerates the rotor. The whole synchronous system slows together, and frequency falls.

This is the minus sign in $\\mathcal{E} = -N\\,\\dd\\Phi/\\dd t$ operating at the scale of a continent. The frequency is not merely an indicator of imbalance; it is the mechanism by which the imbalance is temporarily absorbed.

**Estimating the imbalance.**

The swing equation in per-unit form relates the rate of change of frequency (RoCoF) to the power imbalance:

$$\\frac{\\dd f}{\\dd t} = \\frac{f_0 \\,\\Delta P}{2H\\,S_{\\text{base}}}$$

Measured RoCoF:

$$\\frac{\\dd f}{\\dd t} = \\frac{49.85 - 50.00}{4} = -0.0375\\ \\text{Hz/s}$$

Rearranging for the imbalance:

$$\\Delta P = \\frac{2H S_{\\text{base}}}{f_0}\\frac{\\dd f}{\\dd t} = \\frac{2 \\times 4 \\times 40\\times10^{9}}{50} \\times (-0.0375)$$

$$\\Delta P = 6.4\\times10^{9} \\times (-0.0375) = -240\\ \\text{MW}$$

So the system is short by roughly **240 MW** — consistent with the loss of a mid-sized unit, or a larger one partly offset by the load's own frequency sensitivity.

**Sanity check on the energy.** Total stored kinetic energy is $E = H \\times S_{\\text{base}} = 4 \\times 40\\ \\text{GJ} = 160\\ \\text{GJ}$. A 240 MW deficit for 4 s draws 960 MJ, which is 0.6 % of the store — and the frequency change is $0.15/50 = 0.3\\%$. Since kinetic energy goes as $\\omega^2$, a 0.3 % speed change releases about 0.6 % of the energy. The two agree, which is a good check that the figures are consistent.

**Why this is getting harder.**

*Inverter-based generation contributes no inherent inertia.* A PV array or a wind turbine connected through a full converter is decoupled from grid frequency by the power electronics. Its rotating mass, if any, is not magnetically locked to the system, so it does not automatically slow down and release energy when frequency falls. As the share of such generation grows, $H$ for the system falls.

*Lower $H$ means faster RoCoF for the same event.* From the equation, halving $H$ doubles the rate of fall. The same 240 MW loss on a system with $H = 2\\ \\text{s}$ gives $-0.075\\ \\text{Hz/s}$, and the frequency reaches any protection threshold in half the time.

*Protection and control were designed for slow RoCoF.* Under-frequency load shedding, RoCoF-based anti-islanding protection, and governor response all have time constants premised on the inertia of a synchronous system. Faster RoCoF can trip RoCoF relays on events that are not islanding at all, which can turn a manageable disturbance into a cascade.

*The responses being developed* are synthetic inertia (converters programmed to inject power proportional to measured RoCoF), fast frequency response from storage, grid-forming converter control that behaves as a voltage source rather than a current source, and synchronous condensers retained purely for their inertia.

*And the estimation problem itself becomes harder.* The calculation above assumed a known system inertia. With a varying mix of synchronous and inverter-based generation, $H$ changes hour by hour with the dispatch, so operators increasingly have to *estimate* inertia in real time from measured disturbances — which is itself a state-estimation problem of the kind treated in [[adv-09|smart grids]] and [[pq-03|observers and estimators]].

**The through-line.** A sign in an equation written in 1831 is, two centuries later, the reason a continent's frequency falls when a generator trips — and the reason the current engineering agenda is about what happens when a growing share of generation no longer participates in that mechanism at all.`,
      answer: `RoCoF of $-0.0375\\ \\text{Hz/s}$ with $H = 4\\ \\text{s}$ on 40 GW gives a deficit of about 240 MW, drawn from the kinetic energy of synchronous machines via the opposing torque of Lenz's law. Inverter-based generation is decoupled from frequency and contributes no inherent inertia, so $H$ falls, RoCoF rises, and protection designed for slower transients becomes a liability.`,
    },
  ],
}
