import type { Lesson, SchoolId } from '../curriculum/types'
import { LESSONS, SCHOOLS, lessonsOf } from '../curriculum'
import type { Store } from './progress'
import { PASS_MARK, isMastered, isUnlocked, lessonState, stageCoverage } from './progress'

export interface SchoolStat {
  id: SchoolId
  mastered: number
  available: number   // lessons with real content
  total: number
  xpEarned: number
  xpPossible: number
}

export function schoolStats(s: Store): SchoolStat[] {
  return SCHOOLS.map(sc => {
    const ls = lessonsOf(sc.id)
    const mastered = ls.filter(l => isMastered(s, l.id))
    return {
      id: sc.id,
      mastered: mastered.length,
      available: ls.filter(l => l.status === 'complete').length,
      total: ls.length,
      xpEarned: mastered.reduce((a, l) => a + l.xp, 0),
      xpPossible: ls.reduce((a, l) => a + l.xp, 0),
    }
  })
}

/** What to do next: unlocked, has content, not yet mastered. */
export function nextUp(s: Store, limit = 4): Lesson[] {
  return LESSONS
    .filter(l => l.status === 'complete' && !isMastered(s, l.id) && isUnlocked(s, l))
    .sort((a, b) => {
      const ca = stageCoverage(s, a), cb = stageCoverage(s, b)
      if ((ca > 0) !== (cb > 0)) return ca > 0 ? -1 : 1   // resume before start
      return SCHOOLS.findIndex(x => x.id === a.school) - SCHOOLS.findIndex(x => x.id === b.school)
        || a.order - b.order
    })
    .slice(0, limit)
}

export interface Gap { lesson: Lesson; reason: string; severity: 1 | 2 | 3 }

/** Honest weakness reporting: only things actually attempted. */
export function gaps(s: Store): Gap[] {
  const out: Gap[] = []
  for (const l of LESSONS) {
    const st = lessonState(s, l.id)
    if (isMastered(s, l.id)) continue
    const best = st.quizBest ?? 0
    if (st.quizAttempts > 0 && best < PASS_MARK) {
      out.push({
        lesson: l, severity: best < 0.5 ? 3 : 2,
        reason: `Check failed at ${Math.round(best * 100)} % after ${st.quizAttempts} attempt${st.quizAttempts > 1 ? 's' : ''}`,
      })
    } else if (st.stages.length > 0 && st.quizAttempts === 0) {
      const cov = Math.round(stageCoverage(s, l) * 100)
      out.push({ lesson: l, severity: 1, reason: `Read to ${cov} %, check not attempted` })
    } else if (best >= PASS_MARK && stageCoverage(s, l) < 0.999) {
      out.push({ lesson: l, severity: 1, reason: 'Check passed but some stages unread' })
    }
  }
  return out.sort((a, b) => b.severity - a.severity).slice(0, 8)
}

/** Tags the learner answers wrong most often — the real weak spots. */
export function weakTags(s: Store, limit = 6): { tag: string; wrong: number }[] {
  const tally = new Map<string, number>()
  for (const l of LESSONS) {
    const st = lessonState(s, l.id)
    if (!st.wrong.length) continue
    for (const tag of l.tags) tally.set(tag, (tally.get(tag) ?? 0) + st.wrong.length)
  }
  return [...tally.entries()]
    .map(([tag, wrong]) => ({ tag, wrong }))
    .sort((a, b) => b.wrong - a.wrong)
    .slice(0, limit)
}

/** Deterministic daily set, drawn from what the learner has unlocked. */
export function dailyChallenge(s: Store) {
  const pool = LESSONS.filter(l => l.prompts?.length && isUnlocked(s, l))
  if (!pool.length) return []
  const day = Math.floor(Date.now() / 864e5)
  const picked: { lesson: Lesson; qIndex: number; prompt: string }[] = []
  const used = new Set<string>()
  for (let k = 0; picked.length < 3 && k < 12; k++) {
    const l = pool[(day * 7 + k * 13) % pool.length]
    const qIndex = (day + k) % l.prompts!.length
    const key = `${l.id}:${qIndex}`
    if (used.has(key)) continue
    used.add(key)
    picked.push({ lesson: l, qIndex, prompt: l.prompts![qIndex] })
  }
  return picked
}
