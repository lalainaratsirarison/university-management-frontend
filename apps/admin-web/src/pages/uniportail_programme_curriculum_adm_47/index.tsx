/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_programme_curriculum_adm_47/code.html — ne pas éditer à la main. */
export default function ProgrammeCurriculumAdm47Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-2">
        <div className="w-11 h-11 rounded-full overflow-hidden bg-surface-container-high flex items-center justify-center ambient-shadow">
          <img alt="Portrait du Doyen de l'université" className="w-full h-full object-cover" data-alt="Portrait éditorial moderne d'un doyen d'université dans un bureau lumineux aux tons neutres et blancs, éclairage naturel doux, style minimaliste contemporain avec des accents noirs et dorés." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4WCjz1TQXu0Rznr2HE70nyrSekG5sfd6Chj_vylgF-I9dmviwIExQJpMVbgQMH3DJckMMr5oMT9yu4ajyNx0uOcVl7C0TzEmOKPFeBeH-BnRN5JoqZd9ac_ibq-vbnBdaZVtJK0acOiviPAtjBnpTtRVi0fvDAb0Ywu0HSKH9s4LSzxJ65Nau6Rs7_amqt5PobWouehtaHi4k5CUP-pwhVeSQz6sQjTnxTIVejiM" />
        </div>
      </div>
      <nav aria-label="Navigation principale" className="flex flex-col items-center gap-6">
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest ambient-shadow text-primary dark:text-inverse-primary font-bold transition-all duration-200 hover:text-on-surface hover:bg-surface-container-low" href="#" title="Tableau de bord">
          <span className="material-symbols-outlined">
            dashboard
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant transition-all duration-200 hover:text-on-surface hover:bg-surface-container-low" href="#" title="Étudiants">
          <span className="material-symbols-outlined">
            school
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant transition-all duration-200 hover:text-on-surface hover:bg-surface-container-low" href="#" title="Emploi du temps">
          <span className="material-symbols-outlined">
            calendar_month
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant transition-all duration-200 hover:text-on-surface hover:bg-surface-container-low" href="#" title="Notes & Examens">
          <span className="material-symbols-outlined">
            grading
          </span>
        </a>
      </nav>
      <div className="flex flex-col items-center gap-4">
        <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant transition-all duration-200 hover:text-on-surface hover:bg-surface-container-low" href="#" title="Paramètres">
          <span className="material-symbols-outlined">
            settings
          </span>
        </a>
        <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant transition-all duration-200 hover:text-on-surface hover:bg-surface-container-low" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="flex-1 md:ml-20 flex flex-col min-h-screen pb-24 md:pb-12">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary text-on-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">
                  account_balance
                </span>
              </div>
              <div>
                <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight block leading-none">
                  UniPortail
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant block">
                  Administration
                </span>
              </div>
            </div>
            <div className="hidden md:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-72 ambient-shadow">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2">
                search
              </span>
              <input className="bg-transparent border-none focus:ring-0 p-0 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant w-full" placeholder="Rechercher une UE, un code..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="w-10 h-10 rounded-full bg-surface-container-lowest ambient-shadow flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 relative" type="button">
              <span className="material-symbols-outlined text-[20px]">
                notifications
              </span>
              <span className="w-2 h-2 rounded-full bg-secondary-container absolute top-2.5 right-2.5"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full bg-surface-container-lowest ambient-shadow flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-[20px]">
                help_outline
              </span>
            </button>
            <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-high ambient-shadow ml-1">
              <img alt="Avatar du Doyen" className="w-full h-full object-cover" data-alt="Avatar du doyen de l'université, homme ou femme en tenue académique moderne, fond clair minimaliste, éclairage studio doux, palette blanc, noir et touches dorées." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdCEpSnZi_Vrzx2CIIf63vCPs6SYJzkdFAGAxSPxBvHkUJhRfopjGFFqLyOUGPJ5i7WlkVsKbVTpwHJNpfvQxy0xNhSVf731eLOKFXniBqqm4pq-wYZ6dU4VfPqSav5PYOrdVpTSI0L0ygCJYDHY_EyMNlGPkRzCr_77ATV6mnXXCXYodzrRTtUDKtbifrLJRFy6_af122n8Lco2UjCm9hmIp746qt9_1g3WLwoLQ" />
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 space-y-8">
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              <span>
                ADM-47 · Structure académique
              </span>
            </div>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {"Programme & Curriculum"}
            </h1>
          </div>
          <button className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-label-lg text-label-lg px-6 py-3 rounded-full hover:bg-primary-container transition-all duration-200 ambient-shadow self-start md:self-auto" type="button">
            <span className="material-symbols-outlined text-[20px]">
              add
            </span>
            <span>
              Nouvelle version
            </span>
          </button>
        </section>
        <section className="bg-surface-container-lowest rounded-3xl p-5 md:p-6 ambient-shadow">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <div className="space-y-1.5">
              <label className="block font-label-sm text-label-sm text-on-surface-variant" htmlFor="select-formation">
                Formation
              </label>
              <div className="relative">
                <select className="w-full appearance-none bg-surface-container-low rounded-xl px-4 py-3 pr-10 font-title-md text-title-md text-on-surface border-none focus:ring-2 focus:ring-primary" id="select-formation">
                  <option selected>
                    Licence Informatique
                  </option>
                  <option>
                    Licence Mathématiques
                  </option>
                  <option>
                    Master Data Science
                  </option>
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">
                  expand_more
                </span>
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="block font-label-sm text-label-sm text-on-surface-variant" htmlFor="select-niveau">
                Niveau
              </label>
              <div className="relative">
                <select className="w-full appearance-none bg-surface-container-low rounded-xl px-4 py-3 pr-10 font-title-md text-title-md text-on-surface border-none focus:ring-2 focus:ring-primary" id="select-niveau">
                  <option>
                    L1
                  </option>
                  <option>
                    L2
                  </option>
                  <option selected>
                    L3
                  </option>
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">
                  expand_more
                </span>
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="block font-label-sm text-label-sm text-on-surface-variant" htmlFor="select-version">
                Version du programme
              </label>
              <div className="relative">
                <select className="w-full appearance-none bg-surface-container-low rounded-xl px-4 py-3 pr-10 font-title-md text-title-md text-on-surface border-none focus:ring-2 focus:ring-primary" id="select-version">
                  <option selected>
                    v2.1 — Active 2024–2025
                  </option>
                  <option>
                    v2.0 — Archivée 2023–2024
                  </option>
                  <option>
                    v2.2 — Brouillon 2025–2026
                  </option>
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">
                  expand_more
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-primary-container text-on-primary rounded-3xl p-6 md:p-8 flex flex-col justify-between min-h-[180px] relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-inverse-primary">
                Volume annuel
              </span>
              <span className="w-10 h-10 rounded-full bg-tertiary-container text-tertiary-fixed-dim flex items-center justify-center">
                <span className="material-symbols-outlined">
                  workspace_premium
                </span>
              </span>
            </div>
            <div className="mt-6">
              <div className="font-headline-lg text-headline-lg text-on-primary">
                60 crédits ECTS
              </div>
              <p className="font-body-md text-body-md text-inverse-primary mt-1">
                Validés pour l'obtention du diplôme L3
              </p>
            </div>
          </div>
          <div className="lg:col-span-4 bg-secondary-container text-on-secondary-fixed rounded-3xl p-6 md:p-8 flex flex-col justify-between min-h-[180px]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-secondary-container">
                Découpage
              </span>
              <span className="w-10 h-10 rounded-full bg-surface-container-lowest/30 text-on-secondary-fixed flex items-center justify-center">
                <span className="material-symbols-outlined">
                  calendar_view_week
                </span>
              </span>
            </div>
            <div className="mt-6">
              <div className="font-headline-lg text-headline-lg text-on-secondary-fixed">
                2 semestres
              </div>
              <p className="font-body-md text-body-md text-on-secondary-container mt-1">
                Semestre 5 (Automne) & Semestre 6 (Printemps)
              </p>
            </div>
          </div>
          <div className="lg:col-span-3 bg-surface-container-lowest text-on-surface rounded-3xl p-6 md:p-8 flex flex-col justify-between min-h-[180px] ambient-shadow">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Unités
              </span>
              <span className="w-10 h-10 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center">
                <span className="material-symbols-outlined">
                  layers
                </span>
              </span>
            </div>
            <div className="mt-6">
              <div className="font-headline-lg text-headline-lg text-on-surface">
                10 UE
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                5 UE par semestre
              </p>
            </div>
          </div>
        </section>
        <div className="space-y-10">
          <section className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-3 h-8 rounded-full bg-primary"></span>
                <div>
                  <h2 className="font-headline-md text-headline-md text-on-surface">
                    Semestre 5
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    30 crédits ECTS · 5 Unités d'Enseignement
                  </p>
                </div>
              </div>
              <button className="inline-flex items-center gap-2 bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg px-5 py-2.5 rounded-full hover:opacity-90 transition-all duration-200 self-start sm:self-auto" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  add
                </span>
                <span>
                  Rattacher une matière
                </span>
              </button>
            </div>
            <div className="bg-surface-container-lowest rounded-3xl p-5 md:p-6 ambient-shadow space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-2">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-primary text-on-primary font-label-sm text-label-sm">
                    UE51
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    Fondamentaux Algorithmiques & Données
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                    12 ECTS
                  </span>
                  <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                    Coeff. 6
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-surface-container-low rounded-2xl p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary shrink-0 ambient-shadow">
                      <span className="material-symbols-outlined text-[20px]">
                        code
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          INF301
                        </span>
                        <span className="w-1 h-1 rounded-full bg-outline"></span>
                        <span className="font-label-sm text-label-sm text-secondary">
                          6 ECTS · Coeff. 3
                        </span>
                      </div>
                      <p className="font-title-md text-title-md text-on-surface truncate">
                        Algorithmique avancée
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                        24h CM · 24h TD · 12h TP
                      </p>
                    </div>
                  </div>
                  <button aria-label="Options" className="w-9 h-9 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface shrink-0" type="button">
                    <span className="material-symbols-outlined text-[18px]">
                      more_vert
                    </span>
                  </button>
                </div>
                <div className="bg-surface-container-low rounded-2xl p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary shrink-0 ambient-shadow">
                      <span className="material-symbols-outlined text-[20px]">
                        database
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          INF302
                        </span>
                        <span className="w-1 h-1 rounded-full bg-outline"></span>
                        <span className="font-label-sm text-label-sm text-secondary">
                          6 ECTS · Coeff. 3
                        </span>
                      </div>
                      <p className="font-title-md text-title-md text-on-surface truncate">
                        Bases de données
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                        20h CM · 18h TD · 18h TP
                      </p>
                    </div>
                  </div>
                  <button aria-label="Options" className="w-9 h-9 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface shrink-0" type="button">
                    <span className="material-symbols-outlined text-[18px]">
                      more_vert
                    </span>
                  </button>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-3xl p-5 md:p-6 ambient-shadow space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-2">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-primary text-on-primary font-label-sm text-label-sm">
                    UE52
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    Systèmes & Réseaux
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                    9 ECTS
                  </span>
                  <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                    Coeff. 4
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-surface-container-low rounded-2xl p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary shrink-0 ambient-shadow">
                      <span className="material-symbols-outlined text-[20px]">
                        lan
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          INF303
                        </span>
                        <span className="w-1 h-1 rounded-full bg-outline"></span>
                        <span className="font-label-sm text-label-sm text-secondary">
                          5 ECTS · Coeff. 2.5
                        </span>
                      </div>
                      <p className="font-title-md text-title-md text-on-surface truncate">
                        Réseaux
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                        18h CM · 14h TD · 16h TP
                      </p>
                    </div>
                  </div>
                  <button aria-label="Options" className="w-9 h-9 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface shrink-0" type="button">
                    <span className="material-symbols-outlined text-[18px]">
                      more_vert
                    </span>
                  </button>
                </div>
                <div className="bg-surface-container-low rounded-2xl p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary shrink-0 ambient-shadow">
                      <span className="material-symbols-outlined text-[20px]">
                        memory
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          INF304
                        </span>
                        <span className="w-1 h-1 rounded-full bg-outline"></span>
                        <span className="font-label-sm text-label-sm text-secondary">
                          4 ECTS · Coeff. 1.5
                        </span>
                      </div>
                      <p className="font-title-md text-title-md text-on-surface truncate">
                        Systèmes d'exploitation
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                        16h CM · 12h TD · 14h TP
                      </p>
                    </div>
                  </div>
                  <button aria-label="Options" className="w-9 h-9 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface shrink-0" type="button">
                    <span className="material-symbols-outlined text-[18px]">
                      more_vert
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </section>
          <section className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-3 h-8 rounded-full bg-secondary-container"></span>
                <div>
                  <h2 className="font-headline-md text-headline-md text-on-surface">
                    Semestre 6
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    30 crédits ECTS · 5 Unités d'Enseignement
                  </p>
                </div>
              </div>
              <button className="inline-flex items-center gap-2 bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg px-5 py-2.5 rounded-full hover:opacity-90 transition-all duration-200 self-start sm:self-auto" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  add
                </span>
                <span>
                  Rattacher une matière
                </span>
              </button>
            </div>
            <div className="bg-surface-container-lowest rounded-3xl p-5 md:p-6 ambient-shadow space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-2">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-primary text-on-primary font-label-sm text-label-sm">
                    UE61
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    Ingénierie Logicielle & Web
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                    12 ECTS
                  </span>
                  <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                    Coeff. 6
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-surface-container-low rounded-2xl p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary shrink-0 ambient-shadow">
                      <span className="material-symbols-outlined text-[20px]">
                        architecture
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          INF311
                        </span>
                        <span className="w-1 h-1 rounded-full bg-outline"></span>
                        <span className="font-label-sm text-label-sm text-secondary">
                          6 ECTS · Coeff. 3
                        </span>
                      </div>
                      <p className="font-title-md text-title-md text-on-surface truncate">
                        Génie logiciel
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                        20h CM · 20h TD · 20h TP
                      </p>
                    </div>
                  </div>
                  <button aria-label="Options" className="w-9 h-9 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface shrink-0" type="button">
                    <span className="material-symbols-outlined text-[18px]">
                      more_vert
                    </span>
                  </button>
                </div>
                <div className="bg-surface-container-low rounded-2xl p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary shrink-0 ambient-shadow">
                      <span className="material-symbols-outlined text-[20px]">
                        web
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-label-sm text-label-sm text-on-surface-variant">
                          INF312
                        </span>
                        <span className="w-1 h-1 rounded-full bg-outline"></span>
                        <span className="font-label-sm text-label-sm text-secondary">
                          6 ECTS · Coeff. 3
                        </span>
                      </div>
                      <p className="font-title-md text-title-md text-on-surface truncate">
                        Applications Web & API
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                        16h CM · 16h TD · 24h TP
                      </p>
                    </div>
                  </div>
                  <button aria-label="Options" className="w-9 h-9 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface shrink-0" type="button">
                    <span className="material-symbols-outlined text-[18px]">
                      more_vert
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 bg-surface-container-lowest ambient-shadow z-40 px-4 py-2 flex items-center justify-around">
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-primary font-bold" href="#">
        <span className="material-symbols-outlined text-[22px]">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau de bord
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi du temps
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes & Examens
        </span>
      </a>
    </nav>
    </div>
  );
}
