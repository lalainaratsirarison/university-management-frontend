/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_feature_flags_adm_23/code.html — ne pas éditer à la main. */
export default function FeatureFlagsAdm23Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-8">
        <a className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight" href="#" title="UniPortail · Administration">
          {"U"}
        </a>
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
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined">
              grading
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-3">
        <a aria-current="page" className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest ambient-shadow text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
            settings
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="md:pl-20 pb-24 md:pb-12 min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 bg-surface dark:bg-inverse-surface">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-4 flex-1 max-w-md">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-extrabold tracking-tight md:hidden">
              UniPortail
            </span>
            <div className="relative w-full hidden sm:block">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                search
              </span>
              <input className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-lowest text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant border border-outline-variant/30 focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200" id="global-search" placeholder="Rechercher un flag, une clé technique..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-3">
            <button aria-label="Notifications" className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 relative" type="button">
              <span className="material-symbols-outlined">
                notifications
              </span>
              <span className="w-2 h-2 rounded-full bg-secondary-container absolute top-2.5 right-2.5"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <div className="pl-2 flex items-center gap-3">
              <img className="w-10 h-10 rounded-full object-cover bg-surface-container-high" data-alt="Portrait éditorial du Doyen de l'université dans un bureau lumineux et minimaliste, vêtu d'un blazer sombre sobre sur fond blanc cassé, éclairage naturel doux, esthétique moderne et professionnelle." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcQF_A1FAK_VUprt6w5R5mIbLIu5aH_rVt6VP-W3_rafvJZY1vJQtRbK3e1Ph6pjGrOXARxm0UD21CJ9Xm9QvWj_RhQvEu-5WcuKJuSQf3X1lhh-L_D91wYpVGVjr3QZpyWhSYZ-MxE0A8IBZlidIfNAqtbBsGYQuxdPml3FqqU-FOIXABAEA8m58aTb47PWS3bI6_jYZaohaT2YZtL3HqQnXsqw0ktq6XYY73SU8" />
              <div className="hidden lg:flex flex-col text-left">
                <span className="font-label-lg text-label-lg text-on-surface leading-tight">
                  UniPortail
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Administration
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 md:pt-6 space-y-8">
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              <span>
                ADM-23 · Administration système
              </span>
            </div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
              {"Feature flags & fonctionnalités"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              {"Pilotez le déploiement progressif des modules académiques, financiers et techniques d'UniPortail en temps réel."}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 ambient-shadow" id="open-new-flag-btn" type="button">
              <span className="material-symbols-outlined text-[20px]">
                add
              </span>
              <span>
                + Nouveau flag
              </span>
            </button>
          </div>
        </section>
        <section aria-label="Indicateurs des feature flags" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-lg bg-primary-container text-on-primary p-6 flex flex-col justify-between gap-6 ambient-shadow-lg">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-primary-container">
                Flags actifs
              </span>
              <span className="w-10 h-10 rounded-full bg-tertiary-container flex items-center justify-center text-tertiary-fixed-dim">
                <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
                  flag
                </span>
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-headline-lg text-headline-lg text-on-primary" id="kpi-active">
                4
              </span>
              <span className="px-3 py-1 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm">
                {"En production"}
              </span>
            </div>
          </div>
          <div className="rounded-lg bg-secondary-container text-on-secondary-fixed p-6 flex flex-col justify-between gap-6 ambient-shadow">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-secondary-fixed-variant">
                En test / Bêta
              </span>
              <span className="w-10 h-10 rounded-full bg-surface-container-lowest/80 flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined">
                  science
                </span>
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-headline-lg text-headline-lg text-on-secondary-fixed" id="kpi-beta">
                2
              </span>
              <span className="px-3 py-1 rounded-full bg-surface-container-lowest/85 text-on-secondary-fixed-variant font-label-sm text-label-sm">
                {"Staging & Bêta"}
              </span>
            </div>
          </div>
          <div className="rounded-lg bg-surface-container-lowest text-on-surface p-6 flex flex-col justify-between gap-6 ambient-shadow">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Désactivés
              </span>
              <span className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant">
                <span className="material-symbols-outlined">
                  toggle_off
                </span>
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-headline-lg text-headline-lg text-on-surface" id="kpi-inactive">
                2
              </span>
              <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                {"En veille"}
              </span>
            </div>
          </div>
        </section>
        <section className="rounded-lg bg-surface-container-lowest ambient-shadow overflow-hidden">
          <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface-container-lowest">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-2xl bg-surface-container flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined">
                  tune
                </span>
              </span>
              <div>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Liste des fonctionnalités
                </h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Basculez l'état d'un module pour l'activer ou le suspendre immédiatement.
                </p>
              </div>
            </div>
            <div aria-label="Filtrer par environnement" className="flex flex-wrap items-center gap-2" role="group">
              <button className="filter-btn px-4 py-2 rounded-full bg-primary text-on-primary font-label-sm text-label-sm transition-all duration-200" data-filter="all" type="button">
                Tous
              </button>
              <button className="filter-btn px-4 py-2 rounded-full bg-surface-container text-on-surface-variant hover:bg-surface-container-high font-label-sm text-label-sm transition-all duration-200" data-filter="Production" type="button">
                Production
              </button>
              <button className="filter-btn px-4 py-2 rounded-full bg-surface-container text-on-surface-variant hover:bg-surface-container-high font-label-sm text-label-sm transition-all duration-200" data-filter="Staging" type="button">
                Staging
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  <th className="py-3.5 px-6">
                    Nom de la fonctionnalité
                  </th>
                  <th className="py-3.5 px-6">
                    Clé technique
                  </th>
                  <th className="py-3.5 px-6">
                    Environnement
                  </th>
                  <th className="py-3.5 px-6">
                    Cible
                  </th>
                  <th className="py-3.5 px-6 text-right">
                    État (Actif / Inactif)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container" id="flags-tbody">
                <tr className="flag-row hover:bg-surface-container-low/60 transition-colors duration-150" data-active="true" data-env="Production" data-target="Tous">
                  <td className="py-4 px-6">
                    <div className="font-title-md text-title-md text-on-surface">
                      Paiement en ligne par carte
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Règlement des frais de scolarité par CB
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <code className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container text-on-surface font-body-sm text-body-sm">
                      <span className="material-symbols-outlined text-[15px] text-on-surface-variant">
                        code
                      </span>
                      {"enable_card_payment_v2"}
                    </code>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed-variant"></span>
                      {"Production"}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[15px]">
                        public
                      </span>
                      {"Tous"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button aria-checked="true" aria-label="Paiement en ligne par carte" className="flag-toggle relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full bg-primary transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2" role="switch" type="button">
                      <span className="toggle-knob pointer-events-none inline-block h-5 w-5 translate-x-6 translate-y-1 rounded-full bg-surface-container-lowest transition-transform duration-200"></span>
                    </button>
                  </td>
                </tr>
                <tr className="flag-row hover:bg-surface-container-low/60 transition-colors duration-150" data-active="true" data-env="Production" data-target="Tous">
                  <td className="py-4 px-6">
                    <div className="font-title-md text-title-md text-on-surface">
                      Présence par QR Code
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Émargement rapide en amphithéâtre
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <code className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container text-on-surface font-body-sm text-body-sm">
                      <span className="material-symbols-outlined text-[15px] text-on-surface-variant">
                        code
                      </span>
                      {"qr_attendance_checkin"}
                    </code>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed-variant"></span>
                      {"Production"}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[15px]">
                        public
                      </span>
                      {"Tous"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button aria-checked="true" aria-label="Présence par QR Code" className="flag-toggle relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full bg-primary transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2" role="switch" type="button">
                      <span className="toggle-knob pointer-events-none inline-block h-5 w-5 translate-x-6 translate-y-1 rounded-full bg-surface-container-lowest transition-transform duration-200"></span>
                    </button>
                  </td>
                </tr>
                <tr className="flag-row hover:bg-surface-container-low/60 transition-colors duration-150" data-active="true" data-env="Staging" data-target="Admin">
                  <td className="py-4 px-6">
                    <div className="font-title-md text-title-md text-on-surface">
                      Double correction des copies
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Anonymisation et double évaluation des examens
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <code className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container text-on-surface font-body-sm text-body-sm">
                      <span className="material-symbols-outlined text-[15px] text-on-surface-variant">
                        code
                      </span>
                      {"exam_double_blind_grading"}
                    </code>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      {"Staging"}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[15px]">
                        group
                      </span>
                      {"Admin"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button aria-checked="true" aria-label="Double correction des copies" className="flag-toggle relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full bg-primary transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2" role="switch" type="button">
                      <span className="toggle-knob pointer-events-none inline-block h-5 w-5 translate-x-6 translate-y-1 rounded-full bg-surface-container-lowest transition-transform duration-200"></span>
                    </button>
                  </td>
                </tr>
                <tr className="flag-row hover:bg-surface-container-low/60 transition-colors duration-150" data-active="true" data-env="Production" data-target="Bêta">
                  <td className="py-4 px-6">
                    <div className="font-title-md text-title-md text-on-surface">
                      Portail étudiant v2
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Nouvelle interface tableau de bord étudiant
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <code className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container text-on-surface font-body-sm text-body-sm">
                      <span className="material-symbols-outlined text-[15px] text-on-surface-variant">
                        code
                      </span>
                      {"student_portal_redesign"}
                    </code>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed-variant"></span>
                      {"Production"}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[15px]">
                        science
                      </span>
                      {"Bêta"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button aria-checked="true" aria-label="Portail étudiant v2" className="flag-toggle relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full bg-primary transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2" role="switch" type="button">
                      <span className="toggle-knob pointer-events-none inline-block h-5 w-5 translate-x-6 translate-y-1 rounded-full bg-surface-container-lowest transition-transform duration-200"></span>
                    </button>
                  </td>
                </tr>
                <tr className="flag-row hover:bg-surface-container-low/60 transition-colors duration-150" data-active="false" data-env="Staging" data-target="Admin">
                  <td className="py-4 px-6">
                    <div className="font-title-md text-title-md text-on-surface">
                      Notifications SMS
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Alertes urgentes d'annulation de cours
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <code className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container text-on-surface font-body-sm text-body-sm">
                      <span className="material-symbols-outlined text-[15px] text-on-surface-variant">
                        code
                      </span>
                      {"sms_urgent_alerts"}
                    </code>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      {"Staging"}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[15px]">
                        group
                      </span>
                      {"Admin"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button aria-checked="false" aria-label="Notifications SMS" className="flag-toggle relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full bg-surface-container-highest transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2" role="switch" type="button">
                      <span className="toggle-knob pointer-events-none inline-block h-5 w-5 translate-x-1 translate-y-1 rounded-full bg-surface-container-lowest transition-transform duration-200"></span>
                    </button>
                  </td>
                </tr>
                <tr className="flag-row hover:bg-surface-container-low/60 transition-colors duration-150" data-active="false" data-env="Production" data-target="Tous">
                  <td className="py-4 px-6">
                    <div className="font-title-md text-title-md text-on-surface">
                      Export PDF avancé
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Génération de relevés de notes signés
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <code className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container text-on-surface font-body-sm text-body-sm">
                      <span className="material-symbols-outlined text-[15px] text-on-surface-variant">
                        code
                      </span>
                      {"advanced_pdf_transcripts"}
                    </code>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed-variant"></span>
                      {"Production"}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[15px]">
                        public
                      </span>
                      {"Tous"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button aria-checked="false" aria-label="Export PDF avancé" className="flag-toggle relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full bg-surface-container-highest transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2" role="switch" type="button">
                      <span className="toggle-knob pointer-events-none inline-block h-5 w-5 translate-x-1 translate-y-1 rounded-full bg-surface-container-lowest transition-transform duration-200"></span>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest ambient-shadow-lg px-4 py-2 flex items-center justify-around">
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
          settings
        </span>
        <span className="font-label-sm text-label-sm">
          Paramètres
        </span>
      </a>
    </nav>
    <div className="fixed inset-0 z-50 hidden items-center justify-center bg-primary/40 backdrop-blur-sm p-4" id="new-flag-modal">
      <div className="bg-surface-container-lowest rounded-lg p-6 md:p-8 w-full max-w-lg ambient-shadow-lg space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-headline-md text-headline-md text-on-surface">
            Nouveau feature flag
          </h3>
          <button className="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface" id="close-modal-btn" type="button">
            <span className="material-symbols-outlined">
              close
            </span>
          </button>
        </div>
        <form className="space-y-4" id="new-flag-form">
          <div>
            <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="flag-name">
              Nom de la fonctionnalité
            </label>
            <input className="w-full px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/40 text-body-md focus:outline-none focus:ring-2 focus:ring-primary" id="flag-name" placeholder="Ex. Signature électronique des conventions" required type="text" />
          </div>
          <div>
            <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="flag-key">
              Clé technique
            </label>
            <input className="w-full px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/40 text-body-md focus:outline-none focus:ring-2 focus:ring-primary" id="flag-key" placeholder="Ex. e_signature_internships" required type="text" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="flag-env">
                Environnement
              </label>
              <select className="w-full px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/40 text-body-md focus:outline-none focus:ring-2 focus:ring-primary" id="flag-env">
                <option value="Production">
                  Production
                </option>
                <option value="Staging">
                  Staging
                </option>
              </select>
            </div>
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="flag-target">
                Cible
              </label>
              <select className="w-full px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/40 text-body-md focus:outline-none focus:ring-2 focus:ring-primary" id="flag-target">
                <option value="Tous">
                  Tous
                </option>
                <option value="Admin">
                  Admin
                </option>
                <option value="Bêta">
                  Bêta
                </option>
              </select>
            </div>
          </div>
          <div className="pt-2 flex items-center justify-end gap-3">
            <button className="px-5 py-2.5 rounded-full bg-surface-container text-on-surface font-label-lg text-label-lg hover:bg-surface-container-high transition-colors" id="cancel-modal-btn" type="button">
              Annuler
            </button>
            <button className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-colors" type="submit">
              Créer le flag
            </button>
          </div>
        </form>
      </div>
    </div>
    </div>
  );
}
