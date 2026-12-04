import { useMemo, useState } from 'react'
import { Readout, Slider } from '../ui/Control'
import { DIELECTRICS, DIELECTRIC_BY_ID, type DielectricId, EPS0, erEffective } from '../../lib/dielectrics'

/* Parallel-plate capacitor bench. Every readout is computed from
   C = ε₀εᵣA/d, Q = CV, E = V/d and W = ½CV², with the dielectric's
   breakdown field as a hard limit. Fringing is ignored, which is good
   when the gap is small compared with the plate size — the instrument
   says so when that stops being true. */

const fmt = (x: number, unit: string) => {
  const a = Math.abs(x)
  const pre: [number, string][] = [[1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p']]
  for (const [s, p] of pre) if (a >= s || s === 1e-12) return `${(x / s).toPrecision(3)} ${p}${unit}`
  return `${x} ${unit}`
}

export function CapacitorLab() {
  const [mat, setMat] = useState<DielectricId>('pp')
  const [areaCm2, setArea] = useState(100)
  const [gapLog, setGapLog] = useState(Math.log10(20))   // µm, log scale
  const [V, setV] = useState(200)

  const d = DIELECTRIC_BY_ID[mat]
  const gapUm = Math.pow(10, gapLog)
  const gap = gapUm * 1e-6
  const A = areaCm2 * 1e-4
  const E = V / gap                                 // V/m
  const EMV = E / 1e6
  const er = erEffective(d, EMV)
  const C = EPS0 * er * A / gap
  const Q = C * V
  const W = 0.5 * C * V * V
  const density = 0.5 * EPS0 * er * E * E            // J/m³
  const margin = d.ebd / Math.max(EMV, 1e-9)
  const broken = EMV > d.ebd
  const fringe = gap / Math.sqrt(A) > 0.05

  // drawing: gap rendered on a compressed log scale so 2 µm and 5 mm both read
  const gapPx = useMemo(() => 18 + (Math.log10(gapUm) - Math.log10(2)) / (Math.log10(5000) - Math.log10(2)) * 110, [gapUm])
  const plateW = 120 + Math.sqrt(areaCm2) * 9
  const cx = 210, top = 112 - gapPx / 2, bot = 112 + gapPx / 2
  const nLines = Math.min(14, Math.max(2, Math.round(Math.log10(1 + EMV * 10) * 6)))
  const nCharges = Math.min(16, Math.max(2, Math.round(Math.log10(1 + Q * 1e9) * 4)))

  return (
    <div className="sim">
      <div className="sim-stage">
        <svg viewBox="0 0 420 230" className={`sim-svg ${broken ? 'cap-broken' : ''}`} role="img" aria-label="Parallel plate capacitor, side view">
          {/* dielectric */}
          <rect x={cx - plateW / 2} y={top} width={plateW} height={gapPx} fill={d.colour} opacity={mat === 'air' ? 0.25 : 0.55} />
          {/* field lines */}
          {Array.from({ length: nLines }).map((_, i) => {
            const x = cx - plateW / 2 + ((i + 0.5) / nLines) * plateW
            return <line key={i} x1={x} y1={top + 3} x2={x} y2={bot - 3} stroke={broken ? '#f87171' : '#818cf8'} strokeWidth="1.2" opacity=".75" markerEnd="url(#capArr)" />
          })}
          {fringe && <>
            <path d={`M ${cx - plateW / 2} ${top + 2} q -22 ${gapPx / 2} 0 ${gapPx - 4}`} fill="none" stroke="#818cf8" strokeWidth="1" opacity=".5" strokeDasharray="3 3" />
            <path d={`M ${cx + plateW / 2} ${top + 2} q 22 ${gapPx / 2} 0 ${gapPx - 4}`} fill="none" stroke="#818cf8" strokeWidth="1" opacity=".5" strokeDasharray="3 3" />
          </>}
          <defs>
            <marker id="capArr" markerWidth="6" markerHeight="6" refX="3" refY="5" orient="auto">
              <path d="M0 0 L6 0 L3 6 z" fill={broken ? '#f87171' : '#818cf8'} />
            </marker>
          </defs>
          {/* plates */}
          <rect x={cx - plateW / 2} y={top - 7} width={plateW} height="7" rx="1.5" fill="#c2703c" />
          <rect x={cx - plateW / 2} y={bot} width={plateW} height="7" rx="1.5" fill="#c2703c" />
          {Array.from({ length: nCharges }).map((_, i) => {
            const x = cx - plateW / 2 + ((i + 0.5) / nCharges) * plateW
            return (
              <g key={i}>
                <text x={x} y={top - 10} className="sim-lbl" fill="#fca5a5" textAnchor="middle">+</text>
                <text x={x} y={bot + 20} className="sim-lbl" fill="#93c5fd" textAnchor="middle">−</text>
              </g>
            )
          })}
          {/* leads */}
          <path d={`M ${cx} ${top - 7} V 18 H 40 V 112`} fill="none" stroke="#223049" strokeWidth="2" />
          <path d={`M ${cx} ${bot + 7} V 212 H 40 V 132`} fill="none" stroke="#223049" strokeWidth="2" />
          <line x1="28" y1="112" x2="52" y2="112" stroke="#9fb4d8" strokeWidth="3.5" />
          <line x1="33" y1="130" x2="47" y2="130" stroke="#9fb4d8" strokeWidth="6" />
          <text x="12" y="98" className="sim-lbl" fill="#aebad2">{V} V</text>
          <text x={cx + plateW / 2 + 8} y="116" className="sim-lbl" fill="#7b8aa6">d = {gapUm >= 1000 ? `${(gapUm / 1000).toFixed(2)} mm` : `${gapUm.toPrecision(3)} µm`}</text>
          {broken && <text x={cx} y="226" className="sim-lbl" fill="#f87171" textAnchor="middle">BREAKDOWN — field exceeds {d.ebd} MV/m</text>}
        </svg>
        <p className="tiny dim" style={{ margin: '.4rem 0 0' }}>{d.note}</p>
      </div>

      <div className="sim-panel">
        <label className="ctl">
          <div className="ctl-head"><span className="ctl-label">dielectric</span>
            <output className="ctl-value mono">εr {er < 10 ? er.toFixed(2) : Math.round(er)}</output></div>
          <select className="forge-select" value={mat} onChange={e => setMat(e.target.value as DielectricId)}>
            {DIELECTRICS.map(x => <option key={x.id} value={x.id}>{x.label}</option>)}
          </select>
        </label>
        <Slider label="plate area" value={areaCm2} min={1} max={400} step={1} unit=" cm²" onChange={setArea} format={v => v.toFixed(0)} />
        <Slider label="gap (log scale)" value={gapLog} min={Math.log10(2)} max={Math.log10(5000)} step={0.01} unit=""
          onChange={setGapLog} format={() => gapUm >= 1000 ? `${(gapUm / 1000).toFixed(2)} mm` : `${gapUm.toPrecision(3)} µm`} />
        <Slider tex="V" value={V} min={0} max={2000} step={5} unit=" V" onChange={setV} format={v => v.toFixed(0)} />
        <div className="readouts">
          <Readout label="capacitance" value={fmt(C, 'F').split(' ')[0]} unit={' ' + fmt(C, 'F').split(' ')[1]} tone="var(--arc)" />
          <Readout label="charge" value={fmt(Q, 'C').split(' ')[0]} unit={' ' + fmt(Q, 'C').split(' ')[1]} tone="var(--cyan)" />
          <Readout label="field" value={EMV < 0.1 ? (E / 1e3).toFixed(1) : EMV.toFixed(2)} unit={EMV < 0.1 ? ' kV/m' : ' MV/m'} tone={broken ? 'var(--fault)' : 'var(--plasma)'} />
          <Readout label="stored energy" value={fmt(W, 'J').split(' ')[0]} unit={' ' + fmt(W, 'J').split(' ')[1]} tone="var(--ember)" />
          <Readout label="energy density" value={density >= 1e3 ? (density / 1e3).toFixed(1) : density.toFixed(1)} unit={density >= 1e3 ? ' kJ/m³' : ' J/m³'} tone="var(--flux)" />
          <Readout label="breakdown margin" value={broken ? '<1' : margin > 99 ? '>99' : margin.toFixed(1)} unit="×" tone={margin < 2 ? 'var(--fault)' : margin < 4 ? 'var(--ember)' : 'var(--flux)'} />
        </div>
        {mat === 'x7r' && V > 0 && (
          <p className="tiny" style={{ margin: 0, color: 'var(--ember)' }}>
            X7R at {EMV.toFixed(2)} MV/m: permittivity has fallen to {Math.round(er / d.er * 100)} % of its zero-bias value.
          </p>
        )}
        {fringe && <p className="tiny dim" style={{ margin: 0 }}>Gap is no longer small against the plate size: fringing adds capacitance the formula does not count.</p>}
        <p className="tiny dim" style={{ margin: 0 }}>
          Notice the energy density: it depends only on the material and the field, ½εE², never on area or gap.
          Geometry decides how much capacitance you get; the dielectric decides how much energy a given volume can hold.
        </p>
      </div>
    </div>
  )
}
