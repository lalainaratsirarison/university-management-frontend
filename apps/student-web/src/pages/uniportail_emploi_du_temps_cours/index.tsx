/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_emploi_du_temps_cours/code.html — ne pas éditer à la main. */
export default function EmploiDuTempsCoursPage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside aria-label="Navigation principale" className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 dark:bg-inverse-surface bg-surface-container-low rounded-3xl my-6 ml-4 h-[calc(100vh-3rem)]">
      <div className="flex flex-col items-center gap-6">
        <a className="w-11 h-11 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight" href="#" title="UniPortail — Administration">
          {"U"}
        </a>
        <nav className="flex flex-col items-center gap-3 mt-4">
          <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined" data-icon="dashboard">
              dashboard
            </span>
          </a>
          <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Étudiants">
            <span className="material-symbols-outlined" data-icon="school">
              school
            </span>
          </a>
          <a aria-current="page" className="w-11 h-11 rounded-full flex items-center justify-center bg-surface-container-lowest ambient-shadow text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Emploi du temps">
            <span className="material-symbols-outlined" data-icon="calendar_month" data-weight="fill" style={{"fontVariationSettings": "'FILL' 1"}}>
              calendar_month
            </span>
          </a>
          <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined" data-icon="grading">
              grading
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-3">
        <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined" data-icon="settings">
            settings
          </span>
        </a>
        <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined" data-icon="logout">
            logout
          </span>
        </a>
      </div>
    </aside>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest ambient-shadow px-4 py-2 flex items-center justify-around">
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="dashboard">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="school">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-primary font-bold" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="calendar_month" style={{"fontVariationSettings": "'FILL' 1"}}>
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="grading">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes
        </span>
      </a>
    </nav>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="bg-surface dark:bg-inverse-surface w-full">
        <div className="flex justify-between items-center w-full px-4 sm:px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5">
              <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
                UniPortail
              </span>
              <span className="hidden sm:inline-flex px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                Administration
              </span>
            </div>
            <div className="hidden lg:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-72 ambient-shadow focus-within:ring-1 focus-within:ring-primary transition-all">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2" data-icon="search">
                search
              </span>
              <input className="bg-transparent border-none p-0 w-full font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant focus:ring-0" id="courseSearch" placeholder="Rechercher un cours, une salle..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="relative w-10 h-10 rounded-full bg-surface-container-lowest ambient-shadow flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-[20px]" data-icon="notifications">
                notifications
              </span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full bg-surface-container-lowest ambient-shadow flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-[20px]" data-icon="help_outline">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img className="w-10 h-10 rounded-full object-cover bg-surface-container-high" data-alt="Portrait éditorial professionnel du Doyen de l'université dans un bureau lumineux et minimaliste, lumière naturelle douce, palette neutre et moderne avec des touches de noir et blanc." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGdQZrMPJczThXUU6wxfvxRn1-o9mUySWVIqMOVH2k1P8iUTSLRfEqEaJ-QlAyT4XCUq2HzNZJ-g78osYhxwGMY-gNaxzKCBC0iUbDXFdbX8h9ZbIRY9EMpCl8UhI4JwozL6cQ7Z98KyJpSSpAphH6dFMuLhV_RyN9jH5RGNKtYTRBb4we3mWYqAhntjoagQqpSISreUvUR9LTc4n1_M5CKji4hS2kkfA-P6mrf6g" />
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-4 flex-1">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="font-label-sm text-label-sm text-on-surface-variant mb-1">
              Semestre d'Automne · 2024–2025
            </p>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {"Emploi du temps & Cours"}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center bg-surface-container-lowest rounded-full p-1 ambient-shadow">
              <button aria-label="Semaine précédente" className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-all" id="prevWeek" type="button">
                <span className="material-symbols-outlined text-[18px]" data-icon="chevron_left">
                  chevron_left
                </span>
              </button>
              <span className="px-3 font-label-lg text-label-lg text-on-surface whitespace-nowrap" id="weekLabel">
                Sem. 42 · 14 – 18 Oct
              </span>
              <button aria-label="Semaine suivante" className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-all" id="nextWeek" type="button">
                <span className="material-symbols-outlined text-[18px]" data-icon="chevron_right">
                  chevron_right
                </span>
              </button>
            </div>
            <div className="relative">
              <select className="appearance-none bg-surface-container-lowest rounded-full pl-4 pr-10 py-2.5 font-label-lg text-label-lg text-on-surface border-none ambient-shadow focus:ring-1 focus:ring-primary cursor-pointer" id="facultyFilter">
                <option value="all">
                  Toutes les facultés
                </option>
                <option value="sciences">
                  Sciences & Tech
                </option>
                <option value="droit">
                  Droit & Économie
                </option>
                <option value="amphi-a">
                  Amphi A uniquement
                </option>
              </select>
              <span className="material-symbols-outlined text-[18px] text-on-surface-variant absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" data-icon="expand_more">
                expand_more
              </span>
            </div>
            <button className="bg-tertiary-fixed-dim text-on-tertiary-fixed hover:brightness-95 rounded-full px-6 py-2.5 font-label-lg text-label-lg flex items-center gap-2 transition-all duration-200 ambient-shadow" id="openPlanModal" type="button">
              <span>
                + Planifier un cours
              </span>
            </button>
          </div>
        </section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-9 bg-surface-container-lowest rounded-lg p-5 sm:p-6 ambient-shadow">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between pb-2">
                  <span className="font-title-md text-title-md text-on-surface">
                    Lundi
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container px-2.5 py-0.5 rounded-full">
                    14 Oct
                  </span>
                </div>
                <article className="course-card bg-primary-container text-on-primary rounded-2xl p-4 flex flex-col justify-between gap-3 transition-transform duration-200 hover:-translate-y-0.5" data-faculty="sciences amphi-a">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-label-sm text-tertiary-fixed-dim">
                      08:30 – 10:30
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-surface-container-lowest/10 font-label-sm text-label-sm text-on-primary">
                      Amphi A
                    </span>
                  </div>
                  <div>
                    <h3 className="font-title-md text-title-md text-on-primary leading-snug">
                      Algorithmique Avancée
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-primary-container mt-1">
                      Prof. L. Moreau
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-label-sm text-label-sm text-tertiary-fixed-dim flex items-center gap-1">
                      <span className="material-symbols-outlined text-[15px]" data-icon="groups">
                        groups
                      </span>
                      {"180 étud."}
                    </span>
                  </div>
                </article>
                <article className="course-card bg-surface-container-lowest border border-outline-variant/50 text-on-surface rounded-2xl p-4 flex flex-col justify-between gap-3 transition-transform duration-200 hover:-translate-y-0.5" data-faculty="droit">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      14:00 – 16:00
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-surface-container font-label-sm text-label-sm text-on-surface">
                      Salle 204
                    </span>
                  </div>
                  <div>
                    <h3 className="font-title-md text-title-md text-on-surface leading-snug">
                      Macroéconomie II
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      Prof. M. Dubois
                    </p>
                  </div>
                </article>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between pb-2">
                  <span className="font-title-md text-title-md text-on-surface">
                    Mardi
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container px-2.5 py-0.5 rounded-full">
                    15 Oct
                  </span>
                </div>
                <article className="course-card bg-secondary-container text-on-secondary-fixed rounded-2xl p-4 flex flex-col justify-between gap-3 transition-transform duration-200 hover:-translate-y-0.5" data-faculty="droit">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-label-sm text-on-secondary-fixed font-semibold">
                      10:45 – 12:45
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-surface-container-lowest/30 font-label-sm text-label-sm text-on-secondary-fixed">
                      Amphi B
                    </span>
                  </div>
                  <div>
                    <h3 className="font-title-md text-title-md text-on-secondary-fixed leading-snug">
                      Droit Constitutionnel
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-secondary-fixed-variant mt-1">
                      Prof. S. Bernard
                    </p>
                  </div>
                </article>
                <article className="course-card bg-surface-container-lowest border border-outline-variant/50 text-on-surface rounded-2xl p-4 flex flex-col justify-between gap-3 transition-transform duration-200 hover:-translate-y-0.5" data-faculty="sciences">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      15:00 – 17:00
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-surface-container font-label-sm text-label-sm text-on-surface">
                      Labo Info 3
                    </span>
                  </div>
                  <div>
                    <h3 className="font-title-md text-title-md text-on-surface leading-snug">
                      Bases de Données
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      Prof. K. Benali
                    </p>
                  </div>
                </article>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between pb-2">
                  <span className="font-title-md text-title-md text-on-surface">
                    Mercredi
                  </span>
                  <span className="font-label-sm text-label-sm text-on-tertiary-fixed bg-tertiary-fixed px-2.5 py-0.5 rounded-full font-semibold">
                    16 Oct
                  </span>
                </div>
                <article className="course-card bg-tertiary-fixed text-on-tertiary-fixed rounded-2xl p-4 flex flex-col justify-between gap-3 transition-transform duration-200 hover:-translate-y-0.5" data-faculty="droit">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-label-sm text-on-tertiary-fixed-variant font-semibold">
                      09:00 – 11:00
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-surface-container-lowest/50 font-label-sm text-label-sm text-on-tertiary-fixed">
                      Salle 204
                    </span>
                  </div>
                  <div>
                    <h3 className="font-title-md text-title-md text-on-tertiary-fixed leading-snug">
                      Économie Internationale
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-tertiary-fixed-variant mt-1">
                      Prof. M. Dubois
                    </p>
                  </div>
                </article>
                <article className="course-card bg-primary-container text-on-primary rounded-2xl p-4 flex flex-col justify-between gap-3 transition-transform duration-200 hover:-translate-y-0.5" data-faculty="sciences amphi-a">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-label-sm text-tertiary-fixed-dim">
                      13:30 – 15:30
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-surface-container-lowest/10 font-label-sm text-label-sm text-on-primary">
                      Amphi A
                    </span>
                  </div>
                  <div>
                    <h3 className="font-title-md text-title-md text-on-primary leading-snug">
                      Intelligence Artificielle
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-primary-container mt-1">
                      Prof. K. Benali
                    </p>
                  </div>
                </article>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between pb-2">
                  <span className="font-title-md text-title-md text-on-surface">
                    Jeudi
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container px-2.5 py-0.5 rounded-full">
                    17 Oct
                  </span>
                </div>
                <article className="course-card bg-surface-container-lowest border border-outline-variant/50 text-on-surface rounded-2xl p-4 flex flex-col justify-between gap-3 transition-transform duration-200 hover:-translate-y-0.5" data-faculty="sciences">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      08:30 – 10:30
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-surface-container font-label-sm text-label-sm text-on-surface">
                      Salle 108
                    </span>
                  </div>
                  <div>
                    <h3 className="font-title-md text-title-md text-on-surface leading-snug">
                      Statistiques Appliquées
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      Prof. C. Laurent
                    </p>
                  </div>
                </article>
                <article className="course-card bg-secondary-container text-on-secondary-fixed rounded-2xl p-4 flex flex-col justify-between gap-3 ring-2 ring-error transition-transform duration-200 hover:-translate-y-0.5" data-faculty="droit amphi-a">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-label-sm text-on-secondary-fixed font-semibold">
                      14:00 – 16:00
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-error text-on-error font-label-sm text-label-sm flex items-center gap-1">
                      <span className="material-symbols-outlined text-[13px]" data-icon="warning">
                        warning
                      </span>
                      {"Conflit"}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-title-md text-title-md text-on-secondary-fixed leading-snug">
                      Finances Publiques
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-secondary-fixed-variant mt-1">
                      Amphi A · Prof. H. Petit
                    </p>
                  </div>
                </article>
              </div>
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between pb-2">
                  <span className="font-title-md text-title-md text-on-surface">
                    Vendredi
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container px-2.5 py-0.5 rounded-full">
                    18 Oct
                  </span>
                </div>
                <article className="course-card bg-tertiary-fixed text-on-tertiary-fixed rounded-2xl p-4 flex flex-col justify-between gap-3 transition-transform duration-200 hover:-translate-y-0.5" data-faculty="sciences">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-label-sm text-on-tertiary-fixed-variant font-semibold">
                      10:00 – 12:00
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-surface-container-lowest/50 font-label-sm text-label-sm text-on-tertiary-fixed">
                      Salle 302
                    </span>
                  </div>
                  <div>
                    <h3 className="font-title-md text-title-md text-on-tertiary-fixed leading-snug">
                      Génie Logiciel
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-tertiary-fixed-variant mt-1">
                      Prof. L. Moreau
                    </p>
                  </div>
                </article>
                <article className="course-card bg-surface-container-lowest border border-outline-variant/50 text-on-surface rounded-2xl p-4 flex flex-col justify-between gap-3 transition-transform duration-200 hover:-translate-y-0.5" data-faculty="droit">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      14:30 – 16:30
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-surface-container font-label-sm text-label-sm text-on-surface">
                      Amphi C
                    </span>
                  </div>
                  <div>
                    <h3 className="font-title-md text-title-md text-on-surface leading-snug">
                      Éthique & Numérique
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      Prof. S. Bernard
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </section>
          <aside className="lg:col-span-3 flex flex-col gap-6">
            <div className="bg-error-container/60 rounded-lg p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-on-error-container">
                  <span className="material-symbols-outlined text-[20px]" data-icon="error_outline">
                    error_outline
                  </span>
                  <h2 className="font-title-md text-title-md">
                    Conflits horaires
                  </h2>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-error text-on-error font-label-sm text-label-sm">
                  1
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-error-container">
                <strong>
                  Jeudi 14:00
                </strong>
                 — 
                <em>
                  Amphi A
                </em>
                {"est réservé simultanément pour Finances Publiques et Séminaire L3."}
              </p>
              <button className="self-start mt-1 px-4 py-2 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm hover:opacity-90 transition-opacity" type="button">
                {"Réaffecter une salle"}
              </button>
            </div>
            <div className="bg-surface-container-lowest rounded-lg p-5 ambient-shadow flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h2 className="font-title-md text-title-md text-on-surface">
                  Salles disponibles
                </h2>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  En ce moment
                </span>
              </div>
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between p-3 rounded-2xl bg-surface-container-low">
                  <div>
                    <p className="font-label-lg text-label-lg text-on-surface">
                      Amphi C
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Bâtiment Nord · Vidéo
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-surface-container-lowest font-label-sm text-label-sm text-on-surface">
                    220 pl.
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-2xl bg-surface-container-low">
                  <div>
                    <p className="font-label-lg text-label-lg text-on-surface">
                      Salle 102
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Aile Sciences
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-surface-container-lowest font-label-sm text-label-sm text-on-surface">
                    45 pl.
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-2xl bg-surface-container-low">
                  <div>
                    <p className="font-label-lg text-label-lg text-on-surface">
                      Salle 308
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Aile Droit
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-surface-container-lowest font-label-sm text-label-sm text-on-surface">
                    60 pl.
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-primary-container text-on-primary rounded-lg p-5 flex flex-col gap-3">
              <span className="font-label-sm text-label-sm text-tertiary-fixed-dim">
                Taux d'occupation
              </span>
              <div className="flex items-baseline gap-2">
                <span className="font-headline-md text-headline-md text-on-primary">
                  94%
                </span>
                <span className="font-body-sm text-body-sm text-on-primary-container">
                  28 cours planifiés
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-container-lowest/15 overflow-hidden">
                <div className="h-full bg-tertiary-fixed-dim rounded-full w-[94%]"></div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
    <div className="fixed bottom-20 md:bottom-6 right-6 z-50 hidden bg-primary-container text-on-primary px-5 py-3 rounded-full ambient-shadow font-label-lg text-label-lg flex items-center gap-2" id="toast">
      <span className="material-symbols-outlined text-tertiary-fixed-dim text-[20px]" data-icon="check_circle">
        check_circle
      </span>
      <span id="toastMessage">
        Action effectuée
      </span>
    </div>
    </div>
  );
}
