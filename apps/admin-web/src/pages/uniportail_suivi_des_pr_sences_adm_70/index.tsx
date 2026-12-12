/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_suivi_des_pr_sences_adm_70/code.html — ne pas éditer à la main. */
export default function SuiviDesPrSencesAdm70Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-8">
        <a className="w-11 h-11 rounded-2xl bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight transition-all duration-200 hover:scale-105" href="#" title="UniPortail · Administration">
          {"U"}
        </a>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4">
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
          <a aria-current="page" className="group relative flex items-center justify-center w-12 h-12 rounded-2xl bg-surface-container-lowest shadow-[0_8px_24px_rgba(17,17,17,0.06)] text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Emploi du temps">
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
        <a className="flex items-center justify-center w-12 h-12 rounded-2xl text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined text-[22px]">
            settings
          </span>
        </a>
        <a className="flex items-center justify-center w-12 h-12 rounded-2xl text-on-surface-variant dark:text-surface-variant hover:text-error hover:bg-error-container/40 transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined text-[22px]">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="pl-20 min-h-screen flex flex-col">
      <header className="w-full bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="font-headline-sm text-headline-sm font-extrabold tracking-tight text-on-surface dark:text-inverse-on-surface">
                UniPortail
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                Administration
              </span>
            </div>
            <div className="relative hidden md:block w-80">
              <span className="material-symbols-outlined text-[18px] text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                search
              </span>
              <input className="w-full pl-10 pr-4 py-2 rounded-full bg-surface-container-lowest text-body-md text-on-surface placeholder:text-on-surface-variant/70 border border-outline-variant/30 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200" placeholder="Rechercher un étudiant, un cours..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="relative flex items-center justify-center w-10 h-10 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-[22px]">
                notifications
              </span>
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button aria-label="Aide" className="flex items-center justify-center w-10 h-10 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-[22px]">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img className="w-10 h-10 rounded-full object-cover ring-2 ring-surface-container-lowest shadow-sm" data-alt="Portrait éditorial lumineux d'un doyen universitaire souriant en tenue académique moderne, arrière-plan minimaliste gris clair #f8f9fa, éclairage doux de studio, esthétique Campus Moderne épurée avec accents noir profond et corail." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkz6vXB_qOIT04A_mf4sDLBJgxaka6CF2WKYXeS-VU5zLteEZgPLOYDTHsJ5h9wy_hX1vcebms_VuAmWI4DIhI2rhyiyUJdin2t335NBQAYAn9_N6cI9z1apy1i4A3sdLkRNkz4YYdjhkuO-d-GWgVUdHi1BOzgAq_raH4yf_QZ5oDcGZYMgnD857FfEJpmC59RdGnDFwuhKYGvCHEO1wFlhhbs9OkROkmvmv7T9w" />
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-8 py-6 space-y-8">
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              <span>
                ADM-70 · Présences
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              Suivi des présences
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              {"Pilotez les appels du jour, suivez le taux d'assiduité en temps réel et traitez les justificatifs d'absence en attente."}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary transition-all duration-200 shadow-sm" type="button">
              <span className="material-symbols-outlined text-[18px]">
                download
              </span>
              <span>
                + Exporter le rapport
              </span>
            </button>
          </div>
        </section>
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-lg bg-primary-container text-on-primary p-6 flex flex-col justify-between min-h-[172px] shadow-[0_12px_32px_rgba(17,17,17,0.08)]">
            <div className="flex items-start justify-between">
              <span className="font-label-lg text-label-lg text-primary-fixed-dim">
                Taux de présence global
              </span>
              <span className="w-10 h-10 rounded-full bg-on-primary/10 flex items-center justify-center text-tertiary-fixed-dim">
                <span className="material-symbols-outlined text-[20px]">
                  trending_up
                </span>
              </span>
            </div>
            <div className="mt-4">
              <div className="flex items-baseline gap-3">
                <span className="font-headline-lg text-headline-lg text-on-primary">
                  91,4 %
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed-dim/20 text-tertiary-fixed-dim font-label-sm text-label-sm">
                  +1,8 %
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-primary-fixed-dim mt-1">
                cette semaine
              </p>
            </div>
          </div>
          <div className="rounded-lg bg-secondary-container text-on-secondary-fixed p-6 flex flex-col justify-between min-h-[172px] shadow-[0_12px_32px_rgba(254,131,91,0.18)]">
            <div className="flex items-start justify-between">
              <span className="font-label-lg text-label-lg text-on-secondary-fixed/85">
                Appels effectués aujourd'hui
              </span>
              <span className="w-10 h-10 rounded-full bg-on-secondary-fixed/10 flex items-center justify-center text-on-secondary-fixed">
                <span className="material-symbols-outlined text-[20px]">
                  fact_check
                </span>
              </span>
            </div>
            <div className="mt-4">
              <div className="flex items-baseline gap-2">
                <span className="font-headline-lg text-headline-lg text-on-secondary-fixed">
                  28 / 32
                </span>
                <span className="font-title-md text-title-md text-on-secondary-fixed/80">
                  séances
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-on-secondary-fixed/15 mt-3 overflow-hidden">
                <div className="h-full rounded-full bg-on-secondary-fixed w-[87.5%]"></div>
              </div>
            </div>
          </div>
          <div className="rounded-lg bg-surface-container-lowest text-on-surface p-6 flex flex-col justify-between min-h-[172px] shadow-[0_8px_24px_rgba(17,17,17,0.04)]">
            <div className="flex items-start justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Absences à justifier
              </span>
              <span className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed">
                <span className="material-symbols-outlined text-[20px]">
                  pending_actions
                </span>
              </span>
            </div>
            <div className="mt-4 flex items-end justify-between">
              <div>
                <span className="font-headline-lg text-headline-lg text-on-surface">
                  14
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  dossiers en attente
                </p>
              </div>
              <a className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-sm text-label-sm transition-colors duration-200" href="#">
                <span>
                  Traiter
                </span>
                <span className="material-symbols-outlined text-[16px]">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </section>
        <section className="rounded-lg bg-surface-container-lowest p-4 shadow-[0_8px_24px_rgba(17,17,17,0.04)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 flex-1">
            <div className="relative flex-1 min-w-[220px] max-w-xs">
              <span className="material-symbols-outlined text-[18px] text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                search
              </span>
              <input className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-low text-body-md text-on-surface placeholder:text-on-surface-variant/70 border border-transparent focus:bg-surface-container-lowest focus:border-primary/30 focus:ring-2 focus:ring-primary/10 focus:outline-none transition-all duration-200" id="filter-search" placeholder="Cours, code ou enseignant..." type="text" />
            </div>
            <div className="relative">
              <span className="material-symbols-outlined text-[18px] text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                calendar_today
              </span>
              <input className="pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-low text-body-md text-on-surface border border-transparent focus:bg-surface-container-lowest focus:border-primary/30 focus:ring-2 focus:ring-primary/10 focus:outline-none transition-all duration-200" type="date" value="2024-10-14" />
            </div>
            <select className="px-4 py-2.5 rounded-xl bg-surface-container-low text-body-md text-on-surface border border-transparent focus:bg-surface-container-lowest focus:border-primary/30 focus:ring-2 focus:ring-primary/10 focus:outline-none transition-all duration-200" id="filter-formation">
              <option value="all">
                Toutes les formations
              </option>
              <option value="info">
                Licence Informatique
              </option>
              <option value="math">
                Licence Mathématiques
              </option>
              <option value="eco">
                Licence Économie
              </option>
              <option value="phy">
                Master Physique
              </option>
            </select>
          </div>
          <div aria-label="Filtrer par statut d'appel" className="flex items-center gap-1.5 bg-surface-container-low p-1 rounded-full self-start lg:self-auto" role="group">
            <button className="status-pill px-4 py-1.5 rounded-full font-label-lg text-label-lg bg-primary-container text-on-primary transition-all duration-200" data-status="all" type="button">
              {"Tous"}
            </button>
            <button className="status-pill px-4 py-1.5 rounded-full font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all duration-200" data-status="done" type="button">
              {"Effectué"}
            </button>
            <button className="status-pill px-4 py-1.5 rounded-full font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all duration-200" data-status="pending" type="button">
              {"En attente"}
            </button>
          </div>
        </section>
        <section className="rounded-lg bg-surface-container-lowest shadow-[0_8px_24px_rgba(17,17,17,0.04)] overflow-hidden">
          <div className="px-6 py-5 flex items-center justify-between bg-surface-container-lowest">
            <div className="flex items-center gap-3">
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Séances du jour
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm" id="sessions-count">
                4 séances
              </span>
            </div>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              Mise à jour en direct · 14:12
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low/70 text-on-surface-variant font-label-sm text-label-sm">
                  <th className="py-3.5 px-6">
                    Cours & code
                  </th>
                  <th className="py-3.5 px-4">
                    Enseignant
                  </th>
                  <th className="py-3.5 px-4">
                    Classe / Groupe
                  </th>
                  <th className="py-3.5 px-4">
                    Horaire & Salle
                  </th>
                  <th className="py-3.5 px-4">
                    Taux de présence
                  </th>
                  <th className="py-3.5 px-4">
                    Statut de l'appel
                  </th>
                  <th className="py-3.5 px-6 text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low" id="sessions-tbody">
                <tr className="session-row hover:bg-surface-container-low/40 transition-colors duration-150" data-search="inf301 algorithmique avancée claire dubois l3 informatique" data-status="done">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 rounded-lg bg-primary-container text-on-primary font-label-sm text-label-sm">
                        INF301
                      </span>
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Algorithmique avancée
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          CM · Semestre 5
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <p className="font-body-md text-body-md text-on-surface font-medium">
                      Pr. Claire Dubois
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                      L3 Info · Gr. A
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <p className="font-body-md text-body-md text-on-surface">
                      08:30 – 10:30
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Amphi Turing
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-2 rounded-full bg-surface-container overflow-hidden">
                        <div className="h-full rounded-full bg-primary-container w-[92%]"></div>
                      </div>
                      <span className="font-label-lg text-label-lg text-on-surface">
                        22/24
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                      {"Effectué"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="px-4 py-2 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg text-label-lg transition-colors duration-200" type="button">
                      {"Voir l'appel"}
                    </button>
                  </td>
                </tr>
                <tr className="session-row hover:bg-surface-container-low/40 transition-colors duration-150" data-search="mat204 algèbre linéaire marc lefevre l2 mathématiques" data-status="pending">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 rounded-lg bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                        MAT204
                      </span>
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Algèbre linéaire
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          TD · Semestre 3
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <p className="font-body-md text-body-md text-on-surface font-medium">
                      Dr. Marc Lefèvre
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                      L2 Math · Gr. B
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <p className="font-body-md text-body-md text-on-surface">
                      10:45 – 12:45
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Salle B204
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-2 rounded-full bg-surface-container overflow-hidden">
                        <div className="h-full rounded-full bg-secondary-container w-[0%]"></div>
                      </div>
                      <span className="font-label-lg text-label-lg text-on-surface-variant">
                        0/28
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      {"En attente"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="px-4 py-2 rounded-full bg-tertiary-fixed-dim hover:bg-tertiary-fixed text-on-tertiary-fixed font-label-lg text-label-lg transition-colors duration-200" type="button">
                      {"Faire l'appel"}
                    </button>
                  </td>
                </tr>
                <tr className="session-row hover:bg-surface-container-low/40 transition-colors duration-150" data-search="eco102 microéconomie sophie bernard l1 économie" data-status="done">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 rounded-lg bg-primary-container text-on-primary font-label-sm text-label-sm">
                        ECO102
                      </span>
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Microéconomie appliquée
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          CM · Semestre 1
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <p className="font-body-md text-body-md text-on-surface font-medium">
                      Pr. Sophie Bernard
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                      L1 Éco · Promo
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <p className="font-body-md text-body-md text-on-surface">
                      13:30 – 15:30
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Amphi Keynes
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-2 rounded-full bg-surface-container overflow-hidden">
                        <div className="h-full rounded-full bg-primary-container w-[88%]"></div>
                      </div>
                      <span className="font-label-lg text-label-lg text-on-surface">
                        44/50
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                      {"Effectué"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="px-4 py-2 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg text-label-lg transition-colors duration-200" type="button">
                      {"Voir l'appel"}
                    </button>
                  </td>
                </tr>
                <tr className="session-row hover:bg-surface-container-low/40 transition-colors duration-150" data-search="phy305 mécanique quantique julien moreau m1 physique" data-status="none">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 rounded-lg bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                        PHY305
                      </span>
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Mécanique quantique
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          TP Libre · Semestre 7
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <p className="font-body-md text-body-md text-on-surface font-medium">
                      Dr. Julien Moreau
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                      M1 Phy · Gr. 1
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <p className="font-body-md text-body-md text-on-surface">
                      15:45 – 17:45
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Labo C102
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-2 rounded-full bg-surface-container overflow-hidden">
                        <div className="h-full rounded-full bg-outline-variant w-[100%]"></div>
                      </div>
                      <span className="font-label-lg text-label-lg text-on-surface-variant">
                        18/18
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                      {"Non requis"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="px-4 py-2 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg text-label-lg transition-colors duration-200" type="button">
                      {"Voir l'appel"}
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
    </div>
  );
}
