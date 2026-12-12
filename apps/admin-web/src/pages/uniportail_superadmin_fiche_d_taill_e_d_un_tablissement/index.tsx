/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_superadmin_fiche_d_taill_e_d_un_tablissement/code.html — ne pas éditer à la main. */
export default function SuperadminFicheDTaillEDUnTablissementPage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-6">
        <a className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm transition-all duration-200 hover:scale-105" href="#" title="UniPortail">
          {"U"}
        </a>
      </div>
      <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4">
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
          <span className="material-symbols-outlined" data-icon="dashboard">
            dashboard
          </span>
        </a>
        <a aria-current="page" className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest ambient-card text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Étudiants">
          <span className="material-symbols-outlined" data-icon="school" data-weight="fill" style={{"fontVariationSettings": "'FILL' 1"}}>
            school
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Emploi du temps">
          <span className="material-symbols-outlined" data-icon="calendar_month">
            calendar_month
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Notes & Examens">
          <span className="material-symbols-outlined" data-icon="grading">
            grading
          </span>
        </a>
      </nav>
      <div className="flex flex-col items-center gap-3">
        <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined" data-icon="settings">
            settings
          </span>
        </a>
        <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-error hover:bg-error-container/40 transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined" data-icon="logout">
            logout
          </span>
        </a>
      </div>
    </aside>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2 flex items-center justify-around ambient-card">
      <a className="flex flex-col items-center gap-1 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="dashboard">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 p-2 text-primary font-bold" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="school" data-weight="fill" style={{"fontVariationSettings": "'FILL' 1"}}>
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="calendar_month">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="grading">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes
        </span>
      </a>
    </nav>
    <div className="md:pl-20 pb-24 md:pb-12">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 sm:px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-6">
            <span className="font-headline-sm text-headline-sm font-bold tracking-tight text-on-surface dark:text-inverse-on-surface">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center gap-2 bg-surface-container-lowest rounded-full px-4 py-2 w-72 ambient-card">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px]" data-icon="search">
                search
              </span>
              <input className="bg-transparent border-none p-0 text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:ring-0 w-full" placeholder="Rechercher un établissement..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 relative" type="button">
              <span className="material-symbols-outlined text-[22px]" data-icon="notifications">
                notifications
              </span>
              <span className="w-2 h-2 rounded-full bg-secondary-container absolute top-2.5 right-2.5"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-[22px]" data-icon="help_outline">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img className="w-10 h-10 rounded-full object-cover bg-surface-container" data-alt="Portrait éditorial minimaliste d'un administrateur universitaire en lumière douce, portant une veste sombre structurée sur un fond gris très clair et épuré. L'esthétique est moderne, lumineuse et professionnelle, s'intégrant parfaitement à une interface de portail académique minimaliste aux tons neutres." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmK7bStMzRXb0ZJd2U5KyqotGxM8j8MQiMG9CzkLxmeiKBVMwTairFa6TUs12jMp2orJkLC7rFnVtl5t07c7tm1eCWMpW8frCBUJBBeaDOhu4O7Qld-kJXdb5m4tAldyq1hVvWmiINrO7BHBK_4UsqBcKpDf3nIDK2Gz1f5x-RyBM-8_BsZmxnQHI7JVBcigkHf4xEFQNBJg7ny7UlbEtwD6eihLr8m2basPJlKrE" />
            </div>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-8 pt-2 space-y-6">
        <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-label-lg font-label-lg text-on-surface-variant">
          <a className="hover:text-on-surface transition-colors" href="#">
            Établissements
          </a>
          <span className="material-symbols-outlined text-[18px] text-outline" data-icon="chevron_right">
            chevron_right
          </span>
          <span className="text-on-surface font-semibold">
            Université Lumière Lyon
          </span>
        </nav>
        <section className="bg-surface-container-lowest rounded-lg p-6 sm:p-8 ambient-card flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <img className="w-20 h-20 rounded-2xl object-cover bg-surface-container-low shrink-0" data-alt="Logo institutionnel moderne et épuré de l'Université Lumière Lyon, composé de formes géométriques noires et dorées évoquant un livre ouvert et un rayon lumineux sur fond blanc pur. Style graphique minimaliste éditorial, haute précision, adapté à une interface SaaS universitaire contemporaine." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAb5pH22lTr8tzNih-h6Grd37sajBjp0wQk01jv054iFyLevKQ6uh5isskVe0ZllRWEUiCp6spotXEs4okDholYUzMsvlZ40-oUnDdo5ydiUAXVDn0vx27nsjvbKHDVvrJ2duuUYxjPdHwAhPpIlKTBMujc-ZAmn9I7EaP2CEy4RnJo16wf8HFBCRVhadD9YrcmVvKN8wJJMpqcRlns66jhznjLv0oAKEMxIYMz_0k" />
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="font-headline-lg-mobile md:font-headline-md text-headline-lg-mobile md:text-headline-md text-on-surface">
                  {"Université Lumière Lyon"}
                </h1>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                  {"Actif"}
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                  {"Plan Université"}
                </span>
              </div>
              <div className="flex items-center gap-2 text-on-surface-variant font-body-md text-body-md">
                <span className="material-symbols-outlined text-[18px]" data-icon="language">
                  language
                </span>
                <span className="font-medium text-on-surface">
                  lyon-lumiere.uniportail.fr
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-[18px]" data-icon="login">
                login
              </span>
              {"Se connecter en tant qu'Admin"}
            </button>
            <button className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-error-container text-on-error-container font-label-lg text-label-lg hover:bg-error hover:text-on-error transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-[18px]" data-icon="block">
                block
              </span>
              {"Suspendre le compte"}
            </button>
          </div>
        </section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-6">
            <section className="bg-surface-container-lowest rounded-lg p-6 sm:p-8 ambient-card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Informations & Configuration
                </h2>
                <button className="text-label-lg font-label-lg text-on-surface-variant hover:text-on-surface inline-flex items-center gap-1 transition-colors" type="button">
                  <span className="material-symbols-outlined text-[18px]" data-icon="edit">
                    edit
                  </span>
                  {"Modifier"}
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-4 rounded-2xl bg-surface-container-low space-y-1">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Domaine personnalisé
                  </span>
                  <p className="font-title-md text-title-md text-on-surface">
                    lyon-lumiere.uniportail.fr
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-surface-container-low space-y-1">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Administrateur principal
                  </span>
                  <p className="font-title-md text-title-md text-on-surface">
                    Claire Moreau
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    c.moreau@univ-lyon.fr
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-surface-container-low space-y-1">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Date de création
                  </span>
                  <p className="font-title-md text-title-md text-on-surface">
                    14 septembre 2023
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-surface-container-low space-y-1">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Fuseau horaire
                  </span>
                  <p className="font-title-md text-title-md text-on-surface">
                    Europe/Paris (UTC+1)
                  </p>
                </div>
              </div>
            </section>
            <section className="bg-surface-container-lowest rounded-lg p-6 sm:p-8 ambient-card">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    Modules activés
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    5 modules actifs sur cet établissement
                  </p>
                </div>
              </div>
              <div className="space-y-3" id="modules-list">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-low">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface">
                      <span className="material-symbols-outlined text-[20px]" data-icon="grading">
                        grading
                      </span>
                    </div>
                    <span className="font-title-md text-title-md text-on-surface">
                      Gestion des notes & examens
                    </span>
                  </div>
                  <button aria-checked="true" className="module-toggle relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full bg-primary transition-colors duration-200 p-1" role="switch" type="button">
                    <span className="toggle-knob pointer-events-none inline-block h-5 w-5 transform rounded-full bg-surface-container-lowest transition duration-200 translate-x-5"></span>
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-low">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface">
                      <span className="material-symbols-outlined text-[20px]" data-icon="calendar_month">
                        calendar_month
                      </span>
                    </div>
                    <span className="font-title-md text-title-md text-on-surface">
                      Emplois du temps
                    </span>
                  </div>
                  <button aria-checked="true" className="module-toggle relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full bg-primary transition-colors duration-200 p-1" role="switch" type="button">
                    <span className="toggle-knob pointer-events-none inline-block h-5 w-5 transform rounded-full bg-surface-container-lowest transition duration-200 translate-x-5"></span>
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-low">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface">
                      <span className="material-symbols-outlined text-[20px]" data-icon="fact_check">
                        fact_check
                      </span>
                    </div>
                    <span className="font-title-md text-title-md text-on-surface">
                      Assiduité & Justificatifs
                    </span>
                  </div>
                  <button aria-checked="true" className="module-toggle relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full bg-primary transition-colors duration-200 p-1" role="switch" type="button">
                    <span className="toggle-knob pointer-events-none inline-block h-5 w-5 transform rounded-full bg-surface-container-lowest transition duration-200 translate-x-5"></span>
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-low">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface">
                      <span className="material-symbols-outlined text-[20px]" data-icon="payments">
                        payments
                      </span>
                    </div>
                    <span className="font-title-md text-title-md text-on-surface">
                      Paiement en ligne
                    </span>
                  </div>
                  <button aria-checked="true" className="module-toggle relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full bg-primary transition-colors duration-200 p-1" role="switch" type="button">
                    <span className="toggle-knob pointer-events-none inline-block h-5 w-5 transform rounded-full bg-surface-container-lowest transition duration-200 translate-x-5"></span>
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-low">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface">
                      <span className="material-symbols-outlined text-[20px]" data-icon="smartphone">
                        smartphone
                      </span>
                    </div>
                    <span className="font-title-md text-title-md text-on-surface">
                      Application Mobile Étudiant
                    </span>
                  </div>
                  <button aria-checked="true" className="module-toggle relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full bg-primary transition-colors duration-200 p-1" role="switch" type="button">
                    <span className="toggle-knob pointer-events-none inline-block h-5 w-5 transform rounded-full bg-surface-container-lowest transition duration-200 translate-x-5"></span>
                  </button>
                </div>
              </div>
            </section>
          </div>
          <div className="lg:col-span-5 space-y-6">
            <section className="bg-primary-container text-on-primary rounded-lg p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-headline-sm text-headline-sm text-on-primary">
                  Consommation & Quotas
                </h2>
                <span className="material-symbols-outlined text-tertiary-fixed-dim text-[24px]" data-icon="donut_large">
                  donut_large
                </span>
              </div>
              <div className="space-y-2.5">
                <div className="flex items-baseline justify-between">
                  <span className="font-body-md text-body-md text-primary-fixed">
                    Utilisateurs actifs
                  </span>
                  <span className="font-label-lg text-label-lg text-on-primary">
                    4 200 / 5 000
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-inverse-surface overflow-hidden">
                  <div className="h-full rounded-full bg-tertiary-fixed-dim" style={{"width": "84%"}}></div>
                </div>
                <p className="font-body-sm text-body-sm text-on-primary-container">
                  84 % de la capacité utilisée
                </p>
              </div>
              <div className="space-y-2.5">
                <div className="flex items-baseline justify-between">
                  <span className="font-body-md text-body-md text-primary-fixed">
                    Stockage utilisé
                  </span>
                  <span className="font-label-lg text-label-lg text-on-primary">
                    124 Go / 500 Go
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-inverse-surface overflow-hidden">
                  <div className="h-full rounded-full bg-tertiary-fixed-dim" style={{"width": "24.8%"}}></div>
                </div>
                <p className="font-body-sm text-body-sm text-on-primary-container">
                  24,8 % de l'espace alloué
                </p>
              </div>
            </section>
            <section className="bg-surface-container-lowest rounded-lg p-6 sm:p-8 ambient-card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Historique des paiements
                </h2>
                <span className="material-symbols-outlined text-on-surface-variant text-[22px]" data-icon="receipt_long">
                  receipt_long
                </span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-low">
                  <div className="space-y-1">
                    <p className="font-title-md text-title-md text-on-surface">
                      Mars 2025
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="font-body-md text-body-md font-semibold text-on-surface">
                        1 200 €
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                        Payée
                      </span>
                    </div>
                  </div>
                  <button className="w-10 h-10 rounded-full bg-surface-container-lowest text-on-surface hover:bg-primary hover:text-on-primary flex items-center justify-center transition-all duration-200 ambient-card" title="Télécharger la facture PDF" type="button">
                    <span className="material-symbols-outlined text-[20px]" data-icon="download">
                      download
                    </span>
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-low">
                  <div className="space-y-1">
                    <p className="font-title-md text-title-md text-on-surface">
                      Février 2025
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="font-body-md text-body-md font-semibold text-on-surface">
                        1 200 €
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                        Payée
                      </span>
                    </div>
                  </div>
                  <button className="w-10 h-10 rounded-full bg-surface-container-lowest text-on-surface hover:bg-primary hover:text-on-primary flex items-center justify-center transition-all duration-200 ambient-card" title="Télécharger la facture PDF" type="button">
                    <span className="material-symbols-outlined text-[20px]" data-icon="download">
                      download
                    </span>
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-low">
                  <div className="space-y-1">
                    <p className="font-title-md text-title-md text-on-surface">
                      Janvier 2025
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="font-body-md text-body-md font-semibold text-on-surface">
                        1 200 €
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                        Payée
                      </span>
                    </div>
                  </div>
                  <button className="w-10 h-10 rounded-full bg-surface-container-lowest text-on-surface hover:bg-primary hover:text-on-primary flex items-center justify-center transition-all duration-200 ambient-card" title="Télécharger la facture PDF" type="button">
                    <span className="material-symbols-outlined text-[20px]" data-icon="download">
                      download
                    </span>
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
    </div>
  );
}
