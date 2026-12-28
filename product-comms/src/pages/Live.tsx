import { ExternalLink, Gamepad2, MonitorPlay } from "lucide-react"
import { PageTop } from "@/components/Shell"
import { Card, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { buttonClass } from "@/components/ui/button"
import { config } from "@/lib/config"

export function Live() {
  return (
    <div className="enter flex flex-col gap-5">
      <PageTop title="Bundle Live" lead="Try the product, or show it to a client." />

      <section className="grid gap-3.5">
        <Card glow className="flex flex-col gap-3">
          <CardHeader className="mb-0"><div className="flex items-center gap-2.5"><span className="grid size-9 place-items-center rounded-[10px] bg-green-tint text-green"><MonitorPlay className="size-4.5" /></span><h2>Demo environment</h2></div><Badge tone="green">Safe to play</Badge></CardHeader>
          <p className="text-sm text-mut">A test instance of Bundle 2.0 with sample clients, orders and warehouses. Nothing you do here reaches a real client. Ask the product team for a login if you do not have one.</p>
          <div className="mt-auto flex flex-wrap gap-2">
            <a href={config.links.demoEnvironment} target="_blank" rel="noreferrer" className={buttonClass()}>Open client demo <ExternalLink /></a>
            <a href={config.links.demoAdminEnvironment} target="_blank" rel="noreferrer" className={buttonClass({ variant: "outline" })}>Open internal demo <ExternalLink /></a>
          </div>
        </Card>
      </section>

      <section>
        <div className="mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1"><Gamepad2 className="size-5 shrink-0 text-gold" /><h2>Playground</h2><span className="w-full text-sm text-mut sm:w-auto">The screen guidelines and the clickable prototype, for demos and design reviews.</span></div>
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {config.playground.map((p) => (
            <a key={p.url} href={p.url} target="_blank" rel="noreferrer" className="group rounded-card border border-line bg-card p-5 no-underline transition-[transform,border-color] hover:-translate-y-0.5 hover:border-gold/60">
              <Badge tone="purple">{p.tag}</Badge>
              <h3 className="mt-3 text-ink group-hover:text-gold-2">{p.title}</h3>
              <p className="mt-1 text-sm text-mut">{p.description}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-gold">{p.cta} <ExternalLink className="size-3.5" /></span>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
