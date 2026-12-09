// Skeleton shown while the first API request is in flight.
// It reuses the real card classes, so the layout doesn't jump when data arrives.
export default function LoadingState() {
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <span className="sr-only">Loading Ahmedabad weather…</span>

      <section className="hero-card" aria-hidden="true">
        <div className="hero-card__main">
          <span className="skeleton skeleton--pill" />
          <span className="skeleton skeleton--temp" />
          <span className="skeleton skeleton--line" />
          <span className="skeleton skeleton--line skeleton--short" />
        </div>
        <div className="hero-card__icon">
          <span className="skeleton skeleton--orb" />
        </div>
      </section>

      <section className="stats-grid" aria-hidden="true">
        {[1, 2, 3, 4].map(n => (
          <article className="stat-card" key={n}>
            <span className="skeleton skeleton--icon" />
            <span className="skeleton skeleton--value" />
            <span className="skeleton skeleton--line skeleton--short" />
          </article>
        ))}
      </section>
    </div>
  )
}
