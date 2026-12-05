import type { Block, Question, Stage } from '../curriculum/types'

/* The Journey: the curriculum told as one long story, narrated by an
   unnamed instructor. Every written lesson becomes a chapter that walks the
   same ten stages, in the same order, as dialogue the player advances
   through. Each chapter ends in a breakthrough: the lesson's check, posed by
   the instructor. Hand-written scenes and transitions are layered on top. */

export type Speaker = 'narrator' | 'mentor' | 'you' | 'figure'

/** Conditions: "trust>=3", "flag:asked-who", "!flag:x", "done:pq-10", "world:grid:lit" (a valley flag), joined with "&". */
export type Cond = string

export interface Line { who: Speaker; text: string; when?: Cond; /** For figures in a memory. */ name?: string }

export interface Option {
  text: string
  reply?: Line[]
  trust?: number
  set?: string
}

export type Beat =
  | ({ kind: 'line' } & Line)
  | { kind: 'scene'; title: string; sub?: string; act?: string }
  | { kind: 'stage'; stage: Stage; index: number; title?: string }
  | { kind: 'block'; block: Block }
  | { kind: 'talk'; id: string; prompt?: string; options: Option[] }
  | { kind: 'breakthrough' }
  | { kind: 'question'; q: Question; n: number; of: number }
  | { kind: 'name' }

export interface Overlay {
  /** Spoken before the lesson’s opening story line. */
  intro?: Line[]
  /** Extra lines at the start of a stage, after the stage card. */
  stage?: Partial<Record<Stage, Line[]>>
  /** Optional choice offered at the start of a stage. */
  ask?: Partial<Record<Stage, { prompt?: string; options: Option[] }>>
  /** Spoken after the breakthrough, leading to the next chapter. */
  outro?: Line[]
}
