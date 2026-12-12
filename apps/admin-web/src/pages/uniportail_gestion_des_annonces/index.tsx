/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_gestion_des_annonces/code.html — ne pas éditer à la main. */
export default function GestionDesAnnoncesPage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface-container-low rounded-r-lg">
      <div className="flex flex-col items-center gap-space-sm">
        <a className="w-11 h-11 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight" href="#" title="UniPortail — Administration">
          {"U"}
        </a>
      </div>
      <nav aria-label="Navigation principale" className="flex flex-col items-center gap-space-lg">
        <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-200" href="#" title="Tableau de bord">
          <span className="material-symbols-outlined">
            dashboard
          </span>
        </a>
        <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-200" href="#" title="Étudiants">
          <span className="material-symbols-outlined">
            school
          </span>
        </a>
        <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-200" href="#" title="Emploi du temps">
          <span className="material-symbols-outlined">
            calendar_month
          </span>
        </a>
        <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-200" href="#" title="Notes & Examens">
          <span className="material-symbols-outlined">
            grading
          </span>
        </a>
      </nav>
      <div className="flex flex-col items-center gap-space-md">
        <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined">
            settings
          </span>
        </a>
        <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-4 flex-1 max-w-md">
            <span className="md:hidden font-headline-sm text-headline-sm text-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="relative hidden sm:flex items-center w-full">
              <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-[20px]">
                search
              </span>
              <input className="w-full pl-10 pr-4 py-2.5 bg-surface-container-lowest rounded-full text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant/70 border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-200" placeholder="Rechercher dans UniPortail..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <button aria-label="Notifications" className="relative w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined">
                notifications
              </span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2 md:pl-3">
              <img className="w-10 h-10 rounded-full object-cover ring-2 ring-surface-container-lowest" data-alt="A refined editorial portrait of a distinguished university dean in his fifties wearing modern glasses and a tailored dark blazer, set against a soft minimalist off-white studio background. High-key natural lighting creates a warm, approachable, and authoritative academic mood in a clean light-mode palette of deep blacks, crisp whites, and subtle warm accents." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7sspIIQkwjPofS0B36ubQ3i_LILihDxQBgYojGewKGj2NnqOfp1ZXzs4wk6xJafDIAiZkeo2UjpUkPOIN2H01Mqzk2DDLvOSZSkTyLEoeQt383FC5daRut756TMmHAIXHN21zixzHk_2sXpp8NSlXIGHreQ_bLVEN8d5C0y0rLHLXwcS1aypBCVgGlJk3_dDlz7_I6ctMgQr867qxZz-S0iKVP56M5pkQFLMJWW8" />
              <div className="hidden lg:flex flex-col">
                <span className="font-label-lg text-label-lg text-on-surface leading-tight">
                  Pr. Marc Laurent
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant leading-tight">
                  Administration
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 space-y-8">
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {"Gestion des Annonces"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              {"Publication, planification et suivi des communications universitaires"}
            </p>
          </div>
          <button className="inline-flex items-center justify-center gap-2 bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg px-6 py-3 rounded-full hover:opacity-95 active:scale-[0.98] transition-all duration-200 shrink-0" type="button">
            <span className="material-symbols-outlined text-[20px]">
              add
            </span>
            <span>
              + Nouvelle annonce
            </span>
          </button>
        </section>
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-primary-container text-on-primary rounded-lg p-6 flex flex-col justify-between min-h-[168px]">
            <div className="flex items-start justify-between gap-3">
              <span className="font-title-md text-title-md text-on-primary/80">
                Annonces publiées
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm">
                {"+4 ce mois"}
              </span>
            </div>
            <div className="flex items-baseline justify-between mt-4">
              <span className="font-headline-lg text-headline-lg text-on-primary">
                24
              </span>
              <span className="material-symbols-outlined text-tertiary-fixed-dim text-[28px]">
                campaign
              </span>
            </div>
          </div>
          <div className="bg-secondary-container text-on-secondary-fixed rounded-lg p-6 flex flex-col justify-between min-h-[168px]">
            <div className="flex items-start justify-between gap-3">
              <span className="font-title-md text-title-md text-on-secondary-fixed/90">
                Annonces planifiées
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-lowest/90 text-on-secondary-fixed font-label-sm text-label-sm">
                {"Prochaine : 22 Avr"}
              </span>
            </div>
            <div className="flex items-baseline justify-between mt-4">
              <span className="font-headline-lg text-headline-lg text-on-secondary-fixed">
                5
              </span>
              <span className="material-symbols-outlined text-on-secondary-fixed/80 text-[28px]">
                schedule_send
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest text-on-surface rounded-lg p-6 flex flex-col justify-between min-h-[168px] ambient-shadow">
            <div className="flex items-start justify-between gap-3">
              <span className="font-title-md text-title-md text-on-surface-variant">
                Taux de lecture moyen
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                {"Objectif atteint"}
              </span>
            </div>
            <div className="flex items-baseline justify-between mt-4">
              <span className="font-headline-lg text-headline-lg text-on-surface">
                87%
              </span>
              <span className="material-symbols-outlined text-on-tertiary-container text-[28px]">
                visibility
              </span>
            </div>
          </div>
        </section>
        <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
              search
            </span>
            <input className="w-full pl-10 pr-4 py-2.5 bg-surface-container-lowest rounded-full text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant/70 border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-200" id="announcement-search" placeholder="Rechercher une annonce, un auteur..." type="text" />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-2" id="category-filters">
              <button className="filter-pill px-4 py-2 rounded-full font-label-sm text-label-sm bg-primary-container text-on-primary transition-all duration-200" data-category="Toutes" type="button">
                {"Toutes"}
              </button>
              <button className="filter-pill px-4 py-2 rounded-full font-label-sm text-label-sm bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low transition-all duration-200" data-category="Académique" type="button">
                {"Académique"}
              </button>
              <button className="filter-pill px-4 py-2 rounded-full font-label-sm text-label-sm bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low transition-all duration-200" data-category="Événements" type="button">
                {"Événements"}
              </button>
              <button className="filter-pill px-4 py-2 rounded-full font-label-sm text-label-sm bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low transition-all duration-200" data-category="Maintenance" type="button">
                {"Maintenance"}
              </button>
              <button className="filter-pill px-4 py-2 rounded-full font-label-sm text-label-sm bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low transition-all duration-200" data-category="Urgent" type="button">
                {"Urgent"}
              </button>
            </div>
            <select className="px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer" id="status-filter">
              <option value="Tous">
                Tous les statuts
              </option>
              <option value="Publiée">
                Publiée
              </option>
              <option value="Planifiée">
                Planifiée
              </option>
              <option value="Brouillon">
                Brouillon
              </option>
            </select>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Liste des annonces
            </h2>
            <span className="font-label-sm text-label-sm text-on-surface-variant" id="results-count">
              5 annonces affichées
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-on-surface-variant font-label-sm text-label-sm border-b border-surface-container">
                  <th className="pb-4 pr-4 font-medium">
                    Titre de l'annonce
                  </th>
                  <th className="pb-4 px-4 font-medium">
                    Catégorie
                  </th>
                  <th className="pb-4 px-4 font-medium">
                    Audience cible
                  </th>
                  <th className="pb-4 px-4 font-medium">
                    Date de publication
                  </th>
                  <th className="pb-4 px-4 font-medium">
                    Statut
                  </th>
                  <th className="pb-4 pl-4 text-right font-medium">
                    Actions rapides
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low" id="announcements-tbody">
                <tr className="announcement-row hover:bg-surface-container-low/60 transition-colors duration-150" data-category="Urgent" data-search="Clôture des inscriptions pédagogiques Pr. Marc Laurent" data-status="Publiée">
                  <td className="py-4 pr-4">
                    <div className="flex flex-col">
                      <span className="font-title-md text-title-md text-on-surface">
                        Clôture des inscriptions pédagogiques
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Par Pr. Marc Laurent
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm">
                      {"Urgent"}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface">
                    Étudiants
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface-variant">
                    18 Avr 2025
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed-variant"></span>
                      {"Publiée"}
                    </span>
                  </td>
                  <td className="py-4 pl-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors" title="Voir" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          visibility
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors" title="Modifier" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          edit
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-colors" title="Supprimer" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          delete
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="announcement-row hover:bg-surface-container-low/60 transition-colors duration-150" data-category="Académique" data-search="Réunion du conseil scientifique Direction Académique" data-status="Planifiée">
                  <td className="py-4 pr-4">
                    <div className="flex flex-col">
                      <span className="font-title-md text-title-md text-on-surface">
                        Réunion du conseil scientifique
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Par Direction Académique
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm">
                      {"Académique"}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface">
                    Enseignants
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface-variant">
                    22 Avr 2025
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-secondary-fixed-variant"></span>
                      {"Planifiée"}
                    </span>
                  </td>
                  <td className="py-4 pl-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors" title="Voir" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          visibility
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors" title="Modifier" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          edit
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-colors" title="Supprimer" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          delete
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="announcement-row hover:bg-surface-container-low/60 transition-colors duration-150" data-category="Maintenance" data-search="Maintenance du portail étudiant Service Informatique" data-status="Planifiée">
                  <td className="py-4 pr-4">
                    <div className="flex flex-col">
                      <span className="font-title-md text-title-md text-on-surface">
                        Maintenance du portail étudiant
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Par Service Informatique
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                      {"Maintenance"}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface">
                    Tous
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface-variant">
                    25 Avr 2025
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-secondary-fixed-variant"></span>
                      {"Planifiée"}
                    </span>
                  </td>
                  <td className="py-4 pl-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors" title="Voir" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          visibility
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors" title="Modifier" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          edit
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-colors" title="Supprimer" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          delete
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="announcement-row hover:bg-surface-container-low/60 transition-colors duration-150" data-category="Académique" data-search="Publication des résultats du Semestre 1 Scolarité Centrale" data-status="Publiée">
                  <td className="py-4 pr-4">
                    <div className="flex flex-col">
                      <span className="font-title-md text-title-md text-on-surface">
                        Publication des résultats du Semestre 1
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Par Scolarité Centrale
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm">
                      {"Académique"}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface">
                    Étudiants
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface-variant">
                    14 Avr 2025
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed-variant"></span>
                      {"Publiée"}
                    </span>
                  </td>
                  <td className="py-4 pl-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors" title="Voir" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          visibility
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors" title="Modifier" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          edit
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-colors" title="Supprimer" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          delete
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="announcement-row hover:bg-surface-container-low/60 transition-colors duration-150" data-category="Événements" data-search="Forum des métiers & stages Bureau des Stages" data-status="Brouillon">
                  <td className="py-4 pr-4">
                    <div className="flex flex-col">
                      <span className="font-title-md text-title-md text-on-surface">
                        Forum des métiers & stages
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Par Bureau des Stages
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
                      {"Événements"}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface">
                    Tous
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface-variant">
                    —
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
                      {"Brouillon"}
                    </span>
                  </td>
                  <td className="py-4 pl-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors" title="Voir" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          visibility
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors" title="Modifier" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          edit
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-colors" title="Supprimer" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          delete
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2 flex items-center justify-around ambient-shadow">
      <a className="flex flex-col items-center gap-0.5 py-1 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes
        </span>
      </a>
    </nav>
    </div>
  );
}
