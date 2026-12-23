import { useEffect, useState } from "react"
import { store, subscribe } from "@/lib/store"

/** Re-renders the caller whenever the local store changes. */
export function useStore() {
  const [, tick] = useState(0)
  useEffect(() => subscribe(() => tick((n) => n + 1)), [])
  return {
    user: store.user(),
    attempts: store.attempts(),
    viewed: store.viewed(),
    feedback: store.feedback(),
    events: store.events(),
  }
}
