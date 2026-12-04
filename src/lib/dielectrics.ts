/* Typical dielectric properties, shared by the capacitor instrument and
   the Capacitor Bench trial so the two can never disagree.

   Breakdown figures are representative of thin, good-quality material and
   vary a great deal with thickness, area, temperature and manufacturer;
   the trial applies a safety factor on top of them for that reason. The
   Class 2 ceramic models are deliberately simple — a linear loss of
   permittivity with field and with temperature — but they reproduce the
   behaviour that matters for design: an X7R part can lose most of its
   capacitance at its rated voltage. */

export type DielectricId = 'air' | 'ptfe' | 'pp' | 'paper' | 'mica' | 'c0g' | 'x7r'

export interface Dielectric {
  id: DielectricId
  label: string
  er: number          // relative permittivity, small-signal, 25 °C
  ebd: number         // breakdown strength, MV/m
  minUm: number       // thinnest practical layer, µm
  colour: string
  note: string
}

export const DIELECTRICS: Dielectric[] = [
  { id: 'air', label: 'Air', er: 1.0006, ebd: 3, minUm: 20, colour: '#1a2436',
    note: 'The reference. Self-healing after breakdown, which is why air-gap and vacuum capacitors are used at very high voltage.' },
  { id: 'ptfe', label: 'PTFE', er: 2.1, ebd: 60, minUm: 10, colour: '#3a4152',
    note: 'Extremely low loss and leakage. Expensive; used where stability and low dielectric absorption matter most.' },
  { id: 'pp', label: 'Polypropylene film', er: 2.2, ebd: 500, minUm: 2, colour: '#3b5a73',
    note: 'The workhorse of power electronics: low loss, stable, self-healing when metallised. Thin film rolled to enormous area.' },
  { id: 'paper', label: 'Oil-impregnated paper', er: 3.5, ebd: 40, minUm: 10, colour: '#6b5a3a',
    note: 'The traditional power-capacitor dielectric, largely displaced by film.' },
  { id: 'mica', label: 'Mica', er: 6, ebd: 120, minUm: 10, colour: '#5d5470',
    note: 'Stable and precise, used in RF and high-voltage pulse work. Natural mineral; cannot be made very thin cheaply.' },
  { id: 'c0g', label: 'C0G ceramic (Class 1)', er: 65, ebd: 20, minUm: 2, colour: '#4a6b5a',
    note: 'Temperature- and voltage-stable to within tens of ppm. The right choice for timing and filters.' },
  { id: 'x7r', label: 'X7R ceramic (Class 2)', er: 3000, ebd: 15, minUm: 2, colour: '#7a4a3a',
    note: 'Enormous permittivity — which falls sharply with applied field and with temperature. Fine for decoupling; treacherous for anything else.' },
]

export const DIELECTRIC_BY_ID = Object.fromEntries(DIELECTRICS.map(d => [d.id, d])) as Record<DielectricId, Dielectric>

const EPS0 = 8.854e-12

/** Effective relative permittivity at a given field (MV/m) and temperature (°C). */
export function erEffective(d: Dielectric, fieldMVm: number, tempC = 25): number {
  if (d.id === 'x7r') {
    const bias = Math.max(0.2, 1 - 0.1 * Math.abs(fieldMVm))       // −10 % per MV/m, floored
    const temp = 1 - 0.1 * Math.max(0, tempC - 25) / 45             // about −10 % by 70 °C
    return d.er * bias * temp
  }
  if (d.id === 'pp') return d.er * (1 - 2e-4 * (tempC - 25))      // ≈ −200 ppm/K
  if (d.id === 'mica') return d.er * (1 + 5e-5 * (tempC - 25))
  return d.er
}

/** Parallel-plate capacitance in farads, ignoring fringing. */
export function capacitance(d: Dielectric, areaM2: number, gapM: number, volts = 0, tempC = 25): number {
  const field = gapM > 0 ? volts / gapM / 1e6 : 0
  return EPS0 * erEffective(d, field, tempC) * areaM2 / gapM
}

export { EPS0 }
