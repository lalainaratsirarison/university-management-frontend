/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_d_lib_rations_jurys_adm_82/code.html — ne pas éditer à la main. */
export default function DLibRationsJurysAdm82Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-6">
        <a className="w-11 h-11 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm transition-all duration-200 hover:opacity-90" href="#" title="UniPortail — Administration">
          {"U"}
        </a>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-3 mt-4">
          <a className="group relative w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined">
              dashboard
            </span>
            <span className="sr-only">
              Tableau de bord
            </span>
          </a>
          <a className="group relative w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Étudiants">
            <span className="material-symbols-outlined">
              school
            </span>
            <span className="sr-only">
              Étudiants
            </span>
          </a>
          <a className="group relative w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Emploi du temps">
            <span className="material-symbols-outlined">
              calendar_month
            </span>
            <span className="sr-only">
              Emploi du temps
            </span>
          </a>
          <a aria-current="page" className="group relative w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest ambient-shadow-sm text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
              grading
            </span>
            <span className="sr-only">
              Notes & Examens
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-3">
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined">
            settings
          </span>
          <span className="sr-only">
            Paramètres
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
          <span className="sr-only">
            Déconnexion
          </span>
        </a>
      </div>
    </aside>
    <div className="md:pl-20 pb-24 md:pb-12">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-4 md:gap-8 flex-1">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-full max-w-xs ambient-shadow-sm">
              <span className="material-symbols-outlined text-on-surface-variant mr-2 text-body-lg">
                search
              </span>
              <input className="bg-transparent border-none p-0 text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant focus:ring-0 w-full" id="globalSearchInput" placeholder="Rechercher un étudiant, matricule..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="notifications" className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 relative" type="button">
              <span className="material-symbols-outlined">
                notifications
              </span>
              <span className="w-2 h-2 rounded-full bg-secondary-container absolute top-2.5 right-2.5"></span>
            </button>
            <button aria-label="help_outline" className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover bg-surface-container" data-alt="Portrait éditorial du Doyen de l'université dans un bureau moderne et lumineux, vêtu d'un blazer sombre élégant sur une chemise claire. L'ambiance est sereine, académique et contemporaine, avec un éclairage doux et naturel, des tons blancs et gris neutres rehaussés de subtiles touches chaudes." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwXTnFlYhMWOhh7MDcpAwZgE0MBa4H3weXvMvdcpT9PeCfAJDWe-Bv8pm7N9sb2eYEoHrQ4AS-w4_TCGRiGihXBhHxe0W8wvGepDnXGCGFIJRmNzTgQfqp81kM2j9-wepbdD9O0IJKNkCMDl-0zWy3z7pRW7ak131vLKDMMueGjtpjLpO-Eeroxbjl7ACF45xIzicVbmEILBTqdgPq3bBH5qAEns2NhwOwOEMYnMs" />
              <div className="hidden lg:flex flex-col">
                <span className="font-label-lg text-label-lg text-on-surface">
                  Pr. Laurent Moreau
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Administration
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 md:px-8 pt-4 space-y-8">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              <span>
                ADM-82 · Évaluations & notes
              </span>
            </div>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {"Délibérations & jurys"}
            </h1>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="relative">
                <label className="sr-only" htmlFor="classeSelect">
                  Classe
                </label>
                <select className="appearance-none bg-surface-container-lowest text-on-surface font-label-lg text-label-lg rounded-full pl-4 pr-10 py-2.5 ambient-shadow-sm border-none focus:ring-2 focus:ring-primary cursor-pointer" id="classeSelect">
                  <option selected value="L3 Info - Groupe A">
                    L3 Info - Groupe A
                  </option>
                  <option value="L3 Info - Groupe B">
                    L3 Info - Groupe B
                  </option>
                  <option value="M1 Data Science">
                    M1 Data Science
                  </option>
                </select>
                <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
                  expand_more
                </span>
              </div>
              <div className="relative">
                <label className="sr-only" htmlFor="semestreSelect">
                  Semestre
                </label>
                <select className="appearance-none bg-surface-container-lowest text-on-surface font-label-lg text-label-lg rounded-full pl-4 pr-10 py-2.5 ambient-shadow-sm border-none focus:ring-2 focus:ring-primary cursor-pointer" id="semestreSelect">
                  <option selected value="Semestre 5 · 2024-2025">
                    Semestre 5 · 2024-2025
                  </option>
                  <option value="Semestre 4 · 2023-2024">
                    Semestre 4 · 2023-2024
                  </option>
                </select>
                <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
                  expand_more
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg ambient-shadow-sm hover:bg-surface-container-low transition-all duration-200" id="exportPvBtn" type="button">
              <span className="material-symbols-outlined">
                picture_as_pdf
              </span>
              <span>
                Exporter PV de jury
              </span>
            </button>
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg hover:opacity-90 transition-all duration-200" id="publishResultsBtn" type="button">
              <span className="material-symbols-outlined text-tertiary-fixed-dim">
                campaign
              </span>
              <span>
                Publier les résultats
              </span>
            </button>
          </div>
        </section>
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="bg-primary-container text-on-primary rounded-lg p-6 flex flex-col justify-between min-h-[168px]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-primary-fixed-dim">
                Admis
              </span>
              <div className="w-10 h-10 rounded-full bg-tertiary-container flex items-center justify-center text-tertiary-fixed-dim">
                <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
                  verified
                </span>
              </div>
            </div>
            <div className="mt-4">
              <p className="font-headline-md text-headline-md text-on-primary">
                72 étudiants
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm">
                  84,7 %
                </span>
                <span className="font-body-sm text-body-sm text-primary-fixed-dim">
                  de la promotion
                </span>
              </div>
            </div>
          </article>
          <article className="bg-secondary-container text-on-secondary-fixed rounded-lg p-6 flex flex-col justify-between min-h-[168px]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-secondary-fixed">
                Ajournés / Rattrapage
              </span>
              <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed-variant">
                <span className="material-symbols-outlined">
                  pending_actions
                </span>
              </div>
            </div>
            <div className="mt-4">
              <p className="font-headline-md text-headline-md text-on-secondary-fixed">
                11 étudiants
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container-lowest text-on-secondary-fixed-variant font-label-sm text-label-sm">
                  Session 2 requise
                </span>
              </div>
            </div>
          </article>
          <article className="bg-surface-container-lowest text-on-surface rounded-lg p-6 flex flex-col justify-between min-h-[168px] ambient-shadow">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Moyenne de promotion
              </span>
              <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined">
                  analytics
                </span>
              </div>
            </div>
            <div className="mt-4">
              <p className="font-headline-md text-headline-md text-on-surface">
                12,85 / 20
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  +0,42 pts vs S4
                </span>
              </div>
            </div>
          </article>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Décisions du jury par étudiant
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                Vérifiez les moyennes, crédits ECTS et ajustez les décisions avant publication.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2" id="filterChips">
              <button className="filter-chip px-3.5 py-1.5 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm transition-all duration-200" data-filter="all" type="button">
                Tous
              </button>
              <button className="filter-chip px-3.5 py-1.5 rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-container font-label-sm text-label-sm transition-all duration-200" data-filter="Admis" type="button">
                Admis
              </button>
              <button className="filter-chip px-3.5 py-1.5 rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-container font-label-sm text-label-sm transition-all duration-200" data-filter="Rattrapage" type="button">
                Rattrapage
              </button>
              <button className="filter-chip px-3.5 py-1.5 rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-container font-label-sm text-label-sm transition-all duration-200" data-filter="Ajourné" type="button">
                Ajourné
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-on-surface-variant font-label-sm text-label-sm">
                  <th className="pb-4 pl-2">
                    Étudiant
                  </th>
                  <th className="pb-4">
                    Moyenne S5
                  </th>
                  <th className="pb-4">
                    Crédits ECTS
                  </th>
                  <th className="pb-4">
                    Compensation appliquée
                  </th>
                  <th className="pb-4 pr-2 text-right">
                    Décision du jury
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low" id="deliberationTableBody">
                <tr className="student-row group hover:bg-surface-container-low transition-colors duration-150" data-decision="Admis" data-matricule="ETU-2024-014" data-name="Camille Bernard">
                  <td className="py-4 pl-2">
                    <div className="flex items-center gap-3">
                      <img alt="Camille Bernard" className="w-10 h-10 rounded-full object-cover bg-surface-container" data-alt="Portrait d'une jeune étudiante en informatique souriante sur un campus universitaire moderne et lumineux, lumière naturelle douce, style éditorial épuré avec arrière-plan neutre et tons clairs." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8Z6_Gi1Hos-YcXebsApFkNoB-9WePakb8ms9MSq8289Owsvx488IAITW4n9psHIRhGh2vhACUTPGYElLnS3R0QJT5NexvLVbWDba7bkk7U_k2HonWczY1Mffn7P4YJnG9Zn4E0j4NWLwhDK3MK_XiLO-oMJ8_GoXfUBVHzhiDEe5XR8NAhllXP7CUrdrgE5805PSj1LOi_vKtTRt_mEbTLRMhdYGqhUOdrasuYv8" />
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Camille Bernard
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          ETU-2024-014
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 font-title-md text-title-md text-on-surface">
                    15,40 / 20
                  </td>
                  <td className="py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      30 / 30
                    </span>
                  </td>
                  <td className="py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                      Aucune
                    </span>
                  </td>
                  <td className="py-4 pr-2 text-right">
                    <select aria-label="Décision du jury pour Camille Bernard" className="decision-select appearance-none bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm rounded-full px-4 py-1.5 border-none focus:ring-2 focus:ring-primary cursor-pointer">
                      <option selected value="Admis">
                        Admis
                      </option>
                      <option value="Admis par compensation">
                        Admis par compensation
                      </option>
                      <option value="Rattrapage">
                        Rattrapage
                      </option>
                      <option value="Ajourné">
                        Ajourné
                      </option>
                    </select>
                  </td>
                </tr>
                <tr className="student-row group hover:bg-surface-container-low transition-colors duration-150" data-decision="Admis par compensation" data-matricule="ETU-2024-089" data-name="Lucas Petit">
                  <td className="py-4 pl-2">
                    <div className="flex items-center gap-3">
                      <img alt="Lucas Petit" className="w-10 h-10 rounded-full object-cover bg-surface-container" data-alt="Portrait d'un jeune étudiant universitaire portant des lunettes légères dans un espace de coworking académique lumineux, style minimaliste éditorial avec palette blanche et grise." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkH5V-of8YkYucvz9akUcXmwdCmdKOG8JAmR3R34LxK8o7cOugL23xvkkyOTL2HC98tslcqoo1ZYo2jXKcTFl_B0mPw_TWDY1r8yeQUeencKXc6TqV7vy-vWirUl5ZDqEOnJ6OEfNvirOGfj8pmwhbOEA0oJ4wysCN_nX1TRc7pv6Jv58xYyy3oKFLFf9ZFObIrLUMGK0ju5vVRXfi_WVFObF7KsnFoCTCrZbBFXk" />
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Lucas Petit
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          ETU-2024-089
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 font-title-md text-title-md text-on-surface">
                    10,35 / 20
                  </td>
                  <td className="py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      30 / 30
                    </span>
                  </td>
                  <td className="py-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-body-sm">
                        balance
                      </span>
                      {"Compensation S5"}
                    </span>
                  </td>
                  <td className="py-4 pr-2 text-right">
                    <select aria-label="Décision du jury pour Lucas Petit" className="decision-select appearance-none bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm rounded-full px-4 py-1.5 border-none focus:ring-2 focus:ring-primary cursor-pointer">
                      <option value="Admis">
                        Admis
                      </option>
                      <option selected value="Admis par compensation">
                        Admis par compensation
                      </option>
                      <option value="Rattrapage">
                        Rattrapage
                      </option>
                      <option value="Ajourné">
                        Ajourné
                      </option>
                    </select>
                  </td>
                </tr>
                <tr className="student-row group hover:bg-surface-container-low transition-colors duration-150" data-decision="Rattrapage" data-matricule="ETU-2024-112" data-name="Inès Benali">
                  <td className="py-4 pl-2">
                    <div className="flex items-center gap-3">
                      <img alt="Inès Benali" className="w-10 h-10 rounded-full object-cover bg-surface-container" data-alt="Portrait d'une étudiante universitaire concentrée et souriante dans une bibliothèque moderne baignée de lumière naturelle, esthétique épurée aux tons clairs et neutres." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdH2JhkwF3BMd3PazdT_n6VmKVNDq1ijbVAOUOGfwh12LzseHKU-68NpVeLFXiPD-x9IC6h0ZGQ7w2FTOc3KFYbHqELSFCwDnKbm6TvP92QyklqE8rvHvwgzLQzRzw7kFz_VB7txe94nHmuRAkDvXvVHpK3_pfPTcwbwv77HTk8EOWJQGfkvN9KCxHIrBP_mOfSbKyKYz18lLp1BOxk48PY2BGG_nC6awSNQ6YHWA" />
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Inès Benali
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          ETU-2024-112
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 font-title-md text-title-md text-on-surface">
                    09,45 / 20
                  </td>
                  <td className="py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
                      24 / 30
                    </span>
                  </td>
                  <td className="py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                      Non éligible
                    </span>
                  </td>
                  <td className="py-4 pr-2 text-right">
                    <select aria-label="Décision du jury pour Inès Benali" className="decision-select appearance-none bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm rounded-full px-4 py-1.5 border-none focus:ring-2 focus:ring-primary cursor-pointer">
                      <option value="Admis">
                        Admis
                      </option>
                      <option value="Admis par compensation">
                        Admis par compensation
                      </option>
                      <option selected value="Rattrapage">
                        Rattrapage
                      </option>
                      <option value="Ajourné">
                        Ajourné
                      </option>
                    </select>
                  </td>
                </tr>
                <tr className="student-row group hover:bg-surface-container-low transition-colors duration-150" data-decision="Ajourné" data-matricule="ETU-2024-047" data-name="Thomas Lefèvre">
                  <td className="py-4 pl-2">
                    <div className="flex items-center gap-3">
                      <img alt="Thomas Lefèvre" className="w-10 h-10 rounded-full object-cover bg-surface-container" data-alt="Portrait d'un étudiant universitaire en sweat sombre minimaliste sur un fond architectural blanc et gris clair, éclairage naturel doux, style éditorial contemporain." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8Zio0bzaJIjLJA_G-DrukdhGuYa53P4r9Z7eZUzW_0CEg55x7krCyt6fiCoDfoAi2qqwcLzOmnXQUpLM2pxSC8RO3lJTJ2xF9q6MZDzdxYxyTphJjVkARodtKSIdxEJ3KBlkcyjrIIexChq0LpmMqVeHZnpxRZPbR3YttfsdkGUP6ZqpFjzcsunR1tmGO9OqQfYa9PAwNUPU73NHNax_z0qiABDm50nL7LVGLoI0" />
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Thomas Lefèvre
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          ETU-2024-047
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 font-title-md text-title-md text-on-surface">
                    07,80 / 20
                  </td>
                  <td className="py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm">
                      18 / 30
                    </span>
                  </td>
                  <td className="py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                      Non éligible
                    </span>
                  </td>
                  <td className="py-4 pr-2 text-right">
                    <select aria-label="Décision du jury pour Thomas Lefèvre" className="decision-select appearance-none bg-error-container text-on-error-container font-label-sm text-label-sm rounded-full px-4 py-1.5 border-none focus:ring-2 focus:ring-primary cursor-pointer">
                      <option value="Admis">
                        Admis
                      </option>
                      <option value="Admis par compensation">
                        Admis par compensation
                      </option>
                      <option value="Rattrapage">
                        Rattrapage
                      </option>
                      <option selected value="Ajourné">
                        Ajourné
                      </option>
                    </select>
                  </td>
                </tr>
                <tr className="student-row group hover:bg-surface-container-low transition-colors duration-150" data-decision="Admis" data-matricule="ETU-2024-203" data-name="Sofia Haddad">
                  <td className="py-4 pl-2">
                    <div className="flex items-center gap-3">
                      <img alt="Sofia Haddad" className="w-10 h-10 rounded-full object-cover bg-surface-container" data-alt="Portrait d'une étudiante universitaire souriante dans un hall d'université contemporain lumineux, style minimaliste éditorial avec tons blancs, gris clairs et accents chauds." src="https://lh3.googleusercontent.com/aida-public/AB6AXuALO7-g_B96sDeMurwyBLwCbBWKQboNzKPUWeI90QcTofDDmF6Fq5KXDEuG-1YNQz5C9K8mcdtZFnnOyVNjQf5z6QiskIUItwVvFSK6XBRlyoRfZy4iSZNy7-P5BjIOJgu65n5lyxCqKgqqpvRprMQJFBzh0_KDhEIk9YPyvbOdvKtT8jveuzxgYO6y7glz35_o-QJFrdqlhVF1ugz9lZMQrrf1wM4UnFBCQYB9zGc" />
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Sofia Haddad
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          ETU-2024-203
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 font-title-md text-title-md text-on-surface">
                    16,20 / 20
                  </td>
                  <td className="py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      30 / 30
                    </span>
                  </td>
                  <td className="py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                      Aucune
                    </span>
                  </td>
                  <td className="py-4 pr-2 text-right">
                    <select aria-label="Décision du jury pour Sofia Haddad" className="decision-select appearance-none bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm rounded-full px-4 py-1.5 border-none focus:ring-2 focus:ring-primary cursor-pointer">
                      <option selected value="Admis">
                        Admis
                      </option>
                      <option value="Admis par compensation">
                        Admis par compensation
                      </option>
                      <option value="Rattrapage">
                        Rattrapage
                      </option>
                      <option value="Ajourné">
                        Ajourné
                      </option>
                    </select>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 bg-surface-container-lowest ambient-shadow z-40 px-4 py-2 flex items-center justify-around">
      <a className="flex flex-col items-center gap-1 py-1 px-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center gap-1 py-1 px-2 text-primary font-bold" href="#">
        <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes
        </span>
      </a>
    </nav>
    <div className="fixed bottom-20 md:bottom-8 right-4 md:right-8 bg-primary-container text-on-primary px-5 py-3.5 rounded-full ambient-shadow flex items-center gap-3 opacity-0 pointer-events-none transition-all duration-300 z-50" id="toast">
      <span className="material-symbols-outlined text-tertiary-fixed-dim">
        check_circle
      </span>
      <span className="font-label-lg text-label-lg" id="toastMessage">
        Action effectuée
      </span>
    </div>
    </div>
  );
}
