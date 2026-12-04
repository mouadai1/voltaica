import type { FigureId, SimId, TrialId } from '../registry'
export type { FigureId, SimId, TrialId }

/* ───────────────────────────────────────────────────────────────
   The content model.

   Everything the platform teaches is data. A lesson is an ordered
   list of typed blocks, each tagged with the pedagogy stage it
   serves, so the renderer can label the teaching move being made
   and the dashboard can tell "you have read the intuition but not
   done the mathematics".
   ─────────────────────────────────────────────────────────────── */

/** The ten obligatory teaching moves. Every concept answers these. */
export type Stage =
  | 'history'      // 1. When, where, how was this discovered?
  | 'need'         // 2. What problem was humanity trying to solve?
  | 'discovery'    // 3. Who contributed, and what did they find?
  | 'intuition'    // 4. How do I understand it without equations?
  | 'physics'      // 5. What happens at the atomic / physical level?
  | 'principles'   // 6. What scientific laws govern it?
  | 'mathematics'  // 7. How do we describe and calculate it?
  | 'applications' // 8. Where and why is it used in real life?
  | 'engineering'  // 9. How do engineers design with it?
  | 'limitations'  // 10. What goes wrong, and what are the constraints?

export const STAGES: Stage[] = [
  'history', 'need', 'discovery', 'intuition', 'physics',
  'principles', 'mathematics', 'applications', 'engineering', 'limitations',
]

export const STAGE_META: Record<Stage, { label: string; question: string; tone: string }> = {
  history:      { label: 'Historical context', question: 'When, where and how was this discovered?', tone: 'var(--ember)' },
  need:         { label: 'The need',           question: 'What problem was humanity trying to solve?', tone: 'var(--ember)' },
  discovery:    { label: 'The discovery',      question: 'Who contributed, and what did they discover?', tone: 'var(--ember)' },
  intuition:    { label: 'The intuition',      question: 'How can I understand this without equations?', tone: 'var(--cyan)' },
  physics:      { label: 'The physics',        question: 'What is happening at the atomic and physical level?', tone: 'var(--arc)' },
  principles:   { label: 'The principles',     question: 'What scientific laws govern it?', tone: 'var(--arc)' },
  mathematics:  { label: 'The mathematics',    question: 'How do we describe and calculate it?', tone: 'var(--plasma)' },
  applications: { label: 'The applications',   question: 'Where and why is this used in real life?', tone: 'var(--flux)' },
  engineering:  { label: 'The engineering',    question: 'How do engineers design systems with this?', tone: 'var(--flux)' },
  limitations:  { label: 'The limitations',    question: 'What can go wrong, and what constrains us?', tone: 'var(--fault)' },
}


export type Tone = 'intuition' | 'limit' | 'history' | 'warning' | 'rigour' | 'units'

/** A symbol appearing in an equation: name, meaning, SI unit. */
export interface Symbol_ { sym: string; desc: string; unit?: string }

export type Block =
  /** Running prose. Supports $inline$ and $$display$$ math, **bold**,
   *  *italic*, `code`, and [[lesson-id|link text]] cross-references. */
  | { kind: 'prose'; text: string }
  /** A displayed equation that is never allowed to appear bare: it
   *  carries its physical meaning and the units of every symbol. */
  | { kind: 'equation'; tex: string; name?: string; meaning: string; symbols?: Symbol_[] }
  /** A step-by-step derivation. Each step states *why* the move is legal. */
  | { kind: 'derivation'; title?: string; steps: { tex: string; why: string }[]; result?: string }
  /** A worked numerical example with full reasoning, not just an answer. */
  | { kind: 'example'; title: string; given: string; find: string; steps: { text: string; tex?: string }[]; answer: string; check?: string }
  /** An interactive simulation embedded at the point of need. */
  | { kind: 'sim'; sim: SimId; title: string; caption?: string; task?: string }
  /** A short aside. `tone` drives colour and icon. */
  | { kind: 'callout'; tone: Tone; title?: string; text: string }
  /** A small data table (component ratings, material properties…). */
  | { kind: 'table'; caption?: string; head: string[]; rows: string[][] }
  /** A labelled figure drawn in SVG by a registered figure component. */
  | { kind: 'figure'; figure: FigureId; caption: string }
  /** In-world narration: the voice that carries the campaign between lessons. */
  | { kind: 'story'; text: string; voice?: string }
  /** A playable challenge that uses what the lesson just taught. */
  | { kind: 'trial'; trial: TrialId; note?: string }

/** A section groups blocks under one pedagogy stage. */
export interface Section { stage: Stage; title?: string; blocks: Block[] }

export interface Choice { text: string; correct?: boolean; why: string }

export interface Question {
  id: string
  prompt: string
  /** 'mcq' = one correct choice. 'numeric' = enter a value with tolerance. */
  type: 'mcq' | 'numeric'
  choices?: Choice[]
  answer?: number
  unit?: string
  tolerance?: number   // fractional, e.g. 0.02 → ±2 %
  solution: string     // full reasoning, shown after answering
  hint?: string
}

export interface Problem {
  id: string
  level: 1 | 2 | 3            // 1 drill · 2 engineering · 3 challenge
  statement: string
  solution: string            // detailed reasoning, LaTeX allowed
  answer?: string
}

export type LessonStatus = 'complete' | 'draft' | 'planned'

export interface Lesson {
  id: string
  title: string
  school: SchoolId
  /** Order within the school. */
  order: number
  /** Lesson ids that must be mastered first. Drives the knowledge tree. */
  prereqs: string[]
  /** One-sentence statement of what the lesson delivers. */
  summary: string
  /** Minutes of focused work, honestly estimated. */
  minutes: number
  xp: number
  tags: string[]
  /** Maths this lesson assumes, by id in the mathematics track. */
  maths?: string[]
  status: LessonStatus
  sections?: Section[]
  quiz?: Question[]
  problems?: Problem[]
  /** Year or range the idea belongs to, for the historical timeline. */
  era?: string
  /** One or two lines of in-world framing shown before the lesson opens. */
  story?: string
  /* ── From the build-time manifest, available without loading the body ── */
  /** The pedagogy stage of each section, in order. */
  stages?: Stage[]
  quizCount?: number
  problemCount?: number
  /** Quiz prompts only, for the daily challenge on the dashboard. */
  prompts?: string[]
}

export type SchoolId =
  | 'origins' | 'physics' | 'circuits' | 'em' | 'machines' | 'electronics'
  | 'power-electronics' | 'power-systems' | 'renewables' | 'advanced'
  | 'power-quality'

export interface School {
  id: SchoolId
  numeral: string
  title: string
  subtitle: string
  description: string
  colour: string
  icon: string
  /** Schools that should be substantially done first. */
  after: SchoolId[]
  /** Chapter opening: the campaign framing for this school. */
  prologue?: string
  /** What you are able to do once the chapter is finished. */
  charge?: string
}

export interface Rank {
  level: number
  title: string
  xp: number
  /** What this rank certifies you can actually do. */
  claim: string
}

export interface TimelineEntry {
  year: string
  sortYear: number
  title: string
  who: string
  what: string
  consequence: string
  lesson?: string
}

/** What the build-time manifest records for each written lesson, so the
 *  catalogue, unlock logic and dashboard work without loading any body. */
export interface ManifestEntry {
  stages: Stage[]
  quizCount: number
  problemCount: number
  prompts: string[]
  story?: string
  title?: string
  summary?: string
  minutes?: number
  tags?: string[]
  era?: string
}
