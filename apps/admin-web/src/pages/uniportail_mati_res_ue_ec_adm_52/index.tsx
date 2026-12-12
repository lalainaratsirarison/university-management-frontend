/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_mati_res_ue_ec_adm_52/code.html — ne pas éditer à la main. */
export default function MatiResUeEcAdm52Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-2">
        <a className="w-11 h-11 rounded-2xl bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight transition-all duration-200 hover:scale-105" href="#" title="UniPortail · Administration">
          {"U"}
        </a>
      </div>
      <nav aria-label="Navigation principale" className="flex flex-col items-center gap-6">
        <a className="group relative flex items-center justify-center w-12 h-12 rounded-2xl text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
          <span className="material-symbols-outlined">
            dashboard
          </span>
        </a>
        <a className="group relative flex items-center justify-center w-12 h-12 rounded-2xl text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Étudiants">
          <span className="material-symbols-outlined">
            school
          </span>
        </a>
        <a className="group relative flex items-center justify-center w-12 h-12 rounded-2xl text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Emploi du temps">
          <span className="material-symbols-outlined">
            calendar_month
          </span>
        </a>
        <a aria-current="page" className="group relative flex items-center justify-center w-12 h-12 rounded-2xl bg-surface-container-lowest text-primary dark:text-inverse-primary font-bold ambient-shadow transition-all duration-200" href="#" title="Notes & Examens">
          <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
            grading
          </span>
        </a>
      </nav>
      <div className="flex flex-col items-center gap-4">
        <a className="flex items-center justify-center w-11 h-11 rounded-2xl text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined">
            settings
          </span>
        </a>
        <a className="flex items-center justify-center w-11 h-11 rounded-2xl text-on-surface-variant dark:text-surface-variant hover:text-error hover:bg-error-container/40 transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2 flex items-center justify-around ambient-shadow">
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau de bord
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi du temps
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-primary font-bold" href="#">
        <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes & Examens
        </span>
      </a>
    </nav>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-6 flex-1">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-extrabold tracking-tight">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center gap-2 bg-surface-container-lowest px-4 py-2 rounded-full w-full max-w-xs ambient-shadow">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                search
              </span>
              <input className="bg-transparent border-none focus:ring-0 p-0 w-full font-body-sm text-body-sm text-on-surface placeholder:text-on-surface-variant/70" id="top-quick-search" placeholder="Recherche rapide..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="relative w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 ambient-shadow" type="button">
              <span className="material-symbols-outlined text-[20px]">
                notifications
              </span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 ambient-shadow" type="button">
              <span className="material-symbols-outlined text-[20px]">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img className="w-10 h-10 rounded-full object-cover ring-2 ring-surface-container-lowest ambient-shadow" data-alt="Portrait éditorial lumineux du Doyen de l'université, homme d'une cinquantaine d'années portant des lunettes fines et une veste sombre élégante sur un fond clair minimaliste gris perle, éclairage doux de studio, esthétique campus moderne et raffinée." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBawBoSmHV_U9wGl7t1vktqcQDy501lb0r4Zww_7cQf3sK3w3I3VWiNDa4aaNJxIBiqBCNBaVfxqUfrHxPBFRalFiOQazS4Cg7byxr3sM3ZhfM2xbDcQLmFuMJDuMnofrqIUNUwL6uy4azrnnaWt5nGBts50DicFDrCyqZ4eufoSEAEmSqXQuO0AFzXo9Mkbsd3iXwaKalhK9JDLfhkL8qOlOMxVvywikMJha6L7VI" />
              <div className="hidden lg:flex flex-col text-left">
                <span className="font-label-lg text-label-lg text-on-surface leading-tight">
                  Pr. M. Laurent
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Administration
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 space-y-8">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              <span>
                ADM-52 · Enseignants & enseignements
              </span>
            </div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
              {"Matières, UE & Éléments Constitutifs"}
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
              {"Structurez la maquette pédagogique, pilotez les volumes horaires CM/TD/TP et équilibrez les crédits ECTS par formation."}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary transition-all duration-200 ambient-shadow" id="open-create-modal" type="button">
              <span className="material-symbols-outlined text-[20px]">
                add
              </span>
              <span>
                + Nouvelle UE / Matière
              </span>
            </button>
          </div>
        </section>
        <section aria-label="Indicateurs clés" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-lg bg-primary-container text-on-primary p-6 flex flex-col justify-between min-h-[152px] relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-primary-container">
                Total UE
              </span>
              <div className="w-10 h-10 rounded-2xl bg-tertiary-container flex items-center justify-center text-tertiary-fixed-dim">
                <span className="material-symbols-outlined">
                  account_tree
                </span>
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="font-headline-lg text-headline-lg text-on-primary">
                24
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-tertiary-container text-tertiary-fixed-dim font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-[14px]">
                  check_circle
                </span>
                {"Actives"}
              </span>
            </div>
          </div>
          <div className="rounded-lg bg-secondary-container text-on-secondary-fixed p-6 flex flex-col justify-between min-h-[152px]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-secondary-fixed-variant">
                Matières / EC
              </span>
              <div className="w-10 h-10 rounded-2xl bg-surface-container-lowest/30 flex items-center justify-center text-on-secondary-fixed">
                <span className="material-symbols-outlined">
                  menu_book
                </span>
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="font-headline-lg text-headline-lg text-on-secondary-fixed">
                68
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-lowest/40 text-on-secondary-fixed font-label-sm text-label-sm">
                {"+4 ce semestre"}
              </span>
            </div>
          </div>
          <div className="rounded-lg bg-surface-container-lowest text-on-surface p-6 flex flex-col justify-between min-h-[152px] ambient-shadow">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Crédits ECTS cumulés
              </span>
              <div className="w-10 h-10 rounded-2xl bg-surface-container-low flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined">
                  workspace_premium
                </span>
              </div>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="font-headline-lg text-headline-lg text-on-surface">
                360
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                {"Licence · 6 semestres"}
              </span>
            </div>
          </div>
        </section>
        <section className="rounded-lg bg-surface-container-lowest p-4 md:p-5 ambient-shadow">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-5 relative">
              <span className="material-symbols-outlined text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px]">
                search
              </span>
              <input className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-surface-container-low border-none focus:ring-2 focus:ring-primary font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant" id="filter-search" placeholder="Rechercher par code ou intitulé (ex: UE51, INF301)..." type="text" />
            </div>
            <div className="md:col-span-3">
              <label className="sr-only" htmlFor="filter-formation">
                Formation
              </label>
              <select className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border-none focus:ring-2 focus:ring-primary font-body-md text-body-md text-on-surface" id="filter-formation">
                <option selected value="Licence Informatique">
                  Formation : Licence Informatique
                </option>
                <option value="Master Data Science">
                  Formation : Master Data Science
                </option>
                <option value="Licence Mathématiques">
                  Formation : Licence Mathématiques
                </option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="sr-only" htmlFor="filter-niveau">
                Niveau
              </label>
              <select className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border-none focus:ring-2 focus:ring-primary font-body-md text-body-md text-on-surface" id="filter-niveau">
                <option selected value="all">
                  Niveau : Tous
                </option>
                <option value="L1">
                  Niveau : L1
                </option>
                <option value="L2">
                  Niveau : L2
                </option>
                <option value="L3">
                  Niveau : L3
                </option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="sr-only" htmlFor="filter-semestre">
                Semestre
              </label>
              <select className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border-none focus:ring-2 focus:ring-primary font-body-md text-body-md text-on-surface" id="filter-semestre">
                <option selected value="all">
                  Semestre : Tous
                </option>
                <option value="S5">
                  Semestre 5
                </option>
                <option value="S6">
                  Semestre 6
                </option>
              </select>
            </div>
          </div>
        </section>
        <section aria-label="Arborescence des Unités d'Enseignement" className="space-y-4" id="ue-tree-container">
          <article className="ue-card rounded-lg bg-surface-container-lowest ambient-shadow overflow-hidden transition-all duration-200" data-niveau="L3" data-search="UE51 Fondamentaux Algorithmiques Données INF301 Algorithmique avancée INF302 Bases de données" data-semestre="S5">
            <button aria-expanded="true" className="ue-toggle w-full px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left hover:bg-surface-container-low/60 transition-colors" type="button">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-10 h-10 rounded-2xl bg-primary-container text-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]">
                    folder_open
                  </span>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      UE51
                    </span>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">
                      Fondamentaux Algorithmiques & Données
                    </h2>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    {"Licence Informatique · L3 · Semestre 5 · 2 Éléments Constitutifs"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 self-end sm:self-center">
                <span className="px-3.5 py-1.5 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg">
                  {"12 ECTS"}
                </span>
                <span className="material-symbols-outlined text-on-surface-variant transition-transform duration-200 rotate-180 chevron-icon">
                  expand_more
                </span>
              </div>
            </button>
            <div className="ue-panel px-6 pb-6 pt-2 space-y-3">
              <div className="ec-row rounded-2xl bg-surface-container-low p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-surface-container transition-colors">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-9 h-9 rounded-xl bg-surface-container-lowest text-on-surface flex items-center justify-center font-label-sm text-label-sm shrink-0 ambient-shadow">
                    {"EC"}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-label-lg text-label-lg text-secondary">
                        INF301
                      </span>
                      <span className="font-title-md text-title-md text-on-surface">
                        Algorithmique avancée
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 font-body-sm text-body-sm text-on-surface-variant">
                      <span className="inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[15px]">
                          workspace_premium
                        </span>
                        {"6 ECTS"}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[15px]">
                          calculate
                        </span>
                        {"Coef. 3"}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[15px]">
                          schedule
                        </span>
                        {"24h CM · 24h TD · 18h TP"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 self-end lg:self-center">
                  <button className="action-btn px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm hover:bg-primary-container hover:text-on-primary transition-all ambient-shadow" data-action="Modifier" data-target="INF301 · Algorithmique avancée" type="button">
                    {"Modifier"}
                  </button>
                  <button className="action-btn px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface-variant font-label-sm text-label-sm hover:text-on-surface transition-all ambient-shadow" data-action="Détails" data-target="INF301 · Algorithmique avancée" type="button">
                    {"Détails"}
                  </button>
                </div>
              </div>
              <div className="ec-row rounded-2xl bg-surface-container-low p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-surface-container transition-colors">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-9 h-9 rounded-xl bg-surface-container-lowest text-on-surface flex items-center justify-center font-label-sm text-label-sm shrink-0 ambient-shadow">
                    {"EC"}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-label-lg text-label-lg text-secondary">
                        INF302
                      </span>
                      <span className="font-title-md text-title-md text-on-surface">
                        Bases de données
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 font-body-sm text-body-sm text-on-surface-variant">
                      <span className="inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[15px]">
                          workspace_premium
                        </span>
                        {"6 ECTS"}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[15px]">
                          calculate
                        </span>
                        {"Coef. 3"}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[15px]">
                          schedule
                        </span>
                        {"20h CM · 18h TD · 24h TP"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 self-end lg:self-center">
                  <button className="action-btn px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm hover:bg-primary-container hover:text-on-primary transition-all ambient-shadow" data-action="Modifier" data-target="INF302 · Bases de données" type="button">
                    {"Modifier"}
                  </button>
                  <button className="action-btn px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface-variant font-label-sm text-label-sm hover:text-on-surface transition-all ambient-shadow" data-action="Détails" data-target="INF302 · Bases de données" type="button">
                    {"Détails"}
                  </button>
                </div>
              </div>
            </div>
          </article>
          <article className="ue-card rounded-lg bg-surface-container-lowest ambient-shadow overflow-hidden transition-all duration-200" data-niveau="L3" data-search="UE52 Systèmes Réseaux Architecture INF303 Systèmes d'exploitation INF304 Réseaux informatiques" data-semestre="S5">
            <button aria-expanded="false" className="ue-toggle w-full px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left hover:bg-surface-container-low/60 transition-colors" type="button">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-10 h-10 rounded-2xl bg-secondary-fixed text-on-secondary-fixed-variant flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]">
                    folder
                  </span>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
                      UE52
                    </span>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">
                      Systèmes, Réseaux & Architecture
                    </h2>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    {"Licence Informatique · L3 · Semestre 5 · 2 Éléments Constitutifs"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 self-end sm:self-center">
                <span className="px-3.5 py-1.5 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg">
                  {"10 ECTS"}
                </span>
                <span className="material-symbols-outlined text-on-surface-variant transition-transform duration-200 chevron-icon">
                  expand_more
                </span>
              </div>
            </button>
            <div className="ue-panel hidden px-6 pb-6 pt-2 space-y-3">
              <div className="ec-row rounded-2xl bg-surface-container-low p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-surface-container transition-colors">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-9 h-9 rounded-xl bg-surface-container-lowest text-on-surface flex items-center justify-center font-label-sm text-label-sm shrink-0 ambient-shadow">
                    {"EC"}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-label-lg text-label-lg text-secondary">
                        INF303
                      </span>
                      <span className="font-title-md text-title-md text-on-surface">
                        Systèmes d'exploitation
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 font-body-sm text-body-sm text-on-surface-variant">
                      <span className="inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[15px]">
                          workspace_premium
                        </span>
                        {"5 ECTS"}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[15px]">
                          calculate
                        </span>
                        {"Coef. 2.5"}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[15px]">
                          schedule
                        </span>
                        {"18h CM · 16h TD · 20h TP"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 self-end lg:self-center">
                  <button className="action-btn px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm hover:bg-primary-container hover:text-on-primary transition-all ambient-shadow" data-action="Modifier" data-target="INF303 · Systèmes d'exploitation" type="button">
                    {"Modifier"}
                  </button>
                  <button className="action-btn px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface-variant font-label-sm text-label-sm hover:text-on-surface transition-all ambient-shadow" data-action="Détails" data-target="INF303 · Systèmes d'exploitation" type="button">
                    {"Détails"}
                  </button>
                </div>
              </div>
              <div className="ec-row rounded-2xl bg-surface-container-low p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-surface-container transition-colors">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-9 h-9 rounded-xl bg-surface-container-lowest text-on-surface flex items-center justify-center font-label-sm text-label-sm shrink-0 ambient-shadow">
                    {"EC"}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-label-lg text-label-lg text-secondary">
                        INF304
                      </span>
                      <span className="font-title-md text-title-md text-on-surface">
                        Réseaux informatiques
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 font-body-sm text-body-sm text-on-surface-variant">
                      <span className="inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[15px]">
                          workspace_premium
                        </span>
                        {"5 ECTS"}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[15px]">
                          calculate
                        </span>
                        {"Coef. 2.5"}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[15px]">
                          schedule
                        </span>
                        {"18h CM · 14h TD · 22h TP"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 self-end lg:self-center">
                  <button className="action-btn px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm hover:bg-primary-container hover:text-on-primary transition-all ambient-shadow" data-action="Modifier" data-target="INF304 · Réseaux informatiques" type="button">
                    {"Modifier"}
                  </button>
                  <button className="action-btn px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface-variant font-label-sm text-label-sm hover:text-on-surface transition-all ambient-shadow" data-action="Détails" data-target="INF304 · Réseaux informatiques" type="button">
                    {"Détails"}
                  </button>
                </div>
              </div>
            </div>
          </article>
          <article className="ue-card rounded-lg bg-surface-container-lowest ambient-shadow overflow-hidden transition-all duration-200" data-niveau="L3" data-search="UE61 Génie Logiciel Projet Web INF305 Génie logiciel INF306 Développement Web" data-semestre="S6">
            <button aria-expanded="false" className="ue-toggle w-full px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-left hover:bg-surface-container-low/60 transition-colors" type="button">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-10 h-10 rounded-2xl bg-surface-container-low text-on-surface flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]">
                    folder
                  </span>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      UE61
                    </span>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">
                      Génie Logiciel & Projet Web
                    </h2>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    {"Licence Informatique · L3 · Semestre 6 · 2 Éléments Constitutifs"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 self-end sm:self-center">
                <span className="px-3.5 py-1.5 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg">
                  {"8 ECTS"}
                </span>
                <span className="material-symbols-outlined text-on-surface-variant transition-transform duration-200 chevron-icon">
                  expand_more
                </span>
              </div>
            </button>
            <div className="ue-panel hidden px-6 pb-6 pt-2 space-y-3">
              <div className="ec-row rounded-2xl bg-surface-container-low p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-surface-container transition-colors">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-9 h-9 rounded-xl bg-surface-container-lowest text-on-surface flex items-center justify-center font-label-sm text-label-sm shrink-0 ambient-shadow">
                    {"EC"}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-label-lg text-label-lg text-secondary">
                        INF305
                      </span>
                      <span className="font-title-md text-title-md text-on-surface">
                        Génie logiciel & UML
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 font-body-sm text-body-sm text-on-surface-variant">
                      <span className="inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[15px]">
                          workspace_premium
                        </span>
                        {"4 ECTS"}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[15px]">
                          calculate
                        </span>
                        {"Coef. 2"}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="material-symbols-outlined text-[15px]">
                          schedule
                        </span>
                        {"16h CM · 16h TD · 12h TP"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 self-end lg:self-center">
                  <button className="action-btn px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm hover:bg-primary-container hover:text-on-primary transition-all ambient-shadow" data-action="Modifier" data-target="INF305 · Génie logiciel & UML" type="button">
                    {"Modifier"}
                  </button>
                  <button className="action-btn px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface-variant font-label-sm text-label-sm hover:text-on-surface transition-all ambient-shadow" data-action="Détails" data-target="INF305 · Génie logiciel & UML" type="button">
                    {"Détails"}
                  </button>
                </div>
              </div>
            </div>
          </article>
        </section>
      </main>
    </div>
    <div className="fixed bottom-20 md:bottom-6 right-6 z-50 hidden items-center gap-3 px-5 py-3.5 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg ambient-shadow" id="toast">
      <span className="material-symbols-outlined text-tertiary-fixed-dim text-[20px]">
        info
      </span>
      <span id="toast-message">
        Action effectuée
      </span>
    </div>
    </div>
  );
}
