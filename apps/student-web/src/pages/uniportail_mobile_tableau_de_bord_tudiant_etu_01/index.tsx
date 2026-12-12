/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_mobile_tableau_de_bord_tudiant_etu_01/code.html — ne pas éditer à la main. */
export default function MobileTableauDeBordTudiantEtu01Page() {
  return (
    <div className="stitch-page min-h-screen">
    <header className="sticky top-0 z-40 docked full-width bg-surface dark:bg-inverse-surface flex justify-between items-center w-full px-4 py-3">
      <div className="flex items-center gap-3">
        <button aria-label="Avatar de l'étudiant" className="relative rounded-full focus:outline-none active:scale-95 transition-all duration-200" type="button">
          <img className="w-9 h-9 rounded-full object-cover bg-surface-container" data-alt="Portrait éditorial lumineux d'une jeune étudiante française nommée Camille Dupont souriant avec confiance dans un environnement universitaire moderne et épuré. Lumière naturelle douce, arrière-plan minimaliste blanc cassé et gris très clair (#f8f9fa) avec de subtiles touches de noir et de corail. Photographie nette, style contemporain et chaleureux." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAB_eFQPVY3oRV6tgPhOLWByWgqTQDOs6eiiVGlJLjIn4ZyeWdCKx38ol0KkWfR5jqbbAuI3im2avw5SEYpxAA1tB0wkdYboDRimXIC7wNCFqkLChDEfuJdCdXbu_52EMi_Zrn_flOhKgfpMsGHIBVGVVK2onBsncq19BfWw1QbJNOVSDpAIlrqEe31uOMG3Q9Yvfkc6POZitXHaeZV1f4WnQJU7b6Khm7lqkGIISI" />
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-tertiary-fixed-dim rounded-full ring-2 ring-surface"></span>
        </button>
        <span className="text-title-md font-title-md font-extrabold tracking-tight text-on-surface dark:text-inverse-on-surface">
          UniPortail
        </span>
      </div>
      <button aria-label="Notifications" className="relative p-2 rounded-full text-on-surface-variant hover:bg-surface-container hover:text-on-surface active:scale-95 transition-all duration-200" type="button">
        <span className="material-symbols-outlined text-[22px]" data-icon="notifications">
          notifications
        </span>
        <span className="absolute top-2 right-2 w-2 h-2 bg-secondary-container rounded-full"></span>
      </button>
    </header>
    <main className="px-4 pt-2 space-y-6 max-w-md mx-auto">
      <section className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-lowest shadow-[0_8px_24px_rgba(17,17,17,0.04)]">
          <span className="w-1.5 h-1.5 rounded-full bg-secondary-container"></span>
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            Semestre 2 • 2024-2025
          </span>
        </div>
        <div>
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
            Bonjour, Camille
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
            L3 Informatique • N° 22401842
          </p>
        </div>
      </section>
      <section className="grid grid-cols-2 gap-3">
        <div className="bg-primary-container text-on-primary rounded-lg p-4 flex flex-col justify-between min-h-[132px] shadow-[0_8px_24px_rgba(17,17,17,0.08)]">
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm text-primary-fixed-dim">
              Moyenne générale
            </span>
            <span className="material-symbols-outlined text-tertiary-fixed-dim text-[20px]" data-icon="trending_up">
              trending_up
            </span>
          </div>
          <div className="mt-3">
            <div className="flex items-baseline gap-1">
              <span className="font-headline-md text-headline-md text-on-primary">
                14,8
              </span>
              <span className="font-body-sm text-body-sm text-primary-fixed-dim">
                / 20
              </span>
            </div>
            <div className="mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm">
              {"+0,4 pts"}
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest text-on-surface rounded-lg p-4 flex flex-col justify-between min-h-[132px] shadow-[0_8px_24px_rgba(17,17,17,0.04)]">
          <div className="flex items-center justify-between">
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              Assiduité
            </span>
            <span className="material-symbols-outlined text-on-surface-variant text-[20px]" data-icon="verified">
              verified
            </span>
          </div>
          <div className="mt-3">
            <div className="font-headline-md text-headline-md text-on-surface">
              96 %
            </div>
            <div className="mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
              {"Aucune alerte"}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-secondary-container text-on-primary rounded-lg p-5 shadow-[0_8px_24px_rgba(17,17,17,0.06)] relative overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-on-primary/20 text-on-primary font-label-sm text-label-sm">
            <span className="material-symbols-outlined text-[16px]" data-icon="schedule">
              schedule
            </span>
            {"Prochain cours"}
          </span>
          <span className="font-label-sm text-label-sm text-on-primary/90">
            Aujourd'hui
          </span>
        </div>
        <h2 className="font-headline-sm text-headline-sm text-on-primary leading-snug">
          {"Algorithmique Avancée (CM)"}
        </h2>
        <div className="mt-4 pt-3 border-t border-on-primary/20 flex flex-wrap items-center gap-x-4 gap-y-2 font-body-sm text-body-sm text-on-primary/95">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[16px]" data-icon="access_time">
              access_time
            </span>
            <span>
              10h00–12h00
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[16px]" data-icon="location_on">
              location_on
            </span>
            <span>
              Amphi A
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[16px]" data-icon="person">
              person
            </span>
            <span>
              Prof. Claire Moreau
            </span>
          </div>
        </div>
      </section>
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-headline-sm text-headline-sm text-on-surface">
            Dernières notes publiées
          </h3>
          <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface underline underline-offset-4" href="#">
            Tout voir
          </a>
        </div>
        <div className="space-y-2.5">
          <div className="bg-surface-container-lowest rounded-DEFAULT p-3.5 flex items-center justify-between shadow-[0_8px_24px_rgba(17,17,17,0.04)] active:scale-[0.98] transition-transform duration-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined text-[20px]" data-icon="code">
                  code
                </span>
              </div>
              <div>
                <p className="font-label-lg text-label-lg text-on-surface">
                  TP Noté Algorithmique
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Publié il y a 2 jours
                </p>
              </div>
            </div>
            <div className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-lg text-label-lg">
              {"17,0/20"}
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-DEFAULT p-3.5 flex items-center justify-between shadow-[0_8px_24px_rgba(17,17,17,0.04)] active:scale-[0.98] transition-transform duration-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined text-[20px]" data-icon="database">
                  database
                </span>
              </div>
              <div>
                <p className="font-label-lg text-label-lg text-on-surface">
                  Projet SQL
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Publié le 12 mars
                </p>
              </div>
            </div>
            <div className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg">
              {"15,5/20"}
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-DEFAULT p-3.5 flex items-center justify-between shadow-[0_8px_24px_rgba(17,17,17,0.04)] active:scale-[0.98] transition-transform duration-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined text-[20px]" data-icon="memory">
                  memory
                </span>
              </div>
              <div>
                <p className="font-label-lg text-label-lg text-on-surface">
                  Architecture des Ordinateurs
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Publié le 08 mars
                </p>
              </div>
            </div>
            <div className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg">
              {"13,5/20"}
            </div>
          </div>
        </div>
      </section>
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-headline-sm text-headline-sm text-on-surface">
            Annonces récentes
          </h3>
        </div>
        <div className="bg-surface-container-lowest rounded-DEFAULT p-4 shadow-[0_8px_24px_rgba(17,17,17,0.04)] space-y-2">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
              {"Administration"}
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              Aujourd'hui
            </span>
          </div>
          <h4 className="font-label-lg text-label-lg text-on-surface">
            Ouverture des inscriptions pédagogiques
          </h4>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            {"Les choix d'options pour le semestre prochain sont ouverts jusqu'au 28 mars sur votre espace."}
          </p>
        </div>
      </section>
    </main>
    <nav aria-label="Navigation principale" className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 py-2 rounded-t-lg shadow-sm dark:shadow-none bg-surface-container-lowest dark:bg-inverse-surface">
      <a className="flex flex-col items-center justify-center bg-primary dark:bg-inverse-primary text-on-primary dark:text-on-primary-fixed rounded-full px-4 py-1.5 active:scale-95 transition-all duration-200" href="#">
        <span className="material-symbols-outlined text-[20px]" data-icon="home" data-weight="fill" style={{"fontVariationSettings": "'FILL' 1"}}>
          home
        </span>
        <span className="font-label-sm text-label-sm mt-0.5">
          Accueil
        </span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant dark:text-surface-variant px-4 py-1.5 rounded-full hover:bg-surface-container dark:hover:bg-surface-container-high hover:text-on-surface dark:hover:text-inverse-on-surface active:scale-95 transition-all duration-200" href="#">
        <span className="material-symbols-outlined text-[20px]" data-icon="calendar_today">
          calendar_today
        </span>
        <span className="font-label-sm text-label-sm mt-0.5">
          Planning
        </span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant dark:text-surface-variant px-4 py-1.5 rounded-full hover:bg-surface-container dark:hover:bg-surface-container-high hover:text-on-surface dark:hover:text-inverse-on-surface active:scale-95 transition-all duration-200" href="#">
        <span className="material-symbols-outlined text-[20px]" data-icon="grade">
          grade
        </span>
        <span className="font-label-sm text-label-sm mt-0.5">
          Notes
        </span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant dark:text-surface-variant px-4 py-1.5 rounded-full hover:bg-surface-container dark:hover:bg-surface-container-high hover:text-on-surface dark:hover:text-inverse-on-surface active:scale-95 transition-all duration-200" href="#">
        <span className="material-symbols-outlined text-[20px]" data-icon="assignment">
          assignment
        </span>
        <span className="font-label-sm text-label-sm mt-0.5">
          Examens
        </span>
      </a>
    </nav>
    </div>
  );
}
