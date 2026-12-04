/** A tiny hand-drawn icon set. Line icons, 16 px grid, currentColor —
 *  no icon dependency to version or theme. */
const PATHS: Record<string, string> = {
  gauge: 'M2 13a6 6 0 1 1 12 0M8 13l3.2-4.2',
  tree: 'M8 2v3M8 5 4 8v3M8 5l4 3v3M2 11h4v3H2zM6 11h4v3H6zM10 11h4v3h-4z',
  clock: 'M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2M8 5v3.3l2.4 1.4',
  sigma: 'M11.5 3H4.5l3.6 5-3.6 5h7',
  flag: 'M4 2v12M4 3h8l-1.6 2.6L12 8H4',
  search: 'M7 2a5 5 0 1 0 0 10A5 5 0 0 0 7 2m3.6 7.6L14 13',
  menu: 'M2 4h12M2 8h12M2 12h12',
  flame: 'M8 2c2 2.6 1 3.6 1.6 4.6C10.4 8 12 7.4 12 9.6A4 4 0 0 1 4 9.6C4 6.4 7 5.6 8 2',
  info: 'M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2M8 7v4.2M8 5.1v.1',
  lock: 'M4.5 7V5.4a3.5 3.5 0 0 1 7 0V7M3.5 7h9v6.5h-9z',
  check: 'M3 8.5 6.3 12 13 4.5',
  arrow: 'M3 8h10M9 4l4 4-4 4',
  atom: 'M8 5.6a6.6 3 0 1 0 0 4.8a6.6 3 0 1 0 0-4.8M8 8h.01',
  sword: 'M13.5 2.5 7 9m6.5-6.5v3m0-3h-3M3 13l3-3M2 12.5 3.5 14M4.2 10.8 2 13v1h1l2.2-2.2',
  spark: 'M9.5 1.5 4 9h3.2L6.5 14.5 12 7H8.8z',
  book: 'M2.5 3.5h5A1.5 1.5 0 0 1 9 5v8a1.2 1.2 0 0 0-1.2-1.1H2.5zM13.5 3.5h-5A1.5 1.5 0 0 0 7 5v8a1.2 1.2 0 0 1 1.2-1.1h5.3z',
}

export function Glyph({ name, size = 15 }: { name: string; size?: number }) {
  const d = PATHS[name] ?? PATHS.info
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none"
      stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true" style={{ flex: '0 0 auto' }}>
      <path d={d} />
    </svg>
  )
}

export function Bolt() {
  return (
    <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true" style={{ flex: '0 0 auto' }}>
      <rect width="32" height="32" rx="8" fill="#0a1526" stroke="#1d3348" />
      <path d="M18.5 5 9 19h5.5L13 27l10-14.5h-5.5z" fill="#38bdf8"
        style={{ filter: 'drop-shadow(0 0 5px #38bdf8aa)' }} />
    </svg>
  )
}
