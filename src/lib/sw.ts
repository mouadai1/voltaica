/* Service worker registration. Skipped in development, inside frames
   (the Claude artifact preview), and on insecure origins — the site works
   fully without it; it only adds offline use and faster repeat visits. */

interface Handlers {
  onUpdate: (apply: () => void) => void
  onOfflineReady: () => void
}

export function registerServiceWorker({ onUpdate, onOfflineReady }: Handlers) {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return
  if (window.top !== window.self || !window.isSecureContext) return

  const start = async () => {
    try {
      const hadController = !!navigator.serviceWorker.controller
      const reg = await navigator.serviceWorker.register('./sw.js')
      const offer = (w: ServiceWorker) => onUpdate(() => w.postMessage('skip-waiting'))

      if (reg.waiting && hadController) offer(reg.waiting)
      reg.addEventListener('updatefound', () => {
        const w = reg.installing
        if (!w) return
        w.addEventListener('statechange', () => {
          if (w.state !== 'installed') return
          if (navigator.serviceWorker.controller) offer(w)
          else onOfflineReady()
        })
      })

      let reloading = false
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (hadController && !reloading) { reloading = true; location.reload() }
      })

      // A learner may leave the app open for days; look for a new deploy
      // whenever it comes back to the foreground.
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') reg.update().catch(() => {})
      })
    } catch {
      /* unsupported or blocked: nothing to do */
    }
  }

  if (document.readyState === 'complete') start()
  else window.addEventListener('load', start, { once: true })
}
