import type { Lesson, SchoolId } from './types'
import type { WrittenLesson } from './lessons'
import { CATALOG } from './catalog'
import { WRITTEN } from './lessons'

export * from './types'
export { SCHOOLS, SCHOOL_BY_ID } from './schools'
export { RANKS, rankFor } from './ranks'
export { TIMELINE } from './timeline'
export { MATHS } from './maths'
export { PROJECTS } from './projects'

/** Written content merged over the structural map. A lesson file only
 *  needs to supply the fields it overrides; everything else is inherited
 *  from the catalog entry, so the two can be maintained independently. */
function merge(): Lesson[] {
  const written = new Map<string, WrittenLesson>(WRITTEN.map(l => [l.id, l]))
  const unknown = [...written.keys()].filter(id => !CATALOG.some(c => c.id === id))
  if (unknown.length && import.meta.env.DEV) {
    console.warn('[curriculum] written lessons with no catalog entry:', unknown)
  }
  return CATALOG.map(stub => {
    const w = written.get(stub.id)
    if (!w) return stub
    const sections = w.sections ?? stub.sections
    const status: Lesson['status'] =
      sections && sections.length ? (w.status ?? 'complete') : 'draft'
    return { ...stub, ...w, status } as Lesson
  })
}

export const LESSONS: Lesson[] = merge()
export const LESSON_BY_ID: Record<string, Lesson> =
  Object.fromEntries(LESSONS.map(l => [l.id, l]))

export function lessonsOf(school: SchoolId): Lesson[] {
  return LESSONS.filter(l => l.school === school).sort((a, b) => a.order - b.order)
}

/** Lessons that list `id` as a prerequisite. */
export function dependentsOf(id: string): Lesson[] {
  return LESSONS.filter(l => l.prereqs.includes(id))
}

/** Depth-first prerequisite closure, ordered so prerequisites come first. */
export function prereqChain(id: string): string[] {
  const seen = new Set<string>()
  const out: string[] = []
  const walk = (n: string) => {
    if (seen.has(n)) return
    seen.add(n)
    for (const p of LESSON_BY_ID[n]?.prereqs ?? []) walk(p)
    out.push(n)
  }
  walk(id)
  return out.slice(0, -1)
}

export const TOTAL_XP = LESSONS.reduce((s, l) => s + l.xp, 0)
export const WRITTEN_COUNT = LESSONS.filter(l => l.status === 'complete').length

/** Free-text search across titles, summaries and tags. */
export function searchLessons(q: string): Lesson[] {
  const t = q.trim().toLowerCase()
  if (!t) return []
  const score = (l: Lesson) => {
    const title = l.title.toLowerCase()
    if (title === t) return 100
    if (title.startsWith(t)) return 60
    if (title.includes(t)) return 40
    if (l.tags.some(g => g.toLowerCase().includes(t))) return 25
    if (l.summary.toLowerCase().includes(t)) return 12
    if (l.id.includes(t)) return 8
    return 0
  }
  return LESSONS.map(l => ({ l, s: score(l) }))
    .filter(x => x.s > 0)
    .sort((a, b) => b.s - a.s || a.l.title.localeCompare(b.l.title))
    .map(x => x.l)
    .slice(0, 24)
}
