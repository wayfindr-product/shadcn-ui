import { Link } from "react-router-dom"
import { ArrowRight, GraduationCap } from "lucide-react"
import { PageTop } from "@/components/Shell"
import { Card, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bar, Ring } from "@/components/ui/progress"
import { PhaseGantt } from "@/components/PhaseGantt"
import { buttonClass } from "@/components/ui/button"
import { useStore } from "@/hooks/useStore"
import { modules } from "@/data/modules"
import { stepsFor } from "@/lib/progress"
import { cn } from "@/lib/utils"
import timeline from "@/data/timeline.json"

export function Dashboard() {
  const { user, viewed } = useStore()
  const hour = new Date().getHours()
  const hello = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"
  const progress = modules.map((m) => ({ m, ...stepsFor(viewed[m.id] ?? []) }))
  const completed = progress.filter((p) => p.done === 3).length

  return (
    <div className="enter flex flex-col gap-5">
      <PageTop title={`${hello}, ${user?.name.split(" ")[0]}`} lead="What the product team is building this year, and where you are with Bundle 2.0.">
        <Link to="/app/timeline" className={buttonClass({ variant: "outline" })}>FY27 product roadmap <ArrowRight /></Link>
      </PageTop>

      <section className="grid gap-3.5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex items-end justify-between gap-3">
            <div><h2>FY27 timeline</h2><p className="text-sm text-mut">One row per module, one bar per phase. From Jira Product Discovery, synced {timeline.updatedAt}.</p></div>
          </div>
          <PhaseGantt />
        </div>

        <Card className="flex flex-col">
          <CardHeader><h2>Your progress</h2><Badge tone={completed === modules.length ? "green" : "gold"}>{completed} of {modules.length} done</Badge></CardHeader>
          <div className="flex items-center gap-5">
            <Ring value={completed / modules.length} label={`${completed}/${modules.length}`} sub="modules" />
            <div className="grid flex-1 gap-3 text-sm">
              {progress.map(({ m, done }) => (
                <div key={m.id}>
                  <div className="flex justify-between gap-2"><span className="truncate">{m.name}</span><span className="num text-mut">{done === 3 ? "done" : done ? `${done}/3` : "new"}</span></div>
                  <Bar value={(done / 3) * 100} tone={done === 3 ? "green" : "gold"} className="mt-1" />
                </div>
              ))}
            </div>
          </div>
          <p className="mt-5 text-sm text-mut">Each module has a guideline, a demo video and an exam. About fifteen minutes each.</p>
          <Link to="/app/learn" className={cn(buttonClass(), "mt-3 w-full")}><GraduationCap /> Learn Bundle 2.0 <ArrowRight /></Link>
        </Card>
      </section>
    </div>
  )
}
