/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_tableau_de_bord_enseignant_ens_01/code.html — ne pas éditer à la main. */
export default function TableauDeBordEnseignantEns01Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface-container-low rounded-r-lg">
      <a className="flex items-center justify-center w-12 h-12 rounded-2xl bg-primary text-on-primary font-headline-sm text-headline-sm tracking-tight transition-all duration-200 hover:scale-105" href="#" title="UniPortail">
        {"U"}
      </a>
      <nav aria-label="Navigation principale" className="flex flex-col items-center gap-3 w-full px-3">
        <a className="group relative flex items-center justify-center w-12 h-12 rounded-2xl bg-surface-container-lowest text-primary font-bold ambient-shadow transition-all duration-200" href="#" title="Tableau de bord">
          <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
            dashboard
          </span>
        </a>
        <a className="group relative flex items-center justify-center w-12 h-12 rounded-2xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest transition-all duration-200" href="#" title="Mes cours">
          <span className="material-symbols-outlined">
            menu_book
          </span>
        </a>
        <a className="group relative flex items-center justify-center w-12 h-12 rounded-2xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest transition-all duration-200" href="#" title="Enseignements">
          <span className="material-symbols-outlined">
            co_present
          </span>
        </a>
        <a className="group relative flex items-center justify-center w-12 h-12 rounded-2xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest transition-all duration-200" href="#" title="Présences">
          <span className="material-symbols-outlined">
            fact_check
          </span>
        </a>
        <a className="group relative flex items-center justify-center w-12 h-12 rounded-2xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest transition-all duration-200" href="#" title="Notes">
          <span className="material-symbols-outlined">
            grading
          </span>
        </a>
        <a className="group relative flex items-center justify-center w-12 h-12 rounded-2xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest transition-all duration-200" href="#" title="Examens">
          <span className="material-symbols-outlined">
            assignment
          </span>
        </a>
        <a className="group relative flex items-center justify-center w-12 h-12 rounded-2xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest transition-all duration-200" href="#" title="Profil">
          <span className="material-symbols-outlined">
            person
          </span>
        </a>
      </nav>
      <div className="flex flex-col items-center gap-3 w-full px-3">
        <a className="flex items-center justify-center w-12 h-12 rounded-2xl text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined">
            settings
          </span>
        </a>
        <a className="flex items-center justify-center w-12 h-12 rounded-2xl text-on-surface-variant hover:text-error hover:bg-error-container/40 transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="md:pl-20 min-h-screen pb-24 md:pb-12">
      <header className="bg-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-4">
            <div className="md:hidden flex items-center justify-center w-10 h-10 rounded-2xl bg-primary text-on-primary font-headline-sm text-headline-sm">
              {"U"}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-headline-sm text-headline-sm text-on-surface font-bold tracking-tight">
                  UniPortail
                </span>
                <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                  Espace Enseignant
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant hidden sm:block">
                Semestre de Printemps • Année 2024–2025
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-72 ambient-shadow focus-within:ring-2 focus-within:ring-primary transition-all">
              <span className="material-symbols-outlined text-on-surface-variant text-xl mr-2">
                search
              </span>
              <input className="bg-transparent border-none focus:ring-0 p-0 w-full font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/70" placeholder="Rechercher un cours, un étudiant..." type="text" />
            </div>
            <button aria-label="Notifications" className="relative flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low ambient-shadow transition-all duration-200" type="button">
              <span className="material-symbols-outlined">
                notifications
              </span>
              <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button aria-label="Aide" className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low ambient-shadow transition-all duration-200" type="button">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <a className="flex items-center gap-2.5 pl-1 pr-3 py-1 rounded-full bg-surface-container-lowest ambient-shadow hover:bg-surface-container-low transition-all duration-200" href="#">
              <img className="w-8 h-8 rounded-full object-cover" data-alt="Portrait éditorial chaleureux d'un professeur d'université souriant dans un bureau lumineux et contemporain, portant une veste casual chic sombre sur une chemise claire. L'éclairage naturel doux met en valeur une esthétique minimaliste moderne aux tons blancs, gris clair et touches corail subtiles." src="https://lh3.googleusercontent.com/aida-public/AB6AXuABlqkxiwZ_GlMP11wZsslPIJDyInaJXeANxBHFqFnwX7RUjDQotBNoYMrXeHkMLHhA36TWOgUr-9P3XZTlkRyuuqGzNwLbrI3xGwrm58s9D6XCZgUX_ZyIDFYoTczPQFsADIkvF5Rz0sVX7WVgeb9YfSPHqlJf9PuIpfcGyPS7ahi7poA5BMInomxZmYYx0vPfvO1pgLHdbKuqBfaNW1IEKnyjCisbO_BYNxjb0Gs" />
              <span className="hidden md:inline font-label-lg text-label-lg text-on-surface">
                Prof. Marc Laurent
              </span>
            </a>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 md:px-8 pt-2 space-y-8">
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {"Bonjour, Prof. Marc Laurent"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-1">
              {"Vous avez"}
              <span className="font-semibold text-on-surface">
                3 séances de cours
              </span>
               prévues aujourd'hui et 
              <span className="font-semibold text-secondary">
                24 copies
              </span>
              {"en attente de notation."}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg ambient-shadow hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-xl">
                calendar_today
              </span>
              <span>
                Mardi 18 Mars
              </span>
            </button>
            <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-xl">
                add
              </span>
              <span>
                Nouvelle annonce
              </span>
            </button>
          </div>
        </section>
        <section aria-label="Indicateurs clés" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Cours aujourd'hui
              </span>
              <div className="w-10 h-10 rounded-2xl bg-surface-container-low flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined">
                  schedule
                </span>
              </div>
            </div>
            <div className="flex items-baseline justify-between">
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
                Notes à saisir
              </span>
              <div className="w-10 h-10 rounded-2xl bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed">
                <span className="material-symbols-outlined">
                  edit_note
                </span>
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="font-headline-md text-headline-md text-on-surface">
                24 copies
              </span>
              <span className="px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                Échéance : 21 mars
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Prochaine surveillance
              </span>
              <div className="w-10 h-10 rounded-2xl bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed">
                <span className="material-symbols-outlined">
                  visibility
                </span>
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="font-headline-md text-headline-md text-on-surface">
                Jeu. 20 mars
              </span>
              <span className="px-2.5 py-1 rounded-full bg-surface-container-low font-label-sm text-label-sm text-on-surface-variant">
                Amphi B • 09h00
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Taux de présence moyen
              </span>
              <div className="w-10 h-10 rounded-2xl bg-surface-container-low flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined">
                  trending_up
                </span>
              </div>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="font-headline-md text-headline-md text-on-surface">
                92,4 %
              </span>
              <span className="px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                +1,8 % ce mois
              </span>
            </div>
          </div>
        </section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-6">
            <section className="bg-primary-container text-on-primary rounded-lg p-6 md:p-8 relative overflow-hidden">
              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-3 max-w-lg">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-base" style={{"fontVariationSettings": "'FILL' 1"}}>
                      priority_high
                    </span>
                    <span>
                      Actions prioritaires
                    </span>
                  </div>
                  <h2 className="font-headline-md text-headline-md text-on-primary">
                    {"Saisie des notes — Partiel d'Algorithmique Avancée"}
                  </h2>
                  <p className="font-body-md text-body-md text-primary-fixed-dim">
                    {"Il reste"}
                    <span className="text-tertiary-fixed-dim font-semibold">
                      24 copies sur 68
                    </span>
                    {"à évaluer pour le groupe L3 Informatique avant la clôture du jury."}
                  </p>
                  <div className="pt-2 space-y-2">
                    <div className="flex items-center justify-between font-label-sm text-label-sm">
                      <span className="text-primary-fixed-dim">
                        Progression de la saisie
                      </span>
                      <span className="text-tertiary-fixed-dim font-semibold">
                        44 / 68 (65 %)
                      </span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-on-primary-fixed-variant overflow-hidden">
                      <div className="h-full rounded-full bg-tertiary-fixed-dim" style={{"width": "65%"}}></div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row md:flex-col items-stretch sm:items-center md:items-end gap-3 shrink-0">
                  <button className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg hover:bg-tertiary-fixed transition-all duration-200" type="button">
                    <span className="material-symbols-outlined text-xl">
                      grading
                    </span>
                    <span>
                      Saisir les notes
                    </span>
                  </button>
                  <span className="font-body-sm text-body-sm text-primary-fixed-dim text-center md:text-right">
                    {"Dernière sauvegarde il y a 2h"}
                  </span>
                </div>
              </div>
            </section>
            <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    Cours du jour
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Vos séances programmées pour ce mardi
                  </p>
                </div>
                <a className="inline-flex items-center gap-1 font-label-lg text-label-lg text-on-surface hover:text-secondary transition-colors" href="#">
                  <span>
                    Voir l'emploi du temps
                  </span>
                  <span className="material-symbols-outlined text-lg">
                    arrow_forward
                  </span>
                </a>
              </div>
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-surface-container-low transition-all duration-200 hover:bg-surface-container">
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="flex flex-col items-center justify-center px-3.5 py-2 rounded-2xl bg-primary text-on-primary shrink-0">
                      <span className="font-label-lg text-label-lg">
                        09:00
                      </span>
                      <span className="font-body-sm text-body-sm text-primary-fixed-dim">
                        10:30
                      </span>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-title-md text-title-md text-on-surface">
                          Architecture des Systèmes
                        </h3>
                        <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                          En cours
                        </span>
                      </div>
                      <div className="flex items-center gap-3 font-body-sm text-body-sm text-on-surface-variant flex-wrap">
                        <span className="inline-flex items-center gap-1">
                          <span className="material-symbols-outlined text-base">
                            groups
                          </span>
                          {"M1 Génie Logiciel • Groupe A"}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <span className="material-symbols-outlined text-base">
                            location_on
                          </span>
                          {"Salle B-204"}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 shrink-0" type="button">
                    <span className="material-symbols-outlined text-lg">
                      fact_check
                    </span>
                    <span>
                      Faire l'appel
                    </span>
                  </button>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-surface-container-low transition-all duration-200 hover:bg-surface-container">
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="flex flex-col items-center justify-center px-3.5 py-2 rounded-2xl bg-surface-container-lowest text-on-surface ambient-shadow shrink-0">
                      <span className="font-label-lg text-label-lg">
                        11:00
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        12:30
                      </span>
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-title-md text-title-md text-on-surface">
                        Algorithmique Avancée (TD)
                      </h3>
                      <div className="flex items-center gap-3 font-body-sm text-body-sm text-on-surface-variant flex-wrap">
                        <span className="inline-flex items-center gap-1">
                          <span className="material-symbols-outlined text-base">
                            groups
                          </span>
                          {"L3 Informatique • TD 2"}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <span className="material-symbols-outlined text-base">
                            location_on
                          </span>
                          {"Labo Info 3"}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg ambient-shadow hover:bg-primary hover:text-on-primary transition-all duration-200 shrink-0" type="button">
                    <span className="material-symbols-outlined text-lg">
                      fact_check
                    </span>
                    <span>
                      Faire l'appel
                    </span>
                  </button>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-surface-container-low transition-all duration-200 hover:bg-surface-container">
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="flex flex-col items-center justify-center px-3.5 py-2 rounded-2xl bg-surface-container-lowest text-on-surface ambient-shadow shrink-0">
                      <span className="font-label-lg text-label-lg">
                        14:30
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        16:00
                      </span>
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-title-md text-title-md text-on-surface">
                        Séminaire Recherche & IA
                      </h3>
                      <div className="flex items-center gap-3 font-body-sm text-body-sm text-on-surface-variant flex-wrap">
                        <span className="inline-flex items-center gap-1">
                          <span className="material-symbols-outlined text-base">
                            groups
                          </span>
                          {"M2 Data Science"}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <span className="material-symbols-outlined text-base">
                            location_on
                          </span>
                          {"Amphi Turing"}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg ambient-shadow hover:bg-primary hover:text-on-primary transition-all duration-200 shrink-0" type="button">
                    <span className="material-symbols-outlined text-lg">
                      fact_check
                    </span>
                    <span>
                      Faire l'appel
                    </span>
                  </button>
                </div>
              </div>
            </section>
          </div>
          <div className="lg:col-span-4 space-y-6">
            <section className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Surveillances d'examens
                </h2>
                <span className="w-8 h-8 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed">
                  <span className="material-symbols-outlined text-lg">
                    assignment
                  </span>
                </span>
              </div>
              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-surface-container-low space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      Jeu. 20 mars
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      09:00 – 11:00
                    </span>
                  </div>
                  <h3 className="font-title-md text-title-md text-on-surface">
                    Bases de Données Relationnelles
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
                    <span className="material-symbols-outlined text-base">
                      meeting_room
                    </span>
                    {"Amphi B • 85 étudiants"}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-surface-container-low space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                      Lun. 24 mars
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      14:00 – 16:30
                    </span>
                  </div>
                  <h3 className="font-title-md text-title-md text-on-surface">
                    Réseaux & Protocoles
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1">
                    <span className="material-symbols-outlined text-base">
                      meeting_room
                    </span>
                    {"Salle C-102 • 42 étudiants"}
                  </p>
                </div>
              </div>
              <a className="block w-full text-center py-2.5 rounded-full bg-surface-container-low hover:bg-surface-container font-label-lg text-label-lg text-on-surface transition-all duration-200" href="#">
                {"Planning complet des examens"}
              </a>
            </section>
            <section className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Annonces récentes
                </h2>
                <a className="font-label-sm text-label-sm text-secondary hover:underline" href="#">
                  Tout voir
                </a>
              </div>
              <div className="space-y-4">
                <article className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-secondary-container mt-2 shrink-0"></div>
                  <div className="space-y-1">
                    <h3 className="font-label-lg text-label-lg text-on-surface">
                      Clôture des notes du S2
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {"La direction des études rappelle que la date limite de saisie est fixée au 21 mars à 18h00."}
                    </p>
                    <span className="font-label-sm text-label-sm text-outline">
                      Il y a 3 heures • Scolarité
                    </span>
                  </div>
                </article>
                <article className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-tertiary-fixed-dim mt-2 shrink-0"></div>
                  <div className="space-y-1">
                    <h3 className="font-label-lg text-label-lg text-on-surface">
                      Maintenance Moodle ce week-end
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {"La plateforme de dépôt de supports sera inaccessible samedi de 02h00 à 05h00."}
                    </p>
                    <span className="font-label-sm text-label-sm text-outline">
                      Hier • Direction SI
                    </span>
                  </div>
                </article>
                <article className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-outline-variant mt-2 shrink-0"></div>
                  <div className="space-y-1">
                    <h3 className="font-label-lg text-label-lg text-on-surface">
                      Conseil de département
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      {"L'ordre du jour du conseil du 27 mars est disponible dans votre espace partagé."}
                    </p>
                    <span className="font-label-sm text-label-sm text-outline">
                      15 mars • Doyen
                    </span>
                  </div>
                </article>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2 flex items-center justify-around ambient-shadow">
      <a className="flex flex-col items-center gap-0.5 text-primary font-bold" href="#">
        <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Accueil
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          menu_book
        </span>
        <span className="font-label-sm text-label-sm">
          Cours
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          fact_check
        </span>
        <span className="font-label-sm text-label-sm">
          Présences
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          person
        </span>
        <span className="font-label-sm text-label-sm">
          Profil
        </span>
      </a>
    </nav>
    </div>
  );
}
