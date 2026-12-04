import type { Lesson, SchoolId } from './types'
import { CATALOG } from './catalog'
import { MANIFEST } from './manifest.generated'
import { loadWritten } from './lessons'

export * from './types'
export { SCHOOLS, SCHOOL_BY_ID } from './schools'
export { RANKS, rankFor } from './ranks'
export { TIMELINE } from './timeline'
export { MATHS } from './maths'
export { PROJECTS } from './projects'

/* The catalogue is the map; the manifest says which places on it have
   been written, with enough detail (stage list, question count, prompts)
   for unlocking, progress and the dashboard to work without any lesson
   body being loaded. Bodies are fetched on demand by loadLesson(). */

export const LESSONS: Lesson[] = CATALOG.map(stub => {
  const m = MANIFEST[stub.id]
  if (!m) return stub
  return { ...stub, ...m, status: m.stages.length ? 'complete' : 'draft' } as Lesson
})

export const LESSON_BY_ID: Record<string, Lesson> =
  Object.fromEntries(LESSONS.map(l => [l.id, l]))

const cache = new Map<string, Promise<Lesson>>()

/** The full lesson — metadata merged with its sections, quiz and problems. */
export function loadLesson(id: string): Promise<Lesson> {
  const hit = cache.get(id)
  if (hit) return hit
  const meta = LESSON_BY_ID[id]
  const p = (async () => {
    if (!meta) throw new Error(`Unknown lesson "${id}"`)
    if (meta.status !== 'complete') return meta
    const body = await loadWritten(id)
    return { ...meta, ...body, status: meta.status } as Lesson
  })()
  cache.set(id, p)
  p.catch(() => cache.delete(id))   // let a failed network fetch be retried
  return p
}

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
    .sort((a, b) => b.s - a.s || (a.l.status === 'complete' ? -1 : 1) - (b.l.status === 'complete' ? -1 : 1) || a.l.title.localeCompare(b.l.title))
    .map(x => x.l)
    .slice(0, 24)
}
