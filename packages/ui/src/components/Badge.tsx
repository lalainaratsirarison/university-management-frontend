import type { HTMLAttributes } from "react";
import { cn } from "@university/utils";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "neutral" | "success" | "warning" | "danger" | "accent" | "magenta";
}

const tones: Record<NonNullable<BadgeProps["tone"]>, string> = {
  neutral: "bg-surface-container text-on-surface-variant",
  success: "bg-[#e7f6ec] text-[#166534]",
  warning: "bg-tertiary-fixed text-on-tertiary-fixed-variant",
  danger: "bg-error-container text-on-error-container",
  accent: "bg-secondary-fixed text-on-secondary-fixed-variant",
  magenta: "bg-[#fce7f1] text-magenta",
};

export function Badge({ tone = "neutral", className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn("inline-flex items-center gap-1 rounded-full px-3 py-1 font-label-sm", tones[tone], className)}
      {...props}
    >
      {children}
    </span>
  );
}
