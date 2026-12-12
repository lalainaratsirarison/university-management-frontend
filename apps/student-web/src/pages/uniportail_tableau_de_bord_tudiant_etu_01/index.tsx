/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_tableau_de_bord_tudiant_etu_01/code.html — ne pas éditer à la main. */
export default function TableauDeBordTudiantEtu01Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <a className="flex items-center justify-center w-12 h-12 rounded-full bg-primary-container text-on-primary font-headline-sm text-headline-sm tracking-tight" href="#" title="UniPortail">
        {"U"}
      </a>
      <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4">
        <a className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-surface-container-lowest ambient-shadow text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Tableau de bord">
          <span className="material-symbols-outlined" data-icon="dashboard" style={{"fontVariationSettings": "'FILL' 1"}}>
            dashboard
          </span>
        </a>
        <a className="group relative flex items-center justify-center w-12 h-12 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Étudiants">
          <span className="material-symbols-outlined" data-icon="school">
            school
          </span>
        </a>
        <a className="group relative flex items-center justify-center w-12 h-12 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Emploi du temps">
          <span className="material-symbols-outlined" data-icon="calendar_month">
            calendar_month
          </span>
        </a>
        <a className="group relative flex items-center justify-center w-12 h-12 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Notes & Examens">
          <span className="material-symbols-outlined" data-icon="grading">
            grading
          </span>
        </a>
      </nav>
      <div className="flex flex-col items-center gap-3">
        <a className="flex items-center justify-center w-11 h-11 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined" data-icon="settings">
            settings
          </span>
        </a>
        <a className="flex items-center justify-center w-11 h-11 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-error hover:bg-error-container/40 transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined" data-icon="logout">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md">
        <div className="flex justify-between items-center w-full px-4 sm:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <span className="md:hidden font-headline-sm text-headline-sm font-extrabold tracking-tight text-on-surface">
              UniPortail
            </span>
            <div className="relative flex-1 hidden sm:block">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]" data-icon="search">
                search
              </span>
              <input className="w-full pl-11 pr-4 py-2.5 rounded-full bg-surface-container-lowest text-body-md text-on-surface placeholder:text-on-surface-variant/70 border border-on-surface/10 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-200" placeholder="Rechercher un cours, une note, un document..." type="search" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="relative flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-lowest ambient-shadow text-on-surface-variant hover:text-on-surface transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-[20px]" data-icon="notifications">
                notifications
              </span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button aria-label="Aide" className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-lowest ambient-shadow text-on-surface-variant hover:text-on-surface transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-[20px]" data-icon="help_outline">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2 pr-3 py-1.5 rounded-full bg-surface-container-lowest ambient-shadow">
              <img className="w-9 h-9 rounded-full object-cover" data-alt="Portrait éditorial lumineux de Camille Dupont, jeune étudiante en informatique souriante, portant un pull minimaliste noir dans un campus universitaire moderne baigné de lumière naturelle douce, esthétique épurée et chaleureuse avec fond neutre clair" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBm0II4F_6NicNPdBdOSVQGDyJouaFrbDHcaz5D8L0x3_R2crGJk4bHlaszUtE6D35t6KWUZJPiW21F5LCR1PtSO9dao8VG95jZf2lGtCZmu61AlrHF7y1FI5LHTaFrXaGzrjgHUOcz1dxvxECTkw73nFoLzQNjsfa7rPNbWl2jvh8PdiEsrX30BUsNnVWxDhLvRguvU9MVyvq3lFPHduXRwvk4LEPJ2T6ukTOozJE" />
              <div className="hidden lg:flex flex-col text-left">
                <span className="font-label-lg text-label-lg text-on-surface leading-tight">
                  Camille Dupont
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant leading-tight">
                  L3 Informatique • N° 22401842
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-4 space-y-8">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-lowest ambient-shadow font-label-sm text-label-sm text-on-surface">
                <span className="w-2 h-2 rounded-full bg-secondary-container"></span>
                {"Mardi 18 Mars"}
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low font-label-sm text-label-sm text-on-surface-variant">
                {"Espace Étudiant • Semestre de Printemps 2024–2025"}
              </span>
            </div>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {"Bonjour, Camille Dupont"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              {"Vous avez 3 cours prévus aujourd'hui et 2 nouvelles notes publiées."}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 ambient-shadow" type="button">
              <span className="material-symbols-outlined text-[20px]" data-icon="description">
                description
              </span>
              {"Demander un document"}
            </button>
          </div>
        </section>
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Cours aujourd'hui
              </span>
              <span className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined text-[20px]" data-icon="schedule">
                  schedule
                </span>
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-headline-md text-headline-md text-on-surface">
                3 séances
              </span>
              <span className="px-2.5 py-1 rounded-full bg-surface-container-low font-label-sm text-label-sm text-on-surface-variant">
                4h30 au total
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Moyenne générale
              </span>
              <span className="w-10 h-10 rounded-full bg-tertiary-fixed/40 flex items-center justify-center text-on-tertiary-fixed">
                <span className="material-symbols-outlined text-[20px]" data-icon="trending_up">
                  trending_up
                </span>
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-headline-md text-headline-md text-on-surface">
                14,8 / 20
              </span>
              <span className="px-2.5 py-1 rounded-full bg-tertiary-fixed/50 font-label-sm text-label-sm text-on-tertiary-fixed">
                +0,4 pts
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Prochain examen
              </span>
              <span className="w-10 h-10 rounded-full bg-secondary-fixed/60 flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[20px]" data-icon="event">
                  event
                </span>
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-headline-md text-headline-md text-on-surface">
                Jeu. 20 mars
              </span>
              <span className="px-2.5 py-1 rounded-full bg-secondary-fixed/60 font-label-sm text-label-sm text-on-secondary-container">
                Amphi B • 09h00
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Taux d'assiduité
              </span>
              <span className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined text-[20px]" data-icon="verified">
                  verified
                </span>
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-headline-md text-headline-md text-on-surface">
                96 %
              </span>
              <span className="px-2.5 py-1 rounded-full bg-surface-container-low font-label-sm text-label-sm text-on-surface-variant">
                Aucune alerte
              </span>
            </div>
          </div>
        </section>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-primary-container text-on-primary rounded-lg p-6 sm:p-8 relative overflow-hidden">
              <div className="relative z-10 flex flex-col justify-between gap-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-on-primary/10 font-label-sm text-label-sm text-tertiary-fixed-dim">
                    <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim animate-pulse"></span>
                    {"Prochain cours • Dans 25 min"}
                  </span>
                  <span className="font-label-sm text-label-sm text-on-primary/70">
                    09:00 – 10:30
                  </span>
                </div>
                <div className="space-y-2">
                  <h2 className="font-headline-md text-headline-md text-on-primary">
                    {"Architecture des Systèmes"}
                  </h2>
                  <div className="flex flex-wrap items-center gap-4 font-body-md text-body-md text-on-primary/80">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[18px] text-tertiary-fixed-dim" data-icon="school">
                        school
                      </span>
                      {"M1/L3 Info"}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[18px] text-tertiary-fixed-dim" data-icon="location_on">
                        location_on
                      </span>
                      {"Salle B-204"}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[18px] text-tertiary-fixed-dim" data-icon="person">
                        person
                      </span>
                      {"Prof. Marc Laurent"}
                    </span>
                  </div>
                </div>
                <div className="pt-2">
                  <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg hover:bg-tertiary-fixed transition-all duration-200" type="button">
                    <span className="material-symbols-outlined text-[20px]" data-icon="menu_book">
                      menu_book
                    </span>
                    {"Voir le support de cours"}
                  </button>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Cours du jour
                </h3>
                <a className="inline-flex items-center gap-1 font-label-lg text-label-lg text-secondary hover:underline" href="#">
                  {"Voir l'emploi du temps"}
                  <span className="material-symbols-outlined text-[18px]" data-icon="arrow_forward">
                    arrow_forward
                  </span>
                </a>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-surface-container-low">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary-container text-tertiary-fixed-dim flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined" data-icon="memory">
                        memory
                      </span>
                    </div>
                    <div>
                      <p className="font-title-md text-title-md text-on-surface">
                        Architecture des Systèmes
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        09:00 – 10:30 • Salle B-204
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm shrink-0">
                    {"En cours"}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-surface-container-low/60 hover:bg-surface-container-low transition-all duration-200">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-surface-container-lowest ambient-shadow text-on-surface flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined" data-icon="code">
                        code
                      </span>
                    </div>
                    <div>
                      <p className="font-title-md text-title-md text-on-surface">
                        Algorithmique Avancée
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        11:00 – 12:30 • TD Labo Info 3
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-surface-container-lowest font-label-sm text-label-sm text-on-surface-variant shrink-0">
                    {"À venir"}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-surface-container-low/60 hover:bg-surface-container-low transition-all duration-200">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-surface-container-lowest ambient-shadow text-on-surface flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined" data-icon="database">
                        database
                      </span>
                    </div>
                    <div>
                      <p className="font-title-md text-title-md text-on-surface">
                        Bases de Données Relationnelles
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        14:30 – 16:00 • Amphi A
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-surface-container-lowest font-label-sm text-label-sm text-on-surface-variant shrink-0">
                    {"À venir"}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Dernières notes publiées
                </h3>
                <a className="font-label-lg text-label-lg text-secondary hover:underline" href="#">
                  Tout voir
                </a>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-surface-container-low/60">
                  <div>
                    <p className="font-title-md text-title-md text-on-surface">
                      Algorithmique Avancée
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Contrôle continu
                    </p>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full bg-tertiary-fixed/60 font-label-lg text-label-lg text-on-tertiary-fixed">
                    {"16,5 / 20"}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-surface-container-low/60">
                  <div>
                    <p className="font-title-md text-title-md text-on-surface">
                      Réseaux & Protocoles
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      TP Noté
                    </p>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest ambient-shadow font-label-lg text-label-lg text-on-surface">
                    {"14,0 / 20"}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-surface-container-low/60">
                  <div>
                    <p className="font-title-md text-title-md text-on-surface">
                      Structures de Données
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Projet
                    </p>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest ambient-shadow font-label-lg text-label-lg text-on-surface">
                    {"15,5 / 20"}
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Annonces récentes
                </h3>
                <span className="w-8 h-8 rounded-full bg-secondary-fixed/50 text-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]" data-icon="campaign">
                    campaign
                  </span>
                </span>
              </div>
              <div className="space-y-3">
                <a className="block p-4 rounded-2xl bg-surface-container-low/60 hover:bg-surface-container-low transition-all duration-200" href="#">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed/60 font-label-sm text-label-sm text-on-secondary-container">
                      Scolarité
                    </span>
                  </div>
                  <p className="font-title-md text-title-md text-on-surface">
                    Clôture des inscriptions aux examens
                  </p>
                </a>
                <a className="block p-4 rounded-2xl bg-surface-container-low/60 hover:bg-surface-container-low transition-all duration-200" href="#">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-surface-container-lowest font-label-sm text-label-sm text-on-surface-variant">
                      Direction SI
                    </span>
                  </div>
                  <p className="font-title-md text-title-md text-on-surface">
                    Maintenance Moodle ce week-end
                  </p>
                </a>
                <a className="block p-4 rounded-2xl bg-surface-container-low/60 hover:bg-surface-container-low transition-all duration-200" href="#">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed/50 font-label-sm text-label-sm text-on-tertiary-fixed">
                      Vie étudiante
                    </span>
                  </div>
                  <p className="font-title-md text-title-md text-on-surface">
                    Forum Entreprises Campus
                  </p>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md ambient-shadow px-4 py-2 flex items-center justify-around">
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-primary font-bold" href="#">
        <span className="material-symbols-outlined" data-icon="dashboard" style={{"fontVariationSettings": "'FILL' 1"}}>
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau de bord
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined" data-icon="school">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined" data-icon="calendar_month">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi du temps
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined" data-icon="grading">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes & Examens
        </span>
      </a>
    </nav>
    </div>
  );
}
