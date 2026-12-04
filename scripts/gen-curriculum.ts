/* Generates docs/CURRICULUM.md from the curriculum data, so the
   document can never drift from the code. Run: npm run docs */
import { writeFileSync } from 'node:fs'
import { CATALOG } from '../src/curriculum/catalog'
import { SCHOOLS } from '../src/curriculum/schools'
import { RANKS } from '../src/curriculum/ranks'
import { MATHS } from '../src/curriculum/maths'
import { PROJECTS } from '../src/curriculum/projects'
import { TIMELINE } from '../src/curriculum/timeline'

const L: string[] = []
const p = (s = '') => L.push(s)

p('# Curriculum')
p()
p('> Generated from `src/curriculum/`. Do not edit by hand — run `npm run docs`.')
p()
p(`**${CATALOG.length} lessons** across **${SCHOOLS.length} schools**, `
  + `**${PROJECTS.length} engineering missions**, `
  + `**${MATHS.length} mathematics topics**, `
  + `**${TIMELINE.length} historical milestones**.`)
p()
p('## Progression ranks')
p()
p('| Rank | Title | XP | Certifies that you can |')
p('|---:|---|---:|---|')
for (const r of RANKS) p(`| ${r.level} | ${r.title} | ${r.xp.toLocaleString()} | ${r.claim} |`)
p()
p('Ranks are earned from demonstrated work only: passed checks, solved problems and completed missions. Reading a lesson in full earns 15 % of its value, once.')
p()
p('## Schools')
p()
for (const s of SCHOOLS) {
  const ls = CATALOG.filter(l => l.school === s.id).sort((a, b) => a.order - b.order)
  const mins = ls.reduce((a, l) => a + l.minutes, 0)
  p(`### School ${s.numeral} — ${s.title}`)
  p()
  p(`*${s.subtitle}* · ${ls.length} lessons · ~${Math.round(mins / 60)} h`)
  p()
  p(s.description)
  p()
  if (s.after.length) p(`Follows: ${s.after.map(a => SCHOOLS.find(x => x.id === a)!.title).join(', ')}.`)
  p()
  p('| # | Lesson | Prerequisites | Min | Era |')
  p('|---:|---|---|---:|---|')
  for (const l of ls) {
    const pre = l.prereqs.length ? l.prereqs.join(', ') : '—'
    p(`| ${l.order} | **${l.title}** — ${l.summary} | ${pre} | ${l.minutes} | ${l.era ?? ''} |`)
  }
  p()
  const proj = PROJECTS.find(x => x.school === s.id)
  if (proj) {
    p(`**Mission — ${proj.title}** (${proj.xp} XP). ${proj.brief}`)
    p()
  }
}
p('## Mathematics track')
p()
p('Each tool is introduced at the moment an electrical problem makes it unavoidable.')
p()
p('| # | Topic | First needed in | Because |')
p('|---:|---|---|---|')
MATHS.forEach((m, i) => {
  const l = CATALOG.find(x => x.id === m.neededFor)
  p(`| ${i + 1} | ${m.title} | ${l?.title ?? m.neededFor} | ${m.because} |`)
})
p()
p('## Historical spine')
p()
p('| Year | Milestone | Who |')
p('|---|---|---|')
for (const t of TIMELINE) p(`| ${t.year} | ${t.title} | ${t.who} |`)
p()

writeFileSync('docs/CURRICULUM.md', L.join('\n'))
console.log(`docs/CURRICULUM.md written — ${CATALOG.length} lessons`)
