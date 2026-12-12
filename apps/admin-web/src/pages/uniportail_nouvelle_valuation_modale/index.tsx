/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_nouvelle_valuation_modale/code.html — ne pas éditer à la main. */
export default function NouvelleValuationModalePage() {
  return (
    <div className="stitch-page min-h-screen">
    <div aria-hidden="true" className="min-h-screen flex select-none pointer-events-none">
      <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 bg-surface">
        <div className="flex flex-col items-center gap-8">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary font-headline-sm text-headline-sm">
            {"U"}
          </div>
          <nav className="flex flex-col items-center gap-4">
            <div className="p-3 rounded-2xl text-on-surface-variant">
              <span className="material-symbols-outlined">
                dashboard
              </span>
            </div>
            <div className="p-3 rounded-2xl text-on-surface-variant">
              <span className="material-symbols-outlined">
                school
              </span>
            </div>
            <div className="p-3 rounded-2xl text-on-surface-variant">
              <span className="material-symbols-outlined">
                calendar_month
              </span>
            </div>
            <div className="p-3 rounded-2xl bg-surface-container-lowest text-primary font-bold shadow-sm">
              <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
                grading
              </span>
            </div>
          </nav>
        </div>
        <div className="flex flex-col items-center gap-4">
          <div className="p-3 rounded-2xl text-on-surface-variant">
            <span className="material-symbols-outlined">
              settings
            </span>
          </div>
          <div className="p-3 rounded-2xl text-on-surface-variant">
            <span className="material-symbols-outlined">
              logout
            </span>
          </div>
        </div>
      </aside>
      <div className="flex-1 md:pl-20 flex flex-col">
        <header className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto bg-surface">
          <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
            UniPortail
          </span>
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-on-surface-variant">
              notifications
            </span>
            <span className="material-symbols-outlined text-on-surface-variant">
              help_outline
            </span>
            <div className="w-9 h-9 rounded-full bg-surface-container-highest"></div>
          </div>
        </header>
        <main className="max-w-7xl w-full mx-auto px-8 py-6 grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-4 space-y-6">
            <div className="bg-primary-container rounded-3xl p-6 h-48"></div>
            <div className="bg-surface-container-lowest rounded-3xl p-6 h-64"></div>
          </div>
          <div className="col-span-12 lg:col-span-8 space-y-6">
            <div className="bg-secondary-container rounded-3xl p-6 h-36"></div>
            <div className="bg-surface-container-lowest rounded-3xl p-6 h-72"></div>
          </div>
        </main>
      </div>
    </div>
    <div className="fixed inset-0 z-50 bg-on-surface/35 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div aria-labelledby="modal-title" aria-modal="true" className="bg-surface-container-lowest w-full max-w-3xl rounded-3xl ambient-modal-shadow overflow-hidden my-auto" role="dialog">
        <div className="px-6 sm:px-8 pt-7 pb-5 flex items-start justify-between gap-4 bg-surface-container-lowest">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              <span>
                ADM-80 · Évaluations
              </span>
            </div>
            <h1 className="font-headline-md text-headline-md text-on-surface" id="modal-title">
              {"Nouvelle évaluation"}
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant">
              {"Planifiez une épreuve, configurez ses paramètres et notifiez automatiquement les étudiants concernés."}
            </p>
          </div>
          <button aria-label="Fermer la fenêtre" className="w-10 h-10 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-colors shrink-0" type="button">
            <span className="material-symbols-outlined">
              close
            </span>
          </button>
        </div>
        <form className="px-6 sm:px-8 pb-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-5 gap-y-5">
            <div className="md:col-span-7 space-y-1.5">
              <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="eval-title">
                {"Intitulé de l'évaluation"}
              </label>
              <input className="w-full rounded-xl bg-surface-container-lowest border border-outline-variant/50 px-4 py-2.5 font-body-md text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary transition-colors" id="eval-title" placeholder="Ex : Partiel Algorithmique avancée" type="text" value="Partiel Algorithmique avancée" />
            </div>
            <div className="md:col-span-5 space-y-1.5">
              <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="eval-subject">
                {"Matière / EC"}
              </label>
              <div className="relative">
                <select className="w-full appearance-none rounded-xl bg-surface-container-lowest border border-outline-variant/50 pl-4 pr-10 py-2.5 font-body-md text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary transition-colors" id="eval-subject">
                  <option selected>
                    INF301 — Algorithmique avancée
                  </option>
                  <option>
                    INF302 — Bases de données
                  </option>
                  <option>
                    INF304 — Architecture des réseaux
                  </option>
                  <option>
                    MAT301 — Probabilités & Statistiques
                  </option>
                </select>
                <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
                  expand_more
                </span>
              </div>
            </div>
            <div className="md:col-span-12 space-y-2">
              <span className="block font-label-lg text-label-lg text-on-surface">
                {"Type d'évaluation"}
              </span>
              <div className="flex flex-wrap gap-2.5" id="eval-type-group">
                <button className="eval-type-pill px-4 py-2 rounded-full font-label-lg text-label-lg bg-primary text-on-primary transition-all flex items-center gap-1.5" data-type="Partiel" type="button">
                  <span className="material-symbols-outlined text-[18px]" style={{"fontVariationSettings": "'FILL' 1"}}>
                    check_circle
                  </span>
                  <span>
                    Partiel
                  </span>
                </button>
                <button className="eval-type-pill px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all" data-type="Contrôle continu" type="button">
                  {"Contrôle continu"}
                </button>
                <button className="eval-type-pill px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all" data-type="TP" type="button">
                  {"TP"}
                </button>
                <button className="eval-type-pill px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all" data-type="Rattrapage" type="button">
                  {"Rattrapage"}
                </button>
              </div>
            </div>
            <div className="md:col-span-8 space-y-1.5">
              <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="eval-class">
                {"Formation & Classe"}
              </label>
              <div className="relative">
                <select className="w-full appearance-none rounded-xl bg-surface-container-lowest border border-outline-variant/50 pl-4 pr-10 py-2.5 font-body-md text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary transition-colors" id="eval-class">
                  <option selected>
                    Licence Informatique · L3 · Groupe A
                  </option>
                  <option>
                    Licence Informatique · L3 · Groupe B
                  </option>
                  <option>
                    Master Data Science · M1 · Promotion entière
                  </option>
                </select>
                <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
                  expand_more
                </span>
              </div>
            </div>
            <div className="md:col-span-4 space-y-1.5">
              <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="eval-semester">
                {"Semestre"}
              </label>
              <div className="relative">
                <select className="w-full appearance-none rounded-xl bg-surface-container-lowest border border-outline-variant/50 pl-4 pr-10 py-2.5 font-body-md text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary transition-colors" id="eval-semester">
                  <option selected>
                    Semestre 5
                  </option>
                  <option>
                    Semestre 6
                  </option>
                </select>
                <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
                  expand_more
                </span>
              </div>
            </div>
            <div className="md:col-span-3 space-y-1.5">
              <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="eval-date">
                {"Date"}
              </label>
              <div className="relative">
                <input className="w-full rounded-xl bg-surface-container-lowest border border-outline-variant/50 pl-4 pr-10 py-2.5 font-body-md text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary transition-colors" id="eval-date" type="text" value="14/05/2025" />
                <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                  calendar_today
                </span>
              </div>
            </div>
            <div className="md:col-span-3 space-y-1.5">
              <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="eval-time">
                {"Heure"}
              </label>
              <div className="relative">
                <input className="w-full rounded-xl bg-surface-container-lowest border border-outline-variant/50 pl-4 pr-10 py-2.5 font-body-md text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary transition-colors" id="eval-time" type="text" value="09:00" />
                <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                  schedule
                </span>
              </div>
            </div>
            <div className="md:col-span-3 space-y-1.5">
              <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="eval-duration">
                {"Durée"}
              </label>
              <div className="relative">
                <input className="w-full rounded-xl bg-surface-container-lowest border border-outline-variant/50 pl-4 pr-10 py-2.5 font-body-md text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary transition-colors" id="eval-duration" type="text" value="2h00" />
                <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                  timer
                </span>
              </div>
            </div>
            <div className="md:col-span-3 space-y-1.5">
              <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="eval-room">
                {"Salle"}
              </label>
              <div className="relative">
                <input className="w-full rounded-xl bg-surface-container-lowest border border-outline-variant/50 pl-4 pr-10 py-2.5 font-body-md text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary transition-colors" id="eval-room" type="text" value="Amphi A" />
                <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                  location_on
                </span>
              </div>
            </div>
            <div className="md:col-span-3 space-y-1.5">
              <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="eval-scale">
                {"Barème"}
              </label>
              <div className="relative">
                <input className="w-full rounded-xl bg-surface-container-lowest border border-outline-variant/50 pl-4 pr-12 py-2.5 font-body-md text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary transition-colors" id="eval-scale" type="number" value="20" />
                <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 font-label-sm text-label-sm text-on-surface-variant">
                  pts
                </span>
              </div>
            </div>
            <div className="md:col-span-3 space-y-1.5">
              <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="eval-coef">
                {"Coefficient"}
              </label>
              <input className="w-full rounded-xl bg-surface-container-lowest border border-outline-variant/50 px-4 py-2.5 font-body-md text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary transition-colors" id="eval-coef" type="number" value="3" />
            </div>
            <div className="md:col-span-6 space-y-1.5">
              <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="eval-teacher">
                {"Enseignant responsable"}
              </label>
              <div className="relative">
                <input className="w-full rounded-xl bg-surface-container-lowest border border-outline-variant/50 pl-10 pr-4 py-2.5 font-body-md text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary transition-colors" id="eval-teacher" type="text" value="Pr. Claire Moreau" />
                <span className="material-symbols-outlined pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                  person
                </span>
              </div>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed shrink-0">
                  <span className="material-symbols-outlined text-[20px]">
                    mail
                  </span>
                </div>
                <div>
                  <p className="font-label-lg text-label-lg text-on-surface">
                    Envoyer les convocations automatiquement
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Les étudiants recevront leur convocation par e-mail et notification.
                  </p>
                </div>
              </div>
              <button aria-checked="true" className="relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full bg-primary transition-colors duration-200 focus:outline-none" role="switch" type="button">
                <span className="translate-x-5 pointer-events-none inline-block h-6 w-6 transform rounded-full bg-surface-container-lowest shadow-sm transition duration-200 mt-0.5 ml-0.5"></span>
              </button>
            </div>
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant shrink-0">
                  <span className="material-symbols-outlined text-[20px]">
                    visibility_off
                  </span>
                </div>
                <div>
                  <p className="font-label-lg text-label-lg text-on-surface">
                    Anonymat des copies
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Générer des codes anonymes pour la correction des épreuves.
                  </p>
                </div>
              </div>
              <button aria-checked="false" className="relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full bg-surface-container-highest transition-colors duration-200 focus:outline-none" role="switch" type="button">
                <span className="translate-x-0 pointer-events-none inline-block h-6 w-6 transform rounded-full bg-surface-container-lowest shadow-sm transition duration-200 mt-0.5 ml-0.5"></span>
              </button>
            </div>
          </div>
          <div className="pt-2 flex flex-col-reverse sm:flex-row items-center justify-end gap-3">
            <button className="w-full sm:w-auto px-6 py-3 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg text-label-lg transition-colors" type="button">
              {"Annuler"}
            </button>
            <button className="w-full sm:w-auto px-6 py-3 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg transition-colors flex items-center justify-center gap-2" type="submit">
              <span className="material-symbols-outlined text-[20px]">
                event_available
              </span>
              <span>
                Planifier l'évaluation
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
    </div>
  );
}
