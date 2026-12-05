import { LESSONS, SCHOOLS, lessonsOf } from '../curriculum'
import { SIM_IDS } from '../registry'
import { TRIALS } from '../trials'
import type { Store } from './progress'
import { isMastered } from './progress'
import { WARDENS } from './review'

/* Achievements are derived from progress, never stored as the source of
   truth: each is a test of what you have demonstrably done, plus a
   progress fraction for the trophy case. Only the "already announced" list
   is kept, so each one is celebrated exactly once. */

export interface Badge {
  id: string
  title: string
  desc: string
  glyph: string
  tier: 'bronze' | 'silver' | 'gold' | 'arc'
  progress: (s: Store) => [number, number]
}

const mastered = (s: Store) => LESSONS.filter(l => isMastered(s, l.id)).length
const perfect = (s: Store) => Object.values(s.lessons).filter(l => (l.quizBest ?? 0) >= 0.999).length
const problems = (s: Store) => Object.values(s.lessons).reduce((a, l) => a + l.problems.length, 0)
const trialsDone = (s: Store) => TRIALS.filter(t => s.trials[t.id]?.clearedAt).length
const wardens = (s: Store) => Object.keys(s.wardens ?? {}).length
const story = (s: Store, k: string) => (s.story ?? []).includes(k) ? 1 : 0

export const BADGES: Badge[] = [
  { id: 'first-spark', title: 'First spark', desc: 'Earn your first XP.', glyph: '⚡', tier: 'bronze', progress: s => [Math.min(1, s.xp), 1] },
  { id: 'bargain', title: 'The bargain', desc: 'Accept the Instructor’s offer in the Hall of Currents.', glyph: '◐', tier: 'bronze', progress: s => [story(s, 'prologue'), 1] },
  { id: 'master-1', title: 'Breakthrough', desc: 'Master a lesson: read every stage and pass its check.', glyph: '✦', tier: 'bronze', progress: s => [Math.min(1, mastered(s)), 1] },
  { id: 'master-10', title: 'Journeyman', desc: 'Master 10 lessons.', glyph: '✦', tier: 'silver', progress: s => [Math.min(10, mastered(s)), 10] },
  { id: 'master-50', title: 'Adept', desc: 'Master 50 lessons.', glyph: '✦', tier: 'gold', progress: s => [Math.min(50, mastered(s)), 50] },
  { id: 'master-all', title: 'Every gallery', desc: `Master all ${LESSONS.length} lessons.`, glyph: '✺', tier: 'arc', progress: s => [mastered(s), LESSONS.length] },
  { id: 'flawless', title: 'Flawless', desc: 'Score 100 % on a lesson check.', glyph: '◎', tier: 'bronze', progress: s => [Math.min(1, perfect(s)), 1] },
  { id: 'flawless-10', title: 'Sharpshooter', desc: 'Score 100 % on ten lesson checks.', glyph: '◎', tier: 'silver', progress: s => [Math.min(10, perfect(s)), 10] },
  { id: 'solver-10', title: 'Problem solver', desc: 'Solve 10 problems.', glyph: '∑', tier: 'silver', progress: s => [Math.min(10, problems(s)), 10] },
  { id: 'solver-100', title: 'Slide rule', desc: 'Solve 100 problems.', glyph: '∑', tier: 'gold', progress: s => [Math.min(100, problems(s)), 100] },
  { id: 'streak-3', title: 'Kindling', desc: 'Keep a 3-day streak.', glyph: '🔥', tier: 'bronze', progress: s => [Math.min(3, s.streak.days), 3] },
  { id: 'streak-7', title: 'Steady flame', desc: 'Keep a 7-day streak.', glyph: '🔥', tier: 'silver', progress: s => [Math.min(7, s.streak.days), 7] },
  { id: 'streak-30', title: 'Eternal flame', desc: 'Keep a 30-day streak.', glyph: '🔥', tier: 'gold', progress: s => [Math.min(30, s.streak.days), 30] },
  { id: 'daily-1', title: 'Struck a spark', desc: 'Play a Daily Spark.', glyph: '✧', tier: 'bronze', progress: s => [Math.min(1, s.daily?.count ?? 0), 1] },
  { id: 'daily-perfect', title: 'Five for five', desc: 'Answer all five Daily Spark questions right.', glyph: '✧', tier: 'silver', progress: s => [(s.daily?.best ?? 0) >= 5 ? 1 : 0, 1] },
  { id: 'daily-20', title: 'Habit of mind', desc: 'Play 20 Daily Sparks.', glyph: '✧', tier: 'gold', progress: s => [Math.min(20, s.daily?.count ?? 0), 20] },
  { id: 'instruments-5', title: 'Bench hand', desc: 'Use 5 instruments.', glyph: '⌇', tier: 'bronze', progress: s => [Math.min(5, s.sims.length), 5] },
  { id: 'instruments-all', title: 'Full bench', desc: `Use all ${SIM_IDS.length} instruments.`, glyph: '⌇', tier: 'gold', progress: s => [Math.min(SIM_IDS.length, s.sims.length), SIM_IDS.length] },
  { id: 'trial-1', title: 'Tried and tested', desc: 'Complete a trial.', glyph: '⚔', tier: 'silver', progress: s => [Math.min(1, trialsDone(s)), 1] },
  { id: 'trial-all', title: 'Trial master', desc: 'Complete every trial.', glyph: '⚔', tier: 'gold', progress: s => [trialsDone(s), TRIALS.length] },
  { id: 'mission-1', title: 'In the field', desc: 'Submit an engineering mission.', glyph: '⚑', tier: 'silver', progress: s => [Math.min(1, Object.keys(s.projects).length), 1] },
  { id: 'warden-1', title: 'Warden-breaker', desc: 'Defeat a warden of the Hall.', glyph: '⛨', tier: 'silver', progress: s => [Math.min(1, wardens(s)), 1] },
  { id: 'warden-all', title: 'Master of the Hall', desc: 'Defeat all eleven wardens.', glyph: '⛨', tier: 'arc', progress: s => [wardens(s), WARDENS.length] },
  ...SCHOOLS.map((sc): Badge => ({
    id: `school-${sc.id}`, title: `Graduate of School ${sc.numeral}`, desc: `Master every lesson in ${sc.title}.`, glyph: sc.numeral, tier: 'gold',
    progress: s => { const ls = lessonsOf(sc.id); return [ls.filter(l => isMastered(s, l.id)).length, ls.length] },
  })),
  { id: 'epilogue', title: 'The lightning-callers', desc: 'Finish the Journey: learn who built the stone.', glyph: '◉', tier: 'arc', progress: s => [story(s, 'epilogue'), 1] },
]

export const earned = (s: Store, b: Badge) => { const [a, n] = b.progress(s); return a >= n }
export const earnedIds = (s: Store) => BADGES.filter(b => earned(s, b)).map(b => b.id)
