import { useMemo } from 'react'
import katex from 'katex'
import { KATEX_MACROS } from './katexMacros'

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
        macros: { ...KATEX_MACROS },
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
