import './StepControls.css'

const stepOptions = [1, 5, 10]

function StepControls({ step, onStepChange }) {
  return (
    <section className="step-card panel" aria-labelledby="step-title">
      <div className="step-card-copy">
        <span className="step-icon" aria-hidden="true">↕</span>
        <div>
          <h2 id="step-title">Step size</h2>
          <p>Choose how much to count by</p>
        </div>
      </div>
      <div className="step-options" role="group" aria-label="Choose counter step size">
        {stepOptions.map((option) => (
          <button
            className={`step-option${step === option ? ' is-selected' : ''}`}
            key={option}
            type="button"
            aria-pressed={step === option}
            onClick={() => onStepChange(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </section>
  )
}

export default StepControls
