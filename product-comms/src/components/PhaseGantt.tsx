import { useMemo, useState } from "react"
import { ExternalLink, RefreshCw, Users } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge, statusTone } from "@/components/ui/badge"
import { buttonClass } from "@/components/ui/button"
import { Sheet } from "@/components/ui/sheet"
import { config } from "@/lib/config"
import { fmtDate, cn } from "@/lib/utils"
import timeline from "@/data/timeline.json"

export type Idea = (typeof timeline.items)[number]

/** Phases as Jira Product Discovery names them, in delivery order. */
export const PHASES = ["Discovery", "Delivery", "Testing", "Education"] as const
export const PHASE_FILL: Record<string, string> = { Discovery: "bg-purple", Delivery: "bg-gold", Testing: "bg-blue", Education: "bg-green" }
const PHASE_TONE: Record<string, "purple" | "gold" | "blue" | "green"> = { Discovery: "purple", Delivery: "gold", Testing: "blue", Education: "green" }

/** Month columns for the Gantt, derived from the data so new ideas extend the axis. */
function useRange(items: Idea[]) {
  return useMemo(() => {
    const dated = items.filter((i) => i.start && i.end)
    const min = new Date(Math.min(...dated.map((i) => +new Date(i.start!))))
    const max = new Date(Math.max(...dated.map((i) => +new Date(i.end!))))
    const start = new Date(min.getFullYear(), min.getMonth(), 1)
    const end = new Date(max.getFullYear(), max.getMonth() + 1, 1)
    const months: Date[] = []
    for (let d = new Date(start); d < end; d.setMonth(d.getMonth() + 1)) months.push(new Date(d))
    const pos = (iso: string) => ((+new Date(iso) - +start) / (+end - +start)) * 100
    return { months, pos }
  }, [items])
}

/** The FY27 phase timeline: one row per module, one bar per Jira idea. */
export function PhaseGantt() {
  const [open, setOpen] = useState<Idea | null>(null)
  const dated = timeline.items.filter((i) => i.start && i.end)
  const undated = timeline.items.filter((i) => !i.start || !i.end)
  const { months, pos } = useRange(timeline.items)
  const modules = useMemo(() => [...new Set(dated.map((i) => i.module))], [dated])
  const today = pos(new Date().toISOString().slice(0, 10))

  return (
    <>
      <Card className="overflow-hidden p-0">
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
      <div className="flex flex-wrap gap-4 text-xs text-mut">
        {PHASES.map((p) => <span key={p} className="flex items-center gap-1.5"><i className={cn("inline-block h-2.5 w-5 rounded-full", PHASE_FILL[p])} />{p}</span>)}
        <span className="flex items-center gap-1.5"><i className="inline-block h-3 w-px bg-gold" /> Today</span>
      </div>
      <span className="flex items-center gap-1.5 text-xs text-faint"><RefreshCw className="size-3" /> Jira synced {timeline.updatedAt}</span>
    </div>
    <div className="overflow-x-auto">
      <div className="min-w-[860px]">
        <div className="grid grid-cols-[240px_minmax(0,1fr)] border-b border-line text-xs text-mut">
          <div className="px-5 py-2">Module</div>
          <div className="grid" style={{ gridTemplateColumns: `repeat(${months.length}, minmax(0, 1fr))` }}>
            {months.map((m) => <div key={+m} className="border-l border-line px-2 py-2">{m.toLocaleDateString("en-US", { month: "short", year: "numeric" })}</div>)}
          </div>
        </div>
        {modules.map((mod) => {
          const rows = dated.filter((i) => i.module === mod).sort((a, b) => a.start!.localeCompare(b.start!))
          // Lay bars out in lanes so overlapping phases do not hide each other.
          const lanes: Idea[][] = []
          rows.forEach((r) => { const lane = lanes.find((l) => l[l.length - 1].end! < r.start!); lane ? lane.push(r) : lanes.push([r]) })
          return (
            <div key={mod} className="grid grid-cols-[240px_minmax(0,1fr)] border-b border-line">
              <div className="flex flex-col justify-center gap-1 px-5 py-3">
                <span className="font-bold">{mod}</span>
                <span className="text-xs text-mut">{rows[0].start && fmtDate(rows[0].start)} to {fmtDate(rows[rows.length - 1].end!)}</span>
              </div>
              <div className="relative grid py-2" style={{ gridTemplateColumns: `repeat(${months.length}, minmax(0, 1fr))` }}>
                {months.map((m) => <div key={+m} className="border-l border-line" />)}
                <div className="absolute inset-y-0 w-px bg-gold/70" style={{ left: `${today}%` }} />
                <div className="absolute inset-x-0 top-2 flex flex-col gap-1">
                  {lanes.map((lane, li) => (
                    <div key={li} className="relative h-6">
                      {lane.map((i) => (
                        <button key={i.key} onClick={() => setOpen(i)} title={`${i.summary}: ${fmtDate(i.start!)} to ${fmtDate(i.end!)}`} className={cn("absolute top-0 h-6 truncate rounded-md px-2 text-left text-[11px] font-bold leading-6 text-canvas transition-transform hover:scale-y-110", PHASE_FILL[i.phase ?? ""] ?? "bg-lift", i.status !== "Parking lot" && "ring-2 ring-ink/60")} style={{ left: `${pos(i.start!)}%`, width: `${Math.max(1.5, pos(i.end!) - pos(i.start!))}%` }}>{i.summary}</button>
                      ))}
                    </div>
                  ))}
                </div>
                <div style={{ height: `${lanes.length * 28 - 4}px` }} />
              </div>
            </div>
          )
        })}
      </div>
    </div>
    {undated.length > 0 && (
      <div className="flex flex-wrap items-center gap-2 px-5 py-3 text-xs text-mut">
        <span>Not scheduled yet:</span>
        {undated.map((i) => <Badge key={i.key} tone="outline">{i.summary}</Badge>)}
      </div>
    )}
  </Card>

      <Sheet open={!!open} onClose={() => setOpen(null)} title={open?.summary ?? ""}>
        {open && (
          <div className="flex flex-col gap-4 text-sm">
            <div className="flex flex-wrap gap-2">
              {open.phase && <Badge tone={PHASE_TONE[open.phase]}>{open.phase}</Badge>}
              <Badge tone={statusTone(open.status)}>{open.status}</Badge>
              <Badge tone="outline">{open.key}</Badge>
            </div>
            <dl className="grid grid-cols-[110px_1fr] gap-y-2 text-mut">
              <dt>Module</dt><dd className="text-ink">{open.module}</dd>
              <dt>Starts</dt><dd className="text-ink">{open.start ? fmtDate(open.start) : "Not set"}</dd>
              <dt>Target</dt><dd className="text-ink">{open.end ? fmtDate(open.end) : "Not set"}</dd>
              <dt>Squad</dt><dd className="flex items-center gap-1.5 text-ink">{open.team ? <><Users className="size-3.5" /> {open.team}</> : "Not assigned"}</dd>
            </dl>
            <a href={`https://${config.jiraSite}/browse/${open.key}`} target="_blank" rel="noreferrer" className={buttonClass({ variant: "outline" })}>Open in Jira <ExternalLink /></a>
          </div>
        )}
      </Sheet>
    </>
  )
}
