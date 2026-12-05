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
}

export function advanceEra(w0: World, era: Era): World {
  const w: World = structuredClone(w0)
  w.day += era.skip
  w.flags.push(`era:${era.numeral}`)
  return w
}
