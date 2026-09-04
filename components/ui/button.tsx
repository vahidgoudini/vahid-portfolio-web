import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary"
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-[background-color,box-shadow,color] duration-200 outline-none focus-visible:ring-2 focus-visible:ring-vercel-focus focus-visible:ring-offset-2 disabled:opacity-50",
          variant === "primary" &&
            "bg-vercel-black text-vercel-white hover:bg-vercel-black/90 dark:bg-vercel-white dark:text-vercel-black",
          variant === "secondary" &&
            "bg-transparent text-vercel-black shadow-border hover:shadow-border-hover dark:text-vercel-white dark:shadow-dark-border dark:hover:shadow-dark-card",
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"