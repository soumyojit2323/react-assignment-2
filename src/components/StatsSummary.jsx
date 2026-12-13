import './StatsSummary.css'

function StatsSummary({ stats }) {
  return (
    <section className="stats-card panel" aria-labelledby="stats-title">
      <div className="card-heading">
        <div>
          <p className="section-kicker">AT A GLANCE</p>
          <h2 id="stats-title">Your stats</h2>
        </div>
        <span className="stats-sparkle" aria-hidden="true">✦</span>
      </div>
      <div className="stats-grid">
        <div className="stat-item">
          <span className="stat-label"><span className="stat-dot increment-dot" />Increments</span>
          <strong>{stats.increments}</strong>
          <span className="stat-caption">times counted up</span>
        </div>
        <div className="stat-item">
          <span className="stat-label"><span className="stat-dot decrement-dot" />Decrements</span>
          <strong>{stats.decrements}</strong>
          <span className="stat-caption">times counted down</span>
        </div>
        <div className="stat-item stat-item-peak">
          <span className="stat-label"><span className="stat-dot peak-dot" />Peak value</span>
          <strong>{stats.peak}</strong>
          <span className="stat-caption">your personal best</span>
        </div>
      </div>
    </section>
  )
}

export default StatsSummary
