import { useState } from 'react'
import { Readout, Segmented, Slider } from '../ui/Control'

/* Volta's pile, 1800.
   Cell EMF is the difference of the two standard electrode potentials,
   which is the ideal open-circuit value. A real brine pile delivers
   less, because polarisation at the electrodes and the resistance of
   the wet card both oppose the reaction — so the internal resistance
   is a parameter here, not a detail. */

type Pair = 'zn-cu' | 'zn-ag' | 'zn-fe' | 'cu-ag'

const PAIRS: Record<Pair, { label: string; emf: number; a: string; b: string; ca: string; cb: string }> = {
  'zn-cu': { label: 'Zinc / Copper', emf: 1.10, a: 'Zn', b: 'Cu', ca: '#9aa6b8', cb: '#c2703c' },
  'zn-ag': { label: 'Zinc / Silver', emf: 1.56, a: 'Zn', b: 'Ag', ca: '#9aa6b8', cb: '#d6dbe4' },
  'zn-fe': { label: 'Zinc / Iron', emf: 0.32, a: 'Zn', b: 'Fe', ca: '#9aa6b8', cb: '#7d8591' },
  'cu-ag': { label: 'Copper / Silver', emf: 0.46, a: 'Cu', b: 'Ag', ca: '#c2703c', cb: '#d6dbe4' },
}

export function VoltaicPile() {
  const [pair, setPair] = useState<Pair>('zn-cu')
  const [n, setN] = useState(12)
  const [rCell, setRCell] = useState(6)
  const [load, setLoad] = useState(100)

  const m = PAIRS[pair]
  const emf = n * m.emf
  const rInt = n * rCell
  const I = emf / (rInt + load)
  const vTerm = emf - I * rInt
  const pLoad = I * I * load
  const efficiency = (load / (load + rInt)) * 100

  const shown = Math.min(n, 14)

  return (
    <div className="sim">
      <div className="sim-stage">
        <svg viewBox="0 0 330 250" className="sim-svg" role="img" aria-label="A voltaic pile of alternating metal discs separated by brine-soaked card">
          {/* the stack */}
          {Array.from({ length: shown }).map((_, k) => {
            const y = 222 - k * 14
            return (
              <g key={k}>
                <rect x="118" y={y} width="86" height="5" rx="1.5" fill={m.ca} />
                <rect x="118" y={y - 4} width="86" height="3" rx="1" fill="#4a5f52" opacity=".85" />
                <rect x="118" y={y - 9} width="86" height="5" rx="1.5" fill={m.cb} />
              </g>
            )
          })}
          {n > shown && (
            <text x="161" y={222 - shown * 14 - 4} className="sim-lbl" fill="#7b8aa6" textAnchor="middle">
              ⋮ {n - shown} more pairs
            </text>
          )}
          <g>
            <line x1="204" y1="224" x2="218" y2="224" stroke={m.ca} strokeWidth="2" />
            <text x="223" y="227" className="sim-lbl" fill="#aebad2">{m.a}</text>
            <line x1="204" y1="219" x2="218" y2="219" stroke="#4a5f52" strokeWidth="2" />
            <text x="223" y="217" className="sim-lbl" fill="#7b8aa6">brine</text>
            <line x1="204" y1="214" x2="218" y2="214" stroke={m.cb} strokeWidth="2" />
            <text x="223" y="207" className="sim-lbl" fill="#aebad2">{m.b}</text>
          </g>

          {/* terminals and external circuit */}
          <path d={`M 118 ${222 - shown * 14 + 2} H 60 V 120`} fill="none" stroke="#223049" strokeWidth="2.5" />
          <path d="M 118 226 H 60 V 160" fill="none" stroke="#223049" strokeWidth="2.5" />
          <path d="M 44 128 l 7 -9 l 9 18 l 9 -18 l 9 18 l 9 -18 l 7 9"
            fill="none" stroke="#9fb4d8" strokeWidth="2.5" transform="translate(16 12)" />
          <text x="18" y="112" className="sim-lbl" fill="#aebad2">{load} Ω</text>
          <text x="92" y={222 - shown * 14 - 2} className="sim-lbl" fill="#67e8f9">+</text>
          <text x="96" y="238" className="sim-lbl" fill="#f472b6">−</text>

          {/* glow proportional to delivered power */}
          <circle cx="76" cy="140" r={6 + Math.min(14, pLoad * 90)}
            fill="#fbbf24" opacity={Math.min(0.55, pLoad * 4)} />
        </svg>
      </div>

      <div className="sim-panel">
        <Segmented<Pair> value={pair} onChange={setPair}
          options={[{ id: 'zn-cu', label: 'Zn/Cu' }, { id: 'zn-ag', label: 'Zn/Ag' }, { id: 'zn-fe', label: 'Zn/Fe' }, { id: 'cu-ag', label: 'Cu/Ag' }]} />
        <Slider label="pairs of discs" value={n} min={1} max={60} step={1} unit="" onChange={setN} format={v => v.toFixed(0)} />
        <Slider label="resistance per cell" value={rCell} min={0.5} max={30} step={0.5} unit=" Ω" onChange={setRCell} />
        <Slider label="external load" value={load} min={1} max={2000} step={1} unit=" Ω" onChange={setLoad} format={v => v.toFixed(0)} />
        <div className="readouts">
          <Readout label="open-circuit EMF" value={emf.toFixed(2)} unit=" V" tone="var(--arc)" />
          <Readout label="terminal voltage" value={vTerm.toFixed(2)} unit=" V" tone="var(--cyan)" />
          <Readout label="current" value={I >= 0.01 ? (I * 1000).toFixed(0) : (I * 1e6).toFixed(0)}
            unit={I >= 0.01 ? ' mA' : ' µA'} tone="var(--ember)" />
          <Readout label="delivered to load" value={(efficiency).toFixed(0)} unit=" %" tone="var(--flux)" />
        </div>
        <p className="tiny dim" style={{ margin: 0 }}>
          {m.label}: {m.emf.toFixed(2)} V per pair from the electrode potentials. Adding discs raises
          the EMF in proportion — but it also adds internal resistance in proportion, so with a fixed
          load the current climbs towards a ceiling rather than without limit.
        </p>
        <p className="tiny dim" style={{ margin: 0 }}>
          Try a 10 Ω load with 40 pairs: the terminal voltage collapses to a fraction of the EMF.
          That is the problem that made the pile useless as a power source, and the reason
          Faraday&rsquo;s generator mattered so much.
        </p>
      </div>
    </div>
  )
}
