/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_mes_cours_supports_etu_03/code.html — ne pas éditer à la main. */
export default function MesCoursSupportsEtu03Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <a className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight transition-all duration-200 hover:scale-105" href="#" title="UniPortail">
        {"U"}
      </a>
      <nav aria-label="Navigation principale" className="flex flex-col items-center gap-6">
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
          <span className="material-symbols-outlined">
            dashboard
          </span>
        </a>
        <a aria-current="page" className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest ambient-shadow text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Étudiants">
          <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
            school
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Emploi du temps">
          <span className="material-symbols-outlined">
            calendar_month
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Notes & Examens">
          <span className="material-symbols-outlined">
            grading
          </span>
        </a>
      </nav>
      <div className="flex flex-col items-center gap-4">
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
      <header className="w-full bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-6 flex-1 max-w-2xl">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="relative flex-1 max-w-md">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                search
              </span>
              <input className="w-full pl-11 pr-4 py-2.5 rounded-full bg-surface-container-lowest text-body-md text-on-surface placeholder:text-on-surface-variant/70 border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 ambient-shadow" id="global-search" placeholder="Rechercher un cours, un support, un enseignant..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 ambient-shadow" title="Notifications" type="button">
              <span className="material-symbols-outlined text-[20px]">
                notifications
              </span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 ambient-shadow" title="Aide" type="button">
              <span className="material-symbols-outlined text-[20px]">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2 pr-4 py-1.5 rounded-full bg-surface-container-lowest ambient-shadow">
              <img className="w-9 h-9 rounded-full object-cover bg-surface-container" data-alt="Portrait éditorial lumineux et contemporain d'une étudiante universitaire souriante en informatique, Camille Dupont, portant une tenue décontractée chic, fond clair minimaliste #F8F9FA, lumière naturelle douce, esthétique moderne et chaleureuse." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCivTT_NyKwi4KAZQszsQhjtbVU3MyM41Ap2AX7bACVBN9g9WbTnGJsNKZ9AI4j83SzUe7Q6xlv_xUpMtcp2Hg02VpHjSTNAMDoRIJQm_DKuUwoE82XJxizwFYaOODBO02NNhYJilaz-Ib_s5-wOOJtgyQFpAQp0mNg7GUOslPn24ffprOAOrQL--o90Tb6lukimfq_tTbfBfdbLbGkuObfYwhszzepNagioevwOVY" />
              <div className="hidden sm:flex flex-col">
                <span className="font-label-lg text-label-lg text-on-surface leading-tight">
                  Camille Dupont
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant leading-tight">
                  L3 Informatique • N° 22401842
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-8 pb-16 pt-4 space-y-8">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-tertiary-fixed/60 text-on-tertiary-fixed font-label-sm text-label-sm">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              <span>
                Espace Étudiant • Semestre 2
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface">
              Mes cours & Supports
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              {"Consultez vos unités d'enseignement inscrites, suivez l'avancement des programmes et téléchargez les supports pédagogiques."}
            </p>
          </div>
          <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-surface-container-lowest ambient-shadow self-start lg:self-auto">
            <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
              calendar_today
            </span>
            <span className="font-label-lg text-label-lg text-on-surface">
              Semestre 2 • 2024–2025
            </span>
          </div>
        </section>
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-lg bg-primary-container text-on-primary p-7 flex flex-col justify-between min-h-[168px] relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-primary/80">
                UE inscrites
              </span>
              <div className="w-10 h-10 rounded-full bg-on-primary/10 flex items-center justify-center text-tertiary-fixed-dim">
                <span className="material-symbols-outlined">
                  menu_book
                </span>
              </div>
            </div>
            <div className="mt-4">
              <div className="font-headline-lg text-headline-lg text-on-primary">
                6 matières
              </div>
              <p className="font-body-md text-body-md text-tertiary-fixed-dim mt-1">
                30 crédits ECTS
              </p>
            </div>
          </div>
          <div className="rounded-lg bg-secondary-container text-on-primary p-7 flex flex-col justify-between min-h-[168px] relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-primary/90">
                Supports disponibles
              </span>
              <div className="w-10 h-10 rounded-full bg-on-primary/15 flex items-center justify-center text-on-primary">
                <span className="material-symbols-outlined">
                  folder_open
                </span>
              </div>
            </div>
            <div className="mt-4">
              <div className="font-headline-lg text-headline-lg text-on-primary">
                38 fichiers
              </div>
              <p className="font-body-md text-body-md text-on-primary/90 mt-1">
                +5 ajoutés cette semaine
              </p>
            </div>
          </div>
          <div className="rounded-lg bg-surface-container-lowest text-on-surface p-7 flex flex-col justify-between min-h-[168px] ambient-shadow">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Progression globale
              </span>
              <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">
                  trending_up
                </span>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="font-headline-lg text-headline-lg text-on-surface">
                  68 %
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Moyenne semestre
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-surface-container overflow-hidden">
                <div className="h-full rounded-full bg-primary transition-all duration-500" style={{"width": "68%"}}></div>
              </div>
            </div>
          </div>
        </section>
        <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5" id="filter-pills">
            <button className="filter-pill px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-primary text-on-primary transition-all duration-200" data-filter="all" type="button">
              {"Toutes (6)"}
            </button>
            <button className="filter-pill px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low ambient-shadow transition-all duration-200" data-filter="CM" type="button">
              {"CM"}
            </button>
            <button className="filter-pill px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low ambient-shadow transition-all duration-200" data-filter="TD" type="button">
              {"TD"}
            </button>
            <button className="filter-pill px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low ambient-shadow transition-all duration-200" data-filter="TP" type="button">
              {"TP"}
            </button>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-lowest ambient-shadow">
              <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
                sort
              </span>
              <select aria-label="Trier les cours" className="bg-transparent border-none text-label-lg font-label-lg text-on-surface focus:ring-0 py-0 pr-6 cursor-pointer">
                <option value="recent">
                  Trier par : Récents
                </option>
                <option value="progress">
                  Avancement
                </option>
                <option value="alpha">
                  Ordre alphabétique
                </option>
              </select>
            </div>
          </div>
        </section>
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6" id="courses-grid">
          <article className="course-card rounded-lg bg-surface-container-lowest p-7 ambient-shadow ambient-shadow-hover transition-all duration-200 flex flex-col justify-between gap-6" data-types="CM,TD,TP">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    UE INF-301 • Prof. Claire Moreau
                  </span>
                  <h2 className="font-headline-md text-headline-md text-on-surface">
                    Algorithmique Avancée
                  </h2>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-tertiary-fixed/50 text-on-tertiary-fixed flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined">
                    hub
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                  CM
                </span>
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                  TD
                </span>
                <span className="px-3 py-1 rounded-full bg-secondary-fixed/60 text-on-secondary-fixed font-label-sm text-label-sm">
                  TP
                </span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between font-label-sm text-label-sm">
                  <span className="text-on-surface-variant">
                    Avancement du programme
                  </span>
                  <span className="text-on-surface font-semibold">
                    75%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                  <div className="h-full rounded-full bg-primary" style={{"width": "75%"}}></div>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2 text-on-surface-variant font-body-md text-body-md">
                  <span className="material-symbols-outlined text-[18px]">
                    description
                  </span>
                  <span>
                    10 supports publiés
                  </span>
                </div>
                <button className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 inline-flex items-center gap-2" type="button">
                  <span>
                    Accéder aux supports
                  </span>
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </article>
          <article className="course-card rounded-lg bg-surface-container-lowest p-7 ambient-shadow ambient-shadow-hover transition-all duration-200 flex flex-col justify-between gap-6" data-types="CM,TD">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    UE INF-302 • Prof. Marc Laurent
                  </span>
                  <h2 className="font-headline-md text-headline-md text-on-surface">
                    Architecture des Systèmes
                  </h2>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-surface-container-low text-on-surface flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined">
                    memory
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                  CM
                </span>
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                  TD
                </span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between font-label-sm text-label-sm">
                  <span className="text-on-surface-variant">
                    Avancement du programme
                  </span>
                  <span className="text-on-surface font-semibold">
                    60%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                  <div className="h-full rounded-full bg-primary" style={{"width": "60%"}}></div>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2 text-on-surface-variant font-body-md text-body-md">
                  <span className="material-symbols-outlined text-[18px]">
                    description
                  </span>
                  <span>
                    8 supports publiés
                  </span>
                </div>
                <button className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 inline-flex items-center gap-2" type="button">
                  <span>
                    Accéder aux supports
                  </span>
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </article>
          <article className="course-card rounded-lg bg-surface-container-lowest p-7 ambient-shadow ambient-shadow-hover transition-all duration-200 flex flex-col justify-between gap-6" data-types="CM,TD">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    UE INF-304 • Prof. Jean-Luc Petit
                  </span>
                  <h2 className="font-headline-md text-headline-md text-on-surface">
                    Bases de Données Relationnelles
                  </h2>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-secondary-fixed/50 text-on-secondary-fixed flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined">
                    database
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                  CM
                </span>
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                  TD
                </span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between font-label-sm text-label-sm">
                  <span className="text-on-surface-variant">
                    Avancement du programme
                  </span>
                  <span className="text-on-surface font-semibold">
                    80%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                  <div className="h-full rounded-full bg-primary" style={{"width": "80%"}}></div>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2 text-on-surface-variant font-body-md text-body-md">
                  <span className="material-symbols-outlined text-[18px]">
                    description
                  </span>
                  <span>
                    7 supports publiés
                  </span>
                </div>
                <button className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 inline-flex items-center gap-2" type="button">
                  <span>
                    Accéder aux supports
                  </span>
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </article>
          <article className="course-card rounded-lg bg-surface-container-lowest p-7 ambient-shadow ambient-shadow-hover transition-all duration-200 flex flex-col justify-between gap-6" data-types="CM,TD">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    UE INF-305 • Prof. Sophie Bernard
                  </span>
                  <h2 className="font-headline-md text-headline-md text-on-surface">
                    Réseaux & Protocoles
                  </h2>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-tertiary-fixed/50 text-on-tertiary-fixed flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined">
                    lan
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                  CM
                </span>
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                  TD
                </span>
              </div>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between font-label-sm text-label-sm">
                  <span className="text-on-surface-variant">
                    Avancement du programme
                  </span>
                  <span className="text-on-surface font-semibold">
                    55%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                  <div className="h-full rounded-full bg-primary" style={{"width": "55%"}}></div>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2 text-on-surface-variant font-body-md text-body-md">
                  <span className="material-symbols-outlined text-[18px]">
                    description
                  </span>
                  <span>
                    6 supports publiés
                  </span>
                </div>
                <button className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 inline-flex items-center gap-2" type="button">
                  <span>
                    Accéder aux supports
                  </span>
                  <span className="material-symbols-outlined text-[18px]">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </article>
        </section>
        <section className="rounded-lg bg-surface-container-lowest p-7 ambient-shadow space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Derniers supports pédagogiques ajoutés
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                Accès rapide aux ressources récemment mises en ligne par vos enseignants.
              </p>
            </div>
            <a className="font-label-lg text-label-lg text-on-surface hover:text-secondary transition-colors inline-flex items-center gap-1" href="#">
              <span>
                Tout voir
              </span>
              <span className="material-symbols-outlined text-[18px]">
                chevron_right
              </span>
            </a>
          </div>
          <div className="divide-y divide-surface-container">
            <div className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-surface-container-low/50 px-3 -mx-3 rounded-2xl transition-colors">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-error-container/50 text-on-error-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined">
                    picture_as_pdf
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="font-title-md text-title-md text-on-surface truncate">
                    CM4_Graphes_et_Plus_Courts_Chemins.pdf
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    UE INF-301 • Algorithmique Avancée • Prof. Claire Moreau
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between md:justify-end gap-6 shrink-0">
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Aujourd'hui, 09:15
                </span>
                <button className="px-4 py-2 rounded-full bg-surface-container-low hover:bg-primary hover:text-on-primary text-on-surface font-label-lg text-label-lg transition-all duration-200 inline-flex items-center gap-2" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    download
                  </span>
                  <span>
                    Télécharger
                  </span>
                </button>
              </div>
            </div>
            <div className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-surface-container-low/50 px-3 -mx-3 rounded-2xl transition-colors">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-tertiary-fixed/50 text-on-tertiary-fixed flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined">
                    folder_zip
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="font-title-md text-title-md text-on-surface truncate">
                    TP2_Pipeline_RISCV_Simulateur.zip
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    UE INF-302 • Architecture des Systèmes • Prof. Marc Laurent
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between md:justify-end gap-6 shrink-0">
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Hier, 17:40
                </span>
                <button className="px-4 py-2 rounded-full bg-surface-container-low hover:bg-primary hover:text-on-primary text-on-surface font-label-lg text-label-lg transition-all duration-200 inline-flex items-center gap-2" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    download
                  </span>
                  <span>
                    Télécharger
                  </span>
                </button>
              </div>
            </div>
            <div className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-surface-container-low/50 px-3 -mx-3 rounded-2xl transition-colors">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-error-container/50 text-on-error-container flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined">
                    picture_as_pdf
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="font-title-md text-title-md text-on-surface truncate">
                    TD5_Normalisation_BCNF_Corriges.pdf
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    UE INF-304 • Bases de Données Relationnelles • Prof. Jean-Luc Petit
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between md:justify-end gap-6 shrink-0">
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  12 mars 2025
                </span>
                <button className="px-4 py-2 rounded-full bg-surface-container-low hover:bg-primary hover:text-on-primary text-on-surface font-label-lg text-label-lg transition-all duration-200 inline-flex items-center gap-2" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    download
                  </span>
                  <span>
                    Télécharger
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
    </div>
  );
}
