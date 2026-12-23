import { useState } from "react"

/** Horizontal bars in one brand color, the highlighted row in gold. Plain SVG
 *  with a hover tooltip, so the page carries no charting library. */
export function Bars({ data, hot }: { data: { name: string; value: number }[]; hot?: string }) {
  const [tip, setTip] = useState<number | null>(null)
  const max = Math.max(1, ...data.map((d) => d.value))
  const ticks = max <= 5 ? max : 5
  const row = 34, left = 128, right = 40, W = 640, H = Math.max(160, data.length * row + 28)
  const inner = W - left - right
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label="Bar chart" onMouseLeave={() => setTip(null)}>
      {Array.from({ length: ticks + 1 }, (_, i) => {
        const v = Math.round((max / ticks) * i), x = left + (inner * i) / ticks
        return (
          <g key={i}>
            <line x1={x} x2={x} y1={4} y2={H - 24} stroke="#27405f" />
            <text x={x} y={H - 8} textAnchor="middle" fontSize="12" fill="#9fb0c7">{v}</text>
          </g>
        )
      })}
      {data.map((d, i) => {
        const y = 10 + i * row, w = (inner * d.value) / max
        return (
          <g key={d.name} onMouseEnter={() => setTip(i)}>
            <text x={left - 10} y={y + 15} textAnchor="end" fontSize="13" fill="#f5f7fa">{d.name.length > 18 ? d.name.slice(0, 17) + "…" : d.name}</text>
            <rect x={left} y={y} width={inner} height={22} fill={tip === i ? "rgba(239,186,90,.08)" : "transparent"} />
            <rect x={left} y={y + 2} width={Math.max(w, 0)} height={18} rx={5} fill={d.name === hot ? "#efba5a" : "#7d9bf7"} className="bar-fill" />
            {tip === i && <text x={left + w + 8} y={y + 15} fontSize="12" fontWeight="700" fill="#f5f7fa" className="num">{d.value}</text>}
          </g>
        )
      })}
    </svg>
  )
}
