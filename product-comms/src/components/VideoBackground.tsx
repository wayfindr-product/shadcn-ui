import { useEffect, useRef } from "react"

const base = import.meta.env.BASE_URL

/** Looping, silent landing video. People who prefer reduced motion see the still. */
export function VideoBackground({ className }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    // React does not reliably set the muted attribute, and browsers only autoplay muted video.
    v.muted = true
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => {
      if (mq.matches) v.pause()
      else v.play().catch(() => { /* autoplay refused: the poster stays */ })
    }
    sync()
    mq.addEventListener("change", sync)
    return () => mq.removeEventListener("change", sync)
  }, [])
  return <video ref={ref} className={className} src={`${base}video/landing.mp4`} poster={`${base}video/landing-poster.jpg`} muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1} />
}
