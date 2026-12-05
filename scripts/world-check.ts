/* Plays the valley thousands of times with random choices and asserts the
   state stays sane: no NaN, bars in range, no negative stock, and the
   player is never stuck with nothing that changes the world. */
import { act, actionsFor, newWorld } from '../src/world/engine'
import { RECIPES, craft, canCraft, EXPERIMENTS, tryExperiment, buildJars, jarPhysics, JAR } from '../src/world/crafting'
import type { World } from '../src/world/types'
import { buildPile, pilePhysics } from '../src/world/crafting'
import { QUESTS, accept, complete, questState } from '../src/world/quests'

let fails = 0
const bad = (m: string) => { fails++; if (fails < 20) console.error('✗ ' + m) }

function check(w: World, ctx: string) {
  for (const k of ['health', 'stamina', 'food'] as const) if (!(w[k] >= 0 && w[k] <= 100)) bad(`${ctx}: ${k}=${w[k]}`)
  if (!(w.hour >= 0 && w.hour < 30) || !Number.isFinite(w.day)) bad(`${ctx}: time ${w.day}/${w.hour}`)
  for (const [k, n] of Object.entries(w.inv)) if (!(Number.isInteger(n) && n! >= 0)) bad(`${ctx}: inv ${k}=${n}`)
  JSON.parse(JSON.stringify(w))
}

const known = ['prologue', 'org-01', 'org-02', 'org-03', 'org-04', 'org-05', 'em-01', 'phys-08']
let rnd = 12345
const r = () => ((rnd = (rnd * 1103515245 + 12345) % 2147483648) / 2147483648)

for (let run = 0; run < 300; run++) {
  let w = newWorld(run + 1)
  for (let step = 0; step < 400; step++) {
    const acts = actionsFor(w).filter(a => a.id !== 'sleep-stone')
    if (!acts.length) { bad(`run ${run} step ${step}: no actions`); break }
    const roll = r()
    let next: World
    if (roll < 0.15) {
      const rc = RECIPES[Math.floor(r() * RECIPES.length)]
      next = craft(w, rc.id, known).w
    } else if (roll < 0.18) {
      const q = QUESTS[Math.floor(r() * QUESTS.length)]
      const st = questState(w, q, known)
      next = st === 'offered' ? accept(w, q.id) : st === 'ready' ? complete(w, q.id).w : w
    } else if (roll < 0.2) {
      next = tryExperiment(w, EXPERIMENTS[Math.floor(r() * EXPERIMENTS.length)].id, known).w
    } else if (roll < 0.3 && w.found.length > 1) {
      next = act(w, 'travel', w.found[Math.floor(r() * w.found.length)]).w
    } else {
      next = act(w, acts[Math.floor(r() * acts.length)].id).w
    }
    check(next, `run ${run} step ${step}`)
    w = next
  }
  // From any end state, sleeping or walking home must be possible.
  const escape = actionsFor(w).some(a => ['sleep', 'camp', 'rest', 'eat'].includes(a.id)) || w.region !== 'village'
  if (!escape) bad(`run ${run}: no way to recover`)
}

// The jar physics against hand-worked numbers.
const p = jarPhysics({ area: 0.05, thick: 3, n: 1 })
const C = 8.854e-12 * 7 * 0.05 / 0.003
if (Math.abs(p.C - C) / C > 1e-9) bad('jar C')
if (Math.abs(p.energy - 0.5 * C * 20e3 ** 2) > 1e-9) bad('jar energy')
// A 2 mm wall at 20 kV is 10 MV/m: it must puncture.
const rich = newWorld(9); rich.inv = { glassjar: 20, foil: 200, globe: 1 }
if (buildJars(rich, { area: 0.05, thick: 2, n: 1 }, null).outcome !== 'punctured') bad('2 mm should puncture')
if (buildJars(rich, { area: 0.05, thick: 3, n: 1 }, null).outcome !== 'sound') bad('3 mm single jar should be sound')
if (buildJars(rich, { area: 0.15, thick: 3, n: 10 }, null).outcome !== 'dangerous') bad('10 big jars should be dangerous')
if (buildJars(rich, { area: 0.01, thick: 6, n: 1 }, null).outcome !== 'weak') bad('small thick jar should be weak')
const hurt = buildJars(rich, { area: 0.15, thick: 3, n: 12 }, null).w
if (hurt.health < 1) bad('injury only: health must stay ≥ 1')
// Sealed recipes stay sealed without the chapter.
if (canCraft(rich, RECIPES.find(x => x.id === 'glassjar')!, []).ok) bad('glass must be sealed without org-04')
// The pile against hand-worked numbers: 10 cells of 20 cm².
const pp = pilePhysics({ n: 10, area: 20 })
// r = 1 Ω·m × 1 mm / 20 cm² = 0.5 Ω; R = 5 Ω; I = (8 − 1.8)/(5 + 40) = 0.1378 A
if (Math.abs(pp.r1 - 0.5) > 1e-9 || Math.abs(pp.I - 6.2 / 45) > 1e-9) bad(`pile I ${pp.I}`)
const pr = newWorld(4); pr.inv = { copper: 20, zinc: 20, hide: 10, brine: 10, pot: 1 }
if (buildPile(pr, { n: 2, area: 20 }, null).outcome !== 'dead') bad('2 cells (1.6 V) cannot split water')
if (buildPile(pr, { n: 10, area: 20 }, null).outcome !== 'sound') bad('10 cells should split water')
if (buildPile(pr, { n: 50, area: 20 }, null).outcome !== 'squeezed') bad('50 cells should squeeze')
if (!buildPile(pr, { n: 10, area: 20 }, 137.8).predictedWell) bad('pile prediction')
// Quests complete only when their goal is met.
const qw = accept(newWorld(5), 'lira-kiln')
if (complete(qw, 'lira-kiln').w !== qw) bad('kiln quest without a kiln')
qw.flags.push('built:kiln')
if (!complete(qw, 'lira-kiln').w.flags.includes('done:lira-kiln')) bad('kiln quest should complete')
console.log(fails ? `${fails} problem(s)` : `✓ world: 300 random lives × 400 actions, jar physics, sealing — all sane (limit ${JAR.breakdown / 1e6} MV/m)`)
process.exit(fails ? 1 : 0)
