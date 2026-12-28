import { NavLink, Outlet, useNavigate } from "react-router-dom"
import { LayoutDashboard, CalendarRange, PlayCircle, GraduationCap, MessageSquare, LogOut } from "lucide-react"
import { Logo } from "./Logo"
import { config } from "@/lib/config"
import { store } from "@/lib/store"
import { useStore } from "@/hooks/useStore"
import { cn } from "@/lib/utils"

const NAV = [
  { to: "/app/dashboard", label: "Dashboard", short: "Dashboard", icon: LayoutDashboard },
  { to: "/app/timeline", label: "FY27 roadmap", short: "Roadmap", icon: CalendarRange },
  { to: "/app/live", label: "Bundle Live", short: "Live", icon: PlayCircle },
  { to: "/app/learn", label: "Learn Bundle", short: "Learn", icon: GraduationCap },
  { to: "/app/feedback", label: "Feedback", short: "Feedback", icon: MessageSquare },
]

export function Shell() {
  const { user } = useStore()
  const nav = useNavigate()
  const initials = (user?.name ?? "?").split(" ").map((s) => s[0]).join("").slice(0, 2).toUpperCase()
  return (
    <div className="grid min-h-full grid-cols-1 md:grid-cols-[64px_minmax(0,1fr)]">
      <nav aria-label="Main" className="rail fixed inset-x-0 bottom-0 z-40 flex h-auto w-auto flex-row gap-1 overflow-hidden whitespace-nowrap border-t border-line bg-side px-1.5 py-1 md:sticky md:top-0 md:h-dvh md:w-16 md:flex-col md:border-r md:border-t-0 md:px-2.5 md:py-3.5">
        <div className="hidden items-center gap-3.5 px-1.5 pb-4 pt-1 md:flex">
          <Logo />
          <span className="label font-display text-lg font-bold">{config.appName}</span>
        </div>
        {NAV.map(({ to, label, short, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                "relative flex min-h-[54px] flex-1 flex-col items-center justify-center gap-1 rounded-[10px] px-0 text-xs font-bold text-mut no-underline md:min-h-11 md:flex-none md:flex-row md:justify-start md:gap-[18px] md:px-3 md:text-[15px]",
                isActive ? "bg-gold-tint text-gold-2" : "hover:bg-card hover:text-ink",
              )
            }
          >
            <Icon className="size-5 shrink-0" />
            <span className="label"><span className="md:hidden">{short}</span><span className="hidden md:inline">{label}</span></span>
          </NavLink>
        ))}
        <div className="mt-auto hidden items-center gap-3.5 px-1.5 pt-3 text-sm text-mut md:flex">
          <button
            title="Sign out"
            onClick={() => { store.signOut(); nav("/") }}
            className="grid size-9 shrink-0 place-items-center rounded-full bg-lift font-display text-xs font-bold text-gold-2 hover:bg-coral-tint hover:text-coral"
          >
            {initials}
          </button>
          <span className="label flex flex-col leading-tight">
            <b className="text-ink">{user?.name}</b>
            <button onClick={() => { store.signOut(); nav("/") }} className="flex items-center gap-1 text-left text-xs text-mut hover:text-coral"><LogOut className="size-3" /> Sign out</button>
          </span>
        </div>
      </nav>
      <main className="mx-auto flex w-full max-w-[1360px] flex-col gap-5 px-4 pb-28 pt-6 md:px-8 md:pb-16 md:pt-8">
        <Outlet />
      </main>
    </div>
  )
}

export function PageTop({ title, lead, children }: { title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-5 gap-y-3">
      <div className="flex-1 basis-[340px]">
        <h1>{title}</h1>
        {lead && <p className="mt-2 max-w-[64ch] text-mut">{lead}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2.5">{children}</div>}
    </div>
  )
}
