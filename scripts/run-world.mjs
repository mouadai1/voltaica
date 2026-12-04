import { build } from 'esbuild'
import { resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { mkdirSync } from 'node:fs'
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = resolve(root, 'node_modules/.cache/voltaica'); mkdirSync(outDir, { recursive: true })
const outfile = resolve(outDir, 'world.mjs')
await build({ entryPoints: [resolve(root, 'scripts/world-check.ts')], bundle: true, format: 'esm', platform: 'node', outfile, logLevel: 'error' })
await import(pathToFileURL(outfile).href)
