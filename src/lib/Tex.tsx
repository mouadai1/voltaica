import { useMemo } from 'react'
import katex from 'katex'

/** KaTeX wrapper. Rendering errors are shown inline rather than
 *  swallowed, so a typo in a formula is visible during authoring. */
export function Tex({ tex, block = false }: { tex: string; block?: boolean }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: block,
        throwOnError: false,
        strict: false,
        trust: false,
        macros: {
          '\\dd': '\\mathrm{d}',
          '\\e': '\\mathrm{e}',
          '\\j': '\\mathrm{j}',
          '\\unit': '\\,\\mathrm{#1}',
        },
      })
    } catch (err) {
      return `<span style="color:var(--fault)">[tex error: ${String(err)}]</span>`
    }
  }, [tex, block])

  return (
    <span
      className={block ? 'tex-block' : 'tex-inline'}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
