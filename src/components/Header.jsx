// Open-Meteo returns local time without an offset (e.g. "2026-12-04T12:00"),
// because we asked for timezone=Asia/Kolkata. Add the +05:30 offset so the
// Date is correct whatever timezone the viewer's computer is in.
function formatTime(iso) {
  const date = new Date(`${iso}+05:30`)
  return date.toLocaleString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata',
  }).replace(/\b(am|pm)\b/i, period => period.toUpperCase())
}

export default function Header({ place, time, refreshing, onRefresh }) {
  return (
    <header className="topbar">
      <div>
        <div className="topbar__place">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          <h1>{place.name}</h1>
          <span className="topbar__country">{place.region}</span>
        </div>
        <p className="topbar__meta">
          {time ? formatTime(time) : 'Fetching live weather…'} · {place.latitude.toFixed(4)}°N, {place.longitude.toFixed(4)}°E
        </p>
      </div>
      <button className="refresh-button" type="button" onClick={onRefresh}
        disabled={refreshing} aria-busy={refreshing}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 7a9 9 0 1 0 1 8M20 3v5h-5" />
        </svg>
        <span>{refreshing ? 'Refreshing' : 'Refresh'}</span>
      </button>
    </header>
  )
}
