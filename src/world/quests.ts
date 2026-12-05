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
  { id: 'tiv-repel', giver: 'tiv', title: 'Why do they fly apart?', know: 'phys-04', after: 'tiv-amber',
    offer: '“I touched two straw balls to your yellow ball and now they hate each other! They won’t come close even if I push. Why?”',
    goal: 'Gain the insight from the charged reed balls (Workshop → Try).', check: w => w.flags.includes('insight:coulomb'), stat: 'voice', xp: 35,
    done: 'You show Tiv how the gap widens as you pinch the threads together, and how much harder you must push to halve it. “Four times,” he says, after trying. “Not two. Four.” He is right, and you tell him that a Frenchman measured exactly that with a hair-thin wire and a great deal of patience.' },
  { id: 'lira-glow', giver: 'lira', title: 'Light without fire', know: 'circ-01', after: 'water-air',
    offer: '“Your tower of discs makes water bubble. Can it make light? A light that does not need wood — I could glaze at night without smoke in my eyes.”',
    goal: 'Make a wire glow on the design bench.', check: w => w.flags.includes('glow:lit'), stat: 'hands', skill: ['pottery', 15], xp: 50,
    done: 'Lira sits up half the night by the glowing wire, glazing. “It is not much light,” she says, “but it is light I did not have to cut.”' },
  { id: 'brann-kick', giver: 'brann', title: 'The needle that jumps', know: 'em-04', after: 'lira-glow',
    offer: '“Tiv says your new needle jumps when you wave the black stone near your wire, even with the discs taken away. I have hunted forty years. Nothing moves without a reason.”',
    goal: 'Gain the insight from moving the lodestone through a coil.', check: w => w.flags.includes('insight:induction'), stat: 'mind', xp: 50,
    done: 'Brann pushes the stone into the coil himself, slowly, then fast. The needle kicks harder. He does it again. “It is the moving that does it,” he says. “Like a deer: still, you see nothing. Moving, it gives itself away.”' },
  { id: 'ossa-river', giver: 'ossa', title: 'Make the river work', know: 'em-04', after: 'brann-kick',
    offer: '“The river has turned Lira’s grinding wheel since before I was born. If moving the stone makes current, can the river move it for you? Always, without a tower of discs?”',
    goal: 'Build a running dynamo on the mill-race (design bench).', check: w => w.flags.includes('dynamo:running'), stat: 'mind', xp: 90,
    done: 'Half the village walks down to the race to see a wheel make light. Ossa watches the glowing wires for a long time. “The river has always had this in it,” she says. “We did not know how to ask.”' },
  { id: 'maro-galena', giver: 'maro', title: 'The heavy stone', know: 'elec-02',
    offer: '“You want the shining cubes and the fool’s gold? We use the cubes to weight our nets. Two of your iron bars — iron, mind — and you can have a basket of both.”',
    goal: 'Bring Maro 2 iron. He trades galena and pyrite.', check: w => has(w, 'iron', 2), take: { iron: 2 }, give: { galena: 3, pyrite: 3 }, xp: 25,
    done: 'Maro weighs the iron, rings it on a stone and nods. “This is good iron. Our grandfathers had it, then lost the knowing.” A basket of heavy grey cubes and brassy nuggets changes hands.' },
  { id: 'wen-oneway', giver: 'wen', title: 'A door that opens one way', know: 'elec-02',
    offer: '“A door lets people in and out. Is there such a thing as a door for your current — one that lets it in, but not out?”',
    goal: 'Gain the insight from the crystal detector.', check: w => w.flags.includes('insight:oneway'), stat: 'mind', xp: 50,
    done: 'Wen turns the crystal round and round, watching the needle wake and sleep. “A valve,” she says, “like the flap in a heart.” She is closer than she knows: the first radios were built on this crystal.' },
  { id: 'lira-ac', giver: 'lira', title: 'The current that cannot decide', know: 'pe-02', after: 'ossa-river',
    offer: '“Your needle shivers on the wheel’s current but swings on the discs’ current. The wheel’s current changes its mind fifty times a second, you say? Then it cannot fill a cell. Can you make it make up its mind?”',
    goal: 'Gain the insight from rectifying the dynamo’s output.', check: w => w.flags.includes('insight:rectify'), skill: ['pottery', 15], xp: 60,
    done: 'Lira looks at the four red plates for a long time. “Four doors,” she says, “arranged so that whichever way they come, they all go out the same side.” You had not thought of it like that. It is exactly right.' },
  { id: 'ossa-lights', giver: 'ossa', title: 'Light in every house', know: 'ps-02', after: 'ossa-river',
    offer: '“A light at the river is a wonder. A light in the houses is a life. Can your wheel reach the long houses? Four of them, at least, before the dark months.”',
    goal: 'Run a line from the dynamo that lights at least 4 houses steadily (design bench).', check: w => w.flags.includes('grid:lit') && w.flags.some(f => f.startsWith('grid:houses:') && +f.split(':')[2] >= 4), xp: 140,
    done: '' },
  { id: 'brann-wind', giver: 'brann', title: 'Light at the pens', know: 'ren-05', after: 'ossa-lights',
    offer: '“The wolves still come when the river is low and your lamps go dim. The wind on the pass never stops. Can you catch it?”',
    goal: 'Build a windmill on the pass that keeps turning (design bench).', check: w => w.flags.includes('windmill:turning'), stat: 'body', skill: ['hunting', 15], xp: 100,
    done: 'The first night the pens are lit by wind, Brann sits up with his spear across his knees and nothing comes. The second night he sleeps. “Light,” he says in the morning, “is a kind of fence.”' },
  { id: 'wen-night', giver: 'wen', title: 'Light for the sick at night', know: 'ren-06', after: 'ossa-lights',
    offer: '“When someone is sick at night and the wind drops, I work by a guttering lamp. Can the day’s current be kept for the night, like grain in a jar?”',
    goal: 'Make a lead cell and see it give back what it was given.', check: w => has(w, 'leadcell') && w.flags.includes('insight:plante'), heal: true, stat: 'voice', xp: 90,
    done: 'Wen keeps the lead cell by her bed of herbs. That winter, a child’s fever breaks at three in the morning under a steady light. Wen does not thank you. She simply tells the mother who made it.' },
  { id: 'tiv-governor', giver: 'tiv', title: 'Why do the lights breathe?', know: 'adv-01', after: 'ossa-lights',
    offer: '“When everyone lights up at once, the lamps go dim and then slowly come back. The wheel slows down because it’s tired, right? Can we tell the river to try harder?”',
    goal: 'Fit a governor that holds the wheel steady without hunting (design bench).', check: w => w.flags.includes('governor:steady'), stat: 'mind', xp: 100,
    done: 'Tiv lies on the bank watching the lead balls fly out and the sluice open. “It’s like when I run and breathe faster,” he says. “The wheel notices it’s slow and lets in more water.” Feedback, explained by a ten-year-old better than most textbooks.' },
  { id: 'ossa-flicker', giver: 'ossa', title: 'The lights that blink', know: 'pq-04', after: 'tiv-governor',
    offer: '“The lights are steady now — mostly. But some evenings they blink, and some evenings they tremble. People say the stone is angry. I say you will find the reason. Find it.”',
    goal: 'Watch the house line through an evening and diagnose the disturbances.', check: w => w.flags.includes('insight:flicker'), stat: 'eye', xp: 120,
    done: 'You show Ossa the two patterns: the sharp blink when Lira’s bellows load the wheel, and the faint tremble once a turn from a cracked paddle. Lira moves her bellows to their own small wheel; Brann replaces the paddle. The lights are steady. Ossa nods slowly. “Not angry,” she says. “Just two different things, talking at once.”' },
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

/** Pearl Street, 4 September 1882: Edison's first central station lit some 400 lamps. Here, Kaelmar's long houses. */
function lightsOn(w: World, out: Out[]) {
  const n = +(w.flags.find(f => f.startsWith('grid:houses:'))?.split(':')[2] ?? 4)
  out.push({ kind: 'narr', text: `The first evening of the dark month. The whole village gathers in the square as the sun goes behind the hills. At the race, Brann opens the sluice; you close the last switch.` })
  out.push({ kind: 'event', text: `${n} doorways light at once, and stay lit. Nobody speaks. Then a child laughs, and the old women begin to sing something nobody has sung for years — a song, Ossa says afterwards, about the lightning-callers of the black stone.` })
  out.push({ kind: 'narr', text: 'On 4 September 1882, Edison’s Pearl Street station in New York began supplying some 400 lamps for its first customers. The grid that now covers continents started like this: one source, one line, a few houses.' })
}

export function complete(w0: World, id: string): { w: World; out: Out[] } {
  const q = QUEST_BY_ID[id]
  const out: Out[] = []
  if (!q || !w0.flags.includes(`quest:${id}`) || w0.flags.includes(`done:${id}`) || !q.check(w0)) return { w: w0, out }
  const w: World = structuredClone(w0)
  w.tick += 1
  for (const [k, n] of Object.entries(q.take ?? {}) as [ItemId, number][]) { w.inv[k] = (w.inv[k] ?? 0) - n; out.push({ kind: 'loss', text: `−${n} ${ITEMS[k].name}` }) }
  if (q.id === 'nollet-line') demonstrate(w, out)
  else if (q.id === 'ossa-lights') lightsOn(w, out)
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
