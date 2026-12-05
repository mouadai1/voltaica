import { Fragment, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Tex } from './Tex'

/* A deliberately small inline grammar for lesson prose:
     $x$ and $$x$$   mathematics
     **bold**  *italic*  `code`
     [[lesson-id|text]]   cross-reference to another lesson
     blank line           paragraph break
   Small enough to audit, which matters when every lesson depends on it. */

const TOKEN = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\*\*[^*]+?\*\*|\*[^*\n]+?\*|`[^`\n]+?`|\[\[[^\]]+?\]\])/g

function inline(text: string, keyBase: string): ReactNode[] {
  const parts = text.split(TOKEN)
  return parts.map((p, i) => {
    const key = `${keyBase}-${i}`
    if (!p) return null
    if (p.startsWith('$$') && p.endsWith('$$')) return <Tex key={key} tex={p.slice(2, -2)} block />
    if (p.startsWith('$') && p.endsWith('$') && p.length > 2) return <Tex key={key} tex={p.slice(1, -1)} />
    // Emphasis may contain mathematics or links: parse its body again.
    if (p.startsWith('**') && p.endsWith('**')) return <strong key={key}>{inline(p.slice(2, -2), key)}</strong>
    if (p.startsWith('*') && p.endsWith('*') && p.length > 2) return <em key={key}>{inline(p.slice(1, -1), key)}</em>
    if (p.startsWith('`') && p.endsWith('`')) return <code key={key} className="code-inline">{p.slice(1, -1)}</code>
    if (p.startsWith('[[') && p.endsWith(']]')) {
      const body = p.slice(2, -2)
      const [id, label] = body.includes('|') ? body.split('|') : [body, body]
      return <Link key={key} to={`/lesson/${id.trim()}`} className="xref">{label.trim()}</Link>
    }
    return <Fragment key={key}>{p}</Fragment>
  })
}

/** Inline only: for titles, labels and table cells. */
export function Inline({ text }: { text: string }) {
  return <>{inline(text, 'i')}</>
}

/** Block-level: paragraphs, and `- ` bullet runs. */
export function Markup({ text, className }: { text: string; className?: string }) {
  const blocks = text.trim().split(/\n{2,}/)
  return (
    <div className={className}>
      {blocks.map((b, i) => {
        const lines = b.split('\n')
        if (lines.every(l => l.trim().startsWith('- '))) {
          return (
            <ul key={i} className="mk-list">
              {lines.map((l, j) => <li key={j}>{inline(l.trim().slice(2), `${i}-${j}`)}</li>)}
            </ul>
          )
        }
        if (lines.length > 2 && lines.every(l => l.trim().startsWith('|'))) {
          const cells = lines
            .map(l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim()))
            .filter(r => !r.every(c => /^:?-{2,}:?$/.test(c)))
          const [head, ...body] = cells
          return (
            <div key={i} className="tbl-wrap">
              <table className="tbl">
                <thead><tr>{head.map((h, j) => <th key={j}>{inline(h, `h${i}-${j}`)}</th>)}</tr></thead>
                <tbody>
                  {body.map((r, ri) => (
                    <tr key={ri}>{r.map((c, ci) => <td key={ci}>{inline(c, `c${i}-${ri}-${ci}`)}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        }
        if (lines.every(l => /^\d+\.\s/.test(l.trim()))) {
          return (
            <ol key={i} className="mk-list">
              {lines.map((l, j) => <li key={j}>{inline(l.trim().replace(/^\d+\.\s/, ''), `${i}-${j}`)}</li>)}
            </ol>
          )
        }
        return <p key={i}>{inline(b.replace(/\n/g, ' '), String(i))}</p>
      })}
    </div>
  )
}

export { inline as inlineMarkup }
