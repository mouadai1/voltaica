import { MEMORIES } from './memories'
import type { Lesson, Stage } from '../curriculum/types'
import { SCHOOL_BY_ID } from '../curriculum'
import type { Beat, Line, Overlay } from './types'

/* Turns a written lesson into a chapter of the Journey. The lesson's ten
   stages stay exactly in order; the instructor speaks the prose, and every
   equation, derivation, worked example, instrument and trial appears in the
   scene where it belongs. The chapter closes with a breakthrough: the
   lesson's own check, posed in person. */

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']
export const roman = (i: number) => ROMAN[i] ?? String(i + 1)

const STAGE_LINES: Record<Stage, string[]> = {
  history: [
    'Come. The year matters here, and so do the people in it.',
    'Before the law, the people. Before the people, the problem. Let me show you where this began.',
    'Stand here with me. Watch what they could see, and what they could not.',
  ],
  need: [
    'Why did anyone care? Nobody searches this hard for something they do not need.',
    'Every discovery answers a question someone was desperate to ask. Here is theirs.',
    'Ask yourself what was broken. A discovery is only as large as the problem it solved.',
  ],
  discovery: [
    'Now watch how they found it. Not the answer — the path to it.',
    'This is the moment the world changed its mind. Pay attention to who was wrong, and how.',
    'They did not know what they were looking for. Watch them find it anyway.',
  ],
  intuition: [
    'Put the equations away. Feel it first.',
    'Picture it before you calculate it. A law you cannot picture, you cannot trust.',
    'Use your hands and your eyes. The symbols come later.',
  ],
  physics: [
    'Now look closer. What is actually happening, down at the level of charges and fields?',
    'Beneath the picture, the mechanism. This is where most people stop looking. Do not.',
    'Go inside the material with me.',
  ],
  principles: [
    'Now the law, stated plainly. Every symbol will mean something, or I will not write it.',
    'Here is what they wrote down. Read it as a sentence, not as a spell.',
    'The principle, at last. Notice how little of it there is, and how much it carries.',
  ],
  mathematics: [
    'Numbers now. An engineer who cannot put a number on it does not understand it yet.',
    'Calculate with me. Slowly. Units on every line.',
    'Here is where understanding becomes prediction.',
  ],
  applications: [
    'And then the world used it. Look where.',
    'What did they build with it? More than you think.',
    'Look around you. You have been surrounded by this all your life.',
  ],
  engineering: [
    'This is where your trade begins: sizing it, rating it, making it survive.',
    'Theory is cheap. Here is what it costs to build, and what breaks first.',
    'Now as an engineer, {name}. Not what is true — what works, and with what margin.',
  ],
  limitations: [
    'Last, and most important: where it stops being true.',
    'Every law has an edge. Know where it is, or it will find you.',
    'Here is what this cannot do. Remember it longer than the rest.',
  ],
}

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7)

/** Prose becomes spoken lines, one paragraph at a time. Lists stay whole. */
function speak(text: string): Line[] {
  return text.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean).map(p => ({ who: 'mentor' as const, text: p }))
}

export function chapterBeats(l: Lesson, ov: Overlay | undefined, opensSchool: boolean): Beat[] {
  const beats: Beat[] = []
  const school = SCHOOL_BY_ID[l.school]

  if (opensSchool) {
    beats.push({ kind: 'scene', act: `School ${school.numeral}`, title: school.title, sub: school.subtitle })
    if (school.prologue) beats.push({ kind: 'line', who: 'narrator', text: school.prologue })
    if (school.charge) beats.push({ kind: 'line', who: 'mentor', text: `By the end of this road you will be able to do one thing you cannot do now. ${school.charge}` })
  }

  beats.push({ kind: 'scene', title: l.title, sub: l.era })
  for (const line of ov?.intro ?? []) beats.push({ kind: 'line', ...line })
  if (l.story) beats.push({ kind: 'line', who: 'narrator', text: l.story })

  const h = hash(l.id)
  ;(l.sections ?? []).forEach((sec, i) => {
    beats.push({ kind: 'stage', stage: sec.stage, index: i, title: sec.title })
    const extra = ov?.stage?.[sec.stage]
    if (extra?.length) extra.forEach(x => beats.push({ kind: 'line', ...x }))
    else {
      const v = STAGE_LINES[sec.stage]
      beats.push({ kind: 'line', who: 'mentor', text: v[Math.abs(h + i) % v.length] })
    }
    const ask = ov?.ask?.[sec.stage]
    if (ask) beats.push({ kind: 'talk', id: `${l.id}-${sec.stage}`, prompt: ask.prompt, options: ask.options })
    const mem = MEMORIES[l.id]
    if (mem && mem.stage === sec.stage) {
      const flag = `mem-${l.id}`
      beats.push({ kind: 'talk', id: `${l.id}-memory`, prompt: `The Instructor holds out a hand. “I can take you there — ${mem.place}. You will see ${mem.who}, and they will not see you.”`, options: [
        { text: '“Take me.”', set: flag, trust: 1 },
        { text: '“Tell me instead.”' },
      ] })
      beats.push({ kind: 'line', who: 'narrator', text: `*The Hall folds away. ${mem.place}.*`, when: `flag:${flag}` })
      for (const x of mem.lines) beats.push({ kind: 'line', ...x, when: `flag:${flag}` })
      beats.push({ kind: 'line', who: 'narrator', text: '*The room thins like smoke, and the Hall of Currents is around you again.*', when: `flag:${flag}` })
    }
    for (const b of sec.blocks) {
      if (b.kind === 'prose') speak(b.text).forEach(x => beats.push({ kind: 'line', ...x }))
      else if (b.kind === 'story') beats.push({ kind: 'line', who: 'narrator', text: b.text })
      else beats.push({ kind: 'block', block: b })
    }
  })

  const qs = l.quiz ?? []
  if (qs.length) {
    beats.push({ kind: 'breakthrough' })
    qs.forEach((q, n) => beats.push({ kind: 'question', q, n, of: qs.length }))
  }
  for (const line of ov?.outro ?? []) beats.push({ kind: 'line', ...line })
  return beats
}
