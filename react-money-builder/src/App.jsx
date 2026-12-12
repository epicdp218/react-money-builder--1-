import { useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import InvestmentForm from './components/InvestmentForm.jsx'
import SummaryCards from './components/SummaryCards.jsx'
import GrowthChart from './components/GrowthChart.jsx'
import LineChart from './components/LineChart.jsx'
import ResultsTable from './components/ResultsTable.jsx'
import EmptyState from './components/EmptyState.jsx'
import { calculateInvestmentResults, validateInputs } from './util/investment.js'

const DEFAULTS = {
  initialInvestment: 10000,
  annualInvestment: 1200,
  expectedReturn: 6,
  duration: 10,
}


export default function App() {
  // State is lifted up to App so the form AND the results can both use it.
  const [values, setValues] = useState(DEFAULTS)

  const handleChange = (event) => {
    const { name, value } = event.target
    // Keep the raw string so the user can clear the field while typing.
    setValues((prev) => ({ ...prev, [name]: value }))
  }


  const errors = validateInputs(values)
  const isValid = Object.keys(errors).length === 0

  // useMemo: only recalculate when the inputs change, not on every render.
  const rows = useMemo(
    () => (isValid ? calculateInvestmentResults(values) : []),
    [values, isValid],
  )

  
  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl space-y-6 px-4 py-8">
        <InvestmentForm
          values={values}
          errors={errors}
          onChange={handleChange}
          onReset={() => setValues(DEFAULTS)}
        />

        {isValid ? (
          <>
            <SummaryCards rows={rows} />
            <LineChart rows={rows} initialInvestment={values.initialInvestment} />
            <GrowthChart rows={rows} />
            <ResultsTable rows={rows} />
          </>
        ) : (
          <EmptyState />
        )}
      </main>
      <footer className="pb-8 text-center text-xs text-slate-500">
        Built with React, Vite &amp; Tailwind CSS. For illustration only – not financial advice.
      </footer>
    </>
  )
}
