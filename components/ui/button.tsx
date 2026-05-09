import { cn } from "./utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
}

export function Button({ className, variant = "default", size = "md", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 disabled:opacity-50",
        variant === "default" && "bg-gold-400 text-navy-700 hover:bg-gold-500 shadow-sm hover:shadow-md",
        variant === "outline" && "border border-white/30 text-white hover:bg-white/10",
        variant === "ghost" && "text-navy-700 hover:bg-navy-700/5",
        size === "sm" && "h-8 px-3 text-xs",
        size === "md" && "h-10 px-5 text-sm",
        size === "lg" && "h-12 px-8 text-base",
        className
      )}
      {...props}
    />
  );
}
