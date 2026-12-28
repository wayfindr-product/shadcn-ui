import { useState } from "react"
import { ExternalLink, Lightbulb, Bug, HelpCircle, Trash2 } from "lucide-react"
import { PageTop } from "@/components/Shell"
import { Card, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button, buttonClass } from "@/components/ui/button"
import { Input, Label, Select, Textarea } from "@/components/ui/input"
import { useToast } from "@/components/ui/toast"
import { config, inArtifact } from "@/lib/config"
import { store, type Feedback } from "@/lib/store"
import { useStore } from "@/hooks/useStore"
import { modules } from "@/data/modules"
import { fmtDate } from "@/lib/utils"

const TYPES: { v: Feedback["type"]; icon: typeof Lightbulb }[] = [{ v: "Idea", icon: Lightbulb }, { v: "Bug", icon: Bug }, { v: "Question", icon: HelpCircle }]

export function FeedbackPage() {
  const toast = useToast()
  const { feedback } = useStore()
  const [type, setType] = useState<Feedback["type"]>("Idea")
  const [module, setModule] = useState(modules[0].name)
  const [title, setTitle] = useState("")
  const [detail, setDetail] = useState("")
  const [jiraUrl, setJiraUrl] = useState<string | null>(null)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (title.trim().length < 4) return toast("Give the feedback a short title.")
    const form = config.links.jiraDiscoveryIdeaForm
    const fb = store.addFeedback({ type, module, title: title.trim(), detail: detail.trim() }, form ? "Sent" : "Logged")
    if (form) {
      // Jira Product Discovery idea forms take a prefilled summary and description.
      const url = new URL(form)
      url.searchParams.set("summary", `[${module}] ${fb.title}`)
      url.searchParams.set("description", `${type} from ${fb.by}\n\n${fb.detail}`)
      if (inArtifact) {
        setJiraUrl(url.toString())
        toast("Logged. Use the link below to finish in Jira Product Discovery.")
      } else {
        window.open(url.toString(), "_blank", "noopener")
        toast("Opened Jira Product Discovery with your feedback filled in.")
      }
    } else {
      toast("Feedback saved in this browser.")
    }
    setTitle("")
    setDetail("")
  }

  return (
    <div className="enter flex flex-col gap-5">
      <PageTop title="Feedback" lead="Share an idea, report a bug or ask the product team a question about Bundle." />

      <section className="grid gap-3.5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <Card>
          <CardHeader className="mb-3"><h2>Send feedback</h2></CardHeader>
          <form onSubmit={submit} className="grid gap-3.5">
            <div className="grid grid-cols-3 gap-2">
              {TYPES.map(({ v, icon: Icon }) => (
                <button key={v} type="button" onClick={() => setType(v)} aria-pressed={type === v} className={`flex min-h-11 items-center justify-center gap-2 rounded-[10px] border text-sm font-bold ${type === v ? "border-gold bg-gold-tint text-gold-2" : "border-line text-mut hover:text-ink"}`}><Icon className="size-4" />{v}</button>
              ))}
            </div>
            <div><Label htmlFor="fb-mod">Module</Label><Select id="fb-mod" className="mt-1.5" value={module} onChange={(e) => setModule(e.target.value)}>{modules.map((m) => <option key={m.id}>{m.name}</option>)}<option>Something else</option></Select></div>
            <div><Label htmlFor="fb-title">Title</Label><Input id="fb-title" className="mt-1.5" placeholder="One line that says it" value={title} onChange={(e) => setTitle(e.target.value)} /></div>
            <div><Label htmlFor="fb-detail">Details</Label><Textarea id="fb-detail" className="mt-1.5" placeholder="What happened, what you expected, which client it matters for" value={detail} onChange={(e) => setDetail(e.target.value)} /></div>
            <Button type="submit">Send to the product team</Button>
            {jiraUrl && <a href={jiraUrl} target="_blank" rel="noreferrer" className={buttonClass({ variant: "outline" })}>Finish in Jira Product Discovery <ExternalLink /></a>}
            <p className="text-xs text-faint">{config.links.jiraDiscoveryIdeaForm ? "Feedback becomes an idea in Jira Product Discovery, where you can follow its status." : "Feedback is saved in this browser for now. It does not reach Jira Product Discovery yet."}</p>
          </form>
        </Card>
        <Card>
          <CardHeader className="mb-3"><h2>Feedback tracker</h2><Badge>{feedback.length}</Badge></CardHeader>
          {feedback.length === 0 ? (
            <p className="text-sm text-mut">Nothing yet. The first idea you send appears here with its status.</p>
          ) : (
            <ul className="grid gap-2">
              {feedback.map((f) => (
                <li key={f.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 rounded-[10px] bg-side p-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2"><Badge tone={f.type === "Bug" ? "coral" : f.type === "Idea" ? "gold" : "blue"}>{f.type}</Badge><Badge tone="outline">{f.module}</Badge><span className="text-xs text-faint">{fmtDate(f.at)} by {f.by}</span></div>
                    <div className="mt-1.5 font-bold">{f.title}</div>
                    {f.detail && <p className="mt-0.5 text-sm text-mut">{f.detail}</p>}
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge tone={f.status === "Sent" ? "green" : "neutral"}>{f.status}</Badge>
                    <Button variant="destructive" size="icon" aria-label="Delete feedback" onClick={() => store.removeFeedback(f.id)}><Trash2 /></Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </section>
    </div>
  )
}
