import type { Lesson, SchoolId } from '../curriculum/types'
import { LESSONS, loadLesson } from '../curriculum'
import { SCHOOLS } from '../curriculum/schools'
import type { Beat } from './types'
import { chapterBeats } from './adapter'
import { OVERLAYS } from './overlays'
import { PROLOGUE } from './chapters/prologue'
import { EPILOGUE } from './chapters/epilogue'

export interface ChapterRef {
  id: string
  title: string
  act: string
  school?: SchoolId
  /** Lesson id for lesson chapters. */
  lesson?: string
  opensSchool?: boolean
}

const written = [...LESSONS]
  .filter(l => l.status === 'complete')
  .sort((a, b) => SCHOOLS.findIndex(s => s.id === a.school) - SCHOOLS.findIndex(s => s.id === b.school) || a.order - b.order)

export const CHAPTERS: ChapterRef[] = [
  { id: 'prologue', title: 'The Hall of Currents', act: 'Prologue' },
  ...written.map((l, i) => {
    const s = SCHOOLS.find(x => x.id === l.school)!
    return {
      id: l.id, title: l.title, act: `School ${s.numeral} · ${s.title}`, school: l.school, lesson: l.id,
      opensSchool: i === 0 || written[i - 1].school !== l.school,
    }
  }),
  // The final act, once every school is written.
  ...(written.some(l => l.id === 'pq-10') ? [{ id: 'epilogue', title: 'The Lightning-Callers', act: 'Epilogue' }] : []),
]

export const CHAPTER_BY_ID = Object.fromEntries(CHAPTERS.map(c => [c.id, c])) as Record<string, ChapterRef>

export async function buildChapter(id: string): Promise<{ beats: Beat[]; lesson?: Lesson }> {
  const ref = CHAPTER_BY_ID[id]
  if (id === 'epilogue') return { beats: EPILOGUE }
  if (!ref?.lesson) return { beats: PROLOGUE }
  const lesson = await loadLesson(ref.lesson)
  return { beats: chapterBeats(lesson, OVERLAYS[lesson.id], !!ref.opensSchool), lesson }
}

export function nextChapter(id: string): ChapterRef | undefined {
  const i = CHAPTERS.findIndex(c => c.id === id)
  return i >= 0 ? CHAPTERS[i + 1] : undefined
}
