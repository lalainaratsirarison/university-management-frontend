/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_saisir_ou_modifier_des_notes_modale/code.html — ne pas éditer à la main. */
export default function SaisirOuModifierDesNotesModalePage() {
  return (
    <div className="stitch-page min-h-screen">
    <div aria-hidden="true" className="min-h-screen flex bg-surface select-none">
      <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-10 bg-surface">
        <div className="flex flex-col items-center gap-8">
          <div className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm">
            {"U"}
          </div>
          <nav className="flex flex-col items-center gap-4">
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" data-icon="dashboard" href="#" title="Tableau de bord">
              <span className="material-symbols-outlined">
                dashboard
              </span>
            </a>
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" data-icon="school" href="#" title="Étudiants">
              <span className="material-symbols-outlined">
                school
              </span>
            </a>
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" data-icon="calendar_month" href="#" title="Emploi du temps">
              <span className="material-symbols-outlined">
                calendar_month
              </span>
            </a>
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest text-primary font-bold ambient-shadow transition-all duration-200" data-icon="grading" href="#" title="Notes & Examens">
              <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
                grading
              </span>
            </a>
          </nav>
        </div>
        <div className="flex flex-col items-center gap-4">
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" data-icon="settings" href="#" title="Paramètres">
            <span className="material-symbols-outlined">
              settings
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" data-icon="logout" href="#" title="Déconnexion">
            <span className="material-symbols-outlined">
              logout
            </span>
          </a>
        </div>
      </aside>
      <div className="flex-1 md:pl-20 flex flex-col min-h-screen">
        <header className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto bg-surface">
          <div className="flex items-center gap-6">
            <span className="font-headline-sm text-headline-sm font-bold tracking-tight text-on-surface">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center gap-2 bg-surface-container-lowest px-4 py-2.5 rounded-full ambient-shadow w-72">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                search
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                Rechercher un étudiant, un module...
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant ambient-shadow" data-icon="notifications" type="button">
              <span className="material-symbols-outlined text-[20px]">
                notifications
              </span>
            </button>
            <button className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant ambient-shadow" data-icon="help_outline" type="button">
              <span className="material-symbols-outlined text-[20px]">
                help_outline
              </span>
            </button>
            <img className="w-10 h-10 rounded-full object-cover ml-2" data-alt="Portrait éditorial moderne d'un doyen d'université souriant, vêtu d'un blazer sobre sur fond clair minimaliste gris perle, éclairage naturel doux, esthétique épurée et contemporaine en harmonie avec une interface blanche et noire ponctuée d'accents corail et or." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-tPUXmJSHvYn4X_v0Y4pBTcjFTHJ4RyV7VmT7q4mD5pxOcXisjaM7o40NfR2gzmVYGbEvBM7fx0Yi3o5bHKEodWM6H7GcYLbYsaFO744w98hY3btxZcgoF98SvnPLmss15HaUC07RiuifN3yZrpzWhUWsHO1ToSexpdumNq4w5zE1ZqrufzBA6PRJ8lTWt4VicCqV0iLfaK-kWUKVYEcICzr4MGJU2oWRQd-d6Cg" />
          </div>
        </header>
        <main className="max-w-7xl w-full mx-auto px-8 py-6 grid grid-cols-12 gap-6">
          <div className="col-span-12 flex items-center justify-between">
            <div>
              <p className="font-label-sm text-label-sm text-on-surface-variant">
                Semestre 5 · Année universitaire 2024–2025
              </p>
              <h1 className="font-headline-lg text-headline-lg text-on-surface mt-1">
                Notes, Examens & Résultats
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg">
                Exporter le relevé
              </span>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-8 bg-primary-container text-on-primary rounded-3xl p-8 flex flex-col justify-between min-h-[200px]">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                Session en cours
              </span>
              <span className="font-body-sm text-body-sm text-on-primary-container">
                INFO-502
              </span>
            </div>
            <div className="mt-6">
              <h2 className="font-headline-md text-headline-md text-on-primary">
                Algorithmique avancée
              </h2>
              <p className="font-body-md text-body-md text-on-primary-container mt-1">
                42 copies corrigées sur 48 · Moyenne provisoire : 14,2 / 20
              </p>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-4 bg-secondary-container text-on-secondary rounded-3xl p-8 flex flex-col justify-between min-h-[200px]">
            <span className="font-label-sm text-label-sm text-on-secondary-container">
              Date limite de saisie
            </span>
            <div>
              <h2 className="font-headline-md text-headline-md text-on-secondary">
                18 Janvier
              </h2>
              <p className="font-body-md text-body-md text-on-secondary mt-1">
                Validation du jury de département
              </p>
            </div>
          </div>
          <div className="col-span-12 bg-surface-container-lowest rounded-3xl p-6 ambient-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Relevé des évaluations
              </h3>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                L3 Informatique
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-low">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-lg text-label-lg">
                    LM
                  </div>
                  <div>
                    <p className="font-title-md text-title-md text-on-surface">
                      Léa Moreau
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      #ETU-2024-089 · Examen final
                    </p>
                  </div>
                </div>
                <span className="font-headline-sm text-headline-sm text-on-surface">
                  16.5 / 20
                </span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-low">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-surface-container-highest text-on-surface flex items-center justify-center font-label-lg text-label-lg">
                    TD
                  </div>
                  <div>
                    <p className="font-title-md text-title-md text-on-surface">
                      Thomas Bernard
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      #ETU-2024-112 · Examen final
                    </p>
                  </div>
                </div>
                <span className="font-headline-sm text-headline-sm text-on-surface">
                  13.0 / 20
                </span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
    <div aria-labelledby="modal-title" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-on-background/45 backdrop-blur-md overflow-y-auto" id="grade-modal-backdrop" role="dialog">
      <div className="w-full max-w-xl bg-surface-container-lowest rounded-3xl modal-shadow p-6 sm:p-8 my-auto relative transition-all duration-200">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[24px]">
                edit_note
              </span>
            </div>
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface" id="modal-title">
                Saisir ou modifier des notes
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
                Évaluation du Semestre 5 — Algorithmique avancée
              </p>
            </div>
          </div>
          <button aria-label="Fermer la fenêtre" className="w-10 h-10 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-colors duration-150 shrink-0 font-headline-sm text-headline-sm leading-none" id="close-modal-btn" type="button">
            {"×"}
          </button>
        </div>
        <div className="mt-6 rounded-xl bg-surface-container-low px-4 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-lg text-label-lg shrink-0">
              {"LM"}
            </div>
            <p className="font-title-md text-title-md text-on-surface">
              {"Léa Moreau"}
              <span className="text-on-surface-variant font-body-md text-body-md">
                · L3 Informatique · #ETU-2024-089
              </span>
            </p>
          </div>
          <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-surface-container-lowest text-on-surface-variant font-label-sm text-label-sm">
            {"Inscrite"}
          </span>
        </div>
        <form className="mt-6 space-y-5" id="grade-form">
          <div>
            <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="exam-type">
              Type d'épreuve
            </label>
            <div className="relative">
              <select className="w-full rounded-xl bg-surface-container-lowest border border-outline-variant/40 px-4 py-3 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all appearance-none" id="exam-type" name="exam-type">
                <option selected value="Examen final">
                  Examen final
                </option>
                <option value="Contrôle continu">
                  Contrôle continu
                </option>
                <option value="Travaux pratiques">
                  Travaux pratiques
                </option>
                <option value="Soutenance orale">
                  Soutenance orale
                </option>
              </select>
              <span className="material-symbols-outlined text-on-surface-variant pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[20px]">
                expand_more
              </span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="grade-value">
                Note obtenue
              </label>
              <div className="relative flex items-center">
                <input className="w-full rounded-xl bg-surface-container-lowest border border-outline-variant/40 pl-4 pr-14 py-3 font-title-md text-title-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" id="grade-value" max="20" min="0" name="grade-value" step="0.25" type="number" value="16.5" />
                <span className="absolute right-4 font-label-lg text-label-lg text-on-surface-variant pointer-events-none">
                  / 20
                </span>
              </div>
            </div>
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="grade-coef">
                Coefficient
              </label>
              <input className="w-full rounded-xl bg-surface-container-lowest border border-outline-variant/40 px-4 py-3 font-title-md text-title-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" id="grade-coef" max="10" min="0.5" name="grade-coef" step="0.5" type="number" value="2.0" />
            </div>
          </div>
          <div>
            <span className="block font-label-lg text-label-lg text-on-surface mb-2">
              Statut
            </span>
            <div aria-label="Statut de l'évaluation" className="flex flex-wrap items-center gap-2.5" id="status-pills" role="radiogroup">
              <button aria-checked="true" className="status-pill px-4 py-2 rounded-full font-label-lg text-label-lg bg-primary text-on-primary transition-all duration-150" data-status="Validé" role="radio" type="button">
                {"Validé"}
              </button>
              <button aria-checked="false" className="status-pill px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all duration-150" data-status="Rattrapage" role="radio" type="button">
                {"Rattrapage"}
              </button>
              <button aria-checked="false" className="status-pill px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all duration-150" data-status="Absent" role="radio" type="button">
                {"Absent"}
              </button>
            </div>
          </div>
          <div>
            <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="teacher-comment">
              Appréciation / Commentaire de l'enseignant
            </label>
            <textarea className="w-full rounded-xl bg-surface-container-lowest border border-outline-variant/40 px-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none" id="teacher-comment" name="teacher-comment" rows={3}>
              Très bonne maîtrise des structures de données et analyse rigoureuse.
            </textarea>
          </div>
          <div className="pt-3 flex flex-col-reverse sm:flex-row items-center justify-end gap-3">
            <button className="w-full sm:w-auto px-6 py-3 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface font-label-lg text-label-lg transition-colors duration-150" id="cancel-modal-btn" type="button">
              {"Annuler"}
            </button>
            <button className="w-full sm:w-auto px-6 py-3 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg transition-colors duration-150" type="submit">
              {"Enregistrer la note"}
            </button>
          </div>
        </form>
      </div>
    </div>
    </div>
  );
}
