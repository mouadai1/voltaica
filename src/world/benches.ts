import type { ItemId, Out, SkillId, World } from './types'
import { ITEMS } from './data'
import { skillLevel } from './engine'

/* Design benches for the later chapters. Each is a small physical model:
   the player chooses the numbers, may predict one quantity, and the
   valley answers with the physics — a good result, a weak one, a broken
   part or an injury. Constants are stated in the UI; nothing is hidden
   except, before the theory chapter is learned, the calculated values.

   The Leyden jar and the Voltaic pile have their own hand-built benches in
   crafting.ts; these share one generic form. */

export interface BenchParam {
  key: string
  label: string
  min: number
  max: number
  step: number
  unit: string
  init: number
  /** Named choices instead of a slider (value = index). */
  options?: string[]
}

export type Plan = Record<string, number>
export type Phys = Record<string, number>

export interface Judgement {
  outcome: string
  good: boolean
  lines: Out[]
  hurt?: number
  flags?: string[]
  gain?: Partial<Record<ItemId, number>>
  /** Items lost in a failure (beyond what was consumed). */
  lose?: Partial<Record<ItemId, number>>
}

export interface BenchDef {
  id: string
  title: string
  /** Chapter that unseals the bench. */
  know: string
  /** Chapter whose formulas reveal the calculated values. */
  theory: string
  note: string
  formula: string
  params: BenchParam[]
  predict: { key: string; label: string; unit: string; tol: number; digits: number }
  physics: (p: Plan) => Phys
  rows: (p: Plan, ph: Phys) => { label: string; value: string; warn?: string }[]
  needs: (p: Plan) => Partial<Record<ItemId, number>>
  tools?: ItemId[]
  /** Flags that must be set, with a human label. */
  requires?: { flag: string; label: string }[]
  judge: (p: Plan, ph: Phys) => Judgement
  numbers: (p: Plan, ph: Phys) => string
  skill: SkillId
  hours: number
  stamina: number
  lessonNote: string
}

const fmt = (x: number, d = 1) => (Math.abs(x) >= 1000 ? x.toFixed(0) : x.toFixed(d))

/* ── 1. The glowing wire (circ-01) ─────────────────────────────────── */

/** Forty cells with 50 cm² discs, as the pile bench would make them. */
const SRC = { E: 32, R: 8 }
const MAT = [
  { name: 'copper', rho: 6e-8, melt: 12, item: 'wire' as ItemId },   // resistivity near red heat
  { name: 'iron', rho: 7e-7, melt: 20, item: 'ironwire' as ItemId },
]

export const GLOW: BenchDef = {
  id: 'glow', title: 'A wire that glows', know: 'circ-01', theory: 'circ-01',
  note: `Source: your forty-cell pile, about ${SRC.E} V with ${SRC.R} Ω inside · wire resistivity near red heat: copper 6×10⁻⁸, iron 7×10⁻⁷ Ω·m · a wire in air glows dull red above roughly 3 W per cm² of its surface, bright above 8; copper melts near 12, iron near 20`,
  formula: '$R_w = \\dfrac{\\rho L}{\\pi d^2/4}$, $\\quad I = \\dfrac{\\mathcal{E}}{R_{pile} + R_w}$, $\\quad q = \\dfrac{I^2R_w}{\\pi d L}$',
  params: [
    { key: 'mat', label: 'Wire', min: 0, max: 1, step: 1, unit: '', init: 1, options: ['copper', 'iron'] },
    { key: 'len', label: 'Length', min: 5, max: 150, step: 5, unit: 'cm', init: 40 },
    { key: 'dia', label: 'Diameter', min: 0.05, max: 0.5, step: 0.05, unit: 'mm', init: 0.3 },
  ],
  predict: { key: 'I', label: 'I', unit: 'A', tol: 0.1, digits: 2 },
  physics: p => {
    const m = MAT[p.mat]
    const L = p.len / 100, d = p.dia / 1000
    const Rw = (m.rho * L) / ((Math.PI * d * d) / 4)
    const I = SRC.E / (SRC.R + Rw)
    const P = I * I * Rw
    const q = P / (Math.PI * d * L) / 1e4 // W/cm²
    return { Rw, I, P, q, Pmax: (SRC.E * SRC.E) / (4 * SRC.R) }
  },
  rows: (p, ph) => [
    { label: 'Wire resistance', value: `${fmt(ph.Rw, 2)} Ω` },
    { label: 'Current', value: `${fmt(ph.I, 2)} A` },
    { label: 'Power in the wire', value: `${fmt(ph.P)} W`, warn: ph.P < 0.5 * ph.Pmax ? 'far from the pile’s best' : undefined },
    { label: 'Power per cm² of surface', value: `${fmt(ph.q, 2)} W/cm²`, warn: ph.q >= MAT[p.mat].melt ? 'it will melt' : undefined },
  ],
  needs: p => ({ [MAT[p.mat].item]: 1 }),
  tools: ['pile'],
  judge: (p, ph) => {
    const m = MAT[p.mat]
    if (ph.q >= m.melt) return { outcome: 'melted', good: false, hurt: 4, lines: [
      { kind: 'warn', text: `The ${m.name} flares white for an instant and parts, spitting a bead of molten metal onto your wrist. ${fmt(ph.q)} W on every square centimetre is more than ${m.name} can shed. (A fuse is exactly this, on purpose.)` }] }
    if (ph.q >= 8) return { outcome: 'bright', good: true, flags: ['glow:lit'], lines: [
      { kind: 'narr', text: `The wire brightens through red to orange-yellow and holds there, humming faintly. Lira, who came to watch, puts her hand near it and pulls it back. Light without flame. ${fmt(ph.P)} W of the pile’s ${fmt(ph.Pmax)} W possible.` }] }
    if (ph.q >= 3) return { outcome: 'glow', good: true, flags: ['glow:lit'], lines: [
      { kind: 'narr', text: `In the dim hut the wire glows a dull cherry red along its whole length. Not much light — but no smoke, no flame, and it does not go out. ${fmt(ph.P)} W.` }] }
    return { outcome: 'warm', good: false, lines: [
      { kind: 'narr', text: ph.Rw < SRC.R / 4
        ? `The wire grows warm and nothing more. It is too short or too thick: its ${fmt(ph.Rw, 2)} Ω is tiny beside the pile’s ${SRC.R} Ω, so almost all the heat is made inside the pile.`
        : `The wire grows warm and nothing more. It is so long and thin (${fmt(ph.Rw, 1)} Ω) that it strangles the current: ${fmt(ph.I, 2)} A spread over ${fmt(Math.PI * p.dia / 10 * p.len, 1)} cm² of surface.` }] }
  },
  numbers: (p, ph) => `${MAT[p.mat].name}, ${p.len} cm × ${p.dia} mm · R = ${fmt(ph.Rw, 2)} Ω · I = ${SRC.E}/(${SRC.R} + ${fmt(ph.Rw, 2)}) = ${fmt(ph.I, 2)} A · P = ${fmt(ph.P)} W · ${fmt(ph.q, 2)} W/cm² · best possible ${fmt(ph.Pmax)} W, when the wire matches the pile`,
  skill: 'mining', hours: 2, stamina: 8,
  lessonNote: 'Most power reaches the wire when its resistance matches the source’s. Heat per unit surface decides whether it glows or melts.',
}

/* ── 2. The dynamo on the stream (em-04) ───────────────────────────── */

const DYN = { B: 0.1, wheel: 12, rhoCu: 1.7e-8, wireArea: 5.03e-7, load: 20, stream: 235, maxRpm: 900, hankCm: 2000 }

export const DYNAMO: BenchDef = {
  id: 'dynamo', title: 'A dynamo on the stream', know: 'em-04', theory: 'em-04',
  note: `The mill-race turns a wheel at ${DYN.wheel} rpm and can give about ${DYN.stream} W (ρgQhη: 20 L/s falling 2 m at 60 %) · an iron-cored electromagnet fed by your pile makes about ${DYN.B} T across the gap · the coil is 0.8 mm copper wire (0.034 Ω per metre) · the test load is a ${DYN.load} Ω bank of glowing wires · wooden gearing will not survive above ${DYN.maxRpm} rpm`,
  formula: '$\\mathcal{E}_{rms} = \\dfrac{N B A \\omega}{\\sqrt2}$, $\\quad \\omega = \\dfrac{2\\pi n}{60}$, $\\quad I = \\dfrac{\\mathcal{E}_{rms}}{R_{coil} + R_{load}}$',
  params: [
    { key: 'N', label: 'Turns', min: 10, max: 400, step: 10, unit: '', init: 100 },
    { key: 's', label: 'Coil side', min: 5, max: 30, step: 1, unit: 'cm', init: 20 },
    { key: 'g', label: 'Gear ratio', min: 1, max: 80, step: 1, unit: '×', init: 20 },
  ],
  predict: { key: 'E', label: 'EMF (rms)', unit: 'V', tol: 0.1, digits: 1 },
  physics: p => {
    const n = DYN.wheel * p.g
    const w = (2 * Math.PI * n) / 60
    const A = (p.s / 100) ** 2
    const E = (p.N * DYN.B * A * w) / Math.SQRT2
    const Rc = (DYN.rhoCu / DYN.wireArea) * p.N * 4 * (p.s / 100)
    const I = E / (Rc + DYN.load)
    const Pl = I * I * DYN.load
    const Pm = I * I * (Rc + DYN.load)
    return { n, w, E, Rc, I, Pl, Pm, eff: Pl / Math.max(Pm, 1e-9) }
  },
  rows: (_p, ph) => [
    { label: 'Shaft speed', value: `${fmt(ph.n, 0)} rpm`, warn: ph.n > DYN.maxRpm ? 'gearing will shatter' : undefined },
    { label: 'EMF (rms)', value: `${fmt(ph.E)} V` },
    { label: 'Coil resistance', value: `${fmt(ph.Rc, 2)} Ω` },
    { label: 'Power to the load', value: `${fmt(ph.Pl)} W` },
    { label: 'Power the stream must give', value: `${fmt(ph.Pm)} W`, warn: ph.Pm > DYN.stream ? 'more than the stream has' : undefined },
  ],
  needs: p => ({ wire: Math.ceil((p.N * 4 * p.s) / DYN.hankCm), iron: 2, wood: 6, cord: 2 }),
  tools: ['pile'],
  judge: (_p, ph) => {
    if (ph.n > DYN.maxRpm) return { outcome: 'shattered', good: false, hurt: 8, lines: [
      { kind: 'warn', text: `At ${fmt(ph.n, 0)} rpm the wooden gear teeth begin to scream, then the small wheel bursts. A splinter opens your forearm. Wood and cord cannot carry that speed.` }] }
    if (ph.Pm > DYN.stream) return { outcome: 'stalled', good: false, lines: [
      { kind: 'narr', text: `The lamps flare — and the wheel slows, groaning, until it barely turns. Your design asks ${fmt(ph.Pm)} W of a stream that has about ${DYN.stream}. Energy is not made by the coil; it is taken from the water.` }] }
    if (ph.Pl < 10) return { outcome: 'weak', good: false, lines: [
      { kind: 'narr', text: `The wheel turns easily and the wires barely warm: ${fmt(ph.E)} V and ${fmt(ph.Pl)} W. More turns, a bigger coil, or faster gearing would raise the voltage — each costs something.` }] }
    return { outcome: 'running', good: true, flags: ['dynamo:running'], gain: { dynamo: 1 }, lines: [
      { kind: 'narr', text: `The wheel takes the load with a deeper sound. Along the bank of wires, an orange glow — made from falling water. ${fmt(ph.E)} V, ${fmt(ph.Pl)} W in the lamps, ${Math.round(ph.eff * 100)} % of what the wheel delivers.` },
      { kind: 'narr', text: 'Faraday showed in 1831 that a changing magnetic flux drives current. Every power station is this wheel, scaled up.' }] }
  },
  numbers: (p, ph) => `${p.N} turns, ${p.s} cm square coil, ${fmt(ph.n, 0)} rpm · E = NBAω/√2 = ${p.N}×${DYN.B}×${fmt((p.s / 100) ** 2, 4)}×${fmt(ph.w, 1)}/√2 = ${fmt(ph.E)} V · R_coil ${fmt(ph.Rc, 2)} Ω · ${fmt(ph.Pl)} W to the load, ${fmt(ph.Pm)} W from the stream`,
  skill: 'woodwork', hours: 6, stamina: 30,
  lessonNote: 'A generator converts mechanical power; the voltage rises with turns, area and speed, but the stream sets the ceiling on power.',
}

/* ── 3. Lights for the long houses (ps-02) ─────────────────────────── */

const LINE = { dist: 200, lampW: 30, rho: 1.7e-8, density: 8960, bar: 0.5, stream: DYN.stream, jmax: 6, shock: 120 }

export const LINEBENCH: BenchDef = {
  id: 'line', title: 'A line to the houses', know: 'ps-02', theory: 'ps-02',
  note: `The dynamo stands at the mill-race, ${LINE.dist} m from the houses (${2 * LINE.dist} m of wire, out and back) · each house gets one ${LINE.lampW} W lamp made for your chosen voltage · copper 1.7×10⁻⁸ Ω·m, ${LINE.density} kg/m³, a bar is ${LINE.bar} kg · the stream still gives about ${LINE.stream} W · reed-and-resin insulation chars above about ${LINE.jmax} A/mm² · above ${LINE.shock} V a careless touch hurts`,
  formula: '$R_{line} = \\dfrac{\\rho\\,2\\ell}{A}$, $\\quad R_{houses} = \\dfrac{V^2}{n\\,P_{lamp}}$, $\\quad V_h = V\\dfrac{R_{houses}}{R_{houses} + R_{line}}$',
  params: [
    { key: 'V', label: 'Dynamo voltage', min: 20, max: 400, step: 10, unit: 'V', init: 60 },
    { key: 'dia', label: 'Wire diameter', min: 0.5, max: 3, step: 0.1, unit: 'mm', init: 1.0 },
    { key: 'n', label: 'Houses', min: 1, max: 8, step: 1, unit: '', init: 4 },
  ],
  predict: { key: 'Vh', label: 'Voltage at the houses', unit: 'V', tol: 0.05, digits: 1 },
  physics: p => {
    const A = (Math.PI * (p.dia / 1000) ** 2) / 4
    const Rl = (LINE.rho * 2 * LINE.dist) / A
    const Rh = (p.V * p.V) / (p.n * LINE.lampW)
    const I = p.V / (Rl + Rh)
    const Vh = I * Rh
    const Ph = I * Vh, Pline = I * I * Rl, Pt = p.V * I
    const J = I / (A * 1e6)
    const kg = LINE.density * 2 * LINE.dist * A
    return { A, Rl, Rh, I, Vh, ratio: Vh / p.V, Ph, Pline, Pt, J, kg }
  },
  rows: (_p, ph) => [
    { label: 'Line resistance', value: `${fmt(ph.Rl, 2)} Ω` },
    { label: 'Current', value: `${fmt(ph.I, 2)} A`, warn: ph.J > LINE.jmax ? 'wire will run hot' : undefined },
    { label: 'Voltage at the houses', value: `${fmt(ph.Vh)} V (${Math.round(ph.ratio * 100)} %)` },
    { label: 'Lost in the line', value: `${fmt(ph.Pline)} W` },
    { label: 'Asked of the stream', value: `${fmt(ph.Pt)} W`, warn: ph.Pt > LINE.stream ? 'too much' : undefined },
    { label: 'Copper in the line', value: `${fmt(ph.kg, 1)} kg` },
  ],
  needs: p => ({ copper: Math.ceil((LINE.density * 2 * LINE.dist * (Math.PI * (p.dia / 1000) ** 2) / 4) / LINE.bar), lamp: p.n, resin: 2, reeds: 4 }),
  tools: ['dynamo'],
  requires: [{ flag: 'dynamo:running', label: 'a running dynamo' }],
  judge: (p, ph) => {
    const shock = p.V > LINE.shock ? 8 : 0
    const shockLine: Out[] = shock ? [{ kind: 'warn', text: `Joining the last wire at the house end, your thumb brushes bare copper. ${p.V} V throws your hand back. (Every line worker since has learned the same.)` }] : []
    if (ph.Pt > LINE.stream) return { outcome: 'stalled', good: false, hurt: shock, lines: [...shockLine,
      { kind: 'narr', text: `The lamps light — and dim, as the wheel at the race slows under ${fmt(ph.Pt)} W. The stream gives about ${LINE.stream}. Fewer houses, or a bigger source.` }] }
    if (ph.J > LINE.jmax) return { outcome: 'overheat', good: false, hurt: shock, lose: { resin: 2 }, lines: [...shockLine,
      { kind: 'warn', text: `After an hour the line smells of burning resin: ${fmt(ph.J, 1)} A in every square millimetre of copper is heating it. You pull the wires before the thatch catches.` }] }
    if (ph.ratio >= 0.9) return { outcome: 'steady', good: true, hurt: shock, flags: ['grid:lit', `grid:houses:${p.n}`], lines: [...shockLine,
      { kind: 'narr', text: `At dusk, ${p.n} doorways glow at once along the street. ${fmt(ph.Vh)} V reaches the houses — ${Math.round(ph.ratio * 100)} % of what leaves the wheel; ${fmt(ph.Pline)} W warms the wire on the way.` }] }
    if (ph.ratio >= 0.75) return { outcome: 'dim', good: false, hurt: shock, lines: [...shockLine,
      { kind: 'narr', text: `The lamps light, but sullen and orange: only ${fmt(ph.Vh)} V of your ${p.V} V arrives. The line eats ${fmt(ph.Pline)} W. A thicker wire — or a higher voltage — would fix it.` }] }
    return { outcome: 'feeble', good: false, hurt: shock, lines: [...shockLine,
      { kind: 'narr', text: `A faint red thread in each lamp. Most of the voltage is lost in ${2 * LINE.dist} m of wire (${fmt(ph.Rl, 1)} Ω against the houses’ ${fmt(ph.Rh, 1)} Ω). At low voltage, the current must be large, and a large current loses its strength in a long wire.` }] }
  },
  numbers: (p, ph) => `${p.V} V, ${p.dia} mm copper, ${p.n} houses · R_line ${fmt(ph.Rl, 2)} Ω, R_houses ${fmt(ph.Rh, 1)} Ω · I ${fmt(ph.I, 2)} A · ${fmt(ph.Vh)} V at the houses (${Math.round(ph.ratio * 100)} %) · ${fmt(ph.Pline)} W lost · ${fmt(ph.kg, 1)} kg of copper`,
  skill: 'mining', hours: 8, stamina: 35,
  lessonNote: 'For the same power, a higher voltage means less current, less loss and less copper — which is why grids transmit at high voltage.',
}

/* ── 4. The windmill on the pass (ren-05) ──────────────────────────── */

const WIND = { rho: 1.225, cp: 0.3, mean: 6, cutIn: 3, cutOut: 25, genMax: 400, stormR: 1.5 }

function rayleigh(v: number, mean: number) {
  return (Math.PI / 2) * (v / (mean * mean)) * Math.exp((-Math.PI / 4) * (v / mean) ** 2)
}

export const WINDMILL: BenchDef = {
  id: 'wind', title: 'A windmill on the pass', know: 'ren-05', theory: 'ren-05',
  note: `The pass has a mean wind of about ${WIND.mean} m/s (Rayleigh-distributed), with storms above 25 · sail rotors reach Cp ≈ ${WIND.cp} · your dynamo can take about ${WIND.genMax} W before its windings scorch · without furling gear, sails larger than ${WIND.stormR} m radius do not survive the first storm`,
  formula: '$P = \\tfrac12\\rho\\pi R^2 v^3 C_p$ up to rated, $\\quad \\bar P = \\int P(v)\\,f(v)\\,dv$',
  params: [
    { key: 'R', label: 'Rotor radius', min: 0.5, max: 4, step: 0.25, unit: 'm', init: 1.5 },
    { key: 'vr', label: 'Rated wind (where output is capped)', min: 5, max: 14, step: 1, unit: 'm/s', init: 9 },
    { key: 'furl', label: 'Furling gear', min: 0, max: 1, step: 1, unit: '', init: 0, options: ['none', 'reefable sails'] },
  ],
  predict: { key: 'Pavg', label: 'Average power', unit: 'W', tol: 0.15, digits: 0 },
  physics: p => {
    const A = Math.PI * p.R * p.R
    const k = 0.5 * WIND.rho * A * WIND.cp
    const Pr = k * p.vr ** 3
    let Pavg = 0
    for (let v = 0.05; v < 30; v += 0.05) {
      let P = 0
      if (v >= WIND.cutIn && v < WIND.cutOut) P = Math.min(k * v ** 3, Pr)
      Pavg += P * rayleigh(v, WIND.mean) * 0.05
    }
    return { A, Pr, Pavg, cf: Pavg / Math.max(Pr, 1e-9), day: (Pavg * 24) / 1000 }
  },
  rows: (_p, ph) => [
    { label: 'Swept area', value: `${fmt(ph.A, 2)} m²` },
    { label: 'Rated power', value: `${fmt(ph.Pr, 0)} W`, warn: ph.Pr > WIND.genMax ? 'more than the dynamo can take' : undefined },
    { label: 'Average power', value: `${fmt(ph.Pavg, 0)} W` },
    { label: 'Capacity factor', value: `${Math.round(ph.cf * 100)} %` },
    { label: 'Energy per day', value: `${fmt(ph.day, 2)} kWh` },
  ],
  needs: p => ({ wood: Math.ceil(2 + 3 * p.R * p.R), hide: Math.ceil(p.R * p.R), cord: 3, iron: 1 }),
  tools: ['dynamo'],
  judge: (p, ph) => {
    if (!p.furl && p.R > WIND.stormR) return { outcome: 'wrecked', good: false, lose: { dynamo: 1 }, lines: [
      { kind: 'warn', text: `For eleven days it turns beautifully. On the twelfth a storm comes over the pass; with no way to spill the wind, the sails drive the rotor past anything the frame can bear. You find the arms scattered down the scree and the dynamo smashed. (Real mills reefed their sails, or turned out of the wind.)` }] }
    if (ph.Pr > WIND.genMax) return { outcome: 'scorched', good: false, lose: { dynamo: 1 }, lines: [
      { kind: 'warn', text: `In the first strong wind the mill delivers ${fmt(ph.Pr, 0)} W into a dynamo built for about ${WIND.genMax}. The windings smoke and fuse. A turbine’s rated wind speed must match its generator — capping output earlier would have cost little energy.` }] }
    if (ph.Pavg < 20) return { outcome: 'feeble', good: false, lines: [
      { kind: 'narr', text: `It turns, when the wind blows, but averages only ${fmt(ph.Pavg, 0)} W. Power grows with the square of the radius: a bigger rotor catches far more.` }] }
    return { outcome: 'turning', good: true, flags: ['windmill:turning'], lines: [
      { kind: 'narr', text: `The sails turn steadily over the pass, day and night. Averaged over the weather it gives ${fmt(ph.Pavg, 0)} W — ${fmt(ph.day, 2)} kWh a day — from wind that blew through Kaelmar unnoticed for a thousand years.` }] }
  },
  numbers: (p, ph) => `R ${p.R} m, rated at ${p.vr} m/s, ${p.furl ? 'reefable' : 'fixed'} sails · P_rated = ½ρπR²v³Cp = ${fmt(ph.Pr, 0)} W · average over a Rayleigh wind of ${WIND.mean} m/s: ${fmt(ph.Pavg, 0)} W (capacity factor ${Math.round(ph.cf * 100)} %)`,
  skill: 'woodwork', hours: 10, stamina: 40,
  lessonNote: 'Wind power grows with the cube of speed and the square of the rotor radius; the rated speed and survival in storms are design choices.',
}

/* ── 5. The governor (adv-01) ──────────────────────────────────────── */

const GOV = { tm: 4, tg: 1, T: 0.6, d: 0.2 }

function simulateGov(K: number, D: number) {
  const dt = 0.005, n = Math.round(GOV.T / dt)
  const buf: number[] = new Array(n + 1).fill(0)
  let x = 0, g = 0, xp = 0, mn = 0
  const tail: number[] = []
  const N = Math.round(60 / dt)
  for (let k = 0; k < N; k++) {
    const dx = k ? (x - xp) / dt : 0
    xp = x
    let u = -K * (x + D * dx)
    u = Math.max(-1, Math.min(1, u))
    buf.push(u)
    const ud = buf.shift() as number
    g += (dt / GOV.tg) * (ud - g)
    x += (dt / GOV.tm) * (g - GOV.d - x)
    mn = Math.min(mn, x)
    if (k > N - Math.round(20 / dt)) tail.push(x)
  }
  const amp = (Math.max(...tail) - Math.min(...tail)) / 2
  return { x, amp, mn }
}

export const GOVERNOR: BenchDef = {
  id: 'governor', title: 'A governor for the wheel', know: 'adv-01', theory: 'adv-01',
  note: `When the houses switch on, the wheel’s load jumps by ${GOV.d * 100} % of its power. The wheel’s speed responds with a ${GOV.tm} s time constant; the sluice gate takes ${GOV.tg} s to move, and the water ${GOV.T} s to reach the wheel. Two lead balls on hinged arms (Watt’s flyball governor) move the gate in proportion to the speed error; a dashpot of oil adds damping`,
  formula: '$\\Delta\\omega_{ss} = \\dfrac{d}{1 + K}$, $\\quad u = -K\\left(\\Delta\\omega + D\\,\\dfrac{d\\Delta\\omega}{dt}\\right)$',
  params: [
    { key: 'K', label: 'Governor gain K', min: 0, max: 20, step: 0.5, unit: '', init: 4 },
    { key: 'D', label: 'Dashpot damping D', min: 0, max: 3, step: 0.1, unit: 's', init: 0 },
  ],
  predict: { key: 'drop', label: 'Steady speed drop', unit: '%', tol: 0.1, digits: 1 },
  physics: p => {
    const s = simulateGov(p.K, p.D)
    return { drop: (GOV.d / (1 + p.K)) * 100, dip: -s.mn * 100, amp: s.amp * 100, simDrop: -s.x * 100 }
  },
  rows: (_p, ph) => [
    { label: 'Steady speed drop', value: `${fmt(ph.drop, 1)} %`, warn: ph.drop > 5 ? 'sluggish' : undefined },
    { label: 'Deepest dip after the step', value: `${fmt(ph.dip, 1)} %` },
    { label: 'Oscillation that persists', value: `±${fmt(ph.amp, 2)} %`, warn: ph.amp > 0.5 ? 'hunting' : undefined },
  ],
  needs: () => ({ lead: 2, iron: 1, wood: 3, cord: 2 }),
  requires: [{ flag: 'dynamo:running', label: 'a running dynamo' }],
  judge: (p, ph) => {
    if (ph.amp > 0.5) return { outcome: 'hunting', good: false, lines: [
      { kind: 'warn', text: `The balls fly out, the gate slams shut; the wheel slows, the balls fall, the gate flies open — and again, and again. The lamps pulse in the houses. Maxwell analysed exactly this “hunting” in 1868: too much gain with a delay in the loop, and correction arrives too late.${p.D === 0 ? ' Some damping would help.' : ''}` }] }
    if (ph.drop > 5) return { outcome: 'sluggish', good: false, lines: [
      { kind: 'narr', text: `When the houses switch on, the wheel slows and stays slow — ${fmt(ph.drop, 1)} % below its speed. The governor works, but gently: a proportional governor always leaves some droop, and more gain makes it smaller.` }] }
    return { outcome: 'steady', good: true, flags: ['governor:steady'], lines: [
      { kind: 'narr', text: `The houses switch on; the wheel dips ${fmt(ph.dip, 1)} %, the balls swing out, the gate opens, and within seconds the speed settles ${fmt(ph.drop, 1)} % low and holds. The lamps hardly flicker.` }] }
  },
  numbers: (p, ph) => `K ${p.K}, D ${p.D} s · steady drop d/(1+K) = ${fmt(ph.drop, 1)} % · deepest dip ${fmt(ph.dip, 1)} % · persistent oscillation ±${fmt(ph.amp, 2)} %`,
  skill: 'woodwork', hours: 4, stamina: 15,
  lessonNote: 'Feedback reduces error by 1 + K, but with delay in the loop, too much gain makes it oscillate; damping buys back stability.',
}

export const BENCHES: BenchDef[] = [GLOW, DYNAMO, LINEBENCH, WINDMILL, GOVERNOR]
export const BENCH_BY_ID = Object.fromEntries(BENCHES.map(b => [b.id, b])) as Record<string, BenchDef>

export function initPlan(b: BenchDef): Plan {
  return Object.fromEntries(b.params.map(p => [p.key, p.init]))
}

export function benchReady(w: World, b: BenchDef, p: Plan, known: string[]) {
  const missing: string[] = []
  if (!known.includes(b.know)) return { ok: false, sealed: true, missing }
  if (w.region !== 'village') missing.push('be in the village')
  for (const t of b.tools ?? []) if (!(w.inv[t] ?? 0)) missing.push(ITEMS[t].name.toLowerCase())
  for (const r of b.requires ?? []) if (!w.flags.includes(r.flag)) missing.push(r.label)
  for (const [k, n] of Object.entries(b.needs(p)) as [ItemId, number][]) {
    const have = w.inv[k] ?? 0
    if (have < n) missing.push(`${n - have} more ${ITEMS[k].name.toLowerCase()}`)
  }
  if (w.stamina < b.stamina) missing.push('rest first')
  return { ok: missing.length === 0, sealed: false, missing }
}

export interface BenchResult { w: World; out: Out[]; outcome: string; good: boolean; predictedWell: boolean }

export function buildBench(w0: World, b: BenchDef, p: Plan, predicted: number | null, known: string[]): BenchResult {
  const out: Out[] = []
  const ready = benchReady(w0, b, p, known)
  if (!ready.ok) {
    out.push({ kind: 'warn', text: ready.sealed ? 'You do not know how to build this yet.' : `You still need: ${ready.missing.join(', ')}.` })
    return { w: w0, out, outcome: 'none', good: false, predictedWell: false }
  }
  const w: World = structuredClone(w0)
  w.tick += 1
  for (const [k, n] of Object.entries(b.needs(p)) as [ItemId, number][]) { w.inv[k] = (w.inv[k] ?? 0) - n; out.push({ kind: 'loss', text: `−${n} ${ITEMS[k].name}` }) }
  const ph = b.physics(p)
  const actual = ph[b.predict.key]
  let predictedWell = false
  if (predicted !== null) {
    predictedWell = Math.abs(actual) > 1e-9 ? Math.abs(predicted - actual) / Math.abs(actual) <= b.predict.tol : Math.abs(predicted) < 1e-9
    out.push(predictedWell
      ? { kind: 'skill', text: `Your plan held: you predicted ${predicted} ${b.predict.unit}; it came out at ${actual.toFixed(b.predict.digits)}.` }
      : { kind: 'warn', text: `You predicted ${predicted} ${b.predict.unit}; it came out at ${actual.toFixed(b.predict.digits)}. The journal has the working.` })
    if (predictedWell && w.stats.mind < 20) { w.stats.mind += 1; out.push({ kind: 'skill', text: `Mind grows to ${w.stats.mind}.` }) }
  }
  const j = b.judge(p, ph)
  out.push(...j.lines)
  for (const f of j.flags ?? []) {
    if (f.startsWith('grid:houses:')) w.flags = w.flags.filter(x => !x.startsWith('grid:houses:'))
    if (!w.flags.includes(f)) w.flags.push(f)
  }
  for (const [k, n] of Object.entries(j.gain ?? {}) as [ItemId, number][]) { w.inv[k] = (w.inv[k] ?? 0) + n; out.push({ kind: 'gain', text: `+${n} ${ITEMS[k].name}` }) }
  for (const [k, n] of Object.entries(j.lose ?? {}) as [ItemId, number][]) { const had = w.inv[k] ?? 0; if (had > 0) { w.inv[k] = Math.max(0, had - n); out.push({ kind: 'loss', text: `−${Math.min(had, n)} ${ITEMS[k].name}` }) } }
  if (j.hurt) { w.health = Math.max(1, w.health - j.hurt); out.push({ kind: 'warn', text: `−${j.hurt} health` }) }
  w.journal = [...(w.journal ?? []), { day: w.day, kind: j.good ? 'build' as const : 'failure' as const, title: `${b.title} — ${j.outcome}`, text: b.lessonNote, numbers: b.numbers(p, ph), lesson: b.know }].slice(-80)
  const before = skillLevel(w.skills[b.skill])
  w.skills[b.skill] += 6 + b.hours
  const after = skillLevel(w.skills[b.skill])
  if (after > before) out.push({ kind: 'skill', text: `${b.skill[0].toUpperCase() + b.skill.slice(1)} rises to ${after}.` })
  w.hour += b.hours
  w.stamina = Math.max(0, w.stamina - b.stamina)
  w.food = Math.max(0, w.food - 3 * b.hours)
  if (w.hour >= 24) { w.day += 1; w.hour -= 24 }
  w.log = [...w.log, out].slice(-40)
  return { w, out, outcome: j.outcome, good: j.good, predictedWell }
}
