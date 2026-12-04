import type { Lesson } from '../types'

/** A written lesson supplies its id plus whichever fields it overrides;
 *  structure, prerequisites and weight are inherited from the catalog. */
export type WrittenLesson = { id: string } & Partial<Omit<Lesson, 'id'>>

/* Add a file here and the lesson goes live — the catalog already holds
   its place in the knowledge tree. See docs/AUTHORING.md. */

import { org05 } from './org-05'
import { phys04 } from './phys-04'
import { circ01 } from './circ-01'
import { circ09 } from './circ-09'
import { em04 } from './em-04'

export const WRITTEN: WrittenLesson[] = [org05, phys04, circ01, circ09, em04]
