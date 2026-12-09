// Shown when the first request fails and there is no weather to display yet.
export default function ErrorState({ message, onRetry, retrying }) {
  return (
    <section className="hero-card error-state" role="alert">
      <div className="error-state__body">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
          strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 18a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.6 1.5A3.75 3.75 0 0 1 17.5 18" />
          <path d="M12 11v4M12 18.5v.01" />
        </svg>
        <h2>Couldn’t load the weather</h2>
        <p>{message}</p>
        <button className="refresh-button" type="button" onClick={onRetry}
          disabled={retrying} aria-busy={retrying}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 7a9 9 0 1 0 1 8M20 3v5h-5" />
          </svg>
          <span>{retrying ? 'Trying…' : 'Try again'}</span>
        </button>
      </div>
    </section>
  )
}
