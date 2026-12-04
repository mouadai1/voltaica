import type { Lesson } from '../types'

/** A written lesson supplies its id plus whichever fields it overrides;
 *  structure, prerequisites and weight are inherited from the catalog. */
export type WrittenLesson = { id: string } & Partial<Omit<Lesson, 'id'>>

/* Add a file here and the lesson goes live \u2014 the catalog already holds
   its place in the knowledge tree. See docs/AUTHORING.md. */

import { org01 } from './org-01'
import { org02 } from './org-02'
import { org03 } from './org-03'
import { org04 } from './org-04'
import { org05 } from './org-05'
import { org06 } from './org-06'
import { org07 } from './org-07'
import { org08 } from './org-08'
import { phys04 } from './phys-04'
import { circ01 } from './circ-01'
import { circ09 } from './circ-09'
import { em04 } from './em-04'

export const WRITTEN: WrittenLesson[] = [
  org01, org02, org03, org04, org05, org06, org07, org08,
  phys04, circ01, circ09, em04,
]
