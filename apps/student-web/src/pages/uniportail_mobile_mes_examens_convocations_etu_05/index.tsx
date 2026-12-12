/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_mobile_mes_examens_convocations_etu_05/code.html — ne pas éditer à la main. */
export default function MobileMesExamensConvocationsEtu05Page() {
  return (
    <div className="stitch-page min-h-screen">
    <header className="sticky top-0 z-40 docked full-width bg-surface dark:bg-inverse-surface flex justify-between items-center w-full px-4 py-3">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full overflow-hidden bg-surface-container-high shrink-0">
          <img alt="Avatar de l'étudiant" className="w-full h-full object-cover" data-alt="A bright, modern editorial portrait of a young female university student in her early twenties, smiling warmly with a confident expression, wearing a minimalist casual sweater. The background is a soft, clean off-white studio tone matching a light-mode university portal aesthetic, with subtle warm coral and golden-yellow ambient rim lighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuClE9ffrFR-inNFXnLTI0S_alDudy_uONDi5HAZF6AE3BrMJufO--lGtAacyAT_iwsfaBlOdkjdls1-gDFpLvr51uB3Mg-D_WSFjP19A7W8bXa7k82Csn9O2YJSVrBAOXsduz8kvPAkcsXKLjSrXkmveTRU_u37CptzIeUvLvpD3Z2EzRnNWsxX35bcwxsgix2vrUWPTSCOB-JTZ3J98u26gyBLjWsxSkRFWYfRhdc" />
        </div>
        <span className="text-title-md font-title-md font-extrabold tracking-tight text-on-surface dark:text-inverse-on-surface">
          UniPortail
        </span>
      </div>
      <button aria-label="Notifications" className="relative w-10 h-10 rounded-full flex items-center justify-center text-on-surface dark:text-inverse-on-surface hover:bg-surface-container dark:hover:bg-surface-container-high active:scale-95 transition-all duration-200" type="button">
        <span className="material-symbols-outlined text-[22px]" data-icon="notifications">
          notifications
        </span>
        <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
      </button>
    </header>
    <main className="px-4 pt-2 space-y-5 max-w-md mx-auto">
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
            {"Camille Dupont • L3 Informatique"}
          </span>
        </div>
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
          {"Mes examens & Convocations"}
        </h1>
        <button className="w-full flex items-center justify-center gap-2 bg-primary text-on-primary rounded-full px-5 py-3 font-label-lg text-label-lg active:scale-98 transition-all duration-200" type="button">
          <span className="material-symbols-outlined text-[18px]" data-icon="download">
            download
          </span>
          <span>
            Tout télécharger (PDF)
          </span>
        </button>
      </section>
      <section className="bg-secondary-container rounded-lg p-5 text-on-secondary-fixed relative overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-lowest/90 text-on-secondary-fixed font-label-sm text-label-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
            {"Prochain examen"}
          </span>
          <span className="material-symbols-outlined text-[22px] text-on-secondary-fixed/80" data-icon="event_upcoming">
            event_upcoming
          </span>
        </div>
        <p className="font-label-lg text-label-lg text-on-secondary-fixed/85 mb-1">
          {"Jeu. 20 Mars • 09h00"}
        </p>
        <h2 className="font-headline-sm text-headline-sm text-on-secondary-fixed mb-3">
          {"Bases de Données Relationnelles (Amphi B)"}
        </h2>
        <div className="flex items-center justify-between pt-2">
          <span className="font-body-sm text-body-sm text-on-secondary-fixed/80">
            {"Rang C – Siège 14"}
          </span>
          <button className="inline-flex items-center gap-1.5 bg-tertiary-fixed-dim text-on-tertiary-fixed rounded-full px-4 py-2 font-label-sm text-label-sm font-semibold active:scale-95 transition-all duration-200" type="button">
            <span className="material-symbols-outlined text-[16px]" data-icon="badge">
              badge
            </span>
            <span>
              Convocation
            </span>
          </button>
        </div>
      </section>
      <section className="grid grid-cols-2 gap-3">
        <div className="bg-primary-container text-on-primary rounded-lg p-4 flex flex-col justify-between min-h-[104px]">
          <div className="flex items-center justify-between">
            <span className="font-headline-md text-headline-md text-tertiary-fixed-dim">
              4
            </span>
            <span className="material-symbols-outlined text-[20px] text-tertiary-fixed-dim" data-icon="calendar_clock">
              calendar_clock
            </span>
          </div>
          <p className="font-label-sm text-label-sm text-on-primary/90 mt-2">
            {"4 examens à venir"}
          </p>
        </div>
        <div className="bg-surface-container-lowest text-on-surface rounded-lg p-4 ambient-shadow flex flex-col justify-between min-h-[104px]">
          <div className="flex items-center justify-between">
            <span className="font-headline-md text-headline-md text-on-surface">
              4 / 4
            </span>
            <span className="material-symbols-outlined text-[20px] text-secondary" data-icon="verified">
              verified
            </span>
          </div>
          <p className="font-label-sm text-label-sm text-on-surface-variant mt-2">
            {"4 / 4 convocations prêtes"}
          </p>
        </div>
      </section>
      <section aria-label="Filtrer les examens" className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1" role="tablist">
        <button className="filter-pill px-4 py-2 rounded-full bg-primary text-on-primary font-label-lg text-label-lg shrink-0 transition-all duration-200" data-filter="all" type="button">
          {"Toutes (4)"}
        </button>
        <button className="filter-pill px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface-variant ambient-shadow font-label-lg text-label-lg shrink-0 transition-all duration-200" data-filter="upcoming" type="button">
          {"À venir"}
        </button>
        <button className="filter-pill px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface-variant ambient-shadow font-label-lg text-label-lg shrink-0 transition-all duration-200" data-filter="past" type="button">
          {"Passées"}
        </button>
      </section>
      <section className="space-y-3" id="exams-list">
        <article className="exam-card bg-surface-container-lowest rounded-lg p-4 ambient-shadow space-y-3" data-status="upcoming">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                {"Jeu. 20 Mars • 09h00–11h00"}
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                {"Bases de Données Relationnelles"}
              </h3>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-on-surface-variant font-body-sm text-body-sm">
            <span className="inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]" data-icon="location_on">
                location_on
              </span>
              {"Amphi B"}
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]" data-icon="chair">
                chair
              </span>
              {"Place : Rang C – Siège 14"}
            </span>
          </div>
          <div className="pt-1 flex justify-end">
            <button className="inline-flex items-center gap-1.5 bg-tertiary-fixed-dim text-on-tertiary-fixed rounded-full px-4 py-2 font-label-lg text-label-lg active:scale-95 transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-[18px]" data-icon="description">
                description
              </span>
              <span>
                Convocation
              </span>
            </button>
          </div>
        </article>
        <article className="exam-card bg-surface-container-lowest rounded-lg p-4 ambient-shadow space-y-3" data-status="upcoming">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                {"Ven. 21 Mars • 14h00–16h00"}
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                {"Algorithmique Avancée"}
              </h3>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-on-surface-variant font-body-sm text-body-sm">
            <span className="inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]" data-icon="location_on">
                location_on
              </span>
              {"Amphi A"}
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]" data-icon="chair">
                chair
              </span>
              {"Rang A – Siège 08"}
            </span>
          </div>
          <div className="pt-1 flex justify-end">
            <button className="inline-flex items-center gap-1.5 bg-primary text-on-primary rounded-full px-4 py-2 font-label-lg text-label-lg active:scale-95 transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-[18px]" data-icon="description">
                description
              </span>
              <span>
                Convocation
              </span>
            </button>
          </div>
        </article>
        <article className="exam-card bg-surface-container-lowest rounded-lg p-4 ambient-shadow space-y-3" data-status="upcoming">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                {"Lun. 24 Mars • 14h00–16h30"}
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                {"Réseaux & Protocoles"}
              </h3>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-on-surface-variant font-body-sm text-body-sm">
            <span className="inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]" data-icon="location_on">
                location_on
              </span>
              {"Salle C-102"}
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]" data-icon="chair">
                chair
              </span>
              {"Table 12"}
            </span>
          </div>
          <div className="pt-1 flex justify-end">
            <button className="inline-flex items-center gap-1.5 bg-primary text-on-primary rounded-full px-4 py-2 font-label-lg text-label-lg active:scale-95 transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-[18px]" data-icon="description">
                description
              </span>
              <span>
                Convocation
              </span>
            </button>
          </div>
        </article>
        <article className="exam-card bg-surface-container-lowest rounded-lg p-4 ambient-shadow space-y-3" data-status="upcoming">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                {"Mer. 26 Mars • 09h00–11h00"}
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                {"Systèmes d'Exploitation"}
              </h3>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-on-surface-variant font-body-sm text-body-sm">
            <span className="inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]" data-icon="location_on">
                location_on
              </span>
              {"Amphi C"}
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]" data-icon="chair">
                chair
              </span>
              {"Rang B – Siège 22"}
            </span>
          </div>
          <div className="pt-1 flex justify-end">
            <button className="inline-flex items-center gap-1.5 bg-primary text-on-primary rounded-full px-4 py-2 font-label-lg text-label-lg active:scale-95 transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-[18px]" data-icon="description">
                description
              </span>
              <span>
                Convocation
              </span>
            </button>
          </div>
        </article>
        <div className="hidden bg-surface-container-lowest rounded-lg p-6 ambient-shadow text-center space-y-2" id="empty-past">
          <span className="material-symbols-outlined text-[28px] text-on-surface-variant" data-icon="history">
            history
          </span>
          <p className="font-title-md text-title-md text-on-surface">
            Aucune épreuve passée
          </p>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Vos examens terminés apparaîtront ici.
          </p>
        </div>
      </section>
    </main>
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 hidden bg-primary-container text-on-primary px-4 py-2.5 rounded-full font-label-sm text-label-sm shadow-md whitespace-nowrap" id="toast"></div>
    <nav aria-label="Navigation principale" className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 py-2 bg-surface-container-lowest dark:bg-inverse-surface rounded-t-lg shadow-sm dark:shadow-none">
      <a className="flex flex-col items-center justify-center text-on-surface-variant dark:text-surface-variant px-4 py-1.5 rounded-full hover:bg-surface-container dark:hover:bg-surface-container-high hover:text-on-surface dark:hover:text-inverse-on-surface active:scale-98 transition-all duration-200" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="home">
          home
        </span>
        <span className="font-label-sm text-label-sm mt-0.5">
          Accueil
        </span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant dark:text-surface-variant px-4 py-1.5 rounded-full hover:bg-surface-container dark:hover:bg-surface-container-high hover:text-on-surface dark:hover:text-inverse-on-surface active:scale-98 transition-all duration-200" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="calendar_today">
          calendar_today
        </span>
        <span className="font-label-sm text-label-sm mt-0.5">
          Planning
        </span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant dark:text-surface-variant px-4 py-1.5 rounded-full hover:bg-surface-container dark:hover:bg-surface-container-high hover:text-on-surface dark:hover:text-inverse-on-surface active:scale-98 transition-all duration-200" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="grade">
          grade
        </span>
        <span className="font-label-sm text-label-sm mt-0.5">
          Notes
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center justify-center bg-primary dark:bg-inverse-primary text-on-primary dark:text-on-primary-fixed rounded-full px-4 py-1.5 active:scale-98 transition-all duration-200" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="assignment" data-weight="fill" style={{"fontVariationSettings": "'FILL' 1"}}>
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
