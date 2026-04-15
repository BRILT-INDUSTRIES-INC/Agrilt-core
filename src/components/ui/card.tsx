import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "glass";
}

export function Card({ className, variant = "default", children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl p-6 transition-all duration-300",
        {
          "bg-white/[0.03] border border-white/[0.06]": variant === "default",
          "bg-white/[0.02] backdrop-blur-md border border-white/[0.08]":
            variant === "glass",
        },
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
