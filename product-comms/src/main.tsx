import React from "react"
import ReactDOM from "react-dom/client"
import { HashRouter, MemoryRouter, Navigate, Route, Routes, useLocation } from "react-router-dom"
import "./index.css"
import { ToastProvider } from "./components/ui/toast"
import { Shell } from "./components/Shell"
import { Landing } from "./pages/Landing"
import { Dashboard } from "./pages/Dashboard"
import { Timeline } from "./pages/Timeline"
import { Live } from "./pages/Live"
import { Learn } from "./pages/Learn"
import { FeedbackPage } from "./pages/Feedback"
import { ModulePage } from "./pages/ModulePage"
import { store } from "./lib/store"
import { inArtifact } from "./lib/config"

// The artifact host allows only plain #names, so routes live in memory there.
const Router = inArtifact ? MemoryRouter : HashRouter

function RequireUser({ children }: { children: React.ReactNode }) {
  const loc = useLocation()
  if (!store.user()) return <Navigate to="/" replace state={{ from: loc.pathname }} />
  return <>{children}</>
}

// HashRouter keeps every route working on GitHub Pages, which has no server
// rewrite for deep links.
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ToastProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/app" element={<RequireUser><Shell /></RequireUser>}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="timeline" element={<Timeline />} />
            <Route path="live" element={<Live />} />
            <Route path="feedback" element={<FeedbackPage />} />
            <Route path="learn" element={<Learn />} />
            <Route path="learn/:moduleId" element={<ModulePage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </ToastProvider>
  </React.StrictMode>,
)
