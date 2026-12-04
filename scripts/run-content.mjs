// Discovers every lesson file, bundles them together with the content
// script, and runs it. Kept in plain JS so it needs nothing but esbuild.
import { readdirSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'esbuild'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const lessonDir = resolve(root, 'src/curriculum/lessons')
const files = readdirSync(lessonDir).filter(f => /^[a-z]+-\d+\.ts$/.test(f)).sort()

const entry = [
  `import { run } from './scripts/content.ts'`,
  ...files.map((f, i) => `import * as m${i} from './src/curriculum/lessons/${f}'`),
  `await run([${files.map((f, i) => `{ file: ${JSON.stringify(f.replace(/\.ts$/, ''))}, mod: m${i} }`).join(', ')}])`,
].join('\n')

const outDir = resolve(root, 'node_modules/.cache/voltaica')
mkdirSync(outDir, { recursive: true })
const outfile = resolve(outDir, 'content.mjs')

await build({
  stdin: { contents: entry, resolveDir: root, loader: 'ts', sourcefile: 'content-entry.ts' },
  bundle: true, platform: 'node', format: 'esm', target: 'node18',
  outfile, logLevel: 'error',
})
await import(pathToFileURL(outfile).href + `?t=${Date.now()}`)
