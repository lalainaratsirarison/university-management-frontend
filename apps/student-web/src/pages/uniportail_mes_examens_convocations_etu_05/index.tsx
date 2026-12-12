/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_mes_examens_convocations_etu_05/code.html — ne pas éditer à la main. */
export default function MesExamensConvocationsEtu05Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="bg-surface dark:bg-inverse-surface flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40">
      <div className="flex flex-col items-center gap-6">
        <a className="w-11 h-11 rounded-2xl bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm font-bold tracking-tight transition-all duration-200 hover:scale-105" href="#" title="UniPortail">
          {"U"}
        </a>
        <nav className="flex flex-col items-center gap-3 mt-4 bg-surface-container-low rounded-3xl p-2">
          <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-lowest transition-all duration-200" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined text-[22px]">
              dashboard
            </span>
          </a>
          <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-lowest transition-all duration-200" href="#" title="Étudiants">
            <span className="material-symbols-outlined text-[22px]">
              school
            </span>
          </a>
          <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-lowest transition-all duration-200" href="#" title="Emploi du temps">
            <span className="material-symbols-outlined text-[22px]">
              calendar_month
            </span>
          </a>
          <a aria-current="page" className="w-11 h-11 rounded-2xl flex items-center justify-center bg-surface-container-lowest text-primary dark:text-inverse-primary font-bold ambient-shadow transition-all duration-200" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
              grading
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-3">
        <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined text-[22px]">
            settings
          </span>
        </a>
        <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-error hover:bg-error-container/40 transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined text-[22px]">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="pl-20 min-h-screen flex flex-col">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-8">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
              {"UniPortail"}
            </span>
            <div className="relative w-80">
              <span className="material-symbols-outlined text-[20px] text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                search
              </span>
              <input className="w-full bg-surface-container-lowest text-on-surface font-body-md text-body-md pl-10 pr-4 py-2.5 rounded-full border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 placeholder:text-on-surface-variant/70" id="exam-search" placeholder="Rechercher une épreuve, une salle..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="relative w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 ambient-shadow" type="button">
              <span className="material-symbols-outlined text-[20px]">
                notifications
              </span>
              <span className="w-2 h-2 rounded-full bg-secondary-container absolute top-2.5 right-2.5"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 ambient-shadow" type="button">
              <span className="material-symbols-outlined text-[20px]">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-3 ml-1">
              <div className="text-right">
                <p className="font-label-lg text-label-lg text-on-surface leading-tight">
                  Camille Dupont
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  L3 Informatique • N° 22401842
                </p>
              </div>
              <img className="w-10 h-10 rounded-full object-cover ring-2 ring-surface-container-lowest ambient-shadow" data-alt="A bright, editorial portrait of a young French female computer science university student named Camille Dupont smiling warmly in a modern minimalist campus setting. High-key natural lighting with soft white background tones, crisp focus, wearing smart-casual dark knitwear, matching a clean light-mode academic portal aesthetic with subtle warm coral and golden accents." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEZ8FB9lVBtSk1R0Tq662X_tBU_At4cBE8XVBTYF0RcU124E4zsCt7mnDBWxMlj_vzCM2iyN0TNUvHxtvS-O2DnnBbbIWPq9KH-lDMXnFzSmAU6PGeYukkOLxVTnDyBDcD2koDuHqBF-oggwSv9K5A2L1RB_VnlcPWfKI1IjkeNAfWa47oQM4CCqzZZgG6IWOATqb6Nuocj2jg0DjQ-anA04ie7xmnO7s8JVys6-M" />
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-8 py-6 flex-1 flex flex-col gap-8">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-surface-container-lowest ambient-shadow">
              <span className="w-2 h-2 rounded-full bg-secondary-container"></span>
              <span className="font-label-sm text-label-sm text-on-surface">
                Espace Étudiant • Session d'examens
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface mt-1">
              {"Mes examens & Convocations"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              {"Consultez le calendrier de vos épreuves, vérifiez vos places attribuées et téléchargez vos convocations officielles."}
            </p>
          </div>
          <button className="inline-flex items-center gap-2.5 bg-primary text-on-primary font-label-lg text-label-lg px-6 py-3.5 rounded-full hover:bg-primary-container transition-all duration-200 ambient-shadow shrink-0 self-start lg:self-end" type="button">
            <span className="material-symbols-outlined text-[20px]">
              download
            </span>
            <span>
              Télécharger toutes mes convocations (PDF)
            </span>
          </button>
        </section>
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-primary-container text-on-primary rounded-lg p-6 flex flex-col justify-between min-h-[156px]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-inverse-primary">
                Épreuves à venir
              </span>
              <span className="w-9 h-9 rounded-full bg-on-primary/10 flex items-center justify-center text-tertiary-fixed-dim">
                <span className="material-symbols-outlined text-[20px]">
                  event_note
                </span>
              </span>
            </div>
            <div className="mt-4">
              <p className="font-headline-md text-headline-md text-on-primary">
                4 examens
              </p>
              <p className="font-body-md text-body-md text-inverse-primary mt-1">
                Du 20 au 28 Mars 2025
              </p>
            </div>
          </div>
          <div className="bg-secondary-container text-on-secondary rounded-lg p-6 flex flex-col justify-between min-h-[156px]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-secondary">
                Prochain examen
              </span>
              <span className="w-9 h-9 rounded-full bg-on-secondary/20 flex items-center justify-center text-on-secondary">
                <span className="material-symbols-outlined text-[20px]">
                  schedule
                </span>
              </span>
            </div>
            <div className="mt-4">
              <p className="font-headline-md text-headline-md text-on-secondary">
                Jeu. 20 Mars • 09h00
              </p>
              <p className="font-body-md text-body-md text-on-secondary/90 mt-1">
                Amphi B — Bases de Données Relationnelles
              </p>
            </div>
          </div>
          <div className="bg-surface-container-lowest text-on-surface rounded-lg p-6 flex flex-col justify-between min-h-[156px] ambient-shadow">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Convocations prêtes
              </span>
              <span className="w-9 h-9 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed">
                <span className="material-symbols-outlined text-[20px]">
                  verified
                </span>
              </span>
            </div>
            <div className="mt-4">
              <p className="font-headline-md text-headline-md text-on-surface">
                4 / 4
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                Places attribuées
              </p>
            </div>
          </div>
        </section>
        <section className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2.5" id="filter-pills">
            <button className="filter-pill bg-primary text-on-primary font-label-lg text-label-lg px-5 py-2 rounded-full transition-all duration-200" data-filter="all" type="button">
              {"Toutes (4)"}
            </button>
            <button className="filter-pill bg-surface-container-lowest text-on-surface-variant hover:text-on-surface font-label-lg text-label-lg px-5 py-2 rounded-full ambient-shadow transition-all duration-200" data-filter="upcoming" type="button">
              {"À venir"}
            </button>
            <button className="filter-pill bg-surface-container-lowest text-on-surface-variant hover:text-on-surface font-label-lg text-label-lg px-5 py-2 rounded-full ambient-shadow transition-all duration-200" data-filter="past" type="button">
              {"Passées"}
            </button>
          </div>
        </section>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pb-10">
          <div className="lg:col-span-8 flex flex-col gap-4" id="exams-list">
            <article className="exam-card bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-5 transition-all duration-200 hover:translate-y-[-2px]" data-status="upcoming" data-title="Bases de Données Relationnelles UE INF-304 Amphi B">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary-container text-tertiary-fixed-dim flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">
                    database
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center flex-wrap gap-2">
                    <h2 className="font-title-md text-title-md text-on-surface">
                      Bases de Données Relationnelles (UE INF-304)
                    </h2>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[14px]">
                        check_circle
                      </span>
                      {"Convocation prête"}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-body-md text-body-md text-on-surface-variant">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px]">
                        calendar_today
                      </span>
                      {"Jeu. 20 Mars 2025"}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px]">
                        schedule
                      </span>
                      {"09h00–11h00"}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px]">
                        location_on
                      </span>
                      {"Amphi B"}
                    </span>
                  </div>
                  <p className="font-label-sm text-label-sm text-on-surface mt-0.5">
                    {"Place :"}
                    <span className="font-semibold">
                      Rang C - Siège 14
                    </span>
                  </p>
                </div>
              </div>
              <button className="inline-flex items-center justify-center gap-2 bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg px-5 py-2.5 rounded-full hover:bg-tertiary-fixed transition-all duration-200 shrink-0" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  download
                </span>
                <span>
                  Télécharger convocation
                </span>
              </button>
            </article>
            <article className="exam-card bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-5 transition-all duration-200 hover:translate-y-[-2px]" data-status="upcoming" data-title="Algorithmique Avancée Partiel Amphi A">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-surface-container-low text-on-surface flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">
                    code
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center flex-wrap gap-2">
                    <h2 className="font-title-md text-title-md text-on-surface">
                      Algorithmique Avancée (Partiel)
                    </h2>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[14px]">
                        check_circle
                      </span>
                      {"Convocation prête"}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-body-md text-body-md text-on-surface-variant">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px]">
                        calendar_today
                      </span>
                      {"Ven. 21 Mars 2025"}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px]">
                        schedule
                      </span>
                      {"14h00–16h00"}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px]">
                        location_on
                      </span>
                      {"Amphi A"}
                    </span>
                  </div>
                  <p className="font-label-sm text-label-sm text-on-surface mt-0.5">
                    {"Place :"}
                    <span className="font-semibold">
                      Rang A - Siège 08
                    </span>
                  </p>
                </div>
              </div>
              <button className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-label-lg text-label-lg px-5 py-2.5 rounded-full hover:bg-primary-container transition-all duration-200 shrink-0" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  download
                </span>
                <span>
                  Télécharger convocation
                </span>
              </button>
            </article>
            <article className="exam-card bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-5 transition-all duration-200 hover:translate-y-[-2px]" data-status="upcoming" data-title="Réseaux Protocoles Salle C-102">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-surface-container-low text-on-surface flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">
                    hub
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center flex-wrap gap-2">
                    <h2 className="font-title-md text-title-md text-on-surface">
                      Réseaux & Protocoles
                    </h2>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[14px]">
                        check_circle
                      </span>
                      {"Convocation prête"}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-body-md text-body-md text-on-surface-variant">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px]">
                        calendar_today
                      </span>
                      {"Lun. 24 Mars 2025"}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px]">
                        schedule
                      </span>
                      {"14h00–16h30"}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px]">
                        location_on
                      </span>
                      {"Salle C-102"}
                    </span>
                  </div>
                  <p className="font-label-sm text-label-sm text-on-surface mt-0.5">
                    {"Place :"}
                    <span className="font-semibold">
                      Table 12
                    </span>
                  </p>
                </div>
              </div>
              <button className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-label-lg text-label-lg px-5 py-2.5 rounded-full hover:bg-primary-container transition-all duration-200 shrink-0" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  download
                </span>
                <span>
                  Télécharger convocation
                </span>
              </button>
            </article>
            <article className="exam-card bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-5 transition-all duration-200 hover:translate-y-[-2px]" data-status="upcoming" data-title="Architecture des Systèmes Salle B-204">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-surface-container-low text-on-surface flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">
                    memory
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center flex-wrap gap-2">
                    <h2 className="font-title-md text-title-md text-on-surface">
                      Architecture des Systèmes
                    </h2>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[14px]">
                        check_circle
                      </span>
                      {"Convocation prête"}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-body-md text-body-md text-on-surface-variant">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px]">
                        calendar_today
                      </span>
                      {"Mer. 26 Mars 2025"}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px]">
                        schedule
                      </span>
                      {"08h30–10h30"}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px]">
                        location_on
                      </span>
                      {"Salle B-204"}
                    </span>
                  </div>
                  <p className="font-label-sm text-label-sm text-on-surface mt-0.5">
                    {"Place :"}
                    <span className="font-semibold">
                      Table 05
                    </span>
                  </p>
                </div>
              </div>
              <button className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-label-lg text-label-lg px-5 py-2.5 rounded-full hover:bg-primary-container transition-all duration-200 shrink-0" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  download
                </span>
                <span>
                  Télécharger convocation
                </span>
              </button>
            </article>
            <div className="hidden bg-surface-container-lowest rounded-lg p-10 text-center ambient-shadow" id="empty-state">
              <span className="material-symbols-outlined text-[36px] text-on-surface-variant mb-2">
                event_busy
              </span>
              <p className="font-title-md text-title-md text-on-surface">
                Aucune épreuve trouvée
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                Essayez de modifier votre filtre ou votre recherche.
              </p>
            </div>
          </div>
          <aside className="lg:col-span-4 bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-2xl bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]">
                  info
                </span>
              </span>
              <div>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Consignes aux candidats
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Règlement de la session d'examens
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-surface-container-low">
                <span className="w-8 h-8 rounded-xl bg-surface-container-lowest text-primary flex items-center justify-center shrink-0 ambient-shadow">
                  <span className="material-symbols-outlined text-[18px]">
                    badge
                  </span>
                </span>
                <div>
                  <p className="font-label-lg text-label-lg text-on-surface">
                    Pièce d'identité & carte étudiante obligatoires
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    {"Présentez vos deux justificatifs originaux à l'entrée de la salle."}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-surface-container-low">
                <span className="w-8 h-8 rounded-xl bg-surface-container-lowest text-primary flex items-center justify-center shrink-0 ambient-shadow">
                  <span className="material-symbols-outlined text-[18px]">
                    timer
                  </span>
                </span>
                <div>
                  <p className="font-label-lg text-label-lg text-on-surface">
                    Arrivée 15 min avant le début
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    {"L'accès aux amphithéâtres et salles est fermé dès la distribution des sujets."}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-surface-container-low">
                <span className="w-8 h-8 rounded-xl bg-surface-container-lowest text-primary flex items-center justify-center shrink-0 ambient-shadow">
                  <span className="material-symbols-outlined text-[18px]">
                    calculate
                  </span>
                </span>
                <div>
                  <p className="font-label-lg text-label-lg text-on-surface">
                    Matériel autorisé : calculatrice non programmable uniquement
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    {"Téléphones, montres connectées et documents personnels doivent rester dans votre sac."}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </section>
      </main>
    </div>
    <div className="fixed bottom-6 right-6 z-50 hidden items-center gap-3 bg-primary-container text-on-primary px-5 py-3.5 rounded-full ambient-shadow transition-all duration-200" id="toast">
      <span className="material-symbols-outlined text-[20px] text-tertiary-fixed-dim">
        check_circle
      </span>
      <span className="font-label-lg text-label-lg" id="toast-message"></span>
    </div>
    </div>
  );
}
