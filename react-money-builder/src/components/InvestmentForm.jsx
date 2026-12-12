import InputField from './InputField.jsx'

// Controlled form: the values live in App (lifted state) and arrive here as props.
export default function InvestmentForm({ values, errors, onChange, onReset }) {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-slate-200"
      aria-label="Investment inputs"
    >
      <h2 className="mb-4 text-lg font-bold text-slate-900">Your investment</h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <InputField
          label="Initial investment (£)"
          name="initialInvestment"
          value={values.initialInvestment}
          error={errors.initialInvestment}
          onChange={onChange}
          min="0"
        />
        <InputField
          label="Annual investment (£)"
          name="annualInvestment"
          value={values.annualInvestment}
          error={errors.annualInvestment}
          onChange={onChange}
          min="0"
        />
        <InputField
          label="Expected return (% / year)"
          name="expectedReturn"
          value={values.expectedReturn}
          error={errors.expectedReturn}
          onChange={onChange}
          min="0"
          max="100"
          step="0.1"
        />
        <InputField
          label="Duration (years)"
          name="duration"
          value={values.duration}
          error={errors.duration}
          onChange={onChange}
          min="1"
          max="60"
        />
      </div>

      <button
        type="button"
        onClick={onReset}
        className="mt-5 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
      >
        Reset to defaults
      </button>
    </form>
  )
}


