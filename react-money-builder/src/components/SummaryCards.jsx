import { formatCurrency } from '../util/investment.js'

function Card({ label, value, accent }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      <p className={`mt-1 text-2xl font-extrabold ${accent}`}>{value}</p>
    </div>
  )
}

export default function SummaryCards({ rows }) {
  const last = rows[rows.length - 1]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <Card label="Final value" value={formatCurrency(last.valueEndOfYear)} accent="text-brand-700" />
      <Card label="You invested" value={formatCurrency(last.investedCapital)} accent="text-slate-900" />
      <Card label="Interest earned" value={formatCurrency(last.totalInterest)} accent="text-emerald-600" />
    </div>
  )
}


