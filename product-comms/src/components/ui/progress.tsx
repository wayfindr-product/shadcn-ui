import { cn } from "@/lib/utils"

export function Bar({ value, className, tone = "gold" }: { value: number; className?: string; tone?: "gold" | "green" | "purple" | "blue" }) {
  const color = { gold: "bg-gold", green: "bg-green", purple: "bg-purple", blue: "bg-blue" }[tone]
  return (
    <div className={cn("h-1.5 w-full overflow-hidden rounded-full bg-lift", className)}>
      <div className={cn("bar-fill h-full rounded-full", color)} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  )
}

export function Ring({ value, size = 96, label, sub, tone = "#efba5a" }: { value: number; size?: number; label: string; sub?: string; tone?: string }) {
  const r = 44
  const c = 2 * Math.PI * r
  const p = Math.max(0, Math.min(1, value))
  return (
    <svg viewBox="0 0 110 110" width={size} height={size} role="img" aria-label={`${label}${sub ? ` ${sub}` : ""}`}>
      <circle cx="55" cy="55" r={r} fill="none" stroke="#1b3152" strokeWidth="9" />
      <circle cx="55" cy="55" r={r} fill="none" stroke={tone} strokeWidth="9" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - p)} transform="rotate(-90 55 55)" style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(.2,.8,.2,1)" }} />
      <text x="55" y={sub ? 54 : 61} textAnchor="middle" fontSize={sub ? 22 : 26} fontWeight="700" fill="#f5f7fa" fontFamily="Nohemi, Lato, sans-serif">{label}</text>
      {sub && <text x="55" y="74" textAnchor="middle" fontSize="11" fill="#9fb0c7">{sub}</text>}
    </svg>
  )
}
