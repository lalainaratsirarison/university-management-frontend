import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@university/utils";
import { Spinner } from "../feedback/Spinner";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", isLoading, disabled, children, type = "button", ...props }, ref) => (
    <button {...props} ref={ref} type={type} disabled={disabled || isLoading} aria-busy={isLoading || undefined}
      className={cn("ui-button", "ui-button--" + variant, "ui-button--" + size, className)}>
      {isLoading && <Spinner size="sm" />}
      {children}
    </button>
  )
);
Button.displayName = "Button";
