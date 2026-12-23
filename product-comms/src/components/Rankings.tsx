import { useEffect, useState } from "react"
import { Brain, Compass, Rocket, Trophy } from "lucide-react"
import { Card, CardHeader } from "./ui/card"
import { Badge } from "./ui/badge"
import { useStore } from "@/hooks/useStore"
import { fetchLeaderboard, pointsFor, type LeaderRow } from "@/lib/store"
import { config } from "@/lib/config"
import { cn } from "@/lib/utils"

type Board = { key: keyof Pick<LeaderRow, "sharp" | "curious" | "fast">; title: string; blurb: string; icon: typeof Brain; unit: string }
const BOARDS: Board[] = [
  { key: "sharp", title: "Sharpest", blurb: "Best average exam score.", icon: Brain, unit: "%" },
  { key: "curious", title: "Most curious", blurb: "Most guidelines read and demos watched.", icon: Compass, unit: " pts" },
  { key: "fast", title: "Fastest learner", blurb: "Biggest jump from first attempt to best.", icon: Rocket, unit: " pts" },
]

/** Builds this browser's own row so the boards work before the sheet is connected. */
export function useRows() {
  const { user, attempts, viewed } = useStore()
  const [remote, setRemote] = useState<LeaderRow[] | null>(null)
  useEffect(() => { fetchLeaderboard().then(setRemote) }, [])
  const p = pointsFor(attempts, viewed)
  const avg = p.best.size ? Math.round([...p.best.values()].reduce((n, a) => n + a.pct, 0) / p.best.size) : 0
  let fast = 0
  const byModule = new Map<string, number[]>()
  attempts.forEach((a) => byModule.set(a.moduleId, [...(byModule.get(a.moduleId) ?? []), a.pct]))
  byModule.forEach((list) => (fast += Math.max(0, Math.max(...list) - list[0])))
  const mine: LeaderRow | null = user ? { name: user.name, department: user.department, sharp: avg, curious: p.curiosity, fast, total: p.total, passed: p.passed } : null
  const rows = remote && remote.length ? remote : mine ? [mine] : []
  return { rows, mine, remote: !!(remote && remote.length) }
}

export function Rankings({ compact }: { compact?: boolean }) {
  const { rows, mine, remote } = useRows()
  return (
    <div className="grid gap-3.5 md:grid-cols-3">
      {BOARDS.map((b) => {
        const sorted = [...rows].sort((x, y) => y[b.key] - x[b.key]).slice(0, compact ? 3 : 5)
        return (
          <Card key={b.key} glow className="flex flex-col">
            <CardHeader className="mb-3">
              <div className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center rounded-[10px] bg-gold-tint text-gold-2"><b.icon className="size-4.5" /></span>
                <div>
                  <h3>{b.title}</h3>
                  <p className="text-xs text-mut">{b.blurb}</p>
                </div>
              </div>
            </CardHeader>
            <ol className="grid gap-1.5">
              {sorted.map((r, i) => (
                <li key={r.name + i} className={cn("flex items-center gap-3 rounded-[10px] px-2.5 py-2", mine && r.name === mine.name ? "bg-gold-tint/50" : "bg-side")}>
                  <span className={cn("num w-5 text-center font-display text-sm font-bold", i === 0 ? "text-gold" : "text-mut")}>{i + 1}</span>
                  <span className="flex-1 truncate font-bold">{r.name}</span>
                  <span className="hidden text-xs text-faint sm:block">{r.department}</span>
                  <span className="num font-display font-bold text-gold-2">{r[b.key]}{b.unit}</span>
                </li>
              ))}
              {sorted.length === 0 && <li className="text-sm text-mut">No scores yet. Finish one exam to appear here.</li>}
            </ol>
          </Card>
        )
      })}
      {!remote && (
        <p className="text-xs text-faint md:col-span-3">
          Showing this browser only. Set <code className="text-mut">leaderboardCsv</code> in the config to show the whole company{config.trackingWebhook ? "" : " (see the tracking sheet setup in the README)"}.
        </p>
      )}
    </div>
  )
}

export function Badges() {
  const { attempts, viewed } = useStore()
  const p = pointsFor(attempts, viewed)
  const earned = [
    { id: "first", label: "First steps", desc: "Opened your first guideline", ok: Object.keys(viewed).length > 0 },
    { id: "watcher", label: "Watcher", desc: "Watched a demo video", ok: Object.values(viewed).some((l) => l.includes("video")) },
    { id: "pass1", label: "Certified", desc: "Passed your first exam", ok: p.passed >= 1 },
    { id: "pass3", label: "Half way", desc: "Passed three exams", ok: p.passed >= 3 },
    { id: "all", label: "Bundle expert", desc: "Passed every live module", ok: p.passed >= 6 },
    { id: "perfect", label: "Flawless", desc: "Scored 100% on an exam", ok: attempts.some((a) => a.pct === 100) },
  ]
  return (
    <div className="flex flex-wrap gap-2">
      {earned.map((b) => (
        <Badge key={b.id} tone={b.ok ? "gold" : "outline"} title={b.desc} className={cn(!b.ok && "opacity-60")}>
          <Trophy className="size-3.5" /> {b.label}
        </Badge>
      ))}
    </div>
  )
}
