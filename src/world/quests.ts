import type { ItemId, Out, SkillId, StatId, World } from './types'
import { ITEMS } from './data'
import { skillLevel } from './engine'

/* Villagers ask for things. Each quest is a small, checkable goal in the
   valley, and the later ones only make sense once the Hall has taught the
   idea behind them. State lives in world.flags: quest:<id> (accepted) and
   done:<id> (finished). */

export type PersonId = 'ossa' | 'brann' | 'lira' | 'tiv' | 'wen' | 'maro'

export const PEOPLE: Record<PersonId, { name: string; role: string; where: 'village' | 'hills' }> = {
  ossa: { name: 'Ossa', role: 'the elder', where: 'village' },
  brann: { name: 'Brann', role: 'the hunter', where: 'village' },
  lira: { name: 'Lira', role: 'the potter', where: 'village' },
  tiv: { name: 'Tiv', role: 'a curious boy', where: 'village' },
  wen: { name: 'Wen', role: 'the healer', where: 'village' },
  maro: { name: 'Maro', role: 'trader of the hill people', where: 'hills' },
}

export interface Quest {
  id: string
  giver: PersonId
  title: string
  /** Shown when the quest is offered. */
  offer: string
  goal: string
  /** The Hall chapter that must be learned before this is offered. */
  know?: string
  /** Another quest that must be finished first. */
  after?: string
  /** Region that must have been found. */
  found?: string
  check: (w: World) => boolean
  /** Consumed on turn-in. */
  take?: Partial<Record<ItemId, number>>
  give?: Partial<Record<ItemId, number>>
  skill?: [SkillId, number]
  stat?: StatId
  heal?: boolean
  xp: number
  done: string
}

const has = (w: World, k: ItemId, n = 1) => (w.inv[k] ?? 0) >= n
const insights = (w: World) => w.flags.filter(f => f.startsWith('insight:')).length

export const QUESTS: Quest[] = [
  { id: 'brann-wolves', giver: 'brann', title: 'Wolves at the pens',
    offer: '“If you want to be useful, make yourself a spear and bring me two good joints of meat. The pens need a hunter who comes back.”',
    goal: 'Make a spear, then bring Brann 2 game meat.', check: w => has(w, 'spear') && has(w, 'meat', 2), take: { meat: 2 }, give: { hide: 2 }, skill: ['hunting', 20], xp: 30,
    done: 'Brann weighs the meat in his hands. “You came back. That is most of hunting.” He gives you two hides from the drying rack.' },
  { id: 'lira-kiln', giver: 'lira', title: 'A fire with walls',
    offer: '“My pots crack in the open fire. Build a kiln by my yard — clay, flat stones, wood — and I will show you how to stack it.”',
    goal: 'Build a kiln in the village (Workshop).', check: w => w.flags.includes('built:kiln'), give: { clay: 4 }, skill: ['pottery', 30], xp: 30,
    done: 'Lira walks round the kiln twice, then shows you how to stack pots so the heat reaches all of them. Your pottery will not be the same.' },
  { id: 'wen-sulphur', giver: 'wen', title: 'The itch',
    offer: '“Half the village scratches all winter. Bring me three lumps of the yellow crust from the hot springs and I will make a salve.”',
    goal: 'Bring Wen 3 sulphur from the salt marsh.', found: 'marsh', check: w => has(w, 'sulphur', 3), take: { sulphur: 3 }, heal: true, stat: 'voice', xp: 25,
    done: 'Wen grinds the sulphur into fat. By the next week the scratching has stopped, and people nod to you in the street. She dresses your own cuts while she is at it.' },
  { id: 'tiv-amber', giver: 'tiv', title: 'Why does it do that?', know: 'org-02',
    offer: '“When I rub amber on my hair, straw jumps to it. Grown-ups just say it is the amber’s spirit. You sleep by the stone — do you know why?”',
    goal: 'Gain the insight from rubbing amber (Workshop → Try).', check: w => w.flags.includes('insight:amber'), stat: 'voice', xp: 30,
    done: 'You explain it the way the Instructor did — the rubbing moves something from the hide to the amber, and the straw is pulled because its near side is pulled harder. Tiv makes you say it three times, then explains it back to you, nearly right. He follows you everywhere after that.' },
  { id: 'ossa-stone', giver: 'ossa', title: 'What the stone says', after: 'tiv-amber',
    offer: '“The boy says you explain things now. So. What does the stone say to you, child?”',
    goal: 'Gain two insights from experiments, then tell Ossa.', check: w => insights(w) >= 2, stat: 'mind', xp: 40,
    done: 'You tell Ossa about the Hall, the Instructor, the amber and the straw. She listens without interrupting. “My grandmother said the stone was left by people who knew how to call lightning. I thought it was a story.” She is quiet for a long time. “Perhaps it is also true.”' },
  { id: 'nollet-line', giver: 'ossa', title: 'The line of hands', know: 'org-04', after: 'ossa-stone',
    offer: '“If what you have made is real, show them. All of them. Tomorrow, in the square.”',
    goal: 'Build a Leyden jar storing between 0.05 J and 5 J, then demonstrate it to the village.', check: w => (w.jars ?? []).some(j => j.energy >= 0.05 && j.energy <= 5), xp: 80,
    done: '' },
  { id: 'maro-zinc', giver: 'maro', title: 'The stone that smokes away', know: 'org-05',
    offer: '“You want the pale stone? We grind it for wounds. Put it in a fire and it smokes white and is gone — nobody keeps anything from it. Two pieces of your red metal, and I give you three of the pale stone.”',
    goal: 'Bring Maro 2 copper. He trades calamine (zinc ore).', check: w => has(w, 'copper', 2), take: { copper: 2 }, give: { calamine: 3 }, xp: 20,
    done: 'Maro tests the copper with his teeth and grins. Three heavy pale stones change hands. “If you learn to catch the smoke, come back and show me.”' },
  { id: 'water-air', giver: 'wen', title: 'Water into air', know: 'org-05',
    offer: '“Tiv says you have a tower of metal discs that makes water bubble without fire. That is not possible. Show me.”',
    goal: 'Build a Voltaic pile that splits water (Design bench).', check: w => w.flags.includes('pile:electrolysis'), stat: 'mind', xp: 80,
    done: 'Wen watches the bubbles rise from the wires for a long time. She collects the gas from one wire in an upturned shell, and it pops when she brings a taper to it. “Water is not one thing,” she says slowly. “It is two.” Nicholson and Carlisle saw the same in London in the spring of 1800, weeks after Volta’s letter arrived.' },
]

export const QUEST_BY_ID = Object.fromEntries(QUESTS.map(q => [q.id, q])) as Record<string, Quest>

export type QuestState = 'hidden' | 'offered' | 'active' | 'ready' | 'done'

export function questState(w: World, q: Quest, known: string[]): QuestState {
  if (w.flags.includes(`done:${q.id}`)) return 'done'
  if (w.flags.includes(`quest:${q.id}`)) return q.check(w) ? 'ready' : 'active'
  if (q.know && !known.includes(q.know)) return 'hidden'
  if (q.after && !w.flags.includes(`done:${q.after}`)) return 'hidden'
  if (q.found && !w.found.includes(q.found as World['region'])) return 'hidden'
  return 'offered'
}

export function questsOf(w: World, who: PersonId, known: string[]) {
  return QUESTS.filter(q => q.giver === who).map(q => ({ q, s: questState(w, q, known) })).filter(x => x.s !== 'hidden')
}

export function accept(w0: World, id: string): World {
  const w: World = structuredClone(w0)
  if (!w.flags.includes(`quest:${id}`)) w.flags.push(`quest:${id}`)
  return w
}

/** Abbé Nollet, 1746: a Leyden jar discharged through a line of 180 royal guards. Here, through Kaelmar. */
function demonstrate(w: World, out: Out[]) {
  const ok = (w.jars ?? []).filter(j => j.energy >= 0.05 && j.energy <= 5).sort((a, b) => b.energy - a.energy)
  const j = ok[0]
  out.push({ kind: 'narr', text: `Forty people in the square, hand in hand in a long curve. Ossa at one end holds the outer foil; Tiv at the other end will touch the knob. Your jar holds ${j.energy.toFixed(2)} J.` })
  out.push({ kind: 'event', text: j.energy > 1.5
    ? 'Tiv touches the knob. Forty people jump at once, as if the ground had kicked them. Somebody screams, somebody laughs, and then everyone is shouting. Brann sits down hard. Nobody is hurt; nobody will forget it.'
    : 'Tiv touches the knob. A ripple of jerks runs down the line, a crack, a smell of thunder. For a moment nobody moves. Then forty people are all talking at once, asking you to do it again.' })
  out.push({ kind: 'narr', text: 'In 1746 the Abbé Nollet did this before the King of France with 180 of the royal guard, and later with a line of some two hundred monks. Every one of them jumped at the same instant: whatever passed through them, it was fast.' })
}

export function complete(w0: World, id: string): { w: World; out: Out[] } {
  const q = QUEST_BY_ID[id]
  const out: Out[] = []
  if (!q || !w0.flags.includes(`quest:${id}`) || w0.flags.includes(`done:${id}`) || !q.check(w0)) return { w: w0, out }
  const w: World = structuredClone(w0)
  w.tick += 1
  for (const [k, n] of Object.entries(q.take ?? {}) as [ItemId, number][]) { w.inv[k] = (w.inv[k] ?? 0) - n; out.push({ kind: 'loss', text: `−${n} ${ITEMS[k].name}` }) }
  if (q.id === 'nollet-line') demonstrate(w, out)
  else out.push({ kind: 'narr', text: q.done })
  for (const [k, n] of Object.entries(q.give ?? {}) as [ItemId, number][]) { w.inv[k] = (w.inv[k] ?? 0) + n; out.push({ kind: 'gain', text: `+${n} ${ITEMS[k].name}` }) }
  if (q.skill) {
    const [sk, xp] = q.skill
    const before = skillLevel(w.skills[sk]); w.skills[sk] += xp
    const after = skillLevel(w.skills[sk])
    if (after > before) out.push({ kind: 'skill', text: `${sk[0].toUpperCase() + sk.slice(1)} rises to ${after}.` })
  }
  if (q.stat && w.stats[q.stat] < 20) { w.stats[q.stat] += 1; out.push({ kind: 'skill', text: `${q.stat[0].toUpperCase() + q.stat.slice(1)} grows to ${w.stats[q.stat]}.` }) }
  if (q.heal) { w.health = 100; out.push({ kind: 'gain', text: 'Health restored' }) }
  w.flags.push(`done:${q.id}`)
  out.push({ kind: 'event', text: `Quest complete: ${q.title}` })
  w.log = [...w.log, out].slice(-40)
  return { w, out }
}
