import type { Lesson, Question, SchoolId } from '../curriculum/types'
import { LESSONS, lessonsOf, loadLesson } from '../curriculum'
import type { Store } from './progress'
import { isMastered, isUnlocked, lessonState, today } from './progress'

/* Retrieval practice, made into play. Both the Daily Spark and the school
   wardens draw on the same question banks the lessons use; what changes is
   the selection — favouring what you got wrong and what you have not seen
   for a while — and the stakes. */

export interface Card { lesson: Lesson; q: Question }

/** Deterministic random numbers, so a day's Spark is the same on reload. */
export function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6D2B79F5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
export function shuffle<T>(xs: T[], r: () => number): T[] {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
const hash = (s: string) => [...s].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) | 0, 7)

async function cards(ids: string[]): Promise<Card[]> {
  const ls = await Promise.all(ids.map(id => loadLesson(id).catch(() => null)))
  return ls.flatMap(l => (l?.quiz ?? []).map(q => ({ lesson: l!, q })))
}

/** Five questions for today. Missed questions come back first; then lessons
 *  not seen for longest; a newcomer gets the first lessons on the path. */
export async function dailyCards(s: Store, n = 5): Promise<Card[]> {
  const day = today()
  const r = rng(hash(day))
  const touched = LESSONS.filter(l => l.status === 'complete' && lessonState(s, l.id).quizAttempts > 0)
  let ids: string[]
  if (touched.length) {
    const byAge = [...touched].sort((a, b) => (lessonState(s, a.id).lastSeen ?? 0) - (lessonState(s, b.id).lastSeen ?? 0))
    const weak = touched.filter(l => lessonState(s, l.id).wrong.length)
    ids = [...new Set([...shuffle(weak, r).slice(0, 3), ...byAge.slice(0, 6)].map(l => l.id))]
  } else {
    ids = LESSONS.filter(l => l.status === 'complete' && isUnlocked(s, l)).slice(0, 3).map(l => l.id)
  }
  const all = await cards(ids)
  const wrong = new Set(ids.flatMap(id => lessonState(s, id).wrong))
  const missed = shuffle(all.filter(c => wrong.has(c.q.id)), r).slice(0, 2)
  const rest = shuffle(all.filter(c => !missed.includes(c)), r)
  // At most two from one lesson, so the Spark ranges across what you know.
  const out: Card[] = [...missed]
  const per = new Map<string, number>()
  for (const c of missed) per.set(c.lesson.id, (per.get(c.lesson.id) ?? 0) + 1)
  for (const c of rest) {
    if (out.length >= n) break
    if ((per.get(c.lesson.id) ?? 0) >= 2) continue
    out.push(c); per.set(c.lesson.id, (per.get(c.lesson.id) ?? 0) + 1)
  }
  for (const c of rest) { if (out.length >= n) break; if (!out.includes(c)) out.push(c) }
  return shuffle(out, r)
}

// ── Wardens ─────────────────────────────────────────────────────

export interface Warden {
  school: SchoolId
  name: string
  epithet: string
  glyph: string
  taunt: string
  fall: string
  win: string
}

/* The wardens are the Hall's own guardians, one at the door of each
   school's galleries: fiction, not history. Their questions are not. */
export const WARDENS: Warden[] = [
  { school: 'origins', name: 'The Amber Sentinel', epithet: 'Keeper of the first sparks', glyph: '◈',
    taunt: 'Amber, glass, frogs’ legs and lemons. Show me you remember who saw what, and why it mattered.',
    fall: 'The Sentinel’s amber cracks, and lets you pass.', win: 'Memory is short. Come back when the sparks are clearer.' },
  { school: 'physics', name: 'The Field Wraith', epithet: 'It lives in the space between charges', glyph: '⟁',
    taunt: 'Charge, field, potential, energy. I am made of all four. Unmake me.',
    fall: 'The Wraith thins to a single field line, and is gone.', win: 'You hesitate like a test charge in a weak field.' },
  { school: 'circuits', name: 'The Knotted Loop', epithet: 'Every node a trap', glyph: '⊗',
    taunt: 'Sum my currents to zero and my voltages around every loop. If you can.',
    fall: 'The knot untangles into a clean schematic.', win: 'A sign error, somewhere. There always is.' },
  { school: 'em', name: 'The Coil Serpent', epithet: 'It opposes every change', glyph: '∿',
    taunt: 'Move a magnet near me and I fight back. That is the law.',
    fall: 'The Serpent’s flux collapses. Its last EMF fades to nothing.', win: 'Lenz was on my side today.' },
  { school: 'machines', name: 'The Iron Colossus', epithet: 'Transformers, motors and the relays that guard them', glyph: '⚙',
    taunt: 'I turn, I transform, I trip. Which part of me do you understand?',
    fall: 'The Colossus slips a pole and grinds to a stop.', win: 'My core runs hot with your mistakes.' },
  { school: 'electronics', name: 'The Gate Keeper', epithet: 'One way through, and only one', glyph: '⊳',
    taunt: 'Junctions, gains and clocks. Bias me wrongly and I saturate.',
    fall: 'The Gate Keeper switches off, and stays off.', win: 'You clipped. Try again with more headroom.' },
  { school: 'power-electronics', name: 'The Switching Storm', epithet: 'Fully on, fully off, a hundred thousand times a second', glyph: '⌁',
    taunt: 'Duty cycles, ripple, dead time. Lose track of one edge and I burn you.',
    fall: 'The Storm’s carrier dies away into a clean sine.', win: 'Shoot-through. It happens to everyone once.' },
  { school: 'power-systems', name: 'The Grid Titan', epithet: 'A continent turning in step', glyph: '⏚',
    taunt: 'Flows, faults, frequency, protection. I am the largest machine you will ever face.',
    fall: 'The Titan’s frequency settles, and it bows.', win: 'Blackout. Restore yourself, and return.' },
  { school: 'renewables', name: 'The Sun-Eater', epithet: 'Hungry for every photon and gust', glyph: '☼',
    taunt: 'Cells, rotors, batteries, trackers. Find my maximum power point.',
    fall: 'The Sun-Eater sets beyond the hills.', win: 'Clouds over your answers. Wait for clearer skies.' },
  { school: 'advanced', name: 'The Unstable Pole', epithet: 'It lives in the right half-plane', glyph: '✕',
    taunt: 'Feedback, estimation, optimisation. Put me where I belong, or I will grow without bound.',
    fall: 'You place the pole in the left half-plane. It decays, as it should.', win: 'Your loop is ringing. Add some margin.' },
  { school: 'power-quality', name: 'The Phantom Flicker', epithet: 'The disturbance nobody can name', glyph: '≋',
    taunt: 'Sags, swells, harmonics, transients. Classify me, if you can see me at all.',
    fall: 'Named, measured and explained, the Phantom fades.', win: 'You saw me, but you could not name me.' },
]
export const WARDEN_BY_SCHOOL = Object.fromEntries(WARDENS.map(w => [w.school, w])) as Record<SchoolId, Warden>

export const WARDEN_XP = 400

/** A warden opens once half a school's lessons are mastered. */
export function wardenReady(s: Store, school: SchoolId): { ready: boolean; mastered: number; need: number; total: number } {
  const ls = lessonsOf(school).filter(l => l.status === 'complete')
  const mastered = ls.filter(l => isMastered(s, l.id)).length
  const need = Math.ceil(ls.length / 2)
  return { ready: mastered >= need, mastered, need, total: ls.length }
}

export async function wardenCards(s: Store, school: SchoolId): Promise<Card[]> {
  const ls = lessonsOf(school).filter(l => l.status === 'complete')
  const mastered = ls.filter(l => isMastered(s, l.id))
  const all = await cards((mastered.length ? mastered : ls).map(l => l.id))
  return shuffle(all, rng(Date.now() & 0xffffff))
}
