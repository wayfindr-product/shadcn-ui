import { useState } from "react"
import { Link, Navigate, useParams } from "react-router-dom"
import { ArrowLeft, BookOpen, Check, ClipboardCheck, ExternalLink, PlayCircle } from "lucide-react"
import { Card, CardHeader } from "@/components/ui/card"
import { Badge, statusTone } from "@/components/ui/badge"
import { Button, buttonClass } from "@/components/ui/button"
import { Tabs } from "@/components/ui/tabs"
import { Ring } from "@/components/ui/progress"
import { store } from "@/lib/store"
import { useStore } from "@/hooks/useStore"
import { modules } from "@/data/modules"
import { stepsFor } from "@/lib/progress"
import { config } from "@/lib/config"
import { cn } from "@/lib/utils"

type Tab = "guideline" | "video" | "exam"

export function ModulePage() {
  const { moduleId = "" } = useParams()
  const m = modules.find((x) => x.id === moduleId)
  const [tab, setTab] = useState<Tab>("guideline")
  const { viewed } = useStore()
  if (!m) return <Navigate to="/app/learn" replace />
  const seen = viewed[m.id] ?? []
  const { done } = stepsFor(seen)
  const youtube = m.video?.find((v) => v.kind === "youtube")
  const videoUrl = youtube ? `https://www.youtube.com/watch?v=${youtube.id}&list=${config.demoPlaylistId}` : config.links.demoPlaylist

  return (
    <div className="enter flex flex-col gap-5">
      <Link to="/app/learn" className="inline-flex items-center gap-1.5 text-sm text-mut no-underline hover:text-ink"><ArrowLeft className="size-4" /> All modules</Link>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-[720px]">
          <div className="mb-2 flex flex-wrap gap-2"><Badge tone={statusTone(m.status)}>{m.status}</Badge><Badge tone="outline">{m.audience}</Badge></div>
          <h1>{m.name}</h1>
          <p className="mt-2 text-mut">{m.summary}</p>
        </div>
        <Ring value={done / 3} label={`${done}/3`} sub={done === 3 ? "complete" : "steps done"} tone={done === 3 ? "#4fb88a" : "#efba5a"} size={92} />
      </div>

      <Tabs value={tab} onChange={setTab} items={[{ value: "guideline", label: "Guideline" }, { value: "video", label: "Demo video" }, { value: "exam", label: "Exam" }]} />

      {tab === "guideline" && (
        <div className="grid gap-3.5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <Card>
            <CardHeader><div className="flex items-center gap-2"><BookOpen className="size-5 text-gold" /><h2>What to know</h2></div>{seen.includes("facts") && <Badge tone="green"><Check className="size-3.5" /> Read</Badge>}</CardHeader>
            <ol className="grid gap-2">
              {m.facts.map((f, i) => (
                <li key={i} className="flex gap-3 rounded-[10px] bg-side px-3.5 py-2.5"><span className="num font-display font-bold text-gold">{i + 1}</span><span>{f}</span></li>
              ))}
            </ol>
            {!seen.includes("facts") && <Button variant="outline" className="mt-4" onClick={() => store.markViewed(m.id, "facts")}><Check /> I have read these</Button>}
          </Card>
          <Card className="flex flex-col gap-3">
            <h2>Full guideline</h2>
            <p className="text-sm text-mut">The complete user guide lives in Confluence, with screenshots and step-by-step instructions.</p>
            <a href={m.guidelineUrl} target="_blank" rel="noreferrer" onClick={() => store.markViewed(m.id, "guideline")} className={cn(buttonClass(), "mt-auto")}>Open in Confluence <ExternalLink /></a>
            {m.googleFormUrl && <a href={m.googleFormUrl} target="_blank" rel="noreferrer" className="text-sm">Share feedback about this guideline</a>}
          </Card>
        </div>
      )}

      {tab === "video" && (
        <StepCard icon={PlayCircle} title={youtube?.label ?? "Demo video"} done={seen.includes("video")} doneLabel="Watched"
          text={youtube ? "A recorded walkthrough of this module on the Bundle demo playlist." : "The demo playlist on YouTube holds the recorded walkthroughs. Pick this module's video from the list."}
          href={videoUrl} cta={youtube ? "Watch on YouTube" : "Open the demo playlist"} onOpen={() => store.markViewed(m.id, "video")} />
      )}

      {tab === "exam" && (
        <StepCard icon={ClipboardCheck} title="Exam" done={seen.includes("exam")} doneLabel="Opened"
          text="The exams live in a shared Google Drive folder, one per module. Open the folder, pick this module's exam and submit it there."
          href={config.links.examFolder} cta="Open the exam folder" onOpen={() => store.markViewed(m.id, "exam")} />
      )}
    </div>
  )
}

function StepCard({ icon: Icon, title, done, doneLabel, text, href, cta, onOpen }: { icon: typeof PlayCircle; title: string; done: boolean; doneLabel: string; text: string; href: string; cta: string; onOpen: () => void }) {
  return (
    <Card className="flex max-w-[720px] flex-col gap-3">
      <CardHeader className="mb-0"><div className="flex items-center gap-2"><Icon className="size-5 text-gold" /><h2>{title}</h2></div>{done && <Badge tone="green"><Check className="size-3.5" /> {doneLabel}</Badge>}</CardHeader>
      <p className="text-sm text-mut">{text}</p>
      <a href={href} target="_blank" rel="noreferrer" onClick={onOpen} className={cn(buttonClass(), "self-start")}>{cta} <ExternalLink /></a>
    </Card>
  )
}
