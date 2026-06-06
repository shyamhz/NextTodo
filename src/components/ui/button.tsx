import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  size?: "default" | "sm" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:opacity-50 disabled:pointer-events-none cursor-pointer border-2 border-black shadow-brutal hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-brutal-lg active:translate-x-[2px] active:translate-y-[2px] active:shadow-none",
          // Variants
          variant === "default" && "bg-primary text-primary-foreground hover:bg-black",
          variant === "destructive" && "bg-destructive text-destructive-foreground hover:bg-red-700",
          variant === "outline" && "bg-background border-2 border-black shadow-brutal-sm hover:bg-black hover:text-white",
          variant === "secondary" && "bg-secondary text-secondary-foreground border-2 border-black shadow-brutal-sm hover:bg-amber-500 hover:text-white",
          variant === "ghost" && "border-2 border-transparent hover:border-black hover:shadow-brutal-sm",
          variant === "link" && "text-primary underline-offset-4 hover:underline border-2 border-transparent hover:border-black",
          // Sizes
          size === "default" && "h-10 px-6 py-2",
          size === "sm" && "h-9 px-4 text-xs",
          size === "lg" && "h-12 px-8 text-base",
          size === "icon" && "h-10 w-10",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
