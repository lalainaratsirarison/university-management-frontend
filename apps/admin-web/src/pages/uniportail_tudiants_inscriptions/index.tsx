/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_tudiants_inscriptions/code.html — ne pas éditer à la main. */
export default function TudiantsInscriptionsPage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed z-40 dark:bg-inverse-surface bg-surface-container-low rounded-[28px] left-4 top-6 bottom-6">
      <div className="flex flex-col items-center gap-6">
        <a className="w-11 h-11 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight" href="#" title="UniPortail — Administration">
          {"U"}
        </a>
      </div>
      <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4">
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
          <span className="material-symbols-outlined text-[22px]">
            dashboard
          </span>
        </a>
        <a aria-current="page" className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest text-primary dark:text-inverse-primary font-bold ambient-shadow transition-all duration-200" href="#" title="Étudiants">
          <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
            school
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Emploi du temps">
          <span className="material-symbols-outlined text-[22px]">
            calendar_month
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Notes & Examens">
          <span className="material-symbols-outlined text-[22px]">
            grading
          </span>
        </a>
      </nav>
      <div className="flex flex-col items-center gap-3">
        <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined text-[20px]">
            settings
          </span>
        </a>
        <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined text-[20px]">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <span className="font-headline-sm text-headline-sm font-bold tracking-tight text-on-surface dark:text-inverse-on-surface">
              UniPortail
            </span>
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
              Administration
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="notifications" className="relative w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 ambient-shadow" type="button">
              <span className="material-symbols-outlined text-[20px]">
                notifications
              </span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button aria-label="help_outline" className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 ambient-shadow" type="button">
              <span className="material-symbols-outlined text-[20px]">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-2.5 pl-2">
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover ambient-shadow" data-alt="Portrait éditorial professionnel du Doyen de l'université, homme d'âge mûr souriant portant des lunettes fines et une veste sombre élégante sur un fond blanc épuré, éclairage doux de studio, esthétique minimaliste et moderne." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxYR49mHfpsjxAzMqsI00qzHWFzuwB1AdQ0-KMYRSicBPc5PkC22ChfYyv9ivRfDmFYgmidnJjfyyW4xblg8AKRsQNO_AETpNXF3OS-avE1omSUXNuElhVi1qj2GDDuJ4TwX1g6Glrg9r5hEwSZonIP-Phtbpz_dbiPRE2eDd-zvFAC2W-fAuOp73IEF_gBolz004ulMsUSQRbdT9ZD6FBAExX2xaU3zGhAkA0vOI" />
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 pt-2 space-y-8">
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-label-sm text-label-sm text-on-surface-variant mb-1">
              Année académique 2024 – 2025
            </p>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
              Étudiants & Inscriptions
            </h1>
          </div>
          <button className="inline-flex items-center justify-center gap-2 bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg px-6 py-3 rounded-full hover:bg-tertiary-fixed transition-all duration-200 ambient-shadow self-start md:self-auto" type="button">
            <span className="material-symbols-outlined text-[20px]">
              add
            </span>
            <span>
              + Nouvel étudiant
            </span>
          </button>
        </section>
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5 bg-primary-container text-on-primary rounded-lg p-6 md:p-7 flex flex-col justify-between relative overflow-hidden ambient-shadow-lg">
            <div className="flex items-start justify-between">
              <div className="w-11 h-11 rounded-2xl bg-on-primary/10 flex items-center justify-center text-tertiary-fixed-dim">
                <span className="material-symbols-outlined text-[24px]" style={{"fontVariationSettings": "'FILL' 1"}}>
                  groups
                </span>
              </div>
              <span className="px-3 py-1 rounded-full bg-on-primary/10 text-tertiary-fixed-dim font-label-sm text-label-sm">
                +6,4% ce semestre
              </span>
            </div>
            <div className="mt-6">
              <p className="font-body-md text-body-md text-primary-fixed-dim">
                Total Inscrits
              </p>
              <p className="font-headline-lg text-headline-lg text-on-primary mt-1">
                12 450
              </p>
            </div>
          </div>
          <div className="md:col-span-4 bg-secondary-container text-on-secondary-fixed rounded-lg p-6 md:p-7 flex flex-col justify-between ambient-shadow-lg">
            <div className="flex items-start justify-between">
              <div className="w-11 h-11 rounded-2xl bg-on-secondary-fixed/10 flex items-center justify-center text-on-secondary-fixed">
                <span className="material-symbols-outlined text-[24px]">
                  pending_actions
                </span>
              </div>
              <span className="px-3 py-1 rounded-full bg-surface-container-lowest/80 text-on-secondary-fixed font-label-sm text-label-sm">
                Action requise
              </span>
            </div>
            <div className="mt-6">
              <p className="font-body-md text-body-md text-on-secondary-fixed-variant">
                Dossiers en attente
              </p>
              <p className="font-headline-lg text-headline-lg text-on-secondary-fixed mt-1">
                148
              </p>
            </div>
          </div>
          <div className="md:col-span-3 bg-surface-container-lowest text-on-surface rounded-lg p-6 md:p-7 flex flex-col justify-between ambient-shadow">
            <div className="flex items-start justify-between">
              <div className="w-11 h-11 rounded-2xl bg-surface-container-low flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[24px]">
                  verified
                </span>
              </div>
              <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                Objectif atteint
              </span>
            </div>
            <div className="mt-6">
              <p className="font-body-md text-body-md text-on-surface-variant">
                Taux de validation
              </p>
              <p className="font-headline-lg text-headline-lg text-on-surface mt-1">
                94%
              </p>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-4 md:p-5 ambient-shadow flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <span className="material-symbols-outlined text-[20px] text-on-surface-variant absolute left-4 top-1/2 -translate-y-1/2">
              search
            </span>
            <input className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-surface text-on-surface font-body-md text-body-md border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary transition-all" id="searchInput" placeholder="Rechercher par nom ou numéro étudiant..." type="text" />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div aria-label="Filtrer par faculté" className="flex items-center gap-1.5 bg-surface p-1 rounded-full" role="group">
              <button className="faculty-btn px-3.5 py-1.5 rounded-full font-label-sm text-label-sm bg-primary text-on-primary transition-all" data-faculty="Toutes" type="button">
                Toutes
              </button>
              <button className="faculty-btn px-3.5 py-1.5 rounded-full font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-all" data-faculty="Sciences" type="button">
                Sciences
              </button>
              <button className="faculty-btn px-3.5 py-1.5 rounded-full font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-all" data-faculty="Économie" type="button">
                Économie
              </button>
              <button className="faculty-btn px-3.5 py-1.5 rounded-full font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-all" data-faculty="Droit" type="button">
                Droit
              </button>
            </div>
            <select aria-label="Filtrer par statut" className="px-4 py-2 rounded-full bg-surface text-on-surface font-label-sm text-label-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary" id="statusFilter">
              <option value="Tous">
                Tous les statuts
              </option>
              <option value="Inscrit">
                Inscrit
              </option>
              <option value="En attente">
                En attente
              </option>
              <option value="Boursier">
                Boursier
              </option>
            </select>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-4 md:p-6 ambient-shadow overflow-hidden">
          <div className="flex items-center justify-between mb-4 px-2">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Liste des étudiants
            </h2>
            <span className="font-label-sm text-label-sm text-on-surface-variant" id="studentCount">
              6 étudiants affichés
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-on-surface-variant font-label-sm text-label-sm border-b border-surface-container">
                  <th className="py-3 px-4">
                    Étudiant
                  </th>
                  <th className="py-3 px-4">
                    Numéro
                  </th>
                  <th className="py-3 px-4">
                    Faculté
                  </th>
                  <th className="py-3 px-4">
                    Année
                  </th>
                  <th className="py-3 px-4">
                    Statut
                  </th>
                  <th className="py-3 px-4 text-right">
                    Actions rapides
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container" id="studentsTableBody">
                <tr className="student-row hover:bg-surface-container-low/60 transition-colors" data-faculty="Sciences" data-status="Inscrit">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <img alt="Camille Laurent" className="w-10 h-10 rounded-full object-cover" data-alt="Portrait naturel d'une étudiante française souriante aux cheveux bruns bouclés, portant un pull beige clair dans un campus universitaire lumineux, style éditorial épuré avec palette blanche et noire." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgKSH8AcfjSQRQHSicd7nHtPTvhuIjBv__2gVC2U4xPZZ8T-lUFNXLTDrDdcYe17XHsSLw6GWFTDmrm5kpC5mjx-P7TZNePGaztxFh13cedrHhBC_-VAfDoRdWd-vn8xOxOs2sJguvM30PselkEZmePvTSqFWCiGxOX4KQT2ty5YWZTiDwWWl_4yQp1okI_1Mh6T-zTkKbcsZyDZCJ8Xvw1Zs1gENvqWqRdLO_Bm8" />
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Camille Laurent
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          c.laurent@uniportail.fr
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-label-lg text-label-lg text-on-surface">
                    ETU-2024-0891
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface">
                    Sciences
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface-variant">
                    Master 1
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                      Inscrit
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all" title="Voir le dossier" type="button">
                        <span className="material-symbols-outlined text-[18px]">
                          visibility
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all" title="Modifier" type="button">
                        <span className="material-symbols-outlined text-[18px]">
                          edit
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="student-row hover:bg-surface-container-low/60 transition-colors" data-faculty="Économie" data-status="Boursier">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <img alt="Lucas Moreau" className="w-10 h-10 rounded-full object-cover" data-alt="Portrait d'un jeune étudiant universitaire aux cheveux courts noirs portant une chemise blanche décontractée, éclairage naturel doux sur fond gris très clair, esthétique minimaliste éditoriale." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdY_Wq8lXDD1bqJNWHsSXbZmGO9W69w7-addoeWZJRwRLl7JBfcp97SQuXJ0ZZVWWUC049LuKpO-ydp3AQb9XfzdEUlodxULyDlO-GqKwt5VmtkKinu4hC0VxSH6h2VjzWCM_EkF1kTg0BI64kBzdXKZmqELomcWd9kmTfZQI1cIlevOkhhnfBaE_XZBeTX77mUtS0P3TvTo6GGy0O5FmQSerQRVznpmnV9lOfRQk" />
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Lucas Moreau
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          l.moreau@uniportail.fr
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-label-lg text-label-lg text-on-surface">
                    ETU-2024-0412
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface">
                    Économie
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface-variant">
                    Licence 3
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      Boursier
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all" title="Voir le dossier" type="button">
                        <span className="material-symbols-outlined text-[18px]">
                          visibility
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all" title="Modifier" type="button">
                        <span className="material-symbols-outlined text-[18px]">
                          edit
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="student-row hover:bg-surface-container-low/60 transition-colors" data-faculty="Droit" data-status="En attente">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <img alt="Inès Benali" className="w-10 h-10 rounded-full object-cover" data-alt="Portrait d'une étudiante en droit souriante avec des lunettes élégantes et un blazer noir, lumière du jour douce sur fond neutre clair, style photographique moderne et épuré." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAY-mT-tYuX4GTUr5FU_lrqv1oW6n37mH80sy_8w185ELZw0Icjuhy3LpkV0V8aOW_k5UI-LRnwwHNdnYsc5N6y6Xx7j-pDy-gisTDStSeOo-3YsIOk_OTL5J7NOwZRhqFhxvRnapZKAN7qNZ7wOv9f3w8tkC8Oy7lzZ4rXMSexY12T_ASu_hJNlLw7rvt0Sjy6x8rpqM37kSVTb-9ao69yKjATAb1z7pjnQEn3KnY" />
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Inès Benali
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          i.benali@uniportail.fr
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-label-lg text-label-lg text-on-surface">
                    ETU-2024-1104
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface">
                    Droit
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface-variant">
                    Licence 1
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                      En attente
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-secondary hover:bg-secondary-fixed transition-all" title="Valider l'inscription" type="button">
                        <span className="material-symbols-outlined text-[18px]">
                          check_circle
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all" title="Voir le dossier" type="button">
                        <span className="material-symbols-outlined text-[18px]">
                          visibility
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="student-row hover:bg-surface-container-low/60 transition-colors" data-faculty="Sciences" data-status="Boursier">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <img alt="Théo Girard" className="w-10 h-10 rounded-full object-cover" data-alt="Portrait d'un étudiant en sciences portant un sweat-shirt gris minimaliste, regard confiant et chaleureux, éclairage studio doux sur fond blanc cassé, esthétique contemporaine." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXZP9ANHUb4LOGDETIpUMIwKSRkl0CWIfZZ1MXugs0QJcjCMMgMIlcCtn7kIDJriHKWLsvod-tNKNUr-FtccTgP_9e-_uIEF5MEfeGkfHyjlqAGOvmO9KAdJgF2DsuQBoV6n_LSUrnX0Gvy_5kS2SAJjmr_AeQmThzHt3MtnfJDYTEA7_qBCz7LYmYFRPDbOMkjzv9TtxSkLWlqw37w55kUuZrgALHS2disZohbG0" />
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Théo Girard
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          t.girard@uniportail.fr
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-label-lg text-label-lg text-on-surface">
                    ETU-2024-0638
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface">
                    Sciences
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface-variant">
                    Licence 2
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      Boursier
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all" title="Voir le dossier" type="button">
                        <span className="material-symbols-outlined text-[18px]">
                          visibility
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all" title="Modifier" type="button">
                        <span className="material-symbols-outlined text-[18px]">
                          edit
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="student-row hover:bg-surface-container-low/60 transition-colors" data-faculty="Économie" data-status="Inscrit">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <img alt="Mei-Ling Chen" className="w-10 h-10 rounded-full object-cover" data-alt="Portrait d'une jeune étudiante asiatique souriante aux cheveux longs lisses, portant un col roulé noir élégant sur fond clair minimaliste, lumière naturelle douce." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDocaEeBfo9RZKvlKbiFg4gpcTXSbBTn7_XYHTuy7sRSWqO7Va962pqTLV9nPn8nKphqd8I-AD4AdALmtnUMuOefwW3QhG8U73qQo_WpE6IOWK_0bimsQnisC_5zYBWL43-5T1nuc2_3tpOJQRJNsQgVRrFzq09l51YX1vdNUw2P-sISHnNxMHu0uef3-8yTa9XXBitsqb8Em-HpJjJGmC0YXvF3utfbJxgxsGfrOw" />
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Mei-Ling Chen
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          m.chen@uniportail.fr
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-label-lg text-label-lg text-on-surface">
                    ETU-2024-0925
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface">
                    Économie
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface-variant">
                    Master 2
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                      Inscrit
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all" title="Voir le dossier" type="button">
                        <span className="material-symbols-outlined text-[18px]">
                          visibility
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all" title="Modifier" type="button">
                        <span className="material-symbols-outlined text-[18px]">
                          edit
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="student-row hover:bg-surface-container-low/60 transition-colors" data-faculty="Droit" data-status="En attente">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <img alt="Hugo Mercier" className="w-10 h-10 rounded-full object-cover" data-alt="Portrait d'un étudiant universitaire aux cheveux châtains bouclés portant une veste en jean sombre sur un t-shirt blanc, sourire authentique, fond lumineux neutre." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-Qc6uCs4DociwveYH986qRGokYlMiac5u4oanUWrYZSGyd3yH_xYwUmjcdo3t0M2cgBfAPaN_GLApXmN9a2iz7LuvOhn1VgoFuYR9AnbsXs04rlWpyD3oR8nVVoZVrDUmrHon601GSqVyIBAj7Rp_NfL5N6kvhX9Xte5Ynpd_4Mx0e2NSuMLlDNegDsafhjbzurhsAlLEPYQt8Hkzy9mz_qz7slmdgaiQ_dmmYsM" />
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Hugo Mercier
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          h.mercier@uniportail.fr
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 font-label-lg text-label-lg text-on-surface">
                    ETU-2024-1189
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface">
                    Droit
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface-variant">
                    Master 1
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                      En attente
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-secondary hover:bg-secondary-fixed transition-all" title="Valider l'inscription" type="button">
                        <span className="material-symbols-outlined text-[18px]">
                          check_circle
                        </span>
                      </button>
                      <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all" title="Voir le dossier" type="button">
                        <span className="material-symbols-outlined text-[18px]">
                          visibility
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2 flex items-center justify-around ambient-shadow-lg">
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau de bord
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center gap-0.5 py-1 px-3 text-primary font-bold" href="#">
        <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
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
    </div>
  );
}
