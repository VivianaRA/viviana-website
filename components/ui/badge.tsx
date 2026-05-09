import { cn } from "./utils";

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outline" | "gold";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors",
        variant === "default" && "bg-navy-700/10 text-navy-700 border border-navy-700/20",
        variant === "outline" && "border border-navy-700/30 text-navy-700",
        variant === "gold" && "bg-gold-400/10 text-gold-600 border border-gold-400/30",
        className
      )}
      {...props}
    />
  );
}
