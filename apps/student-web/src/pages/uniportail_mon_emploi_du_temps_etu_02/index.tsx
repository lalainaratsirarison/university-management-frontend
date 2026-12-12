/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_mon_emploi_du_temps_etu_02/code.html — ne pas éditer à la main. */
export default function MonEmploiDuTempsEtu02Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-8">
        <a className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight" href="#" title="UniPortail">
          {"U"}
        </a>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4">
          <a className="group relative flex items-center justify-center w-12 h-12 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined">
              dashboard
            </span>
            <span className="sr-only">
              Tableau de bord
            </span>
          </a>
          <a className="group relative flex items-center justify-center w-12 h-12 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Étudiants">
            <span className="material-symbols-outlined">
              school
            </span>
            <span className="sr-only">
              Étudiants
            </span>
          </a>
          <a aria-current="page" className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-primary text-on-primary dark:text-inverse-primary font-bold transition-all duration-200 ambient-shadow" href="#" title="Emploi du temps">
            <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
              calendar_month
            </span>
            <span className="sr-only">
              Emploi du temps
            </span>
          </a>
          <a className="group relative flex items-center justify-center w-12 h-12 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined">
              grading
            </span>
            <span className="sr-only">
              Notes & Examens
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-4">
        <a className="flex items-center justify-center w-12 h-12 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined">
            settings
          </span>
          <span className="sr-only">
            Paramètres
          </span>
        </a>
        <a className="flex items-center justify-center w-12 h-12 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-error hover:bg-error-container/40 transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
          <span className="sr-only">
            Déconnexion
          </span>
        </a>
      </div>
    </aside>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2 flex items-center justify-around ambient-shadow">
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-full text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau de bord
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-full text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center gap-1 py-1 px-3 rounded-full text-primary font-bold" href="#">
        <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi du temps
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-full text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes & Examens
        </span>
      </a>
    </nav>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <span className="md:hidden font-headline-sm text-headline-sm text-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="relative flex-1">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                search
              </span>
              <input className="w-full pl-11 pr-4 py-2.5 rounded-full bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant/70 font-body-md text-body-md border-none ring-1 ring-outline-variant/40 focus:ring-2 focus:ring-primary transition-all duration-200 ambient-shadow" id="schedule-search" placeholder="Rechercher un cours, une salle, un enseignant..." type="search" />
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <button className="relative flex items-center justify-center w-10 h-10 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" title="Notifications" type="button">
              <span className="material-symbols-outlined">
                notifications
              </span>
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" title="Aide" type="button">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <div className="hidden sm:flex flex-col items-end">
                <span className="font-label-lg text-label-lg text-on-surface">
                  Camille Dupont
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  L3 Informatique
                </span>
              </div>
              <img className="w-10 h-10 rounded-full object-cover ring-2 ring-surface-container-lowest ambient-shadow" data-alt="Portrait éditorial lumineux de Camille Dupont, jeune étudiante en informatique souriante dans un campus universitaire moderne, lumière naturelle douce, arrière-plan épuré blanc et gris clair avec subtiles touches de noir et corail, style minimaliste contemporain." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBiWZfmyCisOjci94kU4FwzOeM21CMtNJUsrpYUfDVIcYYz-Q5mXyfe1bYPu3LL9bbyV8izdE-MFF6BJXGaXcOQuWPTzZoAkTFZr_W9AXvSbsy4_y5AUHecBwG2GwPC5_LC-rmgJLN_eM5EB9tLC3vV8o_ZfCOwKpWYkmU1fyKlmBSz5vsYHZ7W6pIfO0r-Qbsv3q3OqCRrazUHbbWDVMALJ7VCNGofCVkaKIPzCEk" />
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 space-y-6">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
                {"Mon emploi du temps"}
              </h1>
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                {"Semestre 2 • 2024–2025"}
              </span>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant">
              {"Semaine du 17 au 22 Mars 2025"}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="inline-flex items-center justify-between bg-surface-container-lowest rounded-full p-1 ambient-shadow">
              <button aria-label="Semaine précédente" className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" id="prev-week" type="button">
                <span className="material-symbols-outlined text-[20px]">
                  chevron_left
                </span>
              </button>
              <button className="px-4 py-1.5 rounded-full font-label-lg text-label-lg text-on-surface hover:bg-surface-container-low transition-all duration-200" id="today-btn" type="button">
                {"Aujourd'hui"}
              </button>
              <button aria-label="Semaine suivante" className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" id="next-week" type="button">
                <span className="material-symbols-outlined text-[20px]">
                  chevron_right
                </span>
              </button>
            </div>
            <div aria-label="Filtrer par type de cours" className="inline-flex items-center bg-surface-container-lowest rounded-full p-1 ambient-shadow" role="group">
              <button className="filter-btn px-4 py-1.5 rounded-full font-label-lg text-label-lg bg-primary text-on-primary transition-all duration-200" data-filter="Tous" type="button">
                {"Tous"}
              </button>
              <button className="filter-btn px-4 py-1.5 rounded-full font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all duration-200" data-filter="CM" type="button">
                {"CM"}
              </button>
              <button className="filter-btn px-4 py-1.5 rounded-full font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all duration-200" data-filter="TD" type="button">
                {"TD"}
              </button>
              <button className="filter-btn px-4 py-1.5 rounded-full font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all duration-200" data-filter="TP" type="button">
                {"TP"}
              </button>
            </div>
          </div>
        </section>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-primary-container text-on-primary rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 ambient-shadow">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tertiary-container text-tertiary-fixed-dim font-label-sm text-label-sm">
                <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim animate-pulse"></span>
                {"Prochain cours • Dans 25 min"}
              </div>
              <div>
                <h2 className="font-headline-sm text-headline-sm text-on-primary">
                  Architecture des Systèmes
                </h2>
                <p className="font-body-md text-body-md text-inverse-primary mt-0.5">
                  TD • UE INF-302
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-1 text-inverse-primary font-body-sm text-body-sm">
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-tertiary-fixed-dim text-[18px]">
                    schedule
                  </span>
                  {"09h00 – 10h30"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-tertiary-fixed-dim text-[18px]">
                    location_on
                  </span>
                  {"Salle B-204"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-tertiary-fixed-dim text-[18px]">
                    person
                  </span>
                  {"Prof. Marc Laurent"}
                </span>
              </div>
            </div>
            <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-[16px]">
                  notifications_active
                </span>
                {"Salle modifiée : B-204"}
              </span>
              <a className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg hover:bg-tertiary-fixed transition-all duration-200" href="#mardi-18">
                {"Voir la fiche"}
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 bg-surface-container-lowest rounded-lg p-6 flex flex-col justify-between gap-4 ambient-shadow">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Volume hebdomadaire
                </span>
                <div className="font-headline-md text-headline-md text-on-surface mt-1">
                  21h 30
                </div>
              </div>
              <div className="w-11 h-11 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined">
                  timelapse
                </span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="w-full h-3 rounded-full bg-surface-container-low overflow-hidden flex gap-1">
                <div className="h-full bg-primary rounded-full" style={{"width": "37%"}} title="CM 8h"></div>
                <div className="h-full bg-secondary-container rounded-full" style={{"width": "35%"}} title="TD 7h30"></div>
                <div className="h-full bg-surface-container-high rounded-full" style={{"width": "28%"}} title="TP 6h"></div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-label-sm text-label-sm text-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary"></span>
                  {"CM 8h"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-secondary-container"></span>
                  {"TD 7h30"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-surface-container-high"></span>
                  {"TP 6h"}
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-4 md:p-6 ambient-shadow">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Planning de la semaine
            </h2>
            <div className="flex flex-wrap items-center gap-4 font-label-sm text-label-sm text-on-surface-variant">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-primary-container"></span>
                {"CM (Cours Magistral)"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-secondary-container"></span>
                {"TD (Travaux Dirigés)"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-surface-container-high"></span>
                {"TP (Travaux Pratiques)"}
              </span>
            </div>
          </div>
          <div className="overflow-x-auto no-scrollbar">
            <div className="min-w-[920px]">
              <div className="grid grid-cols-[64px_repeat(6,minmax(0,1fr))] gap-3 mb-3">
                <div className="flex items-center justify-center font-label-sm text-label-sm text-on-surface-variant">
                  {"Heure"}
                </div>
                <div className="rounded-2xl py-2.5 px-3 text-center bg-surface-container-low">
                  <div className="font-label-sm text-label-sm text-on-surface-variant">
                    Lundi
                  </div>
                  <div className="font-title-md text-title-md text-on-surface">
                    17 Mars
                  </div>
                </div>
                <div className="rounded-2xl py-2.5 px-3 text-center bg-tertiary-fixed/60 ring-2 ring-tertiary-fixed-dim" id="mardi-18">
                  <div className="flex items-center justify-center gap-1.5">
                    <span className="font-label-sm text-label-sm text-on-tertiary-fixed font-bold">
                      Mardi
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-primary text-on-primary font-label-sm text-[10px]">
                      Aujourd'hui
                    </span>
                  </div>
                  <div className="font-title-md text-title-md text-on-tertiary-fixed">
                    18 Mars
                  </div>
                </div>
                <div className="rounded-2xl py-2.5 px-3 text-center bg-surface-container-low">
                  <div className="font-label-sm text-label-sm text-on-surface-variant">
                    Mercredi
                  </div>
                  <div className="font-title-md text-title-md text-on-surface">
                    19 Mars
                  </div>
                </div>
                <div className="rounded-2xl py-2.5 px-3 text-center bg-surface-container-low">
                  <div className="font-label-sm text-label-sm text-on-surface-variant">
                    Jeudi
                  </div>
                  <div className="font-title-md text-title-md text-on-surface">
                    20 Mars
                  </div>
                </div>
                <div className="rounded-2xl py-2.5 px-3 text-center bg-surface-container-low">
                  <div className="font-label-sm text-label-sm text-on-surface-variant">
                    Vendredi
                  </div>
                  <div className="font-title-md text-title-md text-on-surface">
                    21 Mars
                  </div>
                </div>
                <div className="rounded-2xl py-2.5 px-3 text-center bg-surface-container-low">
                  <div className="font-label-sm text-label-sm text-on-surface-variant">
                    Samedi
                  </div>
                  <div className="font-title-md text-title-md text-on-surface">
                    22 Mars
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-[64px_repeat(6,minmax(0,1fr))] gap-3">
                <div className="flex flex-col text-right pr-2 font-label-sm text-label-sm text-on-surface-variant">
                  <div className="h-16">
                    08:00
                  </div>
                  <div className="h-16">
                    09:00
                  </div>
                  <div className="h-16">
                    10:00
                  </div>
                  <div className="h-16">
                    11:00
                  </div>
                  <div className="h-16">
                    12:00
                  </div>
                  <div className="h-16">
                    13:00
                  </div>
                  <div className="h-16">
                    14:00
                  </div>
                  <div className="h-16">
                    15:00
                  </div>
                  <div className="h-16">
                    16:00
                  </div>
                  <div className="h-16">
                    17:00
                  </div>
                </div>
                <div className="relative h-[640px] rounded-2xl bg-surface-container-low/50 p-1.5 space-y-2">
                  <article className="course-card absolute left-1.5 right-1.5 rounded-2xl bg-primary-container text-on-primary p-3 flex flex-col justify-between ambient-shadow transition-all duration-200 hover:-translate-y-0.5" data-search="algorithmique avancee inf-301 claire moreau amphi a" data-type="CM" style={{"top": "32px", "height": "128px"}}>
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="px-2 py-0.5 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm">
                          CM
                        </span>
                        <span className="font-label-sm text-label-sm text-inverse-primary">
                          INF-301
                        </span>
                      </div>
                      <h3 className="font-title-md text-title-md text-on-primary mt-1.5 leading-tight">
                        Algorithmique Avancée
                      </h3>
                    </div>
                    <div className="font-body-sm text-body-sm text-inverse-primary space-y-0.5">
                      <div className="truncate">
                        Prof. Claire Moreau
                      </div>
                      <div className="text-tertiary-fixed-dim font-medium">
                        Amphi A • 08h30–10h30
                      </div>
                    </div>
                  </article>
                  <article className="course-card absolute left-1.5 right-1.5 rounded-2xl bg-surface-container-high text-on-surface p-3 flex flex-col justify-between ambient-shadow transition-all duration-200 hover:-translate-y-0.5" data-search="programmation web inf-303 lucas girard labo info 2" data-type="TP" style={{"top": "384px", "height": "192px"}}>
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="px-2 py-0.5 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm">
                          TP
                        </span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          INF-303
                        </span>
                      </div>
                      <h3 className="font-title-md text-title-md text-on-surface mt-1.5 leading-tight">
                        Programmation Web
                      </h3>
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant space-y-0.5">
                      <div className="truncate">
                        Prof. Lucas Girard
                      </div>
                      <div className="font-medium text-on-surface">
                        Labo Info 2 • 14h00–17h00
                      </div>
                    </div>
                  </article>
                </div>
                <div className="relative h-[640px] rounded-2xl bg-tertiary-fixed/25 p-1.5">
                  <article className="course-card absolute left-1.5 right-1.5 rounded-2xl bg-secondary-container text-on-secondary-fixed p-3 flex flex-col justify-between ambient-shadow transition-all duration-200 hover:-translate-y-0.5" data-search="architecture des systemes inf-302 marc laurent salle b-204" data-type="TD" style={{"top": "64px", "height": "120px"}}>
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="px-2 py-0.5 rounded-full bg-surface-container-lowest text-on-secondary-fixed font-label-sm text-label-sm">
                          TD
                        </span>
                        <span className="font-label-sm text-label-sm text-on-secondary-fixed-variant">
                          INF-302
                        </span>
                      </div>
                      <h3 className="font-title-md text-title-md text-on-secondary-fixed mt-1 leading-tight">
                        Architecture des Systèmes
                      </h3>
                    </div>
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary text-tertiary-fixed-dim font-label-sm text-[10px]">
                        <span className="material-symbols-outlined text-[12px]">
                          notifications_active
                        </span>
                        {"Salle modifiée : B-204"}
                      </div>
                      <div className="font-body-sm text-body-sm text-on-secondary-fixed-variant truncate">
                        {"Prof. Marc Laurent • 09h00–10h30"}
                      </div>
                    </div>
                  </article>
                  <article className="course-card absolute left-1.5 right-1.5 rounded-2xl bg-primary-container text-on-primary p-3 flex flex-col justify-between ambient-shadow transition-all duration-200 hover:-translate-y-0.5" data-search="bases de donnees relationnelles inf-304 jean-luc petit amphi b" data-type="CM" style={{"top": "200px", "height": "128px"}}>
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="px-2 py-0.5 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm">
                          CM
                        </span>
                        <span className="font-label-sm text-label-sm text-inverse-primary">
                          INF-304
                        </span>
                      </div>
                      <h3 className="font-title-md text-title-md text-on-primary mt-1.5 leading-tight">
                        Bases de Données Relationnelles
                      </h3>
                    </div>
                    <div className="font-body-sm text-body-sm text-inverse-primary space-y-0.5">
                      <div className="truncate">
                        Prof. Jean-Luc Petit
                      </div>
                      <div className="text-tertiary-fixed-dim font-medium">
                        Amphi B • 11h00–13h00
                      </div>
                    </div>
                  </article>
                </div>
                <div className="relative h-[640px] rounded-2xl bg-surface-container-low/50 p-1.5">
                  <article className="course-card absolute left-1.5 right-1.5 rounded-2xl bg-secondary-container text-on-secondary-fixed p-3 flex flex-col justify-between ambient-shadow transition-all duration-200 hover:-translate-y-0.5" data-search="reseaux protocoles inf-305 sophie bernard salle c-102" data-type="TD" style={{"top": "128px", "height": "128px"}}>
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="px-2 py-0.5 rounded-full bg-surface-container-lowest text-on-secondary-fixed font-label-sm text-label-sm">
                          TD
                        </span>
                        <span className="font-label-sm text-label-sm text-on-secondary-fixed-variant">
                          INF-305
                        </span>
                      </div>
                      <h3 className="font-title-md text-title-md text-on-secondary-fixed mt-1.5 leading-tight">
                        Réseaux & Protocoles
                      </h3>
                    </div>
                    <div className="font-body-sm text-body-sm text-on-secondary-fixed-variant space-y-0.5">
                      <div className="truncate">
                        Prof. Sophie Bernard
                      </div>
                      <div className="font-medium text-on-secondary-fixed">
                        Salle C-102 • 10h00–12h00
                      </div>
                    </div>
                  </article>
                  <article className="course-card absolute left-1.5 right-1.5 rounded-2xl bg-surface-container-high text-on-surface p-3 flex flex-col justify-between ambient-shadow transition-all duration-200 hover:-translate-y-0.5" data-search="systemes d exploitation inf-306 marc laurent labo systemes" data-type="TP" style={{"top": "384px", "height": "192px"}}>
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="px-2 py-0.5 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm">
                          TP
                        </span>
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          INF-306
                        </span>
                      </div>
                      <h3 className="font-title-md text-title-md text-on-surface mt-1.5 leading-tight">
                        Systèmes d'Exploitation
                      </h3>
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant space-y-0.5">
                      <div className="truncate">
                        Prof. Marc Laurent
                      </div>
                      <div className="font-medium text-on-surface">
                        Labo Systèmes • 14h00–17h00
                      </div>
                    </div>
                  </article>
                </div>
                <div className="relative h-[640px] rounded-2xl bg-surface-container-low/50 p-1.5">
                  <article className="course-card absolute left-1.5 right-1.5 rounded-2xl bg-primary-container text-on-primary p-3 flex flex-col justify-between ambient-shadow transition-all duration-200 hover:-translate-y-0.5" data-search="reseaux protocoles inf-305 sophie bernard amphi a" data-type="CM" style={{"top": "64px", "height": "128px"}}>
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="px-2 py-0.5 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm">
                          CM
                        </span>
                        <span className="font-label-sm text-label-sm text-inverse-primary">
                          INF-305
                        </span>
                      </div>
                      <h3 className="font-title-md text-title-md text-on-primary mt-1.5 leading-tight">
                        Réseaux & Protocoles
                      </h3>
                    </div>
                    <div className="font-body-sm text-body-sm text-inverse-primary space-y-0.5">
                      <div className="truncate">
                        Prof. Sophie Bernard
                      </div>
                      <div className="text-tertiary-fixed-dim font-medium">
                        Amphi A • 09h00–11h00
                      </div>
                    </div>
                  </article>
                  <article className="course-card absolute left-1.5 right-1.5 rounded-2xl bg-secondary-container text-on-secondary-fixed p-3 flex flex-col justify-between ambient-shadow transition-all duration-200 hover:-translate-y-0.5" data-search="algorithmique avancee inf-301 claire moreau salle a-108" data-type="TD" style={{"top": "384px", "height": "128px"}}>
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="px-2 py-0.5 rounded-full bg-surface-container-lowest text-on-secondary-fixed font-label-sm text-label-sm">
                          TD
                        </span>
                        <span className="font-label-sm text-label-sm text-on-secondary-fixed-variant">
                          INF-301
                        </span>
                      </div>
                      <h3 className="font-title-md text-title-md text-on-secondary-fixed mt-1.5 leading-tight">
                        Algorithmique Avancée
                      </h3>
                    </div>
                    <div className="font-body-sm text-body-sm text-on-secondary-fixed-variant space-y-0.5">
                      <div className="truncate">
                        Prof. Claire Moreau
                      </div>
                      <div className="font-medium text-on-secondary-fixed">
                        Salle A-108 • 14h00–16h00
                      </div>
                    </div>
                  </article>
                </div>
                <div className="relative h-[640px] rounded-2xl bg-surface-container-low/50 p-1.5">
                  <article className="course-card absolute left-1.5 right-1.5 rounded-2xl bg-primary-container text-on-primary p-3 flex flex-col justify-between ambient-shadow transition-all duration-200 hover:-translate-y-0.5" data-search="systemes d exploitation inf-306 marc laurent amphi b" data-type="CM" style={{"top": "128px", "height": "128px"}}>
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="px-2 py-0.5 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm">
                          CM
                        </span>
                        <span className="font-label-sm text-label-sm text-inverse-primary">
                          INF-306
                        </span>
                      </div>
                      <h3 className="font-title-md text-title-md text-on-primary mt-1.5 leading-tight">
                        Systèmes d'Exploitation
                      </h3>
                    </div>
                    <div className="font-body-sm text-body-sm text-inverse-primary space-y-0.5">
                      <div className="truncate">
                        Prof. Marc Laurent
                      </div>
                      <div className="text-tertiary-fixed-dim font-medium">
                        Amphi B • 10h00–12h00
                      </div>
                    </div>
                  </article>
                  <article className="course-card absolute left-1.5 right-1.5 rounded-2xl bg-secondary-container text-on-secondary-fixed p-3 flex flex-col justify-between ambient-shadow transition-all duration-200 hover:-translate-y-0.5" data-search="bases de donnees relationnelles inf-304 jean-luc petit salle b-105" data-type="TD" style={{"top": "352px", "height": "128px"}}>
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="px-2 py-0.5 rounded-full bg-surface-container-lowest text-on-secondary-fixed font-label-sm text-label-sm">
                          TD
                        </span>
                        <span className="font-label-sm text-label-sm text-on-secondary-fixed-variant">
                          INF-304
                        </span>
                      </div>
                      <h3 className="font-title-md text-title-md text-on-secondary-fixed mt-1.5 leading-tight">
                        Bases de Données
                      </h3>
                    </div>
                    <div className="font-body-sm text-body-sm text-on-secondary-fixed-variant space-y-0.5">
                      <div className="truncate">
                        Prof. Jean-Luc Petit
                      </div>
                      <div className="font-medium text-on-secondary-fixed">
                        Salle B-105 • 13h30–15h30
                      </div>
                    </div>
                  </article>
                </div>
                <div className="relative h-[640px] rounded-2xl bg-surface-container-low/50 p-1.5 flex items-center justify-center">
                  <div className="text-center px-3 py-6 rounded-2xl bg-surface-container-lowest/70">
                    <span className="material-symbols-outlined text-on-surface-variant mb-1">
                      event_available
                    </span>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Aucun cours
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
    </div>
  );
}
