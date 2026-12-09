import { Outlet, NavLink, Link, useLocation } from "react-router-dom";
import { cn } from "@university/utils";
import { Button, Logo, Breadcrumb, Avatar } from "@university/ui";
import { useTheme, useMediaQuery } from "@university/hooks";
import {
  LayoutDashboard, Users, GraduationCap, BookOpen, CalendarDays, ClipboardCheck,
  FileText, Wallet, FolderOpen, MessageSquare, BarChart3, Settings, LogOut,
  Menu, X, Sun, Moon, ChevronDown, Bell, Search,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

/** Navigation groupée par pôle — structure 1:1 avec les modules backend */
const navGroups: { title: string; items: { path: string; label: string; icon: typeof LayoutDashboard }[] }[] = [
  {
    title: "Pilotage",
    items: [{ path: "/dashboard", label: "Tableau de bord", icon: LayoutDashboard }],
  },
  {
    title: "Académique",
    items: [
      { path: "/academic", label: "Années & classes", icon: GraduationCap },
      { path: "/students", label: "Étudiants", icon: Users },
      { path: "/teaching", label: "Enseignement", icon: BookOpen },
    ],
  },
  {
    title: "Opérations",
    items: [
      { path: "/scheduling", label: "Emplois du temps", icon: CalendarDays },
      { path: "/attendance", label: "Présences", icon: ClipboardCheck },
      { path: "/examinations", label: "Examens", icon: FileText },
    ],
  },
  {
    title: "Services",
    items: [
      { path: "/finance", label: "Finance", icon: Wallet },
      { path: "/documents", label: "Documents", icon: FolderOpen },
      { path: "/communication", label: "Communication", icon: MessageSquare },
      { path: "/analytics", label: "Statistiques", icon: BarChart3 },
    ],
  },
  {
    title: "Système",
    items: [{ path: "/admin", label: "Administration", icon: Settings }],
  },
];

export function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const location = useLocation();
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => setSidebarOpen(false), [location.pathname]);

  // Ferme le menu utilisateur au clic extérieur
  useEffect(() => {
    const listener = (e: MouseEvent) => {
      if (!userMenuRef.current?.contains(e.target as Node)) setUserMenuOpen(false);
    };
    document.addEventListener("mousedown", listener);
    return () => document.removeEventListener("mousedown", listener);
  }, []);

  const currentLabel =
    navGroups.flatMap((g) => g.items).find((i) => location.pathname.startsWith(i.path))?.label ?? "Administration";

  const Sidebar = (
    <aside
      className={cn(
        "flex h-full w-64 shrink-0 flex-col border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900",
        !isDesktop && "fixed inset-y-0 left-0 z-50 shadow-lift transition-transform",
        !isDesktop && !sidebarOpen && "-translate-x-full"
      )}
    >
      <div className="flex items-center justify-between border-b border-slate-200 p-4 dark:border-slate-800">
        <Link to="/" aria-label="Retour au site public">
          <Logo />
        </Link>
        {!isDesktop ? (
          <button type="button" onClick={() => setSidebarOpen(false)} aria-label="Fermer le menu" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        ) : null}
      </div>
      <nav aria-label="Navigation principale" className="flex-1 space-y-4 overflow-y-auto p-3" style={{ minHeight: 0 }}>
        {navGroups.map((group) => (
          <div key={group.title}>
            <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-widest text-slate-400">{group.title}</p>
            <ul className="space-y-0.5">
              {group.items.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      cn(
                        "flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-primary-800 text-white"
                          : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                      )
                    }
                  >
                    <item.icon className="h-4.5 w-4.5 h-[18px] w-[18px]" aria-hidden="true" />
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <div className="border-t border-slate-200 p-3 dark:border-slate-800">
        <Button variant="ghost" size="sm" className="w-full justify-start text-slate-500">
          <LogOut className="h-4 w-4" aria-hidden="true" /> Déconnexion
        </Button>
      </div>
    </aside>
  );

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950">
      {isDesktop ? Sidebar : sidebarOpen ? (
        <>
          {Sidebar}
          <div className="fixed inset-0 z-40 bg-slate-950/50" onClick={() => setSidebarOpen(false)} aria-hidden="true" />
        </>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Navbar */}
        <header className="flex h-16 shrink-0 items-center gap-3 border-b border-slate-200 bg-white px-4 dark:border-slate-800 dark:bg-slate-900">
          {!isDesktop ? (
            <button type="button" onClick={() => setSidebarOpen(true)} aria-label="Ouvrir le menu" aria-controls="sidebar" className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          ) : null}

          {/* Recherche globale (composant Dev 1 — branchée sur l'API plus tard) */}
          <div className="relative hidden max-w-md flex-1 md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              type="search"
              placeholder="Rechercher un étudiant, une classe, un document…"
              aria-label="Recherche globale"
              className="h-10 w-full rounded-lg border border-slate-300 bg-slate-50 pl-9 pr-3 text-sm focus:border-primary-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div className="ml-auto flex items-center gap-1">
            <button
              type="button"
              onClick={toggle}
              aria-label={theme === "dark" ? "Activer le thème clair" : "Activer le thème sombre"}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
            </button>
            <button type="button" aria-label="Notifications" className="relative flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800">
              <Bell className="h-5 w-5" aria-hidden="true" />
              <span aria-hidden="true" className="absolute right-2 top-2 h-2 w-2 rounded-full bg-accent-500" />
            </button>

            {/* Menu utilisateur */}
            <div ref={userMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setUserMenuOpen((o) => !o)}
                aria-expanded={userMenuOpen}
                aria-haspopup="menu"
                className="flex items-center gap-2 rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <Avatar name="Admin INEDIT" className="h-9 w-9 text-xs" />
                <span className="hidden text-left text-sm sm:block">
                  <span className="block font-medium text-slate-900 dark:text-white">Admin INEDIT</span>
                  <span className="block text-xs text-slate-500">Super-administrateur</span>
                </span>
                <ChevronDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
              </button>
              {userMenuOpen ? (
                <div role="menu" className="animate-fade-up absolute right-0 top-full z-20 mt-1 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-lift dark:border-slate-700 dark:bg-slate-900">
                  <Link to="/profil" role="menuitem" className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
                    Mon profil
                  </Link>
                  <Link to="/admin" role="menuitem" className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
                    Paramètres système
                  </Link>
                  <hr className="my-1.5 border-slate-200 dark:border-slate-800" />
                  <button role="menuitem" type="button" className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-danger hover:bg-danger-light">
                    <LogOut className="h-4 w-4" aria-hidden="true" /> Déconnexion
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </header>

        {/* Fil d'Ariane + contenu */}
        <div className="border-b border-slate-200 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
          <Breadcrumb items={[{ label: "Administration", href: "/dashboard" }, { label: currentLabel }]} />
        </div>
        <main className="flex-1 overflow-y-auto p-6">
          {/* Les pages modules brancheront leurs données ici — Skeleton en attendant React Query */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}
