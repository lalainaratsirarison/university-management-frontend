/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_calendrier_acad_mique_adm_41/code.html — ne pas éditer à la main. */
export default function CalendrierAcadMiqueAdm41Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-8">
        <a className="w-11 h-11 rounded-full overflow-hidden bg-surface-container-high flex items-center justify-center transition-all duration-200 hover:scale-105" href="#" title="UniPortail — Administration">
          <img alt="Portrait du Doyen de l'université" className="w-full h-full object-cover" data-alt="Portrait éditorial minimaliste d'un doyen d'université souriant, lumière naturelle douce, fond neutre gris clair, style campus moderne et professionnel avec palette noir, blanc et touches de corail." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIWHoHtzds5woJG3J7rP0xTRriGETzD0DFmKvQCj0SOUIFjlQmtH5zma07JOPP2RiyjuMf_7xhsjHkmKVb7_3HMIEb0rLiulhSbLN2lsAhWkeB6Eh5Ht50kUPSfqLXBqfRo0ZPy5DP7vaVhwcp1Gd3XZbO3Y0bktl7i8h6jYmjbhEArbXLp7i08tcHu39Xgng5MQiXrsz_Gm4ANCMPz3TkZYZsW8VqQaEs-Ox7t5Q" />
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
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest ambient-shadow px-4 py-2 flex items-center justify-around">
      <a className="flex flex-col items-center gap-1 py-1.5 px-3 rounded-2xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1.5 px-3 rounded-2xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center gap-1 py-1.5 px-3 rounded-2xl text-primary font-bold bg-surface-container-low" href="#">
        <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Calendrier
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1.5 px-3 rounded-2xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes
        </span>
      </a>
    </nav>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="font-headline-sm text-headline-sm font-bold tracking-tight text-on-surface dark:text-inverse-on-surface">
                UniPortail
              </span>
              <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                Administration
              </span>
            </div>
            <div className="hidden lg:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-72 ambient-shadow focus-within:ring-1 focus-within:ring-primary transition-all duration-200">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2">
                search
              </span>
              <input className="bg-transparent border-none focus:ring-0 p-0 w-full font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/70" placeholder="Rechercher une date, un examen..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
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
            <div className="w-9 h-9 rounded-full overflow-hidden bg-surface-container-high ml-1">
              <img alt="Avatar du Doyen" className="w-full h-full object-cover" data-alt="Avatar du Doyen de l'université, portrait professionnel épuré sur fond clair neutre, éclairage doux de studio, style minimaliste éditorial moderne." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC22TtvVGNP2AQfZPWvYScYC4uAqMHm8gY3b_Uxd_BevWlTv8j4njRB7TXWEAX-BX1h3Vc4O1QUX0pIYs6Co0m7nkTsnuIyIZlc5tZRaTJzGnWZ63OYRQ31auTqeUOrJDydQYKabhTe3Wtzm-WqgJKZvoP6Daawxrhi7Cw6omvgw7L036dWhVvuxOWHRp808SfBpQ4TdtJyg_wfolW8w8ng-KWloRh6Qr1E00aZMRc" />
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 md:pt-6 space-y-8">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              <span>
                ADM-41 · Structure académique
              </span>
            </div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
              {"Calendrier académique"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              {"Pilotez les périodes d'enseignement, les sessions d'examens et les fermetures administratives de l'établissement."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <select aria-label="Sélecteur d'année universitaire" className="appearance-none bg-surface-container-lowest text-on-surface font-label-lg text-label-lg pl-4 pr-10 py-3 rounded-full ambient-shadow border-none focus:ring-2 focus:ring-primary cursor-pointer transition-all duration-200" id="yearSelector">
                <option selected value="2024–2025">
                  2024–2025
                </option>
                <option value="2025–2026">
                  2025–2026
                </option>
                <option value="2023–2024">
                  2023–2024
                </option>
              </select>
              <span className="material-symbols-outlined text-[20px] text-on-surface-variant pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2">
                expand_more
              </span>
            </div>
            <button className="inline-flex items-center gap-2 bg-primary text-on-primary font-label-lg text-label-lg px-6 py-3 rounded-full hover:bg-primary-container transition-all duration-200 ambient-shadow" id="openModalBtn" type="button">
              <span>
                + Ajouter un événement
              </span>
            </button>
          </div>
        </section>
        <div aria-label="Vues du calendrier" className="flex items-center gap-2 overflow-x-auto pb-1" role="tablist">
          <button aria-selected="true" className="tab-btn px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-primary text-on-primary transition-all duration-200 whitespace-nowrap" data-tab="all" role="tab" type="button">
            {"Vue globale"}
          </button>
          <button aria-selected="false" className="tab-btn px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 whitespace-nowrap" data-tab="semesters" role="tab" type="button">
            {"Semestres"}
          </button>
          <button aria-selected="false" className="tab-btn px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 whitespace-nowrap" data-tab="holidays" role="tab" type="button">
            {"Jours fériés & vacances"}
          </button>
        </div>
        <section className="space-y-4" id="semestersSection">
          <div className="flex items-center justify-between">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Découpage semestriel
            </h2>
            <span className="font-label-sm text-label-sm text-on-surface-variant" id="activeYearLabel">
              Année universitaire 2024–2025
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <article className="bg-primary-container text-on-primary rounded-lg p-6 md:p-8 flex flex-col justify-between gap-6 relative overflow-hidden">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-[16px]">
                      auto_awesome
                    </span>
                    {"En cours"}
                  </span>
                  <h3 className="font-headline-md text-headline-md text-on-primary pt-1">
                    Semestre 1 : Sept–Janv
                  </h3>
                  <p className="font-body-md text-body-md text-inverse-primary">
                    Du 2 septembre 2024 au 24 janvier 2025
                  </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-inverse-surface flex items-center justify-center text-tertiary-fixed-dim shrink-0">
                  <span className="material-symbols-outlined">
                    school
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-inverse-surface rounded-2xl p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-tertiary-fixed-dim font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-[16px]">
                      menu_book
                    </span>
                    <span>
                      Cours
                    </span>
                  </div>
                  <p className="font-title-md text-title-md text-on-primary">
                    2 Sept – 13 Déc
                  </p>
                  <p className="font-body-sm text-body-sm text-inverse-primary">
                    14 semaines
                  </p>
                </div>
                <div className="bg-inverse-surface rounded-2xl p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-tertiary-fixed-dim font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-[16px]">
                      edit_document
                    </span>
                    <span>
                      Examens
                    </span>
                  </div>
                  <p className="font-title-md text-title-md text-on-primary">
                    6 Janv – 17 Janv
                  </p>
                  <p className="font-body-sm text-body-sm text-inverse-primary">
                    Session 1
                  </p>
                </div>
                <div className="bg-inverse-surface rounded-2xl p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-tertiary-fixed-dim font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-[16px]">
                      replay
                    </span>
                    <span>
                      Rattrapages
                    </span>
                  </div>
                  <p className="font-title-md text-title-md text-on-primary">
                    20 Janv – 24 Janv
                  </p>
                  <p className="font-body-sm text-body-sm text-inverse-primary">
                    Session 2 S1
                  </p>
                </div>
              </div>
            </article>
            <article className="bg-secondary-container text-on-secondary-fixed rounded-lg p-6 md:p-8 flex flex-col justify-between gap-6 relative overflow-hidden">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-lowest/90 text-on-secondary-fixed font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-[16px]">
                      schedule
                    </span>
                    {"À venir"}
                  </span>
                  <h3 className="font-headline-md text-headline-md text-on-secondary-fixed pt-1">
                    Semestre 2 : Fév–Juin
                  </h3>
                  <p className="font-body-md text-body-md text-on-secondary-fixed/80">
                    Du 3 février 2025 au 27 juin 2025
                  </p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-surface-container-lowest/25 flex items-center justify-center text-on-secondary-fixed shrink-0">
                  <span className="material-symbols-outlined">
                    wb_sunny
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-surface-container-lowest/85 backdrop-blur-sm rounded-2xl p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-secondary font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-[16px]">
                      menu_book
                    </span>
                    <span>
                      Cours
                    </span>
                  </div>
                  <p className="font-title-md text-title-md text-on-surface">
                    3 Fév – 16 Mai
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    13 semaines
                  </p>
                </div>
                <div className="bg-surface-container-lowest/85 backdrop-blur-sm rounded-2xl p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-secondary font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-[16px]">
                      edit_document
                    </span>
                    <span>
                      Examens
                    </span>
                  </div>
                  <p className="font-title-md text-title-md text-on-surface">
                    26 Mai – 6 Juin
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Session 1
                  </p>
                </div>
                <div className="bg-surface-container-lowest/85 backdrop-blur-sm rounded-2xl p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-secondary font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-[16px]">
                      replay
                    </span>
                    <span>
                      Rattrapages
                    </span>
                  </div>
                  <p className="font-title-md text-title-md text-on-surface">
                    16 Juin – 27 Juin
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Session 2 S2
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>
        <section className="space-y-4" id="eventsSection">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Dates clés & jours fériés
            </h2>
            <span className="font-label-sm text-label-sm text-on-surface-variant" id="eventCount">
              6 événements affichés
            </span>
          </div>
          <div className="space-y-3" id="eventsList">
            <div className="event-item bg-surface-container-lowest rounded-2xl p-4 md:p-5 ambient-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200 hover:bg-surface-container-low/50" data-category="academic">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-surface-container-low flex flex-col items-center justify-center shrink-0">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    SEPT
                  </span>
                  <span className="font-headline-sm text-headline-sm text-on-surface leading-none">
                    02
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Rentrée solennelle
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      Cérémonie
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Grand Amphithéâtre · Accueil des promotions L1 à M2
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-end gap-2">
                <button aria-label="Modifier Rentrée solennelle" className="edit-btn w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-200" title="Modifier" type="button">
                  <span className="material-symbols-outlined text-[20px]">
                    edit
                  </span>
                </button>
                <button aria-label="Supprimer Rentrée solennelle" className="delete-btn w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-all duration-200" title="Supprimer" type="button">
                  <span className="material-symbols-outlined text-[20px]">
                    delete
                  </span>
                </button>
              </div>
            </div>
            <div className="event-item bg-surface-container-lowest rounded-2xl p-4 md:p-5 ambient-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200 hover:bg-surface-container-low/50" data-category="holiday">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-secondary-fixed/50 flex flex-col items-center justify-center shrink-0">
                  <span className="font-label-sm text-label-sm text-on-secondary-fixed-variant">
                    NOV
                  </span>
                  <span className="font-headline-sm text-headline-sm text-on-secondary-fixed leading-none">
                    01
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Toussaint
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
                      Jour férié
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Fermeture complète du campus et des bibliothèques
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-end gap-2">
                <button aria-label="Modifier Toussaint" className="edit-btn w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-200" title="Modifier" type="button">
                  <span className="material-symbols-outlined text-[20px]">
                    edit
                  </span>
                </button>
                <button aria-label="Supprimer Toussaint" className="delete-btn w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-all duration-200" title="Supprimer" type="button">
                  <span className="material-symbols-outlined text-[20px]">
                    delete
                  </span>
                </button>
              </div>
            </div>
            <div className="event-item bg-surface-container-lowest rounded-2xl p-4 md:p-5 ambient-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200 hover:bg-surface-container-low/50" data-category="holiday">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-secondary-fixed/50 flex flex-col items-center justify-center shrink-0">
                  <span className="font-label-sm text-label-sm text-on-secondary-fixed-variant">
                    DÉC
                  </span>
                  <span className="font-headline-sm text-headline-sm text-on-secondary-fixed leading-none">
                    21
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Vacances de Noël
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
                      Vacances
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Du 21 décembre 2024 au 5 janvier 2025 inclus
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-end gap-2">
                <button aria-label="Modifier Vacances de Noël" className="edit-btn w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-200" title="Modifier" type="button">
                  <span className="material-symbols-outlined text-[20px]">
                    edit
                  </span>
                </button>
                <button aria-label="Supprimer Vacances de Noël" className="delete-btn w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-all duration-200" title="Supprimer" type="button">
                  <span className="material-symbols-outlined text-[20px]">
                    delete
                  </span>
                </button>
              </div>
            </div>
            <div className="event-item bg-surface-container-lowest rounded-2xl p-4 md:p-5 ambient-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200 hover:bg-surface-container-low/50" data-category="academic">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-primary-container text-on-primary flex flex-col items-center justify-center shrink-0">
                  <span className="font-label-sm text-label-sm text-tertiary-fixed-dim">
                    JANV
                  </span>
                  <span className="font-headline-sm text-headline-sm leading-none">
                    06
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Début des partiels S1
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm">
                      Examens
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Épreuves terminales du premier semestre · Bâtiments A, B et C
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-end gap-2">
                <button aria-label="Modifier Début des partiels S1" className="edit-btn w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-200" title="Modifier" type="button">
                  <span className="material-symbols-outlined text-[20px]">
                    edit
                  </span>
                </button>
                <button aria-label="Supprimer Début des partiels S1" className="delete-btn w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-all duration-200" title="Supprimer" type="button">
                  <span className="material-symbols-outlined text-[20px]">
                    delete
                  </span>
                </button>
              </div>
            </div>
            <div className="event-item bg-surface-container-lowest rounded-2xl p-4 md:p-5 ambient-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200 hover:bg-surface-container-low/50" data-category="holiday">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-secondary-fixed/50 flex flex-col items-center justify-center shrink-0">
                  <span className="font-label-sm text-label-sm text-on-secondary-fixed-variant">
                    FÉV
                  </span>
                  <span className="font-headline-sm text-headline-sm text-on-secondary-fixed leading-none">
                    24
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Vacances d'hiver
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
                      Vacances
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Du 24 février au 2 mars 2025 · Pause pédagogique S2
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-end gap-2">
                <button aria-label="Modifier Vacances d'hiver" className="edit-btn w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-200" title="Modifier" type="button">
                  <span className="material-symbols-outlined text-[20px]">
                    edit
                  </span>
                </button>
                <button aria-label="Supprimer Vacances d'hiver" className="delete-btn w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-all duration-200" title="Supprimer" type="button">
                  <span className="material-symbols-outlined text-[20px]">
                    delete
                  </span>
                </button>
              </div>
            </div>
            <div className="event-item bg-surface-container-lowest rounded-2xl p-4 md:p-5 ambient-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200 hover:bg-surface-container-low/50" data-category="academic">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-primary-container text-on-primary flex flex-col items-center justify-center shrink-0">
                  <span className="font-label-sm text-label-sm text-tertiary-fixed-dim">
                    MAI
                  </span>
                  <span className="font-headline-sm text-headline-sm leading-none">
                    26
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Début des partiels S2
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm">
                      Examens
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Épreuves terminales du second semestre · Toutes filières
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-end gap-2">
                <button aria-label="Modifier Début des partiels S2" className="edit-btn w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-200" title="Modifier" type="button">
                  <span className="material-symbols-outlined text-[20px]">
                    edit
                  </span>
                </button>
                <button aria-label="Supprimer Début des partiels S2" className="delete-btn w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-all duration-200" title="Supprimer" type="button">
                  <span className="material-symbols-outlined text-[20px]">
                    delete
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
    <div aria-labelledby="modalTitle" aria-modal="true" className="hidden fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm flex items-center justify-center p-4" id="eventModal" role="dialog">
      <div className="bg-surface-container-lowest rounded-lg p-6 md:p-8 w-full max-w-md ambient-shadow space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-headline-sm text-headline-sm text-on-surface" id="modalTitle">
            Nouvel événement
          </h3>
          <button aria-label="Fermer" className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-all duration-200" id="closeModalBtn" type="button">
            <span className="material-symbols-outlined">
              close
            </span>
          </button>
        </div>
        <form className="space-y-4" id="addEventForm">
          <div className="space-y-1.5">
            <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="eventTitle">
              Intitulé
            </label>
            <input className="w-full rounded-xl border-outline-variant bg-surface-container-lowest font-body-md text-body-md text-on-surface focus:border-primary focus:ring-primary" id="eventTitle" placeholder="Ex. Journée portes ouvertes" required type="text" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="eventMonth">
                Mois
              </label>
              <input className="w-full rounded-xl border-outline-variant bg-surface-container-lowest font-body-md text-body-md text-on-surface focus:border-primary focus:ring-primary" id="eventMonth" placeholder="Ex. MARS" required type="text" />
            </div>
            <div className="space-y-1.5">
              <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="eventDay">
                Jour
              </label>
              <input className="w-full rounded-xl border-outline-variant bg-surface-container-lowest font-body-md text-body-md text-on-surface focus:border-primary focus:ring-primary" id="eventDay" placeholder="Ex. 15" required type="text" />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="eventCategory">
              Catégorie
            </label>
            <select className="w-full rounded-xl border-outline-variant bg-surface-container-lowest font-body-md text-body-md text-on-surface focus:border-primary focus:ring-primary" id="eventCategory">
              <option value="academic">
                Examens
              </option>
              <option value="holiday">
                Vacances
              </option>
              <option value="ceremony">
                Cérémonie
              </option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="eventDesc">
              Description
            </label>
            <input className="w-full rounded-xl border-outline-variant bg-surface-container-lowest font-body-md text-body-md text-on-surface focus:border-primary focus:ring-primary" id="eventDesc" placeholder="Ex. Accueil des futurs étudiants sur le campus" required type="text" />
          </div>
          <div className="flex items-center justify-end gap-3 pt-2">
            <button className="px-5 py-2.5 rounded-full font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container transition-all duration-200" id="cancelModalBtn" type="button">
              Annuler
            </button>
            <button className="px-6 py-2.5 rounded-full font-label-lg text-label-lg bg-primary text-on-primary hover:bg-primary-container transition-all duration-200" type="submit">
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
    </div>
  );
}
