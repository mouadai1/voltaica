import type { Stage } from '../curriculum/types'
import type { Line } from './types'

/* Memory scenes: at the history stage of some chapters the Instructor
   offers to take you into the room where it happened. You stand unseen
   and watch. Everything said here is either documented or paraphrased
   from the person's own published account; nothing is invented about what
   they found. Where a famous line is quoted, it is a translation of their
   own words. */

export interface Memory {
  stage: Stage
  who: string
  place: string
  lines: Line[]
}

const f = (who: string, text: string): Line => ({ who: 'figure', name: who, text })
const n = (text: string): Line => ({ who: 'narrator', text })
const m = (text: string): Line => ({ who: 'mentor', text })

export const MEMORIES: Record<string, Memory> = {
  'phys-04': {
    stage: 'history', who: 'Charles-Augustin de Coulomb', place: 'Paris, 1785',
    lines: [
      n('A quiet room with the shutters drawn against draughts. A tall glass cylinder; inside, a light horizontal needle hangs from a silver wire finer than a hair. A small pith ball at one end of the needle, another fixed ball beside it. A scale of degrees runs round the glass.'),
      f('Coulomb', 'The wire twists in proportion to the force — I have measured that separately. So I need only read angles. Charge both balls alike, and the needle swings away. Thirty-six degrees.'),
      f('Coulomb', 'Now I turn the head of the wire to force them back to half that separation. How far must I twist? Not twice: about four times as much. Halve the distance again, and about four times more.'),
      m('An engineer of fortifications, measuring a force too small to feel with a wire too thin to see. His three-point experiment was rough, and later critics argued over it — but the inverse-square law he announced has been confirmed to extraordinary precision since.'),
    ],
  },
  'circ-01': {
    stage: 'history', who: 'Georg Simon Ohm', place: 'Cologne, 1826',
    lines: [
      n('A schoolmaster’s room at the Jesuit gymnasium. Lengths of brass wire, numbered and coiled. A thermocouple: a bar of bismuth soldered to copper, one junction in boiling water, the other in melting ice. A magnetic needle hanging from a torsion thread.'),
      f('Ohm', 'Batteries drift — their current falls while you watch, and the measurements are worthless. Poggendorff suggested a thermocouple. Its push does not change, as long as the water boils and the ice melts.'),
      f('Ohm', 'Now: wire one, long. Read the twist. Wire two, shorter. Read again. The longer the wire, the weaker the current — and always in the same proportion, wire after wire.'),
      m('From these readings came the law in his 1827 book, *Die galvanische Kette*: current proportional to the driving force and inversely to the resistance of the circuit. The Prussian establishment received it coldly for years. He was a schoolteacher; the book was mathematical; they called it “a web of naked fancies”. The Royal Society gave him its Copley Medal in 1841.'),
    ],
  },
  'em-04': {
    stage: 'history', who: 'Michael Faraday', place: 'Royal Institution, London, 29 August 1831',
    lines: [
      n('A soft iron ring, six inches across. Two coils of insulated copper wire are wound on opposite sides of it, not touching each other. One coil goes to a battery through a switch; the other to a galvanometer across the room.'),
      f('Faraday', 'For years I have expected the current in one coil to cause a current in the other. It never does. Watch the needle. I close the battery circuit —'),
      n('The needle jerks, swings back, and settles at zero. The current still flows in the first coil. The needle does not move.'),
      f('Faraday', 'And when I break it —'),
      n('The needle jerks the other way.'),
      m('Not the current, but its *change*. Faraday wrote it up that evening in his notebook, and within weeks was producing continuous current by moving magnets and spinning a copper disc. Induction: the principle of every transformer and generator.'),
    ],
  },
  'mach-01': {
    stage: 'history', who: 'William Stanley', place: 'Great Barrington, Massachusetts, March 1886',
    lines: [
      n('A small town’s main street, at dusk. In a disused rubber mill at the edge of town, a Siemens alternator turns. Wires run along the street to shops and offices; in each basement, a box of iron and copper the size of a hatbox.'),
      f('Stanley', 'The generator makes five hundred volts — enough to send power down the street on thin wire. In each building, my induction coil steps it down to a hundred, safe enough for a lamp in a shop window.'),
      n('He signals. One after another, the shop windows along Main Street light up.'),
      m('Gaulard and Gibbs had shown transformers in Europe; Stanley, working for Westinghouse, built the first practical alternating-current system with them. Within a year Westinghouse was selling it — and the war of the currents had begun.'),
    ],
  },
  'elec-03': {
    stage: 'history', who: 'John Bardeen and Walter Brattain', place: 'Bell Laboratories, Murray Hill, December 1947',
    lines: [
      n('A cramped laboratory. A slab of germanium on a metal base. Above it, a small plastic triangle wrapped in gold foil, the foil slit at the tip with a razor blade so that two gold contacts sit a hair’s breadth apart. A spring presses the triangle onto the crystal.'),
      f('Brattain', 'Signal into one contact, battery on both… now watch the output.'),
      n('The trace on the oscilloscope is larger than the trace going in.'),
      n('Power gain — from a crystal, with no vacuum and no heated filament.'),
      m('The point-contact transistor, first working in mid-December 1947 and demonstrated to Bell Labs management on 23 December. Shockley, their group leader, devised the junction transistor within weeks. The three shared the 1956 Nobel Prize, and every chip since descends from that gold-wrapped triangle.'),
    ],
  },
  'ps-01': {
    stage: 'history', who: 'Thomas Edison', place: 'New York, 4 September 1882, three in the afternoon',
    lines: [
      n('Pearl Street, lower Manhattan. In a narrow building, six steam-driven “Jumbo” dynamos stand in a row. Beneath the streets, copper conductors in iron pipes run to the offices of the financial district.'),
      n('Edison has spent three years on this: lamps, meters, fuses, sockets, underground mains, the dynamos themselves. Today they are all switched on together, for paying customers.'),
      n('A switch is closed. In the offices of J. P. Morgan on Wall Street, and in the newsroom of the New York Times, electric lamps come on — steady, without smoke, without flame.'),
      m('Some 400 lamps for the first 85 customers, growing to thousands within two years. Not the first electric light, nor the first generator — but the first central station selling electricity as a service: generation, distribution, metering. A grid, in miniature.'),
    ],
  },
  'ren-01': {
    stage: 'history', who: 'Chapin, Fuller and Pearson', place: 'Bell Laboratories, April 1954',
    lines: [
      n('A press demonstration. On a table, a panel of dark silicon discs faces a lamp. Wires lead from it to a toy Ferris wheel and a small radio transmitter.'),
      f('Pearson', 'Silicon, with boron diffused into its surface to make a junction just under the skin. Light reaches the junction; the junction separates the charges.'),
      n('The lamp brightens. The little Ferris wheel begins to turn. The radio transmitter starts to send.'),
      f('Chapin', 'About six per cent of the sunlight becomes electricity. The best selenium cells manage well under one.'),
      m('The newspapers called it the “solar battery” and wrote of the harnessing of the sun. It cost far too much to use on Earth for decades; it flew in space in 1958. Seventy years later, cells descended from this one are the cheapest electricity ever generated.'),
    ],
  },
  'adv-01': {
    stage: 'history', who: 'Harold Black', place: 'Lackawanna ferry, New York harbour, 2 August 1927',
    lines: [
      n('A morning ferry from Hoboken to Manhattan. A young Bell engineer sits with a copy of the *New York Times*.'),
      m('For years he has struggled with telephone repeater amplifiers: their gain drifts and distorts, and on a long line the distortion piles up from repeater to repeater.'),
      f('Black', 'Take far too much gain. Feed part of the output back, inverted, to the input. The amplifier’s faults are then divided down by the loop — and the overall gain depends only on the feedback network, which can be made of stable parts.'),
      n('He has no paper. He sketches the circuit and the equation in the margin of the newspaper’s first page, signs and dates it.'),
      m('The negative-feedback amplifier. The patent office took years to believe it — an amplifier deliberately throwing away gain looked like nonsense — and the patent was granted only in 1937. The idea runs through every control loop you will ever design.'),
    ],
  },
  'pq-03': {
    stage: 'history', who: 'Joseph Fourier', place: 'Paris, Institut de France, 21 December 1807',
    lines: [
      n('A meeting of the First Class of the Institut. A memoir on the propagation of heat in solid bodies is read: its author is the prefect of the Isère, who does mathematics in the evenings in Grenoble.'),
      f('Fourier', 'Any arbitrary distribution of temperature along the bar — even one with corners, even one made of separate pieces — can be written as a sum of sines and cosines of multiple frequencies.'),
      n('Among the examiners, Lagrange shakes his head. A sum of smooth curves cannot make a corner. It is not rigorous.'),
      m('The memoir was not published for years; Fourier’s prize essay of 1811 met the same objections, and his book *Théorie analytique de la chaleur* appeared only in 1822. Lagrange was right that rigour was missing — Dirichlet supplied it in 1829 — and Fourier was right about the idea. Every harmonic analyser, every FFT, every spectrum of a distorted waveform descends from it.'),
    ],
  },
  'org-02': {
    stage: 'discovery', who: 'William Gilbert', place: 'London, 1600',
    lines: [
      n('A physician’s study near the river. A table crowded with stones, gems, lumps of glass and sulphur, sealing wax. A thin metal needle balances on a point at its centre.'),
      f('Gilbert', 'Rub it. No — on the wool. Now bring it near the needle. There. It turns. Now the diamond. It turns. Now this lump of iron, rubbed as hard as you like.'),
      n('The needle does not move.'),
      f('Gilbert', 'So it is not the amber alone. Glass, sulphur, wax, many gems: these I call *electrica*, things that attract as amber does. Metals do not, rub them as you will.'),
      m('He is right about what he sees and wrong about why. Metals do take charge — but they conduct it straight through your hand into the ground. Nobody will understand that for another century.'),
      f('Gilbert', 'And the lodestone is another thing entirely. It pulls only iron, and the whole Earth, I think, is one great lodestone.'),
    ],
  },
  'org-03': {
    stage: 'discovery', who: 'Otto von Guericke', place: 'Magdeburg, 1660s',
    lines: [
      n('A big man in a fine coat — the city’s mayor, who once had teams of horses fail to pull apart two hemispheres held together by nothing but air. Today a yellow globe the size of a child’s head turns on an iron axle.'),
      f('Guericke', 'Sulphur, melted into a glass flask, the flask broken away. Now: my dry hand against it, and turn.'),
      n('A faint crackle. In the dimness, a glow follows his palm across the sulphur.'),
      f('Guericke', 'Watch the feather. It flies to the globe — touches — and is thrown off again. And now it hangs in the air below the globe, and I can chase it round the room with the globe and it will not touch.'),
      m('He has seen repulsion after contact: charge shared, then like pushing like. He built the globe to model the Earth’s cosmic “virtues”, not to study electricity — and still made the first machine for producing charge.'),
    ],
  },
  'org-04': {
    stage: 'discovery', who: 'Pieter van Musschenbroek', place: 'Leiden, January 1746',
    lines: [
      n('A professor’s laboratory. A glass bowl of water stands on a table; a brass wire runs from a friction machine down into it. A man holds the bowl in his right hand.'),
      m('It was a visitor, the lawyer Andreas Cunaeus, who first did this, the year before. Musschenbroek repeated it. In Pomerania, Ewald von Kleist had found it independently. The Leiden name stuck.'),
      n('An assistant turns the machine. The professor reaches with his left hand to draw a spark from the wire.'),
      n('He is thrown back as if struck.'),
      f('Musschenbroek', '(writing, afterwards, to Réaumur in Paris) My arm and my whole body were struck in a terrible way I cannot describe. I thought I was done for. I would not take another such shock for the whole kingdom of France.'),
      m('He had made the first capacitor: water inside, his own hand outside, glass between. Within months, people across Europe were queueing to be shocked.'),
    ],
  },
  'org-05': {
    stage: 'discovery', who: 'Alessandro Volta', place: 'Como, early 1800',
    lines: [
      n('A long table. Discs of zinc, discs of copper and silver, a stack of cardboard soaked in salt water. A column as tall as a forearm leans against a glass support.'),
      f('Volta', 'Galvani says the frog’s leg holds its own electricity. I say the frog is only a very sensitive detector. The electricity is in the contact of two different metals.'),
      f('Volta', 'So: no frog. Zinc, copper, wet card. Zinc, copper, wet card. Twenty times, thirty, sixty.'),
      n('He wets his fingers and touches the top and bottom of the column. He flinches — and then does it again, and again, and the shock is there every time.'),
      f('Volta', 'It does not run down like a Leyden jar. It renews itself. A perpetual charge, from metals and brine.'),
      m('Not perpetual: the zinc is slowly eaten away, and that chemistry is the real source. But a steady current, on demand, for the first time in history. He described it in a letter to the Royal Society in London, dated the twentieth of March 1800.'),
    ],
  },
  'org-06': {
    stage: 'discovery', who: 'Hans Christian Ørsted', place: 'Copenhagen, spring 1820',
    lines: [
      n('A lecture room. A battery on the bench, a platinum wire, and nearby, a compass needle on its pin.'),
      f('Ørsted', 'I have suspected for years that electricity and magnetism must be related. A wire across the needle, at right angles, showed nothing. Tonight I lay the wire along the needle, parallel to it —'),
      n('He closes the circuit. The needle swings — not towards the wire, but sideways, to stand across it.'),
      n('A few people in the room notice. Most do not. The effect is small, and he does not chase it until July.'),
      m('A force at right angles to the cause. Nobody had seen anything like it. His four-page Latin paper went out in July 1820 and within weeks the whole of European physics was repeating it.'),
    ],
  },
  'org-08': {
    stage: 'discovery', who: 'Michael Faraday', place: 'Royal Institution, London, 3 September 1821',
    lines: [
      n('A basement laboratory. A young assistant — not yet thirty, a bookbinder’s apprentice once — stands over a cup of mercury with a bar magnet standing upright in it.'),
      f('Faraday', 'If the wire pushes the needle round, the needle must push the wire round. Hang a wire from above, its end dipping in the mercury, free to move. Current down the wire, out through the mercury —'),
      n('He connects the battery. The hanging wire begins to circle the magnet, round and round, as long as the current flows.'),
      n('His brother-in-law George, who is watching, said later that Faraday danced around the table.'),
      m('Continuous motion from electricity and magnetism. Every electric motor in the world is a descendant of this cup of mercury.'),
    ],
  },
}
