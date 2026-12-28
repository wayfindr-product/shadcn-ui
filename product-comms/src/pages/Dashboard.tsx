import { Link } from "react-router-dom"
import { ArrowRight, CalendarDays, MessageSquareText, Users, BookOpenCheck } from "lucide-react"
import { PageTop } from "@/components/Shell"
import { Card, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bar, Ring } from "@/components/ui/progress"
import { Bars } from "@/components/Charts"
import { Rankings, useRows } from "@/components/Rankings"
import { buttonClass } from "@/components/ui/button"
import { useStore } from "@/hooks/useStore"
import { pointsFor } from "@/lib/store"
import { liveModules } from "@/data/modules"
import prioritization from "@/data/prioritization.json"
import timeline from "@/data/timeline.json"
import { PHASES, PHASE_FILL } from "./Timeline"
import showtell from "@/data/showtell.json"
import { departments, headcount } from "@/data/team"
import { cn, fmtDate } from "@/lib/utils"

export function Dashboard() {
  const { user, attempts, viewed, feedback, events } = useStore()
  const { rows, remote } = useRows()
  const p = pointsFor(attempts, viewed)
  const hour = new Date().getHours()
  const hello = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"
  const next = showtell.sessions.find((s) => new Date(s.date) >= new Date()) ?? showtell.sessions[0]
  const signedIn = remote ? rows.length : new Set(events.filter((e) => e.type === "sign_in").map((e) => e.email)).size
  const passRate = rows.length ? Math.round((rows.reduce((n, r) => n + r.passed, 0) / (rows.length * liveModules.length)) * 100) : 0
  const byDept = departments.map((d) => ({ name: d, value: rows.filter((r) => r.department === d).length })).filter((d) => d.value > 0 || !remote)
  const todayIso = new Date().toISOString().slice(0, 10)
  const phaseNow = (ph: string) => timeline.items.filter((i) => i.phase === ph && i.start && i.end && i.start <= todayIso && i.end >= todayIso).length
  const phaseAll = (ph: string) => timeline.items.filter((i) => i.phase === ph).length
  const thisQuarter = prioritization.items.filter((i) => i.quarter === "Q1").slice(0, 5)
  const understood = liveModules.map((m) => ({ m, best: p.best.get(m.id)?.pct ?? 0, seen: (viewed[m.id] ?? []).length }))

  return (
    <div className="enter flex flex-col gap-5">
      <PageTop title={`${hello}, ${user?.name.split(" ")[0]}`} lead="How well Wayfindr understands Bundle today, what is live, and what the product team ships next.">
        <Link to="/app/learn" className={buttonClass()}>Continue learning <ArrowRight /></Link>
      </PageTop>

      <section className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-4" aria-label="Key numbers">
        <Kpi icon={Users} label="People signed in" value={`${signedIn}`} sub={`of about ${headcount} at Wayfindr`} bar={(signedIn / headcount) * 100} />
        <Kpi icon={BookOpenCheck} label="Exam pass rate" value={`${passRate}%`} sub={`${liveModules.length} live modules, pass mark 70%`} bar={passRate} tone="green" />
        <Kpi icon={MessageSquareText} label="Feedback logged" value={`${feedback.length}`} sub="Ideas and bugs from Bundle Live" bar={Math.min(100, feedback.length * 10)} tone="purple" />
        <Kpi icon={CalendarDays} label="Next Show and Tell" value={fmtDate(next.date)} sub={next.theme} bar={0} tone="blue" />
      </section>

      <section className="grid gap-3.5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Card>
          <CardHeader>
            <div><h2>FY27 roadmap</h2><p className="text-sm text-mut">Phases running now, from Jira Product Discovery. Synced {timeline.updatedAt}.</p></div>
            <Link to="/app/timeline" className={buttonClass({ variant: "outline", size: "sm" })}>Open roadmap</Link>
          </CardHeader>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {PHASES.map((ph) => (
              <div key={ph} className="rounded-xl bg-side p-3.5">
                <span className="flex items-center gap-1.5 text-xs font-bold text-mut"><i className={cn("inline-block size-2 rounded-full", PHASE_FILL[ph])} />{ph}</span>
                <div className="mt-2 font-display text-3xl font-extrabold num">{phaseNow(ph)}</div>
                <div className="text-xs text-faint">of {phaseAll(ph)} planned</div>
              </div>
            ))}
          </div>
          <h3 className="mb-2 mt-5">Priorities for Q1 2027</h3>
          <ol className="grid gap-1.5">
            {thisQuarter.map((i) => (
              <li key={i.priority} className="flex items-center gap-3 rounded-[10px] bg-side px-3 py-2.5">
                <span className="num w-5 text-center font-display font-bold text-gold">{i.priority}</span>
                <span className="flex-1 truncate font-bold">{i.title}</span>
                {i.inProgress && <Badge tone="gold">In progress</Badge>}
              </li>
            ))}
          </ol>
        </Card>

        <Card>
          <CardHeader><h2>Your progress</h2><Badge tone="gold">{p.total} pts</Badge></CardHeader>
          <div className="flex items-center gap-5">
            <Ring value={p.passed / liveModules.length} label={`${p.passed}/${liveModules.length}`} sub="exams passed" />
            <div className="grid flex-1 gap-3 text-sm">
              {understood.map(({ m, best, seen }) => (
                <div key={m.id}>
                  <div className="flex justify-between gap-2"><span className="truncate">{m.name}</span><span className="num text-mut">{best ? `${best}%` : seen ? "read" : "new"}</span></div>
                  <Bar value={best || seen * 15} tone={best >= 70 ? "green" : "gold"} className="mt-1" />
                </div>
              ))}
            </div>
          </div>
        </Card>
      </section>

      <section className="grid gap-3.5 lg:grid-cols-2">
        <Card>
          <CardHeader><div><h2>Adoption by team</h2><p className="text-sm text-mut">People who signed in, by team.</p></div></CardHeader>
          <Bars data={byDept} hot={user?.department} />
        </Card>
        <Card>
          <CardHeader><div><h2>Modules least understood</h2><p className="text-sm text-mut">Lowest best exam score first. A gap here is a Show and Tell topic.</p></div></CardHeader>
          <Bars data={[...understood].sort((a, b) => a.best - b.best).map((u) => ({ name: u.m.name, value: u.best }))} />
        </Card>
      </section>

      <section>
        <div className="mb-3 flex items-end justify-between gap-3">
          <div><h2>Rankings</h2><p className="text-sm text-mut">Quarterly seasons, reset at each Show and Tell.</p></div>
          <Link to="/app/learn" className={buttonClass({ variant: "ghost", size: "sm" })}>All rankings <ArrowRight /></Link>
        </div>
        <Rankings compact />
      </section>
    </div>
  )
}

function Kpi({ icon: Icon, label, value, sub, bar, tone = "gold" }: { icon: typeof Users; label: string; value: string; sub: string; bar: number; tone?: "gold" | "green" | "purple" | "blue" }) {
  return (
    <Card glow className="flex min-h-[150px] flex-col gap-1.5">
      <div className="flex items-center justify-between text-mut"><span className="text-sm">{label}</span><Icon className="size-4" /></div>
      <div className="font-display text-[32px] font-extrabold leading-tight num">{value}</div>
      <div className="mt-auto text-sm text-mut">{sub}</div>
      {bar > 0 && <Bar value={bar} tone={tone} />}
    </Card>
  )
}
