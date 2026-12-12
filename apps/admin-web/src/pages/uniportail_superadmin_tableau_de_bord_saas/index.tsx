/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_superadmin_tableau_de_bord_saas/code.html — ne pas éditer à la main. */
export default function SuperadminTableauDeBordSaasPage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-8">
        <a className="w-11 h-11 rounded-2xl bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm transition-all duration-200 hover:scale-105" href="#" title="UniPortail">
          {"U"}
        </a>
        <nav aria-label="Navigation Superadmin" className="flex flex-col items-center gap-4">
          <a className="w-12 h-12 rounded-2xl bg-surface-container-lowest ambient-shadow flex items-center justify-center text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
              dashboard
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Établissements">
            <span className="material-symbols-outlined">
              domain
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Plans & Facturation">
            <span className="material-symbols-outlined">
              payments
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Monitoring">
            <span className="material-symbols-outlined">
              monitoring
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
            <span className="material-symbols-outlined">
              settings
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-3">
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest ambient-shadow px-4 py-2 flex items-center justify-around">
      <a className="flex flex-col items-center gap-1 p-2 text-primary font-bold" href="#">
        <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Accueil
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          domain
        </span>
        <span className="font-label-sm text-label-sm">
          Établissements
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          payments
        </span>
        <span className="font-label-sm text-label-sm">
          Plans
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          monitoring
        </span>
        <span className="font-label-sm text-label-sm">
          Monitoring
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          settings
        </span>
        <span className="font-label-sm text-label-sm">
          Paramètres
        </span>
      </a>
    </nav>
    <div className="md:pl-20 pb-24 md:pb-12">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-6">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-72 lg:w-80 ambient-shadow">
              <span className="material-symbols-outlined text-on-surface-variant text-xl mr-2">
                search
              </span>
              <input className="bg-transparent border-none focus:ring-0 p-0 w-full font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant" placeholder="Rechercher un établissement, un plan..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="w-10 h-10 rounded-full bg-surface-container-lowest ambient-shadow flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-all duration-200 relative">
              <span className="material-symbols-outlined">
                notifications
              </span>
              <span className="w-2 h-2 rounded-full bg-secondary-container absolute top-2.5 right-2.5"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full bg-surface-container-lowest ambient-shadow flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-all duration-200">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img className="w-10 h-10 rounded-full object-cover ambient-shadow" data-alt="A clean, modern editorial portrait of a university dean or platform superadmin in a bright minimalist office, wearing smart contemporary attire, soft natural lighting, high-key white and light gray background, matching a modern SaaS aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8fRZVFJcox3qdq59O-Bc3scQC9mGtdOuEgsVbvROuAOxBoeB9sD98pCxBq7Ii7ankxuN59s4Ss4Cv4WlybCwccScp6E73d-3tB0_BPTt6tn-WbWyBkDWSiVGhvnEj6vRadqTNMtOL8izcbv9BYhyFxGDl8A4hx7ozn4DzHq8-f0zsQSfeP19f0QVwnDBvjshT2tNbf3CyglLQjYMNNWvINx77Tw3mLZDT9oA4Jng" />
            </div>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 md:px-8 pt-4 space-y-8">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              {"Plateforme SaaS Multi-tenant"}
            </div>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {"Tableau de bord Superadmin"}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface-container-lowest ambient-shadow font-label-lg text-label-lg text-on-surface hover:bg-surface-container-low transition-all duration-200">
              <span className="material-symbols-outlined text-lg">
                calendar_today
              </span>
              <span>
                30 derniers jours
              </span>
              <span className="material-symbols-outlined text-lg">
                expand_more
              </span>
            </button>
            <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg hover:opacity-90 transition-all duration-200">
              <span className="material-symbols-outlined text-lg">
                add
              </span>
              <span className="hidden sm:inline">
                Nouvel établissement
              </span>
            </button>
          </div>
        </section>
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-primary-container text-on-primary rounded-lg p-6 flex flex-col justify-between min-h-[180px] transition-transform duration-200 hover:-translate-y-0.5">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-primary-container">
                Établissements actifs
              </span>
              <span className="w-10 h-10 rounded-full bg-inverse-surface flex items-center justify-center text-tertiary-fixed-dim">
                <span className="material-symbols-outlined">
                  domain
                </span>
              </span>
            </div>
            <div className="mt-4">
              <div className="font-headline-lg text-headline-lg text-on-primary">
                42
              </div>
              <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-sm">
                  trending_up
                </span>
                {"+4 ce mois-ci"}
              </div>
            </div>
          </div>
          <div className="bg-secondary-container text-on-secondary-fixed rounded-lg p-6 flex flex-col justify-between min-h-[180px] transition-transform duration-200 hover:-translate-y-0.5">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-secondary-fixed">
                Revenus mensuels (MRR)
              </span>
              <span className="w-10 h-10 rounded-full bg-surface-container-lowest/25 flex items-center justify-center text-on-secondary-fixed">
                <span className="material-symbols-outlined">
                  euro
                </span>
              </span>
            </div>
            <div className="mt-4">
              <div className="font-headline-lg text-headline-lg text-on-secondary-fixed">
                28 450 €
              </div>
              <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-lowest/30 text-on-secondary-fixed font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-sm">
                  arrow_upward
                </span>
                {"+12,4% vs mois dernier"}
              </div>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between min-h-[180px] transition-transform duration-200 hover:-translate-y-0.5">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Utilisateurs totaux
              </span>
              <span className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined">
                  group
                </span>
              </span>
            </div>
            <div className="mt-4">
              <div className="font-headline-lg text-headline-lg text-on-surface">
                68 420
              </div>
              <p className="mt-2 font-body-sm text-body-sm text-on-surface-variant">
                {"Étudiants, Enseignants, Admins"}
              </p>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between min-h-[180px] transition-transform duration-200 hover:-translate-y-0.5">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Disponibilité système
              </span>
              <span className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined">
                  dns
                </span>
              </span>
            </div>
            <div className="mt-4">
              <div className="font-headline-lg text-headline-lg text-on-surface">
                99,98 %
              </div>
              <div className="mt-2 inline-flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
                <span className="w-2.5 h-2.5 rounded-full bg-tertiary-fixed-dim ring-4 ring-tertiary-fixed"></span>
                {"Tous les services opérationnels"}
              </div>
            </div>
          </div>
        </section>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow flex flex-col justify-between">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Évolution du MRR & nouveaux établissements
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                  Performance cumulée sur les 6 derniers mois
                </p>
              </div>
              <div className="flex items-center gap-4 font-label-sm text-label-sm text-on-surface-variant">
                <span className="inline-flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-primary-container"></span>
                  {"MRR (€)"}
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-secondary-container"></span>
                  {"Nouveaux"}
                </span>
              </div>
            </div>
            <div className="grid grid-cols-6 gap-3 sm:gap-6 items-end h-52 pt-4">
              <div className="flex flex-col items-center gap-3 h-full justify-end">
                <div className="w-full flex items-end justify-center gap-1.5 h-full">
                  <div className="w-4 sm:w-6 bg-primary-container rounded-t-lg h-[55%] transition-all duration-300 hover:opacity-80" title="18 200 €"></div>
                  <div className="w-3 sm:w-4 bg-secondary-container rounded-t-lg h-[25%]" title="+2 établissements"></div>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Oct
                </span>
              </div>
              <div className="flex flex-col items-center gap-3 h-full justify-end">
                <div className="w-full flex items-end justify-center gap-1.5 h-full">
                  <div className="w-4 sm:w-6 bg-primary-container rounded-t-lg h-[62%] transition-all duration-300 hover:opacity-80" title="20 400 €"></div>
                  <div className="w-3 sm:w-4 bg-secondary-container rounded-t-lg h-[35%]" title="+3 établissements"></div>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Nov
                </span>
              </div>
              <div className="flex flex-col items-center gap-3 h-full justify-end">
                <div className="w-full flex items-end justify-center gap-1.5 h-full">
                  <div className="w-4 sm:w-6 bg-primary-container rounded-t-lg h-[68%] transition-all duration-300 hover:opacity-80" title="21 900 €"></div>
                  <div className="w-3 sm:w-4 bg-secondary-container rounded-t-lg h-[25%]" title="+2 établissements"></div>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Déc
                </span>
              </div>
              <div className="flex flex-col items-center gap-3 h-full justify-end">
                <div className="w-full flex items-end justify-center gap-1.5 h-full">
                  <div className="w-4 sm:w-6 bg-primary-container rounded-t-lg h-[78%] transition-all duration-300 hover:opacity-80" title="24 100 €"></div>
                  <div className="w-3 sm:w-4 bg-secondary-container rounded-t-lg h-[45%]" title="+4 établissements"></div>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Jan
                </span>
              </div>
              <div className="flex flex-col items-center gap-3 h-full justify-end">
                <div className="w-full flex items-end justify-center gap-1.5 h-full">
                  <div className="w-4 sm:w-6 bg-primary-container rounded-t-lg h-[86%] transition-all duration-300 hover:opacity-80" title="25 310 €"></div>
                  <div className="w-3 sm:w-4 bg-secondary-container rounded-t-lg h-[35%]" title="+3 établissements"></div>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Fév
                </span>
              </div>
              <div className="flex flex-col items-center gap-3 h-full justify-end">
                <div className="w-full flex items-end justify-center gap-1.5 h-full">
                  <div className="w-4 sm:w-6 bg-tertiary-fixed-dim rounded-t-lg h-[98%] transition-all duration-300 hover:opacity-80" title="28 450 €"></div>
                  <div className="w-3 sm:w-4 bg-secondary-container rounded-t-lg h-[50%]" title="+4 établissements"></div>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface font-bold">
                  Mar
                </span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-4 bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow flex flex-col justify-between">
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Répartition par plan
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                42 établissements actifs
              </p>
            </div>
            <div className="space-y-6 my-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between font-label-lg text-label-lg">
                  <span className="text-on-surface">
                    Plan Université
                  </span>
                  <span className="text-on-surface">
                    18 
                    <span className="text-on-surface-variant font-body-sm text-body-sm">
                      (43%)
                    </span>
                  </span>
                </div>
                <div className="w-full h-3 bg-surface-container-low rounded-full overflow-hidden">
                  <div className="h-full bg-primary-container rounded-full w-[43%]"></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between font-label-lg text-label-lg">
                  <span className="text-on-surface">
                    Plan Campus
                  </span>
                  <span className="text-on-surface">
                    15 
                    <span className="text-on-surface-variant font-body-sm text-body-sm">
                      (36%)
                    </span>
                  </span>
                </div>
                <div className="w-full h-3 bg-surface-container-low rounded-full overflow-hidden">
                  <div className="h-full bg-secondary-container rounded-full w-[36%]"></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between font-label-lg text-label-lg">
                  <span className="text-on-surface">
                    Plan École
                  </span>
                  <span className="text-on-surface">
                    9 
                    <span className="text-on-surface-variant font-body-sm text-body-sm">
                      (21%)
                    </span>
                  </span>
                </div>
                <div className="w-full h-3 bg-surface-container-low rounded-full overflow-hidden">
                  <div className="h-full bg-tertiary-fixed-dim rounded-full w-[21%]"></div>
                </div>
              </div>
            </div>
            <div className="pt-4 bg-surface-container-low rounded-2xl p-4 flex items-center justify-between">
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                Taux de rétention annuel
              </span>
              <span className="font-title-md text-title-md text-on-surface">
                96,4 %
              </span>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Dernières inscriptions d'établissements
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                Nouveaux tenants déployés sur UniPortail
              </p>
            </div>
            <a className="inline-flex items-center gap-1 font-label-lg text-label-lg text-on-surface hover:text-secondary transition-colors duration-200" href="#">
              <span>
                Voir tout
              </span>
              <span className="material-symbols-outlined text-lg">
                arrow_forward
              </span>
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-on-surface-variant font-label-sm text-label-sm">
                  <th className="pb-4 font-medium">
                    Établissement
                  </th>
                  <th className="pb-4 font-medium">
                    Plan
                  </th>
                  <th className="pb-4 font-medium">
                    Utilisateurs
                  </th>
                  <th className="pb-4 font-medium">
                    Statut
                  </th>
                  <th className="pb-4 font-medium text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low">
                <tr className="hover:bg-surface-container-low/60 transition-colors duration-150">
                  <td className="py-4 pr-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-primary-container text-on-primary flex items-center justify-center font-label-lg text-label-lg shrink-0">
                        {"UL"}
                      </div>
                      <span className="font-title-md text-title-md text-on-surface">
                        Université Lumière Lyon
                      </span>
                    </div>
                  </td>
                  <td className="py-4 pr-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      {"Plan Université"}
                    </span>
                  </td>
                  <td className="py-4 pr-4 font-body-md text-body-md text-on-surface">
                    4 200 utilisateurs
                  </td>
                  <td className="py-4 pr-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                      {"Actif"}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <button aria-label="Options" className="p-2 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors">
                      <span className="material-symbols-outlined">
                        more_horiz
                      </span>
                    </button>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors duration-150">
                  <td className="py-4 pr-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-secondary-container text-on-secondary-fixed flex items-center justify-center font-label-lg text-label-lg shrink-0">
                        {"EC"}
                      </div>
                      <span className="font-title-md text-title-md text-on-surface">
                        École Supérieure de Commerce Paris
                      </span>
                    </div>
                  </td>
                  <td className="py-4 pr-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      {"Plan Campus"}
                    </span>
                  </td>
                  <td className="py-4 pr-4 font-body-md text-body-md text-on-surface">
                    1 150 utilisateurs
                  </td>
                  <td className="py-4 pr-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      {"Essai 14j"}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <button aria-label="Options" className="p-2 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors">
                      <span className="material-symbols-outlined">
                        more_horiz
                      </span>
                    </button>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors duration-150">
                  <td className="py-4 pr-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-primary-container text-on-primary flex items-center justify-center font-label-lg text-label-lg shrink-0">
                        {"IP"}
                      </div>
                      <span className="font-title-md text-title-md text-on-surface">
                        Institut Polytechnique de Bordeaux
                      </span>
                    </div>
                  </td>
                  <td className="py-4 pr-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      {"Plan Université"}
                    </span>
                  </td>
                  <td className="py-4 pr-4 font-body-md text-body-md text-on-surface">
                    3 800 utilisateurs
                  </td>
                  <td className="py-4 pr-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                      {"Actif"}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <button aria-label="Options" className="p-2 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors">
                      <span className="material-symbols-outlined">
                        more_horiz
                      </span>
                    </button>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors duration-150">
                  <td className="py-4 pr-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-tertiary-fixed-dim text-on-tertiary-fixed flex items-center justify-center font-label-lg text-label-lg shrink-0">
                        {"LT"}
                      </div>
                      <span className="font-title-md text-title-md text-on-surface">
                        Lycée Technique Saint-Exupéry
                      </span>
                    </div>
                  </td>
                  <td className="py-4 pr-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      {"Plan École"}
                    </span>
                  </td>
                  <td className="py-4 pr-4 font-body-md text-body-md text-on-surface">
                    480 utilisateurs
                  </td>
                  <td className="py-4 pr-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                      {"Actif"}
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <button aria-label="Options" className="p-2 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-on-surface transition-colors">
                      <span className="material-symbols-outlined">
                        more_horiz
                      </span>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
    </div>
  );
}
