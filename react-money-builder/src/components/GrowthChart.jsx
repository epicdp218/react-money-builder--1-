import { formatCurrency } from '../util/investment.js'

// A tiny chart built only with Tailwind utilities – no chart library needed.
// Each bar is split into "money you put in" (dark) and "interest" (green).
export default function GrowthChart({ rows }) {
  const max = rows[rows.length - 1].valueEndOfYear || 1

  return (
    <section className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-slate-200" aria-label="Growth chart">
      <h2 className="mb-4 text-lg font-bold text-slate-900">Growth over time</h2>

      <div className="flex h-48 items-end gap-1" role="img" aria-label="Bar chart of portfolio value by year">
        {rows.map((row) => {
          const total = (row.valueEndOfYear / max) * 100
          const capitalShare = (row.investedCapital / row.valueEndOfYear) * 100 || 0
          return (
            <div
              key={row.year}
              title={`Year ${row.year}: ${formatCurrency(row.valueEndOfYear)}`}
              className="flex min-w-0 flex-1 flex-col justify-end overflow-hidden rounded-t"
              style={{ height: `${total}%` }}
            >
              <div className="bg-brand-500" style={{ height: `${100 - capitalShare}%` }} />
              <div className="bg-slate-700" style={{ height: `${capitalShare}%` }} />
            </div>
          )
        })}
      </div>
      

      <div className="mt-3 flex gap-4 text-xs text-slate-500">
        <span className="flex items-center gap-1">
          <span className="h-3 w-3 rounded-sm bg-slate-700" /> Money invested
        </span>
        <span className="flex items-center gap-1">
          <span className="h-3 w-3 rounded-sm bg-brand-500" /> Interest
        </span>
      </div>
    </section>
  )
}
