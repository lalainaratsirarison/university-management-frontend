/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_vagues_d_une_classe_adm_45/code.html — ne pas éditer à la main. */
export default function VaguesDUneClasseAdm45Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-8">
        <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-high flex items-center justify-center">
          <img className="w-full h-full object-cover" data-alt="Portrait éditorial du Doyen de l'université dans un bureau lumineux et contemporain, vêtu d'un blazer sombre sur une chemise claire, lumière naturelle douce, esthétique minimaliste et chaleureuse avec des tons neutres et une pointe de corail." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCj_b1jQRKGOIGSLqFiBjC3gqi85mjOPBxC-MZM_3Luth2m9e_meV2vtBhbOIGf-tbKWb1PiSQC_RJ2ShI6Kw6w7cdPt93ZscllIFtGRHV3qp0mwgrFZ34dV7UNNpyZU1rLsTgxgW1F2J_Em8_ZMi85AsKVjBVfzFQpTFYI3ARjJhSnEp5bWN9w5DUKCqVlIlSurB9ijM37g7jF8mJnMvmmqqz-PueboENeXmrGAeQ" />
        </div>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4">
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined">
              dashboard
            </span>
          </a>
          <a aria-current="page" className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest ambient-shadow text-primary dark:text-inverse-primary font-bold hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Étudiants">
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
      <div className="flex flex-col items-center gap-4">
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined">
            settings
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-error hover:bg-error-container transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-6 flex-1">
            <div className="flex items-center gap-2">
              <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
                UniPortail
              </span>
              <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                Administration
              </span>
            </div>
            <div className="relative hidden sm:block max-w-xs w-full">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                search
              </span>
              <input className="w-full pl-10 pr-4 py-2 rounded-full bg-surface-container-lowest text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200" placeholder="Rechercher une classe, un étudiant..." type="search" />
            </div>
          </div>
          <div className="flex items-center gap-2">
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
            <div className="w-9 h-9 rounded-full overflow-hidden ml-1 bg-surface-container-high">
              <img className="w-full h-full object-cover" data-alt="Avatar du Doyen de l'université, portrait professionnel en lumière naturelle douce sur fond clair minimaliste, style éditorial contemporain." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrPwo7-gZbjWTnJVlwe4jOMuaU7jtDEkEOYivWYTlQodg6ny3t3n8vHKqnr_KI0phw1t9nyY9LGVD0xFTFHtEVFchiUD-C8cmJMXo8qCqurO2dCrc6VZkHGaGvmLu7mgWy-K9fybybMZlRCNMzvnGQ4xhHFLSbvoKGb-Zy2EQuW1vuktY32BKbn9rE9CaUNfg_HqcuG9C1G5fDIQ9zQQYXqIH99nLV8ttmdvyuvss" />
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 font-label-sm text-label-sm text-on-surface-variant">
            <a className="hover:text-on-surface transition-colors" href="#">
              Classes
            </a>
            <span className="material-symbols-outlined text-[16px]">
              chevron_right
            </span>
            <a className="hover:text-on-surface transition-colors" href="#">
              L3 Info - Groupe A
            </a>
            <span className="material-symbols-outlined text-[16px]">
              chevron_right
            </span>
            <span className="text-on-surface font-semibold">
              Vagues
            </span>
          </nav>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
            {"ADM-45 · Structure académique"}
          </span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
              Vagues — L3 Info - Groupe A
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-1">
              Gérez les cohortes d'entrée, la répartition des groupes de TD et la capacité d'accueil.
            </p>
          </div>
          <button className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 ambient-shadow self-start sm:self-auto" id="btn-new-wave" type="button">
            <span>
              + Nouvelle vague
            </span>
          </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-6">
            <section className="bg-primary-container text-on-primary rounded-lg p-6 md:p-7 space-y-6 ambient-shadow">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-tertiary-container text-tertiary-fixed-dim font-label-sm text-label-sm">
                    {"Année 2024–2025"}
                  </span>
                  <h2 className="font-headline-sm text-headline-sm text-on-primary mt-3">
                    L3 Info - Groupe A
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-primary-container mt-1">
                    Licence 3 Informatique · Parcours Général
                  </p>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-tertiary-container flex items-center justify-center text-tertiary-fixed-dim shrink-0">
                  <span className="material-symbols-outlined">
                    hub
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-inverse-surface/60">
                  <p className="font-label-sm text-label-sm text-on-primary-container">
                    Capacité totale
                  </p>
                  <p className="font-headline-md text-headline-md text-on-primary mt-1">
                    120 
                    <span className="font-body-sm text-body-sm text-on-primary-container">
                      places
                    </span>
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-inverse-surface/60">
                  <p className="font-label-sm text-label-sm text-on-primary-container">
                    Configuration
                  </p>
                  <p className="font-headline-md text-headline-md text-tertiary-fixed-dim mt-1">
                    3 
                    <span className="font-body-sm text-body-sm text-on-primary-container">
                      vagues
                    </span>
                  </p>
                </div>
              </div>
              <div className="space-y-2.5 pt-1">
                <div className="flex items-center justify-between font-label-sm text-label-sm">
                  <span className="text-on-primary-container">
                    Inscrits actuels
                  </span>
                  <span className="text-on-primary font-semibold">
                    108 / 120 (90%)
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-inverse-surface overflow-hidden">
                  <div className="h-full rounded-full bg-tertiary-fixed-dim" style={{"width": "90%"}}></div>
                </div>
                <p className="font-body-sm text-body-sm text-on-primary-container">
                  12 places restantes disponibles sur l'ensemble des vagues ouvertes.
                </p>
              </div>
            </section>
            <section className="bg-secondary-container text-on-secondary-container rounded-lg p-6 space-y-4 ambient-shadow">
              <div className="flex items-center justify-between">
                <span className="font-label-lg text-label-lg">
                  Campus Moderne
                </span>
                <span className="material-symbols-outlined">
                  apartment
                </span>
              </div>
              <div className="rounded-2xl overflow-hidden h-36 bg-surface-container-low">
                <img className="w-full h-full object-cover" data-alt="Architecture universitaire moderne baignée de lumière naturelle matinale, façades épurées en béton clair et larges baies vitrées reflétant un ciel dégagé, étudiants marchant sur une esplanade minimaliste, ambiance sereine et académique." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvHwkysCgppCnbPQ4tg_UAChJDNM1SROnvGrfRjEC32exuSAksE3TeG0Cjs1BBExBKAg2qpwlBOqeNIRHWhR8Vgd2HJ75-EF0dHNoVmlivYc0EeKEPWSmLixFA3iXQi4sv7U7MjXcoW_LorYAYhEhk9lDIGY_iJtE1FID_wYRhpO4uXrMB_8q2JAZDL4-e8RRCPpVXe8tTTwL2VGbAVy2ZiFGMBTSzHYaZUK6IxTw" />
              </div>
              <p className="font-body-md text-body-md">
                Les vagues permettent d'échelonner les rentrées et d'optimiser l'affectation des salles de TD.
              </p>
            </section>
          </div>
          <div className="lg:col-span-8 space-y-5">
            <article className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow ambient-shadow-hover transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined">
                    event_available
                  </span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      Vague 1 - Septembre
                    </h3>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed-variant"></span>
                      {"Ouverte"}
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Rentrée principale
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-1 font-label-lg text-label-lg text-on-surface">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                        group
                      </span>
                      {"80 étudiants"}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                        workspaces
                      </span>
                      {"4 groupes de TD"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200" type="button">
                  {"Voir les groupes"}
                </button>
                <button className="px-5 py-2.5 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg hover:bg-surface-container-high transition-all duration-200" type="button">
                  {"Modifier"}
                </button>
              </div>
            </article>
            <article className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow ambient-shadow-hover transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined">
                    schedule
                  </span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      Vague 2 - Octobre
                    </h3>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed-variant"></span>
                      {"Ouverte"}
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Rentrée décalée
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-1 font-label-lg text-label-lg text-on-surface">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                        group
                      </span>
                      {"28 étudiants"}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                        workspaces
                      </span>
                      {"2 groupes de TD"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200" type="button">
                  {"Voir les groupes"}
                </button>
                <button className="px-5 py-2.5 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg hover:bg-surface-container-high transition-all duration-200" type="button">
                  {"Modifier"}
                </button>
              </div>
            </article>
            <article className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow ambient-shadow-hover transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-surface-container text-on-surface-variant flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined">
                    event_upcoming
                  </span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">
                      Vague 3 - Février
                    </h3>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
                      {"Planifiée"}
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Semestre 2
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-1 font-label-lg text-label-lg text-on-surface-variant">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[18px]">
                        group
                      </span>
                      {"0 étudiant"}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[18px]">
                        workspaces
                      </span>
                      {"Aucun groupe configuré"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200" type="button">
                  {"Voir les groupes"}
                </button>
                <button className="px-5 py-2.5 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg hover:bg-surface-container-high transition-all duration-200" type="button">
                  {"Modifier"}
                </button>
              </div>
            </article>
          </div>
        </div>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface dark:bg-inverse-surface px-4 py-2 flex items-center justify-around ambient-shadow">
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Accueil
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-primary font-bold" href="#">
        <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes
        </span>
      </a>
    </nav>
    <div className="fixed bottom-20 md:bottom-6 right-6 z-50 hidden items-center gap-3 px-5 py-3 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg ambient-shadow transition-all duration-200" id="toast">
      <span className="material-symbols-outlined text-tertiary-fixed-dim text-[20px]">
        info
      </span>
      <span id="toast-message">
        Action effectuée
      </span>
    </div>
    </div>
  );
}
