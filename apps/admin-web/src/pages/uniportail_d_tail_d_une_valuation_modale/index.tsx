/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_d_tail_d_une_valuation_modale/code.html — ne pas éditer à la main. */
export default function DTailDUneValuationModalePage() {
  return (
    <div className="stitch-page min-h-screen">
    <div aria-hidden="true" className="min-h-screen w-full flex blur-sm scale-[1.01] pointer-events-none select-none opacity-80">
      <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
        <div className="flex flex-col items-center gap-8">
          <div className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm">
            {"U"}
          </div>
          <nav className="flex flex-col items-center gap-4">
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Tableau de bord">
              <span className="material-symbols-outlined">
                dashboard
              </span>
            </a>
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Étudiants">
              <span className="material-symbols-outlined">
                school
              </span>
            </a>
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Emploi du temps">
              <span className="material-symbols-outlined">
                calendar_month
              </span>
            </a>
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest text-primary dark:text-inverse-primary font-bold shadow-sm transition-all duration-200" href="#" title="Notes & Examens">
              <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
                grading
              </span>
            </a>
          </nav>
        </div>
        <div className="flex flex-col items-center gap-4">
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant" href="#" title="Paramètres">
            <span className="material-symbols-outlined">
              settings
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant" href="#" title="Déconnexion">
            <span className="material-symbols-outlined">
              logout
            </span>
          </a>
        </div>
      </aside>
      <div className="flex-1 md:pl-20 flex flex-col min-h-screen">
        <header className="bg-surface dark:bg-inverse-surface flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-6">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center gap-2 bg-surface-container-lowest px-4 py-2 rounded-full w-72">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                search
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                Rechercher une évaluation, un code...
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant">
              <span className="material-symbols-outlined">
                notifications
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </div>
            <img className="w-10 h-10 rounded-full object-cover" data-alt="Portrait éditorial lumineux d'un doyen d'université souriant dans un bureau moderne et minimaliste, lumière naturelle douce, palette neutre blanc et noir avec une touche de corail, style photographique contemporain et épuré." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2VBu9fEpx4zZcw0L9cVO09YUwfD2DFpV3nSeLBEldRZGB5-2g1wr3nQuXycZei-bX7wERx4LhtWwjIt7iNgR5CKjxxCFcyNGEP1CIFi04iVw37XKU2L-nD7uUCsUffZvXYhKGkvBszIpF66ZqwRBRo4L_pGoOehQj0SX8ad5ptZ1EWUInwAe064KrhM0cVMQPID5chgS4XcAhcVwBkQGsnuHFOStrCCICgh9P--g" />
          </div>
        </header>
        <main className="max-w-7xl w-full mx-auto px-8 py-6 grid grid-cols-12 gap-6">
          <div className="col-span-12 flex items-center justify-between">
            <div>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                ADM-80 · Administration
              </span>
              <h1 className="font-headline-lg text-headline-lg text-on-surface">
                Évaluations & examens
              </h1>
            </div>
            <div className="px-5 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg">
              {"+ Nouvelle évaluation"}
            </div>
          </div>
          <div className="col-span-12 lg:col-span-4 bg-primary text-on-primary rounded-lg p-6 space-y-4">
            <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
              Session Printemps
            </span>
            <h2 className="font-headline-md text-headline-md">
              24 examens programmés
            </h2>
            <p className="font-body-md text-body-md text-primary-fixed-dim">
              Suivi des copies, convocations et saisies de notes en cours.
            </p>
          </div>
          <div className="col-span-12 lg:col-span-8 grid grid-cols-2 gap-4">
            <div className="bg-surface-container-lowest rounded-lg p-6 space-y-2">
              <span className="font-label-sm text-label-sm text-on-secondary-container bg-secondary-fixed px-3 py-1 rounded-full">
                En correction
              </span>
              <h3 className="font-title-md text-title-md pt-2">
                Partiel Algorithmique avancée (INF301)
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                14 mai 2025 · Amphi A
              </p>
            </div>
            <div className="bg-surface-container-lowest rounded-lg p-6 space-y-2">
              <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container px-3 py-1 rounded-full">
                Publiée
              </span>
              <h3 className="font-title-md text-title-md pt-2">
                Bases de données relationnelles (INF204)
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                10 mai 2025 · Salle B12
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-primary/40 backdrop-blur-md" id="eval-modal-backdrop">
      <div aria-labelledby="modal-title" aria-modal="true" className="bg-surface-container-lowest rounded-lg shadow-2xl w-full max-w-3xl max-h-[942px] flex flex-col overflow-hidden" role="dialog">
        <div className="px-6 pt-6 pb-5 md:px-8 md:pt-8 md:pb-6 bg-surface-container-lowest flex items-start justify-between gap-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                {"ADM-80 · Détail de l'évaluation"}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                {"En correction"}
              </span>
            </div>
            <div>
              <h2 className="font-headline-md text-headline-md text-on-surface" id="modal-title">
                {"Partiel Algorithmique avancée (INF301)"}
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                {"Licence Informatique · L3 · Semestre 5 · Groupe A"}
              </p>
            </div>
          </div>
          <button aria-label="Fermer la fenêtre" className="w-10 h-10 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-colors duration-200 shrink-0" type="button">
            <span className="material-symbols-outlined">
              close
            </span>
          </button>
        </div>
        <div className="px-6 pb-6 md:px-8 md:pb-8 overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="bg-surface rounded-DEFAULT p-4 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-surface-container-lowest text-on-surface flex items-center justify-center shrink-0 shadow-sm">
                <span className="material-symbols-outlined text-[20px]">
                  calendar_today
                </span>
              </div>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Date & Horaire
                </p>
                <p className="font-title-md text-title-md text-on-surface mt-0.5">
                  14 mai 2025 · 09h00 – 11h00
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Durée : 2h00
                </p>
              </div>
            </div>
            <div className="bg-surface rounded-DEFAULT p-4 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-surface-container-lowest text-on-surface flex items-center justify-center shrink-0 shadow-sm">
                <span className="material-symbols-outlined text-[20px]">
                  location_on
                </span>
              </div>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Lieu / Salle
                </p>
                <p className="font-title-md text-title-md text-on-surface mt-0.5">
                  Amphi A
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Bât. Sciences · 240 places
                </p>
              </div>
            </div>
            <div className="bg-surface rounded-DEFAULT p-4 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-surface-container-lowest text-on-surface flex items-center justify-center shrink-0 shadow-sm">
                <span className="material-symbols-outlined text-[20px]">
                  person
                </span>
              </div>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Enseignant responsable
                </p>
                <p className="font-title-md text-title-md text-on-surface mt-0.5">
                  Pr. Claire Moreau
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Département Informatique
                </p>
              </div>
            </div>
            <div className="bg-surface rounded-DEFAULT p-4 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-surface-container-lowest text-on-surface flex items-center justify-center shrink-0 shadow-sm">
                <span className="material-symbols-outlined text-[20px]">
                  grade
                </span>
              </div>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Notation
                </p>
                <p className="font-title-md text-title-md text-on-surface mt-0.5">
                  Barème /20 · Coefficient 3
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Épreuve écrite sur table
                </p>
              </div>
            </div>
          </div>
          <section className="bg-surface rounded-DEFAULT p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-title-md text-title-md text-on-surface">
                Suivi de la correction & statistiques
              </h3>
              <span className="font-label-lg text-label-lg text-secondary">
                80 / 124 copies corrigées (65 %)
              </span>
            </div>
            <div className="w-full h-3 bg-surface-container-high rounded-full overflow-hidden">
              <div className="h-full bg-secondary-container rounded-full transition-all duration-500" style={{"width": "65%"}}></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="bg-surface-container-lowest rounded-2xl px-4 py-3 flex items-center justify-between sm:block">
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Moyenne provisoire
                </p>
                <p className="font-headline-sm text-headline-sm text-on-surface sm:mt-1">
                  13,42 
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    / 20
                  </span>
                </p>
              </div>
              <div className="bg-surface-container-lowest rounded-2xl px-4 py-3 flex items-center justify-between sm:block">
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Absents
                </p>
                <p className="font-headline-sm text-headline-sm text-on-surface sm:mt-1">
                  4 
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    étudiants
                  </span>
                </p>
              </div>
              <div className="bg-surface-container-lowest rounded-2xl px-4 py-3 flex items-center justify-between sm:block">
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Copies anonymisées
                </p>
                <div className="sm:mt-1.5">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary text-on-primary font-label-sm text-label-sm">
                    <span className="material-symbols-outlined text-[14px]">
                      check
                    </span>
                    {"Activé"}
                  </span>
                </div>
              </div>
            </div>
          </section>
          <section className="space-y-3">
            <h3 className="font-title-md text-title-md text-on-surface">
              Actions rapides & documents
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button className="group flex items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-surface hover:bg-surface-container-low text-on-surface transition-colors duration-200 text-left" type="button">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="material-symbols-outlined text-[20px] text-secondary shrink-0">
                    picture_as_pdf
                  </span>
                  <span className="font-label-lg text-label-lg truncate">
                    Télécharger le sujet (PDF)
                  </span>
                </div>
                <span className="material-symbols-outlined text-[18px] text-on-surface-variant group-hover:translate-y-0.5 transition-transform">
                  download
                </span>
              </button>
              <button className="group flex items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-surface hover:bg-surface-container-low text-on-surface transition-colors duration-200 text-left" type="button">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="material-symbols-outlined text-[20px] text-on-surface-variant shrink-0">
                    badge
                  </span>
                  <span className="font-label-lg text-label-lg truncate">
                    Télécharger les convocations
                  </span>
                </div>
                <span className="material-symbols-outlined text-[18px] text-on-surface-variant group-hover:translate-y-0.5 transition-transform">
                  download
                </span>
              </button>
              <button className="group flex items-center justify-between gap-2 px-4 py-3 rounded-2xl bg-surface hover:bg-surface-container-low text-on-surface transition-colors duration-200 text-left" type="button">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="material-symbols-outlined text-[20px] text-on-surface-variant shrink-0">
                    fact_check
                  </span>
                  <span className="font-label-lg text-label-lg truncate">
                    Feuille d'émargement
                  </span>
                </div>
                <span className="material-symbols-outlined text-[18px] text-on-surface-variant group-hover:translate-y-0.5 transition-transform">
                  download
                </span>
              </button>
            </div>
          </section>
        </div>
        <div className="px-6 py-4 md:px-8 md:py-5 bg-surface flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <button className="px-5 py-2.5 rounded-full bg-surface-container-lowest hover:bg-surface-container text-on-surface font-label-lg text-label-lg transition-colors duration-200 text-center" type="button">
            {"Fermer"}
          </button>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button className="px-5 py-2.5 rounded-full bg-surface-container-lowest hover:bg-surface-container text-on-surface font-label-lg text-label-lg transition-colors duration-200 text-center" type="button">
              {"Modifier l'évaluation"}
            </button>
            <button className="px-6 py-2.5 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg inline-flex items-center justify-center gap-2 transition-colors duration-200" type="button">
              <span className="material-symbols-outlined text-[18px]">
                edit_note
              </span>
              <span>
                Saisir / consulter les notes
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
