import { useCallback, useEffect, useState } from 'react'
import { SearchBar } from './components/SearchBar'
import { CurrentWeatherCard } from './components/CurrentWeather'
import { Forecast } from './components/Forecast'
import { getWeather } from './lib/api'
import type { GeoLocation, Status, WeatherResponse } from './types'

function App() {
  const [location, setLocation] = useState<GeoLocation | null>(null)
  const [weather, setWeather] = useState<WeatherResponse | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string | null>(null)

  const fetchWeather = useCallback(async (loc: GeoLocation) => {
    setStatus('loading')
    setError(null)
    try {
      const data = await getWeather(loc.latitude, loc.longitude)
      setWeather(data)
      setStatus('success')
    } catch {
      setError('Could not load weather. Try again.')
      setStatus('error')
    }
  }, [])

  const handleSelect = (loc: GeoLocation) => {
    setLocation(loc)
    void fetchWeather(loc)
  }

  // Default to Istanbul on first load so the page isn't empty
  useEffect(() => {
    handleSelect({
      id: 745044,
      name: 'Istanbul',
      latitude: 41.0082,
      longitude: 28.9784,
      country: 'Turkey',
      admin1: 'Istanbul',
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4 py-10">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight">Weather</h1>
        <p className="mt-1 text-sm text-white/60">
          Search any city for live conditions and a 7-day forecast.
        </p>
      </header>

      <div className="flex justify-center">
        <SearchBar onSelect={handleSelect} />
      </div>

      <div className="mt-8">
        {status === 'loading' && (
          <p className="text-center text-white/70">Loading…</p>
        )}

        {status === 'error' && (
          <p className="text-center text-red-200">{error}</p>
        )}

        {status === 'success' && weather && location && (
          <>
            <CurrentWeatherCard
              data={weather.current}
              location={`${location.name}${location.admin1 ? ', ' + location.admin1 : ''}, ${location.country}`}
            />
            <Forecast data={weather.daily} />
          </>
        )}
      </div>

      <footer className="mt-12 text-center text-xs text-white/40">
        Data by Open-Meteo · Built with React + TypeScript
      </footer>
    </div>
  )
}

export default App
