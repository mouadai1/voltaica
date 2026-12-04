import type { Lesson } from '../types'

/** A written lesson supplies its id plus whichever fields it overrides;
 *  structure, prerequisites and weight are inherited from the catalog. */
export type WrittenLesson = { id: string } & Partial<Omit<Lesson, 'id'>>

/* Every lesson file is its own chunk, loaded only when opened. Adding a
   lesson needs no registration here: drop the file in this folder and the
   content build picks it up, validates it and lists it in the manifest. */
const MODULES = import.meta.glob<Record<string, unknown>>('./*-*.ts')

export async function loadWritten(id: string): Promise<WrittenLesson | undefined> {
  const load = MODULES[`./${id}.ts`]
  if (!load) return undefined
  const mod = await load()
  return Object.values(mod).find(
    (v): v is WrittenLesson => !!v && typeof v === 'object' && (v as { id?: unknown }).id === id,
  )
}
