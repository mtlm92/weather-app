import { useEffect, useRef, useState } from 'react'
import { searchLocations } from '../lib/api'
import type { GeoLocation } from '../types'

interface SearchBarProps {
  onSelect: (location: GeoLocation) => void
}

export function SearchBar({ onSelect }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<GeoLocation[]>([])
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)

  // debounce search
  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      return
    }
    setLoading(true)
    const t = setTimeout(async () => {
      try {
        const found = await searchLocations(query)
        setResults(found)
        setOpen(true)
      } catch {
        setResults([])
      } finally {
        setLoading(false)
      }
    }, 300)
    return () => clearTimeout(t)
  }, [query])

  // close dropdown on outside click
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const handleSelect = (loc: GeoLocation) => {
    onSelect(loc)
    setQuery(`${loc.name}, ${loc.country}`)
    setOpen(false)
  }

  return (
    <div ref={boxRef} className="relative w-full max-w-md">
      <div className="relative">
        <svg
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/60"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a city..."
          className="w-full rounded-full border border-white/20 bg-white/10 py-3 pl-12 pr-4 text-white placeholder:text-white/50 backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        />
        {loading && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60">
            ...
          </span>
        )}
      </div>

      {open && results.length > 0 && (
        <ul className="animate-fade-in absolute z-10 mt-2 w-full overflow-hidden rounded-2xl border border-white/20 bg-slate-900/90 shadow-xl backdrop-blur-md">
          {results.map((loc) => (
            <li key={`${loc.id}-${loc.latitude}`}>
              <button
                onClick={() => handleSelect(loc)}
                className="flex w-full items-center justify-between px-4 py-3 text-left text-sm transition hover:bg-white/10"
              >
                <span>
                  {loc.name}
                  {loc.admin1 ? `, ${loc.admin1}` : ''}
                </span>
                <span className="text-white/50">{loc.country}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
