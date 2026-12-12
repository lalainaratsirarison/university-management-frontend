/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_niveaux_d_une_formation_adm_43/code.html — ne pas éditer à la main. */
export default function NiveauxDUneFormationAdm43Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-8">
        <a className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight" href="#" title="UniPortail — Administration">
          {"U"}
        </a>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4">
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-primary dark:text-inverse-primary font-bold bg-surface-container-lowest shadow-[0_8px_24px_rgba(17,17,17,0.04)] transition-all duration-200" href="#" title="Tableau de bord">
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
      <div className="flex flex-col items-center gap-4">
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined">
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
    <nav aria-label="Navigation mobile" className="flex md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest px-4 py-2 justify-around items-center shadow-[0_-4px_20px_rgba(17,17,17,0.06)]">
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-primary font-bold" href="#">
        <span className="material-symbols-outlined">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau de bord
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi du temps
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes & Examens
        </span>
      </a>
    </nav>
    <div className="md:pl-20 min-h-screen flex flex-col">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-4 md:gap-6">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-64 lg:w-80 shadow-[0_2px_12px_rgba(17,17,17,0.03)]">
              <span className="material-symbols-outlined text-on-surface-variant mr-2 text-[20px]">
                search
              </span>
              <input className="bg-transparent border-0 p-0 text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant focus:ring-0 w-full" placeholder="Rechercher une formation, un niveau..." type="text" />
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
            <div className="flex items-center gap-3 pl-2">
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover bg-surface-container-high" data-alt="Portrait éditorial du Doyen de la faculté des sciences, homme d'âge mûr en costume sombre et chemise blanche, souriant avec assurance dans un bureau universitaire lumineux au design minimaliste et moderne, éclairage naturel doux, palette claire et contrastes nets." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8CMHFBpw2G27lm4NzXghw9-QqXOqbP-X4oe-Uo9kOjBUYH0u0KfRec3_6Y4CvZb5aLwDxBzPrZ33jPacxN6S01CNGHO-tWomt7mROfQE37088AtbT8dffecH1gsOSn3kFTMwihg4DX5X0y9l3y5r8QTzfVPTSqT9QaY3KWyk_SRByPh5kxPR7E4qQmbZYn5epq9dXLsHjS5OGHAttyR9mhAMfmgtBbAQmSYGLa6w" />
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 pb-24 md:pb-12">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 font-label-lg text-label-lg text-on-surface-variant">
            <a className="hover:text-on-surface transition-colors" href="#">
              Formations
            </a>
            <span className="material-symbols-outlined text-[16px]">
              chevron_right
            </span>
            <a className="hover:text-on-surface transition-colors" href="#">
              Licence Informatique
            </a>
            <span className="material-symbols-outlined text-[16px]">
              chevron_right
            </span>
            <span className="text-on-surface">
              Niveaux
            </span>
          </nav>
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
            {"ADM-43 · Structure académique"}
          </span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {"Niveaux — Licence Informatique"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-1">
              {"Organisation des années d'études, crédits ECTS et répartition des effectifs."}
            </p>
          </div>
          <button className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-primary-container rounded-full px-6 py-3 font-label-lg text-label-lg transition-all duration-200 self-start sm:self-auto shrink-0" type="button">
            <span className="material-symbols-outlined text-[20px]">
              add
            </span>
            <span>
              + Ajouter un niveau
            </span>
          </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          <div className="lg:col-span-4 flex flex-col gap-gutter">
            <section className="bg-primary-container text-on-primary rounded-lg p-6 md:p-8 flex flex-col justify-between gap-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-tertiary-container text-tertiary-fixed-dim font-label-sm text-label-sm mb-3">
                    {"Code L-INFO"}
                  </span>
                  <h2 className="font-headline-md text-headline-md text-on-primary">
                    {"Licence Informatique"}
                  </h2>
                  <p className="font-body-md text-body-md text-on-primary-container mt-1">
                    {"Faculté Sciences & Technologies"}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-tertiary-container flex items-center justify-center text-tertiary-fixed-dim shrink-0">
                  <span className="material-symbols-outlined">
                    account_tree
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="bg-inverse-surface rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-tertiary-fixed-dim mb-1">
                    <span className="material-symbols-outlined text-[18px]">
                      workspace_premium
                    </span>
                    <span className="font-label-sm text-label-sm">
                      Volume total
                    </span>
                  </div>
                  <p className="font-headline-sm text-headline-sm text-on-primary">
                    180 crédits ECTS
                  </p>
                </div>
                <div className="bg-inverse-surface rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-tertiary-fixed-dim mb-1">
                    <span className="material-symbols-outlined text-[18px]">
                      layers
                    </span>
                    <span className="font-label-sm text-label-sm">
                      Structure
                    </span>
                  </div>
                  <p className="font-headline-sm text-headline-sm text-on-primary">
                    3 niveaux
                  </p>
                </div>
              </div>
              <div className="bg-inverse-surface rounded-2xl p-4 flex items-center justify-between">
                <div>
                  <span className="font-label-sm text-label-sm text-on-primary-container">
                    Effectif total inscrit
                  </span>
                  <p className="font-headline-sm text-headline-sm text-on-primary mt-0.5">
                    445 étudiants
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm">
                  <span className="material-symbols-outlined text-[16px]">
                    check_circle
                  </span>
                  {"Active"}
                </span>
              </div>
            </section>
            <section className="bg-secondary-container text-on-secondary-fixed rounded-lg p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="font-label-lg text-label-lg">
                  Cohérence LMD
                </span>
                <span className="material-symbols-outlined">
                  verified
                </span>
              </div>
              <p className="font-headline-sm text-headline-sm text-on-secondary-fixed">
                {"180 / 180 ECTS répartis"}
              </p>
              <p className="font-body-md text-body-md text-on-secondary-fixed-variant">
                {"Les 3 niveaux respectent le référentiel national de 60 crédits ECTS par année universitaire."}
              </p>
              <div className="w-full bg-secondary-fixed rounded-full h-2 overflow-hidden">
                <div className="bg-primary h-full w-full rounded-full"></div>
              </div>
            </section>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-gutter">
            <article className="bg-surface-container-lowest rounded-lg p-6 shadow-[0_8px_24px_rgba(17,17,17,0.04)] flex flex-col gap-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center font-headline-sm text-headline-sm text-on-surface shrink-0">
                    {"01"}
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="font-headline-md text-headline-md text-on-surface">
                        L1
                      </h3>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                        <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></span>
                        {"Actif"}
                      </span>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {"Semestres 1–2 · Tronc commun & fondamentaux"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1.5 rounded-full bg-surface-container-low font-label-lg text-label-lg text-on-surface">
                    {"60 ECTS"}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-3 px-4 rounded-2xl bg-surface-container-low">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                    groups
                  </span>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Effectif
                    </p>
                    <p className="font-title-md text-title-md text-on-surface">
                      185 étudiants
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                    meeting_room
                  </span>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Groupes
                    </p>
                    <p className="font-title-md text-title-md text-on-surface">
                      6 classes
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 col-span-2 sm:col-span-1">
                  <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                    sort
                  </span>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Ordre
                    </p>
                    <p className="font-title-md text-title-md text-on-surface">
                      Niveau 1
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-end gap-3">
                <button className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg text-label-lg transition-colors" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    edit
                  </span>
                  <span>
                    Modifier
                  </span>
                </button>
                <button className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg text-label-lg transition-colors" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    menu_book
                  </span>
                  <span>
                    Programme
                  </span>
                </button>
                <button className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg transition-colors" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    class
                  </span>
                  <span>
                    Voir les classes
                  </span>
                </button>
              </div>
            </article>
            <article className="bg-surface-container-lowest rounded-lg p-6 shadow-[0_8px_24px_rgba(17,17,17,0.04)] flex flex-col gap-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center font-headline-sm text-headline-sm text-on-surface shrink-0">
                    {"02"}
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="font-headline-md text-headline-md text-on-surface">
                        L2
                      </h3>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                        <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></span>
                        {"Actif"}
                      </span>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {"Semestres 3–4 · Algorithmique avancée & systèmes"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1.5 rounded-full bg-surface-container-low font-label-lg text-label-lg text-on-surface">
                    {"60 ECTS"}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-3 px-4 rounded-2xl bg-surface-container-low">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                    groups
                  </span>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Effectif
                    </p>
                    <p className="font-title-md text-title-md text-on-surface">
                      142 étudiants
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                    meeting_room
                  </span>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Groupes
                    </p>
                    <p className="font-title-md text-title-md text-on-surface">
                      5 classes
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 col-span-2 sm:col-span-1">
                  <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                    sort
                  </span>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Ordre
                    </p>
                    <p className="font-title-md text-title-md text-on-surface">
                      Niveau 2
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-end gap-3">
                <button className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg text-label-lg transition-colors" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    edit
                  </span>
                  <span>
                    Modifier
                  </span>
                </button>
                <button className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg text-label-lg transition-colors" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    menu_book
                  </span>
                  <span>
                    Programme
                  </span>
                </button>
                <button className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg transition-colors" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    class
                  </span>
                  <span>
                    Voir les classes
                  </span>
                </button>
              </div>
            </article>
            <article className="bg-surface-container-lowest rounded-lg p-6 shadow-[0_8px_24px_rgba(17,17,17,0.04)] flex flex-col gap-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center font-headline-sm text-headline-sm text-on-surface shrink-0">
                    {"03"}
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="font-headline-md text-headline-md text-on-surface">
                        L3
                      </h3>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                        <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></span>
                        {"Actif"}
                      </span>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {"Semestres 5–6 · Spécialisation & projet de fin d'études"}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1.5 rounded-full bg-surface-container-low font-label-lg text-label-lg text-on-surface">
                    {"60 ECTS"}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-3 px-4 rounded-2xl bg-surface-container-low">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                    groups
                  </span>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Effectif
                    </p>
                    <p className="font-title-md text-title-md text-on-surface">
                      118 étudiants
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                    meeting_room
                  </span>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Groupes
                    </p>
                    <p className="font-title-md text-title-md text-on-surface">
                      4 classes
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 col-span-2 sm:col-span-1">
                  <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                    sort
                  </span>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Ordre
                    </p>
                    <p className="font-title-md text-title-md text-on-surface">
                      Niveau 3
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-end gap-3">
                <button className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg text-label-lg transition-colors" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    edit
                  </span>
                  <span>
                    Modifier
                  </span>
                </button>
                <button className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg text-label-lg transition-colors" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    menu_book
                  </span>
                  <span>
                    Programme
                  </span>
                </button>
                <button className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg transition-colors" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    class
                  </span>
                  <span>
                    Voir les classes
                  </span>
                </button>
              </div>
            </article>
          </div>
        </div>
      </main>
    </div>
    <div className="hidden fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm flex items-center justify-center p-4" id="addLevelModal">
      <div className="bg-surface-container-lowest rounded-lg p-6 md:p-8 w-full max-w-md shadow-[0_24px_48px_rgba(17,17,17,0.16)]">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-headline-sm text-headline-sm text-on-surface">
            Ajouter un niveau
          </h2>
          <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low" type="button">
            <span className="material-symbols-outlined">
              close
            </span>
          </button>
        </div>
        <form className="flex flex-col gap-4">
          <div>
            <label className="block font-label-lg text-label-lg text-on-surface mb-1.5">
              Code du niveau
            </label>
            <input className="w-full rounded-xl border-outline-variant bg-surface-container-lowest text-body-md font-body-md focus:border-primary focus:ring-primary" placeholder="Ex: L4 ou M1" type="text" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-1.5">
                Ordre
              </label>
              <input className="w-full rounded-xl border-outline-variant bg-surface-container-lowest text-body-md font-body-md focus:border-primary focus:ring-primary" type="number" value="4" />
            </div>
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-1.5">
                Crédits ECTS
              </label>
              <input className="w-full rounded-xl border-outline-variant bg-surface-container-lowest text-body-md font-body-md focus:border-primary focus:ring-primary" type="number" value="60" />
            </div>
          </div>
          <div>
            <label className="block font-label-lg text-label-lg text-on-surface mb-1.5">
              Semestres
            </label>
            <input className="w-full rounded-xl border-outline-variant bg-surface-container-lowest text-body-md font-body-md focus:border-primary focus:ring-primary" placeholder="Ex: Semestres 7–8" type="text" />
          </div>
          <div className="flex items-center justify-end gap-3 mt-4">
            <button className="px-5 py-2.5 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg hover:bg-surface-container" type="button">
              {"Annuler"}
            </button>
            <button className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container" type="submit">
              {"Enregistrer"}
            </button>
          </div>
        </form>
      </div>
    </div>
    </div>
  );
}
