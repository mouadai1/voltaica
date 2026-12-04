import type { WrittenLesson } from './index'

export const phys02: WrittenLesson = {
  id: 'phys-02',
  story: 'You can rub it, store it, spark it and measure its force. But can you make it, or destroy it? Can you have half as much as the smallest amount anyone has ever seen? Three questions that took two centuries and one oil droplet to answer.',
  sections: [
    {
      stage: 'history',
      title: 'From two fluids to one conserved, counted quantity',
      blocks: [
        { kind: 'prose', text: `Through the eighteenth century, "electricity" meant whatever made rubbed amber attract straw. In 1733 du Fay showed there were two kinds: like repels like, unlike attracts. In 1747 Franklin proposed that there was only one electric fluid, and that the two kinds were a surplus and a deficit of it — and drew the conclusion that matters most here. If rubbing only moves the fluid from one body to another, then the total cannot change. What one body gains, the other loses.

That claim — **conservation of charge** — was tested in the most elegant way by Faraday in 1843 with an ordinary ice pail. He lowered a charged metal ball into an insulated metal pail connected to an electroscope, without letting it touch. The electroscope responded, and the reading was the same wherever the ball was inside the pail. Let the ball touch the inside and the reading did not change at all. The ball's charge had induced an exactly equal charge on the outside of the pail, and transferring it changed nothing because nothing was created or lost.

The second question — whether charge comes in a smallest unit — had to wait for the electron. Between 1909 and 1913 Robert Millikan balanced charged oil droplets against gravity in an electric field, and found that every droplet's charge was a whole-number multiple of one value. Charge, like matter, is atomic.` },
        { kind: 'callout', tone: 'history', title: 'The oil-drop experiment, honestly', text: `Millikan\u2019s 1913 value was about 0.6 % below the modern one, mainly because the viscosity of air he used was slightly wrong. Later study of his notebooks showed he had excluded a number of droplets from the published analysis \u2014 a practice that would be reported very differently today. His conclusion nonetheless stands, and has been confirmed many times with better methods. It is a useful case to remember: a correct result reached by a method whose reporting would not now be acceptable.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why a conserved quantity is worth so much',
      blocks: [
        { kind: 'prose', text: `A conservation law is the most useful thing a science can have, because it lets you reason about a process without knowing its details.

You do not need to know how charge moves inside a battery to know that the current leaving one terminal equals the current entering the other. You do not need to model a network junction to know that the currents flowing into it sum to zero. You do not need to understand electrochemistry to know that depositing a given mass of copper requires a definite amount of charge. Each of these follows from conservation alone, and each is a calculation engineers do every day.

Quantisation matters for a different reason. It is the bridge between electricity and chemistry, and between the circuit and the atom. It explains Faraday's laws of electrolysis, it fixes the scale of every microscopic electrical phenomenon, and since 2019 it defines the unit of charge itself.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Three experiments that define charge',
      blocks: [
        { kind: 'prose', text: `**Du Fay, 1733 — sign.** Two glass rods rubbed with silk repel each other. Two resin rods rubbed with fur repel. A glass rod and a resin rod attract. Two kinds, and the rule that like repels like.

**Faraday's ice pail, 1843 — conservation and induction.** A charged object inside a closed conductor induces an equal and opposite charge on the inner surface and, to keep the conductor neutral overall, an equal charge of the same sign on the outer surface. The external reading measures the enclosed charge exactly, independent of where it is or what shape it has. This is Gauss's law demonstrated with a bucket, and the principle behind every Faraday cup used to measure particle beams.

**Millikan, 1909–1913 — quantisation.** A fine mist of oil is sprayed between two horizontal plates; some droplets pick up a few charges by friction or from ionised air. With the plates uncharged, each droplet falls at a terminal speed that gives its size. With a voltage applied, a droplet can be held stationary, which gives its charge. Watching a single droplet change its speed as it gains or loses a charge, Millikan found the charge always changed in jumps of the same size: about $1.6 \\times 10^{-19}$ C.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Charge is bookkeeping for electrons and protons',
      blocks: [
        { kind: 'prose', text: `With the atomic picture from [[phys-01|the previous lesson]], charge becomes simple.

Ordinary matter is made of protons, neutrons and electrons. A proton carries $+e$, an electron $-e$, a neutron nothing. A neutral object has equal numbers of protons and electrons. "Charging" an object means moving electrons onto it or off it — a few billion, typically, out of something like $10^{24}$. The object is negatively charged if it has a surplus of electrons, positively charged if it has a deficit.

Seen that way, all three properties are obvious:

- **Charge is signed**, because there are two kinds of particle with opposite charge.
- **Charge is conserved**, because rubbing, induction and conduction only move electrons from place to place; they never create or destroy them.
- **Charge is quantised**, because you cannot move half an electron.

The deep fact — and it is genuinely deep — is that the proton's charge is *exactly* equal and opposite to the electron's, to better than one part in $10^{21}$. Nothing in classical physics requires this. If it were not so, ordinary matter would carry a net charge and every object would repel every other with a force far exceeding gravity.` },
        { kind: 'callout', tone: 'intuition', title: 'Why induction does not violate conservation', text: `Bring a charged rod near a neutral metal sphere and the near side becomes oppositely charged, the far side like-charged. Has charge been created? No \u2014 electrons have moved within the sphere, and the total is still zero. Touch the far side to earth, remove the earth, then remove the rod, and the sphere is left charged. Charge has not been created even then: it has flowed between the sphere and the Earth. Conservation applies to the whole system, and the Earth is part of it.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Conservation is local, not just global',
      blocks: [
        { kind: 'prose', text: `"The total charge in the universe is constant" is true and nearly useless. The stronger and much more useful statement is that charge is conserved *locally*: it cannot vanish in one place and reappear somewhere else. If the charge inside any region changes, it is because charge has flowed across the boundary of that region.

This is not a pedantic distinction. Relativity requires it — "simultaneous" disappearance and appearance in two separated places has no frame-independent meaning — and it is precisely what makes circuit theory work. Every junction of wires is a small region; the charge inside it cannot build up appreciably; so whatever flows in must flow out.

Three further properties complete the picture:

- **Charge is invariant.** A moving charge has the same charge as a stationary one. Mass, length and time change with speed in relativity; charge does not.
- **Free charge comes only in multiples of $e$.** Quarks carry $\\pm\\frac{1}{3}e$ and $\\pm\\frac{2}{3}e$, but they are always confined in combinations with whole-number totals.
- **Charge conservation holds in every particle interaction ever observed**, including the creation and annihilation of particles. When an electron and a positron annihilate, $-e$ and $+e$ disappear together.` },
      ],
    },
    {
      stage: 'principles',
      title: 'Conservation, written as an equation',
      blocks: [
        { kind: 'equation',
          tex: '\\frac{\\partial \\rho}{\\partial t} + \\nabla\\cdot\\vec{J} = 0',
          name: 'The continuity equation',
          meaning: `At every point, the rate at which charge density increases equals the rate at which current flows in. The divergence of the current density measures net outflow from a small volume; if more flows out than in, the charge inside must fall. This is local conservation in mathematical form, and it is built into [[em-07|Maxwell's equations]].`,
          symbols: [
            { sym: '\\rho', desc: 'charge density', unit: 'C/m\u00b3' },
            { sym: '\\vec{J}', desc: 'current density', unit: 'A/m\u00b2' },
          ] },
        { kind: 'derivation',
          title: 'From the continuity equation to Kirchhoff\u2019s current law',
          steps: [
            { tex: '\\int_V \\frac{\\partial \\rho}{\\partial t}\\,\\dd V + \\oint_S \\vec{J}\\cdot\\dd\\vec{A} = 0', why: 'Integrate the continuity equation over a small volume enclosing a junction of wires, and convert the divergence term to a surface integral with the divergence theorem.' },
            { tex: '\\frac{\\dd Q_{\\text{enc}}}{\\dd t} + \\sum_k I_k = 0', why: 'The first term is the rate of change of the enclosed charge. The surface integral is non-zero only where wires pierce the surface, and there it is each wire\u2019s current, counted positive when flowing out.' },
            { tex: '\\sum_k I_k = 0', why: 'In a lumped circuit, a junction stores negligible charge, so the first term vanishes. What remains is Kirchhoff\u2019s current law.' },
          ],
          result: `Kirchhoff's current law is local charge conservation applied to a region small enough to store no charge. When that assumption fails — for instance, across a capacitor, which stores charge on its plates — current can flow "in" one side without flowing "out" of the other, and Maxwell's displacement current is what restores the balance. See [[circ-02|Kirchhoff's laws]].` },
        { kind: 'equation',
          tex: 'Q = Ne, \\qquad m = \\frac{QM}{zF}',
          name: 'Quantisation, and Faraday\u2019s law of electrolysis',
          meaning: `Any charge is a whole number of elementary charges. In electrolysis, depositing one mole of an ion of charge $z e$ requires $z$ moles of electrons, which is $zF$ coulombs, where the Faraday constant $F = N_A e = 96\\,485$ C/mol. This is the link between a measured charge and a mass of material, and it is how charge was first known to be atomic.`,
          symbols: [
            { sym: 'N', desc: 'number of elementary charges', unit: '\u2014' },
            { sym: 'M', desc: 'molar mass of the deposited species', unit: 'g/mol' },
            { sym: 'z', desc: 'charge number of the ion', unit: '\u2014' },
            { sym: 'F', desc: 'Faraday constant, 96 485', unit: 'C/mol' },
          ] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Counting charge in practice',
      blocks: [
        { kind: 'example',
          title: 'Coulomb counting in a battery',
          given: `A battery management system estimates the state of charge of a $2.5\\ \\text{A}\\cdot\\text{h}$ lithium-ion cell by integrating the measured current. Its current sensor has an offset error of $5\\ \\text{mA}$.`,
          find: `The charge capacity in coulombs, and the state-of-charge error that accumulates in one day if the offset is uncorrected.`,
          steps: [
            { text: `**Capacity in coulombs** — an ampere-hour is 3600 coulombs:`,
              tex: 'Q = 2.5 \\times 3600 = 9000\\ \\mathrm{C}' },
            { text: `**Charge error from the offset over 24 hours:**`,
              tex: '\\Delta Q = 0.005 \\times 24 \\times 3600 = 432\\ \\mathrm{C}' },
            { text: `**As a fraction of capacity:**`,
              tex: '\\frac{432}{9000} = 4.8\\ \\%' },
          ],
          answer: `$9000\\ \\text{C}$ of capacity, and a drift of **4.8 % of state of charge per day** from a 5 mA offset — growing without limit for as long as the system runs.`,
          check: `Coulomb counting is conservation of charge used as an instrument, and it is accurate over minutes and useless over weeks, because any offset integrates. Real battery management systems therefore combine it with a second, drift-free but noisy estimate \u2014 usually the cell\u2019s open-circuit voltage \u2014 and blend the two optimally with a Kalman filter. The integrator is trusted in the short term, the voltage in the long term. That fusion is the same estimation idea developed in [[pq-03|observers and estimators]].` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where conservation and quantisation do real work',
      blocks: [
        { kind: 'prose', text: `**Electroplating and refining.** Faraday's law fixes how much charge deposits a given mass. Copper for power cables is refined electrolytically to over 99.99 % purity; aluminium is produced by electrolysis at roughly 13 kWh of electricity per kilogram, which is why aluminium smelters sit next to cheap power.

**Battery fuel gauges.** Coulomb counting, as in the worked example, in every phone, laptop and electric vehicle.

**Charge amplifiers.** A piezoelectric accelerometer or pressure sensor produces a small charge proportional to the force on it. A charge amplifier converts that charge to a voltage, independent of cable capacitance — conservation used as a measurement principle.

**Faraday cups.** A conducting cup collects a beam of charged particles and measures the total charge, exactly as Faraday's ice pail did. Used in accelerators, ion implanters and mass spectrometers.

**Electrostatic discharge testing.** Standard test models specify the charge and capacitance of the discharge source, because the damage depends on how much charge is dumped where.` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Designing with a conserved quantity',
      blocks: [
        { kind: 'prose', text: `**Any integrating measurement drifts.** Coulomb counting, flux integration in a fluxgate, position from an accelerometer — integrate a small constant error and it grows linearly forever. The engineering answer is always the same: correct the integrator periodically with an independent, drift-free reference, and weigh the two by how much you trust each.

**Charge on an isolated conductor goes somewhere.** A floating metal part in a charging environment accumulates charge and discharges in a single spark. Charge cannot simply disappear; you must give it a controlled path. Every bonding and earthing rule in a hazardous area is conservation applied defensively.

**Electrolysis happens whether you want it or not.** Wherever DC current passes between metal and an electrolyte — a buried pipeline near a DC railway, a ship's hull near shore power, a damp connector — metal dissolves at the anode at the rate Faraday's law predicts. Stray-current corrosion is a design problem in railway, marine and pipeline engineering, and cathodic protection systems are designed by the same calculation.

**Capacitors store separated charge, not net charge.** A charged capacitor holds $+Q$ on one plate and $-Q$ on the other; its total charge is zero. "Charging" a capacitor moves charge from one plate to the other through the external circuit. Keeping that straight avoids a great deal of confusion in [[phys-08|capacitance]].` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What these principles do not tell you',
      blocks: [
        { kind: 'prose', text: `**Why charge is quantised.** Classical electromagnetism takes $e$ as given. Why the electron and proton charges are exactly equal and opposite is not explained by any established theory, though some proposed extensions of the Standard Model would account for it.

**Where charge sits on a conductor.** Conservation says how much there is. Where it goes — onto the outer surface, concentrated at sharp points — needs Gauss's law and the behaviour of conductors, which is [[phys-06|Gauss's law and shielding]].

**Lumped-circuit assumptions.** Kirchhoff's current law follows from conservation only if junctions store no charge. At high frequency, distributed capacitance means current entering a length of wire need not equal the current leaving it at the same instant, and the circuit becomes a transmission line.

**Quasiparticles with fractional charge.** In some exotic condensed-matter systems — the fractional quantum Hall effect — collective excitations behave as though they carry a fraction of $e$. These are emergent properties of many electrons acting together, not a violation of quantisation, but they show that "the carrier" in a material need not look like a free electron.

**Charge is not the only conserved quantity.** Energy, momentum and angular momentum are conserved too, and most of what follows in this curriculum uses them together. Charge conservation tells you where the current goes; energy conservation tells you what it costs.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'p2q1', type: 'mcq',
      prompt: `In Faraday's ice-pail experiment, a charged ball is lowered into an insulated metal pail without touching it, and the electroscope connected to the pail responds. When the ball is then allowed to touch the inside of the pail, what happens to the electroscope reading?`,
      choices: [
        { text: `It doubles, because the ball's charge is added`, why: 'The ball\u2019s charge was already accounted for: the induced charge on the outer surface already equalled it.' },
        { text: `It does not change`, correct: true, why: 'Correct. The external charge already equalled the enclosed charge; transferring it merely moves charge from the ball to the inner surface, where it cancels the induced charge.' },
        { text: `It falls to zero`, why: 'The total charge on the pail system is now exactly the ball\u2019s, all on the outside \u2014 so the reading is unchanged, not zero.' },
        { text: `It reverses sign`, why: 'No charge of opposite sign has been added; nothing could reverse it.' },
      ],
      solution: `With the ball inside, its charge $+Q$ induces $-Q$ on the inner surface of the pail and, to keep the pail neutral, $+Q$ on the outer surface. The electroscope reads the outer charge, $+Q$.

When the ball touches the inside, its $+Q$ combines with the induced $-Q$ on the inner surface and they cancel. The outer surface still carries $+Q$. Nothing visible to the electroscope has changed.

This shows two things at once: charge is conserved, and a closed conductor's external charge measures exactly the charge enclosed, whatever it is and wherever it sits. The second is Gauss's law in experimental form.`,
    },
    {
      id: 'p2q2', type: 'numeric',
      prompt: `How many electrons must be removed from a neutral metal sphere to give it a charge of $+8.0\\ \\text{nC}$? Give your answer in units of $10^{10}$.`,
      answer: 4.99, unit: '\u00d710\u00b9\u2070 electrons', tolerance: 0.02,
      solution: `$$N = \\frac{Q}{e} = \\frac{8.0\\times10^{-9}}{1.602\\times10^{-19}} = 4.99\\times10^{10}$$

Fifty billion electrons. A typical small metal sphere contains of order $10^{24}$ electrons, so this is a change of a few parts in $10^{14}$ — utterly undetectable by weighing, yet enough to give a clearly measurable force on a nearby charge.`,
      hint: `Divide the charge by the elementary charge.`,
    },
    {
      id: 'p2q3', type: 'mcq',
      prompt: `Kirchhoff's current law follows from local conservation of charge. Under what condition does it stop holding at a "junction"?`,
      choices: [
        { text: `When the currents are very large`, why: 'Magnitude alone does not matter; conservation holds at any current.' },
        { text: `When the region around the junction can store an appreciable amount of charge — for example, at high frequency where stray capacitance matters`, correct: true, why: 'Correct. The derivation drops the rate of change of enclosed charge; that step fails if charge can accumulate.' },
        { text: `When the wires are made of a non-ohmic material`, why: 'Kirchhoff\u2019s current law does not depend on the materials obeying Ohm\u2019s law.' },
        { text: `When the current is alternating`, why: 'AC by itself is fine at power frequencies; it is the combination of high frequency and appreciable capacitance that breaks the assumption.' },
      ],
      solution: `Integrating the continuity equation over a volume around a junction gives

$$\\frac{\\dd Q_{\\text{enc}}}{\\dd t} + \\sum_k I_k = 0$$

Kirchhoff's current law is what remains when $\\dd Q_{\\text{enc}}/\\dd t$ is negligible. That is an excellent approximation for an ordinary junction at power frequencies, but it fails whenever the region can store charge at a significant rate — a capacitor plate, or a node with stray capacitance at very high frequency. Conservation still holds; it is the lumped-circuit approximation that has broken. Maxwell's displacement current is what accounts for the "missing" current across a capacitor.`,
    },
    {
      id: 'p2q4', type: 'mcq',
      prompt: `A battery management system counts coulombs to estimate state of charge. Why does it also need a second, independent estimate such as open-circuit voltage?`,
      choices: [
        { text: `Because charge is not conserved inside a battery`, why: 'Charge is conserved; the problem is with the measurement, not the physics.' },
        { text: `Because any small offset in the current measurement integrates into an error that grows without limit`, correct: true, why: 'Correct. A drift-free reference is needed to pull the integrated estimate back periodically.' },
        { text: `Because the battery\u2019s capacity in coulombs is unknown`, why: 'Capacity does change with age and must be tracked, but that is a separate issue from drift.' },
        { text: `Because coulomb counting only works on AC`, why: 'It works on any current; DC is the usual case.' },
      ],
      solution: `Coulomb counting integrates the measured current. Any constant offset error, however small, integrates into a linearly growing error: 5 mA over a day is 432 C, nearly 5 % of a 2.5 Ah cell.

The cure is a second estimate that does not drift, even if it is noisy or only available at certain times. Open-circuit voltage is a function of state of charge once the cell has rested, so it provides an absolute reference. A Kalman filter blends the two: it trusts the integrator for short-term changes and the voltage for long-term correction, weighting each by its uncertainty. The same structure — a fast integrating model corrected by slower absolute measurements — appears throughout estimation and diagnosis.`,
    },
    {
      id: 'p2q5', type: 'mcq',
      prompt: `Which statement about electric charge is NOT supported by experiment?`,
      choices: [
        { text: `The charge of a moving particle is the same as when it is at rest`, why: 'This invariance is well established and required by the consistency of electromagnetism with relativity.' },
        { text: `The proton and electron charges are equal and opposite to extremely high precision`, why: 'Established to better than one part in $10^{21}$.' },
        { text: `Free particles carrying one third of the electron\u2019s charge are routinely observed`, correct: true, why: 'Correct \u2014 this is the false statement. Quarks carry thirds of $e$ but are never observed free.' },
        { text: `Charge is conserved in particle creation and annihilation`, why: 'Observed in every interaction ever recorded.' },
      ],
      solution: `Quarks carry charges of $\\pm\\frac{1}{3}e$ and $\\pm\\frac{2}{3}e$, but they are confined inside protons, neutrons and other composite particles whose total charge is always a whole multiple of $e$. Extensive searches for free fractional charges have found none.

The other three statements are among the most precisely tested facts in physics. Charge invariance is why a beam of fast electrons carries exactly the current its number flux implies; the equality of proton and electron charge is why ordinary matter is neutral; and conservation in particle interactions holds without known exception.`,
    },
  ],

  problems: [
    {
      id: 'p2p1', level: 1,
      statement: `A copper plating bath deposits copper from $\\text{Cu}^{2+}$ ions. A part with $100\\ \\text{cm}^2$ of surface is to receive a $10\\ \\mu\\text{m}$ coating, using a current of $2.0\\ \\text{A}$.

Find the mass of copper, the charge required and the plating time, assuming every electron deposits copper. Copper: density $8960\\ \\text{kg/m}^3$, molar mass $63.55\\ \\text{g/mol}$.`,
      solution: `**Volume of the coating:**

$$V = 100\\times10^{-4}\\ \\text{m}^2 \\times 10\\times10^{-6}\\ \\text{m} = 1.0\\times10^{-7}\\ \\text{m}^3$$

**Mass:**

$$m = 8960 \\times 1.0\\times10^{-7} = 8.96\\times10^{-4}\\ \\text{kg} = 0.896\\ \\text{g}$$

**Charge**, from Faraday's law with $z = 2$:

$$Q = \\frac{mzF}{M} = \\frac{0.896 \\times 2 \\times 96\\,485}{63.55} = 2721\\ \\text{C}$$

**Time at 2.0 A:**

$$t = \\frac{2721}{2.0} = 1360\\ \\text{s} \\approx 23\\ \\text{minutes}$$

In practice the current efficiency is below 100 % — some current goes into side reactions such as hydrogen evolution — so real plating times are somewhat longer. The current is also not uniform over an irregular part: edges and corners plate thicker because the field concentrates there, which is why plating thickness is specified at defined measurement points.`,
      answer: `$0.896\\ \\text{g}$ of copper, $2721\\ \\text{C}$, about $23$ minutes at 2.0 A (longer in practice, as current efficiency is below 100 %).`,
    },
    {
      id: 'p2p2', level: 2,
      statement: `A buried steel pipeline runs parallel to a DC tram line. Leakage from the rails causes a stray current of $0.5\\ \\text{A}$ to enter the pipeline at one location and leave it, into the soil, at another.

Where does corrosion occur, and at what rate in kilograms of iron per year? Iron leaves as $\\text{Fe}^{2+}$; molar mass $55.85\\ \\text{g/mol}$. Then propose two mitigations and explain each in terms of conservation of charge.`,
      solution: `**Where.** Corrosion occurs where current **leaves** the metal into the electrolyte (the soil). At that point the pipeline is an anode: for current to flow outward through the soil, positive charge must be carried away, and it is carried by iron atoms leaving as $\\text{Fe}^{2+}$ ions. Where current *enters* the pipe, the reaction at the surface is a reduction that does not consume the metal.

**Rate.** Charge per year:

$$Q = 0.5 \\times 365 \\times 24 \\times 3600 = 1.577\\times10^{7}\\ \\text{C}$$

Moles of iron, with $z = 2$:

$$n = \\frac{Q}{zF} = \\frac{1.577\\times10^{7}}{2 \\times 96\\,485} = 81.7\\ \\text{mol}$$

Mass:

$$m = 81.7 \\times 55.85 = 4.56\\ \\text{kg per year}$$

Over four and a half kilograms of steel per year, removed not uniformly but at the point of exit, often through a defect in the coating. Concentrated at a small coating defect, that can perforate a pipe wall in a few years.

**Mitigation 1 — bonding and drainage.** Provide a deliberate metallic connection from the pipeline at the exit region back to the rail return, so that the current leaves the pipe through a conductor rather than through the soil. Charge must leave the pipe somewhere; this gives it a path that does not consume iron. A diode is often included so the bond only conducts in the right direction.

**Mitigation 2 — reduce the source.** Improve rail-to-earth insulation and the return conductor's resistance, so less current leaks into the ground at all. If the charge returns to the substation through the intended path, there is no stray current to pick up.

**A third, standard measure — cathodic protection.** Drive a small current *into* the pipe everywhere, from deliberate anodes (sacrificial zinc or magnesium, or impressed-current anodes). Charge must be conserved, so the anode is where metal dissolves — and you choose it to be a replaceable block rather than the pipeline.

All three follow from the same principle: the charge must flow somewhere, and wherever it leaves a metal into an electrolyte, Faraday's law takes that metal with it. You cannot stop the reaction; you choose where it happens.`,
      answer: `Corrosion occurs where current leaves the pipe into the soil, at about 4.6 kg of iron per year for 0.5 A. Mitigate by giving the current a metallic exit path (drainage bond), by reducing leakage at the source, or with cathodic protection that makes a sacrificial anode corrode instead.`,
    },
    {
      id: 'p2p3', level: 3,
      statement: `A coulomb-counting state-of-charge estimator has a current-sensor offset of $\\pm 5\\ \\text{mA}$ (unknown sign) and a gain error of $\\pm 0.5\\ \\%$. The cell is $2.5\\ \\text{A}\\cdot\\text{h}$ and is cycled at an average $1.2\\ \\text{A}$ for 16 hours a day, resting 8 hours.

Estimate the worst-case error after one day and after one week, separating the contributions. Then design a correction strategy using open-circuit voltage and justify the weighting you would give each source.`,
      solution: `**Contributions over one day.**

*Offset.* It acts at all times, cycling or resting, because a sensor offset does not know the cell is idle:

$$\\Delta Q_{\\text{off}} = 0.005 \\times 24 \\times 3600 = 432\\ \\text{C}$$

*Gain error.* It acts only on actual current, so only during the 16 hours of cycling:

$$\\Delta Q_{\\text{gain}} = 0.005 \\times 1.2 \\times 16 \\times 3600 = 346\\ \\text{C}$$

But note: if the cell is cycled charge-and-discharge, the gain error largely cancels between the two directions — over a full cycle, the integrated current is near zero, and a proportional error of a near-zero total is small. The 346 C is the worst case only if all 16 hours are in one direction. A realistic figure for balanced cycling is a small fraction of it.

*Worst case, both in the same direction:* $432 + 346 = 778$ C, against a capacity of 9000 C:

$$\\text{error} \\le 8.6\\ \\%\\ \\text{per day}$$

**After a week.** Offset accumulates linearly: $7 \\times 432 = 3024$ C, or 34 % of capacity. The gain error, for balanced cycling, stays small. The offset dominates completely, and after a week the estimate is meaningless.

**Correction strategy.**

The structure is a state estimator with two information sources of opposite character:

- **Coulomb counting** — excellent short-term resolution, no noise to speak of, but unbounded drift.
- **Open-circuit voltage** — no drift at all, since OCV is a fixed function of state of charge for a given chemistry and temperature. But it is only valid after the cell has rested long enough for its voltage to relax (tens of minutes to hours), and for some chemistries — notably LFP — the OCV curve is very flat over much of its range, so a small voltage error means a large SoC error.

**Design.**

1. *Predict with the integrator* at every sample: $\\text{SoC}_{k+1} = \\text{SoC}_k - I_k\\Delta t/Q_{\\text{cap}}$, and grow the estimate's uncertainty at each step by the variance the offset and gain error contribute.
2. *Correct with OCV* during the 8-hour rest, once the voltage has settled. Weight the correction by the *relative* uncertainties: after 16 hours of integration the SoC uncertainty is several per cent, while a settled OCV reading on a steep part of the curve might be good to 1 %. The OCV correction should therefore dominate after a long rest.
3. *Reduce the OCV weight where the curve is flat.* On a flat region, the same voltage uncertainty maps to a large SoC uncertainty, so the filter should trust the voltage less there. This happens automatically in a Kalman filter if the measurement-noise variance is computed through the slope of the OCV curve.
4. *Estimate the offset as an additional state.* Since the offset is the dominant error and is constant or slowly varying, add it to the state vector. Each OCV correction then also refines the offset estimate, and the integrator's drift shrinks over successive days.

**Why this weighting.** Optimal fusion weights each source inversely by its variance. Immediately after a rest, OCV is the more certain of the two and should dominate; during cycling, OCV is unavailable or invalid and the integrator carries the estimate alone. A Kalman filter computes exactly these weights from the stated uncertainties, which is why it is the standard architecture for battery state estimation — and why the same structure appears in power-quality estimation in [[pq-03|block B1 of the diagnostic chain]].`,
      answer: `Worst case about 8.6 %/day, dominated by the 5 mA offset (432 C/day, 34 % after a week); gain error largely cancels under balanced cycling. Fuse coulomb counting with rested OCV in a Kalman filter, weight OCV inversely to its SoC uncertainty (low where the OCV curve is flat), and estimate the offset as an extra state.`,
    },
  ],
}
