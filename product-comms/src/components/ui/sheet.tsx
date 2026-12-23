import { useEffect } from "react"
import { X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { Button } from "./button"

/** Right-hand side panel. The cross closes it; delete actions elsewhere use the trash icon. */
export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    window.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open, onClose])
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 flex justify-end bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.aside
            role="dialog"
            aria-label={title}
            onClick={(e) => e.stopPropagation()}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="h-full w-full max-w-[520px] overflow-y-auto border-l border-line bg-card p-6"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <h2>{title}</h2>
              <Button variant="ghost" size="icon" aria-label="Close" onClick={onClose}><X /></Button>
            </div>
            {children}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
