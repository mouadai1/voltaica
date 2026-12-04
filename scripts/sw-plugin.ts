import type { Plugin } from 'vite'
import { createHash } from 'node:crypto'

/* Emits sw.js with the exact list of files this build produced, and a
   version derived from their names. Vite hashes every asset filename, so
   a changed file is a new URL and an unchanged one is safely cacheable
   forever; the version changes whenever any of them does. */
export function serviceWorker(): Plugin {
  return {
    name: 'voltaica-sw',
    apply: 'build',
    generateBundle(_, bundle) {
      const files = Object.keys(bundle)
        // KaTeX ships each font in three formats; every target browser uses woff2.
        .filter(f => !/\.(ttf|woff)$/.test(f))
        .filter(f => !/^icons\/(icon-512|maskable-512)\.png$/.test(f))
        .sort()
      const precache = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon.svg', ...files.filter(f => f !== 'index.html')]
      const version = createHash('sha256').update(precache.join('\n')).digest('hex').slice(0, 12)
      this.emitFile({ type: 'asset', fileName: 'sw.js', source: render(version, precache) })
    },
  }
}

function render(version: string, precache: string[]): string {
  return `/* Voltaica service worker — generated at build time. */
const VERSION = '${version}'
const CACHE = 'voltaica-' + VERSION
const PRECACHE = ${JSON.stringify(precache)}

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)))
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key !== CACHE && key.startsWith('voltaica-')) await caches.delete(key)
    await self.clients.claim()
  })())
})

self.addEventListener('message', event => {
  if (event.data === 'skip-waiting') self.skipWaiting()
})

self.addEventListener('fetch', event => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== self.location.origin) return

  // Hashed assets never change at a given URL: serve from cache first.
  if (url.pathname.includes('/assets/') || url.pathname.includes('/icons/')) {
    event.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)) }
      return res
    })))
    return
  }

  // The page itself: network first so a new deploy is seen promptly,
  // falling back to the cached shell when offline.
  if (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html')) {
    event.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./', copy)) }
      return res
    }).catch(() => caches.match('./')))
  }
})
`
}
