import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { motion } from "motion/react"
import { ArrowRight, ShieldCheck } from "lucide-react"
import { GlobeBackground } from "@/components/GlobeBackground"
import { Wordmark } from "@/components/Logo"
import { Button } from "@/components/ui/button"
import { Input, Label, Select } from "@/components/ui/input"
import { config } from "@/lib/config"
import { store } from "@/lib/store"
import { departments, type Department } from "@/data/team"
import { modules } from "@/data/modules"

const emailOk = (v: string) => {
  const m = v.trim().toLowerCase().match(/^[^@\s]+@([^@\s]+\.[^@\s]+)$/)
  return !!m && config.allowedDomains.includes(m[1])
}

export function Landing() {
  const nav = useNavigate()
  const loc = useLocation() as { state?: { from?: string } }
  const existing = store.user()
  const [name, setName] = useState(existing?.name ?? "")
  const [email, setEmail] = useState(existing?.email ?? "")
  const [dept, setDept] = useState<Department>(existing?.department ?? "Operations")
  const [err, setErr] = useState("")

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim().length < 2) return setErr("Enter your name.")
    if (!emailOk(email)) return setErr(`Use your ${config.allowedDomains.join(" or ")} email address.`)
    store.signIn({ name: name.trim(), email: email.trim().toLowerCase(), department: dept })
    nav(loc.state?.from ?? "/app/dashboard")
  }

  const live = modules.filter((m) => m.status === "Live").length
  const building = modules.filter((m) => m.status === "In development").length

  return (
    <div className="relative min-h-dvh overflow-hidden bg-canvas">
      <GlobeBackground className="pointer-events-none absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(11,22,38,.97)_0%,rgba(11,22,38,.6)_38%,rgba(11,22,38,.08)_100%)]" />

      <header className="relative z-10 flex items-center justify-between px-6 py-5 md:px-12">
        <Wordmark className="h-7" />
        <span className="hidden text-sm text-mut sm:block">Made by the {config.ownerTeam}</span>
      </header>

      <div className="relative z-10 grid gap-10 px-6 pb-16 pt-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,420px)] md:items-center md:px-12 md:pt-10 lg:gap-16">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, ease: [.2, .8, .2, 1] }} className="max-w-[640px]">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold-tint/60 px-3 py-1 text-sm font-bold text-gold-2">
            {config.fiscalYear} product communication
          </span>
          <h1 className="text-[clamp(38px,5.4vw,66px)] leading-[1.02]">
            Bundle, explained for <span className="bg-[linear-gradient(90deg,#efba5a,#f6d08a,#efba5a)] bg-clip-text text-transparent shimmer">everyone at Wayfindr</span>.
          </h1>
          <p className="mt-6 max-w-[54ch] text-lg text-mut">
            What is live, what is coming, and how to show it to a client. One place for the roadmap, the demo environment, the guidelines and a short exam for each module.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
            <Stat n={live} label="modules live" />
            <Stat n={building} label="in development" />
            <Stat n={4} label="Show and Tell sessions in 2027" />
          </div>
        </motion.div>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .7, delay: .15, ease: [.2, .8, .2, 1] }}
          className="rounded-[18px] border border-line bg-card/90 p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,.7)] backdrop-blur-md md:p-7"
        >
          <h2 className="text-2xl">Sign in</h2>
          <p className="mt-1 text-sm text-mut">Your Wayfindr email keeps this internal and lets you keep your score.</p>
          <div className="mt-5 grid gap-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input id="name" className="mt-1.5" autoComplete="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="email">Work email</Label>
              <Input id="email" className="mt-1.5" type="email" autoComplete="email" placeholder={`you@${config.allowedDomains[0]}`} value={email} onChange={(e) => { setEmail(e.target.value); setErr("") }} />
            </div>
            <div>
              <Label htmlFor="dept">Team</Label>
              <Select id="dept" className="mt-1.5" value={dept} onChange={(e) => setDept(e.target.value as Department)}>
                {departments.map((d) => <option key={d}>{d}</option>)}
              </Select>
            </div>
            {err && <p role="alert" className="text-sm font-bold text-coral">{err}</p>}
            <Button type="submit" size="lg" className="mt-1 w-full">
              {existing ? "Continue" : "Enter the hub"} <ArrowRight />
            </Button>
            <p className="flex items-start gap-2 text-xs text-faint"><ShieldCheck className="mt-0.5 size-3.5 shrink-0" /> Internal use only. Sign-ins are logged so the product team can see who has read what.</p>
          </div>
        </motion.form>
      </div>
    </div>
  )
}

function Stat({ n, label }: { n: number; label: string }) {
  return (
    <div>
      <div className="font-display text-4xl font-extrabold text-gold num">{n}</div>
      <div className="text-sm text-mut">{label}</div>
    </div>
  )
}
