import { CHAPTERS, CHAPTER_BY_ID } from '.'
import { PEOPLE, QUESTS, questState } from '../world/quests'
import type { Save } from './save'

/* What the player should do next, always answerable in one line. The main
   quest is the Journey itself — learn what the stone knows, then make it
   real in Kaelmar. Side quests come from the villagers. */

export interface Objective {
  arc: string
  main: string
  detail: string
  side: { title: string; who: string; ready: boolean }[]
  chapter: number
  total: number
}

export function objective(save: Save, inHall: boolean, passedHere: boolean): Objective {
  const ref = CHAPTER_BY_ID[save.chapter]
  const idx = Math.max(0, CHAPTERS.findIndex(c => c.id === save.chapter))
  const known = [...new Set([...save.done, ...save.passed])]
  const side = QUESTS
    .map(q => ({ q, s: questState(save.world, q, known) }))
    .filter(x => x.s === 'active' || x.s === 'ready')
    .map(x => ({ title: x.q.title, who: PEOPLE[x.q.giver].name, ready: x.s === 'ready' }))
  const offered = QUESTS.filter(q => questState(save.world, q, known) === 'offered').length

  let main: string, detail: string
  if (save.chapter === 'prologue') {
    main = 'The humming stone'
    detail = inHall ? 'Listen to the figure in the Hall. Find out what it wants.' : 'Go to the stone above the village and lie beside it tonight.'
  } else if (save.chapter === 'epilogue') {
    main = 'Who built the stone?'
    detail = inHall ? 'Hear the answer you earned.' : 'Sleep by the stone one last time.'
  } else if (inHall) {
    main = ref?.title ?? 'The Hall of Currents'
    detail = passedHere
      ? 'Breakthrough passed. Finish the chapter and wake in the valley.'
      : 'Walk the ten stages with the Instructor, then pass the breakthrough to open the next gallery.'
  } else {
    main = `Return to the Hall: ${ref?.title ?? ''}`
    detail = save.world.region === 'village'
      ? 'Choose “Sleep by the stone” to enter the Hall. Time stops in the valley while you are gone.'
      : 'Go back to the village and sleep by the stone. Use what you learned out here first, if you like.'
  }
  if (!inHall && offered && !side.length) detail += ` ${offered} villager${offered === 1 ? ' has' : 's have'} something to ask of you (Quests).`

  return { arc: ref?.act ?? 'Prologue', main, detail, side, chapter: idx, total: CHAPTERS.length }
}

/* Features open as the story earns them, each announced once, in the
   world's own terms. */
export interface Unlock { id: string; title: string; line: string }

export const UNLOCKS: (Unlock & { when: (s: Save, wardenAwake: boolean) => boolean })[] = [
  { id: 'codex', title: 'The Codex',
    line: 'Everything the Instructor shows you is written down in the Codex: every lesson you have walked, to reread whenever you like.',
    when: s => s.done.includes('prologue') },
  { id: 'academy', title: 'The Academy',
    line: 'The whole map of the Hall — every school, the knowledge tree, the history and your record — is open to study freely, outside the story.',
    when: s => s.done.includes('prologue') },
  { id: 'daily', title: 'The morning question',
    line: 'Each morning the stone asks five questions about what you already know. Answer them to keep the knowing alive — and your streak.',
    when: s => s.passed.length >= 1 },
  { id: 'arena', title: 'The wardens',
    line: 'Something stirs at the door of a school you have half-mastered. The wardens of the Hall fight with that school’s own questions.',
    when: (_s, awake) => awake },
]
