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
}

export function advanceEra(w0: World, era: Era): World {
  const w: World = structuredClone(w0)
  w.day += era.skip
  w.flags.push(`era:${era.numeral}`)
  return w
}
