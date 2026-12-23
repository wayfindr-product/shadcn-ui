import { useMemo, useState } from "react"
import { Link, Navigate, useParams } from "react-router-dom"
import confetti from "canvas-confetti"
import { AnimatePresence, motion } from "motion/react"
import { ArrowLeft, BookOpen, Check, ClipboardCheck, ExternalLink, PlayCircle, RotateCcw, X } from "lucide-react"
import { Card, CardHeader } from "@/components/ui/card"
import { Badge, statusTone } from "@/components/ui/badge"
import { Button, buttonClass } from "@/components/ui/button"
import { Tabs } from "@/components/ui/tabs"
import { Bar, Ring } from "@/components/ui/progress"
import { useToast } from "@/components/ui/toast"
import { store } from "@/lib/store"
import { useStore } from "@/hooks/useStore"
import { modules } from "@/data/modules"
import { quizFor, type Quiz } from "@/data/quizzes"
import { cn } from "@/lib/utils"
import { inArtifact } from "@/lib/config"

type Tab = "guideline" | "video" | "exam"

export function ModulePage() {
  const { moduleId = "" } = useParams()
  const m = modules.find((x) => x.id === moduleId)
  const [tab, setTab] = useState<Tab>("guideline")
  const { attempts, viewed } = useStore()
  if (!m) return <Navigate to="/app/learn" replace />
  const quiz = quizFor(m.id)
  const mine = attempts.filter((a) => a.moduleId === m.id)
  const best = mine.reduce((b, a) => (a.pct > (b?.pct ?? -1) ? a : b), mine[0])
  const seen = viewed[m.id] ?? []

  return (
    <div className="enter flex flex-col gap-5">
      <Link to="/app/learn" className="inline-flex items-center gap-1.5 text-sm text-mut no-underline hover:text-ink"><ArrowLeft className="size-4" /> All modules</Link>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-[720px]">
          <div className="mb-2 flex flex-wrap gap-2"><Badge tone={statusTone(m.status)}>{m.status}</Badge><Badge tone="outline">{m.audience}</Badge></div>
          <h1>{m.name}</h1>
          <p className="mt-2 text-mut">{m.summary}</p>
        </div>
        <div className="flex items-center gap-4">
          <Ring value={best ? best.pct / 100 : 0} label={best ? `${best.pct}%` : "–"} sub={best ? (best.passed ? "passed" : "best so far") : "no attempt"} tone={best?.passed ? "#4fb88a" : "#efba5a"} size={92} />
        </div>
      </div>

      <Tabs value={tab} onChange={setTab} items={[{ value: "guideline", label: "Guideline" }, { value: "video", label: "Demo video", count: m.video?.length }, { value: "exam", label: "Exam", count: quiz?.questions.length }]} />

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
            <p className="text-sm text-mut">The complete user guide lives in Confluence, with screenshots and step-by-step instructions. Opening it counts towards Most Curious.</p>
            <a href={m.guidelineUrl} target="_blank" rel="noreferrer" onClick={() => store.markViewed(m.id, "guideline")} className={cn(buttonClass(), "mt-auto")}>Open in Confluence <ExternalLink /></a>
            {m.googleFormUrl && <a href={m.googleFormUrl} target="_blank" rel="noreferrer" className="text-sm">Share feedback about this guideline</a>}
          </Card>
        </div>
      )}

      {tab === "video" && (
        <div className="grid gap-3.5">
          {!m.video && <Card className="text-mut">No demo video yet for this module. The product team records one before each release.</Card>}
          {m.video?.map((v) => (
            <Card key={v.id} className="overflow-hidden p-0">
              <div className="flex items-center justify-between gap-3 px-5 py-3"><div className="flex items-center gap-2"><PlayCircle className="size-5 text-gold" /><h3>{v.label ?? "Demo"}</h3></div>{seen.includes("video") && <Badge tone="green"><Check className="size-3.5" /> Watched</Badge>}</div>
              {v.kind === "youtube" && !inArtifact ? (
                <iframe
                  title={v.label ?? m.name}
                  className="aspect-video w-full"
                  src={`https://www.youtube-nocookie.com/embed/${v.id}?rel=0`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  onLoad={() => store.markViewed(m.id, "video")}
                />
              ) : (
                <div className="flex flex-col items-start gap-3 border-t border-line px-5 py-5">
                  <p className="text-sm text-mut">{v.kind === "youtube" ? "A recorded demo on YouTube." : "An interactive walkthrough. Click through the real screens at your own pace."}</p>
                  <a href={v.kind === "youtube" ? `https://www.youtube.com/watch?v=${v.id}` : v.id} target="_blank" rel="noreferrer" onClick={() => store.markViewed(m.id, "video")} className={buttonClass()}>{v.kind === "youtube" ? "Watch on YouTube" : "Open walkthrough"} <ExternalLink /></a>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}

      {tab === "exam" && (quiz ? <Exam quiz={quiz} moduleName={m.name} /> : <Card className="text-mut">The exam for this module is on its way.</Card>)}
    </div>
  )
}

function Exam({ quiz, moduleName }: { quiz: Quiz; moduleName: string }) {
  const toast = useToast()
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [answers, setAnswers] = useState<number[]>([])
  const [done, setDone] = useState(false)
  const order = useMemo(() => quiz.questions, [quiz])
  const q = order[i]
  const correct = answers.filter((a, k) => a === order[k].answer).length

  const next = () => {
    if (picked === null) return
    const list = [...answers, picked]
    setAnswers(list)
    setPicked(null)
    if (i + 1 < order.length) return setI(i + 1)
    const score = list.filter((a, k) => a === order[k].answer).length
    const pct = Math.round((score / order.length) * 100)
    const passed = pct >= quiz.passMark
    store.recordAttempt({ moduleId: quiz.moduleId, score, total: order.length, pct, passed })
    setDone(true)
    if (passed) {
      confetti({ particleCount: 140, spread: 80, origin: { y: 0.6 }, colors: ["#efba5a", "#f6d08a", "#4fb88a", "#f5f7fa"] })
      toast(`Passed. ${moduleName} is now on your record.`)
    }
  }
  const reset = () => { setI(0); setPicked(null); setAnswers([]); setDone(false) }

  if (done) {
    const pct = Math.round((correct / order.length) * 100)
    const passed = pct >= quiz.passMark
    return (
      <Card className="grid gap-5 md:grid-cols-[auto_minmax(0,1fr)] md:items-center">
        <Ring value={pct / 100} label={`${pct}%`} sub={passed ? "passed" : "not yet"} tone={passed ? "#4fb88a" : "#f09a88"} size={140} />
        <div>
          <h2>{passed ? "Well done." : "Close. Have another go."}</h2>
          <p className="mt-1 text-mut">{correct} of {order.length} correct. The pass mark is {quiz.passMark}%.{passed ? " Your best score counts in the rankings." : " Reread the facts and try again; your best score is kept."}</p>
          <ol className="mt-4 grid gap-1.5 text-sm">
            {order.map((qq, k) => {
              const ok = answers[k] === qq.answer
              return (
                <li key={k} className="flex gap-2.5 rounded-[10px] bg-side px-3 py-2">
                  <span className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full", ok ? "bg-green-tint text-green" : "bg-coral-tint text-coral")}>{ok ? <Check className="size-3" /> : <X className="size-3" />}</span>
                  <span><span className="font-bold">{qq.q}</span>{!ok && <span className="block text-mut">Correct answer: {qq.options[qq.answer]}{qq.why ? `. ${qq.why}` : ""}</span>}</span>
                </li>
              )
            })}
          </ol>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="outline" onClick={reset}><RotateCcw /> Try again</Button>
            <Link to="/app/learn" className={buttonClass()}>Back to modules</Link>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="mx-auto w-full max-w-[760px]">
      <div className="mb-4 flex items-center justify-between text-sm text-mut">
        <span className="flex items-center gap-2"><ClipboardCheck className="size-4 text-gold" /> {quiz.title}{quiz.draft && <Badge tone="outline">Draft questions</Badge>}</span>
        <span className="num">Question {i + 1} of {order.length}</span>
      </div>
      <Bar value={(i / order.length) * 100} className="mb-5" />
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: .25 }}>
          <h2 className="text-xl">{q.q}</h2>
          <div className="mt-4 grid gap-2">
            {q.options.map((o, k) => (
              <button key={k} onClick={() => setPicked(k)} aria-pressed={picked === k} className={cn("flex items-center gap-3 rounded-[10px] border px-4 py-3 text-left transition-colors", picked === k ? "border-gold bg-gold-tint text-gold-2" : "border-line bg-side hover:border-line-strong")}>
                <span className={cn("grid size-7 shrink-0 place-items-center rounded-full font-display text-sm font-bold", picked === k ? "bg-gold text-gold-ink" : "bg-lift text-mut")}>{"ABCD"[k]}</span>
                {o}
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="mt-5 flex justify-end"><Button onClick={next} disabled={picked === null}>{i + 1 === order.length ? "Finish" : "Next"}</Button></div>
    </Card>
  )
}
