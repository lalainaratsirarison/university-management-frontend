/** Navigation extraite des catalogues `menu_lateral` et `composants_variants`. */
import type { ReactNode } from "react";
import { cn } from "@university/utils";

export function MenuItem({ icon, label, active = false, onClick, href = "#" }: {
  icon: string;
  label: string;
  active?: boolean;
  onClick?: () => void;
  href?: string;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center gap-3 rounded-full px-4 py-3 font-label-lg text-label-lg transition-all duration-200",
        active
          ? "bg-primary text-on-primary"
          : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface",
      )}
    >
      <span className="material-symbols-outlined" aria-hidden="true">{icon}</span>
      <span>{label}</span>
    </a>
  );
}

export function QuickAction({ icon, label, onClick }: { icon: string; label: string; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col items-center gap-2 rounded-lg bg-surface-container-lowest p-4 text-center font-label-sm text-label-sm text-on-surface-variant ambient-shadow hover:bg-surface-container-low"
    >
      <span className="material-symbols-outlined text-secondary-container" aria-hidden="true">{icon}</span>
      {label}
    </button>
  );
}

export function ContextMenu({ items }: { items: { icon: string; label: string; shortcut?: string; danger?: boolean; onClick?: () => void }[] }) {
  return (
    <div role="menu" className="min-w-56 rounded-lg bg-surface-container-lowest p-2 ambient-shadow-lg">
      {items.map((item) => (
        <button
          key={item.label}
          type="button"
          role="menuitem"
          onClick={item.onClick}
          className={cn(
            "flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left font-body-sm text-body-sm hover:bg-surface-container-low",
            item.danger ? "text-error" : "text-on-surface",
          )}
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">{item.icon}</span>
          <span className="flex-1">{item.label}</span>
          {item.shortcut ? <span className="font-label-sm text-label-sm text-outline">{item.shortcut}</span> : null}
        </button>
      ))}
    </div>
  );
}

export function ActionList({ items }: { items: { icon: string; label: string; description?: string; onClick?: () => void }[] }) {
  return (
    <div className="flex flex-col gap-1">
      {items.map((item) => (
        <button
          key={item.label}
          type="button"
          onClick={item.onClick}
          className="flex items-center gap-3 rounded-xl bg-surface-container-lowest p-4 text-left ambient-shadow hover:bg-surface-container-low"
        >
          <span className="material-symbols-outlined text-secondary-container" aria-hidden="true">{item.icon}</span>
          <span className="flex-1">
            <span className="block font-label-lg text-label-lg text-on-surface">{item.label}</span>
            {item.description ? <span className="block font-body-sm text-body-sm text-on-surface-variant">{item.description}</span> : null}
          </span>
          <span className="material-symbols-outlined text-outline" aria-hidden="true">chevron_right</span>
        </button>
      ))}
    </div>
  );
}

export function SearchBar({ value, onChange, placeholder = "Rechercher…", shortcut }: {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  shortcut?: string;
}) {
  return (
    <label className="flex items-center gap-2 rounded-full bg-surface-container-lowest px-4 py-2 ambient-shadow">
      <span className="material-symbols-outlined text-on-surface-variant" aria-hidden="true">search</span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent font-body-md text-body-md text-on-surface outline-none placeholder:text-outline"
      />
      {shortcut ? <span className="rounded-full bg-surface-container px-2 font-label-sm text-label-sm text-on-surface-variant">{shortcut}</span> : null}
    </label>
  );
}

export function FilterBar({ filters, onReset }: { filters: ReactNode; onReset?: () => void }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {filters}
      {onReset ? (
        <button type="button" onClick={onReset} className="font-label-sm text-label-sm text-secondary-container underline">
          Réinitialiser les filtres
        </button>
      ) : null}
    </div>
  );
}

export function SidebarExtended({ active = "Tableau de bord", onSelect }: {
  active?: string;
  onSelect?: (label: string) => void;
}) {
  const main = [
    { icon: "dashboard", label: "Tableau de bord" },
    { icon: "school", label: "Étudiants" },
    { icon: "calendar_month", label: "Emploi du temps" },
    { icon: "grading", label: "Notes & Examens" },
  ];
  const foot = [
    { icon: "settings", label: "Paramètres" },
    { icon: "logout", label: "Déconnexion" },
  ];
  const render = (items: typeof main) => items.map((item) => (
    <MenuItem key={item.label} {...item} active={active === item.label} onClick={() => onSelect?.(item.label)} />
  ));
  return (
    <aside aria-label="Navigation latérale étendue" className="flex h-full w-72 flex-col justify-between rounded-lg bg-surface-container-low p-4">
      <nav className="flex flex-col gap-1.5">{render(main)}</nav>
      <nav className="flex flex-col gap-1.5 border-t border-outline-variant/40 pt-4">{render(foot)}</nav>
    </aside>
  );
}

export function BottomNav({ items, active, onSelect }: {
  items: { label: string; icon: string }[];
  active: string;
  onSelect?: (label: string) => void;
}) {
  return (
    <nav aria-label="Navigation mobile" className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-around bg-surface-container-lowest px-4 py-2 ambient-shadow">
      {items.map((item) => (
        <button
          key={item.label}
          type="button"
          onClick={() => onSelect?.(item.label)}
          className={cn(
            "flex flex-col items-center gap-1 rounded-full px-4 py-2 font-label-sm text-label-sm",
            active === item.label ? "bg-primary text-on-primary" : "text-on-surface-variant",
          )}
        >
          <span className="material-symbols-outlined" aria-hidden="true">{item.icon}</span>
          {item.label}
        </button>
      ))}
    </nav>
  );
}
