/* ───────────────────────────────────────────────────────────────
   Content build.

   Runs before every dev and production build. It:
     1. validates the catalogue and every written lesson, failing the
        build on anything a reader would trip over;
     2. writes src/curriculum/manifest.generated.ts, the small eager
        index the app uses so lesson bodies can load on demand;
     3. writes docs/CURRICULUM.md from the same data.
   ─────────────────────────────────────────────────────────────── */
import { mkdirSync, writeFileSync } from 'node:fs'
import katex from 'katex'
import { CATALOG } from '../src/curriculum/catalog'
import { SCHOOLS } from '../src/curriculum/schools'
import { RANKS } from '../src/curriculum/ranks'
import { MATHS } from '../src/curriculum/maths'
import { PROJECTS } from '../src/curriculum/projects'
import { TIMELINE } from '../src/curriculum/timeline'
import { STAGES } from '../src/curriculum/types'
import type { Block, ManifestEntry, Stage } from '../src/curriculum/types'
import type { WrittenLesson } from '../src/curriculum/lessons/index'
import { KATEX_MACROS, MATH_TOKEN } from '../src/lib/katexMacros'

interface Loaded { file: string; mod: Record<string, unknown> }

const errors: string[] = []
const warnings: string[] = []
const err = (where: string, msg: string) => errors.push(`  ✕ ${where}: ${msg}`)
const warn = (where: string, msg: string) => warnings.push(`  ! ${where}: ${msg}`)

const IDS = new Set(CATALOG.map(l => l.id))

// ── text checks: maths that will not render, links that go nowhere ──
function checkTex(where: string, tex: string, display: boolean) {
  try {
    katex.renderToString(tex, { displayMode: display, throwOnError: true, strict: 'ignore', macros: { ...KATEX_MACROS } })
  } catch (e) {
    err(where, `LaTeX will not render — ${(e as Error).message.split('\n')[0]} in "${tex.slice(0, 60)}"`)
  }
}

function checkText(where: string, text: string | undefined) {
  if (!text) return
  for (const m of text.matchAll(/\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g)) {
    if (!IDS.has(m[1].trim())) err(where, `cross-reference to unknown lesson "${m[1]}"`)
  }
  const stripped = text.replace(MATH_TOKEN, tok => {
    const display = tok.startsWith('$$')
    checkTex(where, display ? tok.slice(2, -2) : tok.slice(1, -1), display)
    return ''
  })
  if (stripped.includes('$')) err(where, 'unmatched $ — some text will render as raw LaTeX')
}

function checkBlock(where: string, b: Block) {
  switch (b.kind) {
    case 'prose': if (!b.text.trim()) err(where, 'empty prose'); checkText(where, b.text); break
    case 'equation':
      checkTex(where, b.tex, true)
      if (!b.meaning?.trim()) err(where, 'equation without its physical meaning')
      checkText(where, b.meaning)
      for (const s of b.symbols ?? []) checkTex(`${where} symbol`, s.sym, false)
      break
    case 'derivation':
      if (!b.steps.length) err(where, 'derivation with no steps')
      b.steps.forEach((s, i) => {
        checkTex(`${where} step ${i + 1}`, s.tex, true)
        if (!s.why?.trim()) err(`${where} step ${i + 1}`, 'derivation step without a reason')
        checkText(`${where} step ${i + 1}`, s.why)
      })
      checkText(where, b.result)
      break
    case 'example':
      checkText(where, b.given); checkText(where, b.find); checkText(where, b.answer); checkText(where, b.check)
      b.steps.forEach((s, i) => { checkText(`${where} step ${i + 1}`, s.text); if (s.tex) checkTex(`${where} step ${i + 1}`, s.tex, true) })
      if (!b.answer?.trim()) err(where, 'worked example without an answer')
      break
    case 'callout': checkText(where, b.text); break
    case 'table':
      b.rows.forEach((r, i) => { if (r.length !== b.head.length) err(where, `table row ${i + 1} has ${r.length} cells, header has ${b.head.length}`); r.forEach(c => checkText(where, c)) })
      break
    case 'story': checkText(where, b.text); break
    case 'sim': case 'figure': case 'trial': break   // ids are enforced by the type system
  }
}

function checkCatalog() {
  const seen = new Set<string>()
  for (const l of CATALOG) {
    if (seen.has(l.id)) err(l.id, 'duplicate lesson id'); seen.add(l.id)
    if (!SCHOOLS.some(s => s.id === l.school)) err(l.id, `unknown school "${l.school}"`)
    for (const p of l.prereqs) if (!IDS.has(p)) err(l.id, `prerequisite "${p}" does not exist`)
    for (const m of l.maths ?? []) if (!MATHS.some(x => x.id === m)) err(l.id, `maths topic "${m}" does not exist`)
  }
  // cycles in the prerequisite graph would make lessons permanently unreachable
  const state = new Map<string, 0 | 1 | 2>()
  const byId = new Map(CATALOG.map(l => [l.id, l]))
  const visit = (id: string, path: string[]): void => {
    const s = state.get(id)
    if (s === 2) return
    if (s === 1) { err(id, `prerequisite cycle: ${[...path, id].join(' → ')}`); return }
    state.set(id, 1)
    for (const p of byId.get(id)?.prereqs ?? []) visit(p, [...path, id])
    state.set(id, 2)
  }
  for (const l of CATALOG) visit(l.id, [])
  for (const m of MATHS) if (!IDS.has(m.neededFor)) err(m.id, `neededFor "${m.neededFor}" does not exist`)
  for (const t of TIMELINE) if (t.lesson && !IDS.has(t.lesson)) err(`timeline ${t.year}`, `lesson "${t.lesson}" does not exist`)
}

function checkLesson(file: string, w: WrittenLesson): ManifestEntry | null {
  const where = w.id
  if (w.id !== file) err(file, `file name does not match lesson id "${w.id}"`)
  const known = IDS.has(w.id)
  if (!known) err(where, 'no catalogue entry for this lesson')
  const sections = w.sections ?? []
  if (!sections.length) { err(where, 'no sections'); return null }

  const stages = sections.map(s => s.stage)
  for (const st of stages) if (!STAGES.includes(st)) err(where, `unknown stage "${st}"`)
  for (const st of STAGES) if (!stages.includes(st)) err(where, `missing the "${st}" stage — every lesson answers all ten questions`)
  for (let i = 1; i < stages.length; i++) {
    if (STAGES.indexOf(stages[i]) < STAGES.indexOf(stages[i - 1])) err(where, `stage "${stages[i]}" appears after "${stages[i - 1]}" — stages must run in order`)
  }
  sections.forEach((sec, si) => sec.blocks.forEach((b, bi) => checkBlock(`${where} §${si + 1}.${bi + 1}`, b)))
  checkText(`${where} story`, w.story)

  const quiz = w.quiz ?? []
  if (quiz.length < 3) err(where, `only ${quiz.length} check questions — mastery needs a real test`)
  else if (quiz.length !== 5) warn(where, `${quiz.length} check questions (house style is 5)`)
  const qids = new Set<string>()
  quiz.forEach(q => {
    const qw = `${where} ${q.id}`
    if (qids.has(q.id)) err(qw, 'duplicate question id'); qids.add(q.id)
    checkText(qw, q.prompt); checkText(qw, q.solution); checkText(qw, q.hint)
    if (!q.solution?.trim()) err(qw, 'no worked solution')
    if (q.type === 'mcq') {
      const c = q.choices ?? []
      if (c.length < 2) err(qw, 'fewer than two choices')
      const correct = c.filter(x => x.correct).length
      if (correct !== 1) err(qw, `${correct} correct choices — exactly one is required`)
      c.forEach((x, i) => { checkText(`${qw} choice ${i + 1}`, x.text); if (!x.why?.trim()) err(`${qw} choice ${i + 1}`, 'distractor without an explanation'); checkText(`${qw} choice ${i + 1}`, x.why) })
    } else {
      if (typeof q.answer !== 'number' || !isFinite(q.answer)) err(qw, 'numeric question without a numeric answer')
      if (!q.unit) warn(qw, 'numeric question without a unit')
      if (q.tolerance !== undefined && (q.tolerance <= 0 || q.tolerance > 0.2)) warn(qw, `tolerance ${q.tolerance} looks wrong`)
    }
  })

  const problems = w.problems ?? []
  const pids = new Set<string>()
  problems.forEach(p => {
    const pw = `${where} ${p.id}`
    if (pids.has(p.id)) err(pw, 'duplicate problem id'); pids.add(p.id)
    if (![1, 2, 3].includes(p.level)) err(pw, `level ${p.level} is not 1, 2 or 3`)
    if (!p.solution?.trim()) err(pw, 'no worked solution')
    checkText(pw, p.statement); checkText(pw, p.solution); checkText(pw, p.answer)
  })
  if (problems.length && ![1, 2, 3].every(l => problems.some(p => p.level === l))) warn(where, 'problem set does not cover all three levels')

  if (!known) return null
  const entry: ManifestEntry = {
    stages: stages as Stage[],
    quizCount: quiz.length,
    problemCount: problems.length,
    prompts: quiz.map(q => q.prompt),
  }
  for (const k of ['story', 'title', 'summary', 'minutes', 'tags', 'era'] as const) {
    if (w[k] !== undefined) (entry as unknown as Record<string, unknown>)[k] = w[k]
  }
  return entry
}

function writeManifest(manifest: Record<string, ManifestEntry>) {
  const body = JSON.stringify(manifest, null, 1)
  writeFileSync('src/curriculum/manifest.generated.ts',
`/* Generated by scripts/content.ts — do not edit. Regenerated on every
   dev and build run from the lesson files themselves. */
import type { ManifestEntry } from './types'

export const MANIFEST: Record<string, ManifestEntry> = ${body}
`)
}

function writeDocs(written: Set<string>) {
  const L: string[] = []
  const p = (s = '') => L.push(s)
  const total = CATALOG.length
  p('# Curriculum'); p()
  p('> Generated from `src/curriculum/` by `npm run content`. Do not edit by hand.'); p()
  p(`**${total} lessons** across **${SCHOOLS.length} schools** — **${written.size} written in full**, `
    + `**${PROJECTS.length} engineering missions**, **${MATHS.length} mathematics topics**, **${TIMELINE.length} historical milestones**.`); p()
  p('## Progression ranks'); p()
  p('| Rank | Title | XP | Certifies that you can |'); p('|---:|---|---:|---|')
  for (const r of RANKS) p(`| ${r.level} | ${r.title} | ${r.xp.toLocaleString()} | ${r.claim} |`)
  p(); p('## Schools'); p()
  for (const s of SCHOOLS) {
    const ls = CATALOG.filter(l => l.school === s.id).sort((a, b) => a.order - b.order)
    const done = ls.filter(l => written.has(l.id)).length
    p(`### School ${s.numeral} — ${s.title}`); p()
    p(`*${s.subtitle}* · ${ls.length} lessons, ${done} written · ~${Math.round(ls.reduce((a, l) => a + l.minutes, 0) / 60)} h`); p()
    p(s.description); p()
    p('| # | | Lesson | Prerequisites | Min |'); p('|---:|:-:|---|---|---:|')
    for (const l of ls) p(`| ${l.order} | ${written.has(l.id) ? '✅' : '·'} | **${l.title}** — ${l.summary} | ${l.prereqs.join(', ') || '—'} | ${l.minutes} |`)
    p()
    const proj = PROJECTS.find(x => x.school === s.id)
    if (proj) { p(`**Mission — ${proj.title}** (${proj.xp} XP). ${proj.brief}`); p() }
  }
  p('## Mathematics track'); p()
  p('| # | Topic | First needed in | Because |'); p('|---:|---|---|---|')
  MATHS.forEach((m, i) => p(`| ${i + 1} | ${m.title} | ${CATALOG.find(x => x.id === m.neededFor)?.title ?? m.neededFor} | ${m.because} |`))
  p(); p('## Historical spine'); p()
  p('| Year | Milestone | Who |'); p('|---|---|---|')
  for (const t of TIMELINE) p(`| ${t.year} | ${t.title} | ${t.who} |`)
  p()
  writeFileSync('docs/CURRICULUM.md', L.join('\n'))
}

/* The Codex index: every section of every written lesson as plain-ish text
   (math kept as $…$), for the offline "Ask the Instructor" search and as
   grounding for model answers. Served as a static file, fetched on demand. */
interface CodexEntry { id: string; title: string; school: string; stage: string; head: string; text: string }
function blockText(b: Block): string {
  switch (b.kind) {
    case 'prose': case 'story': return b.text
    case 'callout': return `${b.title ?? ''} ${b.text}`
    case 'equation': return `${b.name ?? ''}: $${b.tex}$. ${b.meaning} ${(b.symbols ?? []).map(s => `$${s.sym}$ ${s.desc}${s.unit ? ` [${s.unit}]` : ''}`).join('; ')}`
    case 'derivation': return `${b.title ?? ''} ${b.steps.map(s => `$${s.tex}$ ${s.why}`).join(' ')} ${b.result ?? ''}`
    case 'example': return `Worked example: ${b.title}. Given ${b.given}. Find ${b.find}. ${b.steps.map(s => s.text + (s.tex ? ` $${s.tex}$` : '')).join(' ')} Answer: ${b.answer}`
    case 'table': return `${b.caption ?? ''} ${b.head.join(' | ')} ${b.rows.map(r => r.join(' | ')).join('; ')}`
    case 'sim': return `Simulation: ${b.title}. ${b.caption ?? ''} ${b.task ?? ''}`
    case 'figure': return b.caption
    default: return ''
  }
}
function writeCodex(lessons: WrittenLesson[]) {
  const out: CodexEntry[] = []
  for (const w of lessons) {
    const cat = CATALOG.find(c => c.id === w.id)
    for (const sec of w.sections ?? []) {
      const text = sec.blocks.map(blockText).filter(Boolean).join('\n').replace(/[ \t]+/g, ' ').trim()
      if (text) out.push({ id: w.id, title: w.title ?? cat?.title ?? w.id, school: cat?.school ?? '', stage: sec.stage, head: (sec as { title?: string }).title ?? '', text })
    }
  }
  mkdirSync('public', { recursive: true })
  writeFileSync('public/codex.json', JSON.stringify(out))
}

export async function run(loaded: Loaded[]) {
  checkCatalog()
  const manifest: Record<string, ManifestEntry> = {}
  const all: WrittenLesson[] = []
  for (const { file, mod } of loaded) {
    const w = Object.values(mod).find(
      (v): v is WrittenLesson => !!v && typeof v === 'object' && typeof (v as { id?: unknown }).id === 'string')
    if (!w) { err(file, 'file exports no lesson object'); continue }
    all.push(w)
    const entry = checkLesson(file, w)
    if (entry) manifest[w.id] = entry
  }
  writeManifest(manifest)
  writeCodex(all)
  writeDocs(new Set(Object.keys(manifest)))

  const n = Object.keys(manifest).length
  if (warnings.length) console.log(`content: ${warnings.length} warning(s)\n${warnings.join('\n')}`)
  if (errors.length) {
    console.error(`content: ${errors.length} error(s) in ${n} lessons\n${errors.join('\n')}`)
    process.exitCode = 1
  } else {
    console.log(`content: ${n} of ${CATALOG.length} lessons written, all checks passed`)
  }
}
