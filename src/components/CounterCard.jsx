import './CounterCard.css'

function CounterCard({
  count,
  onIncrement,
  onDecrement,
  onReset,
  preventNegative,
  onTogglePreventNegative,
  notice,
}) {
  return (
    <section className="counter-card panel" aria-labelledby="counter-title">
      <div className="counter-card-heading">
        <div>
          <p className="section-kicker">YOUR COUNTER</p>
          <h2 id="counter-title">Current count</h2>
        </div>
        <span className="counter-badge">LIVE</span>
      </div>

      <div className="count-display" aria-live="polite" aria-atomic="true">{count}</div>
      <p className="count-caption">Make every count count.</p>

      <div className="counter-actions">
        <button className="count-button count-button-minus" type="button" onClick={onDecrement} aria-label="Decrement count">
          <span aria-hidden="true">−</span>
        </button>
        <button className="count-button count-button-plus" type="button" onClick={onIncrement} aria-label="Increment count">
          <span aria-hidden="true">+</span>
        </button>
      </div>

      <div className="counter-card-bottom">
        <button className="reset-button" type="button" onClick={onReset}>
          <span aria-hidden="true">↺</span> Reset counter
        </button>
        <label className="negative-toggle">
          <span className="negative-toggle-label">Prevent below zero</span>
          <input
            type="checkbox"
            checked={preventNegative}
            onChange={onTogglePreventNegative}
            aria-label="Prevent count from going below zero"
          />
          <span className="toggle-track" aria-hidden="true" />
        </label>
      </div>
      <p className={`counter-notice${notice ? ' is-visible' : ''}`} role="status">{notice || ' '}</p>
    </section>
  )
}

export default CounterCard
