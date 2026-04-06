# Weather App

A clean, responsive weather app with live conditions and a 7-day forecast for any city. Powered by the **Open-Meteo API** — no API key required.

## Features

- **City search** with debounced autocomplete (geocoding API)
- **Current conditions** — temperature, wind speed + direction, sky state
- **7-day forecast** with daily highs/lows and weather icons
- **Loading, error, and empty states** handled gracefully
- Fully responsive, glassmorphism UI

## Stack

- **React 19** + **TypeScript**
- **Vite** + **Tailwind CSS v4**
- **Open-Meteo** geocoding + forecast APIs (free, keyless)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173 — it loads Istanbul by default. Search any city from there.

## Build

```bash
npm run build
npm run preview
```

## Structure

```
src/
├── components/   # SearchBar, CurrentWeather, Forecast
├── lib/          # api.ts (fetch wrappers), weatherCodes.ts (WMO code map)
├── types.ts      # shared TypeScript interfaces
└── App.tsx       # state machine: idle → loading → success/error
```

## Data source

[Open-Meteo](https://open-meteo.com/) — free for non-commercial use, no API key required.

## License

MIT
