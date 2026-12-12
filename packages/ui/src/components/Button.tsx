/** Boutons extraits de `uniportail_composants_variants` (Campus Moderne). */
import { type ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@university/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "gold" | "dark" | "coral" | "action" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  icon?: string;
}

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  gold: "bg-tertiary-fixed-dim text-on-tertiary-fixed hover:bg-tertiary-fixed",
  dark: "bg-primary-container text-on-primary hover:bg-on-primary-fixed-variant",
  coral: "bg-secondary-container text-on-secondary-fixed hover:bg-secondary",
  action: "bg-secondary-container text-on-secondary-fixed hover:bg-secondary",
  outline: "border border-outline-variant bg-surface-container-lowest text-on-surface hover:bg-surface-container-low",
  ghost: "bg-transparent text-on-surface hover:bg-surface-container",
  danger: "bg-error text-on-error hover:bg-on-error-container",
};

const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "px-4 py-1.5 text-label-sm",
  md: "px-5 py-2.5 text-label-lg",
  lg: "px-6 py-3 text-label-lg",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "dark", size = "md", isLoading, icon, disabled, children, ...props }, ref) => (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full transition-all duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-container focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {isLoading ? (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true" />
      ) : icon ? (
        <span className="material-symbols-outlined text-[20px]" aria-hidden="true">{icon}</span>
      ) : null}
      {children}
    </button>
  )
);

Button.displayName = "Button";
