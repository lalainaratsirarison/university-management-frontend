import { useEffect, useState, type ReactNode } from "react";
import { Bell, CircleHelp, GraduationCap, LogOut, Menu, PanelLeftClose, PanelLeftOpen, Search, Settings } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "../components/actions/Button";
import { Dialog } from "../components/feedback/Dialog";
import { PageBoundary } from "../components/feedback/PageBoundary";
import { EmptyState } from "../components/feedback/EmptyState";
import { Avatar } from "../components/data-display/Avatar";

import { CommandSearch, type SearchResult } from "../components/navigation/CommandSearch";
import { getNavigationLinks, PortalNavigation, type NavigationEntry, type NavigationItem } from "../components/navigation/PortalNavigation";

const menuKey = "inedit.ui.menu";
const profileItem: NavigationItem = { to: "/profil", label: "Profil et préférences", icon: Settings };

function useNarrowScreen() {
  const [narrow, setNarrow] = useState(() => window.matchMedia("(max-width: 1050px)").matches);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 1050px)");
    const update = () => setNarrow(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return narrow;
}

export function PortalLayout({ space, name, detail, navigation, footer = [profileItem], mobile, children, onSearch, searchHint = "une rubrique", onSignOut }: {
  space: string;
  name: string;
  detail?: string;
  navigation: readonly NavigationEntry[];
  footer?: readonly NavigationEntry[];
  // Accès directs sur téléphone ; « Plus » ouvre le reste.
  mobile: readonly NavigationItem[];
  children: ReactNode;
  // Recherche dans les dossiers ; les rubriques sont toujours cherchées.
  onSearch?: (query: string) => readonly SearchResult[];
  searchHint?: string;
  onSignOut?: () => void;
}) {
  const { pathname } = useLocation();
  const [dialog, setDialog] = useState<"menu" | "search" | "notifications" | "help">();
  const close = () => setDialog(undefined);
  const narrow = useNarrowScreen();
  const [reduced, setReduced] = useState(() => localStorage.getItem(menuKey) === "reduit");
  const rail = narrow || reduced;
  const sections = [...navigation, ...footer.filter((entry) => entry !== profileItem), profileItem];
  function toggleMenu() {
    localStorage.setItem(menuKey, reduced ? "complet" : "reduit");
    setReduced(!reduced);
  }
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setDialog("search");
      }
    }
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);
  return <div className="ui-portal" data-menu={rail ? "reduit" : undefined}>
    <a className="ui-skip" href="#main">Aller au contenu</a>
    <aside className="ui-side">
      <Link className="ui-side-brand" to="/" aria-label="UniPortail, accueil">
        <GraduationCap size={26} aria-hidden="true" /><span>UniPortail<small>{space}</small></span>
      </Link>
      <nav aria-label="Navigation principale"><PortalNavigation entries={navigation} footer={footer} rail={rail} /></nav>
      <div className="ui-side-actions">
        {!narrow && <button type="button" className="ui-nav-link" aria-label={reduced ? "Agrandir le menu" : "Réduire le menu"}
          title={reduced ? "Agrandir le menu" : "Réduire le menu"} onClick={toggleMenu}>
          {reduced ? <PanelLeftOpen size={19} aria-hidden="true" /> : <PanelLeftClose size={19} aria-hidden="true" />}
          <span className="ui-nav-label">Réduire le menu</span>
        </button>}
        {onSignOut && <button type="button" className="ui-nav-link" aria-label="Se déconnecter" title="Se déconnecter" onClick={onSignOut}>
          <LogOut size={19} aria-hidden="true" /><span className="ui-nav-label">Se déconnecter</span>
        </button>}
      </div>
    </aside>
    <header className="ui-topbar">
      <Link to="/" className="ui-topbar-brand" aria-label="UniPortail, accueil"><GraduationCap size={24} aria-hidden="true" /></Link>
      <Button variant="outline" className="ui-topbar-search" onClick={() => setDialog("search")} aria-label="Rechercher" aria-keyshortcuts="Control+K Meta+K">
        <Search size={18} aria-hidden="true" /><span>Rechercher {searchHint}</span><kbd>Ctrl K</kbd>
      </Button>
      <div className="ui-inline ui-topbar-actions">
        <Button variant="ghost" className="ui-icon-button" aria-label="Notifications" onClick={() => setDialog("notifications")}><Bell size={20} aria-hidden="true" /></Button>
        <Button variant="ghost" className="ui-icon-button ui-topbar-help" aria-label="Aide" onClick={() => setDialog("help")}><CircleHelp size={20} aria-hidden="true" /></Button>
        <Link className="ui-profile" to="/profil" aria-label={"Profil de " + name}>
          <Avatar name={name} /><span><strong>{name}</strong>{detail && <small className="ui-muted">{detail}</small>}</span>
        </Link>
      </div>
    </header>
    <main id="main" className="ui-portal-main" tabIndex={-1}><PageBoundary page={pathname}>{children}</PageBoundary></main>
    <nav className="ui-bottom-nav" aria-label="Navigation mobile">
      <PortalNavigation entries={mobile} />
      <Button variant="ghost" className="ui-nav-link" onClick={() => setDialog("menu")}><Menu size={20} aria-hidden="true" /><span className="ui-nav-label">Plus</span></Button>
    </nav>
    <Dialog title="Navigation" open={dialog === "menu"} onClose={close}>
      <nav className="ui-menu-list" aria-label="Toutes les rubriques">
        <PortalNavigation entries={sections} onNavigate={close} />
        {onSignOut && <Button variant="ghost" className="ui-nav-link" onClick={onSignOut}>
          <LogOut size={21} aria-hidden="true" /> Se déconnecter
        </Button>}
      </nav>
    </Dialog>
    <CommandSearch open={dialog === "search"} onClose={close} sections={getNavigationLinks(sections)} onSearch={onSearch}
      placeholder={"Rechercher " + searchHint} />
    <Dialog title="Notifications" open={dialog === "notifications"} onClose={close}>
      <EmptyState title="Aucune nouvelle notification" />
    </Dialog>
    <Dialog title="Aide" open={dialog === "help"} onClose={close}>
      <p>Pour une question sur votre dossier ou l’accès au portail, contactez le service de scolarité.</p>
    </Dialog>
  </div>;
}
