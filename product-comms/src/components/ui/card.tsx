import * as React from "react"
import { cn } from "@/lib/utils"
import { useGlow } from "@/hooks/useGlow"

export function Card({ className, glow, ...props }: React.HTMLAttributes<HTMLDivElement> & { glow?: boolean }) {
  const onMove = useGlow()
  return (
    <div
      onMouseMove={glow ? onMove : undefined}
      className={cn("rounded-card border border-line bg-card p-5", glow && "glow transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-line-strong", className)}
      {...props}
    />
  )
}

export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2", className)} {...props} />
}
