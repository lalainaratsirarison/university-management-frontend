/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_mes_cours_emploi_du_temps_ens_02/code.html — ne pas éditer à la main. */
export default function MesCoursEmploiDuTempsEns02Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-space-lg">
        <a className="w-11 h-11 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm shadow-ambient" href="#" title="UniPortail">
          {"U"}
        </a>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-space-md mt-4">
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
          <a aria-current="page" className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest shadow-ambient text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Emploi du temps">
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
      </div>
      <div className="flex flex-col items-center gap-space-sm">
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
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2 flex items-center justify-around shadow-ambient">
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau de bord
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center gap-1 py-1 px-3 text-primary font-bold" href="#">
        <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi du temps
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes & Examens
        </span>
      </a>
    </nav>
    <div className="md:pl-20 min-h-screen flex flex-col">
      <header className="bg-surface dark:bg-inverse-surface">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-6 flex-1">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-full max-w-xs shadow-ambient">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2">
                search
              </span>
              <input className="bg-transparent border-none focus:ring-0 p-0 text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant w-full" placeholder="Rechercher un cours, une salle..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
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
              <img className="w-10 h-10 rounded-full object-cover shadow-ambient" data-alt="Portrait éditorial lumineux d'un professeur d'université souriant dans un bureau moderne et épuré, éclairage naturel doux, style minimaliste contemporain avec des tons neutres blanc cassé et noir profond, veste structurée sombre, ambiance académique chaleureuse." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0PCKz9ydjcHUKW3_OkX8Az9QTNISLlEECBnQSA-U4a9zk081cqI13clw7QrxO9BoztDl3db6i_f9Cyo9Um_sdjMgjz6cwDcwDbh4cGs1aC1B4bQhiIbRNkg0wcB6z6DUFc6NHPK-DekFxVhOIpTXX2WGWBLINI-2aP-HVEW3qjkYyWS4QedbET_K_O03Fsb5QjgVRxTBihbqFgWCbMaRdUnWy1ho8C-JaEDws71E" />
              <div className="hidden lg:block text-left">
                <p className="font-label-lg text-label-lg text-on-surface leading-tight">
                  Prof. Marc Laurent
                </p>
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Espace Enseignant
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 pt-4 pb-24 md:pb-12 space-y-6">
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 bg-surface-container-lowest rounded-lg p-6 shadow-ambient flex flex-col justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  {"Semestre 2 • 2024–2025"}
                </span>
                <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
                  {"Mes cours & Emploi du temps"}
                </h1>
              </div>
              <div className="flex items-center gap-2 bg-surface-container-low p-1.5 rounded-full self-start">
                <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-lowest hover:text-on-surface transition-all duration-200" id="prevWeekBtn" title="Précédent" type="button">
                  <span className="material-symbols-outlined text-[20px]">
                    chevron_left
                  </span>
                </button>
                <button className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg shadow-ambient hover:bg-primary-container hover:text-on-primary transition-all duration-200" id="todayBtn" type="button">
                  {"Aujourd'hui"}
                </button>
                <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-lowest hover:text-on-surface transition-all duration-200" id="nextWeekBtn" title="Suivant" type="button">
                  <span className="material-symbols-outlined text-[20px]">
                    chevron_right
                  </span>
                </button>
              </div>
            </div>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-secondary">
                  date_range
                </span>
                <span className="font-title-md text-title-md text-on-surface" id="weekLabel">
                  Semaine du 12 au 17 Mai 2025
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <select className="rounded-full bg-surface-container-low border-none text-body-md font-body-md text-on-surface px-4 py-2 pr-8 focus:ring-2 focus:ring-primary-container cursor-pointer" id="classFilter">
                  <option value="all">
                    Toutes les classes
                  </option>
                  <option value="L3 Info - Groupe A">
                    L3 Info - Groupe A
                  </option>
                  <option value="L3 Info - Groupe B">
                    L3 Info - Groupe B
                  </option>
                  <option value="M1 Data Science">
                    M1 Data Science
                  </option>
                  <option value="L2 Math-Info">
                    L2 Math-Info
                  </option>
                </select>
                <div aria-label="Filtrer par type de cours" className="flex items-center gap-1 bg-surface-container-low p-1 rounded-full" role="group">
                  <button className="type-filter-btn px-3 py-1 rounded-full font-label-sm text-label-sm bg-primary-container text-on-primary transition-all duration-200" data-type-filter="all" type="button">
                    Tous
                  </button>
                  <button className="type-filter-btn px-3 py-1 rounded-full font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-all duration-200" data-type-filter="CM" type="button">
                    CM
                  </button>
                  <button className="type-filter-btn px-3 py-1 rounded-full font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-all duration-200" data-type-filter="TD" type="button">
                    TD
                  </button>
                  <button className="type-filter-btn px-3 py-1 rounded-full font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-all duration-200" data-type-filter="TP" type="button">
                    TP
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="bg-primary-container text-on-primary rounded-lg p-5 flex flex-col justify-between gap-4 flex-1">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-container text-tertiary-fixed-dim font-label-sm text-label-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-tertiary-fixed-dim animate-pulse"></span>
                  {"Prochain cours • Dans 35 min"}
                </span>
                <span className="font-label-sm text-label-sm text-on-primary-container">
                  14h00 – 16h00
                </span>
              </div>
              <div>
                <h2 className="font-headline-sm text-headline-sm text-on-primary">
                  Algorithmique Avancée
                </h2>
                <p className="font-body-sm text-body-sm text-on-primary-container mt-0.5">
                  UE INFO-302 • L3 Info - Groupe A • Amphi B
                </p>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="inline-flex items-center gap-1.5 text-tertiary-fixed-dim font-label-sm text-label-sm">
                  <span className="material-symbols-outlined text-[18px]">
                    groups
                  </span>
                  {"42 étudiants inscrits"}
                </span>
                <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg hover:bg-tertiary-fixed transition-all duration-200" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    fact_check
                  </span>
                  {"Feuille d'appel"}
                </button>
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-lg p-5 shadow-ambient flex items-center justify-between gap-4">
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Volume horaire hebdomadaire
                </p>
                <p className="font-headline-md text-headline-md text-on-surface mt-0.5">
                  18h 30
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="px-3 py-1.5 rounded-2xl bg-primary-container text-on-primary text-center">
                  <p className="font-label-sm text-label-sm text-tertiary-fixed-dim">
                    CM
                  </p>
                  <p className="font-label-lg text-label-lg">
                    6h
                  </p>
                </div>
                <div className="px-3 py-1.5 rounded-2xl bg-secondary-container text-on-secondary-fixed text-center">
                  <p className="font-label-sm text-label-sm">
                    TD
                  </p>
                  <p className="font-label-lg text-label-lg">
                    8h
                  </p>
                </div>
                <div className="px-3 py-1.5 rounded-2xl bg-surface-container-high text-on-surface text-center">
                  <p className="font-label-sm text-label-sm text-on-surface-variant">
                    TP
                  </p>
                  <p className="font-label-lg text-label-lg">
                    4h30
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-4 md:p-6 shadow-ambient overflow-x-auto">
          <div className="min-w-[880px]">
            <div className="grid grid-cols-[64px_repeat(6,1fr)] gap-3 pb-4">
              <div className="flex items-end justify-center pb-1">
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Heure
                </span>
              </div>
              <div className="bg-surface-container-low rounded-2xl py-2.5 px-3 text-center">
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Lundi
                </p>
                <p className="font-title-md text-title-md text-on-surface">
                  12 Mai
                </p>
              </div>
              <div className="bg-primary-container text-on-primary rounded-2xl py-2.5 px-3 text-center">
                <p className="font-label-sm text-label-sm text-tertiary-fixed-dim">
                  Mardi • Aujourd'hui
                </p>
                <p className="font-title-md text-title-md">
                  13 Mai
                </p>
              </div>
              <div className="bg-surface-container-low rounded-2xl py-2.5 px-3 text-center">
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Mercredi
                </p>
                <p className="font-title-md text-title-md text-on-surface">
                  14 Mai
                </p>
              </div>
              <div className="bg-surface-container-low rounded-2xl py-2.5 px-3 text-center">
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Jeudi
                </p>
                <p className="font-title-md text-title-md text-on-surface">
                  15 Mai
                </p>
              </div>
              <div className="bg-surface-container-low rounded-2xl py-2.5 px-3 text-center">
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Vendredi
                </p>
                <p className="font-title-md text-title-md text-on-surface">
                  16 Mai
                </p>
              </div>
              <div className="bg-surface-container-low rounded-2xl py-2.5 px-3 text-center">
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Samedi
                </p>
                <p className="font-title-md text-title-md text-on-surface">
                  17 Mai
                </p>
              </div>
            </div>
            <div className="grid grid-cols-[64px_repeat(6,1fr)] gap-3 relative" style={{"height": "640px"}}>
              <div className="relative h-full flex flex-col justify-between text-right pr-2 font-label-sm text-label-sm text-on-surface-variant">
                <span>
                  08:00
                </span>
                <span>
                  09:00
                </span>
                <span>
                  10:00
                </span>
                <span>
                  11:00
                </span>
                <span>
                  12:00
                </span>
                <span>
                  13:00
                </span>
                <span>
                  14:00
                </span>
                <span>
                  15:00
                </span>
                <span>
                  16:00
                </span>
                <span>
                  17:00
                </span>
                <span>
                  18:00
                </span>
              </div>
              <div className="relative h-full bg-surface-container-low/50 rounded-2xl">
                <article className="course-card absolute left-1.5 right-1.5 rounded-2xl bg-primary-container text-on-primary p-3 flex flex-col justify-between shadow-ambient hover:scale-[1.01] transition-transform cursor-pointer" data-course-class="L3 Info - Groupe A" data-course-type="CM" style={{"top": "0px", "height": "124px"}}>
                  <div className="flex items-center justify-between gap-1">
                    <span className="px-2 py-0.5 rounded-full bg-tertiary-container text-tertiary-fixed-dim font-label-sm text-label-sm">
                      CM
                    </span>
                    <button className="w-7 h-7 rounded-full bg-on-primary/10 hover:bg-tertiary-fixed-dim hover:text-on-tertiary-fixed flex items-center justify-center transition-colors" title="Feuille d'appel" type="button">
                      <span className="material-symbols-outlined text-[16px]">
                        fact_check
                      </span>
                    </button>
                  </div>
                  <div>
                    <h3 className="font-label-lg text-label-lg leading-tight line-clamp-1">
                      Algorithmique Avancée
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-primary-container">
                      UE INFO-302
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-body-sm font-body-sm text-tertiary-fixed-dim">
                    <span className="truncate">
                      L3 Info - Groupe A
                    </span>
                    <span className="shrink-0 ml-1">
                      Amphi B
                    </span>
                  </div>
                </article>
                <article className="course-card absolute left-1.5 right-1.5 rounded-2xl bg-secondary-container text-on-secondary-fixed p-3 flex flex-col justify-between shadow-ambient hover:scale-[1.01] transition-transform cursor-pointer" data-course-class="L3 Info - Groupe B" data-course-type="TD" style={{"top": "160px", "height": "124px"}}>
                  <div className="flex items-center justify-between gap-1">
                    <span className="px-2 py-0.5 rounded-full bg-on-secondary-fixed/10 font-label-sm text-label-sm">
                      TD
                    </span>
                    <button className="w-7 h-7 rounded-full bg-on-secondary-fixed/10 hover:bg-on-secondary-fixed hover:text-on-secondary flex items-center justify-center transition-colors" title="Feuille d'appel" type="button">
                      <span className="material-symbols-outlined text-[16px]">
                        fact_check
                      </span>
                    </button>
                  </div>
                  <div>
                    <h3 className="font-label-lg text-label-lg leading-tight line-clamp-1">
                      Structures de Données
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-secondary-container">
                      UE INFO-304
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-body-sm font-body-sm">
                    <span className="truncate">
                      L3 Info - Groupe B
                    </span>
                    <span className="shrink-0 ml-1 font-semibold">
                      Salle 204
                    </span>
                  </div>
                </article>
                <article className="course-card absolute left-1.5 right-1.5 rounded-2xl bg-surface-container-high text-on-surface p-3 flex flex-col justify-between shadow-ambient hover:scale-[1.01] transition-transform cursor-pointer" data-course-class="L2 Math-Info" data-course-type="TP" style={{"top": "384px", "height": "124px"}}>
                  <div className="flex items-center justify-between gap-1">
                    <span className="px-2 py-0.5 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm">
                      TP
                    </span>
                    <button className="w-7 h-7 rounded-full bg-surface-container-lowest hover:bg-primary-container hover:text-on-primary flex items-center justify-center transition-colors" title="Feuille d'appel" type="button">
                      <span className="material-symbols-outlined text-[16px]">
                        fact_check
                      </span>
                    </button>
                  </div>
                  <div>
                    <h3 className="font-label-lg text-label-lg leading-tight line-clamp-1">
                      Programmation C
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      UE INFO-201
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-body-sm font-body-sm text-on-surface-variant">
                    <span className="truncate">
                      L2 Math-Info
                    </span>
                    <span className="shrink-0 ml-1 font-semibold text-on-surface">
                      Labo 3
                    </span>
                  </div>
                </article>
              </div>
              <div className="relative h-full bg-surface-container-low/80 rounded-2xl">
                <article className="course-card absolute left-1.5 right-1.5 rounded-2xl bg-secondary-container text-on-secondary-fixed p-3 flex flex-col justify-between shadow-ambient hover:scale-[1.01] transition-transform cursor-pointer" data-course-class="M1 Data Science" data-course-type="TD" style={{"top": "64px", "height": "124px"}}>
                  <div className="flex items-center justify-between gap-1">
                    <span className="px-2 py-0.5 rounded-full bg-on-secondary-fixed/10 font-label-sm text-label-sm">
                      TD
                    </span>
                    <button className="w-7 h-7 rounded-full bg-on-secondary-fixed/10 hover:bg-on-secondary-fixed hover:text-on-secondary flex items-center justify-center transition-colors" title="Feuille d'appel" type="button">
                      <span className="material-symbols-outlined text-[16px]">
                        fact_check
                      </span>
                    </button>
                  </div>
                  <div>
                    <h3 className="font-label-lg text-label-lg leading-tight line-clamp-1">
                      Machine Learning
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-secondary-container">
                      UE DATA-401
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-body-sm font-body-sm">
                    <span className="truncate">
                      M1 Data Science
                    </span>
                    <span className="shrink-0 ml-1 font-semibold">
                      Salle 108
                    </span>
                  </div>
                </article>
                <article className="course-card absolute left-1.5 right-1.5 rounded-2xl bg-primary-container text-on-primary p-3 flex flex-col justify-between shadow-ambient ring-2 ring-tertiary-fixed-dim hover:scale-[1.01] transition-transform cursor-pointer" data-course-class="L3 Info - Groupe A" data-course-type="CM" style={{"top": "384px", "height": "124px"}}>
                  <div className="flex items-center justify-between gap-1">
                    <span className="px-2 py-0.5 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm">
                      CM • Bientôt
                    </span>
                    <button className="w-7 h-7 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed flex items-center justify-center transition-colors" title="Feuille d'appel" type="button">
                      <span className="material-symbols-outlined text-[16px]">
                        fact_check
                      </span>
                    </button>
                  </div>
                  <div>
                    <h3 className="font-label-lg text-label-lg leading-tight line-clamp-1">
                      Algorithmique Avancée
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-primary-container">
                      UE INFO-302
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-body-sm font-body-sm text-tertiary-fixed-dim">
                    <span className="truncate">
                      L3 Info - Groupe A
                    </span>
                    <span className="shrink-0 ml-1">
                      Amphi B
                    </span>
                  </div>
                </article>
              </div>
              <div className="relative h-full bg-surface-container-low/50 rounded-2xl">
                <article className="course-card absolute left-1.5 right-1.5 rounded-2xl bg-surface-container-high text-on-surface p-3 flex flex-col justify-between shadow-ambient hover:scale-[1.01] transition-transform cursor-pointer" data-course-class="L3 Info - Groupe A" data-course-type="TP" style={{"top": "32px", "height": "156px"}}>
                  <div className="flex items-center justify-between gap-1">
                    <span className="px-2 py-0.5 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm">
                      TP
                    </span>
                    <button className="w-7 h-7 rounded-full bg-surface-container-lowest hover:bg-primary-container hover:text-on-primary flex items-center justify-center transition-colors" title="Feuille d'appel" type="button">
                      <span className="material-symbols-outlined text-[16px]">
                        fact_check
                      </span>
                    </button>
                  </div>
                  <div>
                    <h3 className="font-label-lg text-label-lg leading-tight line-clamp-2">
                      Systèmes d'Exploitation
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      UE INFO-308
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-body-sm font-body-sm text-on-surface-variant">
                    <span className="truncate">
                      L3 Info - Groupe A
                    </span>
                    <span className="shrink-0 ml-1 font-semibold text-on-surface">
                      Labo 1
                    </span>
                  </div>
                </article>
                <article className="course-card absolute left-1.5 right-1.5 rounded-2xl bg-secondary-container text-on-secondary-fixed p-3 flex flex-col justify-between shadow-ambient hover:scale-[1.01] transition-transform cursor-pointer" data-course-class="L2 Math-Info" data-course-type="TD" style={{"top": "448px", "height": "124px"}}>
                  <div className="flex items-center justify-between gap-1">
                    <span className="px-2 py-0.5 rounded-full bg-on-secondary-fixed/10 font-label-sm text-label-sm">
                      TD
                    </span>
                    <button className="w-7 h-7 rounded-full bg-on-secondary-fixed/10 hover:bg-on-secondary-fixed hover:text-on-secondary flex items-center justify-center transition-colors" title="Feuille d'appel" type="button">
                      <span className="material-symbols-outlined text-[16px]">
                        fact_check
                      </span>
                    </button>
                  </div>
                  <div>
                    <h3 className="font-label-lg text-label-lg leading-tight line-clamp-1">
                      Bases de Données
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-secondary-container">
                      UE INFO-205
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-body-sm font-body-sm">
                    <span className="truncate">
                      L2 Math-Info
                    </span>
                    <span className="shrink-0 ml-1 font-semibold">
                      Salle 302
                    </span>
                  </div>
                </article>
              </div>
              <div className="relative h-full bg-surface-container-low/50 rounded-2xl">
                <article className="course-card absolute left-1.5 right-1.5 rounded-2xl bg-primary-container text-on-primary p-3 flex flex-col justify-between shadow-ambient hover:scale-[1.01] transition-transform cursor-pointer" data-course-class="M1 Data Science" data-course-type="CM" style={{"top": "128px", "height": "124px"}}>
                  <div className="flex items-center justify-between gap-1">
                    <span className="px-2 py-0.5 rounded-full bg-tertiary-container text-tertiary-fixed-dim font-label-sm text-label-sm">
                      CM
                    </span>
                    <button className="w-7 h-7 rounded-full bg-on-primary/10 hover:bg-tertiary-fixed-dim hover:text-on-tertiary-fixed flex items-center justify-center transition-colors" title="Feuille d'appel" type="button">
                      <span className="material-symbols-outlined text-[16px]">
                        fact_check
                      </span>
                    </button>
                  </div>
                  <div>
                    <h3 className="font-label-lg text-label-lg leading-tight line-clamp-1">
                      Deep Learning
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-primary-container">
                      UE DATA-405
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-body-sm font-body-sm text-tertiary-fixed-dim">
                    <span className="truncate">
                      M1 Data Science
                    </span>
                    <span className="shrink-0 ml-1">
                      Amphi A
                    </span>
                  </div>
                </article>
                <article className="course-card absolute left-1.5 right-1.5 rounded-2xl bg-secondary-container text-on-secondary-fixed p-3 flex flex-col justify-between shadow-ambient hover:scale-[1.01] transition-transform cursor-pointer" data-course-class="L3 Info - Groupe A" data-course-type="TD" style={{"top": "384px", "height": "124px"}}>
                  <div className="flex items-center justify-between gap-1">
                    <span className="px-2 py-0.5 rounded-full bg-on-secondary-fixed/10 font-label-sm text-label-sm">
                      TD
                    </span>
                    <button className="w-7 h-7 rounded-full bg-on-secondary-fixed/10 hover:bg-on-secondary-fixed hover:text-on-secondary flex items-center justify-center transition-colors" title="Feuille d'appel" type="button">
                      <span className="material-symbols-outlined text-[16px]">
                        fact_check
                      </span>
                    </button>
                  </div>
                  <div>
                    <h3 className="font-label-lg text-label-lg leading-tight line-clamp-1">
                      Algorithmique Avancée
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-secondary-container">
                      UE INFO-302
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-body-sm font-body-sm">
                    <span className="truncate">
                      L3 Info - Groupe A
                    </span>
                    <span className="shrink-0 ml-1 font-semibold">
                      Salle 204
                    </span>
                  </div>
                </article>
              </div>
              <div className="relative h-full bg-surface-container-low/50 rounded-2xl">
                <article className="course-card absolute left-1.5 right-1.5 rounded-2xl bg-surface-container-high text-on-surface p-3 flex flex-col justify-between shadow-ambient hover:scale-[1.01] transition-transform cursor-pointer" data-course-class="L3 Info - Groupe B" data-course-type="TP" style={{"top": "64px", "height": "124px"}}>
                  <div className="flex items-center justify-between gap-1">
                    <span className="px-2 py-0.5 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm">
                      TP
                    </span>
                    <button className="w-7 h-7 rounded-full bg-surface-container-lowest hover:bg-primary-container hover:text-on-primary flex items-center justify-center transition-colors" title="Feuille d'appel" type="button">
                      <span className="material-symbols-outlined text-[16px]">
                        fact_check
                      </span>
                    </button>
                  </div>
                  <div>
                    <h3 className="font-label-lg text-label-lg leading-tight line-clamp-1">
                      Projet Tutoré
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      UE INFO-310
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-body-sm font-body-sm text-on-surface-variant">
                    <span className="truncate">
                      L3 Info - Groupe B
                    </span>
                    <span className="shrink-0 ml-1 font-semibold text-on-surface">
                      Labo 2
                    </span>
                  </div>
                </article>
              </div>
              <div className="relative h-full bg-surface-container-low/50 rounded-2xl flex items-center justify-center">
                <p className="font-label-sm text-label-sm text-on-surface-variant text-center px-2">
                  Aucun cours programmé
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
    <div className="fixed bottom-20 md:bottom-6 right-6 z-50 hidden items-center gap-3 bg-primary-container text-on-primary px-5 py-3.5 rounded-full shadow-ambient" id="attendanceToast">
      <span className="material-symbols-outlined text-tertiary-fixed-dim">
        fact_check
      </span>
      <span className="font-label-lg text-label-lg" id="attendanceToastText">
        Feuille d'appel ouverte
      </span>
    </div>
    </div>
  );
}
