import { Inline } from '../../lib/Markup'
import type { ReactNode } from 'react'
import type { FigureId } from '../../registry'

/** Technical illustrations drawn as SVG so they stay crisp, themeable
 *  and version-controllable. Register a new one here and reference it
 *  from a lesson with { kind: 'figure', figure: '<name>' }. */
const FIGURES: Record<FigureId, () => ReactNode> = {

  'torsion-balance': () => (
    <svg viewBox="0 0 400 210" className="fig-svg" role="img"
      aria-label="Coulomb's torsion balance: a suspended horizontal rod carrying a charged sphere, deflected by a fixed charged sphere">
      <line x1="200" y1="14" x2="200" y2="96" stroke="#5b6b8c" strokeWidth="1.5" strokeDasharray="4 3" />
      <rect x="186" y="6" width="28" height="10" rx="2" fill="#2a3a58" stroke="#4a5d82" />
      <text x="228" y="56" className="fig-t">torsion fibre</text>
      <text x="228" y="70" className="fig-t fig-dim">restoring torque ∝ twist</text>
      <g transform="rotate(-14 200 100)">
        <line x1="128" y1="100" x2="272" y2="100" stroke="#8c9ab5" strokeWidth="3" />
        <circle cx="128" cy="100" r="11" fill="#ef5f5f" stroke="#0b1020" strokeWidth="1.5" />
        <text x="128" y="104" className="fig-t fig-c" textAnchor="middle">+</text>
        <rect x="262" y="92" width="18" height="16" rx="2" fill="#39496b" />
      </g>
      <circle cx="96" cy="152" r="11" fill="#ef5f5f" stroke="#0b1020" strokeWidth="1.5" />
      <text x="96" y="156" className="fig-t fig-c" textAnchor="middle">+</text>
      <text x="60" y="184" className="fig-t">fixed sphere</text>
      <path d="M 112 140 L 124 116" stroke="#38bdf8" strokeWidth="2" markerEnd="url(#fa)" />
      <text x="140" y="134" className="fig-t fig-a">F</text>
      <defs>
        <marker id="fa" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0 0 L8 4 L0 8 z" fill="#38bdf8" />
        </marker>
      </defs>
      <text x="200" y="202" className="fig-t fig-dim" textAnchor="middle">
        the twist angle measures the force — resolution of order a micronewton
      </text>
    </svg>
  ),

  'drift-velocity': () => (
    <svg viewBox="0 0 400 150" className="fig-svg" role="img"
      aria-label="Electrons in a conductor undergoing rapid random motion with a slow net drift along the applied field">
      <rect x="20" y="40" width="360" height="62" rx="6" fill="#0d1526" stroke="#2a3a58" />
      <path d="M 40 71 l 10 -13 l 12 22 l 14 -24 l 11 19 l 13 -16 l 12 20 l 14 -22 l 11 17 l 13 -14 l 12 19 l 14 -21 l 11 16 l 13 -12 l 12 18 l 14 -20 l 11 15 l 13 -11 l 12 17"
        fill="none" stroke="#67e8f9" strokeWidth="1.6" opacity="0.85" />
      <path d="M 40 92 H 330" stroke="#fbbf24" strokeWidth="2" markerEnd="url(#da)" />
      <defs>
        <marker id="da" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
          <path d="M0 0 L9 4.5 L0 9 z" fill="#fbbf24" />
        </marker>
      </defs>
      <text x="200" y="26" className="fig-t" textAnchor="middle">random speed ≈ 1.6×10⁶ m/s (Fermi velocity)</text>
      <text x="200" y="124" className="fig-t fig-w" textAnchor="middle">drift speed ≈ 10⁻⁴ m/s, along the field</text>
      <text x="200" y="142" className="fig-t fig-dim" textAnchor="middle">
        the signal travels near the speed of light; the electrons do not
      </text>
    </svg>
  ),

  'faraday-ring': () => (
    <svg viewBox="0 0 400 200" className="fig-svg" role="img"
      aria-label="Faraday's induction ring: two windings on one iron ring, a battery and switch on the primary, a galvanometer on the secondary">
      <ellipse cx="200" cy="100" rx="78" ry="62" fill="none" stroke="#5a4a32" strokeWidth="16" />
      <ellipse cx="200" cy="100" rx="78" ry="62" fill="none" stroke="#7a6442" strokeWidth="2" />
      {[-1, 0, 1].map(k => (
        <ellipse key={`p${k}`} cx={132} cy={100 + k * 26} rx={13} ry={9}
          fill="none" stroke="#b47b3f" strokeWidth="3" />
      ))}
      {[-1, 0, 1].map(k => (
        <ellipse key={`s${k}`} cx={268} cy={100 + k * 26} rx={13} ry={9}
          fill="none" stroke="#b47b3f" strokeWidth="3" />
      ))}
      <path d="M 120 128 V 176 H 44 V 72 H 120 V 72" fill="none" stroke="#223049" strokeWidth="2" />
      <line x1="30" y1="112" x2="58" y2="112" stroke="#9fb4d8" strokeWidth="3.5" />
      <line x1="37" y1="126" x2="51" y2="126" stroke="#9fb4d8" strokeWidth="6" />
      <circle cx="80" cy="176" r="2.5" fill="#9fb4d8" />
      <circle cx="104" cy="176" r="2.5" fill="#9fb4d8" />
      <line x1="80" y1="176" x2="103" y2="166" stroke="#67e8f9" strokeWidth="2" />
      <text x="70" y="196" className="fig-t fig-dim">make / break</text>
      <path d="M 280 128 V 176 H 356 V 72 H 280 V 72" fill="none" stroke="#223049" strokeWidth="2" />
      <circle cx="356" cy="124" r="15" fill="#0b1322" stroke="#36486b" strokeWidth="2" />
      <line x1="356" y1="124" x2="364" y2="112" stroke="#67e8f9" strokeWidth="2" />
      <text x="330" y="156" className="fig-t fig-a">G</text>
      <text x="200" y="192" className="fig-t fig-dim" textAnchor="middle">
        the needle kicks only at make and at break — never while the current is steady
      </text>
    </svg>
  ),


  'oersted-needle': () => (
    <svg viewBox="0 0 400 180" className="fig-svg" role="img"
      aria-label="A compass needle beside a current-carrying wire, deflecting perpendicular to it">
      <line x1="40" y1="60" x2="360" y2="60" stroke="#8c9ab5" strokeWidth="4" />
      <path d="M 300 60 l -14 -5 v 10 z" fill="#38bdf8" />
      <text x="200" y="44" className="fig-t fig-a" textAnchor="middle">current I</text>
      {[120, 200, 280].map(cx => (
        <g key={cx}>
          <ellipse cx={cx} cy="60" rx="34" ry="13" fill="none" stroke="#818cf8" strokeWidth="1.2" opacity=".55" />
          <ellipse cx={cx} cy="60" rx="52" ry="20" fill="none" stroke="#818cf8" strokeWidth="1" opacity=".3" />
        </g>
      ))}
      <text x="60" y="96" className="fig-t" fill="#818cf8">field circles the wire</text>
      <g transform="translate(200 128)">
        <circle r="22" fill="#0b1322" stroke="#36486b" strokeWidth="1.5" />
        <path d="M -17 0 L 0 -5 L 17 0 L 0 5 Z" fill="#ef5f5f" stroke="#0b1020" strokeWidth=".8" />
        <circle r="2.5" fill="#9fb4d8" />
        <text x="0" y="40" className="fig-t" textAnchor="middle">needle sets itself across the wire</text>
      </g>
      <text x="200" y="176" className="fig-t fig-dim" textAnchor="middle">
        looking for an attraction along the line between them finds nothing — which is why it took twenty years
      </text>
    </svg>
  ),

  'faraday-disc': () => (
    <svg viewBox="0 0 400 200" className="fig-svg" role="img"
      aria-label="A copper disc rotating between magnet poles, with contacts at the axle and the rim">
      <rect x="150" y="18" width="100" height="26" rx="3" fill="#2b4a8f" stroke="#5b76b5" />
      <text x="200" y="36" className="fig-t fig-c" textAnchor="middle">N</text>
      <rect x="150" y="152" width="100" height="26" rx="3" fill="#8f2b4a" stroke="#b55b76" />
      <text x="200" y="170" className="fig-t fig-c" textAnchor="middle">S</text>
      {[60, 98].map(y => (
        <path key={y} d={`M 170 ${y} v 12`} stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#fd)" />
      ))}
      {[60, 98].map(y => (
        <path key={`b${y}`} d={`M 230 ${y} v 12`} stroke="#818cf8" strokeWidth="1.5" markerEnd="url(#fd)" />
      ))}
      <defs>
        <marker id="fd" markerWidth="7" markerHeight="7" refX="3.5" refY="6" orient="auto">
          <path d="M0 0 L7 0 L3.5 7 z" fill="#818cf8" />
        </marker>
      </defs>
      <ellipse cx="200" cy="98" rx="62" ry="58" fill="#1a1008" stroke="#c2703c" strokeWidth="2.5" />
      <ellipse cx="200" cy="98" rx="62" ry="58" fill="none" stroke="#e0996a" strokeWidth="1" opacity=".6" />
      <circle cx="200" cy="98" r="7" fill="#9fb4d8" />
      <path d="M 200 98 L 262 98" stroke="#67e8f9" strokeWidth="2" strokeDasharray="4 3" />
      <text x="232" y="92" className="fig-t fig-a" textAnchor="middle">EMF</text>
      <path d="M 200 98 H 120 V 196 H 300 V 98 H 262" fill="none" stroke="#223049" strokeWidth="2" />
      <circle cx="300" cy="150" r="14" fill="#0b1322" stroke="#36486b" strokeWidth="1.5" />
      <text x="300" y="155" className="fig-t fig-a" textAnchor="middle">G</text>
      <text x="92" y="92" className="fig-t" fill="#aebad2">axle</text>
      <text x="262" y="118" className="fig-t" fill="#aebad2">rim brush</text>
      <path d="M 148 54 a 70 70 0 0 1 36 -14" fill="none" stroke="#7b8aa6" strokeWidth="1.4" markerEnd="url(#fd)" />
      <text x="124" y="48" className="fig-t fig-dim">ω</text>
    </svg>
  ),

  'atom-shells': () => (
    <svg viewBox="0 0 420 210" className="fig-svg" role="img"
      aria-label="Left: a copper atom drawn as shells holding 2, 8, 18 and 1 electrons. Right: copper ions in a lattice sharing a sea of free electrons">
      <g transform="translate(105 100)">
        {[70, 52, 34, 18].map((r, i) => (
          <circle key={r} r={r} fill={i === 0 ? 'none' : '#0f1a2c'} stroke={i === 0 ? '#22d3ee' : '#2a3a58'}
            strokeWidth={i === 0 ? 1.4 : 1} strokeDasharray={i === 0 ? '4 4' : undefined} opacity={i === 0 ? 0.8 : 1} />
        ))}
        <circle r="9" fill="#ef5f5f" />
        <text y="3.5" className="fig-t fig-c" textAnchor="middle" style={{ fontSize: 9 }}>+29</text>
        <circle cx="70" cy="0" r="4.5" fill="#67e8f9" />
        <text x="0" y="-22" className="fig-t fig-dim" textAnchor="middle">2</text>
        <text x="0" y="-38" className="fig-t fig-dim" textAnchor="middle">8</text>
        <text x="0" y="-56" className="fig-t fig-dim" textAnchor="middle">18</text>
        <text x="78" y="-6" className="fig-t fig-a">1 valence</text>
        <text x="0" y="96" className="fig-t" textAnchor="middle">one copper atom</text>
      </g>
      <g transform="translate(240 30)">
        <rect x="0" y="0" width="160" height="140" rx="8" fill="#0b1a26" stroke="#1d3348" />
        {Array.from({ length: 30 }).map((_, i) => (
          <circle key={`e${i}`} cx={8 + ((i * 53) % 150)} cy={8 + ((i * 37) % 128)} r="2" fill="#67e8f9" opacity=".7" />
        ))}
        {[0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => (
          <g key={`${r}${c}`} transform={`translate(${22 + c * 38} ${22 + r * 32})`}>
            <circle r="9" fill="#c2703c" opacity=".9" />
            <text y="3.5" className="fig-t fig-c" textAnchor="middle" style={{ fontSize: 9 }}>+</text>
          </g>
        )))}
        <text x="80" y="164" className="fig-t" textAnchor="middle">copper metal: ion cores in a shared electron sea</text>
      </g>
      <text x="210" y="204" className="fig-t fig-dim" textAnchor="middle">
        shells are a bookkeeping picture of energy levels, not orbits — but the counting is right
      </text>
    </svg>
  ),

  'band-diagram': () => (
    <svg viewBox="0 0 420 220" className="fig-svg" role="img"
      aria-label="Energy bands for a metal, a semiconductor and an insulator, showing the band gap in each">
      <line x1="26" y1="18" x2="26" y2="182" stroke="#2a3a58" strokeWidth="1.5" markerEnd="url(#bdA)" />
      <defs><marker id="bdA" markerWidth="8" markerHeight="8" refX="4" refY="2" orient="auto-start-reverse"><path d="M0 8 L4 0 L8 8 z" fill="#2a3a58" /></marker></defs>
      <text x="18" y="14" className="fig-t fig-dim" textAnchor="end">E</text>
      {[
        { x: 60, label: 'metal', sub: 'Cu', vTop: 110, cBot: 92, filled: 102 },
        { x: 180, label: 'semiconductor', sub: 'Si · 1.12 eV', vTop: 118, cBot: 92, filled: 118 },
        { x: 300, label: 'insulator', sub: 'diamond · 5.5 eV', vTop: 138, cBot: 40, filled: 138 },
      ].map(b => (
        <g key={b.label}>
          <rect x={b.x} y={b.cBot - 50} width="86" height="50" fill="none" stroke="#38bdf8" strokeWidth="1.2" />
          <rect x={b.x} y={b.vTop} width="86" height="40" fill="#1d4d63" stroke="#38bdf8" strokeWidth="1.2" />
          {b.label === 'metal' && <rect x={b.x} y={b.filled} width="86" height={b.vTop - b.filled + 1} fill="#1d4d63" />}
          {b.label === 'metal' && <rect x={b.x} y={b.cBot - 50} width="86" height="50" fill="#1d4d63" opacity=".35" />}
          {b.label !== 'metal' && (
            <g>
              <line x1={b.x + 43} y1={b.cBot + 2} x2={b.x + 43} y2={b.vTop - 2} stroke="#fbbf24" strokeWidth="1.2" markerEnd="url(#bdA)" markerStart="url(#bdA)" />
              <text x={b.x + 50} y={(b.cBot + b.vTop) / 2 + 4} className="fig-t fig-w">gap</text>
            </g>
          )}
          {b.label === 'metal' && <line x1={b.x - 6} y1={b.filled} x2={b.x + 92} y2={b.filled} stroke="#fbbf24" strokeDasharray="4 3" />}
          {b.label === 'metal' && <text x={b.x + 92} y={b.filled - 3} className="fig-t fig-w" textAnchor="end" style={{ fontSize: 9 }}>E_F</text>}
          <text x={b.x + 43} y="196" className="fig-t" textAnchor="middle">{b.label}</text>
          <text x={b.x + 43} y="210" className="fig-t fig-dim" textAnchor="middle">{b.sub}</text>
        </g>
      ))}
      <text x="372" y="30" className="fig-t fig-dim" textAnchor="end">conduction band</text>
      <text x="372" y="176" className="fig-t fig-dim" textAnchor="end">valence band (filled)</text>
    </svg>
  ),

  'gauss-surfaces': () => (
    <svg viewBox="0 0 420 180" className="fig-svg" role="img"
      aria-label="Three Gaussian surfaces: a sphere around a point charge, a cylinder around a line charge, and a pillbox through a charged sheet">
      <defs><marker id="gA" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 z" fill="#818cf8" /></marker></defs>
      <g transform="translate(70 80)">
        <circle r="44" fill="none" stroke="#22d3ee" strokeDasharray="5 4" />
        <circle r="6" fill="#ef5f5f" />
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i / 8) * Math.PI * 2
          return <line key={i} x1={Math.cos(a) * 12} y1={Math.sin(a) * 12} x2={Math.cos(a) * 58} y2={Math.sin(a) * 58} stroke="#818cf8" strokeWidth="1.2" markerEnd="url(#gA)" />
        })}
        <text y="84" className="fig-t" textAnchor="middle">sphere: E ∝ 1/r²</text>
      </g>
      <g transform="translate(210 80)">
        <line x1="0" y1="-62" x2="0" y2="62" stroke="#ef5f5f" strokeWidth="3" />
        <ellipse cx="0" cy="-34" rx="34" ry="8" fill="none" stroke="#22d3ee" strokeDasharray="5 4" />
        <ellipse cx="0" cy="34" rx="34" ry="8" fill="none" stroke="#22d3ee" strokeDasharray="5 4" />
        <line x1="-34" y1="-34" x2="-34" y2="34" stroke="#22d3ee" strokeDasharray="5 4" />
        <line x1="34" y1="-34" x2="34" y2="34" stroke="#22d3ee" strokeDasharray="5 4" />
        {[-18, 0, 18].map(y => (
          <g key={y}>
            <line x1="4" y1={y} x2="52" y2={y} stroke="#818cf8" strokeWidth="1.2" markerEnd="url(#gA)" />
            <line x1="-4" y1={y} x2="-52" y2={y} stroke="#818cf8" strokeWidth="1.2" markerEnd="url(#gA)" />
          </g>
        ))}
        <text y="84" className="fig-t" textAnchor="middle">cylinder: E ∝ 1/r</text>
      </g>
      <g transform="translate(350 80)">
        <line x1="-56" y1="0" x2="56" y2="0" stroke="#ef5f5f" strokeWidth="3" />
        <rect x="-18" y="-26" width="36" height="52" fill="none" stroke="#22d3ee" strokeDasharray="5 4" />
        {[-34, 0, 34].map(x => (
          <g key={x}>
            <line x1={x} y1="-4" x2={x} y2="-52" stroke="#818cf8" strokeWidth="1.2" markerEnd="url(#gA)" />
            <line x1={x} y1="4" x2={x} y2="52" stroke="#818cf8" strokeWidth="1.2" markerEnd="url(#gA)" />
          </g>
        ))}
        <text y="84" className="fig-t" textAnchor="middle">pillbox: E uniform</text>
      </g>
      <text x="210" y="176" className="fig-t fig-dim" textAnchor="middle">
        choose a surface on which the field is constant or parallel, and the integral becomes multiplication
      </text>
    </svg>
  ),

  'thomson-tube': () => (
    <svg viewBox="0 0 420 180" className="fig-svg" role="img"
      aria-label="Thomson's cathode-ray tube: cathode, slit anode, deflection plates and a magnetic field across the beam, with a screen at the end">
      <path d="M 20 90 Q 20 60 60 60 H 300 Q 360 60 395 40 V 140 Q 360 120 300 120 H 60 Q 20 120 20 90 Z" fill="#0b1322" stroke="#36486b" strokeWidth="1.5" />
      <rect x="34" y="80" width="8" height="20" fill="#9fb4d8" />
      <text x="38" y="72" className="fig-t" textAnchor="middle">C</text>
      <rect x="86" y="66" width="5" height="20" fill="#9fb4d8" />
      <rect x="86" y="94" width="5" height="20" fill="#9fb4d8" />
      <text x="88" y="132" className="fig-t" textAnchor="middle">A</text>
      <rect x="160" y="66" width="80" height="5" fill="#ef5f5f" />
      <rect x="160" y="109" width="80" height="5" fill="#6f7bf0" />
      <text x="200" y="60" className="fig-t" textAnchor="middle" fill="#ef5f5f">+</text>
      <text x="200" y="128" className="fig-t" textAnchor="middle" fill="#6f7bf0">−</text>
      {[175, 200, 225].map(x => <g key={x}><circle cx={x} cy="90" r="4" fill="none" stroke="#818cf8" /><circle cx={x} cy="90" r="1" fill="#818cf8" /></g>)}
      <text x="200" y="152" className="fig-t" fill="#818cf8" textAnchor="middle">B out of page</text>
      <line x1="42" y1="90" x2="392" y2="90" stroke="#67e8f9" strokeWidth="1.8" style={{ filter: 'drop-shadow(0 0 3px #22d3ee)' }} />
      <circle cx="392" cy="90" r="4" fill="#67e8f9" />
      <text x="378" y="160" className="fig-t" textAnchor="middle">screen</text>
      <text x="210" y="176" className="fig-t fig-dim" textAnchor="middle">
        set the electric and magnetic deflections to cancel: then v = E/B, and the deflection by E alone gives e/m
      </text>
    </svg>
  ),

  'homopolar-motor': () => (
    <svg viewBox="0 0 420 210" className="fig-svg" role="img"
      aria-label="A homopolar motor: a battery standing on a disc magnet, with a bent copper wire touching the top terminal and the magnet's edge">
      <defs><marker id="hA" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7 z" fill="#38bdf8" /></marker></defs>
      <rect x="185" y="40" width="50" height="110" rx="6" fill="#2b3c5c" stroke="#5b76b5" />
      <rect x="200" y="32" width="20" height="10" rx="2" fill="#9fb4d8" />
      <text x="210" y="100" className="fig-t fig-c" textAnchor="middle">AA</text>
      <text x="246" y="50" className="fig-t fig-dim">+</text>
      <ellipse cx="210" cy="158" rx="46" ry="10" fill="#7d8591" stroke="#aab2c0" />
      <rect x="164" y="150" width="92" height="10" fill="#7d8591" />
      <ellipse cx="210" cy="150" rx="46" ry="10" fill="#9aa2ae" stroke="#c0c8d4" />
      <text x="210" y="186" className="fig-t" textAnchor="middle">neodymium disc magnet (N up)</text>
      <path d="M 210 32 Q 210 18 168 22 Q 140 26 146 90 Q 150 140 166 152" fill="none" stroke="#e0996a" strokeWidth="3" />
      <path d="M 210 32 Q 210 18 252 22 Q 280 26 274 90 Q 270 140 254 152" fill="none" stroke="#e0996a" strokeWidth="3" />
      <path d="M 141 60 v 26" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#hA)" />
      <path d="M 279 60 v 26" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#hA)" />
      <text x="112" y="76" className="fig-t fig-a">I</text>
      <path d="M 172 154 h 26" stroke="#38bdf8" strokeWidth="1.5" markerEnd="url(#hA)" />
      <path d="M 120 120 a 100 30 0 0 0 180 0" fill="none" stroke="#fbbf24" strokeWidth="1.4" strokeDasharray="5 4" markerEnd="url(#hA)" />
      <text x="320" y="130" className="fig-t fig-w">rotation</text>
      <text x="210" y="204" className="fig-t fig-dim" textAnchor="middle">
        the radial current at the magnet crosses its axial field: F = I ℓ × B is tangential, so the wire turns
      </text>
    </svg>
  ),

  'ohmic-vs-nonohmic': () => (
    <svg viewBox="0 0 400 190" className="fig-svg" role="img"
      aria-label="Current-voltage characteristics: a straight line for a resistor, a curve for a diode, and an S-shape for a filament lamp">
      <line x1="46" y1="160" x2="372" y2="160" stroke="#2a3a58" strokeWidth="1.5" />
      <line x1="46" y1="160" x2="46" y2="20" stroke="#2a3a58" strokeWidth="1.5" />
      <text x="374" y="176" className="fig-t fig-dim" textAnchor="end">V</text>
      <text x="36" y="26" className="fig-t fig-dim" textAnchor="end">I</text>
      <line x1="46" y1="160" x2="330" y2="38" stroke="#38bdf8" strokeWidth="2.5" />
      <text x="336" y="40" className="fig-t fig-a">resistor</text>
      <path d="M 46 160 C 170 158 216 150 252 96 C 266 72 272 52 276 32"
        fill="none" stroke="#34d399" strokeWidth="2.5" />
      <text x="282" y="30" className="fig-t fig-g">diode</text>
      <path d="M 46 160 C 96 132 140 112 196 100 C 252 88 300 82 352 78"
        fill="none" stroke="#fbbf24" strokeWidth="2.5" />
      <text x="356" y="76" className="fig-t fig-w">lamp</text>
      <text x="200" y="184" className="fig-t fig-dim" textAnchor="middle">
        only the straight line obeys Ohm&rsquo;s law; the other two have resistance, but not a constant one
      </text>
    </svg>
  ),
}

export function Figure({ name, caption }: { name: FigureId; caption: string }) {
  const draw = FIGURES[name]
  return (
    <figure className="fig">
      <div className="fig-body">
        {draw ? draw() : <div className="muted small">Figure “{name}” is not registered.</div>}
      </div>
      <figcaption className="small muted"><Inline text={caption} /></figcaption>
    </figure>
  )
}
