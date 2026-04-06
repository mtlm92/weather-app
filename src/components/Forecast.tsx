import { describeCode } from '../lib/weatherCodes'
import type { DailyForecast } from '../types'

interface Props {
  data: DailyForecast
}

export function Forecast({ data }: Props) {
  return (
    <div className="animate-fade-in mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
      {data.time.map((day, i) => {
        const { emoji, label } = describeCode(data.weathercode[i])
        const date = new Date(day)
        return (
          <div
            key={day}
            className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur-sm"
          >
            <p className="text-xs uppercase tracking-wide text-white/60">
              {i === 0
                ? 'Today'
                : date.toLocaleDateString([], { weekday: 'short' })}
            </p>
            <p className="mt-2 text-3xl">{emoji}</p>
            <p className="mt-2 text-lg font-medium">
              {Math.round(data.temperature_2m_max[i])}°
            </p>
            <p className="text-sm text-white/50">
              {Math.round(data.temperature_2m_min[i])}°
            </p>
            <p className="mt-1 text-[10px] leading-tight text-white/40">
              {label}
            </p>
          </div>
        )
      })}
    </div>
  )
}
