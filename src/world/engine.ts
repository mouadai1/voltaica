import type { ActionId, ItemId, Out, RegionId, SkillId, StatId, World, Yield } from './types'
import { ITEMS, REGIONS, VILLAGERS } from './data'

/* The World engine: pure functions from one state to the next.
   Randomness comes from a seed stored in the state, so every result is
   reproducible and a save can be replayed exactly. */

export const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'] as const
export const season = (day: number) => SEASONS[Math.floor((day - 1) / 30) % 4]
export const DAY_START = 6, NIGHT = 21

function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const skillLevel = (xp: number) => Math.min(10, 1 + Math.floor(Math.sqrt(xp / 6)))
export const statLevel = (w: World, s: StatId) => w.stats[s]

export function newWorld(seed = Date.now() % 2147483647): World {
  return {
    seed, tick: 0, day: 1, hour: DAY_START, region: 'village',
    health: 100, stamina: 100, food: 80,
    stats: { body: 3, hands: 3, mind: 3, eye: 3, voice: 3 },
    skills: { foraging: 0, hunting: 0, fishing: 0, woodwork: 0, pottery: 0, mining: 0 },
    inv: { flint: 2, wood: 3, berries: 2 },
    found: ['village'], explores: {}, log: [], flags: [],
  }
}

export interface ActionInfo { id: ActionId; label: string; hours: number; stamina: number; hint: string }

/** What can be done here, now. */
export function actionsFor(w: World): ActionInfo[] {
  const r = REGIONS[w.region]
  const a: ActionInfo[] = [
    { id: 'explore', label: 'Explore', hours: 2, stamina: 10, hint: 'Look around. New places are found this way.' },
    { id: 'gather', label: 'Gather', hours: 2, stamina: 12, hint: r.gather.map(g => ITEMS[g.item].name).join(', ') },
  ]
  if (r.hunt) a.push({ id: 'hunt', label: 'Hunt', hours: 3, stamina: 20, hint: 'Meat and hides. Not without risk.' })
  if (r.fish) a.push({ id: 'fish', label: 'Fish', hours: 2, stamina: 8, hint: 'Patience for food.' })
  a.push({ id: 'eat', label: 'Eat', hours: 1, stamina: 0, hint: 'From what you carry.' })
  a.push({ id: 'rest', label: 'Rest', hours: 2, stamina: -25, hint: w.region === 'village' ? 'Recover stamina by the fire.' : 'Recover stamina. Not entirely safe out here.' })
  if (w.region !== 'village' && w.hour >= 18) a.push({ id: 'camp', label: 'Sleep rough', hours: 0, stamina: 0, hint: 'Spend the night out here. Cold, and not safe.' })
  if (w.region === 'village') {
    a.push({ id: 'talk', label: 'Talk', hours: 1, stamina: 0, hint: 'Someone always has something to say.' })
    a.push({ id: 'sleep', label: 'Sleep at home', hours: 0, stamina: 0, hint: 'End the day.' })
    a.push({ id: 'sleep-stone', label: 'Sleep by the stone', hours: 0, stamina: 0, hint: 'Enter the Hall of Currents. Time stops here while you are gone.' })
  }
  return a
}

export function travelHours(from: RegionId, to: RegionId) {
  if (from === to) return 0
  const d = REGIONS[from].distance, e = REGIONS[to].distance
  return from === 'village' || to === 'village' ? Math.max(d, e) : d + e
}

const clamp = (x: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, x))

function pick<T extends { weight: number }>(xs: T[], r: () => number): T {
  const total = xs.reduce((s, x) => s + x.weight, 0)
  let k = r() * total
  for (const x of xs) { k -= x.weight; if (k <= 0) return x }
  return xs[xs.length - 1]
}

function give(w: World, item: ItemId, n: number, out: Out[]) {
  w.inv[item] = (w.inv[item] ?? 0) + n
  out.push({ kind: 'gain', text: `+${n} ${ITEMS[item].name}` })
}

function train(w: World, skill: SkillId, xp: number, out: Out[]) {
  const before = skillLevel(w.skills[skill])
  w.skills[skill] += xp
  const after = skillLevel(w.skills[skill])
  if (after > before) out.push({ kind: 'skill', text: `${cap(skill)} rises to ${after}.` })
}

function growStat(w: World, s: StatId, chance: number, r: () => number, out: Out[]) {
  if (w.stats[s] < 20 && r() < chance / w.stats[s]) {
    w.stats[s] += 1
    out.push({ kind: 'skill', text: `${cap(s)} grows to ${w.stats[s]}.` })
  }
}

const cap = (s: string) => s[0].toUpperCase() + s.slice(1)
const say = <T,>(r: () => number, xs: T[]): T => xs[Math.floor(r() * xs.length)]

/** Time passes: hunger, night, collapse. Returns false if the player collapsed. */
function pass(w: World, hours: number, out: Out[]) {
  w.hour += hours
  if (w.hour >= 24) { w.hour -= 24; w.day += 1; out.push({ kind: 'warn', text: 'Midnight passes. You have not slept.' }); w.stamina = clamp(w.stamina - 15) }
  w.food = clamp(w.food - 3 * hours)
  if (w.food <= 0) { w.health = clamp(w.health - 4 * hours); out.push({ kind: 'warn', text: 'You are starving.' }) }
  if (w.health <= 0) {
    out.push({ kind: 'event', text: 'Everything goes grey. You wake on a pallet in Wen’s hut, bandaged, a day later. Someone carried you home.' })
    w.day += 1; w.hour = DAY_START; w.region = 'village'
    w.health = 35; w.stamina = 50; w.food = 40
    for (const k of Object.keys(w.inv) as ItemId[]) if (ITEMS[k].kind === 'food') w.inv[k] = Math.floor((w.inv[k] ?? 0) / 2)
  }
}

function danger(w: World, r: () => number, mult: number, out: Out[]) {
  const d = REGIONS[w.region].danger
  if (!d) return
  const night = w.hour >= NIGHT - 2 ? 1.6 : 1
  if (r() < d.chance * mult * night) {
    const dodge = Math.min(0.75, w.stats[d.stat] * 0.04 + ((w.inv.spear ?? 0) > 0 && d.stat === 'body' ? 0.2 : 0))
    const hurt = Math.round(d.hurt * (r() < dodge ? 0.3 : 1))
    w.health = clamp(w.health - hurt)
    out.push({ kind: 'warn', text: `${d.text} (−${hurt} health)` })
    growStat(w, d.stat, 1.2, r, out)
  }
}

export function act(w0: World, id: ActionId, target?: RegionId): { w: World; out: Out[] } {
  const w: World = structuredClone(w0)
  w.tick += 1
  const r = rng(w.seed + w.tick * 7919)
  const out: Out[] = []
  const reg = REGIONS[w.region]
  const info = actionsFor(w).find(a => a.id === id)

  const tired = (cost: number) => {
    if (cost > 0 && w.stamina < cost) { out.push({ kind: 'warn', text: 'You are too tired. Rest, eat, or go home to sleep.' }); return true }
    return false
  }
  if (!['sleep', 'sleep-stone', 'eat', 'travel', 'camp', 'rest'].includes(id) && w.hour >= NIGHT && w.region !== 'village') {
    out.push({ kind: 'warn', text: 'It is dark. Only a fool works out here at night. Go home.' })
    return { w: w0, out }
  }

  switch (id) {
    case 'travel': {
      if (!target || target === w.region) return { w: w0, out }
      if (!w.found.includes(target)) return { w: w0, out }
      const h = travelHours(w.region, target)
      if (w.stamina < h * 4) {
        const hurt = Math.round((h * 4 - w.stamina) / 2)
        w.health = clamp(w.health - hurt)
        out.push({ kind: 'warn', text: `You are spent, and walk on anyway, stumbling. (−${hurt} health)` })
      }
      w.stamina = clamp(w.stamina - h * 4)
      w.region = target
      out.push({ kind: 'narr', text: say(r, REGIONS[target].arrive) })
      pass(w, h, out)
      growStat(w, 'body', 0.4 * h, r, out)
      break
    }
    case 'explore': {
      if (tired(info!.stamina)) return { w: w0, out }
      w.stamina = clamp(w.stamina - info!.stamina)
      const n = (w.explores[w.region] ?? 0) + 1
      w.explores[w.region] = n
      out.push({ kind: 'narr', text: reg.explore[(n - 1) % reg.explore.length] })
      for (const other of Object.values(REGIONS)) {
        if (other.foundFrom?.region === w.region && other.foundFrom.explores <= n && !w.found.includes(other.id)) {
          w.found.push(other.id)
          out.push({ kind: 'event', text: `New place found: ${other.name}. ${other.blurb}` })
        }
      }
      if (w.region === 'shore' && n === 1) out.push({ kind: 'narr', text: 'Among the wrack you notice a lump of gold-brown resin, light as wood, warm in the hand.' })
      growStat(w, 'eye', 1, r, out)
      danger(w, r, 1, out)
      pass(w, info!.hours, out)
      break
    }
    case 'gather': {
      if (tired(info!.stamina)) return { w: w0, out }
      w.stamina = clamp(w.stamina - info!.stamina)
      const tries = 1 + (r() < 0.5 ? 1 : 0) + ((w.inv.basket ?? 0) > 0 ? 1 : 0)
      for (let i = 0; i < tries; i++) {
        const y: Yield = pick(reg.gather, r)
        const lvl = skillLevel(w.skills[y.skill])
        const n = y.min + Math.floor(r() * (y.max - y.min + 1)) + (lvl >= 4 ? 1 : 0)
        give(w, y.item, n, out)
        train(w, y.skill, 3, out)
      }
      danger(w, r, 0.7, out)
      pass(w, info!.hours, out)
      break
    }
    case 'hunt': case 'fish': {
      const table = id === 'hunt' ? reg.hunt : reg.fish
      if (!table || tired(info!.stamina)) return { w: w0, out }
      w.stamina = clamp(w.stamina - info!.stamina)
      const skill: SkillId = id === 'hunt' ? 'hunting' : 'fishing'
      const tool = id === 'hunt' ? (w.inv.spear ?? 0) > 0 : (w.inv.line ?? 0) > 0
      const p = (id === 'hunt' ? 0.4 : 0.55) + (tool ? 0.2 : 0) + 0.05 * skillLevel(w.skills[skill]) + 0.03 * (w.stats.body - 3)
      if (r() < p) {
        const y = pick(table, r)
        give(w, y.item, y.min + Math.floor(r() * (y.max - y.min + 1)), out)
        if (id === 'hunt' && r() < ((w.inv.knife ?? 0) > 0 ? 0.9 : 0.4)) give(w, 'hide', 1, out)
        out.push({ kind: 'narr', text: id === 'hunt' ? 'A clean kill. You carry it home on your shoulders.' : 'The line goes taut. Supper.' })
        train(w, skill, 6, out)
      } else {
        out.push({ kind: 'narr', text: id === 'hunt' ? 'Tracks, a glimpse, nothing more. The forest keeps its own.' : 'Nothing bites.' })
        train(w, skill, 2, out)
      }
      if (id === 'hunt') growStat(w, 'body', 1, r, out)
      danger(w, r, id === 'hunt' ? 2 : 0.5, out)
      pass(w, info!.hours, out)
      break
    }
    case 'eat': {
      const foods = (Object.keys(w.inv) as ItemId[]).filter(k => ITEMS[k].kind === 'food' && (w.inv[k] ?? 0) > 0)
        .sort((a, b) => (ITEMS[b].food ?? 0) - (ITEMS[a].food ?? 0))
      if (!foods.length) { out.push({ kind: 'warn', text: 'You have nothing to eat.' }); return { w: w0, out } }
      let ate = 0
      for (const k of foods) while ((w.inv[k] ?? 0) > 0 && w.food < 90) { w.inv[k]! -= 1; w.food = clamp(w.food + (ITEMS[k].food ?? 0)); ate++; out.push({ kind: 'loss', text: `−1 ${ITEMS[k].name}` }) }
      out.push({ kind: 'narr', text: ate ? 'You eat. The world looks better.' : 'You are not hungry.' })
      pass(w, 1, out)
      break
    }
    case 'talk': {
      const v = say(r, VILLAGERS)
      out.push({ kind: 'narr', text: `${v.name}, ${v.role}: ${say(r, v.lines)}` })
      growStat(w, 'voice', 0.8, r, out)
      pass(w, 1, out)
      break
    }
    case 'rest': {
      w.stamina = clamp(w.stamina + 25)
      out.push({ kind: 'narr', text: w.region === 'village' ? 'You sit by the fire for a while and let your legs stop aching.' : 'You sit with your back to a rock and let your legs stop aching, one ear open.' })
      if (w.region !== 'village') danger(w, r, 0.5, out)
      pass(w, 2, out)
      break
    }
    case 'camp': {
      out.push({ kind: 'narr', text: 'You scrape a hollow, pull your cloak over you, and sleep badly.' })
      danger(w, r, 2, out)
      w.day += 1; w.hour = DAY_START
      w.stamina = 70
      w.food = clamp(w.food - 25)
      if (w.food <= 0) w.health = clamp(w.health - 10)
      out.push({ kind: 'event', text: `Day ${w.day}, ${season(w.day)}. Grey light and stiff bones.` })
      if (w.health <= 0) pass(w, 0, out)
      break
    }
    case 'sleep': {
      if (w.hour >= DAY_START) w.day += 1
      w.hour = DAY_START
      w.stamina = 100
      w.food = clamp(w.food - 20)
      w.health = clamp(w.health + (w.food > 20 ? 15 : -10))
      out.push({ kind: 'event', text: `Day ${w.day}, ${season(w.day)}. ${w.food > 20 ? 'You wake rested.' : 'You wake hungry and weak.'}` })
      if (w.health <= 0) pass(w, 0, out)
      break
    }
    case 'sleep-stone': {
      out.push({ kind: 'event', text: 'You lie down in the hollow beside the stone. Its hum fills your chest. The firelight drains away…' })
      if (!w.flags.includes('stone')) w.flags.push('stone')
      break
    }
  }
  w.log = [...w.log, out].slice(-40)
  return { w, out }
}

/** Coming back from the Hall: the night by the stone is over. Rested, hungrier. */
export function wake(w0: World): World {
  const w: World = structuredClone(w0)
  if (w.hour >= DAY_START) w.day += 1
  w.hour = DAY_START
  w.stamina = 100
  w.food = clamp(w.food - 20)
  w.health = clamp(w.health + (w.food > 20 ? 10 : -5), 1)
  w.region = 'village'
  w.log = [...w.log, [{ kind: 'event' as const, text: `Day ${w.day}, ${season(w.day)}. You wake in the hollow by the stone with the Hall still ringing in your head.` }]].slice(-40)
  return w
}
