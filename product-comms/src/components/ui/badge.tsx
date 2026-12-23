import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badge = cva("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[13px] font-bold leading-5", {
  variants: {
    tone: {
      neutral: "bg-lift text-ink",
      gold: "bg-gold-tint text-gold-2",
      green: "bg-green-tint text-green",
      purple: "bg-purple-tint text-purple",
      coral: "bg-coral-tint text-coral",
      blue: "bg-blue-tint text-blue",
      outline: "border border-line text-mut",
    },
  },
  defaultVariants: { tone: "neutral" },
})

export function Badge({ className, tone, ...props }: React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badge>) {
  return <span className={cn(badge({ tone }), className)} {...props} />
}

export const statusTone = (s: string): VariantProps<typeof badge>["tone"] => {
  const k = s.toLowerCase()
  if (k.includes("live") || k.includes("done") || k.includes("complete")) return "green"
  if (k.includes("develop") || k.includes("progress") || k.includes("scheduled")) return "gold"
  if (k.includes("committed") || k.includes("planned")) return "blue"
  if (k.includes("explor")) return "purple"
  if (k.includes("blocked") || k.includes("risk")) return "coral"
  return "neutral"
}
