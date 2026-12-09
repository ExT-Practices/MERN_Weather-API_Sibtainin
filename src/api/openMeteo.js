// Everything that talks to the Open-Meteo API lives in this one file.
// Components never build URLs or call fetch() themselves; they use fetchCurrentWeather().

export const AHMEDABAD = {
  name: 'Ahmedabad',
  region: 'Gujarat, India',
  latitude: 23.0225,
  longitude: 72.5714,
  timezone: 'Asia/Kolkata',
}

// The `current=` variables we ask for. Each one becomes a key in data.current.
export const CURRENT_FIELDS = [
  'temperature_2m',
  'relative_humidity_2m',
  'apparent_temperature',
  'is_day',
  'precipitation',
  'weather_code',
  'wind_speed_10m',
]

const BASE_URL = 'https://api.open-meteo.com/v1/forecast'
const TIMEOUT_MS = 12000

// Builds e.g. https://api.open-meteo.com/v1/forecast?latitude=23.0225&longitude=72.5714&current=temperature_2m,...&timezone=Asia/Kolkata
export function buildWeatherUrl(place = AHMEDABAD) {
  const params = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    current: CURRENT_FIELDS.join(','),
    timezone: place.timezone,
  })
  return `${BASE_URL}?${params}`
}

// Fetches and validates the current weather.
// Resolves with the parsed JSON, or throws an Error whose message is safe to show the user.
export async function fetchCurrentWeather({ signal } = {}) {
  // Give up after TIMEOUT_MS, and also stop if the caller aborts (e.g. the component unmounts).
  const timeout = AbortSignal.timeout(TIMEOUT_MS)
  const combined = signal ? AbortSignal.any([signal, timeout]) : timeout

  let response
  try {
    response = await fetch(buildWeatherUrl(), { signal: combined })
  } catch (err) {
    if (signal?.aborted) throw err // the caller cancelled on purpose; let it handle that
    if (timeout.aborted) throw new Error('The weather service took too long to respond.')
    throw new Error('Could not reach the weather service. Check your internet connection.')
  }

  if (!response.ok) {
    // Open-Meteo sends { error: true, reason: "..." } for bad requests.
    const body = await response.json().catch(() => null)
    throw new Error(body?.reason || `The weather service returned an error (HTTP ${response.status}).`)
  }

  const data = await response.json()

  // Never trust the shape of a response blindly: check every field the UI reads.
  const current = data?.current
  const missing = CURRENT_FIELDS.filter(key => !Number.isFinite(current?.[key]))
  if (!current?.time || !data.current_units || missing.length > 0) {
    throw new Error('The weather data was incomplete. Please try again.')
  }

  return data
}
