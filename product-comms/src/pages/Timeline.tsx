import { useState } from "react"
import { ExternalLink, RefreshCw } from "lucide-react"
import { PageTop } from "@/components/Shell"
import { Card } from "@/components/ui/card"
import { Badge, statusTone } from "@/components/ui/badge"
import { Tabs } from "@/components/ui/tabs"
import { buttonClass } from "@/components/ui/button"
import { config } from "@/lib/config"
import { fmtDate, cn } from "@/lib/utils"
import prioritization from "@/data/prioritization.json"
import timeline from "@/data/timeline.json"
import { PhaseGantt } from "@/components/PhaseGantt"
import showtell from "@/data/showtell.json"

type Tab = "priority" | "timeline" | "showtell"

const QUARTERS = ["Q1", "Q2", "Q3", "Q4", "2028"]
const QUARTER_LABEL: Record<string, string> = { Q1: "Q1 2027", Q2: "Q2 2027", Q3: "Q3 2027", Q4: "Q4 2027", "2028": "2028 and later" }

export function Timeline() {
  const [tab, setTab] = useState<Tab>("priority")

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

      {tab === "timeline" && <PhaseGantt />}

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

    </div>
  )
}
