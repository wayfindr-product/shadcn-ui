import { useEffect, useRef } from "react"

/**
 * A rotating dotted globe with freight lanes between hubs and parcels moving
 * along them. Plain canvas, no library. Pauses when the tab is hidden and
 * respects reduced-motion by drawing one still frame.
 */
const HUBS: [number, number][] = [
  [51.5, -0.1], [52.4, 4.9], [40.7, -74], [34, -118], [1.35, 103.8], [22.3, 114.2], [35.7, 139.7],
  [-33.9, 151.2], [25.2, 55.3], [-6.2, 106.8], [19.1, 72.9], [-23.5, -46.6], [31.2, 121.5], [41.9, 12.5],
]
const LANES: [number, number][] = [[0, 2], [0, 4], [1, 2], [2, 3], [4, 6], [4, 7], [5, 12], [8, 0], [9, 4], [10, 8], [11, 2], [13, 1], [3, 6], [12, 2]]

export function GlobeBackground({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext("2d")!
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
    let raf = 0
    let W = 0, H = 0, R = 0, cx = 0, cy = 0
    const dpr = Math.min(2, devicePixelRatio || 1)

    const pts: [number, number][] = []
    for (let i = 0; i < 1400; i++) {
      // Fibonacci sphere for even spacing
      const y = 1 - (i / 1399) * 2
      const t = i * 2.39996
      pts.push([Math.asin(y) * (180 / Math.PI), (t * 180) / Math.PI])
    }

    const resize = () => {
      W = canvas.clientWidth
      H = canvas.clientHeight
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      R = Math.min(W * 0.42, H * 0.62)
      cx = W * 0.56
      cy = H * 0.58
    }
    const project = (lat: number, lon: number, rot: number) => {
      const la = (lat * Math.PI) / 180
      const lo = ((lon + rot) * Math.PI) / 180
      const x = Math.cos(la) * Math.sin(lo)
      const y = Math.sin(la)
      const z = Math.cos(la) * Math.cos(lo)
      return { x: cx + x * R, y: cy - y * R * 0.98, z }
    }
    const arc = (a: { x: number; y: number }, b: { x: number; y: number }, t: number) => {
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2
      const dx = b.x - a.x, dy = b.y - a.y
      const d = Math.hypot(dx, dy)
      const lift = Math.min(140, d * 0.35)
      const ux = -dy / (d || 1), uy = dx / (d || 1)
      const c = { x: mx + ux * lift, y: my + uy * lift }
      const x = (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * c.x + t * t * b.x
      const y = (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * c.y + t * t * b.y
      return { x, y, c }
    }

    const draw = (time: number) => {
      const rot = reduce ? -20 : -20 + time * 0.004
      ctx.clearRect(0, 0, W, H)
      // atmosphere
      const g = ctx.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 1.25)
      g.addColorStop(0, "rgba(25,58,91,0)")
      g.addColorStop(0.75, "rgba(25,58,91,0.35)")
      g.addColorStop(1, "rgba(11,22,38,0)")
      ctx.fillStyle = g
      ctx.fillRect(0, 0, W, H)
      // dots
      for (const [la, lo] of pts) {
        const p = project(la, lo, rot)
        if (p.z < 0) continue
        const a = 0.18 + p.z * 0.62
        ctx.fillStyle = `rgba(173,196,224,${a})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, 1.1 + p.z * 0.9, 0, Math.PI * 2)
        ctx.fill()
      }
      // lanes
      LANES.forEach(([i, j], k) => {
        const a = project(HUBS[i][0], HUBS[i][1], rot)
        const b = project(HUBS[j][0], HUBS[j][1], rot)
        if (a.z < -0.1 || b.z < -0.1) return
        const vis = Math.max(0, Math.min(a.z, b.z) + 0.1)
        const { c } = arc(a, b, 0.5)
        ctx.strokeStyle = `rgba(239,186,90,${0.2 + vis * 0.5})`
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.quadraticCurveTo(c.x, c.y, b.x, b.y)
        ctx.stroke()
        // moving parcel
        const t = ((time * 0.00012 + k * 0.173) % 1 + 1) % 1
        const m = arc(a, b, t)
        ctx.fillStyle = `rgba(246,208,138,${0.5 + vis * 0.5})`
        ctx.shadowColor = "rgba(239,186,90,0.9)"
        ctx.shadowBlur = 10
        ctx.beginPath()
        ctx.arc(m.x, m.y, 2.4, 0, Math.PI * 2)
        ctx.fill()
        ctx.shadowBlur = 0
      })
      // hubs
      for (const [la, lo] of HUBS) {
        const p = project(la, lo, rot)
        if (p.z < 0) continue
        ctx.fillStyle = `rgba(239,186,90,${0.5 + p.z * 0.5})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, 2.8, 0, Math.PI * 2)
        ctx.fill()
        ctx.strokeStyle = `rgba(239,186,90,${0.25 * p.z})`
        ctx.beginPath()
        ctx.arc(p.x, p.y, 7 + (((time * 0.02 + la) % 10) + 10) % 10, 0, Math.PI * 2)
        ctx.stroke()
      }
      if (!reduce && !document.hidden) raf = requestAnimationFrame(draw)
    }
    const onVis = () => { if (!document.hidden && !reduce) raf = requestAnimationFrame(draw) }
    resize()
    raf = requestAnimationFrame(draw)
    addEventListener("resize", resize)
    document.addEventListener("visibilitychange", onVis)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener("resize", resize)
      document.removeEventListener("visibilitychange", onVis)
    }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className={className} />
}
