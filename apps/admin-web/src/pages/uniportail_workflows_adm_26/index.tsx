/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_workflows_adm_26/code.html — ne pas éditer à la main. */
export default function WorkflowsAdm26Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-1" title="UniPortail · Administration">
          <div className="w-11 h-11 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm">
            {"U"}
          </div>
        </div>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4">
          <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined">
              dashboard
            </span>
          </a>
          <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Étudiants">
            <span className="material-symbols-outlined">
              school
            </span>
          </a>
          <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Emploi du temps">
            <span className="material-symbols-outlined">
              calendar_month
            </span>
          </a>
          <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined">
              grading
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-4">
        <a aria-current="page" className="w-12 h-12 rounded-full flex items-center justify-center bg-surface-container-lowest ambient-shadow text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
            settings
          </span>
        </a>
        <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-6">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 gap-2 ambient-shadow w-64 lg:w-80">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                search
              </span>
              <input className="bg-transparent border-none p-0 focus:ring-0 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant w-full" placeholder="Rechercher un workflow, un rôle..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 relative" title="Notifications" type="button">
              <span className="material-symbols-outlined">
                notifications
              </span>
              <span className="w-2 h-2 rounded-full bg-secondary-container absolute top-2.5 right-2.5"></span>
            </button>
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" title="Aide" type="button">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover bg-surface-container-high" data-alt="Portrait éditorial lumineux du Doyen de l'université dans un bureau moderne et épuré, éclairage naturel doux, palette blanc cassé et noir profond avec une touche corail subtile, style minimaliste contemporain." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB72gh4AhkuS6jLGj0dJ4gYRkktNjH1cbBpwutI6TY5llSp8RAp2D9d8MepzvvGjYirNLku0vHc4i6NFwHgy9cp6Rdkt7AEnZK39c5wzPRDbEn0gepd122pZl1MTGkIscCQ5Xbl03gFFzXGbEuQv4fP85c7bZKA_kwp_R-YFKFyuve3QyP0bB9fnGlsdt32IGKJ0if0fdX3HRnaKNh8pr1cdNtT_HFX2upSA5YpaWU" />
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 md:pt-6 flex-1">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              <span>
                ADM-26 · Administration système
              </span>
            </div>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {"Workflows & circuits de validation"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              {"Configurez les étapes, les transitions et les rôles autorisés pour chaque processus académique et administratif."}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="inline-flex items-center gap-2 bg-primary text-on-primary hover:bg-primary-container px-6 py-3 rounded-full font-label-lg text-label-lg transition-all duration-200 ambient-shadow" type="button">
              <span className="material-symbols-outlined text-[20px]">
                add
              </span>
              <span>
                + Nouveau workflow
              </span>
            </button>
          </div>
        </section>
        <section className="mb-8">
          <div aria-label="Sélecteur de workflow" className="flex flex-wrap items-center gap-3" role="tablist">
            <button aria-selected="true" className="workflow-tab px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-primary text-on-primary transition-all duration-200" data-workflow="inscription" role="tab" type="button">
              {"Inscription étudiante"}
            </button>
            <button aria-selected="false" className="workflow-tab px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface ambient-shadow transition-all duration-200" data-workflow="attestation" role="tab" type="button">
              {"Demande d'attestation"}
            </button>
            <button aria-selected="false" className="workflow-tab px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface ambient-shadow transition-all duration-200" data-workflow="absence" role="tab" type="button">
              {"Justification d'absence"}
            </button>
            <button aria-selected="false" className="workflow-tab px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface ambient-shadow transition-all duration-200" data-workflow="remboursement" role="tab" type="button">
              {"Remboursement finance"}
            </button>
          </div>
        </section>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Schéma du circuit actif
                  </span>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface mt-1" id="workflow-title">
                    Inscription étudiante
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-[16px]">
                      account_tree
                    </span>
                    <span id="workflow-step-count">
                      5 étapes
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                    {"Actif · v2.4"}
                  </span>
                </div>
              </div>
              <div className="space-y-4" id="flow-canvas"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-secondary-container text-on-secondary-fixed rounded-lg p-6 flex flex-col justify-between gap-4">
                <div className="flex items-start justify-between">
                  <span className="material-symbols-outlined text-[28px]">
                    verified_user
                  </span>
                  <span className="px-3 py-1 rounded-full bg-surface-container-lowest/80 text-on-secondary-fixed font-label-sm text-label-sm">
                    Sécurité RBAC
                  </span>
                </div>
                <div>
                  <h3 className="font-headline-sm text-headline-sm">
                    Contrôle des transitions
                  </h3>
                  <p className="font-body-md text-body-md mt-1 opacity-90">
                    {"Chaque transition vérifie automatiquement le rôle de l'utilisateur et journalise l'horodatage dans l'audit système."}
                  </p>
                </div>
              </div>
              <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
                <div className="flex items-start justify-between">
                  <span className="material-symbols-outlined text-[28px] text-on-surface">
                    schedule
                  </span>
                  <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                    SLA Moyen
                  </span>
                </div>
                <div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    48h ouvrées
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                    {"Relance automatique envoyée aux validateurs en cas de dépassement du délai imparti."}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <aside className="lg:col-span-4 bg-primary-container text-on-primary rounded-lg p-6 md:p-7 space-y-6 sticky top-24">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-label-sm text-label-sm text-tertiary-fixed-dim">
                  Configuration de l'étape
                </span>
                <h2 className="font-headline-sm text-headline-sm text-on-primary mt-1" id="config-step-name">
                  En vérification scolarité
                </h2>
              </div>
              <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm shrink-0" id="config-step-badge">
                {"Intermédiaire"}
              </span>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block font-label-sm text-label-sm text-on-primary-container mb-1.5" htmlFor="input-step-label">
                  Libellé de l'étape
                </label>
                <input className="w-full rounded-xl bg-inverse-surface border-none text-on-primary font-body-md text-body-md px-4 py-2.5 focus:ring-2 focus:ring-tertiary-fixed-dim" id="input-step-label" type="text" value="En vérification scolarité" />
              </div>
              <div>
                <label className="block font-label-sm text-label-sm text-on-primary-container mb-1.5" htmlFor="input-step-sla">
                  Délai SLA maximum
                </label>
                <select className="w-full rounded-xl bg-inverse-surface border-none text-on-primary font-body-md text-body-md px-4 py-2.5 focus:ring-2 focus:ring-tertiary-fixed-dim" id="input-step-sla">
                  <option value="24h">
                    24 heures ouvrées
                  </option>
                  <option selected value="48h">
                    48 heures ouvrées
                  </option>
                  <option value="72h">
                    72 heures ouvrées
                  </option>
                  <option value="none">
                    Sans limite
                  </option>
                </select>
              </div>
              <div>
                <span className="block font-label-sm text-label-sm text-on-primary-container mb-2">
                  Rôles autorisés sur cette étape
                </span>
                <div className="flex flex-wrap gap-2" id="config-roles-list"></div>
              </div>
              <div className="pt-2 space-y-3">
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="font-body-md text-body-md text-on-primary">
                    Notification par e-mail
                  </span>
                  <input checked className="rounded text-tertiary-fixed-dim bg-inverse-surface border-none focus:ring-0 w-5 h-5" type="checkbox" />
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="font-body-md text-body-md text-on-primary">
                    Commentaire obligatoire si rejet
                  </span>
                  <input checked className="rounded text-tertiary-fixed-dim bg-inverse-surface border-none focus:ring-0 w-5 h-5" type="checkbox" />
                </label>
              </div>
            </div>
            <div className="pt-4 flex flex-col gap-3">
              <button className="w-full py-3 px-6 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg hover:bg-tertiary-fixed transition-all duration-200 flex items-center justify-center gap-2" type="button">
                <span className="material-symbols-outlined text-[20px]">
                  save
                </span>
                <span>
                  Enregistrer l'étape
                </span>
              </button>
              <button className="w-full py-2.5 px-6 rounded-full bg-inverse-surface text-on-primary font-label-lg text-label-lg hover:bg-surface-dim hover:text-on-surface transition-all duration-200" type="button">
                {"Dupliquer la règle"}
              </button>
            </div>
          </aside>
        </section>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface dark:bg-inverse-surface px-4 py-2 flex items-center justify-around ambient-shadow">
      <a className="flex flex-col items-center gap-1 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Accueil
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Agenda
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center gap-1 p-2 text-primary font-bold" href="#">
        <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
          settings
        </span>
        <span className="font-label-sm text-label-sm">
          Admin
        </span>
      </a>
    </nav>
    <div className="fixed bottom-20 md:bottom-8 right-4 md:right-8 z-50 hidden bg-primary-container text-on-primary px-5 py-3 rounded-full font-label-lg text-label-lg ambient-shadow items-center gap-2" id="toast">
      <span className="material-symbols-outlined text-tertiary-fixed-dim text-[20px]">
        check_circle
      </span>
      <span id="toast-message">
        Configuration enregistrée
      </span>
    </div>
    </div>
  );
}
