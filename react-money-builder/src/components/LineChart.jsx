import { useState } from 'react'
import { formatCompactCurrency, formatCurrency } from '../util/investment.js'

// A line graph drawn with plain SVG – no chart library.
// The SVG uses a fixed "viewBox" coordinate system and scales to any screen width.
const W = 640
const H = 300
const M = { top: 16, right: 16, bottom: 32, left: 60 }
const INNER_W = W - M.left - M.right
const INNER_H = H - M.top - M.bottom

// Round a number up to a "nice" value (1, 2, 5 or 10 × a power of ten) for axis ticks.
function niceStep(value) {
  const pow = 10 ** Math.floor(Math.log10(value))
  const n = value / pow
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * pow
}


export default function LineChart({ rows, initialInvestment }) {
  // Which year the mouse/finger is over (null = none). Only this component needs it.
  const [hoverIndex, setHoverIndex] = useState(null)

  // Year 0 is the starting point, before any growth has happened.
  const start = Number(initialInvestment)
  const data = [{ year: 0, value: start, invested: start }].concat(
    rows.map((r) => ({ year: r.year, value: r.valueEndOfYear, invested: r.investedCapital })),
  )
  const years = data.length - 1

  // Y scale: pick a tidy step so the axis ends on a round number.
  const maxValue = Math.max(...data.map((d) => d.value), 1)
  const step = niceStep(maxValue / 4)
  const yMax = Math.ceil(maxValue / step) * step
  const ticks = Array.from({ length: Math.round(yMax / step) + 1 }, (_, i) => i * step)

  const x = (i) => M.left + (i / years) * INNER_W
  const y = (v) => M.top + INNER_H - (v / yMax) * INNER_H

  const toPath = (key) => data.map((d, i) => `${i === 0 ? 'M' : 'L'}${x(i)},${y(d[key])}`).join(' ')
  const valueLine = toPath('value')
  const areaPath = `${valueLine} L${x(years)},${y(0)} L${x(0)},${y(0)} Z`

  // Show roughly 10 x-axis labels however long the projection is.
  const labelEvery = Math.ceil(years / 10)

  // Convert the pointer position into the nearest year index.
  const handlePointerMove = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    const svgX = ((e.clientX - box.left) / box.width) * W
    const i = Math.round(((svgX - M.left) / INNER_W) * years)
    setHoverIndex(Math.min(years, Math.max(0, i)))
  }

  const hovered = hoverIndex === null ? null : data[hoverIndex]
  const tipX = hovered ? Math.min(Math.max(x(hoverIndex) - 75, M.left), W - M.right - 150) : 0

  return (
    <section className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-slate-200" aria-label="Line graph">
      <h2 className="mb-4 text-lg font-bold text-slate-900">Value vs money invested</h2>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full touch-none"
        role="img"
        aria-label={`Line graph of portfolio value and money invested over ${years} years`}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setHoverIndex(null)}
      >
        {/* Horizontal grid lines + y-axis labels */}
        {ticks.map((t) => (
          <g key={t}>
            <line x1={M.left} x2={W - M.right} y1={y(t)} y2={y(t)} className="stroke-slate-200" />
            <text x={M.left - 8} y={y(t) + 4} textAnchor="end" className="fill-slate-500 text-[11px]">
              {formatCompactCurrency(t)}
            </text>
          </g>
        ))}

        {/* X-axis labels (years) */}
        {data.map((d, i) =>
          d.year % labelEvery === 0 ? (
            <text key={d.year} x={x(i)} y={H - 10} textAnchor="middle" className="fill-slate-500 text-[11px]">
              {d.year}
            </text>
          ) : null,
        )}

        {/* Soft fill under the value line, then the two lines */}
        <path d={areaPath} className="fill-brand-500/10" />
        <path d={toPath('invested')} fill="none" className="stroke-slate-500" strokeWidth="2" strokeDasharray="6 4" />
        <path d={valueLine} fill="none" className="stroke-brand-600" strokeWidth="3" strokeLinejoin="round" />

        {/* Hover marker + tooltip (conditional rendering) */}
        {hovered && (
          <g pointerEvents="none">
            <line x1={x(hoverIndex)} x2={x(hoverIndex)} y1={M.top} y2={y(0)} className="stroke-slate-300" />
            <circle cx={x(hoverIndex)} cy={y(hovered.value)} r="5" className="fill-brand-600 stroke-white" strokeWidth="2" />
            <circle cx={x(hoverIndex)} cy={y(hovered.invested)} r="4" className="fill-slate-500 stroke-white" strokeWidth="2" />
            <g transform={`translate(${tipX}, ${M.top})`}>
              <rect width="150" height="58" rx="8" className="fill-slate-900" opacity="0.92" />
              <text x="10" y="17" className="fill-white text-[11px] font-semibold">Year {hovered.year}</text>
              <text x="10" y="33" className="fill-emerald-300 text-[11px]">Value: {formatCurrency(hovered.value)}</text>
              <text x="10" y="49" className="fill-slate-300 text-[11px]">Invested: {formatCurrency(hovered.invested)}</text>
            </g>
          </g>
        )}
      </svg>

      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
        <span className="flex items-center gap-1">
          <span className="h-0.5 w-5 bg-brand-600" /> Portfolio value
        </span>
        <span className="flex items-center gap-1">
          <span className="h-0.5 w-5 border-t-2 border-dashed border-slate-500" /> Money invested
        </span>
        <span className="ml-auto">Years →</span>
      </div>
    </section>
  )
}
