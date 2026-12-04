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
      <text x="200" y="26" className="fig-t" textAnchor="middle">thermal speed ≈ 10⁵ m/s, random</text>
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
        looking for an attraction along the line between them finds nothing \u2014 which is why it took twenty years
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
      <text x="124" y="48" className="fig-t fig-dim">\u03c9</text>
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
      <figcaption className="small muted">{caption}</figcaption>
    </figure>
  )
}
