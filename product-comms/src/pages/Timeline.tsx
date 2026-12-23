import { useMemo, useState } from "react"
import { ExternalLink, RefreshCw } from "lucide-react"
import { PageTop } from "@/components/Shell"
import { Card, CardHeader } from "@/components/ui/card"
import { Badge, statusTone } from "@/components/ui/badge"
import { Tabs } from "@/components/ui/tabs"
import { buttonClass } from "@/components/ui/button"
import { Sheet } from "@/components/ui/sheet"
import { config } from "@/lib/config"
import { fmtDate, cn } from "@/lib/utils"
import roadmap from "@/data/roadmap.json"
import rollout from "@/data/rollout.json"
import showtell from "@/data/showtell.json"

type Tab = "product" | "rollout" | "showtell"
type Item = (typeof roadmap.items)[number]

const QUARTERS = ["Q4 2026", "Q1 2027", "Q2 2027", "Q3 2027", "Q4 2027"]
const RANGE = { start: new Date("2026-10-01"), end: new Date("2028-01-01") }
const pos = (iso: string) => ((new Date(iso).getTime() - RANGE.start.getTime()) / (RANGE.end.getTime() - RANGE.start.getTime())) * 100
const STATUS_FILL: Record<string, string> = { Live: "bg-green", "In development": "bg-gold", Committed: "bg-blue", Exploring: "bg-purple/70" }

export function Timeline() {
  const [tab, setTab] = useState<Tab>("product")
  const [open, setOpen] = useState<Item | null>(null)
  const [stream, setStream] = useState("All")
  const streams = useMemo(() => ["All", ...new Set(roadmap.items.map((i) => i.workstream))], [])
  const items = roadmap.items.filter((i) => stream === "All" || i.workstream === stream)
  const today = pos(new Date().toISOString().slice(0, 10))

  return (
    <div className="enter flex flex-col gap-5">
      <PageTop title="Development timeline" lead="What the product team builds, when it reaches clients, and what we present at each Show and Tell. Dates past this quarter are plans, not promises.">
        <a href={config.links.jiraDiscoveryProduct} target="_blank" rel="noreferrer" className={buttonClass({ variant: "outline" })}>Jira Product Discovery <ExternalLink /></a>
      </PageTop>

      <Tabs value={tab} onChange={setTab} items={[{ value: "product", label: "Product", count: roadmap.items.length }, { value: "rollout", label: "Roll-out", count: rollout.waves.length }, { value: "showtell", label: "Show and Tell", count: showtell.sessions.length }]} />

      {tab === "product" && (
        <Card className="overflow-hidden p-0">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
            <div className="flex flex-wrap gap-1.5">
              {streams.map((s) => (
                <button key={s} onClick={() => setStream(s)} className={cn("rounded-full border px-3 py-1 text-sm font-bold", stream === s ? "border-gold bg-gold-tint text-gold-2" : "border-line text-mut hover:text-ink")}>{s}</button>
              ))}
            </div>
            <span className="flex items-center gap-1.5 text-xs text-faint"><RefreshCw className="size-3" /> Updated {roadmap.updatedAt}</span>
          </div>
          <div className="overflow-x-auto">
            <div className="min-w-[860px]">
              <div className="grid grid-cols-[260px_minmax(0,1fr)] border-b border-line text-xs text-mut">
                <div className="px-5 py-2">Initiative</div>
                <div className="relative grid grid-cols-5">
                  {QUARTERS.map((q) => <div key={q} className="border-l border-line px-2 py-2">{q}</div>)}
                </div>
              </div>
              {items.map((i) => (
                <button key={i.key} onClick={() => setOpen(i)} className="grid w-full grid-cols-[260px_minmax(0,1fr)] border-b border-line text-left transition-colors hover:bg-lift/50">
                  <div className="flex items-center gap-3 px-5 py-3">
                    <span className="num w-5 text-center font-display text-sm font-bold text-gold">{i.priority}</span>
                    <span className="truncate font-bold">{i.title}</span>
                  </div>
                  <div className="relative grid grid-cols-5">
                    {QUARTERS.map((q) => <div key={q} className="border-l border-line" />)}
                    <div className="absolute inset-y-0 w-px bg-gold/70" style={{ left: `${today}%` }} />
                    <div className={cn("absolute top-1/2 h-5 -translate-y-1/2 rounded-full", STATUS_FILL[i.status] ?? "bg-lift")} style={{ left: `${pos(i.start)}%`, width: `${Math.max(2, pos(i.end) - pos(i.start))}%` }} title={`${fmtDate(i.start)} to ${fmtDate(i.end)}`} />
                  </div>
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-4 px-5 py-3 text-xs text-mut">
            {Object.entries(STATUS_FILL).map(([k, v]) => <span key={k} className="flex items-center gap-1.5"><i className={cn("inline-block h-2.5 w-5 rounded-full", v)} />{k}</span>)}
            <span className="flex items-center gap-1.5"><i className="inline-block h-3 w-px bg-gold" /> Today</span>
          </div>
        </Card>
      )}

      {tab === "rollout" && (
        <ol className="relative grid gap-3 pl-6 before:absolute before:inset-y-2 before:left-[9px] before:w-px before:bg-line">
          {rollout.waves.map((w, i) => {
            const past = new Date(w.when) < new Date()
            return (
              <li key={w.id} className="relative">
                <span className={cn("absolute -left-6 top-5 grid size-5 place-items-center rounded-full border-2 border-canvas", past || w.status === "In progress" ? "bg-gold" : "bg-lift")}>
                  {w.status === "In progress" && <span className="size-2 rounded-full bg-canvas pulse" />}
                </span>
                <Card glow className="grid gap-2 sm:grid-cols-[150px_minmax(0,1fr)]">
                  <div>
                    <div className="font-display text-lg font-bold">{fmtDate(w.when, { day: "numeric", month: "short", year: "numeric" })}</div>
                    <Badge tone={statusTone(w.status)} className="mt-1">{w.status}</Badge>
                  </div>
                  <div>
                    <h3>{w.title}</h3>
                    <p className="mt-1 text-sm text-mut">{w.notes}</p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {w.modules.map((m) => <Badge key={m}>{m}</Badge>)}
                      <Badge tone="outline">{w.audience}</Badge>
                    </div>
                  </div>
                </Card>
                {i === rollout.waves.length - 1 && null}
              </li>
            )
          })}
          <li className="text-xs text-faint">Roll-out dates follow the Jira Product Discovery roll-out view. <a href={config.links.jiraDiscoveryRollout} target="_blank" rel="noreferrer">Open the view</a>.</li>
        </ol>
      )}

      {tab === "showtell" && (
        <div className="grid gap-3.5 md:grid-cols-2">
          {showtell.sessions.map((s) => (
            <Card key={s.quarter} glow className="flex flex-col gap-3">
              <CardHeader className="mb-0">
                <span className="font-display text-2xl font-extrabold text-gold">{s.quarter}</span>
                <Badge tone={statusTone(s.status)}>{s.status}</Badge>
              </CardHeader>
              <h3 className="text-xl">{s.theme}</h3>
              <p className="text-sm text-mut">{fmtDate(s.date, { weekday: "long", day: "numeric", month: "long" })}. {s.format}.</p>
              <div>
                <div className="mb-1.5 text-xs font-bold uppercase tracking-wide text-faint">Modules we share</div>
                <div className="flex flex-wrap gap-1.5">{s.modules.map((m) => <Badge key={m}>{m}</Badge>)}</div>
              </div>
              <div className="mt-auto text-xs text-faint">Owner: {s.owner}</div>
            </Card>
          ))}
        </div>
      )}

      <Sheet open={!!open} onClose={() => setOpen(null)} title={open?.title ?? ""}>
        {open && (
          <div className="grid gap-4 text-sm">
            <div className="flex flex-wrap gap-2"><Badge tone={statusTone(open.status)}>{open.status}</Badge><Badge>{open.workstream}</Badge><Badge tone="outline">Priority {open.priority}</Badge></div>
            <Row k="Initiative" v={open.initiative} />
            <Row k="Outcome" v={open.outcome} />
            <Row k="Window" v={`${fmtDate(open.start, { month: "short", year: "numeric" })} to ${fmtDate(open.end, { month: "short", year: "numeric" })}`} />
            <Row k="Requested by" v={open.requestedBy} />
            <p className="text-xs text-faint">Status words: Live is in production. In development has a team on it now. Committed is planned for this fiscal year. Exploring is being scoped and may move.</p>
          </div>
        )}
      </Sheet>
    </div>
  )
}

function Row({ k, v }: { k: string; v: string }) {
  return <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-3 border-t border-line pt-3"><span className="text-mut">{k}</span><span>{v}</span></div>
}
