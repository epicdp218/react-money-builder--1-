import { formatCurrency } from '../util/investment.js'

export default function ResultsTable({ rows }) {
  return (
    <section className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-200">
      <h2 className="p-6 pb-3 text-lg font-bold text-slate-900">Year-by-year breakdown</h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] text-right text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3 text-left">Year</th>
              <th className="px-4 py-3">Value (end of year)</th>
              <th className="px-4 py-3">Interest (year)</th>
              <th className="px-4 py-3">Total interest</th>
              <th className="px-4 py-3">Invested capital</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {/* "key" lets React track each row efficiently when the list changes */}
            {rows.map((row) => (
              <tr key={row.year} className="hover:bg-brand-50">
                <td className="px-4 py-2 text-left font-medium">{row.year}</td>
                <td className="px-4 py-2 font-semibold text-brand-700">{formatCurrency(row.valueEndOfYear)}</td>
                <td className="px-4 py-2">{formatCurrency(row.interest)}</td>
                <td className="px-4 py-2">{formatCurrency(row.totalInterest)}</td>
                <td className="px-4 py-2">{formatCurrency(row.investedCapital)}</td>
              </tr>
            ))}
            
          </tbody>
        </table>
      </div>
    </section>
  )
}
