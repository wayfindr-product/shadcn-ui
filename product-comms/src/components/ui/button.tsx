import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] font-bold transition-[background,transform,color] duration-150 active:scale-[.97] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-gold text-gold-ink hover:bg-gold-2",
        outline: "border border-line text-ink hover:bg-lift",
        ghost: "text-mut hover:bg-lift hover:text-ink",
        green: "bg-green text-[#06241a] hover:brightness-110",
        destructive: "text-coral hover:bg-coral-tint",
      },
      size: {
        default: "min-h-11 px-4 text-[15px]",
        sm: "min-h-9 px-3 text-sm",
        lg: "min-h-13 px-6 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, ...props }, ref) => (
  <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
))
Button.displayName = "Button"

export const buttonClass = (v?: VariantProps<typeof buttonVariants>) => buttonVariants(v)
