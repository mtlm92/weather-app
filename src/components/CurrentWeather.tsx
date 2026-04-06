import { describeCode } from '../lib/weatherCodes'
import type { CurrentWeather as Current } from '../types'

interface Props {
  data: Current
  location: string
}

const COMPASS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']

export function CurrentWeatherCard({ data, location }: Props) {
  const { label, emoji } = describeCode(data.weathercode)
  const dir = COMPASS[Math.round(data.winddirection / 45) % 8]

  return (
    <div className="animate-fade-in w-full rounded-3xl border border-white/15 bg-white/10 p-8 backdrop-blur-md">
      <p className="text-sm uppercase tracking-wider text-white/60">{location}</p>
      <div className="mt-4 flex items-center gap-6">
        <span className="text-7xl">{emoji}</span>
        <div>
          <div className="text-6xl font-light">
            {Math.round(data.temperature)}°
          </div>
          <div className="text-lg text-white/80">{label}</div>
        </div>
      </div>
      <div className="mt-6 flex gap-8 text-sm text-white/70">
        <div>
          <span className="text-white/50">Wind</span>
          <p className="text-base text-white">
            {Math.round(data.windspeed)} km/h {dir}
          </p>
        </div>
        <div>
          <span className="text-white/50">Time</span>
          <p className="text-base text-white">
            {new Date(data.time).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        </div>
      </div>
    </div>
  )
}
