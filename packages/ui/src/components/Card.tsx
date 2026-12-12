import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@university/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "surface" | "hero" | "action";
}

export function Card({ variant = "surface", className, children, ...props }: CardProps) {
  const variants = {
    surface: "bg-surface-container-lowest text-on-surface ambient-shadow",
    hero: "bg-hero text-on-primary",
    action: "bg-action text-white",
  } as const;
  return (
    <div className={cn("rounded-lg p-6", variants[variant], className)} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mb-3 flex items-start justify-between gap-3", className)} {...props}>{children}</div>;
}

export function CardTitle({ className, children, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn("font-headline-sm text-headline-sm", className)} {...props}>{children}</h3>;
}

export function CardDescription({ className, children, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("font-body-sm text-body-sm opacity-80", className)} {...props}>{children}</p>;
}

export function CardContent({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("font-body-md text-body-md", className)} {...props}>{children}</div>;
}

export function CardFooter({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mt-4 flex items-center gap-2", className)} {...props}>{children}</div>;
}

export function StatCard({ label, value, icon, hint, accent = false }: {
  label: string;
  value: ReactNode;
  icon?: ReactNode;
  hint?: string;
  accent?: boolean;
}) {
  return (
    <Card className="flex flex-col gap-2">
      <div className="flex items-center justify-between font-label-sm text-on-surface-variant">
        <span>{label}</span>
        {icon ? <span className={accent ? "text-magenta" : "text-secondary-container"}>{icon}</span> : null}
      </div>
      <div className="font-headline-md text-headline-md text-on-surface">{value}</div>
      {hint ? <p className="font-body-sm text-body-sm text-on-surface-variant">{hint}</p> : null}
    </Card>
  );
}
