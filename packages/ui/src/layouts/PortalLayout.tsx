import { useState, type ReactNode } from "react";
import { Bell, CircleHelp, GraduationCap, LogOut, Menu, Search, Settings } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../components/actions/Button";
import { Dialog } from "../components/feedback/Dialog";
import { EmptyState } from "../components/feedback/EmptyState";
import { SearchInput } from "../components/forms/SearchInput";
import { Avatar } from "../components/data-display/Avatar";

import { getNavigationLinks, PortalNavigation, type NavigationEntry } from "../components/navigation/PortalNavigation";
export function PortalLayout({ space, name, detail, navigation, children, onSignOut }: {
  space: string;
  name: string;
  detail?: string;
  navigation: readonly NavigationEntry[];
  children: ReactNode;
  onSignOut?: () => void;
}) {
  const [dialog, setDialog] = useState<"menu" | "search" | "notifications" | "help">();
  const [query, setQuery] = useState("");
  const close = () => setDialog(undefined);
  const sections = [...navigation, { to: "/profil", label: "Profil et préférences", icon: Settings }];
  const results = getNavigationLinks(sections).filter(({ label }) => label.toLocaleLowerCase("fr").includes(query.trim().toLocaleLowerCase("fr")));
  return <div className="ui-portal">
    <a className="ui-skip" href="#main">Aller au contenu</a>
    <aside className="ui-rail">
      <Link className="ui-brand-mark" to="/" aria-label="UniPortail, accueil">U</Link>
      <nav aria-label="Navigation principale"><PortalNavigation entries={navigation} rail /></nav>
      <nav aria-label="Préférences">
        <PortalNavigation entries={sections.slice(-1)} />
        {onSignOut && <Button variant="ghost" className="ui-icon-button" aria-label="Se déconnecter" title="Se déconnecter" onClick={onSignOut}>
          <LogOut size={21} aria-hidden="true" />
        </Button>}
      </nav>
    </aside>
    <header className="ui-topbar">
      <Link to="/" className="ui-topbar-brand"><GraduationCap size={21} aria-hidden="true" /> UniPortail <small>{space}</small></Link>
      <Button variant="outline" className="ui-topbar-search" onClick={() => setDialog("search")} aria-label="Rechercher une rubrique">
        <Search size={18} aria-hidden="true" /><span>Rechercher une rubrique…</span>
      </Button>
      <div className="ui-inline ui-topbar-actions">
        <Button variant="ghost" className="ui-icon-button" aria-label="Notifications" onClick={() => setDialog("notifications")}><Bell size={20} aria-hidden="true" /></Button>
        <Button variant="ghost" className="ui-icon-button ui-topbar-help" aria-label="Aide" onClick={() => setDialog("help")}><CircleHelp size={20} aria-hidden="true" /></Button>
        <Link className="ui-profile" to="/profil" aria-label={"Profil de " + name}>
          <Avatar name={name} /><span><strong>{name}</strong>{detail && <small className="ui-muted">{detail}</small>}</span>
        </Link>
      </div>
    </header>
    <main id="main" className="ui-portal-main" tabIndex={-1}>{children}</main>
    <nav className="ui-bottom-nav" aria-label="Navigation mobile">
      <PortalNavigation entries={getNavigationLinks(navigation).slice(0, 3)} />
      <Button variant="ghost" className="ui-nav-link" onClick={() => setDialog("menu")}><Menu size={21} aria-hidden="true" /><span>Menu</span></Button>
    </nav>
    <Dialog title="Navigation" open={dialog === "menu"} onClose={close}>
      <nav className="ui-menu-list" aria-label="Toutes les rubriques">
        <PortalNavigation entries={sections} onNavigate={close} />
        {onSignOut && <Button variant="ghost" className="ui-nav-link" onClick={onSignOut}>
          <LogOut size={21} aria-hidden="true" /> Se déconnecter
        </Button>}
      </nav>
    </Dialog>
    <Dialog title="Rechercher une rubrique" open={dialog === "search"} onClose={close}>
      <SearchInput label="Nom de la rubrique" placeholder="Nom de la rubrique" value={query} onChange={(event) => setQuery(event.target.value)} />
      {results.length ? <nav className="ui-menu-list" aria-label="Résultats"><PortalNavigation entries={results} onNavigate={close} /></nav> :
        <EmptyState title="Aucune rubrique trouvée" />}
    </Dialog>
    <Dialog title="Notifications" open={dialog === "notifications"} onClose={close}>
      <EmptyState title="Aucune nouvelle notification" />
    </Dialog>
    <Dialog title="Aide" open={dialog === "help"} onClose={close}>
      <p>Pour une question sur votre dossier ou l’accès au portail, contactez le service de scolarité.</p>
    </Dialog>
  </div>;
}
