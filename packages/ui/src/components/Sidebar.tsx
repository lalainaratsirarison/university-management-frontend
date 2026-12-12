/**
 * Menu latéral d'origine — template `menu_lateral` (Campus Moderne).
 * Pilule flottante grise, icônes centrées, infobulle au survol.
 */
import { cn } from "@university/utils";

export type SidebarItem = "search" | "dashboard" | "calendar" | "messaging" | "profile" | "settings" | "logout";

const items: { id: SidebarItem; icon: string; label: string }[] = [
  { id: "search", icon: "search", label: "Recherche" },
  { id: "dashboard", icon: "grid_view", label: "Tableau de bord" },
  { id: "calendar", icon: "calendar_today", label: "Calendrier" },
  { id: "messaging", icon: "chat_bubble_outline", label: "Messagerie" },
  { id: "profile", icon: "person_outline", label: "Profil" },
  { id: "settings", icon: "settings", label: "Paramètres" },
  { id: "logout", icon: "logout", label: "Déconnexion" },
];

function IconButton({ item, active, onSelect }: {
  item: (typeof items)[number];
  active: boolean;
  onSelect?: (id: SidebarItem) => void;
}) {
  return (
    <button
      type="button"
      aria-label={item.label}
      aria-current={active ? "page" : undefined}
      onClick={() => onSelect?.(item.id)}
      className={cn(
        "group relative p-2.5 rounded-full transition-all duration-200",
        active
          ? "bg-primary text-on-primary"
          : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high",
      )}
    >
      <span
        className="material-symbols-outlined"
        style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
        aria-hidden="true"
      >
        {item.icon}
      </span>
      <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute left-14 top-1/2 -translate-y-1/2 bg-primary text-on-primary font-label-sm text-label-sm px-3 py-1.5 rounded-full whitespace-nowrap shadow-sm z-10">
        {item.label}
      </span>
    </button>
  );
}

export function Sidebar({ active = "dashboard", onSelect }: {
  active?: SidebarItem;
  onSelect?: (id: SidebarItem) => void;
}) {
  const top = items.filter((i) => !["settings", "logout"].includes(i.id));
  const bottom = items.filter((i) => ["settings", "logout"].includes(i.id));
  return (
    <aside
      aria-label="Navigation latérale"
      className="hidden md:flex fixed left-4 top-4 z-40 flex-col items-center justify-between h-[calc(100vh-2rem)] w-16 py-6 px-3 rounded-lg bg-surface-container-low shadow-sm"
    >
      <div className="flex flex-col items-center gap-4">
        {top.map((item) => (
          <IconButton key={item.id} item={item} active={active === item.id} onSelect={onSelect} />
        ))}
      </div>
      <div className="flex flex-col items-center gap-4">
        {bottom.map((item) => (
          <IconButton key={item.id} item={item} active={active === item.id} onSelect={onSelect} />
        ))}
      </div>
    </aside>
  );
}
