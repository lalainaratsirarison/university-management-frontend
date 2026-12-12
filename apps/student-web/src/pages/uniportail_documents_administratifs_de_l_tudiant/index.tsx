/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_documents_administratifs_de_l_tudiant/code.html — ne pas éditer à la main. */
export default function DocumentsAdministratifsDeLTudiantPage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-8">
        <a className="w-11 h-11 rounded-2xl bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm font-bold tracking-tight transition-transform duration-200 hover:scale-105" href="#" title="UniPortail — Administration">
          {"U"}
        </a>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-3">
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined">
              dashboard
            </span>
          </a>
          <a aria-current="page" className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest ambient-shadow text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Étudiants">
            <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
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
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined">
            settings
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-error hover:bg-error-container/40 transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md dark:bg-inverse-surface">
        <div className="flex justify-between items-center w-full px-4 sm:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-6 flex-1">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center gap-2.5 bg-surface-container-lowest rounded-full px-4 py-2 w-full max-w-xs ambient-shadow focus-within:ring-2 focus-within:ring-primary/20 transition-all duration-200">
              <span className="material-symbols-outlined text-on-surface-variant text-lg">
                search
              </span>
              <input className="bg-transparent border-0 p-0 text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant focus:ring-0 w-full" placeholder="Rechercher un étudiant, un document..." type="text" />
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
              <img className="w-10 h-10 rounded-full object-cover ring-2 ring-surface-container-lowest ambient-shadow" data-alt="Portrait éditorial du Doyen de l'université dans un bureau universitaire moderne et lumineux. L'homme porte un blazer sombre élégant sur une chemise claire, avec une expression bienveillante et professionnelle. Lumière naturelle douce, arrière-plan flouté aux tons neutres blanc et gris perle, esthétique minimaliste et contemporaine." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwR5YzgTVPpRJYfJwhW4VIWnWFBrql86yU4PizxO_TacWFCmjhH748N4dn3nPJqmds74kZ0imNueAtUZK6KMJj9FXerBnBclXvOTmhsc4twAgEmYTP2rRVTAIOYMtCVmMui3DLqrexhveJFIFyzws-PxoesdeEFbjpOh8NFgsr2GsbiRABdCKreKxu_gBbNGSQaHgNYXjtDWvTv5a4PDqD-0NRufkjpUAJD5pmmbw" />
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-2 space-y-6">
        <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-2 font-label-sm text-label-sm text-on-surface-variant">
          <a className="hover:text-on-surface transition-colors" href="#">
            Étudiants
          </a>
          <span className="material-symbols-outlined text-sm text-outline">
            chevron_right
          </span>
          <a className="hover:text-on-surface transition-colors" href="#">
            Licence 3 Informatique
          </a>
          <span className="material-symbols-outlined text-sm text-outline">
            chevron_right
          </span>
          <a className="hover:text-on-surface transition-colors" href="#">
            Léa Moreau
          </a>
          <span className="material-symbols-outlined text-sm text-outline">
            chevron_right
          </span>
          <span className="text-on-surface font-semibold">
            Documents administratifs
          </span>
        </nav>
        <section className="bg-surface-container-lowest rounded-lg p-6 sm:p-8 ambient-shadow flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="relative shrink-0">
              <img className="w-20 h-20 rounded-full object-cover ring-4 ring-surface-container-low" data-alt="Portrait lumineux et moderne de Léa Moreau, étudiante en informatique de vingt-et-un ans, souriante et confiante dans un campus universitaire contemporain. Elle porte un pull léger épuré dans des tons neutres, éclairage naturel doux, arrière-plan architectural minimaliste blanc et gris clair, style éditorial chaleureux." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLNTk-slqV40VbpDnPZXsH2QUDRwktEctMAB3fMCoNCa1fEWTvTSju5XSPXDi2j-jDEWRw-OAWUdRnbdIpTY6ro_9tOmA8pB8c1OC9Iy_R1bfMpxvCfhKPmcS4AaB7PSd7DvPFvYG5v_wf3cNwsZUv_Tj6jbqRMroBAyFSRgXcbWJNQG3bIB04Wjl0Y5hnQlqpTCmDZaKn_r1-PjgKBBlOK6G3PxT4T7Rv7V1Gg5s" />
              <span className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-tertiary-fixed border-2 border-surface-container-lowest flex items-center justify-center" title="Dossier complet">
                <span className="material-symbols-outlined text-on-tertiary-fixed text-[12px] font-bold">
                  check
                </span>
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="font-headline-md text-headline-md text-on-surface">
                  Léa Moreau
                </h1>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                  {"Inscrite"}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-body-md font-body-md text-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base text-outline">
                    badge
                  </span>
                  {"ETU-2025-0842"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base text-outline">
                    school
                  </span>
                  {"Licence 3 Informatique"}
                </span>
                <a className="inline-flex items-center gap-1.5 hover:text-on-surface transition-colors" href="mailto:lea.moreau@univ-portail.fr">
                  <span className="material-symbols-outlined text-base text-outline">
                    mail
                  </span>
                  {"lea.moreau@univ-portail.fr"}
                </a>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface font-label-lg text-label-lg transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-lg">
                edit
              </span>
              {"Modifier le profil"}
            </button>
            <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-lg">
                add
              </span>
              {"Demander un document"}
            </button>
          </div>
        </section>
        <div aria-label="Dossier étudiant" className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar" role="tablist">
          <a aria-selected="false" className="shrink-0 px-5 py-2.5 rounded-full bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low font-label-lg text-label-lg ambient-shadow transition-all duration-200" href="#" role="tab">
            {"Vue d'ensemble"}
          </a>
          <a aria-selected="false" className="shrink-0 px-5 py-2.5 rounded-full bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low font-label-lg text-label-lg ambient-shadow transition-all duration-200" href="#" role="tab">
            {"Relevé de notes"}
          </a>
          <a aria-selected="false" className="shrink-0 px-5 py-2.5 rounded-full bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low font-label-lg text-label-lg ambient-shadow transition-all duration-200" href="#" role="tab">
            {"Assiduité"}
          </a>
          <a aria-selected="true" className="shrink-0 px-5 py-2.5 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg ambient-shadow transition-all duration-200" href="#" role="tab">
            {"Documents administratifs"}
          </a>
        </div>
        <section aria-label="Indicateurs des documents" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-primary-container text-on-primary rounded-lg p-6 ambient-shadow-lg flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-primary-fixed-dim">
                Documents disponibles
              </span>
              <span className="material-symbols-outlined text-tertiary-fixed-dim">
                folder_open
              </span>
            </div>
            <div className="flex items-end justify-between">
              <span className="font-headline-lg text-headline-lg">
                8
              </span>
              <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                À jour
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest text-on-surface rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Attestations générées
              </span>
              <span className="material-symbols-outlined text-on-surface-variant">
                verified
              </span>
            </div>
            <div className="flex items-end justify-between">
              <span className="font-headline-lg text-headline-lg">
                4
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                Année 2024-2025
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest text-on-surface rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Pièces justificatives
              </span>
              <span className="material-symbols-outlined text-on-surface-variant">
                fact_check
              </span>
            </div>
            <div className="flex items-end justify-between">
              <span className="font-headline-lg text-headline-lg">
                3 / 3
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                Toutes validées
              </span>
            </div>
          </div>
          <div className="bg-secondary-container text-on-secondary-fixed rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-secondary-fixed">
                Demandes en cours
              </span>
              <span className="material-symbols-outlined text-on-secondary-fixed">
                pending_actions
              </span>
            </div>
            <div className="flex items-end justify-between">
              <span className="font-headline-lg text-headline-lg">
                1
              </span>
              <span className="px-3 py-1 rounded-full bg-surface-container-lowest/90 text-on-secondary-fixed font-label-sm text-label-sm">
                En attente
              </span>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 sm:p-8 ambient-shadow space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Documents officiels & attestations
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                Consultez, vérifiez et téléchargez les pièces officielles du dossier universitaire.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="flex items-center gap-2 bg-surface-container-low rounded-xl px-3.5 py-2 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                <span className="material-symbols-outlined text-on-surface-variant text-lg">
                  search
                </span>
                <input className="bg-transparent border-0 p-0 text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant focus:ring-0 w-full sm:w-48" id="docSearch" placeholder="Filtrer par nom..." type="text" />
              </div>
              <div className="flex items-center gap-1.5 bg-surface-container-low p-1 rounded-full overflow-x-auto" id="categoryFilters">
                <button className="filter-btn px-3.5 py-1.5 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm transition-all" data-cat="Tous" type="button">
                  Tous
                </button>
                <button className="filter-btn px-3.5 py-1.5 rounded-full text-on-surface-variant hover:text-on-surface font-label-sm text-label-sm transition-all" data-cat="Scolarité" type="button">
                  Scolarité
                </button>
                <button className="filter-btn px-3.5 py-1.5 rounded-full text-on-surface-variant hover:text-on-surface font-label-sm text-label-sm transition-all" data-cat="Examens" type="button">
                  Examens
                </button>
                <button className="filter-btn px-3.5 py-1.5 rounded-full text-on-surface-variant hover:text-on-surface font-label-sm text-label-sm transition-all" data-cat="Justificatifs" type="button">
                  Justificatifs
                </button>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="documentsGrid">
            <article className="doc-card group p-5 rounded-DEFAULT bg-surface-container-low/60 hover:bg-surface-container-low transition-all duration-200 flex items-center justify-between gap-4" data-category="Scolarité" data-title="Attestation de scolarité 2024-2025">
              <div className="flex items-start gap-4 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-surface-container-lowest ambient-shadow flex items-center justify-center shrink-0 text-primary">
                  <span className="material-symbols-outlined">
                    description
                  </span>
                </div>
                <div className="min-w-0 space-y-1">
                  <h3 className="font-title-md text-title-md text-on-surface truncate">
                    Attestation de scolarité 2024-2025
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Émis le 12 sept. 2024 · PDF · 240 Ko
                  </p>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                    {"Validé"}
                  </span>
                </div>
              </div>
              <button className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-lowest hover:bg-primary-container hover:text-on-primary text-on-surface font-label-sm text-label-sm ambient-shadow transition-all duration-200" type="button">
                <span className="material-symbols-outlined text-base">
                  download
                </span>
                <span className="hidden sm:inline">
                  Télécharger
                </span>
              </button>
            </article>
            <article className="doc-card group p-5 rounded-DEFAULT bg-surface-container-low/60 hover:bg-surface-container-low transition-all duration-200 flex items-center justify-between gap-4" data-category="Scolarité" data-title="Carte étudiante numérique">
              <div className="flex items-start gap-4 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-surface-container-lowest ambient-shadow flex items-center justify-center shrink-0 text-primary">
                  <span className="material-symbols-outlined">
                    badge
                  </span>
                </div>
                <div className="min-w-0 space-y-1">
                  <h3 className="font-title-md text-title-md text-on-surface truncate">
                    Carte étudiante numérique
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Émis le 04 sept. 2024 · PNG · 1,1 Mo
                  </p>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                    {"Active"}
                  </span>
                </div>
              </div>
              <button className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-lowest hover:bg-primary-container hover:text-on-primary text-on-surface font-label-sm text-label-sm ambient-shadow transition-all duration-200" type="button">
                <span className="material-symbols-outlined text-base">
                  download
                </span>
                <span className="hidden sm:inline">
                  Télécharger
                </span>
              </button>
            </article>
            <article className="doc-card group p-5 rounded-DEFAULT bg-surface-container-low/60 hover:bg-surface-container-low transition-all duration-200 flex items-center justify-between gap-4" data-category="Examens" data-title="Relevé de notes Semestre 4">
              <div className="flex items-start gap-4 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-surface-container-lowest ambient-shadow flex items-center justify-center shrink-0 text-primary">
                  <span className="material-symbols-outlined">
                    grading
                  </span>
                </div>
                <div className="min-w-0 space-y-1">
                  <h3 className="font-title-md text-title-md text-on-surface truncate">
                    Relevé de notes Semestre 4
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Émis le 28 juin 2024 · PDF · 410 Ko
                  </p>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                    {"Signé"}
                  </span>
                </div>
              </div>
              <button className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-lowest hover:bg-primary-container hover:text-on-primary text-on-surface font-label-sm text-label-sm ambient-shadow transition-all duration-200" type="button">
                <span className="material-symbols-outlined text-base">
                  download
                </span>
                <span className="hidden sm:inline">
                  Télécharger
                </span>
              </button>
            </article>
            <article className="doc-card group p-5 rounded-DEFAULT bg-surface-container-low/60 hover:bg-surface-container-low transition-all duration-200 flex items-center justify-between gap-4" data-category="Examens" data-title="Certificat de réussite Semestre 4">
              <div className="flex items-start gap-4 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-surface-container-lowest ambient-shadow flex items-center justify-center shrink-0 text-secondary">
                  <span className="material-symbols-outlined">
                    workspace_premium
                  </span>
                </div>
                <div className="min-w-0 space-y-1">
                  <h3 className="font-title-md text-title-md text-on-surface truncate">
                    Certificat de réussite Semestre 4
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Demandé le 15 janv. 2025 · PDF · 320 Ko
                  </p>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
                    {"En attente de signature"}
                  </span>
                </div>
              </div>
              <button className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface-variant font-label-sm text-label-sm ambient-shadow transition-all duration-200" type="button">
                <span className="material-symbols-outlined text-base">
                  schedule
                </span>
                <span className="hidden sm:inline">
                  Télécharger
                </span>
              </button>
            </article>
            <article className="doc-card group p-5 rounded-DEFAULT bg-surface-container-low/60 hover:bg-surface-container-low transition-all duration-200 flex items-center justify-between gap-4" data-category="Justificatifs" data-title="Attestation d'assurance responsabilité civile">
              <div className="flex items-start gap-4 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-surface-container-lowest ambient-shadow flex items-center justify-center shrink-0 text-primary">
                  <span className="material-symbols-outlined">
                    shield
                  </span>
                </div>
                <div className="min-w-0 space-y-1">
                  <h3 className="font-title-md text-title-md text-on-surface truncate">
                    Attestation d'assurance responsabilité civile
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Déposé le 02 sept. 2024 · PDF · 180 Ko
                  </p>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                    {"Pièce justificative validée"}
                  </span>
                </div>
              </div>
              <button className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-lowest hover:bg-primary-container hover:text-on-primary text-on-surface font-label-sm text-label-sm ambient-shadow transition-all duration-200" type="button">
                <span className="material-symbols-outlined text-base">
                  download
                </span>
                <span className="hidden sm:inline">
                  Télécharger
                </span>
              </button>
            </article>
            <article className="doc-card group p-5 rounded-DEFAULT bg-surface-container-low/60 hover:bg-surface-container-low transition-all duration-200 flex items-center justify-between gap-4" data-category="Justificatifs" data-title="Quitus de bibliothèque">
              <div className="flex items-start gap-4 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-surface-container-lowest ambient-shadow flex items-center justify-center shrink-0 text-primary">
                  <span className="material-symbols-outlined">
                    local_library
                  </span>
                </div>
                <div className="min-w-0 space-y-1">
                  <h3 className="font-title-md text-title-md text-on-surface truncate">
                    Quitus de bibliothèque
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Émis le 10 janv. 2025 · PDF · 150 Ko
                  </p>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                    {"Validé"}
                  </span>
                </div>
              </div>
              <button className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-lowest hover:bg-primary-container hover:text-on-primary text-on-surface font-label-sm text-label-sm ambient-shadow transition-all duration-200" type="button">
                <span className="material-symbols-outlined text-base">
                  download
                </span>
                <span className="hidden sm:inline">
                  Télécharger
                </span>
              </button>
            </article>
          </div>
        </section>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md ambient-shadow-lg px-4 py-2 flex items-center justify-around">
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-xl">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center gap-0.5 py-1 px-3 text-primary font-bold" href="#">
        <span className="material-symbols-outlined text-xl" style={{"fontVariationSettings": "'FILL' 1"}}>
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-xl">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-xl">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes
        </span>
      </a>
    </nav>
    <div className="fixed bottom-20 md:bottom-6 right-6 z-50 hidden items-center gap-2.5 px-5 py-3 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg ambient-shadow-lg" id="toast">
      <span className="material-symbols-outlined text-tertiary-fixed-dim text-lg">
        check_circle
      </span>
      <span id="toastMessage"></span>
    </div>
    </div>
  );
}
