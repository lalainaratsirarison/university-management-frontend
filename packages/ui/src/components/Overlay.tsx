import { type ReactNode, useEffect, useId, useRef } from "react";
import { cn } from "@university/utils";
import { useOnClickOutside } from "@university/hooks";

export function Modal({ open, title, onClose, children, footer, size = "md" }: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  footer?: ReactNode;
  size?: "sm" | "md" | "lg";
}) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  useOnClickOutside(panelRef, onClose);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  const widths = { sm: "max-w-md", md: "max-w-2xl", lg: "max-w-5xl" } as const;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-hero/50 p-4" role="presentation">
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn("w-full overflow-hidden rounded-lg bg-surface-container-lowest ambient-modal-shadow", widths[size])}
      >
        <div className="flex items-center justify-between border-b border-outline-variant/40 px-6 py-4">
          <h2 id={titleId} className="font-headline-sm text-headline-sm">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Fermer" className="rounded-full px-2 font-body-lg text-on-surface-variant hover:bg-surface-container">×</button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto p-6">{children}</div>
        {footer ? <div className="flex justify-end gap-3 border-t border-outline-variant/40 px-6 py-4">{footer}</div> : null}
      </div>
    </div>
  );
}

export function Tabs({ tabs, active, onChange }: {
  tabs: { id: string; label: string; icon?: ReactNode }[];
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <div role="tablist" className="flex flex-wrap gap-2 rounded-full bg-surface-container p-1">
      {tabs.map((tab) => {
        const selected = tab.id === active;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(tab.id)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-4 py-2 font-label-sm transition-colors",
              selected ? "bg-surface-container-lowest text-on-surface ambient-shadow-sm" : "text-on-surface-variant hover:bg-surface-container-lowest/60"
            )}
          >
            {tab.icon}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
