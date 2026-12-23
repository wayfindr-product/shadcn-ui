import { cn } from "@/lib/utils"

export function Tabs<T extends string>({ value, onChange, items, className }: { value: T; onChange: (v: T) => void; items: { value: T; label: string; count?: number }[]; className?: string }) {
  return (
    <div role="tablist" className={cn("flex gap-1 border-b border-line", className)}>
      {items.map((it) => (
        <button
          key={it.value}
          role="tab"
          aria-selected={value === it.value}
          onClick={() => onChange(it.value)}
          className={cn("-mb-px min-h-11 border-b-2 px-4 font-bold text-mut transition-colors", value === it.value ? "border-gold text-ink" : "border-transparent hover:text-ink")}
        >
          {it.label}
          {it.count !== undefined && <span className="ml-2 text-sm font-normal text-faint num">{it.count}</span>}
        </button>
      ))}
    </div>
  )
}

export function Segmented<T extends string>({ value, onChange, items }: { value: T; onChange: (v: T) => void; items: { value: T; label: string }[] }) {
  return (
    <div className="inline-flex rounded-[10px] border border-line bg-side p-0.5">
      {items.map((it) => (
        <button key={it.value} aria-pressed={value === it.value} onClick={() => onChange(it.value)} className={cn("min-h-9 rounded-[8px] px-3.5 text-sm font-bold text-mut", value === it.value && "bg-lift text-ink")}>
          {it.label}
        </button>
      ))}
    </div>
  )
}
