import { Bar as RBar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const tip = { contentStyle: { background: "#1b3152", border: "1px solid #365479", borderRadius: 8, color: "#f5f7fa", fontSize: 13 }, cursor: { fill: "rgba(239,186,90,.08)" } }

/** Horizontal bars, one brand color, highlight passed through `hot`. */
export function Bars({ data, hot }: { data: { name: string; value: number }[]; hot?: string }) {
  return (
    <ResponsiveContainer width="100%" height={Math.max(160, data.length * 34)}>
      <BarChart data={data} layout="vertical" margin={{ left: 8, right: 24, top: 4, bottom: 4 }}>
        <CartesianGrid horizontal={false} stroke="#27405f" />
        <XAxis type="number" tick={{ fill: "#9fb0c7", fontSize: 12 }} axisLine={false} tickLine={false} allowDecimals={false} />
        <YAxis type="category" dataKey="name" width={120} tick={{ fill: "#f5f7fa", fontSize: 13 }} axisLine={false} tickLine={false} />
        <Tooltip {...tip} />
        <RBar dataKey="value" radius={[0, 6, 6, 0]} isAnimationActive>
          {data.map((d) => <Cell key={d.name} fill={d.name === hot ? "#efba5a" : "#7d9bf7"} />)}
        </RBar>
      </BarChart>
    </ResponsiveContainer>
  )
}
