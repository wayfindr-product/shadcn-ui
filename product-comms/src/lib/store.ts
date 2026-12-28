/**
 * Browser-side state plus optional tracking.
 *
 * GitHub Pages is static, so there is no server to hold sessions or scores.
 * Everything is kept in localStorage first. When `config.trackingWebhook` is
 * set, each event is also POSTed to a Google Apps Script web app that appends
 * it to a Google Sheet. That gives the product team a login log and company-
 * wide rankings without running a backend.
 */
import { config } from "./config"
import type { Department } from "@/data/team"

export type User = { name: string; email: string; department: Department; since: string }
export type Attempt = { moduleId: string; score: number; total: number; pct: number; at: string; passed: boolean }
export type Feedback = { id: string; module: string; type: "Idea" | "Bug" | "Question"; title: string; detail: string; at: string; by: string; status: "Sent" | "Logged" }
export type Event = { type: string; at: string; email?: string; name?: string; department?: string; payload?: Record<string, unknown> }

const K = {
  user: "bph.user",
  attempts: "bph.attempts",
  viewed: "bph.viewed",
  feedback: "bph.feedback",
  events: "bph.events",
}

const read = <T,>(k: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(k)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}
const write = (k: string, v: unknown) => localStorage.setItem(k, JSON.stringify(v))

const listeners = new Set<() => void>()
export const subscribe = (fn: () => void) => {
  listeners.add(fn)
  return () => {
    listeners.delete(fn)
  }
}
const emit = () => listeners.forEach((fn) => fn())

export const store = {
  user: (): User | null => read<User | null>(K.user, null),
  attempts: (): Attempt[] => read<Attempt[]>(K.attempts, []),
  viewed: (): Record<string, string[]> => read<Record<string, string[]>>(K.viewed, {}),
  feedback: (): Feedback[] => read<Feedback[]>(K.feedback, []),
  events: (): Event[] => read<Event[]>(K.events, []),

  signIn(u: Omit<User, "since">) {
    const user: User = { ...u, since: new Date().toISOString() }
    write(K.user, user)
    track("sign_in", {}, user)
    emit()
    return user
  },
  signOut() {
    track("sign_out")
    localStorage.removeItem(K.user)
    emit()
  },
  markViewed(moduleId: string, what: "guideline" | "video" | "facts" | "exam") {
    const v = store.viewed()
    const list = new Set(v[moduleId] ?? [])
    const isNew = !list.has(what)
    list.add(what)
    v[moduleId] = [...list]
    write(K.viewed, v)
    if (isNew) track("viewed", { moduleId, what })
    emit()
  },
  recordAttempt(a: Omit<Attempt, "at">) {
    const attempt: Attempt = { ...a, at: new Date().toISOString() }
    write(K.attempts, [...store.attempts(), attempt])
    track("quiz", { ...attempt })
    emit()
    return attempt
  },
  addFeedback(f: Omit<Feedback, "id" | "at" | "by" | "status">, status: Feedback["status"]) {
    const user = store.user()
    const fb: Feedback = { ...f, id: Math.random().toString(36).slice(2, 9), at: new Date().toISOString(), by: user?.name ?? "Unknown", status }
    write(K.feedback, [fb, ...store.feedback()])
    track("feedback", { ...fb })
    emit()
    return fb
  },
  removeFeedback(id: string) {
    write(K.feedback, store.feedback().filter((f) => f.id !== id))
    emit()
  },
}

export function track(type: string, payload: Record<string, unknown> = {}, user = store.user()) {
  const ev: Event = { type, at: new Date().toISOString(), email: user?.email, name: user?.name, department: user?.department, payload }
  const events = store.events()
  events.push(ev)
  write(K.events, events.slice(-500))
  if (config.trackingWebhook) {
    // Apps Script web apps answer with a redirect that browsers cannot read
    // cross-origin, so send as no-cors and treat it as fire-and-forget.
    fetch(config.trackingWebhook, { method: "POST", mode: "no-cors", body: JSON.stringify(ev), headers: { "Content-Type": "text/plain" } }).catch(() => {})
  }
}

/** Points: 10 per guideline opened, 10 per video watched, quiz percentage, 25 bonus for a pass. */
export function pointsFor(attempts: Attempt[], viewed: Record<string, string[]>) {
  const best = new Map<string, Attempt>()
  attempts.forEach((a) => {
    const cur = best.get(a.moduleId)
    if (!cur || a.pct > cur.pct) best.set(a.moduleId, a)
  })
  let quiz = 0
  best.forEach((a) => (quiz += a.pct + (a.passed ? 25 : 0)))
  const curiosity = Object.values(viewed).reduce((n, list) => n + list.length * 10, 0)
  return { quiz, curiosity, total: quiz + curiosity, passed: [...best.values()].filter((a) => a.passed).length, best }
}

export type LeaderRow = { name: string; department: string; sharp: number; curious: number; fast: number; total: number; passed: number }

/** Reads the published CSV of the tracking sheet, if configured. Columns:
 *  name, department, sharp, curious, fast, total, passed. */
export async function fetchLeaderboard(): Promise<LeaderRow[] | null> {
  if (!config.leaderboardCsv) return null
  try {
    const res = await fetch(config.leaderboardCsv)
    const text = await res.text()
    const [head, ...rows] = text.trim().split(/\r?\n/)
    const cols = head.split(",").map((c) => c.trim().toLowerCase())
    return rows.map((r) => {
      const cells = r.split(",")
      const get = (c: string) => cells[cols.indexOf(c)]?.trim() ?? ""
      return { name: get("name"), department: get("department"), sharp: +get("sharp") || 0, curious: +get("curious") || 0, fast: +get("fast") || 0, total: +get("total") || 0, passed: +get("passed") || 0 }
    })
  } catch {
    return null
  }
}
