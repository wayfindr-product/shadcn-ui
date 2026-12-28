import { createContext, useCallback, useContext, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"

type Toast = { id: number; text: string }
const Ctx = createContext<(text: string) => void>(() => {})
export const useToast = () => useContext(Ctx)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Toast[]>([])
  const n = useRef(0)
  const push = useCallback((text: string) => {
    const id = ++n.current
    setItems((l) => [...l, { id, text }])
    setTimeout(() => setItems((l) => l.filter((t) => t.id !== id)), 3200)
  }, [])
  return (
    <Ctx.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-20 md:bottom-7 z-[60] flex flex-col items-center gap-2">
        <AnimatePresence>
          {items.map((t) => (
            <motion.div key={t.id} role="status" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} className="rounded-xl bg-ink px-4 py-2.5 font-bold text-canvas shadow-lg">
              {t.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Ctx.Provider>
  )
}
