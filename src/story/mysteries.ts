import type { Save } from './save'
import type { Store } from '../engine/progress'
import { DREAMS } from './dreams'

/* The mysteries of Kaelmar: questions the player carries from the first
   night, each answered a clue at a time by the dreams, the valley and the
   Hall. Clues are derived from what has happened, never stored as truth;
   the save only remembers which ones have been announced. */

export interface Clue { id: string; text: string; hint: string; got: (s: Save, p: Store) => boolean }
export interface Mystery { id: string; title: string; question: string; answer: string; clues: Clue[] }

const dream = (n: number) => (s: Save) => s.flags.includes(`dream:${n}`)
const done = (id: string) => (s: Save) => s.done.includes(id)
const world = (f: string) => (s: Save) => s.world.flags.includes(f)
const found = (r: string) => (s: Save) => s.world.found.includes(r as never)
const keep = (n: number) => DREAMS.find(d => d.n === n)!.keep

export const MYSTERIES: Mystery[] = [
  {
    id: 'stone', title: 'The humming stone', question: 'What is the black stone on the hill — and who put it there?',
    answer: 'Senna, the last Keeper, built it after the Long Dark: a stone that draws its power from the warmth of the hill and holds everything her people knew.',
    clues: [
      { id: 'stone-vision', text: 'On the first night the stone showed you a vision: a woman in a grey coat, a map of light going dark, and a promise — “someone will come again.”', hint: 'Begin a new journey.', got: dream(0) },
      { id: 'stone-door', text: 'The Instructor calls the stone a door, and says who built it is a question you must earn.', hint: 'Finish the first night in the Hall.', got: done('prologue') },
      { id: 'stone-hum', text: 'The hum has a steady pitch. Anything that hums at one frequency has something inside that alternates at that rate.', hint: 'Learn how a changing current makes a field (School III).', got: done('em-04') },
      { id: 'stone-warm', text: 'It is warm on the side buried in the hill and cool on the side facing the sky. A difference in temperature can drive a current — and that never runs out while the hill stays warm.', hint: 'Learn where renewable power comes from (School VIII).', got: done('ren-01') },
      { id: 'stone-built', text: keep(11), hint: 'Finish every school.', got: dream(11) },
    ],
  },
  {
    id: 'callers', title: 'The lightning-callers', question: 'The songs say people here once called the sky’s fire into their houses. Who were they?',
    answer: 'A people of this same valley who learned electricity the long way, as you are — and grew a land-wide grid of light before they lost it.',
    clues: [
      { id: 'callers-amber', text: keep(1), hint: 'Dream between the schools.', got: dream(1) },
      { id: 'callers-ister', text: keep(2), hint: 'Dream between the schools.', got: dream(2) },
      { id: 'callers-wheel', text: keep(4), hint: 'Dream between the schools.', got: dream(4) },
      { id: 'callers-keeper', text: keep(7), hint: 'Dream between the schools.', got: dream(7) },
      { id: 'callers-lights', text: 'Your own line lights the long houses now. Theirs lit a whole land, and it started exactly like this: one wheel, one line, a few lamps.', hint: 'Bring light to the houses of Kaelmar.', got: world('grid:lit') },
    ],
  },
  {
    id: 'dark', title: 'The Long Dark', question: 'If they knew so much, how did they lose all of it?',
    answer: 'Not to war or flood. They stopped asking why; then one overloaded line touched a tree, the overload cascaded, and nobody alive could start the one machine that could restart the rest.',
    clues: [
      { id: 'dark-vote', text: keep(5), hint: 'Dream between the schools.', got: dream(5) },
      { id: 'dark-ister', text: 'Ister, dying: knowing does not burn. It dies unused, when people can use a thing and no longer tell you what is happening inside it.', hint: 'Dream between the schools.', got: dream(6) },
      { id: 'dark-flicker', text: keep(8), hint: 'Dream between the schools.', got: dream(8) },
      { id: 'dark-test', text: keep(9), hint: 'Dream between the schools.', got: dream(9) },
      { id: 'dark-night', text: keep(10), hint: 'Reach the last school.', got: dream(10) },
    ],
  },
  {
    id: 'coat', title: 'The figure in the coat', question: 'Who — or what — is the Instructor?',
    answer: 'Not Senna, but what she made: an echo of every teacher she had, wearing the coat Ister gave her.',
    clues: [
      { id: 'coat-rooms', text: 'It says it has stood in a workshop in Pavia, a cellar in London, a beach where amber lifted straw. Rooms centuries and countries apart.', hint: 'Ask it who it is, on the first night.', got: s => s.flags.includes('asked-who') || s.done.includes('prologue') },
      { id: 'coat-grey', text: keep(6), hint: 'Dream between the schools.', got: dream(6) },
      { id: 'coat-trust', text: 'It has begun to speak to you less like a test and more like a colleague.', hint: 'Earn the Instructor’s regard.', got: s => s.trust >= 5 },
      { id: 'coat-voice', text: 'Senna was asked whose voice the stone would speak in. “Everyone who ever taught it to us.”', hint: 'Finish every school.', got: dream(11) },
    ],
  },
  {
    id: 'hills', title: 'The singing poles', question: 'Maro’s people speak of poles on the Red hills that sang in the wind. What were they?',
    answer: 'The Callers’ line over the hills: copper on tall poles, carrying the river-wheel’s power to the lowlands.',
    clues: [
      { id: 'hills-found', text: 'The Red hills, where the hill people trade green copper ore as a pigment.', hint: 'Explore far beyond the marsh.', got: found('hills') },
      { id: 'hills-poles', text: keep(3), hint: 'Dream between the schools.', got: dream(3) },
      { id: 'hills-galena', text: 'Maro trades you grey galena. The hill people only grind it for paint; in the Hall you learned it is the crystal of the first radio detectors, letting current pass one way and not the other.', hint: 'Help Maro.', got: world('done:maro-galena') },
      { id: 'hills-wind', text: 'Your windmill turns on the pass where, Maro says, the singing poles once stood.', hint: 'Build a windmill.', got: world('windmill:turning') },
    ],
  },
  {
    id: 'wardens', title: 'The wardens', question: 'Something guards the door of every school in the Hall. Why would the Callers leave guards?',
    answer: 'Ister’s rule, built into the stone: nobody passes a door who cannot answer why. The wardens are tests, not enemies.',
    clues: [
      { id: 'wardens-first', text: 'You defeated a warden. It did not die; it stood aside — like an examiner closing a book.', hint: 'Defeat a warden in the Arena.', got: (_s, p) => Object.keys(p.wardens ?? {}).length > 0 },
      { id: 'wardens-ister', text: 'Ister asked every student “why?” twice. The wardens ask the same questions the lessons do, mixed together, until you stop hesitating.', hint: 'Dream of Senna’s teacher.', got: (s, p) => dream(2)(s) && Object.keys(p.wardens ?? {}).length > 0 },
      { id: 'wardens-all', text: 'Every warden stands aside for you now. The Hall has no doors left closed.', hint: 'Defeat every warden.', got: (_s, p) => Object.keys(p.wardens ?? {}).length >= 11 },
    ],
  },
]

export const ALL_CLUES = MYSTERIES.flatMap(m => m.clues.map(c => ({ ...c, mystery: m })))

export function cluesGot(s: Save, p: Store) { return ALL_CLUES.filter(c => c.got(s, p)) }
export function solved(m: Mystery, s: Save, p: Store) { return m.clues.every(c => c.got(s, p)) }
