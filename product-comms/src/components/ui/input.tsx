import * as React from "react"
import { cn } from "@/lib/utils"

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => (
  <input ref={ref} className={cn("min-h-11 w-full rounded-[10px] border border-line bg-side px-3 py-2 text-ink placeholder:text-faint focus-visible:border-gold", className)} {...props} />
))
Input.displayName = "Input"

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...props }, ref) => (
  <textarea ref={ref} className={cn("min-h-24 w-full resize-y rounded-[10px] border border-line bg-side px-3 py-2 text-ink placeholder:text-faint focus-visible:border-gold", className)} {...props} />
))
Textarea.displayName = "Textarea"

export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(({ className, ...props }, ref) => (
  <select ref={ref} className={cn("min-h-11 w-full appearance-none rounded-[10px] border border-line bg-side px-3 py-2 text-ink focus-visible:border-gold", className)} {...props} />
))
Select.displayName = "Select"

export function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cn("block text-sm font-bold text-ink", className)} {...props} />
}
