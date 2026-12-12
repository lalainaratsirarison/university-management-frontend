/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_construction_d_emploi_du_temps_adm_64/code.html — ne pas éditer à la main. */
export default function ConstructionDEmploiDuTempsAdm64Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-6">
        <a className="w-11 h-11 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight" href="#" title="UniPortail — Administration">
          {"U"}
        </a>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4 mt-4">
          <a className="group relative flex items-center justify-center w-12 h-12 rounded-2xl text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined text-[22px]">
              dashboard
            </span>
          </a>
          <a className="group relative flex items-center justify-center w-12 h-12 rounded-2xl text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Étudiants">
            <span className="material-symbols-outlined text-[22px]">
              school
            </span>
          </a>
          <a aria-current="page" className="group relative flex items-center justify-center w-12 h-12 rounded-2xl bg-surface-container-lowest ambient-shadow text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Emploi du temps">
            <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
              calendar_month
            </span>
          </a>
          <a className="group relative flex items-center justify-center w-12 h-12 rounded-2xl text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined text-[22px]">
              grading
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-3">
        <a className="flex items-center justify-center w-11 h-11 rounded-2xl text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined text-[22px]">
            settings
          </span>
        </a>
        <a className="flex items-center justify-center w-11 h-11 rounded-2xl text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined text-[22px]">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-4 flex-1">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-full max-w-xs ambient-shadow">
              <span className="material-symbols-outlined text-on-surface-variant text-[18px] mr-2">
                search
              </span>
              <input className="bg-transparent border-0 p-0 text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant focus:ring-0 w-full" placeholder="Rechercher un cours, une salle..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <button aria-label="Notifications" className="relative flex items-center justify-center w-10 h-10 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-[22px]">
                notifications
              </span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button aria-label="Aide" className="flex items-center justify-center w-10 h-10 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-[22px]">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-2.5 pl-1">
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover bg-surface-container-high" data-alt="A refined editorial portrait of a university dean in a modern bright academic office, wearing smart tailored attire, soft natural daylight, clean light-mode background with subtle warm neutral tones and crisp minimalist styling." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcOnReIEaTnxsjbfOAHaNHoM4YJqTY5vmgto6ftuQy4cTghktyqA1WActUxsN2xpYkdjzLtmIgLFbRtGbooJRFOA7kKWlQUh0ptvAgpp3QX37QmICYHD-o20MHOd17mzZLk-5F6h0tF4Rd5jZZjsi6udLWHSyjWTu_UHJq_mYux36RLqw6OVzuFQHnYz0fpPkjuoLSwGLUy5C2Xm9lGujoL8_ZNMOJPqvumHAtJ9U" />
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 pt-4">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              {"ADM-64 · Emplois du temps"}
            </span>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {"Constructeur d'emploi du temps"}
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
              {"Glissez-déposez les séances à planifier dans la grille. Les conflits sont détectés en temps réel."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg ambient-shadow hover:bg-surface-container-low transition-all duration-200" id="btn-check-conflicts" type="button">
              <span className="material-symbols-outlined text-[18px] text-secondary">
                rule
              </span>
              {"Vérifier les conflits"}
            </button>
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary transition-all duration-200" id="btn-save-draft" type="button">
              <span className="material-symbols-outlined text-[18px] text-tertiary-fixed-dim">
                save
              </span>
              {"Enregistrer le brouillon"}
            </button>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-4 md:px-6 md:py-4 ambient-shadow mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined text-[18px]">
                  groups
                </span>
              </div>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Classe
                </p>
                <p className="font-title-md text-title-md text-on-surface">
                  L3 Info — Groupe A
                </p>
              </div>
            </div>
            <div className="hidden sm:block w-px h-8 bg-surface-container-high"></div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined text-[18px]">
                  date_range
                </span>
              </div>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Semaine
                </p>
                <p className="font-title-md text-title-md text-on-surface">
                  Semaine 42 · 14–19 Oct. 2024
                </p>
              </div>
            </div>
            <div className="hidden sm:block w-px h-8 bg-surface-container-high"></div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-tertiary-fixed/50 flex items-center justify-center text-on-tertiary-fixed">
                <span className="material-symbols-outlined text-[18px]">
                  history_edu
                </span>
              </div>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Version
                </p>
                <p className="font-title-md text-title-md text-on-surface">
                  v1.2 — Brouillon
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
              <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></span>
              {"Synchronisation auto"}
            </span>
          </div>
        </section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside className="lg:col-span-3 bg-surface-container-lowest rounded-lg p-5 ambient-shadow">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                {"Séances à placer ("}
                <span id="pending-count">
                  5
                </span>
                {")"}
              </h2>
              <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                drag_pan
              </span>
            </div>
            <div className="space-y-3" id="pending-list">
              <div className="drag-card group bg-surface-container-low hover:bg-surface-container rounded-DEFAULT p-3.5 transition-all duration-200" data-session="INF301 · CM (2h) — Dr. Lefèvre" draggable="true">
                <div className="flex items-start justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm">
                    INF301 · CM
                  </span>
                  <span className="material-symbols-outlined text-on-surface-variant text-[18px] group-hover:text-on-surface">
                    drag_indicator
                  </span>
                </div>
                <p className="font-title-md text-title-md text-on-surface mt-2">
                  2h · Dr. Lefèvre
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  Algorithmique avancée
                </p>
              </div>
              <div className="drag-card group bg-surface-container-low hover:bg-surface-container rounded-DEFAULT p-3.5 transition-all duration-200" data-session="INF302 · TD (2h) — Dr. Moreau" draggable="true">
                <div className="flex items-start justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                    INF302 · TD
                  </span>
                  <span className="material-symbols-outlined text-on-surface-variant text-[18px] group-hover:text-on-surface">
                    drag_indicator
                  </span>
                </div>
                <p className="font-title-md text-title-md text-on-surface mt-2">
                  2h · Dr. Moreau
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  Bases de données
                </p>
              </div>
              <div className="drag-card group bg-surface-container-low hover:bg-surface-container rounded-DEFAULT p-3.5 transition-all duration-200" data-session="ANG301 · TD (1h30) — M. Smith" draggable="true">
                <div className="flex items-start justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm">
                    ANG301 · TD
                  </span>
                  <span className="material-symbols-outlined text-on-surface-variant text-[18px] group-hover:text-on-surface">
                    drag_indicator
                  </span>
                </div>
                <p className="font-title-md text-title-md text-on-surface mt-2">
                  1h30 · M. Smith
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  Anglais scientifique
                </p>
              </div>
              <div className="drag-card group bg-surface-container-low hover:bg-surface-container rounded-DEFAULT p-3.5 transition-all duration-200" data-session="INF304 · TP (2h) — Mme. Bernard" draggable="true">
                <div className="flex items-start justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
                    INF304 · TP
                  </span>
                  <span className="material-symbols-outlined text-on-surface-variant text-[18px] group-hover:text-on-surface">
                    drag_indicator
                  </span>
                </div>
                <p className="font-title-md text-title-md text-on-surface mt-2">
                  2h · Mme. Bernard
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  Systèmes & Réseaux
                </p>
              </div>
              <div className="drag-card group bg-surface-container-low hover:bg-surface-container rounded-DEFAULT p-3.5 transition-all duration-200" data-session="MAT302 · CM (1h30) — Prof. Dubois" draggable="true">
                <div className="flex items-start justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm">
                    MAT302 · CM
                  </span>
                  <span className="material-symbols-outlined text-on-surface-variant text-[18px] group-hover:text-on-surface">
                    drag_indicator
                  </span>
                </div>
                <p className="font-title-md text-title-md text-on-surface mt-2">
                  1h30 · Prof. Dubois
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  Probabilités appliquées
                </p>
              </div>
            </div>
          </aside>
          <div className="lg:col-span-9 space-y-5">
            <div className="rounded-lg bg-secondary-container text-on-secondary-fixed p-4 md:px-6 md:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ambient-shadow" id="conflict-banner">
              <div className="flex items-start sm:items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-surface-container-lowest/80 flex items-center justify-center text-secondary shrink-0">
                  <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
                    warning
                  </span>
                </div>
                <div>
                  <p className="font-label-lg text-label-lg text-on-secondary-fixed">
                    Conflit détecté : Salle B204 déjà occupée par L2 Info le Mardi 10h15–12h15
                  </p>
                  <p className="font-body-sm text-body-sm text-on-secondary-container mt-0.5">
                    Déplacez la séance ou assignez une autre salle disponible (ex: Salle C102).
                  </p>
                </div>
              </div>
              <button className="shrink-0 px-4 py-2 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm hover:bg-primary transition-all duration-200" type="button">
                {"Localiser"}
              </button>
            </div>
            <div className="bg-surface-container-lowest rounded-lg p-4 md:p-6 ambient-shadow overflow-x-auto">
              <div className="min-w-[760px]">
                <div className="grid grid-cols-[72px_repeat(5,minmax(0,1fr))] gap-3 pb-3 mb-3">
                  <div className="font-label-sm text-label-sm text-on-surface-variant flex items-center justify-center">
                    Heure
                  </div>
                  <div className="text-center py-2 rounded-full bg-surface-container-low font-label-lg text-label-lg text-on-surface">
                    Lun 14
                  </div>
                  <div className="text-center py-2 rounded-full bg-secondary-fixed/50 font-label-lg text-label-lg text-on-secondary-fixed-variant">
                    Mar 15
                  </div>
                  <div className="text-center py-2 rounded-full bg-surface-container-low font-label-lg text-label-lg text-on-surface">
                    Mer 16
                  </div>
                  <div className="text-center py-2 rounded-full bg-surface-container-low font-label-lg text-label-lg text-on-surface">
                    Jeu 17
                  </div>
                  <div className="text-center py-2 rounded-full bg-surface-container-low font-label-lg text-label-lg text-on-surface">
                    Ven 18
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="grid grid-cols-[72px_repeat(5,minmax(0,1fr))] gap-3 items-stretch min-h-[96px]">
                    <div className="font-label-sm text-label-sm text-on-surface-variant flex items-start justify-center pt-2">
                      08h00
                      <br />
                      10h00
                    </div>
                    <div className="rounded-DEFAULT bg-primary-container text-on-primary p-3.5 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="font-label-sm text-label-sm text-tertiary-fixed-dim">
                          INF300 · CM
                        </span>
                        <span className="font-body-sm text-body-sm text-inverse-primary">
                          A101
                        </span>
                      </div>
                      <div>
                        <p className="font-title-md text-title-md">
                          Architecture Web
                        </p>
                        <p className="font-body-sm text-body-sm text-inverse-primary">
                          Dr. Martin
                        </p>
                      </div>
                    </div>
                    <div className="drop-zone rounded-DEFAULT bg-surface-container-low/70 border border-dashed border-outline-variant/60 p-3 flex items-center justify-center text-on-surface-variant font-body-sm text-body-sm transition-all">
                      {"Déposer ici"}
                    </div>
                    <div className="rounded-DEFAULT bg-surface-container-lowest border border-outline-variant/50 p-3.5 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          MAT301 · TD
                        </span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          B105
                        </span>
                      </div>
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Algèbre linéaire
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          Prof. Dubois
                        </p>
                      </div>
                    </div>
                    <div className="drop-zone rounded-DEFAULT bg-surface-container-low/70 border border-dashed border-outline-variant/60 p-3 flex items-center justify-center text-on-surface-variant font-body-sm text-body-sm transition-all">
                      {"Déposer ici"}
                    </div>
                    <div className="rounded-DEFAULT bg-surface-container-lowest border border-outline-variant/50 p-3.5 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          INF305 · TD
                        </span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          C201
                        </span>
                      </div>
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Génie Logiciel
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          Mme. Laurent
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-[72px_repeat(5,minmax(0,1fr))] gap-3 items-stretch min-h-[96px]">
                    <div className="font-label-sm text-label-sm text-on-surface-variant flex items-start justify-center pt-2">
                      10h15
                      <br />
                      12h15
                    </div>
                    <div className="drop-zone rounded-DEFAULT bg-surface-container-low/70 border border-dashed border-outline-variant/60 p-3 flex items-center justify-center text-on-surface-variant font-body-sm text-body-sm transition-all">
                      {"Déposer ici"}
                    </div>
                    <div className="rounded-DEFAULT bg-secondary-container/25 border-2 border-secondary p-3.5 flex flex-col justify-between" id="conflict-slot">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 font-label-sm text-label-sm text-secondary font-bold">
                          <span className="material-symbols-outlined text-[15px]">
                            warning
                          </span>
                          {"CONFLIT"}
                        </span>
                        <span className="font-body-sm text-body-sm text-on-secondary-fixed font-semibold">
                          B204
                        </span>
                      </div>
                      <div>
                        <p className="font-title-md text-title-md text-on-secondary-fixed">
                          INF303 · TP
                        </p>
                        <p className="font-body-sm text-body-sm text-on-secondary-container">
                          Occupée par L2 Info
                        </p>
                      </div>
                    </div>
                    <div className="drop-zone rounded-DEFAULT bg-surface-container-low/70 border border-dashed border-outline-variant/60 p-3 flex items-center justify-center text-on-surface-variant font-body-sm text-body-sm transition-all">
                      {"Déposer ici"}
                    </div>
                    <div className="rounded-DEFAULT bg-primary-container text-on-primary p-3.5 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="font-label-sm text-label-sm text-tertiary-fixed-dim">
                          INF306 · CM
                        </span>
                        <span className="font-body-sm text-body-sm text-inverse-primary">
                          Amphi B
                        </span>
                      </div>
                      <div>
                        <p className="font-title-md text-title-md">
                          Intelligence Artificielle
                        </p>
                        <p className="font-body-sm text-body-sm text-inverse-primary">
                          Dr. Lefèvre
                        </p>
                      </div>
                    </div>
                    <div className="drop-zone rounded-DEFAULT bg-surface-container-low/70 border border-dashed border-outline-variant/60 p-3 flex items-center justify-center text-on-surface-variant font-body-sm text-body-sm transition-all">
                      {"Déposer ici"}
                    </div>
                  </div>
                  <div className="grid grid-cols-[72px_repeat(5,minmax(0,1fr))] gap-3 items-stretch min-h-[96px]">
                    <div className="font-label-sm text-label-sm text-on-surface-variant flex items-start justify-center pt-2">
                      14h00
                      <br />
                      16h00
                    </div>
                    <div className="rounded-DEFAULT bg-surface-container-lowest border border-outline-variant/50 p-3.5 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          INF300 · TP
                        </span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          Labo 2
                        </span>
                      </div>
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Architecture Web
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          Dr. Martin
                        </p>
                      </div>
                    </div>
                    <div className="drop-zone rounded-DEFAULT bg-surface-container-low/70 border border-dashed border-outline-variant/60 p-3 flex items-center justify-center text-on-surface-variant font-body-sm text-body-sm transition-all">
                      {"Déposer ici"}
                    </div>
                    <div className="drop-zone rounded-DEFAULT bg-surface-container-low/70 border border-dashed border-outline-variant/60 p-3 flex items-center justify-center text-on-surface-variant font-body-sm text-body-sm transition-all">
                      {"Déposer ici"}
                    </div>
                    <div className="drop-zone rounded-DEFAULT bg-surface-container-low/70 border border-dashed border-outline-variant/60 p-3 flex items-center justify-center text-on-surface-variant font-body-sm text-body-sm transition-all">
                      {"Déposer ici"}
                    </div>
                    <div className="rounded-DEFAULT bg-primary-container text-on-primary p-3.5 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="font-label-sm text-label-sm text-tertiary-fixed-dim">
                          PRJ301 · Atelier
                        </span>
                        <span className="font-body-sm text-body-sm text-inverse-primary">
                          Labo 1
                        </span>
                      </div>
                      <div>
                        <p className="font-title-md text-title-md">
                          Projet Tutore
                        </p>
                        <p className="font-body-sm text-body-sm text-inverse-primary">
                          Équipe Pédagogique
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-[72px_repeat(5,minmax(0,1fr))] gap-3 items-stretch min-h-[88px]">
                    <div className="font-label-sm text-label-sm text-on-surface-variant flex items-start justify-center pt-2">
                      16h15
                      <br />
                      18h00
                    </div>
                    <div className="drop-zone rounded-DEFAULT bg-surface-container-low/70 border border-dashed border-outline-variant/60 p-3 flex items-center justify-center text-on-surface-variant font-body-sm text-body-sm transition-all">
                      Déposer ici
                    </div>
                    <div className="drop-zone rounded-DEFAULT bg-surface-container-low/70 border border-dashed border-outline-variant/60 p-3 flex items-center justify-center text-on-surface-variant font-body-sm text-body-sm transition-all">
                      Déposer ici
                    </div>
                    <div className="drop-zone rounded-DEFAULT bg-surface-container-low/70 border border-dashed border-outline-variant/60 p-3 flex items-center justify-center text-on-surface-variant font-body-sm text-body-sm transition-all">
                      Déposer ici
                    </div>
                    <div className="drop-zone rounded-DEFAULT bg-surface-container-low/70 border border-dashed border-outline-variant/60 p-3 flex items-center justify-center text-on-surface-variant font-body-sm text-body-sm transition-all">
                      Déposer ici
                    </div>
                    <div className="drop-zone rounded-DEFAULT bg-surface-container-low/70 border border-dashed border-outline-variant/60 p-3 flex items-center justify-center text-on-surface-variant font-body-sm text-body-sm transition-all">
                      Déposer ici
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface/95 backdrop-blur-md px-4 py-2 flex items-center justify-around ambient-shadow">
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau de bord
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center gap-0.5 py-1 px-3 text-primary font-bold" href="#">
        <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi du temps
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes & Examens
        </span>
      </a>
    </nav>
    <div className="fixed bottom-20 md:bottom-6 right-6 z-50 hidden items-center gap-2.5 px-5 py-3 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg ambient-shadow transition-all" id="toast">
      <span className="material-symbols-outlined text-tertiary-fixed-dim text-[20px]">
        check_circle
      </span>
      <span id="toast-message">
        Brouillon enregistré
      </span>
    </div>
    </div>
  );
}
