import type { GeoLocation, WeatherResponse } from '../types'

const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast'

/** Search cities by name. Returns up to 8 matches. */
export async function searchLocations(query: string): Promise<GeoLocation[]> {
  if (!query.trim()) return []
  const url = `${GEO_URL}?name=${encodeURIComponent(query)}&count=8&language=en&format=json`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Search failed')
  const data = await res.json()
  return (data.results as GeoLocation[]) ?? []
}

/** Fetch current + 7-day forecast for a coordinate. */
export async function getWeather(
  lat: number,
  lon: number
): Promise<WeatherResponse> {
  const params = new URLSearchParams({
    latitude: String(lat),
    longitude: String(lon),
    current:
      'temperature_2m,windspeed_10m,winddirection_10m,weathercode,is_day',
    daily: 'weathercode,temperature_2m_max,temperature_2m_min',
    timezone: 'auto',
    forecast_days: '7',
  })
  const res = await fetch(`${WEATHER_URL}?${params}`)
  if (!res.ok) throw new Error('Weather fetch failed')
  return res.json()
}
