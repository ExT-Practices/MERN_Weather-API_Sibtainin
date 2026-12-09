// Initial reference readings preserve the supplied design. Refresh loads live weather.
export const sampleWeather = {
  latitude: 23.0225,
  longitude: 72.5714,
  timezone: 'Asia/Kolkata',
  current_units: {
    temperature_2m: '°C',
    apparent_temperature: '°C',
    relative_humidity_2m: '%',
    wind_speed_10m: 'km/h',
    precipitation: 'mm',
  },
  current: {
    time: '2026-12-01T11:00',
    temperature_2m: 28.4,
    apparent_temperature: 29.6,
    relative_humidity_2m: 42,
    wind_speed_10m: 11.2,
    precipitation: 0.0,
    weather_code: 1,
    is_day: 1,
  },
}
