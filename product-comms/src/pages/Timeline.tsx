import { useMemo, useState } from "react"
import { ExternalLink, RefreshCw, Users } from "lucide-react"
import { PageTop } from "@/components/Shell"
import { Card } from "@/components/ui/card"
import { Badge, statusTone } from "@/components/ui/badge"
import { Tabs } from "@/components/ui/tabs"
import { buttonClass } from "@/components/ui/button"
import { Sheet } from "@/components/ui/sheet"
import { config } from "@/lib/config"
import { fmtDate, cn } from "@/lib/utils"
import prioritization from "@/data/prioritization.json"
import timeline from "@/data/timeline.json"
import showtell from "@/data/showtell.json"

type Tab = "priority" | "timeline" | "showtell"
type Idea = (typeof timeline.items)[number]

/** Phases as Jira Product Discovery names them, in delivery order. */
export const PHASES = ["Discovery", "Delivery", "Testing", "Education"] as const
export const PHASE_FILL: Record<string, string> = { Discovery: "bg-purple", Delivery: "bg-gold", Testing: "bg-blue", Education: "bg-green" }
const PHASE_TONE: Record<string, "purple" | "gold" | "blue" | "green"> = { Discovery: "purple", Delivery: "gold", Testing: "blue", Education: "green" }

const QUARTERS = ["Q1", "Q2", "Q3", "Q4", "2028"]
const QUARTER_LABEL: Record<string, string> = { Q1: "Q1 2027", Q2: "Q2 2027", Q3: "Q3 2027", Q4: "Q4 2027", "2028": "2028 and later" }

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

export function Timeline() {
  const [tab, setTab] = useState<Tab>("priority")
  const [open, setOpen] = useState<Idea | null>(null)
  const dated = timeline.items.filter((i) => i.start && i.end)
  const undated = timeline.items.filter((i) => !i.start || !i.end)
  const { months, pos } = useRange(timeline.items)
  const modules = useMemo(() => [...new Set(dated.map((i) => i.module))], [dated])
  const today = pos(new Date().toISOString().slice(0, 10))

  return (
    <div className="enter flex flex-col gap-5">
      <PageTop title="FY27 product roadmap" lead="What the product team has agreed to build this year, in which order, and when each phase runs. Dates past this quarter are plans, not promises.">
        <a href={config.links.jiraDiscoveryProduct} target="_blank" rel="noreferrer" className={buttonClass({ variant: "outline" })}>Jira Product Discovery <ExternalLink /></a>
      </PageTop>

      <Tabs value={tab} onChange={setTab} items={[{ value: "priority", label: "Prioritization", count: prioritization.items.length }, { value: "timeline", label: "Timeline", count: timeline.items.length }, { value: "showtell", label: "Show and Tell", count: showtell.sessions.length }]} />

      {tab === "priority" && (
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-mut">
            <span>Ranked by leadership. The number is the final priority across the whole year; the column is the quarter work is expected to start.</span>
            <a href={config.links.roadmapSheet} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs text-faint hover:text-ink"><RefreshCw className="size-3" /> Sheet updated {prioritization.updatedAt}</a>
          </div>
          <div className="grid gap-3.5 lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2">
            {QUARTERS.map((q, qi) => {
              const list = prioritization.items.filter((i) => i.quarter === q)
              return (
                <Card key={q} className="flex flex-col gap-2.5 p-4" style={{ animationDelay: `${qi * 60}ms` }}>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg font-extrabold text-gold">{QUARTER_LABEL[q]}</span>
                    <span className="num text-xs text-faint">{list.length}</span>
                  </div>
                  {list.map((i) => (
                    <div key={i.priority} className={cn("glow flex items-start gap-3 rounded-xl border px-3 py-2.5", i.inProgress ? "border-gold/50 bg-gold-tint/40" : "border-line bg-lift/40")}>
                      <span className={cn("num grid size-7 shrink-0 place-items-center rounded-lg font-display text-sm font-extrabold", i.inProgress ? "bg-gold text-gold-ink" : "bg-card text-gold")}>{i.priority}</span>
                      <div className="min-w-0">
                        <div className="text-sm font-bold leading-tight">{i.title}</div>
                        {i.inProgress && <span className="mt-1 inline-flex items-center gap-1 text-xs text-gold-2"><i className="size-1.5 rounded-full bg-gold pulse" /> In progress</span>}
                      </div>
                    </div>
                  ))}
                </Card>
              )
            })}
          </div>
        </div>
      )}

      {tab === "timeline" && (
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
      )}

      {tab === "showtell" && (
        <div className="grid gap-3.5 md:grid-cols-2">
          {showtell.sessions.map((s) => (
            <Card key={s.quarter} glow className="flex flex-col gap-3">
              <div className="mb-0 flex items-center justify-between">
                <span className="font-display text-2xl font-extrabold text-gold">{s.quarter}</span>
                <Badge tone={statusTone(s.status)}>{s.status}</Badge>
              </div>
              <h3 className="text-xl">{s.theme}</h3>
              <p className="text-sm text-mut">{fmtDate(s.date, { weekday: "long", day: "numeric", month: "long" })}. {s.format}.</p>
              <div>
                <div className="text-xs text-faint">On the agenda</div>
                <div className="mt-1.5 flex flex-wrap gap-1.5">{s.modules.map((m) => <Badge key={m}>{m}</Badge>)}</div>
              </div>
              <p className="text-sm text-mut">Run by the {s.owner.toLowerCase()}.</p>
            </Card>
          ))}
        </div>
      )}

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
    </div>
  )
}
