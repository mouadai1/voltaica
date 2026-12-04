import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { Store } from './progress'
import { EMPTY, load, save, touchStreak } from './progress'

type Patch = (s: Store) => Store

interface Ctx { store: Store; apply: (p: Patch) => void }

const StoreCtx = createContext<Ctx>({ store: EMPTY, apply: () => {} })

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [store, setStore] = useState<Store>(() => touchStreak(load()))
  const first = useRef(true)

  // Persist on change. Skipping the first run avoids writing the
  // freshly-loaded state straight back over itself.
  useEffect(() => {
    if (first.current) { first.current = false; save(store); return }
    save(store)
  }, [store])

  const value = useMemo<Ctx>(() => ({
    store,
    apply: (p: Patch) => setStore(prev => p(prev)),
  }), [store])

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>
}

export function useProgress() { return useContext(StoreCtx) }
