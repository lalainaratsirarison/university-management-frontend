/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_mobile_mon_emploi_du_temps_etu_02/code.html — ne pas éditer à la main. */
export default function MobileMonEmploiDuTempsEtu02Page() {
  return (
    <div className="stitch-page min-h-screen">
    <header className="sticky top-0 z-40 w-full bg-surface dark:bg-inverse-surface">
      <div className="flex justify-between items-center w-full px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img alt="Avatar de l'étudiant" className="w-10 h-10 rounded-full object-cover bg-surface-container" data-alt="A bright, modern editorial portrait of a young French female university student named Camille Dupont in her early twenties, smiling warmly with natural soft daylight. She wears a minimalist casual sweater against a clean, airy off-white studio background, matching a refined light-mode academic portal aesthetic with subtle warm coral and golden accents." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0EaDFtlO1qKdtgVE1lz3ark4YxArCd8iRz8AUXSvY_eYS-IzD7H51hXPMhlk1ma4zqveESFhKF61wpZ9qY36-pMd5Q0HgFZd0_xABh9A4JGQmRNsL7XOPx35XHkPx54UZjjdEK5nghqHgUF2csQsbejPaPqL8ILJuBOz9tGCbcu17hU6s7oDXmU_R6vw_NcDYxDGvuTC4sOXk8osNwCQqWyRp0kVbJjKKMA_sxTI" />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-secondary-container ring-2 ring-surface"></span>
          </div>
          <div className="flex flex-col">
            <span className="text-title-md font-title-md font-extrabold tracking-tight text-on-surface dark:text-inverse-on-surface">
              UniPortail
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              Camille Dupont • L3 Info
            </span>
          </div>
        </div>
        <button aria-label="Notifications" className="relative p-2 rounded-full bg-surface-container-lowest text-on-surface hover:bg-surface-container transition-all duration-200 active:scale-95 shadow-sm" type="button">
          <span className="material-symbols-outlined text-[22px]">
            notifications
          </span>
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-secondary-container"></span>
        </button>
      </div>
    </header>
    <main className="px-4 pt-3 space-y-6">
      <section className="space-y-3">
        <div className="flex items-end justify-between gap-2">
          <div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
              Mon emploi du temps
            </h1>
          </div>
        </div>
        <div className="flex items-center justify-between bg-surface-container-lowest rounded-full px-4 py-2.5 shadow-sm">
          <button aria-label="Semaine précédente" className="p-1 rounded-full text-on-surface-variant hover:bg-surface-container transition-colors" type="button">
            <span className="material-symbols-outlined text-[20px]">
              chevron_left
            </span>
          </button>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px] text-secondary">
              calendar_month
            </span>
            <span className="font-label-lg text-label-lg text-on-surface">
              Semaine 12 • Mars 2025
            </span>
          </div>
          <button aria-label="Semaine suivante" className="p-1 rounded-full text-on-surface-variant hover:bg-surface-container transition-colors" type="button">
            <span className="material-symbols-outlined text-[20px]">
              chevron_right
            </span>
          </button>
        </div>
      </section>
      <section aria-label="Sélection du jour">
        <div className="flex items-center justify-between gap-2 overflow-x-auto no-scrollbar py-1">
          <button className="flex-1 min-w-[60px] flex flex-col items-center justify-center py-3 px-2 rounded-DEFAULT bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container transition-all duration-200 active:scale-95" type="button">
            <span className="font-label-sm text-label-sm">
              Lun
            </span>
            <span className="font-headline-sm text-headline-sm mt-0.5">
              17
            </span>
          </button>
          <button className="flex-1 min-w-[60px] flex flex-col items-center justify-center py-3 px-2 rounded-DEFAULT bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container transition-all duration-200 active:scale-95" type="button">
            <span className="font-label-sm text-label-sm">
              Mar
            </span>
            <span className="font-headline-sm text-headline-sm mt-0.5">
              18
            </span>
          </button>
          <button className="flex-1 min-w-[60px] flex flex-col items-center justify-center py-3 px-2 rounded-DEFAULT bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container transition-all duration-200 active:scale-95" type="button">
            <span className="font-label-sm text-label-sm">
              Mer
            </span>
            <span className="font-headline-sm text-headline-sm mt-0.5">
              19
            </span>
          </button>
          <button aria-current="date" className="flex-1 min-w-[60px] flex flex-col items-center justify-center py-3 px-2 rounded-DEFAULT bg-primary text-on-primary shadow-sm transition-all duration-200 active:scale-95" type="button">
            <span className="font-label-sm text-label-sm text-inverse-primary">
              Jeu
            </span>
            <span className="font-headline-sm text-headline-sm mt-0.5">
              20
            </span>
          </button>
          <button className="flex-1 min-w-[60px] flex flex-col items-center justify-center py-3 px-2 rounded-DEFAULT bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container transition-all duration-200 active:scale-95" type="button">
            <span className="font-label-sm text-label-sm">
              Ven
            </span>
            <span className="font-headline-sm text-headline-sm mt-0.5">
              21
            </span>
          </button>
        </div>
      </section>
      <section aria-label="Cours du jour" className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <span className="font-label-lg text-label-lg text-on-surface-variant">
            Jeudi 20 mars • 3 cours
          </span>
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            6h00 de cours
          </span>
        </div>
        <article className="bg-surface-container-lowest rounded-lg p-5 shadow-sm transition-all duration-200 active:scale-[0.99]">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 text-on-surface-variant">
              <span className="material-symbols-outlined text-[18px]">
                schedule
              </span>
              <span className="font-label-lg text-label-lg text-on-surface">
                08h30 – 10h30
              </span>
            </div>
            <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
              TD
            </span>
          </div>
          <h2 className="font-headline-sm text-headline-sm text-on-surface mb-3">
            Architecture des Systèmes
          </h2>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-on-surface-variant">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[17px]">
                location_on
              </span>
              <span className="font-body-md text-body-md">
                Salle B-204
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[17px]">
                person
              </span>
              <span className="font-body-md text-body-md">
                Prof. Marc Laurent
              </span>
            </div>
          </div>
        </article>
        <article className="bg-secondary-container rounded-lg p-5 text-on-secondary-fixed shadow-sm transition-all duration-200 active:scale-[0.99]">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">
                schedule
              </span>
              <span className="font-label-lg text-label-lg">
                10h45 – 12h45
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-on-primary font-label-sm text-label-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary-fixed-dim animate-pulse"></span>
                {"En cours"}
              </span>
              <span className="px-3 py-1 rounded-full bg-surface-container-lowest text-on-secondary-fixed font-label-sm text-label-sm">
                CM
              </span>
            </div>
          </div>
          <h2 className="font-headline-sm text-headline-sm text-on-secondary-fixed mb-3">
            Algorithmique Avancée
          </h2>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-on-secondary-fixed-variant">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[17px]">
                location_on
              </span>
              <span className="font-body-md text-body-md font-medium">
                Amphi A
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[17px]">
                person
              </span>
              <span className="font-body-md text-body-md font-medium">
                Prof. Claire Moreau
              </span>
            </div>
          </div>
        </article>
        <article className="bg-surface-container-lowest rounded-lg p-5 shadow-sm transition-all duration-200 active:scale-[0.99]">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 text-on-surface-variant">
              <span className="material-symbols-outlined text-[18px]">
                schedule
              </span>
              <span className="font-label-lg text-label-lg text-on-surface">
                14h00 – 16h00
              </span>
            </div>
            <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
              TP
            </span>
          </div>
          <h2 className="font-headline-sm text-headline-sm text-on-surface mb-3">
            Bases de Données Relationnelles
          </h2>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-on-surface-variant">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[17px]">
                location_on
              </span>
              <span className="font-body-md text-body-md">
                Labo Info 2
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[17px]">
                person
              </span>
              <span className="font-body-md text-body-md">
                Prof. Jean-Luc Petit
              </span>
            </div>
          </div>
        </article>
      </section>
    </main>
    <nav aria-label="Navigation principale" className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 py-2 rounded-t-lg shadow-sm dark:shadow-none bg-surface-container-lowest dark:bg-inverse-surface">
      <a className="flex flex-col items-center justify-center text-on-surface-variant dark:text-surface-variant px-4 py-1.5 rounded-full hover:bg-surface-container dark:hover:bg-surface-container-high hover:text-on-surface dark:hover:text-inverse-on-surface transition-all duration-200 active:scale-95" href="#">
        <span className="material-symbols-outlined text-[22px]">
          home
        </span>
        <span className="text-label-sm font-label-sm mt-0.5">
          Accueil
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center justify-center bg-primary dark:bg-inverse-primary text-on-primary dark:text-on-primary-fixed rounded-full px-4 py-1.5 transition-all duration-200 active:scale-95" href="#">
        <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
          calendar_today
        </span>
        <span className="text-label-sm font-label-sm mt-0.5">
          Planning
        </span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant dark:text-surface-variant px-4 py-1.5 rounded-full hover:bg-surface-container dark:hover:bg-surface-container-high hover:text-on-surface dark:hover:text-inverse-on-surface transition-all duration-200 active:scale-95" href="#">
        <span className="material-symbols-outlined text-[22px]">
          grade
        </span>
        <span className="text-label-sm font-label-sm mt-0.5">
          Notes
        </span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant dark:text-surface-variant px-4 py-1.5 rounded-full hover:bg-surface-container dark:hover:bg-surface-container-high hover:text-on-surface dark:hover:text-inverse-on-surface transition-all duration-200 active:scale-95" href="#">
        <span className="material-symbols-outlined text-[22px]">
          assignment
        </span>
        <span className="text-label-sm font-label-sm mt-0.5">
          Examens
        </span>
      </a>
    </nav>
    </div>
  );
}
