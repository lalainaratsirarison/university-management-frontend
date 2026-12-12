/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_matrice_des_permissions_r_les/code.html — ne pas éditer à la main. */
export default function MatriceDesPermissionsRLesPage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="bg-surface dark:bg-inverse-surface flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40">
      <div className="flex flex-col items-center gap-8">
        <a className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight" href="#" title="UniPortail — Administration">
          {"U"}
        </a>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4">
          <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" data-icon="dashboard" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined">
              dashboard
            </span>
          </a>
          <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" data-icon="school" href="#" title="Étudiants">
            <span className="material-symbols-outlined">
              school
            </span>
          </a>
          <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" data-icon="calendar_month" href="#" title="Emploi du temps">
            <span className="material-symbols-outlined">
              calendar_month
            </span>
          </a>
          <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" data-icon="grading" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined">
              grading
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-4">
        <a className="w-12 h-12 rounded-full flex items-center justify-center bg-surface-container-lowest ambient-card text-primary dark:text-inverse-primary font-bold transition-all duration-200" data-icon="settings" href="#" title="Paramètres">
          <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
            settings
          </span>
        </a>
        <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" data-icon="logout" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="pl-20 min-h-screen flex flex-col">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-6">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="relative hidden sm:block w-80">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                search
              </span>
              <input className="w-full pl-10 pr-4 py-2 bg-surface-container-lowest rounded-full text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant border border-outline-variant/30 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-200" id="permission-search" placeholder="Rechercher une permission ou un rôle..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 relative" data-icon="notifications" title="Notifications" type="button">
              <span className="material-symbols-outlined">
                notifications
              </span>
              <span className="w-2 h-2 rounded-full bg-secondary-container absolute top-2.5 right-2.5"></span>
            </button>
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" data-icon="help_outline" title="Aide" type="button">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <div className="pl-2 flex items-center gap-3">
              <img className="w-10 h-10 rounded-full object-cover bg-surface-container-high" data-alt="Portrait éditorial professionnel du Doyen de l'université dans un bureau lumineux et minimaliste. L'image adopte une esthétique moderne et épurée avec un éclairage doux et naturel, des tons neutres de blanc cassé, gris perle et noir profond, en harmonie avec le portail académique UniPortail." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB97tRtuwLdz0Ynk9OqImPNpwLmYnd9OeQXeg3qtgOo_1BmG5s-cfnXTHTt86u05ScrVw8VDhO25pfVVsWhJmkjDbf4vCBVqeAqHtOXI5EBRjwkIdZTT-xqOtyzz1YUDWCqO334KAo43q5LSo0BLPZ8hKHSNGGc5JUD6ucwDUfc1__-hj-D7cty309y5oqHc8iylaPotfNT5six-QAl_TZx2q9DErNWkWaUftEJO3g" />
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-8 py-6 space-y-6">
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-label-sm font-label-sm text-on-surface-variant">
              <a className="hover:text-on-surface transition-colors" href="#">
                Administration
              </a>
              <span className="material-symbols-outlined text-[16px]">
                chevron_right
              </span>
              <a className="hover:text-on-surface transition-colors" href="#">
                Comptes utilisateurs
              </a>
              <span className="material-symbols-outlined text-[16px]">
                chevron_right
              </span>
              <span className="text-on-surface font-semibold">
                Matrice des permissions
              </span>
            </nav>
            <h1 className="font-headline-lg text-headline-lg text-on-surface">
              Matrice des permissions & rôles
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
              {"Configurez avec précision les droits d'accès par module pour chaque profil du portail universitaire. Les modifications s'appliquent immédiatement après validation."}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button className="inline-flex items-center gap-2 bg-primary text-on-primary font-label-lg text-label-lg px-6 py-3 rounded-full hover:bg-primary-container transition-all duration-200" id="btn-new-role" type="button">
              <span className="material-symbols-outlined text-[20px]">
                add
              </span>
              <span>
                + Nouveau rôle
              </span>
            </button>
          </div>
        </section>
        <section className="flex flex-wrap items-center justify-between gap-4">
          <div aria-label="Filtres par module" className="flex flex-wrap items-center gap-2" id="module-filters" role="tablist">
            <button className="filter-tab active px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-primary text-on-primary transition-all duration-200" data-filter="all" type="button">
              {"Tous les modules"}
            </button>
            <button className="filter-tab px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" data-filter="scolarite" type="button">
              {"Scolarité & Notes"}
            </button>
            <button className="filter-tab px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" data-filter="etudiants" type="button">
              {"Étudiants"}
            </button>
            <button className="filter-tab px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" data-filter="enseignants" type="button">
              {"Enseignants"}
            </button>
            <button className="filter-tab px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" data-filter="administration" type="button">
              {"Administration"}
            </button>
          </div>
          <div className="flex items-center gap-2 text-label-sm font-label-sm text-on-surface-variant bg-surface-container-lowest px-4 py-2 rounded-full ambient-card">
            <span className="w-2.5 h-2.5 rounded-full bg-tertiary-fixed-dim"></span>
            <span>
              14 permissions actives sur 48
            </span>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg ambient-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse" id="permissions-table">
              <thead>
                <tr className="bg-surface-container-low/60">
                  <th className="py-5 px-6 font-title-md text-title-md text-on-surface w-2/5">
                    {"Permissions par catégorie"}
                  </th>
                  <th className="py-5 px-4 text-center w-[15%]">
                    <div className="flex flex-col items-center gap-1">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-on-primary font-label-sm text-label-sm">
                        <span className="material-symbols-outlined text-[14px]">
                          shield_person
                        </span>
                        {"Administrateur"}
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Accès complet
                      </span>
                    </div>
                  </th>
                  <th className="py-5 px-4 text-center w-[15%]">
                    <div className="flex flex-col items-center gap-1">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                        {"Scolarité"}
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Gestion & suivi
                      </span>
                    </div>
                  </th>
                  <th className="py-5 px-4 text-center w-[15%]">
                    <div className="flex flex-col items-center gap-1">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                        {"Enseignant"}
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Cours & notes
                      </span>
                    </div>
                  </th>
                  <th className="py-5 px-4 text-center w-[15%]">
                    <div className="flex flex-col items-center gap-1">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm">
                        {"Étudiant"}
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        Consultation
                      </span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low">
                <tr className="category-row bg-surface-container-low/40" data-module="etudiants">
                  <td className="py-3 px-6" colSpan={5}>
                    <div className="flex items-center gap-2 font-label-lg text-label-lg text-on-surface">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        school
                      </span>
                      <span>
                        Gestion des étudiants
                      </span>
                    </div>
                  </td>
                </tr>
                <tr className="permission-row hover:bg-surface-container-low/30 transition-colors" data-module="etudiants">
                  <td className="py-4 px-6">
                    <div className="font-body-md text-body-md font-medium text-on-surface">
                      Consulter les dossiers étudiants
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Accès aux fiches administratives et historiques d'inscription
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="true" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-primary transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-tertiary-fixed-dim translate-x-6 transition-transform duration-200"></span>
                    </button>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="true" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-primary transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-tertiary-fixed-dim translate-x-6 transition-transform duration-200"></span>
                    </button>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="true" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-primary transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-tertiary-fixed-dim translate-x-6 transition-transform duration-200"></span>
                    </button>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="false" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-surface-container-high transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-surface-container-lowest translate-x-1 transition-transform duration-200"></span>
                    </button>
                  </td>
                </tr>
                <tr className="permission-row hover:bg-surface-container-low/30 transition-colors" data-module="etudiants">
                  <td className="py-4 px-6">
                    <div className="font-body-md text-body-md font-medium text-on-surface">
                      Modifier les inscriptions & statuts
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Validation des réinscriptions, transferts et dispenses
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="true" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-primary transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-tertiary-fixed-dim translate-x-6 transition-transform duration-200"></span>
                    </button>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="true" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-primary transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-tertiary-fixed-dim translate-x-6 transition-transform duration-200"></span>
                    </button>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="false" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-surface-container-high transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-surface-container-lowest translate-x-1 transition-transform duration-200"></span>
                    </button>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="false" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-surface-container-high transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-surface-container-lowest translate-x-1 transition-transform duration-200"></span>
                    </button>
                  </td>
                </tr>
                <tr className="category-row bg-surface-container-low/40" data-module="scolarite">
                  <td className="py-3 px-6" colSpan={5}>
                    <div className="flex items-center gap-2 font-label-lg text-label-lg text-on-surface">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        grading
                      </span>
                      <span>
                        Notes & Examens
                      </span>
                    </div>
                  </td>
                </tr>
                <tr className="permission-row hover:bg-surface-container-low/30 transition-colors" data-module="scolarite">
                  <td className="py-4 px-6">
                    <div className="font-body-md text-body-md font-medium text-on-surface">
                      Saisir et modifier les notes
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Saisie des évaluations continues et examens finaux
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="true" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-primary transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-tertiary-fixed-dim translate-x-6 transition-transform duration-200"></span>
                    </button>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="true" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-primary transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-tertiary-fixed-dim translate-x-6 transition-transform duration-200"></span>
                    </button>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="true" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-primary transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-tertiary-fixed-dim translate-x-6 transition-transform duration-200"></span>
                    </button>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="false" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-surface-container-high transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-surface-container-lowest translate-x-1 transition-transform duration-200"></span>
                    </button>
                  </td>
                </tr>
                <tr className="permission-row hover:bg-surface-container-low/30 transition-colors" data-module="scolarite">
                  <td className="py-4 px-6">
                    <div className="font-body-md text-body-md font-medium text-on-surface">
                      Publier les résultats & relevés officiels
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Diffusion des procès-verbaux de jury et relevés semestriels
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="true" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-primary transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-tertiary-fixed-dim translate-x-6 transition-transform duration-200"></span>
                    </button>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="true" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-primary transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-tertiary-fixed-dim translate-x-6 transition-transform duration-200"></span>
                    </button>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="false" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-surface-container-high transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-surface-container-lowest translate-x-1 transition-transform duration-200"></span>
                    </button>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="true" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-primary transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-tertiary-fixed-dim translate-x-6 transition-transform duration-200"></span>
                    </button>
                  </td>
                </tr>
                <tr className="category-row bg-surface-container-low/40" data-module="enseignants">
                  <td className="py-3 px-6" colSpan={5}>
                    <div className="flex items-center gap-2 font-label-lg text-label-lg text-on-surface">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        calendar_month
                      </span>
                      <span>
                        Emplois du temps
                      </span>
                    </div>
                  </td>
                </tr>
                <tr className="permission-row hover:bg-surface-container-low/30 transition-colors" data-module="enseignants">
                  <td className="py-4 px-6">
                    <div className="font-body-md text-body-md font-medium text-on-surface">
                      Planifier des cours & réserver des salles
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Création de créneaux horaires et affectation des amphithéâtres
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="true" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-primary transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-tertiary-fixed-dim translate-x-6 transition-transform duration-200"></span>
                    </button>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="true" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-primary transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-tertiary-fixed-dim translate-x-6 transition-transform duration-200"></span>
                    </button>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="true" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-primary transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-tertiary-fixed-dim translate-x-6 transition-transform duration-200"></span>
                    </button>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="false" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-surface-container-high transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-surface-container-lowest translate-x-1 transition-transform duration-200"></span>
                    </button>
                  </td>
                </tr>
                <tr className="category-row bg-surface-container-low/40" data-module="administration">
                  <td className="py-3 px-6" colSpan={5}>
                    <div className="flex items-center gap-2 font-label-lg text-label-lg text-on-surface">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        admin_panel_settings
                      </span>
                      <span>
                        Comptes & Sécurité
                      </span>
                    </div>
                  </td>
                </tr>
                <tr className="permission-row hover:bg-surface-container-low/30 transition-colors" data-module="administration">
                  <td className="py-4 px-6">
                    <div className="font-body-md text-body-md font-medium text-on-surface">
                      Gérer les rôles & permissions
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Création de nouveaux profils et modification de la matrice d'accès
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="true" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-primary transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-tertiary-fixed-dim translate-x-6 transition-transform duration-200"></span>
                    </button>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="false" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-surface-container-high transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-surface-container-lowest translate-x-1 transition-transform duration-200"></span>
                    </button>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="false" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-surface-container-high transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-surface-container-lowest translate-x-1 transition-transform duration-200"></span>
                    </button>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="false" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-surface-container-high transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-surface-container-lowest translate-x-1 transition-transform duration-200"></span>
                    </button>
                  </td>
                </tr>
                <tr className="permission-row hover:bg-surface-container-low/30 transition-colors" data-module="administration">
                  <td className="py-4 px-6">
                    <div className="font-body-md text-body-md font-medium text-on-surface">
                      Consulter les journaux d'audit
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Traçabilité des connexions et des actions sensibles
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="true" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-primary transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-tertiary-fixed-dim translate-x-6 transition-transform duration-200"></span>
                    </button>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="false" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-surface-container-high transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-surface-container-lowest translate-x-1 transition-transform duration-200"></span>
                    </button>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="false" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-surface-container-high transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-surface-container-lowest translate-x-1 transition-transform duration-200"></span>
                    </button>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <button aria-checked="false" className="perm-toggle relative inline-flex h-7 w-12 items-center rounded-full bg-surface-container-high transition-colors duration-200 focus:outline-none" role="switch" type="button">
                      <span className="inline-block h-5 w-5 transform rounded-full bg-surface-container-lowest translate-x-1 transition-transform duration-200"></span>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-5 bg-surface-container-low/50">
            <p className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-2" id="save-status">
              <span className="material-symbols-outlined text-[18px]">
                info
              </span>
              <span>
                Toutes les permissions sont à jour.
              </span>
            </p>
            <div className="flex items-center gap-3">
              <button className="inline-flex items-center gap-2 bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg px-6 py-3 rounded-full hover:opacity-90 transition-all duration-200" id="btn-save" type="button">
                <span className="material-symbols-outlined text-[20px]">
                  check_circle
                </span>
                <span>
                  Enregistrer les modifications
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
