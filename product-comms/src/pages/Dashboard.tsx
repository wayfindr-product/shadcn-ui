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

export function Dashboard() {
  const { user, viewed } = useStore()
  const hour = new Date().getHours()
  const hello = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"
  const progress = modules.map((m) => ({ m, ...stepsFor(m, viewed[m.id] ?? []) }))
  const completed = progress.filter((p) => p.complete).length

  return (
    <div className="enter flex flex-col gap-5">
      <PageTop title={`${hello}, ${user?.name.split(" ")[0]}`} lead="What the product team is building this year, and where you are with Bundle 2.0." />

      <section className="flex min-w-0 flex-col gap-3">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><h2>FY27 timeline</h2><p className="text-sm text-mut">One row per module, one bar per phase. From Jira Product Discovery.</p></div>
          <Link to="/app/timeline" className={buttonClass({ variant: "outline" })}>FY27 product roadmap <ArrowRight /></Link>
        </div>
        <PhaseGantt />
      </section>

      <Card>
        <CardHeader><h2>Your progress</h2><Badge tone={completed === modules.length ? "green" : "gold"}>{completed} of {modules.length} done</Badge></CardHeader>
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-8">
          <Ring value={completed / modules.length} label={`${completed}/${modules.length}`} sub="modules" />
          <div className="grid min-w-0 flex-1 gap-x-8 gap-y-4 text-sm sm:grid-cols-2 xl:grid-cols-4">
            {progress.map(({ m, done, total, complete }) => (
              <div key={m.id} className="min-w-0">
                <div className="flex justify-between gap-2"><span className="truncate">{m.name}</span><span className="num text-mut">{complete ? "done" : done ? `${done}/${total}` : "new"}</span></div>
                <Bar value={(done / total) * 100} tone={complete ? "green" : "gold"} className="mt-1" />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <p className="text-sm text-mut">Read the guideline, watch the demo where there is one, take the exam. About fifteen minutes a module.</p>
          <Link to="/app/learn" className={buttonClass()}><GraduationCap /> Learn Bundle 2.0 <ArrowRight /></Link>
        </div>
      </Card>
    </div>
  )
}
