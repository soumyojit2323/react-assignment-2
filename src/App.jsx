import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import CounterCard from './components/CounterCard.jsx'
import StepControls from './components/StepControls.jsx'
import HistoryLog from './components/HistoryLog.jsx'
import StatsSummary from './components/StatsSummary.jsx'
import Footer from './components/Footer.jsx'
import './App.css'

const MIN_LIMIT = -100
const MAX_LIMIT = 100

function App() {
  const [count, setCount] = useState(0)
  const [step, setStep] = useState(1)
  const [preventNegative, setPreventNegative] = useState(true)
  const [history, setHistory] = useState([])
  const [stats, setStats] = useState({
    increments: 0,
    decrements: 0,
    peak: 0,
  })
  const [notice, setNotice] = useState('')

  const addHistory = (action, nextValue) => {
    setHistory((previous) => [
      {
        id: `${Date.now()}-${Math.random()}`,
        action,
        value: nextValue,
        time: new Date().toLocaleTimeString([], {
          hour: 'numeric',
          minute: '2-digit',
          second: '2-digit',
        }),
      },
      ...previous,
    ].slice(0, 20))
  }

  const changeCount = (direction) => {
    const change = direction * step
    const nextValue = count + change
    const minimum = preventNegative ? 0 : MIN_LIMIT

    if (nextValue < minimum) {
      setNotice(preventNegative ? 'Negative values are turned off.' : `Minimum limit is ${MIN_LIMIT}.`)
      return
    }
    if (nextValue > MAX_LIMIT) {
      setNotice(`Maximum limit is ${MAX_LIMIT}.`)
      return
    }

    setNotice('')
    setCount(nextValue)
    setStats((previous) => ({
      increments: previous.increments + (direction > 0 ? 1 : 0),
      decrements: previous.decrements + (direction < 0 ? 1 : 0),
      peak: Math.max(previous.peak, nextValue),
    }))
    addHistory(direction > 0 ? `Incremented by ${step}` : `Decremented by ${step}`, nextValue)
  }

  const resetCount = () => {
    setNotice('')
    setCount(0)
    addHistory('Counter reset', 0)
  }

  const togglePreventNegative = () => {
    if (preventNegative) {
      setPreventNegative(false)
      setNotice('')
      return
    }

    setPreventNegative(true)
    if (count < 0) {
      setCount(0)
      setNotice('Counter returned to 0 to prevent a negative value.')
      addHistory('Reset to 0 — negative values disabled', 0)
    } else {
      setNotice('')
    }
  }

  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">
        <section className="intro" aria-labelledby="page-title">
          <div className="eyebrow"><span className="eyebrow-dot" /> YOUR EVERYDAY COUNTER</div>
          <h1 id="page-title">A little more <span>in control.</span></h1>
          <p>Keep track, find your rhythm, and let the numbers take care of themselves.</p>
        </section>

        <section className="dashboard" aria-label="Counter dashboard">
          <div className="dashboard-primary">
            <CounterCard
              count={count}
              onIncrement={() => changeCount(1)}
              onDecrement={() => changeCount(-1)}
              onReset={resetCount}
              preventNegative={preventNegative}
              onTogglePreventNegative={togglePreventNegative}
              notice={notice}
            />
            <StepControls step={step} onStepChange={setStep} />
          </div>
          <div className="dashboard-secondary">
            <StatsSummary stats={stats} />
            <HistoryLog history={history} onClear={() => setHistory([])} />
          </div>
        </section>
        <Footer />
      </main>
    </div>
  )
}

export default App
