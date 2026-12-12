/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_valuations_examens_adm_80/code.html — ne pas éditer à la main. */
export default function ValuationsExamensAdm80Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside aria-label="Navigation principale" className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-1">
        <a className="w-11 h-11 rounded-2xl bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight transition-all duration-200 hover:scale-105" href="#" title="UniPortail · Administration">
          {"U"}
        </a>
      </div>
      <nav className="flex flex-col items-center gap-4">
        <a className="group relative flex items-center justify-center w-12 h-12 rounded-2xl text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
          <span className="material-symbols-outlined text-[22px]" data-icon="dashboard">
            dashboard
          </span>
          <span className="sr-only">
            Tableau de bord
          </span>
        </a>
        <a className="group relative flex items-center justify-center w-12 h-12 rounded-2xl text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Étudiants">
          <span className="material-symbols-outlined text-[22px]" data-icon="school">
            school
          </span>
          <span className="sr-only">
            Étudiants
          </span>
        </a>
        <a className="group relative flex items-center justify-center w-12 h-12 rounded-2xl text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Emploi du temps">
          <span className="material-symbols-outlined text-[22px]" data-icon="calendar_month">
            calendar_month
          </span>
          <span className="sr-only">
            Emploi du temps
          </span>
        </a>
        <a aria-current="page" className="group relative flex items-center justify-center w-12 h-12 rounded-2xl bg-surface-container-lowest ambient-shadow text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Notes & Examens">
          <span className="material-symbols-outlined text-[22px]" data-icon="grading" data-weight="fill" style={{"fontVariationSettings": "'FILL' 1"}}>
            grading
          </span>
          <span className="sr-only">
            Notes & Examens
          </span>
        </a>
      </nav>
      <div className="flex flex-col items-center gap-3">
        <a className="flex items-center justify-center w-11 h-11 rounded-2xl text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined text-[20px]" data-icon="settings">
            settings
          </span>
          <span className="sr-only">
            Paramètres
          </span>
        </a>
        <a className="flex items-center justify-center w-11 h-11 rounded-2xl text-on-surface-variant dark:text-surface-variant hover:text-error hover:bg-error-container/40 transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined text-[20px]" data-icon="logout">
            logout
          </span>
          <span className="sr-only">
            Déconnexion
          </span>
        </a>
      </div>
    </aside>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-4 md:gap-6">
            <div className="flex items-center gap-2.5">
              <span className="font-headline-sm text-headline-sm font-bold tracking-tight text-on-surface dark:text-inverse-on-surface">
                UniPortail
              </span>
              <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                Administration
              </span>
            </div>
            <div className="hidden lg:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-72 ambient-shadow focus-within:ring-1 focus-within:ring-primary transition-all duration-200">
              <span className="material-symbols-outlined text-on-surface-variant text-[18px] mr-2" data-icon="search">
                search
              </span>
              <input className="bg-transparent border-none p-0 w-full font-body-sm text-body-sm text-on-surface placeholder:text-on-surface-variant/70 focus:ring-0" placeholder="Rechercher un étudiant, cours..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-3">
            <button aria-label="Notifications" className="relative flex items-center justify-center w-10 h-10 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-[21px]" data-icon="notifications">
                notifications
              </span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button aria-label="Aide" className="flex items-center justify-center w-10 h-10 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-[21px]" data-icon="help_outline">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover ring-2 ring-surface-container-lowest ambient-shadow" data-alt="Portrait éditorial lumineux d'un doyen d'université souriant en costume sombre minimaliste et chemise blanche, éclairage doux de studio sur fond gris clair neutre, esthétique moderne et institutionnelle avec contraste net et palette blanc, noir et accents chauds." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBC1Cn1qgt0uspZ0Uu8pOIwDDpjQvVLa_Xp5K7B9UOwuJg8zIK1cFxCpadmC0PnmscwUEvszbut32acA1qOvzrX294zy4m-GQDAIFfYUE4qq8Nwb6yMqy1ERlXJ_ggrKwWvoYr58SN56NtEp1O08AhQbaLFFlxRFzfYb00lviGI10WcxuOS02blDaWYpSQfoMrPK2kjC9fD9Q9LCK8oXebHj_f28yiCIFrV4c39bcM" />
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 md:pt-6 space-y-8">
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest ambient-shadow">
              <span className="w-2 h-2 rounded-full bg-secondary-container"></span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                ADM-80 · Évaluations & notes
              </span>
            </div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
              {"Évaluations & examens"}
            </h1>
            <p className="font-body-md text-body-md md:font-body-lg md:text-body-lg text-on-surface-variant max-w-2xl">
              {"Pilotage des sessions d'examens, suivi de la correction des copies et publication des résultats académiques."}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 ambient-shadow" type="button">
              <span className="material-symbols-outlined text-[18px]" data-icon="add">
                add
              </span>
              <span>
                + Nouvelle évaluation
              </span>
            </button>
          </div>
        </section>
        <section aria-label="Indicateurs clés" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="rounded-lg bg-primary-container text-on-primary p-6 md:p-7 flex flex-col justify-between min-h-[168px] relative overflow-hidden">
            <div className="flex items-start justify-between">
              <span className="font-label-lg text-label-lg text-on-primary/80">
                Évaluations planifiées
              </span>
              <div className="w-10 h-10 rounded-2xl bg-on-primary/10 flex items-center justify-center text-tertiary-fixed-dim">
                <span className="material-symbols-outlined text-[20px]" data-icon="event_note">
                  event_note
                </span>
              </div>
            </div>
            <div className="mt-6 flex items-baseline justify-between">
              <span className="font-headline-lg text-headline-lg text-on-primary">
                32
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-tertiary-fixed-dim/20 text-tertiary-fixed-dim font-label-sm text-label-sm">
                {"Semestre en cours"}
              </span>
            </div>
          </article>
          <article className="rounded-lg bg-secondary-container text-on-secondary-fixed p-6 md:p-7 flex flex-col justify-between min-h-[168px]">
            <div className="flex items-start justify-between">
              <span className="font-label-lg text-label-lg text-on-secondary-fixed/85">
                Copies en attente de correction
              </span>
              <div className="w-10 h-10 rounded-2xl bg-on-secondary-fixed/10 flex items-center justify-center text-on-secondary-fixed">
                <span className="material-symbols-outlined text-[20px]" data-icon="pending_actions">
                  pending_actions
                </span>
              </div>
            </div>
            <div className="mt-6 flex items-baseline justify-between">
              <span className="font-headline-lg text-headline-lg text-on-secondary-fixed">
                148
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-lowest/70 text-on-secondary-fixed font-label-sm text-label-sm">
                {"6 jurys actifs"}
              </span>
            </div>
          </article>
          <article className="rounded-lg bg-surface-container-lowest text-on-surface p-6 md:p-7 flex flex-col justify-between min-h-[168px] ambient-shadow">
            <div className="flex items-start justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Notes publiées
              </span>
              <div className="w-10 h-10 rounded-2xl bg-surface-container-low flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[20px]" data-icon="verified">
                  verified
                </span>
              </div>
            </div>
            <div className="mt-6 space-y-2.5">
              <div className="flex items-baseline justify-between">
                <span className="font-headline-lg text-headline-lg text-on-surface">
                  84 %
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  +12 % cette semaine
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                <div className="h-full rounded-full bg-primary" style={{"width": "84%"}}></div>
              </div>
            </div>
          </article>
        </section>
        <section aria-label="Filtres et recherche" className="rounded-lg bg-surface-container-lowest p-4 md:p-6 ambient-shadow space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
            <div className="lg:col-span-5 relative flex items-center">
              <span className="material-symbols-outlined text-on-surface-variant text-[19px] absolute left-3.5 pointer-events-none" data-icon="search">
                search
              </span>
              <input className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-low border-none font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:ring-2 focus:ring-primary transition-all" id="searchInput" placeholder="Rechercher par code (INF301), intitulé ou enseignant..." type="text" />
            </div>
            <div className="lg:col-span-3">
              <select aria-label="Formation" className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border-none font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary transition-all" id="formationFilter">
                <option value="all">
                  Formation : Toutes
                </option>
                <option value="Licence Informatique">
                  Licence Informatique
                </option>
                <option value="Licence Mathématiques">
                  Licence Mathématiques
                </option>
                <option value="Licence Économie">
                  Licence Économie
                </option>
                <option value="Master Droit">
                  Master Droit
                </option>
              </select>
            </div>
            <div className="lg:col-span-2">
              <select aria-label="Semestre" className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border-none font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary transition-all" id="semestreFilter">
                <option value="all">
                  Semestre : Tous
                </option>
                <option value="S1">
                  Semestre 1
                </option>
                <option value="S2">
                  Semestre 2
                </option>
                <option value="S4">
                  Semestre 4
                </option>
                <option value="S6">
                  Semestre 6
                </option>
              </select>
            </div>
            <div className="lg:col-span-2">
              <select aria-label="Type d'évaluation" className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border-none font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary transition-all" id="typeFilter">
                <option value="all">
                  Type : Tous
                </option>
                <option value="Partiel">
                  Partiel
                </option>
                <option value="Contrôle continu">
                  Contrôle continu
                </option>
                <option value="TP">
                  TP
                </option>
                <option value="Rattrapage">
                  Rattrapage
                </option>
              </select>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="inline-flex flex-wrap items-center gap-2" id="statusTabs" role="tablist">
              <button className="status-tab px-4 py-2 rounded-full font-label-lg text-label-lg bg-primary text-on-primary transition-all" data-status="all" type="button">
                {"Tous"}
              </button>
              <button className="status-tab px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:text-on-surface transition-all" data-status="Planifiée" type="button">
                {"À venir"}
              </button>
              <button className="status-tab px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:text-on-surface transition-all" data-status="En correction" type="button">
                {"En correction"}
              </button>
              <button className="status-tab px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:text-on-surface transition-all" data-status="Publiée" type="button">
                {"Publiées"}
              </button>
            </div>
            <span className="font-body-sm text-body-sm text-on-surface-variant" id="resultsCount">
              6 évaluations affichées
            </span>
          </div>
        </section>
        <section aria-label="Liste des évaluations" className="space-y-4" id="evaluationsList"></section>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2.5 flex items-center justify-around ambient-shadow">
      <a className="flex flex-col items-center gap-1 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="dashboard">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="school">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="calendar_month">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center gap-1 text-primary font-bold" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="grading" data-weight="fill" style={{"fontVariationSettings": "'FILL' 1"}}>
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Examens
        </span>
      </a>
    </nav>
    <div className="hidden fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm flex items-center justify-center p-4" id="newEvalModal">
      <div className="bg-surface-container-lowest rounded-lg max-w-lg w-full p-6 md:p-8 ambient-shadow space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <span className="font-label-sm text-label-sm text-secondary">
              ADM-80 · Création
            </span>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Nouvelle évaluation
            </h2>
          </div>
          <button className="w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:text-on-surface" type="button">
            <span className="material-symbols-outlined text-[20px]" data-icon="close">
              close
            </span>
          </button>
        </div>
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
                Code matière
              </label>
              <input className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border-none font-body-md text-body-md focus:ring-2 focus:ring-primary" placeholder="ex: INF305" required type="text" />
            </div>
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
                Type
              </label>
              <select className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border-none font-body-md text-body-md focus:ring-2 focus:ring-primary">
                <option>
                  Partiel
                </option>
                <option>
                  Contrôle continu
                </option>
                <option>
                  TP
                </option>
                <option>
                  Rattrapage
                </option>
              </select>
            </div>
          </div>
          <div>
            <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
              Intitulé de l'épreuve
            </label>
            <input className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border-none font-body-md text-body-md focus:ring-2 focus:ring-primary" placeholder="ex: Intelligence Artificielle & Apprentissage" required type="text" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
                Date
              </label>
              <input className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border-none font-body-md text-body-md focus:ring-2 focus:ring-primary" required type="date" />
            </div>
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
                Salle
              </label>
              <input className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border-none font-body-md text-body-md focus:ring-2 focus:ring-primary" placeholder="ex: Amphi B" required type="text" />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button className="px-5 py-2.5 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg" type="button">
              Annuler
            </button>
            <button className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg" type="submit">
              Planifier
            </button>
          </div>
        </form>
      </div>
    </div>
    </div>
  );
}
