const icons = {
  feels: (
    <path d="M14 14.8V5a2 2 0 1 0-4 0v9.8a4 4 0 1 0 4 0z" />
  ),
  humidity: <path d="M12 3s-6 6.6-6 11a6 6 0 0 0 12 0c0-4.4-6-11-6-11z" />,
  wind: (
    <>
      <path d="M3 8h10a3 3 0 1 0-3-3" />
      <path d="M3 12h15a3 3 0 1 1-3 3" />
      <path d="M3 16h7" />
    </>
  ),
  precipitation: (
    <>
      <path d="M7 15a4 4 0 0 1 .5-8 5.5 5.5 0 0 1 10.5 1.5A3.5 3.5 0 0 1 17.5 15" />
      <path d="M9 18l-1 2M13 18l-1 2M17 18l-1 2" />
    </>
  ),
}

export default function StatCard({ icon, label, value, unit, hint, children }) {
  return (
    <article className="stat-card">
      <header className="stat-card__head">
        <span className="stat-card__icon">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {icons[icon]}
          </svg>
        </span>
        <span className="stat-card__label">{label}</span>
      </header>
      <p className="stat-card__value">
        {value}
        <span className="stat-card__unit">{unit}</span>
      </p>
      {children}
      {hint && <p className="stat-card__hint">{hint}</p>}
    </article>
  )
}
