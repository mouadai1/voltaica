import type { SchoolId } from '../curriculum/types'
import type { World } from '../world/types'

/* Era interludes. When the story crosses from one school into the next,
   time in the valley skips ahead and the village changes with what you
   built. The cinematic has three parts: what the world outside learned,
   what changed in Kaelmar, and what comes next. */

export interface Era {
  numeral: string
  title: string
  /** Days that pass in the valley. */
  skip: number
  world: string[]
  village: (w: World) => string[]
  next: string
}

const did = (w: World, f: string) => w.flags.includes(f)

export const ERAS: Partial<Record<SchoolId, Era>> = {
  physics: {
    numeral: 'I', title: 'The Age of Explanation', skip: 30,
    world: [
      'Two thousand years of curiosities end with a column of zinc and copper in Como.',
      'Within twenty years of Volta’s letter: water split into its gases, new metals torn out of their salts, a compass needle pushed by a current, a wire spinning round a magnet.',
      'What nobody yet has is a theory: what is the stuff that moves, what pushes it, and how much.',
    ],
    village: w => [
      did(w, 'built:kiln') ? 'Lira’s kiln has not gone cold since you built it. Two neighbouring villages now send their pots to be fired.' : 'Lira still fires her pots in the open, and still loses one in three.',
      did(w, 'done:nollet-line') ? 'Children in Kaelmar play a new game: hand in hand in a line, waiting for the jump. They call it “the stone’s kiss”.' : 'The jar is still a rumour in Kaelmar, something Tiv tells the younger children.',
      did(w, 'pile:electrolysis') ? 'Wen keeps a pile on her shelf and shows it to anyone who doubts that water is two things.' : 'Nobody has yet seen water come apart.',
    ],
    next: 'The Hall will now teach the stuff itself: charge, field, potential — and how to count them.',
  },
  circuits: {
    numeral: 'II', title: 'The Age of Measurement', skip: 45,
    world: [
      'Electricity has acquired numbers: the coulomb, the volt, the ohm, a law that ties them together.',
      'The telegraph is spreading along railway lines. The problem is no longer whether current flows, but how to predict where it goes in a network of wires.',
    ],
    village: w => [
      (w.inv.compass ?? 0) > 0 ? 'Brann’s hunters carry your floating compass into the deep forest and come back by the straightest path.' : 'The hunters still navigate by the sun and the moss.',
      'A season passes. The valley is the same; you are not.',
    ],
    next: 'The Hall will now teach circuits: how any network of sources and resistances can be solved exactly.',
  },
  em: {
    numeral: 'III', title: 'The Age of Fields', skip: 45,
    world: [
      'Circuits can be solved on paper, AC and DC alike. But the deepest question is still open: how do a magnet and a current reach each other across empty space?',
      'Faraday imagined lines of force. Maxwell will turn them into four equations, and the equations will predict light itself.',
    ],
    village: () => ['Winter in Kaelmar. Long nights by the fire, and more and more questions from Tiv that you can actually answer.'],
    next: 'The Hall will now teach the field: induction, Lenz, Maxwell, and the waves that carry energy across nothing at all.',
  },
  machines: {
    numeral: 'IV', title: 'The Age of Machines', skip: 60,
    world: ['Induction made it possible to turn motion into current and current into motion, on any scale anyone could pay for. The dynamo and the motor follow.'],
    village: () => ['The river at Kaelmar turns a wheel that, one day, could turn a generator. You stand on the bank and do the sums.'],
    next: 'The Hall will now teach machines: transformers, generators, motors.',
  },
  electronics: {
    numeral: 'V', title: 'The Age of the Transistor', skip: 60,
    world: [
      'Machines turned the world. But they could not think, and they could not listen: every amplifier was a glowing tube that burned out.',
      'In a laboratory in New Jersey, two gold points pressed into a crystal of germanium made a small signal control a large one. Within a lifetime there were more transistors on Earth than grains of sand on its beaches.',
    ],
    village: w => [
      (w.inv.pile ?? 0) > 0 ? 'Your pile still sits on Wen’s shelf. Tiv has started asking what else could be made to move with it.' : 'A season passes in Kaelmar.',
      'You realise the Hall has stopped telling you how to build things you can make by hand. The next things it teaches will need materials purer than anything the valley has ever seen.',
    ],
    next: 'The Hall will now teach the crystal that thinks: junctions, transistors, amplifiers and logic.',
  },
  'power-electronics': {
    numeral: 'VI', title: 'The Age of the Switch', skip: 60,
    world: [
      'The transistor learned to think. Then it learned to carry kilowatts — not by resisting the current, but by switching it on and off faster than the eye can follow.',
      'Every battery, every panel, every motor and every charger now speaks to the grid through a switch that flickers tens of thousands of times a second.',
    ],
    village: () => [
      'Spring returns to Kaelmar. The river runs high, and you catch yourself working out its power: head times flow times the weight of water.',
      'Somewhere in the Hall, the Instructor has started using the word “grid” as if it were a living thing.',
    ],
    next: 'The Hall will now teach the art of conversion: rectifiers, converters, inverters, and how to join a grid without breaking it.',
  },
  'power-systems': {
    numeral: 'VII', title: 'The Age of the Grid', skip: 90,
    world: [
      'One generator lit one street. Then the streets were joined, and the towns, and the countries, until machines a thousand kilometres apart spun in lockstep, fifty times a second, as one.',
      'It worked so well that people forgot it was there — until the night it stopped, and a whole continent learned in an afternoon how much it had been holding up.',
    ],
    village: w => [
      did(w, 'era:VI') ? 'Three seasons have passed since the Hall first spoke of switches. In Kaelmar the nights are as dark as ever — but you can now say, to the watt, what it would take to light them.' : 'Seasons pass in Kaelmar.',
      'Brann asks why one fire cannot warm every house in the valley. You start to answer, and find yourself drawing lines between the huts in the dirt: who feeds whom, how far, and what happens when one line breaks.',
    ],
    next: 'The Hall will now teach the grid itself: lines and per-unit, load flow, faults and protection, earthing, stability, and how operators see it all.',
  },
  'renewables': {
    numeral: 'VIII', title: 'The Age of Sun and Wind', skip: 90,
    world: [
      'For a century the grid burned what the ground had stored. Then glass panels and white blades began to harvest what fell from the sky each day — light that had always been there, wind that had always blown.',
      'They were cheap and endless, and they came when the weather chose. The work of the age was learning to catch them, store them, and decide, minute by minute, what to do with them.',
    ],
    village: w => [
      did(w, 'era:VII') ? 'Kaelmar has grown since the season of lines and huts. Its fires still need wood — but the sun crosses the valley every day, and the wind from the pass never quite stops.' : 'Seasons pass in Kaelmar.',
      'Wen asks why the drying racks on the south slope always finish first. You point at the sky, and then, slowly, at the copper in your pack.',
    ],
    next: 'The Hall will now teach the harvest: solar cells and arrays, tracking the maximum, wind, batteries and hydrogen, and how a small grid decides what to do with what it catches.',
  },
  'advanced': {
    numeral: 'IX', title: 'The Age of Models', skip: 90,
    world: [
      'The machines were built and the grid was joined. What remained was to understand them well enough to steer them, to see inside them, and to know when they were about to fail.',
      'Engineers began to build a second world beside the first — equations and code that mirrored every machine — and learned, painfully, that the copy is only as honest as the data that keep it true.',
    ],
    village: w => [
      did(w, 'era:VIII') ? 'In Kaelmar the harvests are counted now, season against season, on bark tablets in Wen\'s hut. Patterns appear that no one saw before.' : 'Seasons pass in Kaelmar.',
      'Ossa asks how you knew the kiln would crack before it did. You tell her about the small sound it made, three firings earlier — and realise you have been listening for faults all along.',
    ],
    next: 'The Hall will now teach the craft of models: feedback and state, numbers and optimisation, simulation, fault diagnosis, learning machines, and twins that keep faith with the things they copy.',
  },
  'power-quality': {
    numeral: 'X', title: 'The Age of Diagnosis', skip: 90,
    world: [
      'The grid had become a crowd of converters, each listening to the voltage and answering it. Disturbances no longer had one cause and one shape; they arrived as chords, and every instrument in the room played back.',
      'The last craft was to hear them truly: to observe, to notice, to name, to find, to decide, and to act — and to know that most mistakes happen not in any one of these, but in passing from one to the next.',
    ],
    village: w => [
      did(w, 'era:IX') ? 'Kaelmar is a different valley now. Lights burn in the Hall\'s windows at night, and people come to you with questions you would once have brought to the Instructor.' : 'Seasons pass in Kaelmar.',
      'Maro tells you the river sounded wrong last night, and asks if it means anything. You do not answer at once. You ask her where she was standing, and when, and what else she heard.',
    ],
    next: 'The Hall will now teach the whole chain of diagnosis: what to measure and how, how to detect, classify and locate, how to decide and act — and where the chain breaks.',
  },
}

export function advanceEra(w0: World, era: Era): World {
  const w: World = structuredClone(w0)
  w.day += era.skip
  w.flags.push(`era:${era.numeral}`)
  return w
}
