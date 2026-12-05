import type { Lesson, Stage } from '../curriculum/types'
import { LESSON_BY_ID } from '../curriculum'

/* ───────────────────────────────────────────────────────────────
   Progression state.

   Two rules the whole system rests on:
     · XP is only awarded for demonstrated work (a passed check, a
       solved problem, a submitted mission). Reading earns a small
       acknowledgement, not a rank.
     · A lesson is mastered only when every pedagogy stage has been
       opened *and* its check is passed at 80 % or better.
   ─────────────────────────────────────────────────────────────── */

export const PASS_MARK = 0.8
export const READ_XP_FRACTION = 0.15

export interface LessonState {
  /** Pedagogy stages opened, so "read the intuition, skipped the maths" is visible. */
  stages: Stage[]
  readXpClaimed?: boolean
  quizBest?: number       // 0..1
  quizAttempts: number
  /** Ids of questions answered correctly at least once, for gap analysis. */
  correct: string[]
  wrong: string[]
  problems: string[]      // solved problem ids
  masteredAt?: number
  lastSeen?: number
}

export interface TrialState {
  /** Highest stage cleared, 1-based. 0 means attempted but never cleared. */
  stage: number
  attempts: number
  clearedAt?: number
}

export interface Store {
  version: 1
  xp: number
  lessons: Record<string, LessonState>
  projects: Record<string, { submittedAt: number; notes?: string }>
  trials: Record<string, TrialState>
  sims: string[]
  streak: { lastDay?: string; days: number }
  log: { t: number; xp: number; why: string }[]
  /** Story rewards already paid, so replaying a scene cannot farm XP. */
  story?: string[]
  /** Daily Spark: the last day played, and how many days in all. */
  daily?: { day: string; ok: number; of: number; count: number; best?: number }
  /** School wardens defeated, with the time of the first victory. */
  wardens?: Record<string, number>
  /** Achievements already announced, so each is celebrated once. */
  badges?: string[]
}

export const EMPTY: Store = {
  version: 1, xp: 0, lessons: {}, projects: {}, trials: {}, sims: [],
  streak: { days: 0 }, log: [],
}

const KEY = 'voltaica.progress.v1'

export function load(): Store {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return EMPTY
    const parsed = JSON.parse(raw) as Store
    if (parsed.version !== 1) return EMPTY
    return { ...EMPTY, ...parsed }
  } catch {
    return EMPTY
  }
}

export function save(s: Store) {
  try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { /* private mode, quota */ }
}

export function lessonState(s: Store, id: string): LessonState {
  return s.lessons[id] ?? { stages: [], quizAttempts: 0, correct: [], wrong: [], problems: [] }
}

export function isMastered(s: Store, id: string): boolean {
  return !!lessonState(s, id).masteredAt
}

/** A prerequisite only blocks if it is actually studiable. A lesson that
 *  is mapped but not yet written carries no check, so it can never be
 *  mastered — letting it gate anything would lock the whole tree behind
 *  content that does not exist. Unwritten prerequisites are therefore
 *  transparent, and become real gates the moment they are written. */
function satisfied(s: Store, id: string): boolean {
  if (isMastered(s, id)) return true
  return LESSON_BY_ID[id]?.status !== 'complete'
}

export function isUnlocked(s: Store, l: Lesson): boolean {
  return l.prereqs.every(p => satisfied(s, p))
}

export function blockedBy(s: Store, l: Lesson): string[] {
  return l.prereqs.filter(p => !satisfied(s, p))
}

/** Fraction of the lesson's sections whose stage has been read. Uses the
 *  manifest's stage list, so it works without the lesson body loaded. */
export function stageCoverage(s: Store, l: Lesson): number {
  const stages = l.stages ?? l.sections?.map(x => x.stage) ?? []
  if (!stages.length) return 0
  const seen = new Set(lessonState(s, l.id).stages)
  return stages.filter(st => seen.has(st)).length / stages.length
}

/** Mastery is read-everything plus pass-the-check. */
export function evaluateMastery(s: Store, l: Lesson): boolean {
  const st = lessonState(s, l.id)
  if (!(l.quizCount ?? l.quiz?.length)) return false
  const coverage = stageCoverage(s, l)
  return coverage >= 0.999 && (st.quizBest ?? 0) >= PASS_MARK
}

// ── reducers ────────────────────────────────────────────────────

type Patch = (s: Store) => Store

const withLesson = (id: string, f: (st: LessonState) => LessonState): Patch => s => ({
  ...s, lessons: { ...s.lessons, [id]: f(lessonState(s, id)) },
})

const award = (xp: number, why: string): Patch => s =>
  xp <= 0 ? s : {
    ...s, xp: s.xp + xp,
    log: [{ t: Date.now(), xp, why }, ...s.log].slice(0, 120),
  }

const pipe = (...ps: Patch[]): Patch => s => ps.reduce((acc, p) => p(acc), s)

export function touchStreak(s: Store): Store {
  const today = new Date().toISOString().slice(0, 10)
  if (s.streak.lastDay === today) return s
  const yesterday = new Date(Date.now() - 864e5).toISOString().slice(0, 10)
  const days = s.streak.lastDay === yesterday ? s.streak.days + 1 : 1
  return { ...s, streak: { lastDay: today, days } }
}

export function markStage(l: Lesson, stage: Stage): Patch {
  return s => {
    const next = withLesson(l.id, st =>
      st.stages.includes(stage) ? { ...st, lastSeen: Date.now() }
        : { ...st, stages: [...st.stages, stage], lastSeen: Date.now() })(s)
    const covered = stageCoverage(next, l)
    const st = lessonState(next, l.id)
    if (covered >= 0.999 && !st.readXpClaimed) {
      const read = pipe(
        withLesson(l.id, x => ({ ...x, readXpClaimed: true })),
        award(Math.round(l.xp * READ_XP_FRACTION), `Read every stage of “${l.title}”`),
      )(next)
      return settle(read, l)
    }
    return next
  }
}

export function recordQuiz(l: Lesson, score: number, correct: string[], wrong: string[]): Patch {
  return s => {
    const prevBest = lessonState(s, l.id).quizBest ?? 0
    const improved = score > prevBest
    let next = withLesson(l.id, st => ({
      ...st,
      quizBest: Math.max(prevBest, score),
      quizAttempts: st.quizAttempts + 1,
      correct: [...new Set([...st.correct, ...correct])],
      wrong: [...new Set([...st.wrong.filter(w => !correct.includes(w)), ...wrong])],
      lastSeen: Date.now(),
    }))(s)
    // XP for the check is proportional to the score, paid once on improvement.
    if (improved && score >= PASS_MARK) {
      const already = Math.round(l.xp * prevBest * 0.85)
      const earned = Math.round(l.xp * score * 0.85)
      next = award(earned - already, `Passed the check on “${l.title}” at ${Math.round(score * 100)} %`)(next)
    }
    next = touchStreak(next)
    return settle(next, l)
  }
}

export function solveProblem(l: Lesson, problemId: string, level: number): Patch {
  return s => {
    if (lessonState(s, l.id).problems.includes(problemId)) return s
    const bonus = Math.round(l.xp * (level === 3 ? 0.5 : level === 2 ? 0.3 : 0.15))
    return pipe(
      withLesson(l.id, st => ({ ...st, problems: [...st.problems, problemId] })),
      award(bonus, `Solved a level-${level} problem in “${l.title}”`),
      touchStreak,
    )(s)
  }
}

/** Record progress through a trial. Stages pay once, on first clear. */
export function clearTrialStage(
  id: string, title: string, stage: number, total: number, xpPerStage: number,
): Patch {
  return s => {
    const prev = s.trials[id] ?? { stage: 0, attempts: 0 }
    if (stage <= prev.stage) {
      return { ...s, trials: { ...s.trials, [id]: { ...prev, attempts: prev.attempts + 1 } } }
    }
    const next: TrialState = {
      stage, attempts: prev.attempts + 1,
      clearedAt: stage >= total ? (prev.clearedAt ?? Date.now()) : prev.clearedAt,
    }
    const gained = (stage - prev.stage) * xpPerStage
    return pipe(
      st => ({ ...st, trials: { ...st.trials, [id]: next } }),
      award(gained, stage >= total
        ? `Completed the trial \u201c${title}\u201d`
        : `Cleared stage ${stage} of \u201c${title}\u201d`),
      touchStreak,
    )(s)
  }
}

export function trialState(s: Store, id: string): TrialState {
  return s.trials[id] ?? { stage: 0, attempts: 0 }
}

export function useSim(id: string): Patch {
  return s => s.sims.includes(id) ? s : { ...s, sims: [...s.sims, id] }
}

export function submitProject(id: string, title: string, xp: number, notes?: string): Patch {
  return s => s.projects[id] ? s : pipe(
    st => ({ ...st, projects: { ...st.projects, [id]: { submittedAt: Date.now(), notes } } }),
    award(xp, `Completed mission “${title}”`),
  )(s)
}

/** Grant mastery if the criteria are now met. Idempotent. */
function settle(s: Store, l: Lesson): Store {
  if (isMastered(s, l.id)) return s
  if (!evaluateMastery(s, l)) return s
  return withLesson(l.id, st => ({ ...st, masteredAt: Date.now() }))(s)
}

export function storyReward(key: string, xp: number, why: string): Patch {
  return s => (s.story ?? []).includes(key) ? s
    : award(xp, why)({ ...s, story: [...(s.story ?? []), key] })
}

export const today = () => new Date().toISOString().slice(0, 10)

/** Fold a review answer back into the lesson record: a question once missed
 *  and now answered correctly stops counting as a weakness. */
function reviewed(results: { lesson: string; q: string; ok: boolean }[]): Patch {
  return s => results.reduce((acc, r) => withLesson(r.lesson, st => ({
    ...st,
    correct: r.ok ? [...new Set([...st.correct, r.q])] : st.correct,
    wrong: r.ok ? st.wrong.filter(w => w !== r.q) : [...new Set([...st.wrong, r.q])],
  }))(acc), s)
}

/** Daily Spark pays once per calendar day: a base for turning up, more per right answer. */
export function finishDaily(results: { lesson: string; q: string; ok: boolean }[]): Patch {
  return s => {
    const day = today()
    const ok = results.filter(r => r.ok).length
    const of = results.length
    const prev = s.daily
    if (prev?.day === day) return reviewed(results)(s)
    const next: Store = { ...s, daily: { day, ok, of, count: (prev?.count ?? 0) + 1, best: Math.max(prev?.best ?? 0, ok) } }
    return pipe(reviewed(results), award(30 + 15 * ok, `Daily Spark: ${ok} of ${of}`), touchStreak)(next)
  }
}

export function defeatWarden(school: string, name: string, xp: number, results: { lesson: string; q: string; ok: boolean }[]): Patch {
  return s => {
    const first = !(s.wardens ?? {})[school]
    const next = pipe(reviewed(results), touchStreak)(s)
    return first ? award(xp, `Defeated ${name}`)({ ...next, wardens: { ...(next.wardens ?? {}), [school]: Date.now() } }) : next
  }
}

export function recordReview(results: { lesson: string; q: string; ok: boolean }[]): Patch { return reviewed(results) }

export function markBadges(ids: string[]): Patch {
  return s => ({ ...s, badges: [...new Set([...(s.badges ?? []), ...ids])] })
}

export function resetAll(): Patch { return () => EMPTY }
