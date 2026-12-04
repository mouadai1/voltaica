import type { WrittenLesson } from './index'

export const org05: WrittenLesson = {
  id: 'org-05',
  sections: [
    {
      stage: 'history',
      title: 'A quarrel about a frog',
      blocks: [
        { kind: 'prose', text: `In the 1780s Luigi Galvani, professor of anatomy at Bologna, was dissecting frogs in a room that also contained an electrostatic machine. He noticed that a frog's leg twitched when an assistant's scalpel touched a nerve at the moment a spark jumped across the machine. Then he found the twitch could be produced with no machine at all: hanging the prepared legs on a brass hook against an iron railing was enough.

Galvani published his conclusion in 1791. Living tissue, he argued, contains its own electrical fluid — *animal electricity* — and the metals merely provide a path for it to discharge. The idea was received enthusiastically. It also happened to be wrong.

Alessandro Volta, professor of physics at Pavia, at first agreed, then began to doubt. He noticed that the twitch required **two different metals**, and that the effect was strongest for particular pairs. He put the two metals on his own tongue and tasted a distinct sourness. His conclusion inverted Galvani's: the electricity came from the junction of dissimilar metals, and the frog was not the source at all. It was an exquisitely sensitive detector — a better electroscope than any instrument then available.` },
        { kind: 'callout', tone: 'history', title: 'Both of them were partly right', text: `Galvani was wrong about this experiment but right about the larger claim: nerves really do work electrically, and bioelectricity is a real field. Volta was right that the metals were the source in the frog-leg experiment, but wrong about the mechanism \u2014 he believed mere contact between dissimilar metals generated the electricity, while the actual energy comes from a chemical reaction. The contact-versus-chemical argument ran for the better part of fifty years. Both men gave their names to the vocabulary: galvanic, galvanise, galvanometer; volt, voltaic, photovoltaic.` },
      ],
    },
    {
      stage: 'need',
      title: 'Why a steady current was the thing that was missing',
      blocks: [
        { kind: 'prose', text: `By 1800 electrostatics was a mature experimental science. Friction machines produced charge on demand, [[org-04|Leyden jars]] stored it, and Coulomb had measured the force law. And yet almost nothing could be done with any of it.

The reason is that electrostatic apparatus delivers *charge*, not *current*. A Leyden jar discharge is enormous in voltage and utterly negligible in duration: a few microcoulombs in a few microseconds. You can make a spark, kill a chicken, or give a line of monks a simultaneous shock — all of which were done — but you cannot run anything.

Every question worth asking needed a current that lasted. Does electricity decompose water? Does it heat a wire? Does it affect a magnet? Each of these requires a sustained flow, and in 1800 there was no way to produce one.

That is the gap the pile filled. It is why the pile, and not the Leyden jar or the torsion balance, is the instrument that begins electrical engineering.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'The pile, 20 March 1800',
      blocks: [
        { kind: 'prose', text: `Volta's reasoning was straightforward once he had decided the metals were the source. If a single junction of two metals produces a small effect, then many junctions in series should produce a larger one — provided they can be stacked without simply cancelling.

His solution was a repeating unit: a disc of zinc, a disc of silver or copper, and between each pair a piece of card or cloth soaked in brine. Stack thirty or sixty of these and you have the *pile*. He also built a version with the discs standing in rows of brine-filled cups, which he called the crown of cups and which is easier to see the chemistry in.

He described both in a letter to Sir Joseph Banks, President of the Royal Society, dated 20 March 1800. The reaction was immediate and worldwide.` },
        { kind: 'sim', sim: 'voltaic-pile', title: 'Build a pile', caption: 'Choose a metal pair, stack discs, and connect a load. EMF comes from the electrode potentials; the internal resistance of the wet cards is a parameter, because in a real pile it dominates everything.', task: 'Start with Zn/Cu, 12 pairs and a 100 \u03a9 load, and note the terminal voltage. Now take the pairs to 60 and watch the EMF rise \u2014 but watch the fraction of it that actually reaches the load. Then drop the load to 10 \u03a9 and see the pile collapse. Finally: set the load very low and vary the number of pairs. The short-circuit current barely moves, and the reason is the subject of the first quiz question.' },
        { kind: 'prose', text: `What happened next is the fastest sequence of consequences in the history of the subject. Within six weeks of the letter being read in London, William Nicholson and Anthony Carlisle built a pile, dipped its wires in water, and saw hydrogen and oxygen come off in the ratio two to one. Electrochemistry existed by May 1800.

Within seven years Humphry Davy, with a battery of some hundreds of plates, had isolated potassium, sodium, calcium, magnesium, barium and strontium — six new elements, all of them held too tightly in their compounds for chemistry alone to extract. Within twenty years Ørsted would put a compass needle beside a wire carrying a pile's current and discover electromagnetism.

None of this was possible in 1799.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Why two metals and a wet card make a voltage',
      blocks: [
        { kind: 'prose', text: `Here is the picture, with no chemistry notation.

Different metals hold on to their own atoms with different strength. Zinc is relatively willing to give up atoms to a conducting liquid, leaving its electrons behind in the metal; copper is much less willing. Put both in the same brine and connect them, and you have a genuine imbalance: the zinc accumulates excess electrons, the copper does not. That difference in electron pressure is the cell voltage.

Connect a wire between them and electrons flow through it from zinc to copper. At the copper, arriving electrons are consumed by a reaction in the liquid. At the zinc, more atoms dissolve to make up the deficit. The current keeps going for exactly as long as there is zinc left to dissolve.

So three things are indispensable, and the pile fails if any is missing:

1. **Two different metals**, or there is no imbalance to exploit.
2. **An electrolyte**, so that ions can move inside the cell and complete the circuit. Dry metal discs do nothing.
3. **An external path**, so that electrons can get from one metal to the other outside the liquid.

And one thing is being consumed: the zinc. A battery is not a container of electricity. It is a controlled chemical reaction with its electron transfer routed through your circuit, and it ends when a reactant runs out.` },
        { kind: 'callout', tone: 'intuition', title: 'Why the pile had to be a stack', text: `One zinc\u2013copper cell gives about 1.1 V, which is not enough to do much. Cells in series add their voltages because each one lifts the electrons a little further \u2014 the same way steps in a staircase add their heights. Volta had no theory of this; he simply observed that a taller pile gave a stronger shock. A modern 12 V lead-acid battery is six cells of about 2 V in series, which is the same construction decision made 220 years later.` },
      ],
    },
    {
      stage: 'physics',
      title: 'Where the energy actually comes from',
      blocks: [
        { kind: 'prose', text: `Volta thought the mere contact of two dissimilar metals produced the EMF. A contact potential does exist — it is called the Volta potential and it is real and measurable — but it cannot on its own drive a sustained current, and the reason is worth understanding because it is a genuine piece of physics rather than a historical footnote.

Consider a closed loop made only of metals, all at the same temperature. Every junction has a contact potential. Go all the way round the loop and the contact potentials sum to exactly zero. They must: if they did not, current would flow forever in a loop of ordinary metal with no fuel consumed, which is a perpetual motion machine of the second kind.

So a current-producing cell must contain something that is *consumed*. In the pile, that is the zinc: it oxidises, releasing chemical energy which appears as electrical energy in the external circuit. The reaction has a definite free-energy change per mole, and that is what sets the cell voltage.` },
        { kind: 'equation',
          tex: 'E_{\\text{cell}} = E^{\\circ}_{\\text{cathode}} - E^{\\circ}_{\\text{anode}}',
          name: 'Cell EMF from electrode potentials',
          meaning: `The open-circuit voltage of a cell is the difference between the standard potentials of its two electrode reactions. For zinc ($-0.76\\ \\text{V}$) and copper ($+0.34\\ \\text{V}$) that is $1.10\\ \\text{V}$, which is why the Zn/Cu pair recurs throughout the early history and in every school demonstration since. Swapping copper for silver ($+0.80\\ \\text{V}$) raises it to $1.56\\ \\text{V}$ — which is exactly why Volta used silver when he could afford it.`,
          symbols: [
            { sym: 'E^{\\circ}', desc: 'standard electrode potential, against the hydrogen reference', unit: 'V' },
          ] },
        { kind: 'callout', tone: 'rigour', title: 'The ceiling on cell voltage', text: `Cell voltage is set by chemistry, not by engineering, and the available range is narrow. Aqueous cells are bounded by the fact that water itself decomposes at about 1.23 V, so practical aqueous chemistries sit between roughly 1 and 2 V per cell. Getting past that requires abandoning water: lithium-ion cells use organic electrolytes and reach 3.6\u20133.7 V. This single constraint explains why batteries are built as long series stacks \u2014 and why a 400 V electric-vehicle pack contains over a hundred cells in series, each of which must be monitored.` },
      ],
    },
    {
      stage: 'principles',
      title: 'EMF, internal resistance and the terminal voltage',
      blocks: [
        { kind: 'prose', text: `The pile introduces a distinction that every subsequent source obeys, and that beginners routinely miss: the voltage a source *has* is not the voltage it *delivers*.

Every real source has internal resistance. In the pile this is substantial — the brine-soaked card is a poor conductor, and there are dozens of them in series. Current flowing through the source drops voltage inside it, and what appears at the terminals is what is left.` },
        { kind: 'equation',
          tex: 'V_{\\text{term}} = \\mathcal{E} - I r_{\\text{int}}, \\qquad I = \\frac{\\mathcal{E}}{r_{\\text{int}} + R_{\\text{load}}}',
          name: 'Real source model',
          meaning: `An ideal EMF in series with a resistance. On open circuit no current flows and the terminals show the full EMF; under load the terminal voltage sags in proportion to the current. This is the Thévenin equivalent of a battery, and measuring the sag is how internal resistance is determined in practice.`,
          symbols: [
            { sym: '\\mathcal{E}', desc: 'open-circuit EMF', unit: 'V' },
            { sym: 'r_{\\text{int}}', desc: 'internal resistance', unit: '\u03a9' },
          ] },
        { kind: 'derivation',
          title: 'What stacking more discs actually buys you',
          steps: [
            { tex: '\\mathcal{E}_{n} = n E_{\\text{cell}}, \\qquad r_{n} = n r_{\\text{cell}}', why: 'Cells in series: both the EMFs and the internal resistances add. This is the crucial point \u2014 you cannot add one without the other.' },
            { tex: 'I = \\frac{n E_{\\text{cell}}}{n r_{\\text{cell}} + R_{\\text{load}}}', why: 'Substituting into the loop equation.' },
            { tex: 'I \\to \\frac{E_{\\text{cell}}}{r_{\\text{cell}}} \\quad \\text{as } n \\to \\infty', why: 'Dividing through by $n$ and letting it grow: the load resistance becomes negligible beside the pile\u2019s own, and the current saturates at a ceiling set by a single cell.' },
          ],
          result: `Stacking discs raises the voltage without limit but the current approaches a hard ceiling of $E_{\\text{cell}}/r_{\\text{cell}}$ — a property of one cell, not of the stack. This is the fundamental limitation of the pile and it was not understood at the time. Davy's enormous batteries at the Royal Institution worked by using very large plates, which reduces $r_{\\text{cell}}$, rather than by simply stacking more of them.` },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Working with a real source',
      blocks: [
        { kind: 'example',
          title: 'Measuring a pile\u2019s internal resistance',
          given: `A pile of 30 zinc–copper pairs is measured with a high-impedance voltmeter and reads $31.8\\ \\text{V}$ on open circuit. Connected to a $400\\ \\Omega$ resistor, the terminal voltage falls to $19.1\\ \\text{V}$.`,
          find: `The internal resistance, the resistance per cell, the current, and the fraction of the generated power that reaches the load.`,
          steps: [
            { text: `**Current through the load**, from Ohm's law applied to the known resistor:`,
              tex: 'I = \\frac{V_{\\text{term}}}{R} = \\frac{19.1}{400} = 47.75\\ \\mathrm{mA}' },
            { text: `**Internal resistance**, from the voltage that went missing:`,
              tex: 'r_{\\text{int}} = \\frac{\\mathcal{E} - V_{\\text{term}}}{I} = \\frac{31.8 - 19.1}{0.04775} = 266\\ \\Omega' },
            { text: `**Per cell:**`,
              tex: 'r_{\\text{cell}} = \\frac{266}{30} = 8.9\\ \\Omega' },
            { text: `**Power split.** Total power generated by the EMF against the power in the load:`,
              tex: 'P_{\\text{total}} = \\mathcal{E}I = 1.518\\ \\mathrm{W},\\qquad P_{\\text{load}} = I^{2}R = 0.912\\ \\mathrm{W}' },
          ],
          answer: `$r_{\\text{int}} = 266\\ \\Omega$, about $8.9\\ \\Omega$ per cell. Only 60 % of the generated power reaches the load; the other 40 % is dissipated inside the pile itself, heating the brine.`,
          check: `The open-circuit reading of 31.8 V against 30 pairs gives 1.06 V per cell, slightly under the 1.10 V the electrode potentials predict — consistent with a real cell at non-standard concentration. The method generalises: measuring any source on open circuit and again under a known load gives its Thévenin equivalent in two measurements, and it is exactly how battery internal resistance is tested today.` },
        { kind: 'prose', text: `The 40 % lost internally is not a defect of this particular pile. It follows directly from the ratio $r_{\\text{int}}/(r_{\\text{int}}+R)$, and it is why high-current loads were hopeless for voltaic piles. Draw enough current for the internal drop to matter and the source eats its own output.` },
      ],
    },
    {
      stage: 'applications',
      title: 'What the pile made possible',
      blocks: [
        { kind: 'prose', text: `**Electrochemistry, immediately.** Nicholson and Carlisle split water within weeks. Davy isolated six elements within seven years. Faraday later established the quantitative laws of electrolysis, which gave the first evidence that charge itself comes in discrete units.

**Electroplating and refining.** By the 1840s, commercially. Today the same principle refines copper to the purity that power cables require, and produces aluminium — a metal that was a precious curiosity until electricity could be applied to it in bulk.

**The telegraph.** The pile could not deliver power, but it could deliver a signal, and that was enough. The Daniell cell of 1836 made the supply reliable enough for commercial telegraphy, which was the first electrical industry.

**Electromagnetism itself.** Ørsted's 1820 observation required a steady current, which no electrostatic apparatus could supply. So does every experiment that follows from it, which means [[org-06|the electromagnet]], [[org-07|Faraday's induction]] and ultimately the whole of [[em-07|Maxwell's theory]] are downstream of the pile.

**Every battery since.** The architecture — two dissimilar electrodes, an electrolyte between them, cells stacked in series — is unchanged. A lithium-ion cell differs in chemistry, in energy density by a factor of hundreds, and in being rechargeable; it does not differ in principle. See [[ren-06|batteries and energy storage]].` },
      ],
    },
    {
      stage: 'engineering',
      title: 'What the pile still teaches a practising engineer',
      blocks: [
        { kind: 'prose', text: `**A source is an EMF plus an impedance.** Always. This is the first appearance of the Thévenin model, and it generalises to every supply you will ever specify — a transformer, a generator, a converter output, a grid connection point. The "stiffness" of a supply is just a statement about its internal impedance.

**Voltage comes from series, current from parallel.** Cells in series add voltage and add internal resistance. Cells in parallel add current capability and divide internal resistance. Every battery pack in existence is a two-dimensional arrangement chosen on exactly this trade — a configuration written as, say, 96s4p.

**Series stacks need cell monitoring.** Cells in series carry identical current, so the weakest cell limits the whole string and is driven hardest. In the pile this showed as the stack dying from one bad card; in a modern pack it is why a battery management system measures every cell individually and balances them. The failure mode is 220 years old.

**Polarisation was the pile's fatal flaw.** As current flows, hydrogen bubbles accumulate on the copper electrode, insulating it and opposing the reaction. A voltaic pile's output falls noticeably within minutes. The Daniell cell solved it in 1836 with two electrolytes separated by a porous barrier, giving the first battery with a stable output — which is precisely what made [[circ-01|Ohm's measurements]] difficult before it and routine afterwards. The modern descendant of this problem is concentration polarisation, which is why a battery's usable capacity falls at high discharge rates.

**Internal resistance is a diagnostic.** It rises as a cell ages, through electrode degradation and electrolyte loss. Measuring it is the standard non-destructive state-of-health test for everything from a car battery to a grid-scale storage installation, and the technique is the same two-measurement method in the worked example above.` },
      ],
    },
    {
      stage: 'limitations',
      title: 'What the pile could never do',
      blocks: [
        { kind: 'prose', text: `**It consumes itself.** The zinc dissolves. A pile is a store of chemical energy with a finite inventory, and when the zinc is gone it stops. Electricity remained a consumable commodity, priced by the pound of zinc, until [[org-07|Faraday's generator]] made it a conversion of mechanical work instead. This is the single reason the pile could never be an industrial power source.

**The current is capped by one cell.** As derived above, $I_{\\max} = E_{\\text{cell}}/r_{\\text{cell}}$ regardless of how many discs you stack. Davy's success came from large-area plates, not tall stacks.

**It polarises.** Output falls within minutes of being loaded, and recovers partly on rest. Every early experimenter complained of it; it is why the Daniell cell mattered.

**Local action wastes it.** Impurities in the zinc form tiny short-circuited cells on its own surface, so the zinc dissolves even with nothing connected. Historically this was suppressed by amalgamating the zinc with mercury. The modern equivalent is self-discharge, and it is still specified on every cell datasheet.

**It is not rechargeable.** The reaction runs one way. Reversible chemistry had to wait for Planté's lead-acid cell in 1859.

**And Volta's own explanation was wrong.** He attributed the EMF to metal-to-metal contact and regarded the liquid as a mere conductor. The chemical account won, but only after decades of argument — and Volta's contact potential turned out to be a real effect that simply cannot do the job he assigned it. Being right about the apparatus and wrong about the mechanism is a common and not dishonourable position in experimental science.` },
        { kind: 'callout', tone: 'limit', title: 'The thread to follow', text: `The pile solved the problem of a continuous current and created two new ones: it is consumed, and it cannot deliver much current. Both were solved by the same discovery thirty-one years later, when Faraday showed that motion in a magnetic field produces an EMF. Everything from [[org-06|the electromagnet]] onwards in this school is the chain from the pile to the generator.` },
      ],
    },
  ],

  quiz: [
    {
      id: 'o5q1', type: 'mcq',
      prompt: `You double the number of disc pairs in a voltaic pile. The open-circuit EMF doubles. What happens to the maximum current the pile can deliver into a very low resistance?`,
      choices: [
        { text: `It doubles, in proportion to the EMF`, why: 'This would be true if the internal resistance stayed fixed \u2014 but stacking cells adds their internal resistances too.' },
        { text: `It stays essentially the same`, correct: true, why: 'Correct. Both $\\mathcal{E}$ and $r_{\\text{int}}$ scale with $n$, so $I_{\\max} = nE/(nr) = E/r$ is independent of the stack height.' },
        { text: `It halves, because the internal resistance doubles`, why: 'The internal resistance doubles, but so does the driving EMF. They cancel exactly rather than one winning.' },
        { text: `It quadruples`, why: 'Nothing here scales quadratically; both quantities are linear in the number of cells.' },
      ],
      solution: `With $n$ identical cells in series, $\\mathcal{E} = nE_{\\text{cell}}$ and $r_{\\text{int}} = n r_{\\text{cell}}$. Into a negligible load:

$$I_{\\max} = \\frac{nE_{\\text{cell}}}{n r_{\\text{cell}}} = \\frac{E_{\\text{cell}}}{r_{\\text{cell}}}$$

The stack height cancels. Maximum current is a property of a single cell — specifically of its electrode area and electrolyte conductivity — not of how many you stack.

This is why Humphry Davy's record-breaking batteries at the Royal Institution used very large plates rather than merely more of them, and why a modern battery pack increases current capability by paralleling cells while increasing voltage by stacking them. You can verify the result directly in the pile simulator: set a very low load and sweep the number of pairs.`,
      hint: `Write the loop equation with $n$ cells and let the load resistance go to zero.`,
    },
    {
      id: 'o5q2', type: 'mcq',
      prompt: `Why can a closed loop made entirely of different metals, all at the same temperature, not drive a continuous current, even though every junction has a contact potential?`,
      choices: [
        { text: `Metals have too little resistance for a current to develop`, why: 'Low resistance would give *more* current, not less, if there were any net EMF to drive it.' },
        { text: `The contact potentials around any closed loop sum to zero, and a non-zero sum would be a perpetual motion machine`, correct: true, why: 'Correct. Nothing is consumed in such a loop, so a sustained current would create energy from nothing. The contact potentials must cancel, and they do.' },
        { text: `Contact potentials are too small to measure`, why: 'They are real and measurable; the issue is that they cancel around a loop, not that they are small.' },
        { text: `Current can only flow through a liquid`, why: 'Current flows perfectly well through metals. The question is what sustains it.' },
      ],
      solution: `Volta's own explanation — that contact between dissimilar metals is the source of the EMF — fails this test. If the contact potentials around a closed metallic loop did not cancel, you would have a current circulating forever with no fuel consumed and no temperature difference exploited: energy from nothing.

A working cell must contain an irreversible process that consumes something. In the pile, the zinc oxidises, and the free energy of that reaction is the actual source. The electrolyte is not a passive conductor, as Volta believed; it is where the chemistry happens.

The phrase "all at the same temperature" is essential to the statement. Introduce a temperature difference and the cancellation fails — that is the Seebeck effect, and it produces the thermocouple that [[circ-01|Ohm]] used as his stable voltage source in 1827.`,
    },
    {
      id: 'o5q3', type: 'numeric',
      prompt: `A pile of 24 zinc–copper pairs has an EMF of $1.08\\ \\text{V}$ per cell and an internal resistance of $7.5\\ \\Omega$ per cell. It is connected to a $150\\ \\Omega$ load. What is the terminal voltage, in volts?`,
      answer: 12.3, unit: 'V', tolerance: 0.03,
      solution: `Total EMF and internal resistance:

$$\\mathcal{E} = 24 \\times 1.08 = 25.92\\ \\text{V}, \\qquad r_{\\text{int}} = 24 \\times 7.5 = 180\\ \\Omega$$

Current:

$$I = \\frac{25.92}{180 + 150} = \\frac{25.92}{330} = 78.5\\ \\text{mA}$$

Terminal voltage:

$$V = IR = 0.0785 \\times 150 = 11.8\\ \\text{V}$$

or equivalently $V = \\mathcal{E} - Ir_{\\text{int}} = 25.92 - 14.13 = 11.8\\ \\text{V}$.

Note what this means in practice: of nearly 26 V generated, only about 12 V reaches the load, because the internal resistance exceeds the load resistance. A source this soft is unusable for anything but signalling — which is exactly what the pile was eventually used for.`,
      hint: `Work out the total EMF and total internal resistance first, then treat it as a two-resistor series loop.`,
    },
    {
      id: 'o5q4', type: 'mcq',
      prompt: `Galvani's frog-leg experiment is best described today as:`,
      choices: [
        { text: `A demonstration of animal electricity generated by the muscle`, why: 'This was Galvani\u2019s conclusion, and for this particular experiment it is not what was happening.' },
        { text: `A galvanic cell formed by two dissimilar metals in a conducting fluid, with the nerve acting as an extremely sensitive detector`, correct: true, why: 'Correct. The metals and the tissue fluid formed a cell; the leg detected the resulting current. Volta\u2019s reinterpretation was right about this experiment.' },
        { text: `An artefact of the nearby electrostatic machine in every case`, why: 'The twitch occurred with no machine present, using only a brass hook and an iron railing \u2014 which is what pointed Volta towards the metals.' },
        { text: `Entirely mistaken, with nothing electrical occurring`, why: 'Something thoroughly electrical was occurring. The dispute was about where the electricity came from.' },
      ],
      solution: `Two dissimilar metals in contact with the tissue fluid constitute a galvanic cell. The resulting small current stimulated the nerve, and the muscle contracted. The frog was the detector, not the generator — and a remarkably good one, responding to currents far below the threshold of any instrument then available.

Galvani was nevertheless right about the broader claim he is often said to have lost. Nerve and muscle really do operate by electrical signalling, through ion transport across membranes, and bioelectricity is now a substantial field. He was wrong about his own experiment and right about his larger intuition, which is why both men's names survive in the vocabulary.`,
    },
    {
      id: 'o5q5', type: 'mcq',
      prompt: `A voltaic pile's output falls noticeably within minutes of being connected to a load, then partly recovers if left to rest. What is the dominant mechanism?`,
      choices: [
        { text: `The zinc has been completely consumed`, why: 'Consumption takes far longer than minutes, and it would not recover on rest.' },
        { text: `Polarisation \u2014 hydrogen accumulating on the positive electrode, insulating it and opposing the reaction`, correct: true, why: 'Correct, and the partial recovery on rest is the signature: the bubbles disperse when no current is drawn.' },
        { text: `The brine evaporates`, why: 'Evaporation does eventually kill a pile, but over hours, and it does not recover afterwards.' },
        { text: `The metals cool down, reducing the contact potential`, why: 'A pile does not depend on temperature in this way, and if anything it warms slightly in use through its internal resistance.' },
      ],
      solution: `Hydrogen gas evolved at the positive electrode clings to its surface as bubbles. They insulate part of the electrode and set up an opposing EMF, so the terminal voltage sags. Stop drawing current and the bubbles gradually disperse, which is why the pile partially recovers on rest.

The historical importance is large. Polarisation made quantitative electrical measurement very difficult before 1836, which is a significant part of why Ohm's law took so long to establish and why Ohm had to abandon piles for a thermocouple. The Daniell cell solved it by separating two electrolytes with a porous barrier so that copper, not hydrogen, is deposited at the positive electrode. That gave the first battery with a stable output and made commercial telegraphy practical.

The modern descendant is concentration polarisation in lithium-ion cells, which is why a battery's delivered capacity falls as the discharge rate rises, and why datasheets quote capacity at a stated C-rate.`,
    },
  ],

  problems: [
    {
      id: 'o5p1', level: 1,
      statement: `You build a pile from 16 pairs of coins separated by vinegar-soaked card. Measured on open circuit it reads $11.5\\ \\text{V}$; across a $1.0\\ \\text{k}\\Omega$ resistor it reads $7.4\\ \\text{V}$.

Find the EMF per cell, the total internal resistance, the resistance per cell, and the power delivered to the resistor.`,
      solution: `**EMF per cell.** The open-circuit reading is the full EMF, since a high-impedance voltmeter draws negligible current:

$$E_{\\text{cell}} = \\frac{11.5}{16} = 0.72\\ \\text{V}$$

This is well below the 1.10 V of an ideal zinc–copper pair, which is normal for improvised electrodes, a weak electrolyte and imperfect contact.

**Current under load:**

$$I = \\frac{7.4}{1000} = 7.4\\ \\text{mA}$$

**Internal resistance:**

$$r_{\\text{int}} = \\frac{11.5 - 7.4}{0.0074} = \\frac{4.1}{0.0074} = 554\\ \\Omega$$

**Per cell:**

$$r_{\\text{cell}} = \\frac{554}{16} = 34.6\\ \\Omega$$

**Power in the load:**

$$P = I^2 R = (0.0074)^2 \\times 1000 = 54.8\\ \\text{mW}$$

**Comment.** The internal resistance is more than half the load resistance, so this pile loses 36 % of its generated power internally. With 55 mW available it would run a low-current LED dimly and nothing else. That is a faithful reproduction of what Volta had — and a useful calibration of just how feeble the first electrical power source was.`,
      answer: `$0.72\\ \\text{V}$ per cell, $r_{\\text{int}} = 554\\ \\Omega$ (about $35\\ \\Omega$ per cell), delivering $54.8\\ \\text{mW}$.`,
    },
    {
      id: 'o5p2', level: 2,
      statement: `You have 24 identical cells, each with $E = 1.1\\ \\text{V}$ and $r = 6\\ \\Omega$. They must drive a load of $R_L = 9\\ \\Omega$.

Consider arrangements of $s$ cells in series and $p$ strings in parallel, with $sp = 24$. Find the arrangement that delivers the most power to the load, and state the general rule.`,
      solution: `**Model the arrangement.** With $s$ cells in series per string and $p$ such strings in parallel:

$$\\mathcal{E} = sE, \\qquad r_{\\text{int}} = \\frac{sr}{p}$$

$$I = \\frac{sE}{\\frac{sr}{p} + R_L}, \\qquad P_L = I^2 R_L$$

**Enumerate the factorisations of 24:**

| $s \\times p$ | $\\mathcal{E}$ [V] | $r_{\\text{int}}$ [Ω] | $I$ [A] | $P_L$ [W] |
|---|---|---|---|---|
| 1 × 24 | 1.1 | 0.25 | 0.119 | 0.127 |
| 2 × 12 | 2.2 | 1.0 | 0.220 | 0.436 |
| 3 × 8 | 3.3 | 2.25 | 0.293 | 0.774 |
| 4 × 6 | 4.4 | 4.0 | 0.338 | 1.031 |
| 6 × 4 | 6.6 | 9.0 | 0.367 | 1.210 |
| 8 × 3 | 8.8 | 16.0 | 0.352 | 1.115 |
| 12 × 2 | 13.2 | 36.0 | 0.293 | 0.774 |
| 24 × 1 | 26.4 | 144.0 | 0.172 | 0.267 |

**The optimum is $s = 6$, $p = 4$**, delivering $1.21\\ \\text{W}$ — nearly ten times the worst arrangement, using exactly the same 24 cells.

**The rule.** Look at the winning row: $r_{\\text{int}} = 9\\ \\Omega$, which equals $R_L$ exactly. That is not a coincidence. Writing $N = sp$ for the fixed cell count, the internal resistance is $sr/p = s^2 r/N$, and maximising $P_L$ over $s$ gives

$$\\frac{sr}{p} = R_L \;\\Rightarrow\; s = \\sqrt{\\frac{N R_L}{r}} = \\sqrt{\\frac{24 \\times 9}{6}} = 6$$

**Arrange the cells so that the pack's internal resistance matches the load.** This is [[circ-08|maximum power transfer]], met for the first time.

**But note the cost.** At the matched point, exactly half the generated power is dissipated inside the cells. Maximum *power* is not maximum *efficiency*: if the cells are expensive and the energy scarce — a real battery, as opposed to a bench demonstration — you deliberately operate far from the match, with $r_{\\text{int}} \\ll R_L$, accepting less power in exchange for wasting less. Matching is the right objective when the source is free and the power is scarce, which describes a signal, not an energy supply. Knowing which regime you are in is the engineering judgement here.`,
      answer: `Six in series, four strings in parallel: $1.21\\ \\text{W}$. The rule is to match the pack's internal resistance to the load, $s = \\sqrt{NR_L/r}$ — though for an energy supply you would deliberately avoid the match, since it costs 50 % efficiency.`,
    },
    {
      id: 'o5p3', level: 3,
      statement: `A lemon cell made with a zinc nail and a copper strip measures $0.92\\ \\text{V}$ on open circuit. With a $10\\ \\text{k}\\Omega$ resistor across it, it reads $0.78\\ \\text{V}$. A red LED needs about $1.8\\ \\text{V}$ at $5\\ \\text{mA}$ to be clearly visible.

Determine the cell's internal resistance, explain quantitatively why a string of lemon cells cannot light the LED properly, and design the smallest arrangement that would work. Then say what the lemon experiment does and does not demonstrate.`,
      solution: `**Internal resistance.** Current through the resistor:

$$I = \\frac{0.78}{10^4} = 78\\ \\mu\\text{A}$$

$$r_{\\text{int}} = \\frac{0.92 - 0.78}{78\\times10^{-6}} = \\frac{0.14}{78\\times10^{-6}} = 1795 \\approx 1.8\\ \\text{k}\\Omega$$

**Why a simple series string fails.** Put $n$ lemons in series:

$$\\mathcal{E} = 0.92n, \\qquad r_{\\text{int}} = 1800n$$

For the LED to light we need 5 mA. The voltage lost inside the cells at that current is

$$I r_{\\text{int}} = 0.005 \\times 1800n = 9n\\ \\text{V}$$

while the cells only generate $0.92n\\ \\text{V}$. The internal drop exceeds the entire EMF by a factor of nearly ten, *for any $n$*. Adding lemons in series cannot help, because the deficit scales exactly as fast as the supply — the same cancellation as the pile's current ceiling.

The maximum current any single lemon can deliver is

$$I_{\\max} = \\frac{0.92}{1800} = 511\\ \\mu\\text{A}$$

about a tenth of what the LED needs. Series connection does not change this number at all.

**What does work: parallel.** Paralleling $p$ lemons divides the internal resistance:

$$r_{\\text{int,string}} = \\frac{1800 s}{p}$$

Require $2$ V at $5\\ \\text{mA}$ with a small margin, allowing the LED's 1.8 V forward drop:

$$0.92 s - 0.005\\frac{1800 s}{p} \\ge 1.8$$

$$s\\left(0.92 - \\frac{9}{p}\\right) \\ge 1.8$$

For a solution to exist we need $p > 9.8$, so at least 10 lemons in parallel per series stage. Taking $p = 12$:

$$s(0.92 - 0.75) = 0.17s \\ge 1.8 \;\\Rightarrow\; s \\ge 10.6 \;\\Rightarrow\; s = 11$$

That is $11 \\times 12 = 132$ lemons. Taking $p = 20$ instead: $s(0.92 - 0.45) = 0.47s \\ge 1.8$, giving $s = 4$ and $4 \\times 20 = 80$ lemons. Pushing further, $p = 40$ gives $s(0.92-0.225) \\ge 1.8$, so $s = 3$ and 120 lemons. The optimum is around $p = 20$ to $25$, needing **roughly 80 lemons**.

**What the experiment actually demonstrates.** It genuinely shows that dissimilar metals in an electrolyte produce an EMF, that the EMF depends on the metal pair and not on the fruit, and that cells add in series. Those are exactly Volta's conclusions, reproduced with a lemon. It is a legitimate replication of 1800.

**What it does not demonstrate, and what is usually claimed.** It does not show that fruit stores energy. The energy comes from oxidation of the zinc nail, and the lemon supplies only the electrolyte — a wet paper towel with salt water works as well. It does not demonstrate a usable power source: 0.5 mA at 0.9 V is about 0.5 mW, roughly a thousandth of what a small torch bulb needs. And the LED demonstrations circulating widely usually use a high-efficiency LED visible at tens of microamps in a darkened room, which is a different claim from "powering" one.

**The engineering lesson, which is the real point.** Open-circuit voltage tells you almost nothing about whether a source is useful. What matters is the internal resistance, and therefore the current available at a usable voltage. A source with a healthy EMF and a high internal impedance is a signal, not a supply. This is precisely why the voltaic pile — perfectly adequate for electrochemistry and telegraphy — could never be the basis of an electrical power industry, and why that had to wait for [[org-07|Faraday's generator]] in 1831.`,
      answer: `$r_{\\text{int}} \\approx 1.8\\ \\text{k}\\Omega$, capping one lemon at about $511\\ \\mu\\text{A}$. Series connection cannot help, because the internal drop scales with the EMF; about 80 lemons in a 4s20p arrangement would be needed. The experiment demonstrates Volta's chemistry honestly, and demonstrates nothing at all about fruit as an energy source.`,
    },
  ],
}
