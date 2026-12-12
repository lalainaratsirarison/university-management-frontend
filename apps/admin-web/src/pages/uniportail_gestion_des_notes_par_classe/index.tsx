/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_gestion_des_notes_par_classe/code.html — ne pas éditer à la main. */
export default function GestionDesNotesParClassePage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="bg-surface dark:bg-inverse-surface flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40">
      <div className="flex flex-col items-center gap-2">
        <div className="w-11 h-11 rounded-2xl bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm font-bold shadow-sm" title="UniPortail — Administration">
          {"U"}
        </div>
      </div>
      <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4">
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
          <span className="material-symbols-outlined">
            dashboard
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Étudiants">
          <span className="material-symbols-outlined">
            school
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Emploi du temps">
          <span className="material-symbols-outlined">
            calendar_month
          </span>
        </a>
        <a aria-current="page" className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest ambient-shadow text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Notes & Examens">
          <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
            grading
          </span>
        </a>
      </nav>
      <div className="flex flex-col items-center gap-3">
        <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined">
            settings
          </span>
        </a>
        <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-error hover:bg-error-container/40 transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="pl-20 min-h-screen flex flex-col">
      <header className="bg-surface dark:bg-inverse-surface w-full sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-8">
            <span className="font-headline-sm text-headline-sm font-bold tracking-tight text-on-surface dark:text-inverse-on-surface">
              UniPortail
            </span>
            <div className="relative hidden sm:flex items-center">
              <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-[20px]">
                search
              </span>
              <input className="w-72 pl-10 pr-4 py-2 rounded-full bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant/70 font-body-md text-body-md border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Rechercher un cours, un étudiant..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" title="Notifications" type="button">
              <span className="material-symbols-outlined">
                notifications
              </span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" title="Aide" type="button">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img className="w-10 h-10 rounded-full object-cover ring-2 ring-surface-container-lowest ambient-shadow" data-alt="Portrait éditorial moderne d'un doyen d'université souriant, portant des lunettes fines et une veste sombre minimaliste, éclairage doux de studio sur fond gris clair neutre, esthétique épurée et professionnelle." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBeJnNdOXbVms06WbbuRfM_bnzxrNkY8rmD6vos4Kb7sI1CIb5hnoq5XcCanIVPOHMZb9Yq994sTHEfF736rXS1W1HI0XYCHRVP87Et6EkE3u6kxH6S4sZf30E0ChU2FLADe-Jtmj-sG7Kwoigx3_XBwWxKMqsC489nLgFvHCHcVKLJXzHdlTkOzjUSVcCIP4UvGe2df7xIa5iO0LwSQsz4dO8lOOccqFmpiT7EfCM" />
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-8 pb-12 pt-4 space-y-6">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              <span>
                Notes & Examens
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              Gestion des notes par classe
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              {"Saisissez, modifiez et validez les résultats académiques par unité d'enseignement pour la session en cours."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg ambient-shadow border border-outline-variant/40 hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-[20px]">
                upload
              </span>
              <span>
                Importer des notes
              </span>
            </button>
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container/90 transition-all duration-200 shadow-sm" type="button">
              <span className="material-symbols-outlined text-[20px]">
                check_circle
              </span>
              <span>
                Valider & enregistrer
              </span>
            </button>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-2xl p-4 ambient-shadow flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <label className="sr-only" htmlFor="class-select">
                Classe
              </label>
              <select className="appearance-none pl-4 pr-10 py-2.5 rounded-xl bg-surface-container-low text-on-surface font-label-lg text-label-lg border border-transparent focus:border-primary focus:ring-0 cursor-pointer transition-all" id="class-select">
                <option selected>
                  L3 Info - Groupe A
                </option>
                <option>
                  L3 Info - Groupe B
                </option>
                <option>
                  M1 Data Science - Groupe A
                </option>
                <option>
                  L2 Math-Info - Groupe C
                </option>
              </select>
              <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                expand_more
              </span>
            </div>
            <div className="relative">
              <label className="sr-only" htmlFor="semester-select">
                Semestre
              </label>
              <select className="appearance-none pl-4 pr-10 py-2.5 rounded-xl bg-surface-container-low text-on-surface font-label-lg text-label-lg border border-transparent focus:border-primary focus:ring-0 cursor-pointer transition-all" id="semester-select">
                <option selected>
                  Semestre 5 · 2024–2025
                </option>
                <option>
                  Semestre 4 · 2023–2024
                </option>
                <option>
                  Semestre 3 · 2023–2024
                </option>
              </select>
              <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                expand_more
              </span>
            </div>
          </div>
          <div aria-label="Type d'examen" className="flex flex-wrap items-center gap-2" role="tablist">
            <button className="exam-pill px-4 py-2 rounded-full bg-primary text-on-primary font-label-lg text-label-lg transition-all duration-200" type="button">
              {"Partiel S5"}
            </button>
            <button className="exam-pill px-4 py-2 rounded-full bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container font-label-lg text-label-lg transition-all duration-200" type="button">
              {"Contrôle continu"}
            </button>
            <button className="exam-pill px-4 py-2 rounded-full bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container font-label-lg text-label-lg transition-all duration-200" type="button">
              {"TP"}
            </button>
            <button className="exam-pill px-4 py-2 rounded-full bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container font-label-lg text-label-lg transition-all duration-200" type="button">
              {"Rattrapage"}
            </button>
          </div>
        </section>
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-primary-container text-on-primary rounded-lg p-6 flex flex-col justify-between min-h-[164px] relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-primary/80">
                Moyenne de la classe
              </span>
              <span className="w-10 h-10 rounded-full bg-tertiary-fixed-dim/20 text-tertiary-fixed-dim flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">
                  trending_up
                </span>
              </span>
            </div>
            <div className="mt-4">
              <div className="flex items-baseline gap-2">
                <span className="font-headline-lg text-headline-lg text-on-primary" id="kpi-class-avg">
                  13,65
                </span>
                <span className="font-headline-sm text-headline-sm text-on-primary/70">
                  / 20
                </span>
              </div>
              <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm">
                <span>
                  +0,4 pts vs S4
                </span>
              </div>
            </div>
          </div>
          <div className="bg-secondary-container text-on-secondary-fixed rounded-lg p-6 flex flex-col justify-between min-h-[164px]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-secondary-fixed/85">
                Notes saisies
              </span>
              <span className="w-10 h-10 rounded-full bg-surface-container-lowest/30 text-on-secondary-fixed flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">
                  edit_note
                </span>
              </span>
            </div>
            <div className="mt-4">
              <div className="flex items-baseline gap-2">
                <span className="font-headline-lg text-headline-lg text-on-secondary-fixed">
                  154
                </span>
                <span className="font-headline-sm text-headline-sm text-on-secondary-fixed/75">
                  / 160
                </span>
              </div>
              <div className="mt-2 flex items-center gap-3">
                <div className="flex-1 h-2 rounded-full bg-on-secondary-fixed/15 overflow-hidden">
                  <div className="h-full w-[96%] rounded-full bg-on-secondary-fixed"></div>
                </div>
                <span className="font-label-sm text-label-sm text-on-secondary-fixed">
                  96 % complété
                </span>
              </div>
            </div>
          </div>
          <div className="bg-surface-container-lowest text-on-surface rounded-lg p-6 ambient-shadow flex flex-col justify-between min-h-[164px]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Matières évaluées
              </span>
              <span className="w-10 h-10 rounded-full bg-surface-container-low text-on-surface flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">
                  menu_book
                </span>
              </span>
            </div>
            <div className="mt-4">
              <div className="flex items-baseline gap-2">
                <span className="font-headline-lg text-headline-lg text-on-surface">
                  5 UE
                </span>
              </div>
              <p className="mt-2 font-body-md text-body-md text-on-surface-variant">
                {"INF301 à INF305 · Tronc commun L3"}
              </p>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg ambient-shadow overflow-hidden">
          <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface-container">
            <div className="relative flex-1 max-w-sm">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                search
              </span>
              <input className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-low text-on-surface placeholder:text-on-surface-variant/70 font-body-md text-body-md border border-transparent focus:border-primary focus:bg-surface-container-lowest focus:ring-0 transition-all" id="student-search" placeholder="Filtrer par nom ou matricule..." type="text" />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <button type="button" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-container-low text-on-surface border border-outline-variant/40 hover:bg-surface-container font-label-sm text-label-sm transition-all">
                  <span className="material-symbols-outlined text-[16px]">
                    view_column
                  </span>
                  <span>
                    Matières (3/5)
                  </span>
                  <span className="material-symbols-outlined text-[16px]">
                    expand_more
                  </span>
                </button>
                <div className="absolute right-0 top-full mt-2 w-56 rounded-2xl bg-surface-container-lowest ambient-shadow border border-outline-variant/40 p-2 z-20 space-y-1">
                  <div className="px-2.5 py-1 font-label-sm text-label-sm text-on-surface-variant">
                    Colonnes affichées
                  </div>
                  <label className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl hover:bg-surface-container-low cursor-pointer">
                    <input type="checkbox" checked className="rounded border-outline-variant text-primary focus:ring-primary/20" />
                    <span className="font-body-sm text-body-sm text-on-surface">
                      INF301 · Algo.
                    </span>
                  </label>
                  <label className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl hover:bg-surface-container-low cursor-pointer">
                    <input type="checkbox" checked className="rounded border-outline-variant text-primary focus:ring-primary/20" />
                    <span className="font-body-sm text-body-sm text-on-surface">
                      INF302 · BDD
                    </span>
                  </label>
                  <label className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl hover:bg-surface-container-low cursor-pointer">
                    <input type="checkbox" className="rounded border-outline-variant text-primary focus:ring-primary/20" />
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      INF303 · Génie Log.
                    </span>
                  </label>
                  <label className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl hover:bg-surface-container-low cursor-pointer">
                    <input type="checkbox" className="rounded border-outline-variant text-primary focus:ring-primary/20" />
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      INF304 · Réseaux
                    </span>
                  </label>
                  <label className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl hover:bg-surface-container-low cursor-pointer">
                    <input type="checkbox" checked className="rounded border-outline-variant text-primary focus:ring-primary/20" />
                    <span className="font-body-sm text-body-sm text-on-surface">
                      INF305 · Anglais
                    </span>
                  </label>
                </div>
              </div>
              <button className="filter-chip px-3.5 py-1.5 rounded-full bg-primary text-on-primary font-label-sm text-label-sm transition-all" type="button">
                {"Tous (6)"}
              </button>
              <button className="filter-chip px-3.5 py-1.5 rounded-full bg-surface-container-low text-on-surface-variant hover:text-on-surface font-label-sm text-label-sm transition-all" type="button">
                {"Moyenne ≥ 14"}
              </button>
              <button className="filter-chip px-3.5 py-1.5 rounded-full bg-surface-container-low text-on-surface-variant hover:text-on-surface font-label-sm text-label-sm transition-all" type="button">
                {"À suivre < 10"}
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low/60 text-on-surface-variant font-label-sm text-label-sm">
                  <th className="py-4 pl-6 pr-4 font-semibold">
                    Étudiant
                  </th>
                  <th className="py-4 px-3 text-center">
                    <div className="font-semibold text-on-surface">
                      INF301
                    </div>
                    <div className="text-on-surface-variant font-normal">
                      Algo.
                    </div>
                  </th>
                  <th className="py-4 px-3 text-center">
                    <div className="font-semibold text-on-surface">
                      INF302
                    </div>
                    <div className="text-on-surface-variant font-normal">
                      BDD
                    </div>
                  </th>
                  <th className="py-4 px-3 text-center hidden">
                    <div className="font-semibold text-on-surface">
                      INF303
                    </div>
                    <div className="text-on-surface-variant font-normal">
                      Génie Log.
                    </div>
                  </th>
                  <th className="py-4 px-3 text-center hidden">
                    <div className="font-semibold text-on-surface">
                      INF304
                    </div>
                    <div className="text-on-surface-variant font-normal">
                      Réseaux
                    </div>
                  </th>
                  <th className="py-4 px-3 text-center">
                    <div className="font-semibold text-on-surface">
                      INF305
                    </div>
                    <div className="text-on-surface-variant font-normal">
                      Anglais
                    </div>
                  </th>
                  <th className="py-4 pl-4 pr-6 text-right font-semibold text-on-surface">
                    Moyenne Examen
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container" id="grades-tbody">
                <tr className="student-row hover:bg-surface-container-low/40 transition-colors" data-id="20240118" data-name="camille laurent" data-avg="16.25">
                  <td className="py-4 pl-6 pr-4">
                    <div className="flex items-center gap-3">
                      <img className="w-10 h-10 rounded-full object-cover shrink-0" data-alt="Portrait universitaire lumineux d'une jeune étudiante française aux cheveux châtains attachés, expression concentrée et bienveillante, tenue décontractée chic, fond clair minimaliste." src="https://lh3.googleusercontent.com/aida-public/AB6AXuACdIX9P2VQHoKmcHTTH2byOqrbJgxOKapckVrC5UkcXlzyxxbo9f_dszuWjL0-E7WSV-ZifmNMWhJCK_l1AfULGzwBD6Cy6CtJsJyWWVlMb6aokvZsQxd6cktV2GEZ6r2qAeIpYs2YUrywiZyiBPgHtiGAmK0pyxQIi_LCu4scAKe9cjEfO1XKwXVndsseO-OS2GYHBVagwUeE3TobxNUZZ-PSRXtJZ6RbBMn94g4" />
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          Camille Laurent
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          MAT-20240118
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-3 text-center">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-tertiary-fixed/40 text-on-tertiary-fixed border-tertiary-fixed-dim" max="20" min="0" step="0.25" type="number" value="16.5" />
                  </td>
                  <td className="py-4 px-3 text-center">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-tertiary-fixed/40 text-on-tertiary-fixed border-tertiary-fixed-dim" max="20" min="0" step="0.25" type="number" value="15.0" />
                  </td>
                  <td className="py-4 px-3 text-center hidden">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-tertiary-fixed/40 text-on-tertiary-fixed border-tertiary-fixed-dim" max="20" min="0" step="0.25" type="number" value="17.25" />
                  </td>
                  <td className="py-4 px-3 text-center hidden">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-tertiary-fixed/40 text-on-tertiary-fixed border-tertiary-fixed-dim" max="20" min="0" step="0.25" type="number" value="14.5" />
                  </td>
                  <td className="py-4 px-3 text-center">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-tertiary-fixed/40 text-on-tertiary-fixed border-tertiary-fixed-dim" max="20" min="0" step="0.25" type="number" value="18.0" />
                  </td>
                  <td className="py-4 pl-4 pr-6 text-right">
                    <span className="row-avg inline-flex items-center px-3.5 py-1.5 rounded-full font-label-lg text-label-lg bg-primary-container text-on-primary">
                      16,25 / 20
                    </span>
                  </td>
                </tr>
                <tr className="student-row hover:bg-surface-container-low/40 transition-colors" data-id="20240142" data-name="lucas moreau" data-avg="13.75">
                  <td className="py-4 pl-6 pr-4">
                    <div className="flex items-center gap-3">
                      <img className="w-10 h-10 rounded-full object-cover shrink-0" data-alt="Portrait moderne d'un étudiant en informatique avec une barbe courte et un pull sobre, éclairage naturel doux sur fond blanc cassé, style éditorial contemporain." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAi6KRrsdDVh7CBOtP-seHNW_olP-znkghE1DiCckmLOOFZDMr6vwuwWbhXmB3ZxOYepmZ2cAGn3a6weCd36AO8H1jag-PSaPkasgXivXl78JHm6kphT3IgylLkadeoRVAl7PfzjLBzQ-IcUcX4fcjn1yzdGslG1XZjtmkbCzO9yDZuWTctCWxpcruVVcUE6X5JFk9CKo4ptnrBrwbV9P8YrdW5nIwAyez6YkfnTM0" />
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          Lucas Moreau
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          MAT-20240142
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-3 text-center">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-surface-container-low text-on-surface border-outline-variant/40" max="20" min="0" step="0.25" type="number" value="13.0" />
                  </td>
                  <td className="py-4 px-3 text-center">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-tertiary-fixed/40 text-on-tertiary-fixed border-tertiary-fixed-dim" max="20" min="0" step="0.25" type="number" value="14.5" />
                  </td>
                  <td className="py-4 px-3 text-center hidden">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-surface-container-low text-on-surface border-outline-variant/40" max="20" min="0" step="0.25" type="number" value="12.75" />
                  </td>
                  <td className="py-4 px-3 text-center hidden">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-tertiary-fixed/40 text-on-tertiary-fixed border-tertiary-fixed-dim" max="20" min="0" step="0.25" type="number" value="15.0" />
                  </td>
                  <td className="py-4 px-3 text-center">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-surface-container-low text-on-surface border-outline-variant/40" max="20" min="0" step="0.25" type="number" value="13.5" />
                  </td>
                  <td className="py-4 pl-4 pr-6 text-right">
                    <span className="row-avg inline-flex items-center px-3.5 py-1.5 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface">
                      13,75 / 20
                    </span>
                  </td>
                </tr>
                <tr className="student-row hover:bg-surface-container-low/40 transition-colors" data-id="20240165" data-name="ines benali" data-avg="16.70">
                  <td className="py-4 pl-6 pr-4">
                    <div className="flex items-center gap-3">
                      <img className="w-10 h-10 rounded-full object-cover shrink-0" data-alt="Portrait studio d'une étudiante souriante aux cheveux bouclés foncés, portant une chemise claire, atmosphère lumineuse et académique, palette neutre." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEzz0yMtcCY9KrjoBgaO_Th748YRr1PkWCfVh02AhcMQwqdb1SRo2DFHQ5gT2CvxVoLm2O9gCnQENEck_0NLc9z3v-Crw3tPX4OaSwWW154rAbbrpgvgD6CpFU8ko1trrU6K2E2JRIeKOTNsUUQTNp1CxBHx7071urbN5_7Av7OXuVj94PwAfFUDmjwUgqpfEus299swsz3C0nO6oEid4PeECbPxA3jsgo0shUyv4" />
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          Inès Benali
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          MAT-20240165
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-3 text-center">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-tertiary-fixed/40 text-on-tertiary-fixed border-tertiary-fixed-dim" max="20" min="0" step="0.25" type="number" value="18.0" />
                  </td>
                  <td className="py-4 px-3 text-center">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-tertiary-fixed/40 text-on-tertiary-fixed border-tertiary-fixed-dim" max="20" min="0" step="0.25" type="number" value="16.75" />
                  </td>
                  <td className="py-4 px-3 text-center hidden">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-tertiary-fixed/40 text-on-tertiary-fixed border-tertiary-fixed-dim" max="20" min="0" step="0.25" type="number" value="15.5" />
                  </td>
                  <td className="py-4 px-3 text-center hidden">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-tertiary-fixed/40 text-on-tertiary-fixed border-tertiary-fixed-dim" max="20" min="0" step="0.25" type="number" value="17.0" />
                  </td>
                  <td className="py-4 px-3 text-center">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-tertiary-fixed/40 text-on-tertiary-fixed border-tertiary-fixed-dim" max="20" min="0" step="0.25" type="number" value="16.25" />
                  </td>
                  <td className="py-4 pl-4 pr-6 text-right">
                    <span className="row-avg inline-flex items-center px-3.5 py-1.5 rounded-full font-label-lg text-label-lg bg-primary-container text-on-primary">
                      16,70 / 20
                    </span>
                  </td>
                </tr>
                <tr className="student-row hover:bg-surface-container-low/40 transition-colors" data-id="20240189" data-name="thomas dubois" data-avg="9.80">
                  <td className="py-4 pl-6 pr-4">
                    <div className="flex items-center gap-3">
                      <img className="w-10 h-10 rounded-full object-cover shrink-0" data-alt="Portrait d'un jeune étudiant aux cheveux blonds courts et lunettes rondes, regard attentif, veste en coton gris sur fond clair épuré." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCydO0_f6SiSaxLm-gnJN4t-4ndonaRvDpn0tRjc4fAhQq-oaEU-Kj6H6jO0tozpiDCMTtl1lZyyqma3T2Qpjhbwn87Q--Gq1uac1rsllT9pAfX5jExBRD0IHIoi389_AdocxbvEwGR_eI53WS2tS8uGQ2Y4u_r0yWELpzqBUWfAtAjrfdpSOX10KlmUI-HXOSGNbHgQnG2nPH6ltvcNBvncUKTcygj_csvXvJVggM" />
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          Thomas Dubois
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          MAT-20240189
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-3 text-center">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-error-container text-on-error-container border-error/40" max="20" min="0" step="0.25" type="number" value="9.5" />
                  </td>
                  <td className="py-4 px-3 text-center">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-error-container text-on-error-container border-error/40" max="20" min="0" step="0.25" type="number" value="8.75" />
                  </td>
                  <td className="py-4 px-3 text-center hidden">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-surface-container-low text-on-surface border-outline-variant/40" max="20" min="0" step="0.25" type="number" value="10.5" />
                  </td>
                  <td className="py-4 px-3 text-center hidden">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-error-container text-on-error-container border-error/40" max="20" min="0" step="0.25" type="number" value="9.0" />
                  </td>
                  <td className="py-4 px-3 text-center">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-surface-container-low text-on-surface border-outline-variant/40" max="20" min="0" step="0.25" type="number" value="11.25" />
                  </td>
                  <td className="py-4 pl-4 pr-6 text-right">
                    <span className="row-avg inline-flex items-center px-3.5 py-1.5 rounded-full font-label-lg text-label-lg bg-error-container text-on-error-container">
                      9,80 / 20
                    </span>
                  </td>
                </tr>
                <tr className="student-row hover:bg-surface-container-low/40 transition-colors" data-id="20240204" data-name="chloe petit" data-avg="13.30">
                  <td className="py-4 pl-6 pr-4">
                    <div className="flex items-center gap-3">
                      <img className="w-10 h-10 rounded-full object-cover shrink-0" data-alt="Portrait éditorial d'une étudiante aux cheveux mi-longs roux, expression confiante et chaleureuse, lumière douce du matin sur fond blanc minimaliste." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMf3_M9W5yxAIy1xN4nYToNOJdAqYjKwTplHBPv23zHEptA22b9FSwy63PPZoj_clEsGejJMkcPFzaor-IHP-zUbXmTgYrN5uCFAoDrCkuIdTYPFXXFjnuzHVzhJ70znQK6P2N1IWmKXc-DVu7KUlX6shLBs80wuvXxXeM3AD9JlagdwscyFZBP7XFkp3lAkVFP20eLdKDM1cCBauNp-pL8YSqSVGWGRN3J1qg3XE" />
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          Chloé Petit
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          MAT-20240204
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-3 text-center">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-surface-container-low text-on-surface border-outline-variant/40" max="20" min="0" step="0.25" type="number" value="12.5" />
                  </td>
                  <td className="py-4 px-3 text-center">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-surface-container-low text-on-surface border-outline-variant/40" max="20" min="0" step="0.25" type="number" value="13.25" />
                  </td>
                  <td className="py-4 px-3 text-center hidden">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-tertiary-fixed/40 text-on-tertiary-fixed border-tertiary-fixed-dim" max="20" min="0" step="0.25" type="number" value="14.0" />
                  </td>
                  <td className="py-4 px-3 text-center hidden">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-surface-container-low text-on-surface border-outline-variant/40" max="20" min="0" step="0.25" type="number" value="11.5" />
                  </td>
                  <td className="py-4 px-3 text-center">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-tertiary-fixed/40 text-on-tertiary-fixed border-tertiary-fixed-dim" max="20" min="0" step="0.25" type="number" value="15.25" />
                  </td>
                  <td className="py-4 pl-4 pr-6 text-right">
                    <span className="row-avg inline-flex items-center px-3.5 py-1.5 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface">
                      13,30 / 20
                    </span>
                  </td>
                </tr>
                <tr className="student-row hover:bg-surface-container-low/40 transition-colors" data-id="20240231" data-name="maxime rousseau" data-avg="12.10">
                  <td className="py-4 pl-6 pr-4">
                    <div className="flex items-center gap-3">
                      <img className="w-10 h-10 rounded-full object-cover shrink-0" data-alt="Portrait d'un étudiant universitaire souriant, cheveux bruns courts, portant un t-shirt noir sous une surchemise beige, éclairage doux sur fond clair." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA40JrNIzT9Xv77_jh9OXbS0mP4mdtqm_j-YJMNlbMYhlZYVGMBsdOB4Pd2sJXZvWScyQqKr_Ion2LWFaShpuL1GOrIAvPSCizEkZcSw16uZjPcTWtilCd4dWtANh5CIWUB-yViWX2tcgXdNmCqtqhGI6tZJAwDRd8n_soEIvUHFi8sKihieTnT5_DplR9xZwimnNCaogx5zuZJV7u3tBeMcTTJjsrluwqlRgz5Ad0" />
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          Maxime Rousseau
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          MAT-20240231
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-3 text-center">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-surface-container-low text-on-surface border-outline-variant/40" max="20" min="0" step="0.25" type="number" value="11.0" />
                  </td>
                  <td className="py-4 px-3 text-center">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-surface-container-low text-on-surface border-outline-variant/40" max="20" min="0" step="0.25" type="number" value="12.5" />
                  </td>
                  <td className="py-4 px-3 text-center hidden">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-surface-container-low text-on-surface border-outline-variant/40" max="20" min="0" step="0.25" type="number" value="10.75" />
                  </td>
                  <td className="py-4 px-3 text-center hidden">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-surface-container-low text-on-surface border-outline-variant/40" max="20" min="0" step="0.25" type="number" value="13.0" />
                  </td>
                  <td className="py-4 px-3 text-center">
                    <input className="grade-input w-20 text-center py-2 rounded-xl font-label-lg text-label-lg border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all bg-surface-container-low text-on-surface border-outline-variant/40" max="20" min="0" step="0.25" type="number" value="13.25" />
                  </td>
                  <td className="py-4 pl-4 pr-6 text-right">
                    <span className="row-avg inline-flex items-center px-3.5 py-1.5 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface">
                      12,10 / 20
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
    <div className="fixed bottom-6 right-6 z-50 hidden items-center gap-3 px-5 py-3.5 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg shadow-lg transition-all duration-300" id="toast">
      <span className="material-symbols-outlined text-tertiary-fixed-dim text-[20px]">
        check_circle
      </span>
      <span id="toast-message"></span>
    </div>
    </div>
  );
}
