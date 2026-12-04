import { Tex } from '../../lib/Tex'

export function Slider({
  label, tex, value, min, max, step, unit, onChange, format,
}: {
  label?: string; tex?: string; value: number; min: number; max: number
  step: number; unit: string; onChange: (v: number) => void
  format?: (v: number) => string
}) {
  const shown = format ? format(value) : value.toFixed(step < 0.01 ? 3 : step < 1 ? 2 : 0)
  return (
    <label className="ctl">
      <div className="ctl-head">
        <span className="ctl-label">{tex ? <Tex tex={tex} /> : label}</span>
        <output className="ctl-value mono">{shown}<span className="ctl-unit">{unit}</span></output>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(parseFloat(e.target.value))}
        aria-label={label ?? tex ?? 'parameter'}
      />
    </label>
  )
}

export function Readout({
  tex, label, value, unit, tone = 'var(--arc)',
}: { tex?: string; label?: string; value: string; unit: string; tone?: string }) {
  return (
    <div className="readout">
      <div className="readout-label">{tex ? <Tex tex={tex} /> : label}</div>
      <div className="readout-value mono" style={{ color: tone }}>
        {value}<span className="readout-unit">{unit}</span>
      </div>
    </div>
  )
}

export function Segmented<T extends string>({
  options, value, onChange,
}: { options: { id: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="seg" role="tablist">
      {options.map(o => (
        <button key={o.id} role="tab" aria-selected={o.id === value}
          className={o.id === value ? 'seg-on' : ''}
          onClick={() => onChange(o.id)}>{o.label}</button>
      ))}
    </div>
  )
}
