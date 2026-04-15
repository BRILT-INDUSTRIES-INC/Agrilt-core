"use client";

import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed",
          {
            "bg-[#c9a84c] text-[#0a0a0a] hover:bg-[#dfc373] hover:shadow-[0_0_20px_rgba(201,168,76,0.3)]":
              variant === "primary",
            "bg-white/10 text-white hover:bg-white/20": variant === "secondary",
            "border border-white/20 text-white/80 hover:border-[#c9a84c] hover:text-[#c9a84c]":
              variant === "outline",
            "text-white/60 hover:text-white hover:bg-white/5":
              variant === "ghost",
            "bg-red-500/20 text-red-400 hover:bg-red-500/30":
              variant === "danger",
          },
          {
            "text-sm px-4 py-2": size === "sm",
            "text-sm px-6 py-3": size === "md",
            "text-base px-8 py-4": size === "lg",
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export { Button };
