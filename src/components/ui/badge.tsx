import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "success" | "warning";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-sm border px-2 py-0.5 text-[10px] font-mono font-medium uppercase tracking-wider transition-colors focus:outline-none focus:ring-1 focus:ring-ring",
        variant === "default" && "border-transparent bg-primary text-primary-foreground hover:bg-primary/95",
        variant === "secondary" && "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        variant === "destructive" && "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/90",
        variant === "outline" && "text-foreground border-border bg-transparent",
        variant === "success" && "border-2 border-black bg-green-200 text-black shadow-brutal-sm",
        variant === "warning" && "border-2 border-black bg-amber-100 text-black shadow-brutal-sm",
        className
      )}
      {...props}
    />
  );
}

export { Badge };
