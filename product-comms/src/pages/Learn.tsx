import { Link } from "react-router-dom"
import { ArrowRight, BookOpen, PlayCircle, ClipboardCheck, ExternalLink } from "lucide-react"
import { PageTop } from "@/components/Shell"
import { Badge, statusTone } from "@/components/ui/badge"
import { Bar } from "@/components/ui/progress"
import { buttonClass } from "@/components/ui/button"
import { useStore } from "@/hooks/useStore"
import { modules } from "@/data/modules"
import { stepsFor } from "@/lib/progress"
import { config } from "@/lib/config"
import { cn } from "@/lib/utils"

export function Learn() {
  const { viewed } = useStore()
  return (
    <div className="enter flex flex-col gap-6">
      <PageTop title="Learn Bundle 2.0" lead="Read the guideline, watch the demo, take the exam. Each module takes about fifteen minutes.">
        <a href={config.links.demoPlaylist} target="_blank" rel="noreferrer" className={buttonClass({ variant: "outline" })}>Demo playlist <ExternalLink /></a>
        <a href={config.links.guidelinesSpace} target="_blank" rel="noreferrer" className={buttonClass({ variant: "outline" })}>All guidelines <ExternalLink /></a>
      </PageTop>

      <section>
        <h2 className="mb-3">Modules</h2>
        <div className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
          {modules.map((m, i) => {
            const { guideline, video, exam, done, total, complete } = stepsFor(m, viewed[m.id] ?? [])
            return (
              <Link key={m.id} to={`/app/learn/${m.id}`} className={cn("group flex flex-col gap-3 rounded-card border border-line bg-card p-5 no-underline transition-[transform,border-color] hover:-translate-y-0.5 hover:border-gold/60", m.status !== "Live" && "opacity-80")}>
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-10 place-items-center rounded-[10px] bg-side font-display text-lg font-extrabold text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <Badge tone={statusTone(m.status)}>{m.status}</Badge>
                </div>
                <div>
                  <h3 className="text-lg text-ink group-hover:text-gold-2">{m.name}</h3>
                  <p className="mt-1 text-sm text-mut">{m.tagline}</p>
                </div>
                <div className="mt-auto">
                  <div className="mb-1.5 flex items-center gap-3 text-xs text-mut">
                    <Step ok={guideline} icon={BookOpen} label="Guideline" />
                    {m.videos && <Step ok={video} icon={PlayCircle} label={m.videos.length > 1 ? `${m.videos.length} demos` : "Demo"} />}
                    <Step ok={exam} icon={ClipboardCheck} label="Exam" />
                  </div>
                  <Bar value={(done / total) * 100} tone={complete ? "green" : "gold"} />
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-bold text-gold">{complete ? "Review" : done ? "Continue" : "Start"} <ArrowRight className="size-3.5" /></span>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}

function Step({ ok, icon: Icon, label }: { ok: boolean; icon: typeof BookOpen; label: string }) {
  return <span className={cn("flex items-center gap-1", ok && "text-green")}><Icon className="size-3.5" />{label}</span>
}
