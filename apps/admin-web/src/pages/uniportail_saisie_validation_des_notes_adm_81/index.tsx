/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_saisie_validation_des_notes_adm_81/code.html — ne pas éditer à la main. */
export default function SaisieValidationDesNotesAdm81Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-6">
        <a className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight" href="#" title="UniPortail">
          {"U"}
        </a>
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
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest ambient-shadow px-4 py-2 flex items-center justify-around">
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-2xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Accueil
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-2xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-2xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Agenda
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-2xl text-primary font-bold bg-surface-container-low" href="#">
        <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes
        </span>
      </a>
    </nav>
    <div className="md:pl-20 min-h-screen flex flex-col">
      <header className="w-full bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-6 flex-1">
            <div className="flex items-center gap-2">
              <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
                UniPortail
              </span>
              <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                Administration
              </span>
            </div>
            <div className="hidden sm:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-full max-w-xs ambient-shadow">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2">
                search
              </span>
              <input className="bg-transparent border-0 focus:ring-0 p-0 text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant/70 w-full" placeholder="Rechercher un cours, un étudiant..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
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
            <div className="flex items-center gap-3 pl-2">
              <img className="w-10 h-10 rounded-full object-cover ambient-shadow" data-alt="Portrait studio professionnel d'un doyen d'université français souriant, portant une veste sombre élégante sur une chemise claire. Lumière douce et neutre de type éditorial minimaliste, arrière-plan gris clair épuré #F8F9FA, style photographique moderne et chaleureux." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrTw1yIqXsWDNsT5dy0R8hKhbnCRqLDi7NMXhY2AQYsHlLH2UoxUj1nrUISBhKYx9trG2JF32fIWBkEZ-mOGa8UEeD4Hy3_8qzJoVHtFirfTeKBjoLASk8va2LuTV5jb3Qk-58cLlYnk9uk-5FXLxenxR3t7dYE3fsq-hXmoYkmuW6B3DiTwG1x9UkwhFaVTmZ8ddN9bRkCkoZEtv6exugAbX5XqgW_bk9X8_rDDw" />
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 pt-2 space-y-6">
        <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-2 font-label-sm text-label-sm text-on-surface-variant">
          <a className="hover:text-on-surface transition-colors" href="#">
            Évaluations
          </a>
          <span className="material-symbols-outlined text-[16px] text-outline">
            chevron_right
          </span>
          <a className="hover:text-on-surface transition-colors" href="#">
            INF301 - Algorithmique avancée
          </a>
          <span className="material-symbols-outlined text-[16px] text-outline">
            chevron_right
          </span>
          <span className="text-on-surface font-semibold">
            Partiel S5
          </span>
        </nav>
        <section className="bg-primary-container text-on-primary rounded-lg p-6 md:p-8 relative overflow-hidden">
          <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-tertiary-fixed-dim/10 pointer-events-none"></div>
          <div className="absolute right-24 -bottom-16 w-40 h-40 rounded-full bg-secondary-container/10 pointer-events-none"></div>
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-on-primary/10 text-tertiary-fixed-dim font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-[16px]">
                  verified
                </span>
                <span>
                  Session Automne · ADM-81
                </span>
              </div>
              <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-md md:text-headline-md text-on-primary">
                {"Saisie des notes — Partiel Algorithmique avancée (INF301)"}
              </h1>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-on-primary/10 text-on-primary font-label-lg text-label-lg">
                  <span className="material-symbols-outlined text-[18px] text-tertiary-fixed-dim">
                    balance
                  </span>
                  <span>
                    Coef. 3
                  </span>
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-on-primary/10 text-on-primary font-label-lg text-label-lg">
                  <span className="material-symbols-outlined text-[18px] text-tertiary-fixed-dim">
                    straighten
                  </span>
                  <span>
                    Barème /20
                  </span>
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-on-primary/10 text-on-primary font-label-lg text-label-lg">
                  <span className="material-symbols-outlined text-[18px] text-tertiary-fixed-dim">
                    groups
                  </span>
                  <span>
                    85 étudiants
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-on-primary/10 hover:bg-on-primary/20 text-on-primary font-label-lg text-label-lg transition-all duration-200" type="button">
                <span className="material-symbols-outlined text-[20px]">
                  upload_file
                </span>
                <span>
                  Importer CSV
                </span>
              </button>
              <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-tertiary-fixed-dim hover:bg-tertiary-fixed text-on-tertiary-fixed font-label-lg text-label-lg transition-all duration-200" id="lockBtn" type="button">
                <span className="material-symbols-outlined text-[20px]" id="lockIcon">
                  lock
                </span>
                <span id="lockText">
                  Valider & verrouiller
                </span>
              </button>
            </div>
          </div>
        </section>
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Moyenne de la classe
              </span>
              <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined text-[20px]">
                  analytics
                </span>
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-headline-md text-headline-md text-on-surface">
                13,42
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                / 20
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant">
              <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></span>
              <span>
                +0,8 pt vs semestre précédent
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Note max
              </span>
              <div className="w-10 h-10 rounded-full bg-tertiary-fixed/50 flex items-center justify-center text-on-tertiary-fixed">
                <span className="material-symbols-outlined text-[20px]">
                  emoji_events
                </span>
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-headline-md text-headline-md text-on-surface">
                19,5
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                / 20
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant">
              <span>
                2 étudiants ≥ 19,0
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Note min
              </span>
              <div className="w-10 h-10 rounded-full bg-secondary-fixed/60 flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[20px]">
                  trending_down
                </span>
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-headline-md text-headline-md text-on-surface">
                5,0
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                / 20
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant">
              <span>
                Hors absences non notées
              </span>
            </div>
          </div>
          <div className="bg-secondary-container rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4 text-on-secondary-container">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-secondary-fixed">
                Taux de réussite
              </span>
              <div className="w-10 h-10 rounded-full bg-surface-container-lowest/30 flex items-center justify-center text-on-secondary-fixed">
                <span className="material-symbols-outlined text-[20px]">
                  task_alt
                </span>
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-headline-md text-headline-md text-on-secondary-fixed">
                82 %
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-on-secondary-fixed">
              <span>
                70 / 85 étudiants ≥ 10/20
              </span>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-4 md:p-5 ambient-shadow flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <span className="material-symbols-outlined text-on-surface-variant text-[20px] absolute left-4 top-1/2 -translate-y-1/2">
              search
            </span>
            <input className="w-full pl-11 pr-4 py-2.5 rounded-full bg-surface-container-low border-0 focus:ring-2 focus:ring-primary text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant/70" id="studentSearch" placeholder="Rechercher par nom ou matricule..." type="text" />
          </div>
          <div aria-label="Filtrer les étudiants" className="flex flex-wrap items-center gap-2" role="tablist">
            <button className="filter-pill px-4 py-2 rounded-full font-label-lg text-label-lg bg-primary text-on-primary transition-all duration-200" data-filter="all" type="button">
              {"Tous (85)"}
            </button>
            <button className="filter-pill px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-all duration-200" data-filter="entered" type="button">
              {"Saisis (78)"}
            </button>
            <button className="filter-pill px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-all duration-200" data-filter="absent" type="button">
              {"Absents (4)"}
            </button>
            <button className="filter-pill px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-all duration-200" data-filter="pending" type="button">
              {"Non saisis (3)"}
            </button>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg ambient-shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low/70 text-on-surface-variant font-label-sm text-label-sm">
                  <th className="py-4 px-6">
                    Étudiant
                  </th>
                  <th className="py-4 px-4 w-36">
                    Note (/20)
                  </th>
                  <th className="py-4 px-4 w-52">
                    Statut
                  </th>
                  <th className="py-4 px-6">
                    Appréciation / Commentaire
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low" id="gradesTableBody">
                <tr className="student-row hover:bg-surface-container-low/40 transition-colors" data-name="camille laurent 20240118" data-status="entered">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <img className="w-10 h-10 rounded-full object-cover shrink-0" data-alt="Portrait d'une étudiante universitaire souriante aux cheveux châtains, portant un pull léger minimaliste. Lumière naturelle douce, arrière-plan clair et épuré #F8F9FA, esthétique éditoriale moderne et chaleureuse." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQh2nXRF5h_R0DXwuCtGp0HxAynwvd8Cp4IjDSxX3nH6zhw56sHKYUJ4gxfpamyO4LmyRCw1PwMKXUnTYHokvV1RjYtFMC0KOGpUWTVm2DA3cZMa0yo3xJ0SaZmY8x5Dv9zn9J0Nn4n-KwvLszZBKGk0kavwsvEhtvzbXqreKIVNB-WhTSYELH4JAI6XrLxNCgZUSipo6aXQ7fjcZLfx-Dx9ZkP7NYCXRPB0XAW-4" />
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          Camille Laurent
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          Matricule #20240118
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-1.5 bg-surface-container-low rounded-xl px-3 py-2 w-28 focus-within:ring-2 focus-within:ring-primary">
                      <input className="grade-input w-full bg-transparent border-0 p-0 focus:ring-0 font-label-lg text-label-lg text-on-surface text-right" max="20" min="0" step="0.5" type="number" value="17.5" />
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        /20
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <select className="status-select w-full rounded-full bg-surface-container-low border-0 py-2 px-3.5 font-label-sm text-label-sm text-on-surface focus:ring-2 focus:ring-primary">
                      <option selected value="Présent">
                        Présent
                      </option>
                      <option value="Absent justifié">
                        Absent justifié
                      </option>
                      <option value="Absent injustifié">
                        Absent injustifié
                      </option>
                    </select>
                  </td>
                  <td className="py-4 px-6">
                    <input className="comment-input w-full rounded-xl bg-surface-container-low/70 border-0 py-2 px-3.5 font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary" type="text" value="Très bonne maîtrise des graphes et de la complexité." />
                  </td>
                </tr>
                <tr className="student-row hover:bg-surface-container-low/40 transition-colors" data-name="lucas moreau 20240204" data-status="entered">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <img className="w-10 h-10 rounded-full object-cover shrink-0" data-alt="Portrait d'un jeune étudiant universitaire français, regard confiant, portant une chemise casual. Éclairage doux de studio sur fond gris très clair #F8F9FA, style photographique moderne et épuré." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSYe1FV6r5Gbna2sIbL0w8rTzu3iwld5q7jlHScF_-HShU-dmLfmL63J4oChWKinDe6qtOPAfT5pmu4bKLArN36rzQzA7WvJ1mKYNmUoef12J7B1N0m2dVbbl89k_dsvllFwdilq4kZHvD4kMnDir7Jz3a_E-SLqxkE9umJ6IeObGkfBeaiEatS2SzWXfBVv6g_p2C-wT1yZpw6xSfnerXCZ0LphET23-z_xWwFjg" />
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          Lucas Moreau
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          Matricule #20240204
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-1.5 bg-surface-container-low rounded-xl px-3 py-2 w-28 focus-within:ring-2 focus-within:ring-primary">
                      <input className="grade-input w-full bg-transparent border-0 p-0 focus:ring-0 font-label-lg text-label-lg text-on-surface text-right" max="20" min="0" step="0.5" type="number" value="19.5" />
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        /20
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <select className="status-select w-full rounded-full bg-surface-container-low border-0 py-2 px-3.5 font-label-sm text-label-sm text-on-surface focus:ring-2 focus:ring-primary">
                      <option selected value="Présent">
                        Présent
                      </option>
                      <option value="Absent justifié">
                        Absent justifié
                      </option>
                      <option value="Absent injustifié">
                        Absent injustifié
                      </option>
                    </select>
                  </td>
                  <td className="py-4 px-6">
                    <input className="comment-input w-full rounded-xl bg-surface-container-low/70 border-0 py-2 px-3.5 font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary" type="text" value="Copie remarquable, démonstrations rigoureuses." />
                  </td>
                </tr>
                <tr className="student-row hover:bg-surface-container-low/40 transition-colors" data-name="sarah benali 20240342" data-status="absent">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <img className="w-10 h-10 rounded-full object-cover shrink-0" data-alt="Portrait d'une étudiante universitaire souriante, cheveux bouclés, veste beige moderne. Lumière naturelle douce, fond neutre clair #F8F9FA, style éditorial contemporain." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_Q8_HSs9sG-l_4y8Rk8bxgpkYP31pW_ysT4020Dl9DOp-583p5efLDOrxqwTk9bexMSdGbJsEAZ7MjyVrsixjte5JjSuY5QgqsjaEsharZbu1VXnBXYPJ_LF0rWAnvcj60wNK6j4tzPcI6DVLsawy5AUOFQLW3oxBvmuuhCbOc9r-OXhNnYIAR_1Bz5aIh6ymu3zHnrvsj0S-Jbb036iZsxk3figfwm02DMghVtw" />
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          Sarah Benali
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          Matricule #20240342
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-1.5 bg-surface-container-low/50 rounded-xl px-3 py-2 w-28">
                      <input className="grade-input w-full bg-transparent border-0 p-0 focus:ring-0 font-label-lg text-label-lg text-on-surface-variant text-right" disabled max="20" min="0" placeholder="—" step="0.5" type="number" />
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        /20
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <select className="status-select w-full rounded-full bg-tertiary-fixed/50 border-0 py-2 px-3.5 font-label-sm text-label-sm text-on-tertiary-fixed focus:ring-2 focus:ring-primary">
                      <option value="Présent">
                        Présent
                      </option>
                      <option selected value="Absent justifié">
                        Absent justifié
                      </option>
                      <option value="Absent injustifié">
                        Absent injustifié
                      </option>
                    </select>
                  </td>
                  <td className="py-4 px-6">
                    <input className="comment-input w-full rounded-xl bg-surface-container-low/70 border-0 py-2 px-3.5 font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary" type="text" value="Certificat médical reçu le 12/11 — rattrapage prévu." />
                  </td>
                </tr>
                <tr className="student-row hover:bg-surface-container-low/40 transition-colors" data-name="thomas girard 20240415" data-status="pending">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <img className="w-10 h-10 rounded-full object-cover shrink-0" data-alt="Portrait d'un étudiant universitaire portant des lunettes fines et un sweat-shirt sombre. Éclairage doux et équilibré, fond gris clair minimaliste #F8F9FA, style campus moderne." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_eqCGLKUGTOrl_WDaWTXAZaFYaD_Qdk3IeXD9VYHpZ66k_MyKWhxEb7NacutfmTTkYCcrZsB_K5M5tKIEl9mUAC87pT2NuJwAMlu6YzRhCJi69srxCLkILDJu7yNVXO73DxWDR77r4xcEiwrc6nn5TKZfti7573h3qF5qJ70euOY7nP7LardE2VuRC307lmTByC81vSVgkpimKyfdXj_W7Py9i6aK1sx7cyfCngo" />
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          Thomas Girard
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          Matricule #20240415
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-1.5 bg-surface-container-low rounded-xl px-3 py-2 w-28 focus-within:ring-2 focus-within:ring-secondary-container">
                      <input className="grade-input w-full bg-transparent border-0 p-0 focus:ring-0 font-label-lg text-label-lg text-on-surface text-right" max="20" min="0" placeholder="0,0" step="0.5" type="number" />
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        /20
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <select className="status-select w-full rounded-full bg-surface-container-low border-0 py-2 px-3.5 font-label-sm text-label-sm text-on-surface focus:ring-2 focus:ring-primary">
                      <option selected value="Présent">
                        Présent
                      </option>
                      <option value="Absent justifié">
                        Absent justifié
                      </option>
                      <option value="Absent injustifié">
                        Absent injustifié
                      </option>
                    </select>
                  </td>
                  <td className="py-4 px-6">
                    <input className="comment-input w-full rounded-xl bg-surface-container-low/70 border-0 py-2 px-3.5 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:ring-2 focus:ring-primary" placeholder="Ajouter une appréciation..." type="text" />
                  </td>
                </tr>
                <tr className="student-row hover:bg-surface-container-low/40 transition-colors" data-name="chloe petit 20240509" data-status="absent">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <img className="w-10 h-10 rounded-full object-cover shrink-0" data-alt="Portrait d'une jeune étudiante universitaire aux cheveux blonds, expression sereine, vêtue d'un col roulé noir minimaliste. Lumière douce de studio, fond clair #F8F9FA." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCp39s-TXG_uV8010atulFguC0WS6lXBLq-YSNo9wygAQ6hSo7gyVb407D61fYSFzqA1f5VjIgq5QHxQ6o8IUy6ySuPsmtg2bLAtRjcFdXKDDQv9uCntWo2KsWIzKI4Qr8nAgdWteKxa1pqF8DN-IKzDU7aSZ2ivHLAq2BmMPvF-TCL_plLQ3UmhoOR3fM29B-BVaC_XPz6JBZeKwEI2aWZ_MNmy5Dquf5lyUmElbY" />
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          Chloé Petit
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          Matricule #20240509
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-1.5 bg-surface-container-low/50 rounded-xl px-3 py-2 w-28">
                      <input className="grade-input w-full bg-transparent border-0 p-0 focus:ring-0 font-label-lg text-label-lg text-error text-right" disabled max="20" min="0" step="0.5" type="number" value="0" />
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        /20
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <select className="status-select w-full rounded-full bg-error-container border-0 py-2 px-3.5 font-label-sm text-label-sm text-on-error-container focus:ring-2 focus:ring-primary">
                      <option value="Présent">
                        Présent
                      </option>
                      <option value="Absent justifié">
                        Absent justifié
                      </option>
                      <option selected value="Absent injustifié">
                        Absent injustifié
                      </option>
                    </select>
                  </td>
                  <td className="py-4 px-6">
                    <input className="comment-input w-full rounded-xl bg-surface-container-low/70 border-0 py-2 px-3.5 font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary" type="text" value="Absence non justifiée à l'épreuve." />
                  </td>
                </tr>
                <tr className="student-row hover:bg-surface-container-low/40 transition-colors" data-name="amine khelifi 20240621" data-status="entered">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <img className="w-10 h-10 rounded-full object-cover shrink-0" data-alt="Portrait d'un étudiant universitaire souriant, barbe courte soignée, veste en jean sombre sur t-shirt blanc. Éclairage naturel doux, arrière-plan gris clair #F8F9FA." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2csR62AjI47LVI1gI1Pyk94hPgPX16KXL3Uh45wQZEqWrjBkLvyz_PrVcAYxMp6DStOEpGs-Q5T0ioXCljgRb7kPyH1tFhMpu1LBiM9Sgnzu4BHGZFOXqzUWXrZEbAtQ9u_h7n4ZJwhUyn2a72PktMaZaUUcwUA0XDx_GoTctvw5bFa8JYETE5D39jw0DOwxzt-tuAlmvmY-B3130Ab6a-LZfHsY_uWNbHXtcYJQ" />
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          Amine Khelifi
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          Matricule #20240621
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-1.5 bg-surface-container-low rounded-xl px-3 py-2 w-28 focus-within:ring-2 focus-within:ring-primary">
                      <input className="grade-input w-full bg-transparent border-0 p-0 focus:ring-0 font-label-lg text-label-lg text-on-surface text-right" max="20" min="0" step="0.5" type="number" value="12.0" />
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        /20
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <select className="status-select w-full rounded-full bg-surface-container-low border-0 py-2 px-3.5 font-label-sm text-label-sm text-on-surface focus:ring-2 focus:ring-primary">
                      <option selected value="Présent">
                        Présent
                      </option>
                      <option value="Absent justifié">
                        Absent justifié
                      </option>
                      <option value="Absent injustifié">
                        Absent injustifié
                      </option>
                    </select>
                  </td>
                  <td className="py-4 px-6">
                    <input className="comment-input w-full rounded-xl bg-surface-container-low/70 border-0 py-2 px-3.5 font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary" type="text" value="Ensemble correct, attention aux cas limites." />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 bg-surface-container-low/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-body-sm text-body-sm text-on-surface-variant">
            <span>
              Affichage de 
              <strong className="text-on-surface">
                6
              </strong>
               sur 
              <strong className="text-on-surface">
                85
              </strong>
               étudiants
            </span>
            <div className="flex items-center gap-2">
              <button className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest ambient-shadow text-on-surface hover:bg-surface-container transition-colors" type="button">
                Précédent
              </button>
              <span className="px-3 py-1.5 rounded-full bg-primary text-on-primary font-label-sm text-label-sm">
                1
              </span>
              <button className="px-3 py-1.5 rounded-full hover:bg-surface-container transition-colors" type="button">
                2
              </button>
              <button className="px-3 py-1.5 rounded-full hover:bg-surface-container transition-colors" type="button">
                3
              </button>
              <button className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest ambient-shadow text-on-surface hover:bg-surface-container transition-colors" type="button">
                Suivant
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
    <div className="fixed bottom-20 md:bottom-6 right-6 z-50 hidden items-center gap-3 px-5 py-3.5 rounded-full bg-primary-container text-on-primary ambient-shadow font-label-lg text-label-lg transition-all duration-300" id="toast">
      <span className="material-symbols-outlined text-tertiary-fixed-dim text-[20px]">
        check_circle
      </span>
      <span id="toastMessage">
        Action effectuée
      </span>
    </div>
    </div>
  );
}
