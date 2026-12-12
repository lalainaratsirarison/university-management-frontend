/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_superadmin_gestion_des_tablissements_tenants/code.html — ne pas éditer à la main. */
export default function SuperadminGestionDesTablissementsTenantsPage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-6">
        <a className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm font-bold tracking-tight" href="#" title="UniPortail — Administration">
          {"U"}
        </a>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4 mt-4">
          <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined">
              dashboard
            </span>
          </a>
          <a className="w-12 h-12 rounded-full flex items-center justify-center bg-surface-container-lowest text-primary dark:text-inverse-primary font-bold ambient-card transition-all duration-200" href="#" title="Étudiants">
            <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
              school
            </span>
          </a>
          <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Emploi du temps">
            <span className="material-symbols-outlined">
              calendar_month
            </span>
          </a>
          <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined">
              grading
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-3">
        <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined">
            settings
          </span>
        </a>
        <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-error hover:bg-error-container transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest flex items-center justify-around py-3 px-4 ambient-card">
      <a className="flex flex-col items-center gap-1 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau de bord
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 text-primary font-bold" href="#">
        <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi du temps
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes & Examens
        </span>
      </a>
    </nav>
    <div className="md:pl-20 pb-24 md:pb-12">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
                UniPortail
              </span>
              <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                {"Superadmin"}
              </span>
            </div>
            <div className="hidden lg:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-72 ambient-card">
              <span className="material-symbols-outlined text-on-surface-variant text-xl mr-2">
                search
              </span>
              <input className="bg-transparent border-none focus:ring-0 p-0 w-full font-body-md text-body-md text-on-surface placeholder-on-surface-variant" placeholder="Rechercher dans UniPortail..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="relative w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined">
                notifications
              </span>
              <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img className="w-10 h-10 rounded-full object-cover bg-surface-container-high" data-alt="A clean, modern editorial portrait of a university dean or senior academic administrator in smart-casual attire, smiling warmly against a soft light neutral background. High-key natural studio lighting, crisp focus, minimalist Campus Moderne aesthetic with subtle warm tones matching #f8f9fa and #111111." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMpJK7_acCgU4pAhwpPPwCOL6WiokxsrQaHu0I32wRd7ohmqRRIwn8nFb0Jw2WLYv7Ac03P7AXZ6nN8tx9CDwsVzESeFd_-1SJRNykuzJSuTqr2gRtE61m0CzUJgK9j5OOcjMU8jAcpxLPNiNBfwzQ1wz-UecjEfNndijFtLFm5RY2h_EwMs8MAZuY3gqkzUHTOCTfNvEOMMZuAs_3bpEN5by7Xc2uli-bbp7JouQ" />
            </div>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 md:px-8 pt-4 md:pt-6 space-y-6">
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {"Gestion des Établissements"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-1">
              {"42 écoles et universités clientes"}
            </p>
          </div>
          <button className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-label-lg text-label-lg px-6 py-3 rounded-full hover:bg-primary-container transition-all duration-200 self-start sm:self-auto" type="button">
            <span className="material-symbols-outlined text-xl">
              add
            </span>
            <span>
              Nouvel établissement
            </span>
          </button>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-4 md:p-5 ambient-card flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">
              search
            </span>
            <input className="w-full pl-11 pr-4 py-2.5 bg-surface-container-low border-none rounded-full font-body-md text-body-md text-on-surface placeholder-on-surface-variant focus:ring-2 focus:ring-primary transition-all duration-200" id="tenantSearch" placeholder="Rechercher par nom ou domaine (ex: lyon-lumiere)..." type="text" />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-2" id="statusFilters">
              <button className="status-pill px-4 py-2 rounded-full font-label-sm text-label-sm bg-primary text-on-primary transition-all duration-200" data-status="all" type="button">
                {"Tous (42)"}
              </button>
              <button className="status-pill px-4 py-2 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-all duration-200" data-status="Actif" type="button">
                {"Actifs (36)"}
              </button>
              <button className="status-pill px-4 py-2 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-all duration-200" data-status="Essai" type="button">
                {"En essai (4)"}
              </button>
              <button className="status-pill px-4 py-2 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-all duration-200" data-status="Suspendu" type="button">
                {"Suspendus (2)"}
              </button>
            </div>
            <div className="relative">
              <select className="appearance-none bg-surface-container-low border-none rounded-full pl-4 pr-10 py-2 font-label-sm text-label-sm text-on-surface focus:ring-2 focus:ring-primary cursor-pointer" id="planFilter">
                <option value="all">
                  Tous les plans
                </option>
                <option value="École">
                  École
                </option>
                <option value="Campus">
                  Campus
                </option>
                <option value="Université">
                  Université
                </option>
              </select>
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-lg">
                expand_more
              </span>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg ambient-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low/60 text-on-surface-variant font-label-sm text-label-sm">
                  <th className="py-4 px-6">
                    Établissement
                  </th>
                  <th className="py-4 px-4">
                    Plan souscrit
                  </th>
                  <th className="py-4 px-4">
                    Utilisateurs & Quotas
                  </th>
                  <th className="py-4 px-4">
                    Stockage
                  </th>
                  <th className="py-4 px-4">
                    Statut
                  </th>
                  <th className="py-4 px-6 text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low" id="tenantsTableBody">
                <tr className="tenant-row hover:bg-surface-container-low/40 transition-colors duration-150" data-domain="lyon-lumiere.uniportail.fr" data-name="Université Lyon Lumière" data-plan="Université" data-status="Actif">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm shrink-0">
                        {"LL"}
                      </div>
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          Université Lyon Lumière
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          lyon-lumiere.uniportail.fr
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary text-on-primary font-label-sm text-label-sm">
                      {"Université"}
                    </span>
                  </td>
                  <td className="py-4 px-4 min-w-[200px]">
                    <div className="flex items-center justify-between font-body-sm text-body-sm mb-1.5">
                      <span className="font-medium text-on-surface">
                        4 200 / 5 000
                      </span>
                      <span className="text-on-surface-variant">
                        84%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{"width": "84%"}}></div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface whitespace-nowrap">
                    {"124 Go"}
                    <span className="text-on-surface-variant">
                      / 500 Go
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                      {"Actif"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-150" title="Voir fiche" type="button">
                        <span className="material-symbols-outlined text-xl">
                          visibility
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-secondary hover:bg-secondary-fixed transition-all duration-150" title="Connexion en tant que (Impersonate)" type="button">
                        <span className="material-symbols-outlined text-xl">
                          login
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error-container transition-all duration-150" title="Suspendre" type="button">
                        <span className="material-symbols-outlined text-xl">
                          block
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="tenant-row hover:bg-surface-container-low/40 transition-colors duration-150" data-domain="centrale-nantes.uniportail.fr" data-name="École Centrale de Nantes" data-plan="Campus" data-status="Actif">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-full bg-secondary-container text-on-secondary-fixed flex items-center justify-center font-headline-sm text-headline-sm shrink-0">
                        {"CN"}
                      </div>
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          École Centrale de Nantes
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          centrale-nantes.uniportail.fr
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                      {"Campus"}
                    </span>
                  </td>
                  <td className="py-4 px-4 min-w-[200px]">
                    <div className="flex items-center justify-between font-body-sm text-body-sm mb-1.5">
                      <span className="font-medium text-on-surface">
                        2 150 / 2 500
                      </span>
                      <span className="text-on-surface-variant">
                        86%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                      <div className="h-full bg-secondary-container rounded-full" style={{"width": "86%"}}></div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface whitespace-nowrap">
                    {"88 Go"}
                    <span className="text-on-surface-variant">
                      / 250 Go
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                      {"Actif"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-150" title="Voir fiche" type="button">
                        <span className="material-symbols-outlined text-xl">
                          visibility
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-secondary hover:bg-secondary-fixed transition-all duration-150" title="Connexion en tant que (Impersonate)" type="button">
                        <span className="material-symbols-outlined text-xl">
                          login
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error-container transition-all duration-150" title="Suspendre" type="button">
                        <span className="material-symbols-outlined text-xl">
                          block
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="tenant-row hover:bg-surface-container-low/40 transition-colors duration-150" data-domain="sorbonne-nouvelle.uniportail.fr" data-name="Sorbonne Nouvelle Paris 3" data-plan="Université" data-status="Actif">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed flex items-center justify-center font-headline-sm text-headline-sm shrink-0">
                        {"SN"}
                      </div>
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          Sorbonne Nouvelle Paris 3
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          sorbonne-nouvelle.uniportail.fr
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary text-on-primary font-label-sm text-label-sm">
                      {"Université"}
                    </span>
                  </td>
                  <td className="py-4 px-4 min-w-[200px]">
                    <div className="flex items-center justify-between font-body-sm text-body-sm mb-1.5">
                      <span className="font-medium text-on-surface">
                        8 940 / 10 000
                      </span>
                      <span className="text-on-surface-variant">
                        89%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{"width": "89%"}}></div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface whitespace-nowrap">
                    {"412 Go"}
                    <span className="text-on-surface-variant">
                      / 1 To
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                      {"Actif"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-150" title="Voir fiche" type="button">
                        <span className="material-symbols-outlined text-xl">
                          visibility
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-secondary hover:bg-secondary-fixed transition-all duration-150" title="Connexion en tant que (Impersonate)" type="button">
                        <span className="material-symbols-outlined text-xl">
                          login
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error-container transition-all duration-150" title="Suspendre" type="button">
                        <span className="material-symbols-outlined text-xl">
                          block
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="tenant-row hover:bg-surface-container-low/40 transition-colors duration-150" data-domain="isae-supaero.uniportail.fr" data-name="ISAE-SUPAERO Toulouse" data-plan="Campus" data-status="Essai">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center font-headline-sm text-headline-sm shrink-0">
                        {"IS"}
                      </div>
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          ISAE-SUPAERO Toulouse
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          isae-supaero.uniportail.fr
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                      {"Campus"}
                    </span>
                  </td>
                  <td className="py-4 px-4 min-w-[200px]">
                    <div className="flex items-center justify-between font-body-sm text-body-sm mb-1.5">
                      <span className="font-medium text-on-surface">
                        640 / 1 500
                      </span>
                      <span className="text-on-surface-variant">
                        43%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                      <div className="h-full bg-tertiary-fixed-dim rounded-full" style={{"width": "43%"}}></div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface whitespace-nowrap">
                    {"18 Go"}
                    <span className="text-on-surface-variant">
                      / 100 Go
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed-dim/30 text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed-variant"></span>
                      {"Essai"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-150" title="Voir fiche" type="button">
                        <span className="material-symbols-outlined text-xl">
                          visibility
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-secondary hover:bg-secondary-fixed transition-all duration-150" title="Connexion en tant que (Impersonate)" type="button">
                        <span className="material-symbols-outlined text-xl">
                          login
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error-container transition-all duration-150" title="Suspendre" type="button">
                        <span className="material-symbols-outlined text-xl">
                          block
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="tenant-row hover:bg-surface-container-low/40 transition-colors duration-150" data-domain="bordeaux-inp.uniportail.fr" data-name="Institut Polytechnique Bordeaux" data-plan="École" data-status="Actif">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center font-headline-sm text-headline-sm shrink-0">
                        {"IP"}
                      </div>
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          Institut Polytechnique Bordeaux
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          bordeaux-inp.uniportail.fr
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm">
                      {"École"}
                    </span>
                  </td>
                  <td className="py-4 px-4 min-w-[200px]">
                    <div className="flex items-center justify-between font-body-sm text-body-sm mb-1.5">
                      <span className="font-medium text-on-surface">
                        920 / 1 000
                      </span>
                      <span className="text-on-surface-variant">
                        92%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{"width": "92%"}}></div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface whitespace-nowrap">
                    {"45 Go"}
                    <span className="text-on-surface-variant">
                      / 100 Go
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                      {"Actif"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-150" title="Voir fiche" type="button">
                        <span className="material-symbols-outlined text-xl">
                          visibility
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-secondary hover:bg-secondary-fixed transition-all duration-150" title="Connexion en tant que (Impersonate)" type="button">
                        <span className="material-symbols-outlined text-xl">
                          login
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error-container transition-all duration-150" title="Suspendre" type="button">
                        <span className="material-symbols-outlined text-xl">
                          block
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="tenant-row hover:bg-surface-container-low/40 transition-colors duration-150" data-domain="esaaix.uniportail.fr" data-name="École Supérieure d'Art d'Aix" data-plan="École" data-status="Suspendu">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-full bg-error-container text-on-error-container flex items-center justify-center font-headline-sm text-headline-sm shrink-0">
                        {"EA"}
                      </div>
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          École Supérieure d'Art d'Aix
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          esaaix.uniportail.fr
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm">
                      {"École"}
                    </span>
                  </td>
                  <td className="py-4 px-4 min-w-[200px]">
                    <div className="flex items-center justify-between font-body-sm text-body-sm mb-1.5">
                      <span className="font-medium text-on-surface">
                        310 / 500
                      </span>
                      <span className="text-on-surface-variant">
                        62%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                      <div className="h-full bg-error rounded-full" style={{"width": "62%"}}></div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface whitespace-nowrap">
                    {"29 Go"}
                    <span className="text-on-surface-variant">
                      / 50 Go
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
                      {"Suspendu"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-150" title="Voir fiche" type="button">
                        <span className="material-symbols-outlined text-xl">
                          visibility
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-secondary hover:bg-secondary-fixed transition-all duration-150" title="Connexion en tant que (Impersonate)" type="button">
                        <span className="material-symbols-outlined text-xl">
                          login
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-error hover:bg-error-container transition-all duration-150" title="Réactiver" type="button">
                        <span className="material-symbols-outlined text-xl">
                          check_circle
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 bg-surface-container-low/40">
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              {"Affichage de"}
              <span className="font-semibold text-on-surface">
                1
              </span>
               à 
              <span className="font-semibold text-on-surface">
                6
              </span>
               sur 
              <span className="font-semibold text-on-surface">
                42
              </span>
              {"établissements"}
            </p>
            <div className="flex items-center gap-1.5">
              <button aria-label="Page précédente" className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-all duration-150" type="button">
                <span className="material-symbols-outlined text-xl">
                  chevron_left
                </span>
              </button>
              <button className="w-9 h-9 rounded-full flex items-center justify-center bg-primary text-on-primary font-label-sm text-label-sm" type="button">
                1
              </button>
              <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container font-label-sm text-label-sm transition-all duration-150" type="button">
                2
              </button>
              <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container font-label-sm text-label-sm transition-all duration-150" type="button">
                3
              </button>
              <span className="px-1 text-on-surface-variant">
                ...
              </span>
              <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container font-label-sm text-label-sm transition-all duration-150" type="button">
                7
              </button>
              <button aria-label="Page suivante" className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-all duration-150" type="button">
                <span className="material-symbols-outlined text-xl">
                  chevron_right
                </span>
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
    </div>
  );
}
