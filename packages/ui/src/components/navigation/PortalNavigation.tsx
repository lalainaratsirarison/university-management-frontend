import { useId, useLayoutEffect, useRef, useState } from "react";
import { ChevronDown, ChevronRight, type LucideIcon } from "lucide-react";
import { matchPath, NavLink, useLocation } from "react-router-dom";

export interface NavigationItem {
  to: string;
  label: string;
  icon: LucideIcon;
}

export interface NavigationGroup {
  id: string;
  label: string;
  icon: LucideIcon;
  items: readonly NavigationItem[];
}
export type NavigationEntry = NavigationItem | NavigationGroup;

export function getNavigationLinks(entries: readonly NavigationEntry[]) {
  return entries.flatMap((entry) => "items" in entry ? [...entry.items] : [entry]);
}

function NavigationLink({ item: { to, label, icon: Icon }, onNavigate }: {
  item: NavigationItem;
  onNavigate?: () => void;
}) {
  return <NavLink end={to === "/"} to={to} className="ui-nav-link" title={label} aria-label={label} onClick={onNavigate}>
    <Icon size={21} aria-hidden="true" /><span>{label}</span>
  </NavLink>;
}

function GroupDisclosure({ entry, open, rail, onToggle, close, onNavigate }: {
  entry: NavigationGroup;
  open: boolean;
  rail: boolean;
  onToggle: () => void;
  close: () => void;
  onNavigate: () => void;
}) {
  const id = useId();
  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const links = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const current = entry.items.some(({ to }) => matchPath({ path: to, end: to === "/" }, pathname));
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
      const minimumTop = gap;
      const maximumTop = window.innerHeight - panelHeight - gap;
      const alignedTop = top + (height - panelHeight) / 2;
      panel.style.setProperty("--ui-submenu-top", Math.max(minimumTop, Math.min(alignedTop, maximumTop)) + "px");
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
      aria-expanded={open} aria-controls={id} aria-label={entry.label} title={entry.label}
      data-current={current || undefined} onClick={onToggle}>
      <Icon size={21} aria-hidden="true" /><span>{entry.label}</span>
      <Chevron className="ui-nav-group-indicator" size={14} aria-hidden="true" />
    </button>
    <div ref={links} id={id} className="ui-nav-group-links" hidden={!open}>
      {rail && <strong className="ui-nav-group-heading">{entry.label}</strong>}
      {entry.items.map((item) => <NavigationLink key={item.to} item={item} onNavigate={onNavigate} />)}
    </div>
  </div>;
}

export function PortalNavigation({ entries, rail = false, onNavigate }: {
  entries: readonly NavigationEntry[];
  rail?: boolean;
  onNavigate?: () => void;
}) {
  const [openId, setOpenId] = useState<string>();
  const close = () => setOpenId(undefined);
  const navigate = () => {
    close();
    onNavigate?.();
  };
  return <>{entries.map((entry) => "items" in entry
    ? <GroupDisclosure key={entry.id} entry={entry} rail={rail} open={openId === entry.id} close={close}
        onToggle={() => setOpenId(openId === entry.id ? undefined : entry.id)} onNavigate={navigate} />
    : <NavigationLink key={entry.to} item={entry} onNavigate={navigate} />)}</>;
}
