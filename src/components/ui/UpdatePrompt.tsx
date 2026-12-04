import { useEffect, useState } from 'react'
import { registerServiceWorker } from '../../lib/sw'

export function UpdatePrompt() {
  const [apply, setApply] = useState<null | (() => void)>(null)
  const [offline, setOffline] = useState(false)

  useEffect(() => {
    registerServiceWorker({
      onUpdate: fn => setApply(() => fn),
      onOfflineReady: () => {
        setOffline(true)
        setTimeout(() => setOffline(false), 6000)
      },
    })
  }, [])

  if (apply) return (
    <div className="sw-banner" role="status">
      <span className="small">A new version of Voltaica is available — new lessons, fixes, or both.</span>
      <button className="btn btn-sm btn-primary" onClick={apply}>Reload</button>
      <button className="btn btn-sm btn-ghost" onClick={() => setApply(null)}>Later</button>
    </div>
  )
  if (offline) return (
    <div className="sw-banner" role="status">
      <span className="small">Saved for offline use — the whole academy now works without a connection.</span>
    </div>
  )
  return null
}
