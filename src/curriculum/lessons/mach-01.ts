import type { WrittenLesson } from './index'

export const mach01: WrittenLesson = {
  id: 'mach-01',
  sections: [
    {
      stage: 'history',
      title: 'From a ring on a bench to a street lit in Massachusetts',
      blocks: [
        { kind: 'prose', text: `Faraday's induction ring of 1831 was already a transformer: two windings on one iron core, the second responding to changes in the first. For fifty years nobody needed one. Batteries and the new dynamos produced direct current, and a transformer does nothing with a steady current.

The first devices that used the principle on purpose were **induction coils** — Nicholas Callan's in Ireland in 1836, Heinrich Ruhmkorff's commercial versions in Paris in the 1850s. They interrupted a battery current many times a second and used a secondary of many turns to produce sparks centimetres long. They were laboratory instruments, open-cored and wildly inefficient.

The transformer as a power device appeared in the early 1880s, when alternating-current generators made it useful. In London in 1883 and at the Turin exhibition of 1884, **Lucien Gaulard** and **John Dixon Gibbs** demonstrated a "secondary generator": open-cored coils whose primaries were connected in series along a high-voltage line, each stepping the voltage down for local lamps. At Turin they supplied lamps around a circuit some forty kilometres long. The series connection was the flaw: switching one lamp group changed the voltage at all the others.

In 1884–85 three engineers at the Ganz works in Budapest — **Károly Zipernowsky**, **Ottó Bláthy** and **Miksa Déri** — made the two decisive changes. They closed the iron core into a complete magnetic loop, which cut the magnetising current dramatically, and they connected the primaries **in parallel** across a constant-voltage supply, so every transformer was independent. They called it a *transformer*; the word is Bláthy's. A Ganz system was demonstrated at the Budapest National Exhibition in 1885.

In the United States George Westinghouse bought the Gaulard–Gibbs patent rights, and his engineer **William Stanley** redesigned the device along the same lines. In March 1886 Stanley lit shops and offices along the main street of Great Barrington, Massachusetts, from a generator whose output was stepped up for the line and back down by a transformer at each building. It was the first commercial AC distribution system in America, and the start of the argument with Edison that the transformer would win.` },
      ],
    },
    {
      stage: 'need',
      title: 'The problem of distance',
      blocks: [
        { kind: 'prose', text: `Edison's Pearl Street station of 1882 distributed direct current at about 110 V. At that voltage the current for a few hundred lamps is large, and the loss in the copper feeders goes as $I^2R$. To keep losses tolerable, customers had to be within roughly a mile of the station, and the copper in the streets was a large part of the capital cost. Covering a city meant a power station every mile or two.

The arithmetic of the fix was obvious to everyone: transmit at high voltage and the current, for the same power, falls in proportion. Loss falls with the *square*. Raise the voltage tenfold and the loss in the same wire falls a hundredfold — or the same loss can be accepted in a wire a hundredth of the cross-section.

What was missing was a way to change voltage. A lamp cannot run on thousands of volts; nobody wanted thousands of volts in their house. With DC in the 1880s there was no efficient way to convert one voltage to another. The transformer did it with no moving parts — at over 99 % efficiency in large units today — and it is the single reason the electrical grid is AC.` },
        { kind: 'callout', tone: 'history', title: 'What the transformer settled', text: `The "war of the currents" of the late 1880s is often told as a contest of personalities. Its technical core was simpler: AC could be transformed and DC could not. Once polyphase induction motors arrived in 1888 ([[mach-03|the rotating field]]), AC could also drive industry, and DC's one remaining advantage was gone. DC returned for long-distance transmission only in the second half of the twentieth century, when power electronics made it possible to convert DC voltage efficiently.` },
      ],
    },
    {
      stage: 'discovery',
      title: 'Two windings, one flux',
      blocks: [
        { kind: 'prose', text: `The pieces were all already known by 1885. What the Ganz engineers and Stanley contributed was the right arrangement of them.

**The closed core.** In an open-cored coil most of the magnetic path is air, whose reluctance is thousands of times that of iron. Driving the flux needs a large magnetising current, all of which is reactive and wasted. Closing the iron into a loop — the Ganz engineers used a ring of iron wire; Stanley stacked E-shaped plates — makes the reluctance small and the magnetising current a few per cent of rated current.

**Laminated iron.** Solid iron in an alternating field carries eddy currents, which heat it ([[em-04|Faraday's law]] applies to the core as readily as to the winding). Building the core from thin insulated sheets or wires kept core loss manageable. Stanley's core of insulated plates is the ancestor of every laminated core since.

**Parallel connection.** A transformer connected across a constant-voltage supply produces a constant secondary voltage whatever the other transformers on the line are doing. This made the transformer a building block of a network rather than a component of one particular series circuit.

**Ampere-turn balance.** When the secondary is loaded, the secondary current tries to oppose the core flux. The primary responds automatically by drawing more current, restoring the flux. The supply sees the load through the transformer, scaled by the turns ratio — without anyone designing a control system to make it do so.` },
      ],
    },
    {
      stage: 'intuition',
      title: 'Volts per turn',
      blocks: [
        { kind: 'prose', text: `The cleanest way to think about a transformer is to forget the windings for a moment and look at the core.

The applied voltage forces a certain rate of change of flux in the core — that is Faraday's law read backwards. Every turn of wire wrapped round that core, on either winding, encircles the same changing flux and so develops the same EMF. A transformer is therefore a device with a fixed number of **volts per turn**. Wind 2000 turns and you get 2000 times that; wind 50 turns and you get 50 times that. The voltage ratio is the turns ratio, and nothing else enters.

Now load the secondary. Current flows in it, and that current produces its own magnetomotive force round the core — opposing the flux, by Lenz's law. If nothing else happened the flux would fall. But the flux *cannot* fall, because it is pinned by the applied voltage: the primary winding draws exactly enough extra current to cancel the secondary's ampere-turns. So the primary current follows the secondary current, scaled by the inverse turns ratio, and power flows across a gap with no electrical connection.

The core flux stays almost the same from no load to full load. That is the surprising part: the iron does not "carry" more energy when the load increases. It carries a constant alternating flux; the two windings' ampere-turns cancel each other round it.` },
        { kind: 'callout', tone: 'intuition', title: 'A gearbox for electricity', text: `A transformer trades voltage for current exactly as a gearbox trades speed for torque. Step the voltage up by ten and the current steps down by ten; the product — power — passes through unchanged apart from small losses. A load on one side is felt on the other, scaled, just as a load on a wheel is felt at the engine.` },
      ],
    },
    {
      stage: 'physics',
      title: 'What the iron and the copper are each doing',
      blocks: [
        { kind: 'prose', text: `**In the core.** Silicon steel is ferromagnetic: its magnetic domains align readily with an applied field, giving a relative permeability of several thousand. A small magnetising current — the ampere-turns needed to drive the flux round the closed iron path — sustains a large flux. The domains are dragged back and forth fifty or sixty times a second; the friction of that realignment is **hysteresis loss**, and the currents induced in the steel itself are **eddy loss**. Together they are core loss, present whenever the transformer is energised, loaded or not ([[em-09|magnetic materials]]).

**In the windings.** Copper or aluminium conductors carry the load current and dissipate $I^2R$. This loss rises with the square of the load.

**Between the windings.** Not every line of flux from one winding passes through the other. Some closes through the air and oil between them. That **leakage flux** links only one winding, so it does not transfer power; it behaves as a small inductance in series with each winding, and it is the reason the secondary voltage sags a little under load. The engineering detail of all of this is the [[mach-02|equivalent circuit]].

**No electrical connection.** Primary and secondary can be insulated from each other for tens or hundreds of kilovolts. That galvanic isolation is as valuable as the voltage change: it is why a hospital socket can be isolated from earth, why a phone charger is safe to touch, and why a fault on one side of a transformer does not put the other side's earth at a dangerous potential.` },
      ],
    },
    {
      stage: 'principles',
      title: 'The ideal transformer',
      blocks: [
        { kind: 'prose', text: `An **ideal transformer** has no winding resistance, no core loss, no leakage flux and infinite core permeability (so zero magnetising current). Real power transformers come within about one per cent of this on every count, which is why the ideal model is the starting point for all power-system calculations.` },
        { kind: 'equation',
          tex: '\\frac{V_1}{V_2} = \\frac{N_1}{N_2} = a',
          name: 'Voltage ratio',
          meaning: `Both windings link the same flux, so the volts per turn are the same on each. The turns ratio $a$ is the only parameter of an ideal transformer.`,
          symbols: [
            { sym: 'V_1, V_2', desc: 'primary and secondary voltage (RMS)', unit: 'V' },
            { sym: 'N_1, N_2', desc: 'turns on each winding', unit: '' },
            { sym: 'a', desc: 'turns ratio', unit: '' },
          ] },
        { kind: 'equation',
          tex: 'N_1 I_1 = N_2 I_2 \\quad\\Rightarrow\\quad \\frac{I_1}{I_2} = \\frac{1}{a}',
          name: 'Current ratio: ampere-turn balance',
          meaning: `With infinite permeability the net magnetomotive force round the core must be zero, so the primary ampere-turns exactly cancel the secondary's. The current ratio is the inverse of the voltage ratio.`,
          symbols: [{ sym: 'I_1, I_2', desc: 'primary and secondary current', unit: 'A' }] },
        { kind: 'equation',
          tex: 'S_1 = V_1 I_1 = (aV_2)\\left(\\frac{I_2}{a}\\right) = V_2 I_2 = S_2',
          name: 'Power is conserved',
          meaning: `Apparent power in equals apparent power out, for an ideal transformer. Transformers are therefore rated in volt-amperes (kVA, MVA), not watts: the heating that limits them depends on current and voltage, whatever the power factor of the load.`,
          symbols: [{ sym: 'S', desc: 'apparent power', unit: 'VA' }] },
        { kind: 'equation',
          tex: 'Z_1\' = \\frac{V_1}{I_1} = \\frac{aV_2}{I_2/a} = a^2 Z_2',
          name: 'Impedance reflection',
          meaning: `A load impedance on the secondary looks, from the primary, like an impedance $a^2$ times larger. This is the rule used to move every impedance in a circuit to one side of a transformer so the whole network can be solved as one circuit.`,
          symbols: [{ sym: "Z_1'", desc: 'secondary load seen from the primary', unit: 'Ω' }] },
      ],
    },
    {
      stage: 'mathematics',
      title: 'Referring quantities across',
      blocks: [
        { kind: 'derivation',
          title: 'Why impedance scales with the square',
          steps: [
            { tex: 'V_2 = I_2 Z_2', why: 'The load obeys Ohm’s law on its own side.' },
            { tex: 'V_1 = aV_2, \\qquad I_1 = I_2/a', why: 'The ideal-transformer relations.' },
            { tex: '\\frac{V_1}{I_1} = \\frac{aV_2}{I_2/a} = a^2\\frac{V_2}{I_2} = a^2 Z_2', why: 'Voltage goes up by $a$ and current goes down by $a$; their ratio changes by $a^2$.' },
          ],
          result: `Referring a secondary impedance to the primary multiplies it by $a^2$; referring a primary impedance to the secondary divides by $a^2$. Voltages refer by $a$, currents by $1/a$. Power and power factor are unchanged by referral, which is the check to apply every time.` },
        { kind: 'example',
          title: 'A distribution transformer on load',
          given: `A single-phase $50\\ \\text{kVA}$, $11\\,000/240\\ \\text{V}$ transformer, assumed ideal, supplies a resistive load of $1.2\\ \\Omega$ at rated secondary voltage.`,
          find: `The turns ratio, rated currents, the load current and power, and the load as seen from the 11 kV side.`,
          steps: [
            { text: `**Turns ratio:**`, tex: 'a = \\frac{11\\,000}{240} = 45.83' },
            { text: `**Rated currents** from $S = VI$:`, tex: 'I_{1,\\text{rated}} = \\frac{50\\,000}{11\\,000} = 4.55\\ \\text{A}, \\qquad I_{2,\\text{rated}} = \\frac{50\\,000}{240} = 208\\ \\text{A}' },
            { text: `**Load current and power:**`, tex: 'I_2 = \\frac{240}{1.2} = 200\\ \\text{A}, \\qquad P = \\frac{240^2}{1.2} = 48.0\\ \\text{kW}' },
            { text: `**Load seen from the primary:**`, tex: "R' = a^2 R = 45.83^2 \\times 1.2 = 2521\\ \\Omega" },
            { text: `**Primary current, two ways:**`, tex: "I_1 = \\frac{11\\,000}{2521} = 4.36\\ \\text{A} = \\frac{200}{45.83}" },
          ],
          answer: `$a = 45.83$; rated currents 4.55 A and 208 A; the load draws 200 A and 48.0 kW, and the 11 kV supply sees it as $2521\\ \\Omega$ drawing 4.36 A.`,
          check: `Power on the primary side: $11\\,000 \\times 4.36 = 48.0\\ \\text{kW}$, matching the secondary. A 1.2 Ω resistor looks like 2.5 kΩ from the high-voltage side — the same physical load, two very different numbers, and the reason every quantity in a calculation must be on one side before anything is added together.` },
      ],
    },
    {
      stage: 'applications',
      title: 'Where transformers sit',
      blocks: [
        { kind: 'prose', text: `**Generator step-up.** A power station generator produces perhaps 15–25 kV; a step-up transformer next to it raises this to 230, 400 or 765 kV for transmission. These are among the largest single pieces of equipment in a power system, rated in hundreds of MVA.

**Substations.** Successive transformers step down to sub-transmission (66–132 kV), then distribution (11–33 kV), then the low voltage delivered to buildings (230/400 V in most of the world, 120/240 V in North America). Every substation is a set of transformers with switching and protection around them.

**Distribution transformers.** The pole-mounted or ground-mounted unit at the end of the street, typically 25–1000 kVA. There are tens of millions of them; their combined no-load loss is a significant fraction of all network losses, which is why efficiency regulations target them.

**Instrument transformers.** Current transformers and voltage transformers scale power-system quantities down to 1 A, 5 A or 110 V for meters and protection relays, with isolation.

**Isolation transformers.** 1:1 units that provide galvanic separation: medical IT systems, shaver sockets, test benches.

**Impedance matching.** Audio output transformers, RF baluns and the matching networks in radio transmitters use $Z' = a^2Z$ to make a load look like whatever the source wants to drive.

**Electronics.** Every isolated power supply, from a phone charger to a server PSU, contains a high-frequency transformer — small precisely because it runs at tens or hundreds of kilohertz ([[em-04|volts per hertz]]).` },
      ],
    },
    {
      stage: 'engineering',
      title: 'Choosing and applying a transformer',
      blocks: [
        { kind: 'prose', text: `**Rating is thermal.** The kVA rating is the load at which the winding hot-spot reaches its allowed temperature in a stated ambient. A transformer can carry overloads for hours if it starts cool, and loses life quickly if it runs hot. Rating and losses are developed in [[mach-07|losses, efficiency and thermal limits]].

**Choose the voltage ratio, then the tap range.** Network voltage varies with load. Most power transformers have **taps** — connections to a few per cent more or fewer turns — so the ratio can be adjusted, either off-load during maintenance or on-load by a motorised tap changer under automatic control.

**Mind the vector group in three-phase units.** A three-phase transformer can be connected star or delta on each side, and the combination fixes the phase shift between primary and secondary (commonly 30°). Transformers can only be paralleled if their groups match. The details are covered with [[circ-16|three-phase circuits]] and in power-system practice.

**Paralleling.** Two transformers share load properly only if their ratios, phase shifts and per-unit impedances match. A small ratio mismatch drives a circulating current between them even with no load connected.

**Autotransformers.** Where the two voltages are close and isolation is not required, a single tapped winding can serve both sides. Only part of the power is transformed magnetically; the rest flows straight through the copper, so an autotransformer is smaller and more efficient than a two-winding unit of the same throughput. Grid interconnections between, say, 400 kV and 275 kV are almost always autotransformers.

**Never open a CT secondary; never short a VT secondary.** See the [[em-04|current transformer problem]] for why a current-driven device and a voltage-driven device have opposite rules.` },
        { kind: 'table', caption: 'Typical figures for oil-immersed power transformers (orders of magnitude)', head: ['Rating', 'Typical use', 'Full-load efficiency', 'Short-circuit impedance'], rows: [
          ['50–1000 kVA', 'distribution to buildings', '98–99 %', '4–6 %'],
          ['10–60 MVA', 'primary substations', '99.3–99.6 %', '8–12 %'],
          ['200–1000 MVA', 'generator step-up, grid', '99.6–99.8 %', '12–18 %'],
        ] },
      ],
    },
    {
      stage: 'limitations',
      title: 'What the ideal model hides',
      blocks: [
        { kind: 'prose', text: `**No DC.** A transformer works only on changing flux. Apply DC and, once the inductive transient has passed, the winding is just its resistance: a large current flows, nothing is transferred, and the core saturates. A DC component on an AC supply — from a half-wave rectifier, or geomagnetically induced currents during solar storms — pushes the core into saturation on one half-cycle and can overheat large grid transformers.

**Volts per hertz.** Flux is proportional to $V/f$. Too much voltage or too little frequency saturates the core, as the [[em-04|EMF equation]] shows; generator step-up transformers have overfluxing protection for exactly this.

**Magnetising current and inrush.** The ideal model has zero magnetising current. A real transformer draws a few per cent of rated current even at no load, and on energisation can draw several times rated current for a few cycles while the core recovers from residual flux.

**Regulation and losses.** Leakage reactance and winding resistance make the secondary voltage fall as load rises, and the losses heat the unit. These are the subject of [[mach-02|the next lesson]].

**Frequency limits at the high end.** Inter-winding capacitance and core loss rising with frequency set an upper limit. A 50 Hz power transformer passes lightning surges partly by capacitive coupling, not by transformer action, and cannot be used as an audio or RF transformer.

**Size scales badly at low frequency.** The volts-per-turn depend on $f\\,B\\,A$. At 50 Hz with $B$ limited by saturation, the only way to handle more voltage per turn is more core area — which is why mains transformers are heavy and why power electronics moves conversion to high frequency wherever it can.` },
        { kind: 'callout', tone: 'limit', title: 'Use the ideal model where it belongs', text: `For load-flow and turns-ratio arithmetic the ideal model is excellent. For voltage regulation, fault current, efficiency, inrush or anything at frequencies far from the design value, it is not — use the [[mach-02|equivalent circuit]].` },
      ],
    },
  ],

  quiz: [
    {
      id: 'm1q1', type: 'mcq',
      prompt: `Why could the Edison DC systems of the 1880s not simply transmit at high voltage to reduce losses?`,
      choices: [
        { text: `DC cannot be carried by overhead lines`, why: 'Overhead DC lines are entirely practical; HVDC lines run thousands of kilometres today.' },
        { text: `There was no efficient way to change DC voltage, so the transmission voltage had to be the voltage the lamps used`, correct: true, why: 'Correct. A transformer needs changing flux, which steady DC does not produce. Without conversion, the whole system ran at the utilisation voltage.' },
        { text: `High-voltage DC is more dangerous than high-voltage AC`, why: 'Safety arguments were made loudly at the time, but they were not the engineering obstacle. The obstacle was conversion.' },
        { text: `Copper was too cheap for losses to matter`, why: 'The opposite: copper feeders were a dominant cost, which is why the loss problem was urgent.' },
      ],
      solution: `For a given power, current falls as voltage rises, and loss falls with the square of the current. Everyone understood this. What DC lacked in the 1880s was any efficient means of conversion: a transformer works on changing flux, and a steady current produces none.

So a DC system had to distribute at the voltage the lamps used, around 110 V, which confined customers to about a mile from the station. AC with transformers could transmit at thousands of volts and step down at each building. DC transmission at high voltage only became practical once power electronics could convert it, in the second half of the twentieth century.`,
    },
    {
      id: 'm1q2', type: 'numeric',
      prompt: `A $6600/400\\ \\text{V}$ transformer, assumed ideal, supplies a secondary load current of $80\\ \\text{A}$. What is the primary current, in amperes?`,
      answer: 4.85, unit: 'A', tolerance: 0.02,
      solution: `Ampere-turn balance gives $I_1/I_2 = N_2/N_1 = V_2/V_1$:

$$I_1 = 80 \\times \\frac{400}{6600} = 4.85\\ \\text{A}$$

Check by power: secondary $400 \\times 80 = 32\\ \\text{kVA}$, primary $6600 \\times 4.85 = 32\\ \\text{kVA}$. The high-voltage side always carries the smaller current.`,
      hint: `Current scales with the inverse of the voltage ratio, so the power is the same on both sides.`,
    },
    {
      id: 'm1q3', type: 'numeric',
      prompt: `An $8\\ \\Omega$ loudspeaker is to present an $800\\ \\Omega$ load to an amplifier stage. What turns ratio $N_1/N_2$ should the output transformer have?`,
      answer: 10, unit: ':1', tolerance: 0.02,
      solution: `Impedance reflects with the square of the turns ratio:

$$Z_1' = a^2 Z_2 \\quad\\Rightarrow\\quad a = \\sqrt{\\frac{800}{8}} = \\sqrt{100} = 10$$

The primary has ten times the turns of the secondary. This is the principle of every audio output transformer and every RF matching network: the transformer makes a load look like whatever the source drives best.`,
      hint: `$Z' = a^2 Z$; solve for $a$.`,
    },
    {
      id: 'm1q4', type: 'mcq',
      prompt: `When the load on a transformer's secondary is increased, what happens to the flux in its core (ideal transformer, constant supply voltage)?`,
      choices: [
        { text: `It increases in proportion to the load`, why: 'This is the common intuition, and it is wrong: the core does not "carry" more as the load grows.' },
        { text: `It stays essentially the same, because it is fixed by the applied voltage; the primary draws extra current to cancel the secondary’s ampere-turns`, correct: true, why: 'Correct. $V_1 = 4.44fN_1\\Phi_{\\max}$ fixes the flux. Load current in the two windings cancels magnetically.' },
        { text: `It decreases to zero at full load`, why: 'If the flux fell, there would be no induced EMF and no secondary voltage.' },
        { text: `It reverses direction`, why: 'Nothing in the circuit reverses; the two windings’ load ampere-turns simply cancel.' },
      ],
      solution: `The applied primary voltage fixes the rate of change of flux, and hence its amplitude, through $V_1 = 4.44 f N_1 \\Phi_{\\max}$. When secondary current flows, its ampere-turns oppose the flux; the primary immediately draws extra current whose ampere-turns cancel them, so the net magnetising force — and the flux — is unchanged.

In a real transformer the flux falls very slightly at full load, because the primary's leakage impedance drops a little voltage. That small effect is part of [[mach-02|regulation]]. But the core flux is essentially a constant-voltage quantity, which is also why core loss is roughly constant from no load to full load.`,
    },
    {
      id: 'm1q5', type: 'mcq',
      prompt: `What were the two key changes the Ganz engineers (Zipernowsky, Bláthy and Déri) made to the Gaulard–Gibbs secondary generator?`,
      choices: [
        { text: `They used DC instead of AC, and copper instead of iron`, why: 'Transformers need AC, and the iron core is essential.' },
        { text: `They closed the iron core into a complete loop and connected the primaries in parallel across a constant-voltage supply`, correct: true, why: 'Correct. The closed core cut the magnetising current; parallel connection made every transformer independent of the others.' },
        { text: `They added a commutator and brushes`, why: 'Those belong to DC machines. A transformer has no moving parts.' },
        { text: `They invented the induction coil`, why: 'Induction coils were decades older — Callan, 1836; Ruhmkorff in the 1850s.' },
      ],
      solution: `Gaulard and Gibbs used open-cored coils with their primaries in series along the line. The open core needed a large magnetising current, and the series connection made each lamp group's voltage depend on what all the others were doing.

The Ganz team closed the iron into a full magnetic circuit, so the magnetising current fell to a small fraction of the load current, and connected each primary in parallel across a constant-voltage supply. That made the transformer an independent building block of a network — essentially the arrangement still used today. Stanley's 1886 design for Westinghouse reached the same arrangement with a core of stacked insulated plates.`,
    },
  ],

  problems: [
    {
      id: 'm1p1', level: 1,
      statement: `A town draws $10\\ \\text{MW}$ at unity power factor through a line of total resistance $5\\ \\Omega$ (single-phase equivalent). Compare the line loss if the power is transmitted at $11\\ \\text{kV}$ and at $132\\ \\text{kV}$.`,
      solution: `**At 11 kV:**

$$I = \\frac{10\\times10^6}{11\\,000} = 909\\ \\text{A}, \\qquad P_{\\text{loss}} = 909^2 \\times 5 = 4.13\\ \\text{MW}$$

That is 41 % of the delivered power — not a workable system.

**At 132 kV:**

$$I = \\frac{10\\times10^6}{132\\,000} = 75.8\\ \\text{A}, \\qquad P_{\\text{loss}} = 75.8^2 \\times 5 = 28.7\\ \\text{kW}$$

Now 0.29 %.

**The ratio** is $(132/11)^2 = 144$: twelve times the voltage, one hundred and forty-four times less loss in the same conductor. (Strictly, at 11 kV the sending end would need to supply the loss as well, so the current would be higher still; the comparison only becomes cleaner as the loss becomes small.)`,
      answer: `About $4.1\\ \\text{MW}$ (41 %) at 11 kV against $28.7\\ \\text{kW}$ (0.29 %) at 132 kV — a factor of 144, the square of the voltage ratio.`,
    },
    {
      id: 'm1p2', level: 2,
      statement: `An ideal $2400/240\\ \\text{V}$ transformer supplies a load of $Z = 3 + j4\\ \\Omega$ connected to its secondary at rated voltage. Find the secondary and primary currents, the load referred to the primary, the real power, and the power factor seen by the supply.`,
      solution: `**Secondary current:** $|Z| = \\sqrt{3^2 + 4^2} = 5\\ \\Omega$, so

$$I_2 = \\frac{240}{5} = 48\\ \\text{A}$$

**Turns ratio and primary current:** $a = 10$, so $I_1 = 48/10 = 4.8\\ \\text{A}$.

**Referred load:**

$$Z' = a^2 Z = 100(3 + j4) = 300 + j400\\ \\Omega, \\qquad |Z'| = 500\\ \\Omega$$

Check: $2400/500 = 4.8\\ \\text{A}$. ✓

**Real power:**

$$P = I_2^2 R = 48^2 \\times 3 = 6912\\ \\text{W} = I_1^2 R' = 4.8^2 \\times 300 = 6912\\ \\text{W}$$

**Power factor:** $\\cos\\phi = R/|Z| = 3/5 = 0.6$ lagging, identical on both sides. Referral scales impedance magnitude but leaves its angle — and hence the power factor — untouched.`,
      answer: `$I_2 = 48\\ \\text{A}$, $I_1 = 4.8\\ \\text{A}$, $Z' = 300 + j400\\ \\Omega$, $P = 6.91\\ \\text{kW}$, power factor 0.6 lagging on both sides.`,
    },
    {
      id: 'm1p3', level: 3,
      statement: `A $10\\ \\text{kVA}$ load at $200\\ \\text{V}$ is to be supplied from a $230\\ \\text{V}$ system. Compare a two-winding transformer with an autotransformer (a single winding of 230 V with a tap at 200 V). For the autotransformer, find the current in each part of the winding and the power actually transferred by magnetic coupling.`,
      solution: `**Line currents** (ideal, unity power factor for simplicity):

$$I_L = \\frac{10\\,000}{200} = 50\\ \\text{A}, \\qquad I_H = \\frac{10\\,000}{230} = 43.5\\ \\text{A}$$

**Two-winding transformer:** each winding carries its full line current and must be rated 10 kVA.

**Autotransformer.** The winding has two sections:

- the **series section** between the 230 V and 200 V terminals, which carries the high-side current, $43.5\\ \\text{A}$, at $30\\ \\text{V}$;
- the **common section** between the 200 V tap and neutral, which carries the *difference* of the two currents, because the high-side current enters it in the opposite sense to the load current leaving:

$$I_{\\text{common}} = 50 - 43.5 = 6.5\\ \\text{A}$$

**Power transformed magnetically** — the rating of the winding as a transformer:

$$S_{\\text{transformed}} = 30 \\times 43.5 = 200 \\times 6.5 = 1.30\\ \\text{kVA}$$

The two products agree, as ampere-turn balance requires. Equivalently,

$$S_{\\text{transformed}} = S\\left(1 - \\frac{V_L}{V_H}\\right) = 10\\,000 \\times \\frac{30}{230} = 1.30\\ \\text{kVA}$$

**The rest — 8.7 kVA — passes straight through the copper by conduction.** The autotransformer needs a core and winding sized for 1.3 kVA, not 10 kVA: roughly an eighth of the material, with correspondingly lower losses.

**The price.** There is no isolation: the load is galvanically connected to the supply, and a break in the common section would put full 230 V across the load. That is acceptable between two grid voltage levels (400/275 kV interconnectors are autotransformers almost universally), and unacceptable where isolation is the point.`,
      answer: `Series section $43.5\\ \\text{A}$ at 30 V; common section $6.5\\ \\text{A}$ at 200 V; only $1.30\\ \\text{kVA}$ is transformed magnetically against 10 kVA for a two-winding unit. The saving grows as the two voltages approach each other, and is paid for with the loss of isolation.`,
    },
  ],
}
