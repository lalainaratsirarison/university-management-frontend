import { cn } from "@university/utils";

export interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}
export function Spinner({ size = "md", className }: SpinnerProps) {
  return <span className={cn("ui-spinner", "ui-spinner--" + size, className)} role="status" aria-label="Chargement" />;
}
