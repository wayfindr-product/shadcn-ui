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
  const progress = modules.map((m) => ({ m, ...stepsFor(viewed[m.id] ?? []) }))
  const completed = progress.filter((p) => p.done === 3).length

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
            {progress.map(({ m, done }) => (
              <div key={m.id} className="min-w-0">
                <div className="flex justify-between gap-2"><span className="truncate">{m.name}</span><span className="num text-mut">{done === 3 ? "done" : done ? `${done}/3` : "new"}</span></div>
                <Bar value={(done / 3) * 100} tone={done === 3 ? "green" : "gold"} className="mt-1" />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <p className="text-sm text-mut">Each module has a guideline, a demo video and an exam. About fifteen minutes each.</p>
          <Link to="/app/learn" className={buttonClass()}><GraduationCap /> Learn Bundle 2.0 <ArrowRight /></Link>
        </div>
      </Card>
    </div>
  )
}
