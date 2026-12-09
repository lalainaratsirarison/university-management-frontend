import { Container, Logo } from "@university/ui";
import { useTheme } from "@university/hooks";
import { Menu, X, Moon, Sun, GraduationCap, UserCog, Building2, GraduationCap as TeacherIcon } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { cn } from "@university/utils";

const navigation = [
  {
    label: "L'Université",
    to: "/universite",
    children: [
      { label: "Présentation", to: "/universite" },
      { label: "Mot du Directeur", to: "/universite/directeur" },
      { label: "Vision & valeurs", to: "/universite/valeurs" },
      { label: "Organisation", to: "/universite/organisation" },
    ],
  },
  {
    label: "Formations",
    to: "/formations",
    children: [
      { label: "Droit", to: "/formations/droit/licence" },
      { label: "Informatique", to: "/formations/informatique/licence" },
      { label: "Tourisme", to: "/formations/tourisme/licence" },
      { label: "Gestion", to: "/formations/gestion/licence" },
    ],
  },
  {
    label: "Admissions",
    to: "/admissions",
    children: [
      { label: "Conditions d'admission", to: "/admissions" },
      { label: "Candidater en ligne", to: "/candidature" },
    ],
  },
  { label: "Vie universitaire", to: "/vie-universitaire" },
  { label: "Actualités", to: "/actualites" },
  { label: "Contact", to: "/contact" },
];

const espaces = [
  { label: "Espace étudiant", to: "/connexion?espace=etudiant", icon: GraduationCap },
  { label: "Espace enseignant", to: "/connexion?espace=enseignant", icon: TeacherIcon },
  { label: "Espace personnel", to: "/connexion?espace=personnel", icon: UserCog },
  { label: "Espace administration", to: "/connexion?espace=admin", icon: Building2 },
];

/** Header public sticky, navigation desktop à menus déroulants, drawer mobile accessible */
export function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const { theme, toggle } = useTheme();
  const location = useLocation();
  const drawerRef = useRef<HTMLDivElement>(null);

  // Ferme le drawer à chaque navigation
  useEffect(() => setMobileOpen(false), [location.pathname]);

  // Bloque le scroll derrière le drawer + fermeture à l'échap + focus
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    if (mobileOpen) {
      document.addEventListener("keydown", onKey);
      drawerRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    }
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/85">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link to="/" aria-label="INEDIT Université — Accueil">
          <Logo />
        </Link>

        {/* Navigation desktop */}
        <nav aria-label="Navigation principale" className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) =>
            item.children ? (
              <div key={item.label} className="relative" onMouseEnter={() => setOpenMenu(item.label)} onMouseLeave={() => setOpenMenu(null)}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    cn("flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors", isActive ? "text-primary-700 dark:text-primary-300" : "text-slate-600 hover:text-primary-700 dark:text-slate-300 dark:hover:text-primary-300")
                  }
                >
                  {item.label}
                  <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path d="M5.5 8l4.5 4.5L14.5 8z" />
                  </svg>
                </NavLink>
                <div
                  className={cn(
                    "absolute left-0 top-full z-10 w-60 pt-2 transition-opacity duration-150",
                    openMenu === item.label ? "opacity-100" : "pointer-events-none opacity-0"
                  )}
                >
                  <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-lift dark:border-slate-700 dark:bg-slate-900">
                    {item.children.map((child) => (
                      <NavLink
                        key={child.to}
                        to={child.to}
                        className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-primary-50 hover:text-primary-800 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) =>
                  cn("rounded-md px-3 py-2 text-sm font-medium transition-colors", isActive ? "text-primary-700 dark:text-primary-300" : "text-slate-600 hover:text-primary-700 dark:text-slate-300 dark:hover:text-primary-300")
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "Activer le thème clair" : "Activer le thème sombre"}
            className="hidden h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 sm:flex dark:text-slate-400 dark:hover:bg-slate-800"
          >
            {theme === "dark" ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
          </button>

          <Link
            to="/candidature"
            className="hidden items-center gap-2 rounded-lg bg-accent-500 px-4 py-2.5 text-sm font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-accent-600 hover:shadow-lift sm:flex"
          >
            Candidater
          </Link>

          {/* Bouton menu mobile */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 lg:hidden dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {mobileOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {/* Drawer mobile — bloque les interactions derrière (overlay), ferme à la sélection */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-slate-950/50" onClick={() => setMobileOpen(false)} aria-hidden="true" />
          <div id="mobile-menu" ref={drawerRef} role="dialog" aria-modal="true" aria-label="Menu de navigation" className="animate-fade-in absolute right-0 top-0 flex h-full w-80 max-w-[85%] flex-col overflow-y-auto bg-white p-6 shadow-lift dark:bg-slate-950">
            <div className="mb-6 flex items-center justify-between">
              <Logo />
              <button type="button" onClick={() => setMobileOpen(false)} aria-label="Fermer le menu" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Navigation mobile" className="flex-1 space-y-1">
              {navigation.map((item) => (
                <div key={item.label}>
                  <NavLink to={item.to} className="block rounded-lg px-3 py-2.5 font-medium text-slate-800 hover:bg-primary-50 dark:text-slate-200 dark:hover:bg-slate-800">
                    {item.label}
                  </NavLink>
                  {item.children?.map((c) => (
                    <NavLink key={c.to} to={c.to} className="block rounded-lg py-2 pl-6 pr-3 text-sm text-slate-500 hover:text-primary-700 dark:text-slate-400">
                      {c.label}
                    </NavLink>
                  ))}
                </div>
              ))}
              <p className="px-3 pb-1 pt-4 text-xs font-semibold uppercase tracking-widest text-slate-400">Connexion</p>
              {espaces.map((e) => (
                <NavLink key={e.to} to={e.to} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-slate-700 hover:bg-primary-50 dark:text-slate-300 dark:hover:bg-slate-800">
                  <e.icon className="h-4 w-4" aria-hidden="true" /> {e.label}
                </NavLink>
              ))}
            </nav>
            <Link to="/candidature" className="mt-4 rounded-lg bg-accent-500 px-4 py-3 text-center font-semibold text-white hover:bg-accent-600">
              Candidater
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}

export function PublicFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto bg-primary-950 text-slate-300">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo variant="light" />
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            L'INEDIT Université forme les cadres de demain à Madagascar : droit, informatique, tourisme et gestion, dans une exigence d'excellence et d'ouverture.
          </p>
        </div>
        <nav aria-label="Navigation pied de page">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white">Navigation</h2>
          <ul className="space-y-2 text-sm">
            {navigation.map((n) => (
              <li key={n.label}>
                <Link to={n.to} className="hover:text-accent-400 hover:underline">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white">Contact</h2>
          <address className="space-y-2 text-sm not-italic">
            <p>Lot II J, Antananarivo, Madagascar</p>
            <p>
              <a href="tel:+261340000000" className="hover:text-accent-400">+261 34 00 000 00</a>
            </p>
            <p>
              <a href="mailto:contact@inedit.mg" className="hover:text-accent-400">contact@inedit.mg</a>
            </p>
            <p className="text-slate-400">Lun – Ven : 8h – 17h | Sam : 8h – 12h</p>
          </address>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-white">Espaces</h2>
          <ul className="space-y-2 text-sm">
            {espaces.map((e) => (
              <li key={e.to}>
                <Link to={e.to} className="hover:text-accent-400 hover:underline">
                  {e.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-slate-400 sm:flex-row">
          <p>© {year} INEDIT Université — Tous droits réservés.</p>
          <nav aria-label="Informations légales" className="flex gap-4">
            <Link to="/mentions-legales" className="hover:text-accent-400">Mentions légales</Link>
            <Link to="/confidentialite" className="hover:text-accent-400">Politique de confidentialité</Link>
          </nav>
        </Container>
      </div>
    </footer>
  );
}

/** Layout public : header + contenu + footer, pleine hauteur */
export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary-800 focus:px-4 focus:py-2 focus:text-white">
        Aller au contenu principal
      </a>
      <PublicHeader />
      <main id="main" className="flex-1">
        {children}
      </main>
      <PublicFooter />
    </div>
  );
}
