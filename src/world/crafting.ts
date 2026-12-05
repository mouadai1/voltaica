import type { ItemId, JarSpec, JournalEntry, Out, SkillId, StatId, World } from './types'
import { ITEMS } from './data'
import { skillLevel } from './engine'

/* Crafting, experiments and designed apparatus.

   Three tiers, in the order the game introduces them:
   - Recipes: survival craft anyone in the village could learn by watching.
   - Shortcuts: things nobody in Kaelmar knows how to make. A chapter in the
     Hall supplies the key — what it needs, what to look for — and the work
     still has to be done by hand.
   - Designs: apparatus whose behaviour depends on numbers you choose. The
     physics is real; a wrong scale means a weak result, a broken part, or
     an injury. */

export interface Recipe {
  id: string
  name: string
  gives: Partial<Record<ItemId, number>>
  needs: Partial<Record<ItemId, number>>
  /** Items used but not consumed. */
  tools?: ItemId[]
  /** A structure flag, e.g. 'kiln'. */
  at?: 'kiln'
  /** Builds a structure instead of an item. */
  builds?: 'kiln'
  skill: SkillId
  min?: number
  hours: number
  stamina: number
  /** Chapter (lesson) id that reveals this recipe. */
  know?: string
  /** What the Instructor said: the shortcut. */
  key?: string
  text: string
}

export const RECIPES: Recipe[] = [
  { id: 'cord', name: 'Reed cord', gives: { cord: 2 }, needs: { reeds: 3 }, skill: 'woodwork', hours: 1, stamina: 4, text: 'You twist reed fibre into cord, the way the children do.' },
  { id: 'knife', name: 'Flint knife', gives: { knife: 1 }, needs: { flint: 1, wood: 1, cord: 1 }, skill: 'woodwork', hours: 2, stamina: 8, text: 'You strike flakes from the flint until one comes away long and sharp, and bind it to a handle.' },
  { id: 'spear', name: 'Spear', gives: { spear: 1 }, needs: { wood: 2, flint: 1, cord: 1 }, tools: ['knife'], skill: 'woodwork', min: 2, hours: 2, stamina: 10, text: 'A straight ash shaft, a flint point, bound tight. Brann looks it over and nods.' },
  { id: 'line', name: 'Fishing line', gives: { line: 1 }, needs: { cord: 2, wood: 1 }, tools: ['knife'], skill: 'woodwork', hours: 1, stamina: 4, text: 'A rod, a line, a hook carved from bone.' },
  { id: 'basket', name: 'Basket', gives: { basket: 1 }, needs: { reeds: 5, cord: 1 }, skill: 'woodwork', hours: 2, stamina: 6, text: 'Your first basket is lopsided. It holds.' },
  { id: 'rawpot', name: 'Unfired pot', gives: { rawpot: 1 }, needs: { clay: 2 }, skill: 'pottery', hours: 1, stamina: 4, text: 'You coil and smooth the clay as Lira showed you.' },
  { id: 'kiln', name: 'Kiln', gives: {}, builds: 'kiln', needs: { clay: 6, flatstone: 4, wood: 3 }, skill: 'pottery', min: 2, hours: 5, stamina: 30, text: 'A dome of clay over a stone floor, a fire mouth, a flue. When it dries, you have a fire that can reach temperatures no open hearth can.' },
  { id: 'pot', name: 'Fire a pot', gives: { pot: 1 }, needs: { rawpot: 1, wood: 2 }, at: 'kiln', skill: 'pottery', hours: 4, stamina: 8, text: 'A long, hot firing. The pot comes out ringing when you tap it.' },
  { id: 'charcoal', name: 'Charcoal', gives: { charcoal: 2 }, needs: { wood: 4 }, at: 'kiln', skill: 'pottery', hours: 6, stamina: 10, text: 'You bake the wood with the vents closed. What comes out is black, light, and burns with almost no smoke.' },

  // Shortcuts — the Hall gives the key.
  { id: 'versorium', name: 'Versorium', gives: { versorium: 1 }, needs: { reeds: 1, flint: 1 }, tools: ['knife'], skill: 'woodwork', hours: 1, stamina: 3, know: 'org-02',
    key: 'A light needle, free to turn on a point. Gilbert made his of metal, but any light straw will do: it turns towards anything charged.',
    text: 'A straw needle balanced on a flint point. The faintest breath turns it.' },
  { id: 'globe', name: 'Sulphur globe', gives: { globe: 1 }, needs: { sulphur: 3, wood: 2, cord: 1 }, tools: ['pot'], at: 'kiln', skill: 'woodwork', min: 2, hours: 4, stamina: 14, know: 'org-03',
    key: 'Guericke melted sulphur into a globe and turned it on an axle against his dry hand. Sulphur melts at a low heat; a fired pot is mould enough.',
    text: 'The sulphur melts to a dark red syrup. You pour it into the pot around a green stick, let it set, and break the pot away. A yellow ball on an axle.' },
  { id: 'lime', name: 'Burn lime', gives: { lime: 1 }, needs: { shells: 3, charcoal: 1 }, at: 'kiln', skill: 'pottery', hours: 5, stamina: 8, know: 'org-04',
    key: 'Glass needs three things: sand, a flux, and a stabiliser. Shells, burned, give the third — lime.',
    text: 'The shells go in pale and come out a crumbling white powder.' },
  { id: 'plantash', name: 'Soda ash', gives: { plantash: 1 }, needs: { saltwort: 3, wood: 1 }, skill: 'foraging', hours: 2, stamina: 6, know: 'org-04',
    key: 'The flux is soda. The glassmakers of old burned marsh plants and kept the ash.',
    text: 'The saltwort burns slow and wet. You keep the grey ash.' },
  { id: 'glassjar', name: 'Glass jar', gives: { glassjar: 1 }, needs: { whitesand: 2, plantash: 1, lime: 1, charcoal: 3 }, tools: ['pot'], at: 'kiln', skill: 'pottery', min: 3, hours: 8, stamina: 25, know: 'org-04',
    key: 'Two parts clean sand, one of soda ash, one of lime, and the hottest charcoal fire your kiln can hold. Gather it on a stick while it glows.',
    text: 'For hours nothing. Then the mix in the crucible slumps and glows like honey. You gather it, blow, turn — and set down a lopsided, greenish jar.' },
  { id: 'copper', name: 'Smelt copper', gives: { copper: 1 }, needs: { copperore: 2, charcoal: 3 }, tools: ['pot'], at: 'kiln', skill: 'mining', min: 2, hours: 6, stamina: 25, know: 'org-04',
    key: 'The green stone is copper joined to air and water. Bury it in charcoal and keep the fire roaring: the charcoal takes the oxygen and leaves the metal.',
    text: 'You crush the green ore, bury it in charcoal in the crucible, and work the fire until your arms shake. In the slag at the bottom: beads of red metal.' },
  { id: 'foil', name: 'Beat foil', gives: { foil: 2 }, needs: { copper: 1 }, tools: ['knife'], skill: 'mining', hours: 3, stamina: 15, know: 'org-04',
    key: 'The jar needs a metal coat inside and out. Copper beaten thin will serve.',
    text: 'Between two flat stones, hour after hour, the bead spreads into a sheet thin enough to see light through at the edges.' },
  { id: 'zinc', name: 'Distil zinc', gives: { zinc: 1 }, needs: { calamine: 3, charcoal: 4, clay: 2 }, tools: ['pot'], at: 'kiln', skill: 'pottery', min: 4, hours: 8, stamina: 25, know: 'org-05',
    key: 'Zinc boils before it can run out of its ore: in an open fire it escapes as vapour and burns to white ash. Seal the calamine and charcoal in a clay retort, let the vapour pass down a cool clay neck, and it condenses as metal. Smelters in India did exactly this, centuries before Europe could.',
    text: 'You seal the retort with wet clay and fire it from below for a whole day. When you crack the cold neck open, beads of grey metal cling inside like frost.' },
  { id: 'compass', name: 'Floating compass', gives: { compass: 1 }, needs: { lodestone: 1, reeds: 1 }, tools: ['pot'], skill: 'woodwork', hours: 1, stamina: 3, know: 'em-01',
    key: 'A lodestone free to turn will point the same way every time. Float it, and the water is the bearing.',
    text: 'You set the lodestone on a little reed raft in a bowl of water. It swings, wobbles, and settles.' },
  // Later chapters: metals, wire and the first electrical apparatus.
  { id: 'iron', name: 'Smelt iron', gives: { iron: 1 }, needs: { lodestone: 2, charcoal: 5 }, tools: ['pot'], at: 'kiln', skill: 'mining', min: 3, hours: 8, stamina: 30, know: 'phys-03',
    key: 'The black stone is iron joined to oxygen. A charcoal fire with bellows reaches the heat where charcoal steals the oxygen; the iron never melts, but gathers as a spongy bloom you hammer while it glows.',
    text: 'All day at the bellows. What comes out is an ugly, glowing sponge of iron and slag. You hammer it until the slag squirts out and a dark bar remains.' },
  { id: 'wire', name: 'Draw copper wire', gives: { wire: 2 }, needs: { copper: 1, flatstone: 1 }, tools: ['knife'], skill: 'mining', hours: 3, stamina: 12, know: 'phys-03',
    key: 'Metals carry current; to lead it where you want, draw the metal into wire. Bore a row of tapered holes in a stone, each smaller than the last, and pull the copper through them one after another.',
    text: 'You pull a copper rod through hole after hole in the draw-stone, annealing it in the fire when it grows hard. Two hanks of bright wire.' },
  { id: 'ironwire', name: 'Draw iron wire', gives: { ironwire: 2 }, needs: { iron: 1, flatstone: 1 }, tools: ['knife'], skill: 'mining', min: 3, hours: 4, stamina: 16, know: 'circ-01',
    key: 'Iron resists current about ten times more than copper does — useful when you want the wire itself to grow hot.',
    text: 'Iron fights the draw-stone far harder than copper, but in the end it comes through, fine and springy.' },
  { id: 'galvanometer', name: 'Galvanometer', gives: { galvanometer: 1 }, needs: { wire: 1, compass: 1, wood: 1 }, skill: 'woodwork', hours: 2, stamina: 6, know: 'em-02',
    key: 'A current makes a magnetic field around it. Wind many turns of wire around a compass, and even a weak current turns the needle — and which way it turns tells you which way the current flows.',
    text: 'Fifty turns of wire around the compass pot, the ends brought out to two pegs. Touch them to the pile and the needle leaps.' },
  { id: 'lamp', name: 'Glow lamp', gives: { lamp: 1 }, needs: { glassjar: 1, reeds: 1, charcoal: 1, clay: 1, wire: 1 }, at: 'kiln', skill: 'pottery', min: 3, hours: 3, stamina: 10, know: 'ps-01',
    key: 'A thin carbon thread glows without burning if there is no air to burn it in. Bake a reed to carbon in the kiln, mount it on two wires in a jar, burn a pinch of charcoal inside to eat the air, and seal the neck with hot clay. Edison used carbonised bamboo.',
    text: 'The reed comes out of the kiln black and brittle. Mounting it without breaking it takes three tries. The jar is sealed hot; when it cools, a faint vacuum pulls the clay in.' },
  { id: 'detector', name: 'Crystal detector', gives: { detector: 1 }, needs: { galena: 1, wire: 1, wood: 1 }, skill: 'woodwork', hours: 1, stamina: 4, know: 'elec-02',
    key: 'Where a fine metal point touches certain crystals, current passes far more easily one way than the other. Galena is the classic one. Hunt for a sensitive spot with the whisker.',
    text: 'A cube of galena set in clay, a whisker of copper wire on a wooden arm. You probe the crystal until the needle of your galvanometer finds a good spot.' },
  { id: 'rectifier', name: 'Copper-oxide rectifier', gives: { rectifier: 1 }, needs: { copper: 2, charcoal: 1, lead: 1 }, at: 'kiln', skill: 'pottery', min: 3, hours: 4, stamina: 12, know: 'pe-02',
    key: 'Heat clean copper in air until a red oxide skin grows on it, then press a soft lead plate against the oxide. The junction conducts one way — four such plates in a bridge turn alternating current into direct.',
    text: 'The copper comes out of the kiln dark red. Four plates, four lead pads, bolted in a square. It looks like nothing; it is the first rectifier in Kaelmar.' },
  { id: 'lead', name: 'Smelt lead', gives: { lead: 2 }, needs: { galena: 2, charcoal: 2 }, tools: ['pot'], at: 'kiln', skill: 'mining', min: 2, hours: 4, stamina: 12, know: 'elec-02',
    key: 'Galena is lead joined to sulphur. Roast it in air to drive off the sulphur, then a charcoal fire frees the lead — at a heat a camp fire nearly reaches. Keep upwind: the fumes are poison.',
    text: 'Choking yellow fumes, then a pool of bright metal under the slag. You pour two heavy grey ingots.' },
  { id: 'vitriol', name: 'Distil oil of vitriol', gives: { vitriol: 1 }, needs: { pyrite: 3, charcoal: 2, clay: 2 }, tools: ['pot'], at: 'kiln', skill: 'pottery', min: 4, hours: 8, stamina: 20, know: 'ren-06',
    key: 'Leave pyrite to weather wet and green crystals of vitriol grow on it. Heat the crystals in a sealed clay retort; an oily, burning liquid distils over. The alchemists called it oil of vitriol: sulphuric acid.',
    text: 'The retort hisses for hours. What drips into the cool pot is thick, colourless and wicked: a drop chars a reed black.' },
  { id: 'leadcell', name: 'Lead cell', gives: { leadcell: 1 }, needs: { lead: 2, vitriol: 1, pot: 1, hide: 1 }, skill: 'pottery', hours: 2, stamina: 6, know: 'ren-06',
    key: 'Planté, 1859: two lead sheets, separated, rolled together and dipped in dilute sulphuric acid. Charge it from a source and the plates change; disconnect, and it pushes current back. Charge and discharge it many times and it holds more.',
    text: 'Two lead sheets with a hide between, rolled and set in a pot of dilute vitriol. It does nothing at all — until you charge it.' },
]

export const RECIPE_BY_ID = Object.fromEntries(RECIPES.map(r => [r.id, r])) as Record<string, Recipe>

/** Where each raw material is found: the Instructor's "materials to look for". */
export const SOURCE: Partial<Record<ItemId, string>> = {
  reeds: 'river bend, salt marsh', flint: 'river bend, red hills', wood: 'old forest, the village', clay: 'river bend',
  flatstone: 'river bend, the village', sulphur: 'salt marsh', shells: 'amber shore', saltwort: 'salt marsh',
  whitesand: 'amber shore (the high dunes)', copperore: 'red hills', calamine: 'red hills (or trade with Maro)', brine: 'salt marsh', lodestone: 'red hills', amber: 'amber shore', hide: 'hunting in the old forest',
}

export type Readiness = { ok: true } | { ok: false; sealed?: string; missing: string[] }

export function canCraft(w: World, r: Recipe, known: string[]): Readiness {
  if (r.know && !known.includes(r.know)) return { ok: false, sealed: r.know, missing: [] }
  const missing: string[] = []
  if (r.builds && w.flags.includes(`built:${r.builds}`)) missing.push('already built')
  if (r.at && !w.flags.includes(`built:${r.at}`)) missing.push(`a ${r.at}`)
  if ((r.at || r.builds) && w.region !== 'village') missing.push('be in the village')
  for (const t of r.tools ?? []) if (!(w.inv[t] ?? 0)) missing.push(ITEMS[t].name.toLowerCase())
  for (const [k, n] of Object.entries(r.needs) as [ItemId, number][]) {
    const have = w.inv[k] ?? 0
    if (have < n) missing.push(`${n - have} more ${ITEMS[k].name.toLowerCase()}`)
  }
  if (r.min && skillLevel(w.skills[r.skill]) < r.min) missing.push(`${r.skill} ${r.min}`)
  if (w.stamina < r.stamina) missing.push('rest first')
  return missing.length ? { ok: false, missing } : { ok: true }
}

const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

function note(w: World, e: Omit<JournalEntry, 'day'>) {
  w.journal = [...(w.journal ?? []), { ...e, day: w.day }].slice(-80)
}

function trainSkill(w: World, skill: SkillId, xp: number, out: Out[]) {
  const before = skillLevel(w.skills[skill])
  w.skills[skill] += xp
  const after = skillLevel(w.skills[skill])
  if (after > before) out.push({ kind: 'skill', text: `${cap(skill)} rises to ${after}.` })
}

function bumpStat(w: World, s: StatId, out: Out[]) {
  if (w.stats[s] < 20) { w.stats[s] += 1; out.push({ kind: 'skill', text: `${cap(s)} grows to ${w.stats[s]}.` }) }
}

/** Pass time without the action engine (no danger: you are at home). */
function spend(w: World, hours: number, stamina: number) {
  w.hour += hours
  w.stamina = Math.max(0, w.stamina - stamina)
  w.food = Math.max(0, w.food - 3 * hours)
  if (w.hour >= 24) { w.day += 1; w.hour = w.hour - 24 }
}

export function craft(w0: World, id: string, known: string[]): { w: World; out: Out[] } {
  const r = RECIPE_BY_ID[id]
  const out: Out[] = []
  if (!r) return { w: w0, out }
  const ready = canCraft(w0, r, known)
  if (!ready.ok) {
    out.push({ kind: 'warn', text: ready.sealed ? 'You do not know how to make this yet.' : `You still need: ${ready.missing.join(', ')}.` })
    return { w: w0, out }
  }
  const w: World = structuredClone(w0)
  w.tick += 1
  for (const [k, n] of Object.entries(r.needs) as [ItemId, number][]) { w.inv[k] = (w.inv[k] ?? 0) - n; out.push({ kind: 'loss', text: `−${n} ${ITEMS[k].name}` }) }
  out.push({ kind: 'narr', text: r.text })
  if (r.builds) {
    w.flags.push(`built:${r.builds}`)
    out.push({ kind: 'event', text: `Built: ${r.name}. New work is possible in the village.` })
  }
  for (const [k, n] of Object.entries(r.gives) as [ItemId, number][]) { w.inv[k] = (w.inv[k] ?? 0) + n; out.push({ kind: 'gain', text: `+${n} ${ITEMS[k].name}` }) }
  trainSkill(w, r.skill, 4 + r.hours, out)
  if (r.know) note(w, { kind: 'build', title: r.name, text: r.text, lesson: r.know })
  if (w.stats.hands < 20 && (w.tick % Math.max(2, w.stats.hands)) === 0) bumpStat(w, 'hands', out)
  spend(w, r.hours, r.stamina)
  w.log = [...w.log, out].slice(-40)
  return { w, out }
}

/* ── experiments: try something and see what happens ─────────────── */

export interface Experiment {
  id: string
  name: string
  needs: ItemId[]
  /** The lesson whose understanding explains the result. Without it you see; with it you know. */
  lesson: string
  see: string
  know: string
  insight: string
  xp: number
}

export const EXPERIMENTS: Experiment[] = [
  { id: 'amber', name: 'Rub amber on hide, hold it over straw', needs: ['amber', 'hide', 'reeds'], lesson: 'org-02', xp: 25,
    see: 'Chaff and shredded reed leap up to the amber and cling. After a while they drop off again. Tiv, watching, forgets to breathe.',
    know: 'Rubbing moved charge between hide and amber; the amber is left with a surplus. The neutral straw is polarised by it — its near side pulled more strongly than its far side is pushed — so it is attracted even though it carries no net charge.',
    insight: 'Rubbing separates charge; a charged body attracts even neutral things.' },
  { id: 'versorium', name: 'Bring the rubbed amber near the versorium', needs: ['versorium', 'amber', 'hide'], lesson: 'org-02', xp: 30,
    see: 'The straw needle swings round to follow the amber wherever you hold it. Rubbed flint does nothing you can see; rubbed sulphur, a great deal.',
    know: 'This is Gilbert’s test. It sorts materials into those that hold a charge when rubbed (his “electrics”) and those that do not — the distinction later understood as insulators and conductors.',
    insight: 'An instrument turns a vague effect into a yes/no you can record.' },
  { id: 'globe', name: 'Spin the sulphur globe against a dry palm, in the dark', needs: ['globe'], lesson: 'org-03', xp: 35,
    see: 'It crackles. Faint light runs over the sulphur where your hand touches it, and a feather held near it is thrown away again after touching.',
    know: 'The globe is a continuous rubbing machine: charge separates as fast as you turn it. The feather is attracted, takes some charge on contact, and is then repelled — like charges repel.',
    insight: 'A machine makes charge on demand; like charges repel.' },
  { id: 'compass', name: 'Turn the compass bowl and watch the lodestone', needs: ['compass'], lesson: 'em-01', xp: 30,
    see: 'However you turn the bowl, the raft swings back until the same end of the stone points to the cold quarter of the sky.',
    know: 'The lodestone is a natural magnet, and the Earth is a great magnet too: the stone’s poles align with the Earth’s field. Gilbert’s *De Magnete* argued exactly this in 1600.',
    insight: 'The Earth has a magnetic field; a free magnet aligns with it.' },
  { id: 'coulomb', name: 'Two charged reed balls on threads, brought together', needs: ['globe', 'reeds', 'cord'], lesson: 'phys-04', xp: 30,
    see: 'You charge both balls from the globe. They swing apart and hang open like a pair of wings. Pinch the threads closer together and they fly further apart; you have to push hard to bring them near.',
    know: 'Like charges repel, and the force grows sharply as they come closer: halve the distance and the force is four times greater. Coulomb measured exactly this with his torsion balance in 1785.',
    insight: 'Like charges repel with a force that falls as the square of the distance.' },
  { id: 'induction', name: 'Move the lodestone in and out of a coil joined to the galvanometer', needs: ['galvanometer', 'lodestone', 'wire'], lesson: 'em-04', xp: 40,
    see: 'Push the stone into the coil: the needle kicks one way. Hold it still: nothing. Pull it out: the needle kicks the other way. Faster, and it kicks harder.',
    know: 'A changing magnetic flux through a circuit drives a current in it; the faster the change, the larger the EMF; the current opposes the change that made it. Faraday, 1831 — and the principle of every generator.',
    insight: 'Only a changing magnetic flux makes a current; the faster the change, the larger the EMF.' },
  { id: 'oneway', name: 'Put the crystal detector in series with the pile and the galvanometer, then reverse it', needs: ['detector', 'pile', 'galvanometer'], lesson: 'elec-02', xp: 40,
    see: 'One way round, the needle swings well over. Turn the crystal round and it barely stirs.',
    know: 'The contact between the metal whisker and the crystal is a junction that conducts one way far better than the other — a diode, long before anyone knew why. The semiconductor pn junction does the same, reliably.',
    insight: 'A junction can let current pass one way and block it the other.' },
  { id: 'rectify', name: 'Feed the dynamo through the rectifier into the galvanometer', needs: ['rectifier', 'dynamo', 'galvanometer'], lesson: 'pe-02', xp: 40,
    see: 'Straight from the dynamo, the needle only trembles: the current reverses too quickly for it. Through the rectifier, the needle swings over and stays there.',
    know: 'The dynamo makes alternating current; four one-way junctions in a bridge steer both halves of each cycle the same way through the load. Pulsing direct current — enough to charge a cell.',
    insight: 'A bridge of one-way junctions turns alternating current into direct current.' },
  { id: 'plante', name: 'Charge the lead cell from the pile, then let it drive the galvanometer', needs: ['leadcell', 'pile', 'galvanometer'], lesson: 'ren-06', xp: 40,
    see: 'For an hour the pile pushes current into the cell and fine bubbles rise. Then you take the pile away. Joined to the galvanometer, the cell alone swings the needle — and keeps it there for a long time.',
    know: 'Charging changed the plates chemically (lead dioxide on one, spongy lead on the other); discharging reverses it, giving the energy back. Unlike the pile, it can be refilled — a store of electricity for the night.',
    insight: 'A rechargeable cell stores electrical energy as chemistry and gives it back.' },
  { id: 'flicker', name: 'Watch the galvanometer on the house line through an evening', needs: ['galvanometer', 'lamp', 'dynamo'], lesson: 'pq-04', xp: 50,
    see: 'Most of the evening the needle is steady. Twice an hour it dips sharply for a moment — every time Lira’s bellows pump at the kiln, which shares the wheel’s shaft. And a faint, regular tremble, about once a second, that never stops.',
    know: 'Two different disturbances, told apart by their pattern: an event (the dip when the bellows load the shaft) and a continuous variation (the tremble, at the wheel’s own rotation — a damaged paddle). Detect, then classify by timing, then locate by what shares the cause. The fix for each is different.',
    insight: 'Events and variations need different detection; timing and pattern locate their cause.' },
]

export function canTry(w: World, e: Experiment) {
  return e.needs.every(k => (w.inv[k] ?? 0) > 0) && w.region === 'village'
}

export function tryExperiment(w0: World, id: string, known: string[]): { w: World; out: Out[]; first: boolean; understood: boolean } {
  const e = EXPERIMENTS.find(x => x.id === id)
  const out: Out[] = []
  if (!e || !canTry(w0, e)) return { w: w0, out, first: false, understood: false }
  const w: World = structuredClone(w0)
  w.tick += 1
  const understood = known.includes(e.lesson)
  const first = !w.flags.includes(`tried:${e.id}`)
  out.push({ kind: 'narr', text: e.see })
  if (understood) {
    out.push({ kind: 'event', text: e.know })
    if (!w.flags.includes(`insight:${e.id}`)) {
      w.flags.push(`insight:${e.id}`)
      out.push({ kind: 'skill', text: `Insight: ${e.insight}` })
      bumpStat(w, 'mind', out)
      note(w, { kind: 'insight', title: e.name, text: `${e.see} ${e.know}`, lesson: e.lesson })
    }
  } else {
    out.push({ kind: 'warn', text: 'You can see what happens. You cannot yet say why. Perhaps the Hall can.' })
    if (first) note(w, { kind: 'experiment', title: e.name, text: e.see, lesson: e.lesson })
  }
  if (first) w.flags.push(`tried:${e.id}`)
  spend(w, 1, 4)
  w.log = [...w.log, out].slice(-40)
  return { w, out, first, understood }
}

/* ── designs: the Leyden jar ──────────────────────────────────────── */

/** Physical constants and the valley's materials, stated plainly in the UI. */
export const JAR = {
  eps0: 8.854e-12,
  /** Relative permittivity of soda-lime glass, roughly 6–8. */
  epsr: 7,
  /** Your bubbly homemade glass fails at about 8 kV per millimetre. */
  breakdown: 8e6,
  /** What your sulphur globe reaches when Tiv cranks it hard. */
  volts: 20e3,
  /** One sheet of foil covers this much glass, each side. */
  foilArea: 0.05,
} as const

export interface JarPlan { area: number; thick: number; n: number }

export function jarPhysics(p: JarPlan) {
  const C1 = (JAR.eps0 * JAR.epsr * p.area) / (p.thick / 1000)
  const C = C1 * p.n
  const field = JAR.volts / (p.thick / 1000)
  const vmax = JAR.breakdown * (p.thick / 1000)
  const energy = 0.5 * C * JAR.volts ** 2
  return { C1, C, field, vmax, energy }
}

/** Foil sheets needed: inside and outside of every jar. */
export const foilFor = (p: JarPlan) => p.n * 2 * Math.ceil(p.area / JAR.foilArea)

export function jarNeeds(p: JarPlan): Partial<Record<ItemId, number>> {
  return { glassjar: p.n, foil: foilFor(p) }
}

export interface JarResult { w: World; out: Out[]; outcome: 'punctured' | 'weak' | 'sound' | 'dangerous'; predictedWell: boolean }

/**
 * Build and charge the battery. The physics decides:
 * - E-field above breakdown: the glass punctures. Jars and foil are lost; a spark burns you.
 * - Within 15 % of breakdown: it holds, but the weakest jar is marked crude.
 * - Stored energy under 0.05 J: it works, but the spark is a tick.
 * - Above 5 J: the discharge goes through you. Injury, scaled with energy.
 * Predictions within 10 % earn Mind and the Instructor's regard; they do not change the physics.
 */
export function buildJars(w0: World, p: JarPlan, predicted: { C: number; energy: number } | null): JarResult {
  const out: Out[] = []
  const need = jarNeeds(p)
  for (const [k, n] of Object.entries(need) as [ItemId, number][]) {
    if ((w0.inv[k] ?? 0) < n) {
      out.push({ kind: 'warn', text: `You need ${n} ${ITEMS[k].name.toLowerCase()} for this plan.` })
      return { w: w0, out, outcome: 'weak', predictedWell: false }
    }
  }
  if (w0.region !== 'village' || !(w0.inv.globe ?? 0)) {
    out.push({ kind: 'warn', text: 'You need the sulphur globe to charge it, and the workshop in the village.' })
    return { w: w0, out, outcome: 'weak', predictedWell: false }
  }
  const w: World = structuredClone(w0)
  w.tick += 1
  for (const [k, n] of Object.entries(need) as [ItemId, number][]) w.inv[k] = (w.inv[k] ?? 0) - n
  const ph = jarPhysics(p)
  const nums = `A = ${(p.area * 1e4).toFixed(0)} cm², d = ${p.thick} mm, ${p.n} jar${p.n > 1 ? 's' : ''} · C = ${(ph.C * 1e9).toFixed(2)} nF · E-field ${(ph.field / 1e6).toFixed(1)} MV/m (glass fails ≈ ${(JAR.breakdown / 1e6).toFixed(0)}) · W = ½CV² = ${ph.energy.toFixed(ph.energy < 1 ? 3 : 1)} J at ${JAR.volts / 1000} kV`

  let predictedWell = false
  if (predicted) {
    const eC = Math.abs(predicted.C - ph.C * 1e9) / (ph.C * 1e9)
    const eW = Math.abs(predicted.energy - ph.energy) / ph.energy
    predictedWell = eC <= 0.1 && eW <= 0.1
    out.push(predictedWell
      ? { kind: 'skill', text: `Your numbers held: you predicted ${predicted.C} nF and ${predicted.energy} J. Measured as planned.` }
      : { kind: 'warn', text: `Your plan said ${predicted.C} nF and ${predicted.energy} J. The jar disagrees (${(ph.C * 1e9).toFixed(2)} nF, ${ph.energy.toFixed(ph.energy < 1 ? 3 : 2)} J). Check the units: mm to m, cm² to m².` })
    if (predictedWell) bumpStat(w, 'mind', out)
  }

  let outcome: JarResult['outcome']
  if (ph.field > JAR.breakdown) {
    outcome = 'punctured'
    const hurt = 8
    w.health = Math.max(1, w.health - hurt)
    out.push({ kind: 'warn', text: `Tiv cranks the globe. A crack like a stick breaking — a spark has punched straight through the glass wall, leaving a pinhole and a smell of hot metal. The field across ${p.thick} mm was ${(ph.field / 1e6).toFixed(1)} MV/m; your glass gives way near ${(JAR.breakdown / 1e6).toFixed(0)}. The jar${p.n > 1 ? 's are' : ' is'} ruined. (−${hurt} health)` })
    note(w, { kind: 'failure', title: 'Leyden jar — punctured', text: 'The glass was too thin for the voltage. A thicker wall lowers the field; it also lowers the capacitance.', numbers: nums, lesson: 'phys-08' })
  } else {
    const margin = ph.field / JAR.breakdown
    const quality: JarSpec['quality'] = margin > 0.85 ? 'crude' : ph.energy >= 0.05 ? 'fine' : 'sound'
    w.inv.leyden = (w.inv.leyden ?? 0) + 1
    w.jars = [...(w.jars ?? []), { area: p.area, thick: p.thick, n: p.n, C: ph.C, vmax: ph.vmax, energy: ph.energy, quality }]
    out.push({ kind: 'gain', text: `+1 Leyden ${p.n > 1 ? `battery (${p.n} jars)` : 'jar'} — ${quality}` })
    if (margin > 0.85) out.push({ kind: 'warn', text: `It holds, just. The glass is working at ${(margin * 100).toFixed(0)} % of what it can take; one bad bubble and it will go.` })
    if (ph.energy < 0.05) {
      outcome = 'weak'
      out.push({ kind: 'narr', text: `You touch the knob. A tick, a pinprick of light. It works — ${(ph.energy * 1000).toFixed(1)} mJ is all it holds. More foil area, or thinner glass, would store more.` })
    } else if (ph.energy <= 5) {
      outcome = 'sound'
      out.push({ kind: 'narr', text: `You touch the knob and the outer foil together. A fat blue spark, a crack, and a blow up both arms to the elbows — ${ph.energy.toFixed(2)} J, all at once. Tiv drops the crank and stares at you.` })
    } else {
      outcome = 'dangerous'
      const hurt = Math.min(70, Math.round(15 + 6 * ph.energy))
      w.health = Math.max(1, w.health - hurt)
      out.push({ kind: 'warn', text: `You close the circuit with your hands. ${ph.energy.toFixed(1)} J goes through your chest. You wake on the floor with Lira shouting your name and both arms numb. A charge this size can stop a heart. (−${hurt} health)` })
      out.push({ kind: 'event', text: 'Never discharge a battery this size through yourself. Use a discharging rod with a dry wooden handle.' })
    }
    note(w, { kind: outcome === 'dangerous' ? 'failure' : 'build', title: `Leyden ${p.n > 1 ? 'battery' : 'jar'} — ${outcome}`, text: outcome === 'dangerous' ? 'It worked too well. Stored energy grows with capacitance and with the square of voltage.' : 'Glass between two foils: the first capacitor.', numbers: nums, lesson: 'phys-08' })
    trainSkill(w, 'pottery', 10, out)
  }
  spend(w, 3, 15)
  w.log = [...w.log, out].slice(-40)
  return { w, out, outcome, predictedWell }
}

/* ── designs: the Voltaic pile ────────────────────────────────────── */

export const PILE = {
  /** EMF of one zinc–copper pair in brine: roughly 0.7–1 V. */
  emf: 0.8,
  /** Brine-soaked hide: about 1 Ω·m, about 1 mm thick. r = ρt/A. */
  rho: 1.0,
  t: 1e-3,
  /** Splitting water needs about 1.8 V across the cell in practice (1.23 V in theory, plus losses at the wires). */
  back: 1.8,
  /** The water cell: river water between two wires, about 40 Ω. */
  rWater: 40,
  /** Above this many cells in one column, the weight squeezes the brine out of the lower layers. */
  squeeze: 40,
  /** One copper or zinc bead makes this many discs. */
  discsPer: 4,
} as const

export interface PilePlan { n: number; area: number /* cm² */ }

export function pilePhysics(p: PilePlan) {
  const E = p.n * PILE.emf
  const r1 = (PILE.rho * PILE.t) / (p.area * 1e-4)
  const R = p.n * r1
  const drive = E - PILE.back
  const I = drive > 0 ? drive / (R + PILE.rWater) : 0
  const Vload = drive > 0 ? PILE.back + I * PILE.rWater : E
  const Isc = E / R
  // Faraday: 2 electrons per H2 molecule; 1 A for an hour gives about 418 cm³ of hydrogen at 0 °C.
  const h2 = I * 3600 / (2 * 96485) * 22414
  return { E, r1, R, I, Vload, Isc, h2 }
}

export const pileNeeds = (p: PilePlan): Partial<Record<ItemId, number>> => ({
  copper: Math.ceil(p.n / PILE.discsPer), zinc: Math.ceil(p.n / PILE.discsPer),
  hide: Math.ceil(p.n / 8), brine: Math.ceil(p.n / 10),
})

export interface PileResult { w: World; out: Out[]; outcome: 'dead' | 'weak' | 'sound' | 'squeezed'; predictedWell: boolean }

/**
 * Build the pile and put its wires into a cup of water.
 * - Total EMF under ~1.8 V: nothing happens at the wires.
 * - Current under 5 mA: a few bubbles over hours.
 * - More than 40 cells in one column: the brine is squeezed out; it works for minutes, then dies.
 * - Above ~30 V, touching both ends with wet hands gives a hard jolt (minor injury).
 * Prediction: the current, in mA, within 10 %.
 */
export function buildPile(w0: World, p: PilePlan, predictedmA: number | null): PileResult {
  const out: Out[] = []
  const need = pileNeeds(p)
  for (const [k, n] of Object.entries(need) as [ItemId, number][]) {
    if ((w0.inv[k] ?? 0) < n) { out.push({ kind: 'warn', text: `You need ${n} ${ITEMS[k].name.toLowerCase()} for this pile.` }); return { w: w0, out, outcome: 'dead', predictedWell: false } }
  }
  if (w0.region !== 'village' || !(w0.inv.pot ?? 0)) {
    out.push({ kind: 'warn', text: 'Build it in the village, with a fired pot of water for the test.' })
    return { w: w0, out, outcome: 'dead', predictedWell: false }
  }
  const w: World = structuredClone(w0)
  w.tick += 1
  for (const [k, n] of Object.entries(need) as [ItemId, number][]) w.inv[k] = (w.inv[k] ?? 0) - n
  const ph = pilePhysics(p)
  const mA = ph.I * 1000
  const nums = `${p.n} cells × ${PILE.emf} V = ${ph.E.toFixed(1)} V · discs ${p.area} cm², r = ${ph.r1.toFixed(2)} Ω per cell, ${ph.R.toFixed(1)} Ω in all · I = (E − ${PILE.back} V)/(R + ${PILE.rWater} Ω) = ${mA.toFixed(1)} mA · about ${ph.h2.toFixed(1)} cm³ of hydrogen an hour`

  let predictedWell = false
  if (predictedmA !== null) {
    predictedWell = mA > 0 ? Math.abs(predictedmA - mA) / mA <= 0.1 : predictedmA === 0
    out.push(predictedWell
      ? { kind: 'skill', text: `Your plan held: you predicted ${predictedmA} mA.` }
      : { kind: 'warn', text: `You predicted ${predictedmA} mA; the water cell takes ${mA.toFixed(1)} mA. Did you subtract the ${PILE.back} V the water pushes back with, and count every cell’s resistance?` })
    if (predictedWell) bumpStat(w, 'mind', out)
  }

  let outcome: PileResult['outcome']
  w.inv.pile = (w.inv.pile ?? 0) + 1
  out.push({ kind: 'gain', text: `+1 Voltaic pile (${p.n} cells)` })
  if (ph.E <= PILE.back) {
    outcome = 'dead'
    out.push({ kind: 'narr', text: `You touch the wires to your tongue: a faint sour tingle, as Volta described. But in the water, nothing. ${ph.E.toFixed(1)} V is not enough to pull water apart — it needs about ${PILE.back}.` })
  } else if (p.n > PILE.squeeze) {
    outcome = 'squeezed'
    out.push({ kind: 'warn', text: `Bubbles stream from both wires — then slow, and stop. Brine is weeping out of the bottom of the column: ${p.n} layers is too heavy, and the lower cloths have been pressed dry. Build two shorter columns and join them instead.` })
  } else if (mA < 5) {
    outcome = 'weak'
    out.push({ kind: 'narr', text: ph.R > PILE.rWater
      ? `After a long wait, a few tiny bubbles cling to the wires. ${mA.toFixed(1)} mA. The pile has the voltage, but its own resistance (${ph.R.toFixed(0)} Ω) strangles the current: bigger discs would help more than more of them.`
      : `After a long wait, a few tiny bubbles cling to the wires. ${mA.toFixed(1)} mA. ${ph.E.toFixed(1)} V is barely more than the ${PILE.back} V the water pushes back with; a few more cells would make all the difference.` })
  } else {
    outcome = 'sound'
    out.push({ kind: 'narr', text: `Fine bubbles rise from both wires at once — twice as many from one as from the other. Hydrogen and oxygen, two to one: you are taking water apart. ${mA.toFixed(0)} mA, steadily, for as long as the brine stays wet.` })
    if (!w.flags.includes('pile:electrolysis')) w.flags.push('pile:electrolysis')
  }
  if (ph.E > 30) {
    const hurt = 6
    w.health = Math.max(1, w.health - hurt)
    out.push({ kind: 'warn', text: `Checking the ends with wet hands, you take ${ph.E.toFixed(0)} V through your arms. Your fingers jump. (−${hurt} health)` })
  }
  note(w, { kind: outcome === 'sound' ? 'build' : 'failure', title: `Voltaic pile — ${outcome}`, text: outcome === 'sound' ? 'Two metals and a wet layer, repeated: the first source of steady current.' : 'A pile is a voltage and a resistance in series. Both matter.', numbers: nums, lesson: 'org-05' })
  trainSkill(w, 'mining', 8, out)
  spend(w, 3, 15)
  w.log = [...w.log, out].slice(-40)
  return { w, out, outcome, predictedWell }
}
