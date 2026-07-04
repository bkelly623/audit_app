import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "emerald" | "amber" | "red";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium",
        variant === "default" && "border-zinc-700 bg-zinc-800 text-zinc-300",
        variant === "emerald" &&
          "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
        variant === "amber" &&
          "border-amber-500/30 bg-amber-500/10 text-amber-400",
        variant === "red" && "border-red-500/30 bg-red-500/10 text-red-400",
        className
      )}
      {...props}
    />
  );
}
