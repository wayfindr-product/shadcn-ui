import { useState } from "react"
import { ExternalLink, RefreshCw } from "lucide-react"
import { PageTop } from "@/components/Shell"
import { Card } from "@/components/ui/card"
import { Tabs } from "@/components/ui/tabs"
import { buttonClass } from "@/components/ui/button"
import { config } from "@/lib/config"
import { cn } from "@/lib/utils"
import prioritization from "@/data/prioritization.json"
import timeline from "@/data/timeline.json"
import { PhaseGantt } from "@/components/PhaseGantt"

type Tab = "priority" | "timeline"

const QUARTERS = ["Q1", "Q2", "Q3", "Q4", "2028"]
const QUARTER_LABEL: Record<string, string> = { Q1: "Q1 2027", Q2: "Q2 2027", Q3: "Q3 2027", Q4: "Q4 2027", "2028": "2028 and later" }

export function Timeline() {
  const [tab, setTab] = useState<Tab>("priority")

  return (
    <div className="enter flex flex-col gap-5">
      <PageTop title="FY27 product roadmap" lead="What the product team has agreed to build this year, and when each phase runs. Dates past this quarter are plans, not promises.">
        <a href={config.links.jiraDiscoveryProduct} target="_blank" rel="noreferrer" className={buttonClass({ variant: "outline" })}>Jira Product Discovery <ExternalLink /></a>
      </PageTop>

      <Tabs value={tab} onChange={setTab} items={[{ value: "priority", label: "Prioritization", count: prioritization.items.length }, { value: "timeline", label: "Timeline", count: timeline.items.length }]} />

      {tab === "priority" && (
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-mut">
            <span>Each column is the quarter work is expected to start.</span>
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
                    <div key={i.title} className={cn("glow flex items-start gap-3 rounded-xl border px-3 py-2.5", i.inProgress ? "border-gold/50 bg-gold-tint/40" : "border-line bg-lift/40")}>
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
    </div>
  )
}
