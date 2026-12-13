import './HistoryLog.css'

function HistoryLog({ history, onClear }) {
  return (
    <section className="history-card panel" aria-labelledby="history-title">
      <div className="card-heading">
        <div>
          <p className="section-kicker">THE PAPER TRAIL</p>
          <h2 id="history-title">Recent activity</h2>
        </div>
        <button className="clear-history" type="button" onClick={onClear} disabled={history.length === 0}>
          Clear
        </button>
      </div>
      {history.length === 0 ? (
        <div className="history-empty">
          <span className="empty-icon" aria-hidden="true">↗</span>
          <p>Your activity will show up here.</p>
          <span>Go ahead, make the first move.</span>
        </div>
      ) : (
        <ul className="history-list" aria-live="polite">
          {history.map((item) => (
            <li className="history-item" key={item.id}>
              <span className={`history-symbol${item.action.startsWith('Decrement') ? ' is-decrement' : ''}`}>
                {item.action.startsWith('Decrement') ? '−' : item.action.startsWith('Increment') ? '+' : '↺'}
              </span>
              <span className="history-description">
                <strong>{item.action}</strong>
                <time>{item.time}</time>
              </span>
              <span className="history-value">{item.value}</span>
            </li>
          ))}
        </ul>
      )}
      <p className="history-footnote">{history.length} of 20 recent actions</p>
    </section>
  )
}

export default HistoryLog
