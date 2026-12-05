import { useProgress } from '../engine/store'
import { BADGES } from '../engine/achievements'

export function Trophies() {
  const { store } = useProgress()
  const rows = BADGES.map(b => { const [a, n] = b.progress(store); return { b, a, n, got: a >= n } })
  const got = rows.filter(r => r.got).length
  return (
    <div className="play-page">
      <header className="play-head">
        <span className="eyebrow">Trophy case · {got} of {BADGES.length}</span>
        <h1>Achievements</h1>
        <p className="muted">Every one of these is earned by something you demonstrably did: a check passed, a problem solved, a warden beaten, a streak kept.</p>
        <div className="bar" style={{ maxWidth: 420 }}><i style={{ width: `${(got / BADGES.length) * 100}%` }} /></div>
      </header>
      <div className="badge-grid">
        {rows.map(({ b, a, n, got }) => (
          <div key={b.id} className={`badge-card tier-${b.tier} ${got ? 'got' : ''}`}>
            <span className="badge-glyph" aria-hidden="true">{b.glyph}</span>
            <strong>{b.title}</strong>
            <span className="small muted">{b.desc}</span>
            {!got && n > 1 && (
              <>
                <span className="bar" style={{ marginTop: 'auto' }}><i style={{ width: `${(a / n) * 100}%` }} /></span>
                <span className="tiny dim mono">{a} / {n}</span>
              </>
            )}
            {got && <span className="tiny" style={{ marginTop: 'auto', color: 'var(--flux)' }}>✓ earned</span>}
          </div>
        ))}
      </div>
    </div>
  )
}
