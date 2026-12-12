/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_ressources_salles_adm_60/code.html — ne pas éditer à la main. */
export default function RessourcesSallesAdm60Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <a className="w-11 h-11 rounded-2xl bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm transition-all duration-200 hover:scale-105" href="#" title="UniPortail — Administration">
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
        <a aria-current="page" className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest ambient-shadow text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Emploi du temps">
          <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
            calendar_month
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Notes & Examens">
          <span className="material-symbols-outlined">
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
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2 flex items-center justify-around ambient-shadow">
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau de bord
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl text-primary font-bold" href="#">
        <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi du temps
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes & Examens
        </span>
      </a>
    </nav>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-4 md:gap-8 flex-1">
            <div className="flex items-center gap-2.5">
              <span className="font-headline-sm text-headline-sm font-bold tracking-tight text-on-surface dark:text-inverse-on-surface">
                UniPortail
              </span>
              <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                Administration
              </span>
            </div>
            <div className="relative hidden sm:block w-full max-w-xs lg:max-w-sm">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                search
              </span>
              <input className="w-full pl-10 pr-4 py-2 rounded-full bg-surface-container-lowest border border-outline-variant/40 text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Rechercher un étudiant, un cours, une salle..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <button aria-label="Notifications" className="relative w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 ambient-shadow" type="button">
              <span className="material-symbols-outlined">
                notifications
              </span>
              <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 ambient-shadow" type="button">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <div className="hidden lg:block text-right">
                <p className="font-label-lg text-label-lg text-on-surface">
                  Pr. Laurent Mercier
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Doyen · Faculté des Sciences
                </p>
              </div>
              <img className="w-10 h-10 rounded-full object-cover ring-2 ring-surface-container-lowest ambient-shadow" data-alt="Portrait éditorial du Doyen de l'université, un homme distingué d'une cinquantaine d'années portant des lunettes modernes et une veste de costume sombre sur une chemise blanche, souriant avec bienveillance. Éclairage doux et lumineux de studio sur fond gris clair minimaliste #f8f9fa, esthétique contemporaine et chaleureuse." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVideAJy9Qwzr2gGIkgZWVKU_w23jasmEGhj3KgsyGUx9MBAN_Q8dPuHNigU8tm1e2jYjBJTiOxWb7M1XbATJc9a6CsQEUmLM74SOb1AbxH8H4jrIYbaD_TWNwXMkXG75RZRrzxoRJo9K-P-Zpmen3SXtWlRQk4o9akHdkIw9o9I_FtXBud9ZG0tzE_pZhh_962CJnJ18x4ydS2DiXuxg68pvEhV0L2CZ-YZH8c9w" />
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 space-y-8">
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
              {"ADM-60 · Emplois du temps"}
            </div>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {"Ressources & Salles"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              {"Pilotez le parc immobilier universitaire, gérez les capacités d'accueil et suivez l'équipement technique de chaque espace d'enseignement."}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary transition-all duration-200 ambient-shadow" type="button">
              <span className="material-symbols-outlined text-[20px]">
                add
              </span>
              {"+ Ajouter une salle"}
            </button>
          </div>
        </section>
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-lg bg-primary-container text-on-primary p-6 flex flex-col justify-between min-h-[156px] relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-primary/80">
                Campus & Bâtiments
              </span>
              <span className="w-10 h-10 rounded-2xl bg-on-primary/10 text-tertiary-fixed-dim flex items-center justify-center">
                <span className="material-symbols-outlined">
                  apartment
                </span>
              </span>
            </div>
            <div className="mt-4">
              <p className="font-headline-md text-headline-md text-on-primary">
                3 campus · 12 bâtiments
              </p>
              <p className="font-body-sm text-body-sm text-on-primary/70 mt-1">
                Nord, Centre-Ville & Technopole
              </p>
            </div>
          </div>
          <div className="rounded-lg bg-primary-container text-on-primary p-6 flex flex-col justify-between min-h-[156px] relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-primary/80">
                Salles actives
              </span>
              <span className="w-10 h-10 rounded-2xl bg-on-primary/10 text-tertiary-fixed-dim flex items-center justify-center">
                <span className="material-symbols-outlined">
                  meeting_room
                </span>
              </span>
            </div>
            <div className="mt-4">
              <p className="font-headline-md text-headline-md text-on-primary">
                84 salles · 4 200 places
              </p>
              <p className="font-body-sm text-body-sm text-tertiary-fixed-dim mt-1">
                81 disponibles · 3 en maintenance
              </p>
            </div>
          </div>
          <div className="rounded-lg bg-secondary-container text-on-secondary-fixed p-6 flex flex-col justify-between min-h-[156px] relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-secondary-fixed/90">
                Taux d'occupation
              </span>
              <span className="w-10 h-10 rounded-2xl bg-on-secondary-fixed/10 text-on-secondary-fixed flex items-center justify-center">
                <span className="material-symbols-outlined">
                  monitoring
                </span>
              </span>
            </div>
            <div className="mt-4">
              <p className="font-headline-md text-headline-md text-on-secondary-fixed">
                76 % cette semaine
              </p>
              <div className="w-full h-2 rounded-full bg-on-secondary-fixed/15 mt-2 overflow-hidden">
                <div className="h-full rounded-full bg-on-secondary-fixed" style={{"width": "76%"}}></div>
              </div>
            </div>
          </div>
        </section>
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div aria-label="Vues des ressources" className="inline-flex p-1.5 rounded-full bg-surface-container-low" role="tablist">
              <button aria-selected="true" className="view-tab px-5 py-2 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg ambient-shadow transition-all duration-200" role="tab" type="button">
                {"Salles (84)"}
              </button>
              <button aria-selected="false" className="view-tab px-5 py-2 rounded-full text-on-surface-variant font-label-lg text-label-lg hover:text-on-surface transition-all duration-200" role="tab" type="button">
                {"Bâtiments (12)"}
              </button>
              <button aria-selected="false" className="view-tab px-5 py-2 rounded-full text-on-surface-variant font-label-lg text-label-lg hover:text-on-surface transition-all duration-200" role="tab" type="button">
                {"Campus (3)"}
              </button>
            </div>
            <span className="font-body-md text-body-md text-on-surface-variant" id="results-count">
              {"Affichage de"}
              <strong className="text-on-surface">
                6
              </strong>
              {"salles sur 84"}
            </span>
          </div>
          <div className="rounded-lg bg-surface-container-lowest p-4 ambient-shadow grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                search
              </span>
              <input className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface border border-outline-variant/50 text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:ring-2 focus:ring-primary/20" id="filter-search" placeholder="Nom ou code (ex: Amphi A, B204)..." type="text" />
            </div>
            <div className="relative">
              <select className="w-full px-4 py-2.5 rounded-xl bg-surface border border-outline-variant/50 text-body-md font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20" id="filter-campus">
                <option value="">
                  Tous les campus
                </option>
                <option value="Campus Nord">
                  Campus Nord
                </option>
                <option value="Campus Centre-Ville">
                  Campus Centre-Ville
                </option>
                <option value="Campus Technopole">
                  Campus Technopole
                </option>
              </select>
            </div>
            <div className="relative">
              <select className="w-full px-4 py-2.5 rounded-xl bg-surface border border-outline-variant/50 text-body-md font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20" id="filter-type">
                <option value="">
                  Tous les types
                </option>
                <option value="Amphithéâtre">
                  Amphithéâtre
                </option>
                <option value="Salle TD">
                  Salle TD
                </option>
                <option value="Labo Info">
                  Labo Info
                </option>
              </select>
            </div>
            <div className="relative">
              <select className="w-full px-4 py-2.5 rounded-xl bg-surface border border-outline-variant/50 text-body-md font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20" id="filter-equip">
                <option value="">
                  Tous les équipements
                </option>
                <option value="Vidéoprojecteur">
                  Vidéoprojecteur
                </option>
                <option value="Visio">
                  Visio
                </option>
                <option value="Postes PC">
                  Postes PC
                </option>
              </select>
            </div>
          </div>
        </section>
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" id="view-salles">
          <article className="room-card rounded-lg bg-surface-container-lowest p-6 ambient-shadow ambient-shadow-hover transition-all duration-200 flex flex-col justify-between gap-5" data-campus="Campus Nord" data-equip="Vidéoprojecteur,Visio" data-name="amphi a" data-type="Amphithéâtre">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-primary-container text-tertiary-fixed-dim flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined">
                      stadium
                    </span>
                  </div>
                  <div>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">
                      Amphi A
                    </h2>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Bât. Sciences · Campus Nord
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                  {"Disponible"}
                </span>
              </div>
              <div className="flex items-center gap-4 text-body-md font-body-md text-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-on-surface">
                    group
                  </span>
                  <strong className="text-on-surface">
                    240 places
                  </strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-on-surface">
                    category
                  </span>
                  {"Amphithéâtre"}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  Projecteur
                </span>
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  Climatisation
                </span>
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  Visio
                </span>
              </div>
            </div>
            <div className="pt-4 border-t border-surface-container flex items-center justify-between">
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                Prochain cours : 14h00
              </span>
              <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg hover:bg-primary-container hover:text-on-primary transition-all duration-200" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  edit
                </span>
                {"Modifier"}
              </button>
            </div>
          </article>
          <article className="room-card rounded-lg bg-surface-container-lowest p-6 ambient-shadow ambient-shadow-hover transition-all duration-200 flex flex-col justify-between gap-5" data-campus="Campus Centre-Ville" data-equip="Vidéoprojecteur" data-name="salle b204" data-type="Salle TD">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-surface-container-low text-on-surface flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined">
                      meeting_room
                    </span>
                  </div>
                  <div>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">
                      Salle B204
                    </h2>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Bât. Lettres · Campus Centre-Ville
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                  {"Disponible"}
                </span>
              </div>
              <div className="flex items-center gap-4 text-body-md font-body-md text-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-on-surface">
                    group
                  </span>
                  <strong className="text-on-surface">
                    36 places
                  </strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-on-surface">
                    category
                  </span>
                  {"Salle TD"}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  Projecteur
                </span>
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  Tableau interactif
                </span>
              </div>
            </div>
            <div className="pt-4 border-t border-surface-container flex items-center justify-between">
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                Libre toute l'après-midi
              </span>
              <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg hover:bg-primary-container hover:text-on-primary transition-all duration-200" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  edit
                </span>
                {"Modifier"}
              </button>
            </div>
          </article>
          <article className="room-card rounded-lg bg-surface-container-lowest p-6 ambient-shadow ambient-shadow-hover transition-all duration-200 flex flex-col justify-between gap-5" data-campus="Campus Technopole" data-equip="Vidéoprojecteur,Postes PC" data-name="labo info 1" data-type="Labo Info">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-secondary-container/20 text-secondary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined">
                      computer
                    </span>
                  </div>
                  <div>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">
                      Labo Info 1
                    </h2>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Bât. Numérique · Campus Technopole
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                  {"Disponible"}
                </span>
              </div>
              <div className="flex items-center gap-4 text-body-md font-body-md text-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-on-surface">
                    group
                  </span>
                  <strong className="text-on-surface">
                    24 places
                  </strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-on-surface">
                    category
                  </span>
                  {"Labo Info"}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  24 PC
                </span>
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  Projecteur
                </span>
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  Climatisation
                </span>
              </div>
            </div>
            <div className="pt-4 border-t border-surface-container flex items-center justify-between">
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                TP Algorithmique à 15h30
              </span>
              <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg hover:bg-primary-container hover:text-on-primary transition-all duration-200" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  edit
                </span>
                {"Modifier"}
              </button>
            </div>
          </article>
          <article className="room-card rounded-lg bg-surface-container-lowest p-6 ambient-shadow ambient-shadow-hover transition-all duration-200 flex flex-col justify-between gap-5" data-campus="Campus Nord" data-equip="Visio" data-name="salle c102" data-type="Salle TD">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-surface-container-low text-on-surface flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined">
                      meeting_room
                    </span>
                  </div>
                  <div>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">
                      Salle C102
                    </h2>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Bât. Biologie · Campus Nord
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
                  {"En maintenance"}
                </span>
              </div>
              <div className="flex items-center gap-4 text-body-md font-body-md text-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-on-surface">
                    group
                  </span>
                  <strong className="text-on-surface">
                    42 places
                  </strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-on-surface">
                    category
                  </span>
                  {"Salle TD"}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  Visio
                </span>
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  Climatisation
                </span>
              </div>
            </div>
            <div className="pt-4 border-t border-surface-container flex items-center justify-between">
              <span className="font-body-sm text-body-sm text-error">
                Intervention audio jusqu'à 17h
              </span>
              <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg hover:bg-primary-container hover:text-on-primary transition-all duration-200" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  edit
                </span>
                {"Modifier"}
              </button>
            </div>
          </article>
          <article className="room-card rounded-lg bg-surface-container-lowest p-6 ambient-shadow ambient-shadow-hover transition-all duration-200 flex flex-col justify-between gap-5" data-campus="Campus Centre-Ville" data-equip="Vidéoprojecteur,Visio" data-name="amphi b" data-type="Amphithéâtre">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-primary-container text-tertiary-fixed-dim flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined">
                      stadium
                    </span>
                  </div>
                  <div>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">
                      Amphi B
                    </h2>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Bât. Droit · Campus Centre-Ville
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                  {"Disponible"}
                </span>
              </div>
              <div className="flex items-center gap-4 text-body-md font-body-md text-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-on-surface">
                    group
                  </span>
                  <strong className="text-on-surface">
                    180 places
                  </strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-on-surface">
                    category
                  </span>
                  {"Amphithéâtre"}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  Projecteur
                </span>
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  Visio
                </span>
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  Enregistrement
                </span>
              </div>
            </div>
            <div className="pt-4 border-t border-surface-container flex items-center justify-between">
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                Conférence à 18h00
              </span>
              <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg hover:bg-primary-container hover:text-on-primary transition-all duration-200" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  edit
                </span>
                {"Modifier"}
              </button>
            </div>
          </article>
          <article className="room-card rounded-lg bg-surface-container-lowest p-6 ambient-shadow ambient-shadow-hover transition-all duration-200 flex flex-col justify-between gap-5" data-campus="Campus Technopole" data-equip="Postes PC,Visio" data-name="labo info 3" data-type="Labo Info">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-secondary-container/20 text-secondary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined">
                      computer
                    </span>
                  </div>
                  <div>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">
                      Labo Info 3
                    </h2>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Bât. Numérique · Campus Technopole
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                  {"Disponible"}
                </span>
              </div>
              <div className="flex items-center gap-4 text-body-md font-body-md text-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-on-surface">
                    group
                  </span>
                  <strong className="text-on-surface">
                    30 places
                  </strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px] text-on-surface">
                    category
                  </span>
                  {"Labo Info"}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  30 PC
                </span>
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  Visio
                </span>
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  Climatisation
                </span>
              </div>
            </div>
            <div className="pt-4 border-t border-surface-container flex items-center justify-between">
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                Disponible jusqu'à 19h00
              </span>
              <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg hover:bg-primary-container hover:text-on-primary transition-all duration-200" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  edit
                </span>
                {"Modifier"}
              </button>
            </div>
          </article>
        </section>
        <section className="hidden grid-cols-1 md:grid-cols-3 gap-6" id="view-batiments">
          <div className="rounded-lg bg-surface-container-lowest p-6 ambient-shadow space-y-2">
            <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
              Campus Nord
            </span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface pt-2">
              Bâtiment Sciences
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              18 salles · 1 120 places · 3 amphis
            </p>
          </div>
          <div className="rounded-lg bg-surface-container-lowest p-6 ambient-shadow space-y-2">
            <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
              Campus Centre-Ville
            </span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface pt-2">
              Bâtiment Lettres & Droit
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              24 salles · 1 450 places · 4 amphis
            </p>
          </div>
          <div className="rounded-lg bg-surface-container-lowest p-6 ambient-shadow space-y-2">
            <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
              Campus Technopole
            </span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface pt-2">
              Bâtiment Numérique
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              14 salles · 580 places · 8 labos info
            </p>
          </div>
        </section>
        <section className="hidden grid-cols-1 md:grid-cols-3 gap-6" id="view-campus">
          <div className="rounded-lg bg-surface-container-lowest p-6 ambient-shadow space-y-2">
            <h3 className="font-headline-sm text-headline-sm text-on-surface">
              Campus Nord
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              5 bâtiments · 34 salles · 1 850 places
            </p>
          </div>
          <div className="rounded-lg bg-surface-container-lowest p-6 ambient-shadow space-y-2">
            <h3 className="font-headline-sm text-headline-sm text-on-surface">
              Campus Centre-Ville
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              4 bâtiments · 32 salles · 1 620 places
            </p>
          </div>
          <div className="rounded-lg bg-surface-container-lowest p-6 ambient-shadow space-y-2">
            <h3 className="font-headline-sm text-headline-sm text-on-surface">
              Campus Technopole
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              3 bâtiments · 18 salles · 730 places
            </p>
          </div>
        </section>
      </main>
    </div>
    <div className="hidden fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm flex items-center justify-center p-4" id="room-modal">
      <div className="bg-surface-container-lowest rounded-lg max-w-md w-full p-6 space-y-5 ambient-shadow">
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-headline-sm text-on-surface" id="modal-title">
            Ajouter une salle
          </h2>
          <button className="w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:text-on-surface" type="button">
            <span className="material-symbols-outlined">
              close
            </span>
          </button>
        </div>
        <div className="space-y-3">
          <div>
            <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
              Nom / Code de la salle
            </label>
            <input className="w-full px-4 py-2.5 rounded-xl bg-surface border border-outline-variant/50 text-body-md font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20" id="modal-room-name" placeholder="Ex: Salle D105" type="text" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
                Capacité (places)
              </label>
              <input className="w-full px-4 py-2.5 rounded-xl bg-surface border border-outline-variant/50 text-body-md font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20" type="number" value="40" />
            </div>
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1">
                Statut
              </label>
              <select className="w-full px-4 py-2.5 rounded-xl bg-surface border border-outline-variant/50 text-body-md font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20">
                <option>
                  Disponible
                </option>
                <option>
                  En maintenance
                </option>
              </select>
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button className="px-5 py-2.5 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg" type="button">
            Annuler
          </button>
          <button className="px-5 py-2.5 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg" type="button">
            Enregistrer
          </button>
        </div>
      </div>
    </div>
    </div>
  );
}
