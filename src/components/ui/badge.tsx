import { cn } from "@/lib/utils"

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "outline" | "destructive" | "glass"
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variants = {
    default: "bg-primary/15 text-primary border-primary/30",
    secondary: "bg-secondary text-secondary-foreground border-transparent",
    outline: "bg-transparent text-foreground border-border",
    destructive: "bg-destructive text-destructive-foreground border-transparent",
    glass: "bg-card text-card-foreground border-border",
  }

  return (
    <div className={cn("inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium", variants[variant], className)} {...props} />
  )
}
