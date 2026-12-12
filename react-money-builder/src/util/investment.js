// Pure utility functions: no React in here, so they are easy to test and reuse.

const currencyFormatter = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
  maximumFractionDigits: 0,
})

export const formatCurrency = (value) => currencyFormatter.format(value)

/**
 * Validates the raw form values (strings from <input>) and returns an object of
 * error messages keyed by field name. An empty object means the input is valid.
 */
export function validateInputs({ initialInvestment, annualInvestment, expectedReturn, duration }) {
  const errors = {}

  if (initialInvestment === '' || Number(initialInvestment) < 0) {
    errors.initialInvestment = 'Enter 0 or more.'
  }
  if (annualInvestment === '' || Number(annualInvestment) < 0) {
    errors.annualInvestment = 'Enter 0 or more.'
  }
  if (expectedReturn === '' || Number(expectedReturn) < 0 || Number(expectedReturn) > 100) {
    errors.expectedReturn = 'Enter a rate between 0 and 100.'
  }
  if (duration === '' || !Number.isInteger(Number(duration)) || Number(duration) < 1 || Number(duration) > 60) {
    errors.duration = 'Enter a whole number of years (1–60).'
  }


  
  return errors
}

/**
 * Compound-interest projection, one row per year.
 * Interest is calculated on the balance at the start of the year, then that
 * year's contribution is added.
 *
 * NOTE: inputs arrive as strings from the form, so they are converted with
 * Number() here – a classic React type-conversion pitfall (see README).
 */
export function calculateInvestmentResults({ initialInvestment, annualInvestment, expectedReturn, duration }) {
  const initial = Number(initialInvestment)
  const annual = Number(annualInvestment)
  const rate = Number(expectedReturn) / 100
  const years = Number(duration)

  const rows = []
  let balance = initial
  let totalInterest = 0

  for (let year = 1; year <= years; year++) {
    const interestThisYear = balance * rate
    balance += interestThisYear + annual
    totalInterest += interestThisYear

    rows.push({
      year,
      interest: interestThisYear,
      totalInterest,
      investedCapital: initial + annual * year,
      valueEndOfYear: balance,
    })
  }

  return rows
}

const compactFormatter = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
  notation: 'compact',
  maximumFractionDigits: 1,
})

// Short form for chart axes, e.g. £12.5K
export const formatCompactCurrency = (value) => compactFormatter.format(value)
