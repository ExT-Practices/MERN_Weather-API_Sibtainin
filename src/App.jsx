import Header from './components/Header.jsx'
import CurrentWeather from './components/CurrentWeather.jsx'
import StatCard from './components/StatCard.jsx'
import LoadingState from './components/LoadingState.jsx'
import ErrorState from './components/ErrorState.jsx'
import { AHMEDABAD } from './api/openMeteo.js'
import { useWeather } from './hooks/useWeather.js'

function humidityHint(h) {
  if (h < 30) return 'Dry air'
  if (h < 60) return 'Comfortable'
  return 'Humid'
}

function windHint(w) {
  if (w < 6) return 'Calm'
  if (w < 20) return 'Light breeze'
  if (w < 40) return 'Breezy'
  return 'Strong wind'
}

function feelsHint(actual, feels) {
  const diff = Math.round(feels - actual)
  if (diff === 0) return 'Same as actual'
  return diff > 0 ? `${diff}° warmer than actual` : `${Math.abs(diff)}° cooler than actual`
}

function formatUpdated(date) {
  return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
}

export default function App() {
  const { data, status, error, refreshing, updatedAt, refresh } = useWeather()
  const current = data?.current
  const units = data?.current_units
  // Before the first response we don't know is_day yet, so default to the day sky.
  const theme = current?.is_day === 0 ? 'night' : 'day'

  let content
  if (!data && status === 'loading') {
    content = <LoadingState />
  } else if (!data) {
    content = <ErrorState message={error} onRetry={refresh} retrying={refreshing} />
  } else {
    content = (
      <>
        <CurrentWeather current={current} units={units} />

        <section className="stats-grid" aria-label="Weather details">
          <StatCard
            icon="feels"
            label="Feels like"
            value={Math.round(current.apparent_temperature)}
            unit={units.apparent_temperature}
            hint={feelsHint(current.temperature_2m, current.apparent_temperature)}
          />
          <StatCard
            icon="humidity"
            label="Humidity"
            value={current.relative_humidity_2m}
            unit={units.relative_humidity_2m}
            hint={humidityHint(current.relative_humidity_2m)}
          >
            <div className="meter" aria-hidden="true">
              <span style={{ width: `${current.relative_humidity_2m}%` }} />
            </div>
          </StatCard>
          <StatCard
            icon="wind"
            label="Wind speed"
            value={current.wind_speed_10m}
            unit={units.wind_speed_10m}
            hint={windHint(current.wind_speed_10m)}
          />
          <StatCard
            icon="precipitation"
            label="Precipitation"
            value={current.precipitation}
            unit={units.precipitation}
            hint={current.precipitation > 0 ? 'Rain right now' : 'No rain right now'}
          />
        </section>
      </>
    )
  }

  return (
    <div className={`app preview-${theme} is-${theme}`}>
      <main className="container">
        <Header place={AHMEDABAD} time={current?.time}
          refreshing={refreshing} onRefresh={refresh} />

        {content}

        <footer className="footer">
          Data source: <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a>
          {updatedAt && <> · Updated {formatUpdated(updatedAt)}</>}
          {/* A refresh failed but we still have older readings: keep them and explain. */}
          {data && error && (
            <p className="refresh-error" role="alert">{error} Showing the last readings.</p>
          )}
        </footer>
      </main>
    </div>
  )
}
