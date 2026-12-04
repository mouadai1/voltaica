/** Shared by the renderer and by the build-time validator, so a formula
 *  that validates is guaranteed to render. */
export const KATEX_MACROS: Record<string, string> = {
  '\\dd': '\\mathrm{d}',
  '\\e': '\\mathrm{e}',
  '\\j': '\\mathrm{j}',
}

/** The inline-math grammar used by lesson prose. Kept here so the
 *  validator and the renderer can never disagree about what is maths. */
export const MATH_TOKEN = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g
