/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_filtre_avanc_modale/code.html — ne pas éditer à la main. */
export default function FiltreAvancModalePage() {
  return (
    <div className="stitch-page min-h-screen">
    <div aria-hidden="true" className="relative min-h-screen w-full flex pointer-events-none">
      <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-10 bg-surface">
        <div className="flex flex-col items-center gap-6">
          <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm">
            {"U"}
          </div>
          <nav className="flex flex-col items-center gap-4 mt-4">
            <a className="p-3 rounded-full text-on-surface-variant hover:bg-surface-container-low transition-all duration-200" href="#" title="Tableau de bord">
              <span className="material-symbols-outlined">
                dashboard
              </span>
            </a>
            <a className="p-3 rounded-full bg-surface-container-lowest text-primary font-bold shadow-sm transition-all duration-200" href="#" title="Étudiants">
              <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
                school
              </span>
            </a>
            <a className="p-3 rounded-full text-on-surface-variant hover:bg-surface-container-low transition-all duration-200" href="#" title="Emploi du temps">
              <span className="material-symbols-outlined">
                calendar_month
              </span>
            </a>
            <a className="p-3 rounded-full text-on-surface-variant hover:bg-surface-container-low transition-all duration-200" href="#" title="Notes & Examens">
              <span className="material-symbols-outlined">
                grading
              </span>
            </a>
          </nav>
        </div>
        <div className="flex flex-col items-center gap-4">
          <a className="p-3 rounded-full text-on-surface-variant hover:bg-surface-container-low transition-all duration-200" href="#" title="Paramètres">
            <span className="material-symbols-outlined">
              settings
            </span>
          </a>
          <a className="p-3 rounded-full text-on-surface-variant hover:bg-surface-container-low transition-all duration-200" href="#" title="Déconnexion">
            <span className="material-symbols-outlined">
              logout
            </span>
          </a>
        </div>
      </aside>
      <div className="flex-1 md:ml-20 flex flex-col min-h-screen">
        <header className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto bg-surface">
          <div className="flex items-center gap-6">
            <span className="font-headline-sm text-headline-sm text-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center bg-surface-container-lowest px-4 py-2 rounded-full w-72 shadow-sm">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2">
                search
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                Rechercher un étudiant...
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2.5 rounded-full bg-surface-container-lowest text-on-surface-variant">
              <span className="material-symbols-outlined">
                notifications
              </span>
            </button>
            <button className="p-2.5 rounded-full bg-surface-container-lowest text-on-surface-variant">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover ml-1" data-alt="Portrait éditorial moderne d'un doyen d'université souriant dans un bureau lumineux aux tons blancs et noirs minimalistes, éclairage naturel doux, style Campus Moderne." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcQ9pleyD3JPmg6JFrvDsEb6Yz_INinD4Hgn7Y0WPc6TLSj5EAlirebnpBwzel4qgD0z8b9E_Y-4cL8YTHu1R5AKBrlAt2iJgykUptYRfQFMxtF-qvk3c0QwBCEIAi7NSooVXOiMe20GRUZ3H_HE1dQzCWuKJxDC_iXU0CK04l7nXtNrecSlL9ld11av6DEXPdI0On1vmB3YwKYSoRY0rErGl4TaO3pcS4EKavmnY" />
          </div>
        </header>
        <main className="max-w-7xl w-full mx-auto px-8 py-6 grid grid-cols-12 gap-6">
          <div className="col-span-12 flex items-center justify-between">
            <div>
              <h1 className="font-headline-lg text-headline-lg text-on-surface">
                Étudiants & Inscriptions
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant mt-1">
                Année universitaire 2024–2025 · 1 428 dossiers actifs
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-5 py-2.5 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg flex items-center gap-2 shadow-sm">
                <span className="material-symbols-outlined text-[18px]">
                  tune
                </span>
                {"Filtres avancés"}
              </span>
              <span className="px-5 py-2.5 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg">
                {"+ Nouvelle inscription"}
              </span>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-4 bg-primary-container text-on-primary rounded-lg p-6 flex flex-col justify-between min-h-[200px]">
            <div className="flex justify-between items-start">
              <span className="px-3 py-1 rounded-full bg-tertiary-container text-tertiary-fixed-dim font-label-sm text-label-sm">
                Promotion 2024–2025
              </span>
              <span className="material-symbols-outlined text-tertiary-fixed-dim">
                trending_up
              </span>
            </div>
            <div>
              <p className="font-headline-lg text-headline-lg">
                92,4 %
              </p>
              <p className="font-body-md text-body-md text-on-primary-container">
                Taux d'assiduité moyen
              </p>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-4 bg-secondary-container text-on-secondary-fixed rounded-lg p-6 flex flex-col justify-between min-h-[200px]">
            <div className="flex justify-between items-start">
              <span className="px-3 py-1 rounded-full bg-surface-container-lowest/80 text-on-secondary-fixed font-label-sm text-label-sm">
                À valider
              </span>
              <span className="material-symbols-outlined">
                pending_actions
              </span>
            </div>
            <div>
              <p className="font-headline-lg text-headline-lg">
                38
              </p>
              <p className="font-body-md text-body-md">
                Inscriptions en attente
              </p>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-4 bg-surface-container-lowest rounded-lg p-6 flex flex-col justify-between min-h-[200px] shadow-sm">
            <div className="flex justify-between items-start">
              <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                Bourses & Aides
              </span>
              <span className="material-symbols-outlined text-on-surface-variant">
                verified
              </span>
            </div>
            <div>
              <p className="font-headline-lg text-headline-lg text-on-surface">
                412
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Dossiers boursiers confirmés
              </p>
            </div>
          </div>
          <div className="col-span-12 bg-surface-container-lowest rounded-lg p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Liste des étudiants
              </h2>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                24 résultats affichés
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-DEFAULT bg-surface-container-low flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center font-label-lg text-label-lg">
                  CL
                </div>
                <div>
                  <p className="font-title-md text-title-md text-on-surface">
                    Camille Laurent
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    M1 · Sciences & Ingénierie
                  </p>
                </div>
              </div>
              <div className="p-4 rounded-DEFAULT bg-surface-container-low flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center font-label-lg text-label-lg">
                  TM
                </div>
                <div>
                  <p className="font-title-md text-title-md text-on-surface">
                    Théo Moreau
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    L3 · Droit & Économie
                  </p>
                </div>
              </div>
              <div className="p-4 rounded-DEFAULT bg-surface-container-low flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center font-label-lg text-label-lg">
                  IB
                </div>
                <div>
                  <p className="font-title-md text-title-md text-on-surface">
                    Inès Benali
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    L2 · Lettres & Arts
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
    <div className="fixed inset-0 z-50 bg-primary-container/45 backdrop-blur-md flex items-center justify-center p-4 sm:p-6" id="modal-backdrop">
      <div aria-labelledby="modal-title" aria-modal="true" className="bg-surface-container-lowest w-full max-w-2xl rounded-lg shadow-[0_24px_60px_rgba(17,17,17,0.18)] overflow-hidden flex flex-col max-h-[942px] select-auto" role="dialog">
        <div className="px-6 sm:px-8 pt-6 sm:pt-7 pb-5 flex items-center justify-between bg-surface-container-lowest">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface">
              <span className="material-symbols-outlined text-[20px]">
                tune
              </span>
            </div>
            <div>
              <h2 className="font-headline-md text-headline-md text-on-surface" id="modal-title">
                Filtres avancés
              </h2>
            </div>
          </div>
          <button aria-label="Fermer la fenêtre" className="w-10 h-10 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-colors duration-200" id="close-modal-btn" type="button">
            <span className="material-symbols-outlined text-[22px]">
              close
            </span>
          </button>
        </div>
        <form className="px-6 sm:px-8 py-2 overflow-y-auto space-y-6" id="filters-form">
          <section className="space-y-2.5">
            <label className="block font-title-md text-title-md text-on-surface" htmlFor="faculty-select">
              {"1. Faculté / Département"}
            </label>
            <div className="relative">
              <select className="w-full appearance-none bg-surface-container-low hover:bg-surface-container text-on-surface font-body-md text-body-md rounded-DEFAULT px-4 py-3.5 pr-10 border border-outline-variant/40 focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors cursor-pointer" id="faculty-select" name="faculty">
                <option value="all">
                  Toutes les facultés
                </option>
                <option value="sciences">
                  Sciences & Ingénierie
                </option>
                <option value="droit">
                  Droit & Économie
                </option>
                <option value="lettres">
                  Lettres & Arts
                </option>
              </select>
              <span className="material-symbols-outlined pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                expand_more
              </span>
            </div>
          </section>
          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-title-md text-title-md text-on-surface">
                2. Niveau d'études
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Sélection multiple
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5" id="level-chips">
              <button className="chip-btn px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high transition-all duration-150" data-chip="level" data-value="L1" type="button">
                L1
              </button>
              <button className="chip-btn px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high transition-all duration-150" data-chip="level" data-value="L2" type="button">
                L2
              </button>
              <button aria-pressed="true" className="chip-btn active px-4 py-2 rounded-full font-label-lg text-label-lg bg-primary-container text-on-primary transition-all duration-150" data-chip="level" data-value="L3" type="button">
                L3
              </button>
              <button aria-pressed="true" className="chip-btn active px-4 py-2 rounded-full font-label-lg text-label-lg bg-primary-container text-on-primary transition-all duration-150" data-chip="level" data-value="M1" type="button">
                M1
              </button>
              <button className="chip-btn px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high transition-all duration-150" data-chip="level" data-value="M2" type="button">
                M2
              </button>
              <button className="chip-btn px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high transition-all duration-150" data-chip="level" data-value="Doctorat" type="button">
                Doctorat
              </button>
            </div>
          </section>
          <section className="space-y-2.5">
            <span className="block font-title-md text-title-md text-on-surface">
              3. Statut d'inscription
            </span>
            <div className="flex flex-wrap gap-2.5" id="status-chips">
              <button aria-pressed="true" className="chip-btn active px-4 py-2 rounded-full font-label-lg text-label-lg bg-secondary-container text-on-secondary-fixed flex items-center gap-1.5 transition-all duration-150" data-chip="status" data-value="Inscrit" type="button">
                <span className="w-2 h-2 rounded-full bg-on-secondary-fixed"></span>
                {"Inscrit"}
              </button>
              <button className="chip-btn px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high flex items-center gap-1.5 transition-all duration-150" data-chip="status" data-value="En attente" type="button">
                <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></span>
                {"En attente"}
              </button>
              <button className="chip-btn px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high flex items-center gap-1.5 transition-all duration-150" data-chip="status" data-value="Suspendu" type="button">
                <span className="w-2 h-2 rounded-full bg-error"></span>
                {"Suspendu"}
              </button>
              <button className="chip-btn px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high flex items-center gap-1.5 transition-all duration-150" data-chip="status" data-value="Diplômé" type="button">
                <span className="w-2 h-2 rounded-full bg-on-surface-variant"></span>
                {"Diplômé"}
              </button>
            </div>
          </section>
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
            <div className="space-y-2.5">
              <label className="block font-title-md text-title-md text-on-surface" htmlFor="academic-year">
                {"4. Année universitaire"}
              </label>
              <div className="relative">
                <select className="w-full appearance-none bg-surface-container-low hover:bg-surface-container text-on-surface font-body-md text-body-md rounded-DEFAULT px-4 py-3.5 pr-10 border border-outline-variant/40 focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-colors cursor-pointer" id="academic-year" name="year">
                  <option selected value="2024-2025">
                    2024–2025
                  </option>
                  <option value="2023-2024">
                    2023–2024
                  </option>
                  <option value="2022-2023">
                    2022–2023
                  </option>
                </select>
                <span className="material-symbols-outlined pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                  calendar_today
                </span>
              </div>
            </div>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="font-title-md text-title-md text-on-surface" htmlFor="attendance-slider">
                  {"Taux d'assiduité minimum"}
                </label>
                <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-lg text-label-lg" id="attendance-value">
                  80%
                </span>
              </div>
              <div className="bg-surface-container-low rounded-DEFAULT px-4 py-4 flex flex-col justify-center">
                <input className="campus-slider w-full bg-surface-container-highest" id="attendance-slider" max="100" min="0" step="5" style={{"background": "linear-gradient(to right, #1c1b1b 0%, #1c1b1b 80%, #e1e3e4 80%, #e1e3e4 100%)"}} type="range" value="80" />
                <div className="flex justify-between mt-2 font-label-sm text-label-sm text-on-surface-variant">
                  <span>
                    0%
                  </span>
                  <span>
                    50%
                  </span>
                  <span>
                    100%
                  </span>
                </div>
              </div>
            </div>
          </section>
        </form>
        <div className="px-6 sm:px-8 py-5 mt-4 bg-surface-container-low/70 flex flex-col sm:flex-row items-center justify-between gap-4">
          <button className="font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface underline underline-offset-4 transition-colors" id="reset-filters-btn" type="button">
            {"Réinitialiser les filtres"}
          </button>
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button className="px-5 py-3 rounded-full bg-surface-container-lowest hover:bg-surface-container text-on-surface font-label-lg text-label-lg transition-colors" id="cancel-modal-btn" type="button">
              {"Annuler"}
            </button>
            <button className="px-6 py-3 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg shadow-sm transition-all" id="apply-filters-btn" type="button">
              {"Appliquer les filtres (24 résultats)"}
            </button>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
