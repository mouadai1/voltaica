import { useState } from 'react'
import type { Block, Tone } from '../../curriculum/types'
import { Inline, Markup } from '../../lib/Markup'
import { Tex } from '../../lib/Tex'
import { SimFrame } from '../sims/SimFrame'
import { Figure } from './Figures'
import { TrialFrame } from '../trials/TrialFrame'

const TONE: Record<Tone, { label: string; colour: string; glyph: string }> = {
  intuition: { label: 'Intuition',  colour: 'var(--cyan)',   glyph: '◈' },
  limit:     { label: 'Limitation', colour: 'var(--fault)',  glyph: '⚠' },
  history:   { label: 'History',    colour: 'var(--ember)',  glyph: '❖' },
  warning:   { label: 'Caution',    colour: 'var(--fault)',  glyph: '▲' },
  rigour:    { label: 'Rigour',     colour: 'var(--plasma)', glyph: '∎' },
  units:     { label: 'Units',      colour: 'var(--flux)',   glyph: '≡' },
}

export function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case 'prose':
      return <Markup text={block.text} className="prose" />

    case 'equation':
      return (
        <figure className="eq">
          <div className="eq-body">
            <Tex tex={block.tex} block />
          </div>
          <figcaption className="eq-meta">
            {block.name && <div className="eq-name"><Inline text={block.name} /></div>}
            <Markup text={block.meaning} className="eq-meaning" />
            {!!block.symbols?.length && (
              <dl className="eq-symbols">
                {block.symbols.map(s => (
                  <div key={s.sym} className="eq-symbol">
                    <dt><Tex tex={s.sym} /></dt>
                    <dd>
                      <Inline text={s.desc} />
                      {s.unit && <span className="eq-unit mono"> [{s.unit}]</span>}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </figcaption>
        </figure>
      )

    case 'derivation':
      return <Derivation block={block} />

    case 'example':
      return <WorkedExample block={block} />

    case 'callout': {
      const t = TONE[block.tone]
      return (
        <aside className="callout" style={{ ['--tone' as string]: t.colour }}>
          <div className="callout-head">
            <span className="callout-glyph">{t.glyph}</span>
            <span className="eyebrow" style={{ color: t.colour }}>{block.title ?? t.label}</span>
          </div>
          <Markup text={block.text} className="callout-body" />
        </aside>
      )
    }

    case 'table':
      return (
        <figure className="tbl-wrap">
          <table className="tbl">
            <thead><tr>{block.head.map(h => <th key={h}><Inline text={h} /></th>)}</tr></thead>
            <tbody>
              {block.rows.map((r, i) => (
                <tr key={i}>{r.map((c, j) => (
                  <td key={j}><Inline text={c} /></td>
                ))}</tr>
              ))}
            </tbody>
          </table>
          {block.caption && <figcaption className="small muted"><Inline text={block.caption} /></figcaption>}
        </figure>
      )

    case 'sim':
      return <SimFrame sim={block.sim} title={block.title} caption={block.caption} task={block.task} />

    case 'figure':
      return <Figure name={block.figure} caption={block.caption} />

    case 'story':
      return (
        <aside className="story">
          <span className="story-voice eyebrow">{block.voice ?? 'The bench'}</span>
          <Markup text={block.text} className="story-body" />
        </aside>
      )

    case 'trial':
      return <TrialFrame id={block.trial} note={block.note} compact />
  }
}

function Derivation({ block }: { block: Extract<Block, { kind: 'derivation' }> }) {
  const [open, setOpen] = useState(true)
  return (
    <section className="deriv">
      <header className="deriv-head" onClick={() => setOpen(o => !o)} role="button" tabIndex={0}
        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(o => !o) } }}>
        <span className="eyebrow">Derivation</span>
        <span className="grow"><Inline text={block.title ?? ""} /></span>
        <span className="deriv-toggle">{open ? '−' : '+'}</span>
      </header>
      {open && (
        <ol className="deriv-steps">
          {block.steps.map((s, i) => (
            <li key={i}>
              <div className="deriv-tex"><Tex tex={s.tex} block /></div>
              <Markup text={s.why} className="deriv-why small" />
            </li>
          ))}
        </ol>
      )}
      {open && block.result && (
        <div className="deriv-result">
          <span className="eyebrow">Result</span>
          <Markup text={block.result} />
        </div>
      )}
    </section>
  )
}

function WorkedExample({ block }: { block: Extract<Block, { kind: 'example' }> }) {
  const [shown, setShown] = useState(false)
  return (
    <section className="wex">
      <header className="wex-head">
        <span className="eyebrow" style={{ color: 'var(--flux)' }}>Worked example</span>
        <h4><Inline text={block.title} /></h4>
      </header>
      <div className="wex-grid">
        <div><span className="eyebrow">Given</span><Markup text={block.given} /></div>
        <div><span className="eyebrow">Find</span><Markup text={block.find} /></div>
      </div>
      {!shown ? (
        <button className="btn btn-sm" onClick={() => setShown(true)}>
          Try it first, then reveal the reasoning
        </button>
      ) : (
        <>
          <ol className="wex-steps">
            {block.steps.map((s, i) => (
              <li key={i}>
                <Markup text={s.text} />
                {s.tex && <Tex tex={s.tex} block />}
              </li>
            ))}
          </ol>
          <div className="wex-answer">
            <span className="eyebrow">Answer</span>
            <Markup text={block.answer} />
          </div>
          {block.check && (
            <div className="wex-check small">
              <span className="eyebrow">Sanity check</span>
              <Markup text={block.check} />
            </div>
          )}
        </>
      )}
    </section>
  )
}
