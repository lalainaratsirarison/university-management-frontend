import { useId, useLayoutEffect, useRef, useState } from "react";
import { ChevronDown, ChevronRight, type LucideIcon } from "lucide-react";
import { Link, matchPath, useLocation } from "react-router-dom";

export interface NavigationItem {
  to: string;
  label: string;
  icon: LucideIcon;
  // Nombre d’éléments en attente dans la rubrique.
  count?: number;
  // Pages regroupées derrière cette entrée : elles la rendent active et restent trouvables par la recherche.
  pages?: readonly NavigationItem[];
}

export interface NavigationGroup {
  id: string;
  label: string;
  icon: LucideIcon;
  count?: number;
  items: readonly NavigationItem[];
}
export type NavigationEntry = NavigationItem | NavigationGroup;

const itemsOf = (entries: readonly NavigationEntry[]) => entries.flatMap((entry) => "items" in entry ? [...entry.items] : [entry]);

export function getNavigationLinks(entries: readonly NavigationEntry[]): NavigationItem[] {
  return itemsOf(entries).flatMap((item) => item.pages ? [...item.pages] : [item]);
}

// L’adresse la plus précise l’emporte : « /etudiants/import » n’active pas aussi « /etudiants ».
export function currentItem(items: readonly NavigationItem[], pathname: string) {
  let best: { item: NavigationItem; length: number } | undefined;
  for (const item of items) for (const { to } of item.pages ?? [item]) {
    if (matchPath({ path: to, end: to === "/" }, pathname) && to.length > (best?.length ?? 0)) best = { item, length: to.length };
  }
  return best?.item;
}

const pending = (label: string, count?: number) => count ? label + " · " + count + " en attente" : label;

function Count({ value, id }: { value?: number; id: string }) {
  return value ? <span className="ui-nav-count">{value}<span id={id} hidden>{value} en attente</span></span> : null;
}

function NavigationLink({ item: { to, label, icon: Icon, count }, current, onNavigate }: {
  item: NavigationItem;
  current: boolean;
  onNavigate: () => void;
}) {
  const id = useId();
  return <Link to={to} className="ui-nav-link" title={pending(label, count)} aria-label={label} aria-describedby={count ? id : undefined}
    aria-current={current ? "page" : undefined} onClick={onNavigate}>
    <Icon size={19} aria-hidden="true" /><span className="ui-nav-label">{label}</span><Count value={count} id={id} />
  </Link>;
}

function GroupDisclosure({ entry, open, rail, active, onToggle, close, onNavigate }: {
  entry: NavigationGroup;
  open: boolean;
  rail: boolean;
  active?: NavigationItem;
  onToggle: () => void;
  close: () => void;
  onNavigate: () => void;
}) {
  const id = useId();
  const countId = useId();
  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const links = useRef<HTMLDivElement>(null);
  const current = active !== undefined && entry.items.includes(active);
  const Icon = entry.icon;
  const Chevron = rail ? ChevronRight : ChevronDown;

  useLayoutEffect(() => {
    const button = trigger.current;
    const panel = links.current;
    if (!open || !rail || !button || !panel) return;
    const railNav = button.closest("nav");

    function placePanel() {
      if (!button || !panel) return;
      const { top, height } = button.getBoundingClientRect();
      const gap = 12;
      const panelHeight = panel.offsetHeight;
      const maximumTop = window.innerHeight - panelHeight - gap;
      const alignedTop = top + (height - panelHeight) / 2;
      panel.style.setProperty("--ui-submenu-top", Math.max(gap, Math.min(alignedTop, maximumTop)) + "px");
    }

    placePanel();
    const resize = typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(placePanel);
    resize?.observe(panel);
    if (railNav) resize?.observe(railNav);
    window.addEventListener("resize", placePanel);
    railNav?.addEventListener("scroll", placePanel, { passive: true });
    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !wrapper.current?.contains(event.target)) close();
    }
    document.addEventListener("pointerdown", dismissOutside);
    return () => {
      resize?.disconnect();
      window.removeEventListener("resize", placePanel);
      railNav?.removeEventListener("scroll", placePanel);
      document.removeEventListener("pointerdown", dismissOutside);
    };
  }, [open, rail, close]);

  return <div ref={wrapper} className="ui-nav-group" onKeyDown={(event) => {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      event.stopPropagation();
      close();
      trigger.current?.focus();
    }
  }}>
    <button ref={trigger} type="button" className="ui-nav-link ui-nav-group-trigger"
      aria-expanded={open} aria-controls={id} aria-label={entry.label} title={pending(entry.label, entry.count)}
      aria-describedby={entry.count ? countId : undefined} data-current={current || undefined} onClick={onToggle}>
      <Icon size={19} aria-hidden="true" /><span className="ui-nav-label">{entry.label}</span>
      <Count value={entry.count} id={countId} />
      <Chevron className="ui-nav-group-indicator" size={14} aria-hidden="true" />
    </button>
    <div ref={links} id={id} className="ui-nav-group-links" hidden={!open}>
      {rail && <strong className="ui-nav-group-heading">{entry.label}</strong>}
      {entry.items.map((item) => <NavigationLink key={item.to} item={item} current={item === active} onNavigate={onNavigate} />)}
    </div>
  </div>;
}

export function PortalNavigation({ entries, footer = [], rail = false, onNavigate }: {
  entries: readonly NavigationEntry[];
  footer?: readonly NavigationEntry[];
  rail?: boolean;
  onNavigate?: () => void;
}) {
  const { pathname } = useLocation();
  // Le choix manuel vaut pour la page affichée ; ensuite, la rubrique ouverte se déplie d’elle-même.
  const [choice, setChoice] = useState<{ pathname: string; id?: string }>();
  const all = [...entries, ...footer];
  const active = currentItem(itemsOf(all), pathname);
  const currentGroup = all.find((entry) => "items" in entry && active && entry.items.includes(active));
  const automatic = !rail && currentGroup && "items" in currentGroup ? currentGroup.id : undefined;
  const openId = choice?.pathname === pathname ? choice.id : automatic;
  const close = () => setChoice({ pathname });
  const navigate = () => {
    setChoice(undefined);
    onNavigate?.();
  };
  const renderEntry = (entry: NavigationEntry) => "items" in entry
    ? <GroupDisclosure key={entry.id} entry={entry} rail={rail} active={active} open={openId === entry.id} close={close}
        onToggle={() => setChoice({ pathname, id: openId === entry.id ? undefined : entry.id })} onNavigate={navigate} />
    : <NavigationLink key={entry.to} item={entry} current={entry === active} onNavigate={navigate} />;
  return <>
    {entries.map(renderEntry)}
    {footer.length > 0 && <div className="ui-nav-footer">{footer.map(renderEntry)}</div>}
  </>;
}
