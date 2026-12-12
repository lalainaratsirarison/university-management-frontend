/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_importer_des_notes_modale/code.html — ne pas éditer à la main. */
export default function ImporterDesNotesModalePage() {
  return (
    <div className="stitch-page min-h-screen">
    <div className="relative h-screen w-full flex overflow-hidden">
      <aside className="bg-surface dark:bg-inverse-surface flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40">
        <div className="flex flex-col items-center gap-8">
          <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm">
            {"U"}
          </div>
          <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4">
            <a className="p-3 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 flex items-center justify-center" href="#" title="Tableau de bord">
              <span className="material-symbols-outlined">
                dashboard
              </span>
            </a>
            <a className="p-3 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 flex items-center justify-center" href="#" title="Étudiants">
              <span className="material-symbols-outlined">
                school
              </span>
            </a>
            <a className="p-3 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 flex items-center justify-center" href="#" title="Emploi du temps">
              <span className="material-symbols-outlined">
                calendar_month
              </span>
            </a>
            <a className="p-3 rounded-full bg-surface-container-lowest text-primary dark:text-inverse-primary font-bold shadow-sm transition-all duration-200 flex items-center justify-center" href="#" title="Notes & Examens">
              <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
                grading
              </span>
            </a>
          </nav>
        </div>
        <div className="flex flex-col items-center gap-4">
          <a className="p-3 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 flex items-center justify-center" href="#" title="Paramètres">
            <span className="material-symbols-outlined">
              settings
            </span>
          </a>
          <a className="p-3 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 flex items-center justify-center" href="#" title="Déconnexion">
            <span className="material-symbols-outlined">
              logout
            </span>
          </a>
        </div>
      </aside>
      <div className="flex-1 pl-20 flex flex-col h-screen overflow-hidden">
        <header className="bg-surface dark:bg-inverse-surface flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-6">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="hidden md:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 gap-2 w-72">
              <span className="material-symbols-outlined text-on-surface-variant text-lg">
                search
              </span>
              <input className="bg-transparent border-none focus:ring-0 p-0 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant w-full" placeholder="Rechercher un étudiant, une classe..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2.5 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 flex items-center justify-center" type="button">
              <span className="material-symbols-outlined">
                notifications
              </span>
            </button>
            <button className="p-2.5 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 flex items-center justify-center" type="button">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <img className="w-10 h-10 rounded-full object-cover ml-2" data-alt="Portrait éditorial moderne du Doyen de l'université dans un bureau lumineux et minimaliste, vêtu d'un blazer sombre sur une chemise blanche, lumière naturelle douce, esthétique épurée en tons neutres noir, blanc et gris clair." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQBdb5IQxtV4jGpbQgkwkFz9XtPDDG4LOlXbP9Xu8EG5Z0gkntq20qUf-onEbe7qPT075S8_1A4a0NWw_ajuAqzvYkg5xOcpFetvcvI8HFEEcJEkEUxG1COPYBj_8ILzFHsG8rfeg1yXaGcQDYikwLHXUf0mv7EAGUa9udYxP91r5Vvh5oUqckI3bmngnwuKEeL7xH3-5cAZTtDuKkM7jaHwwCF2Uwbb-X_vAp4Tk" />
          </div>
        </header>
        <main className="flex-1 px-8 py-6 max-w-7xl mx-auto w-full overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="font-headline-lg text-headline-lg text-on-surface">
                Gestion des notes par classe
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                L3 Info - Groupe A · Semestre 5 · 2024–2025
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-5 py-2.5 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg" type="button">
                Exporter
              </button>
              <button className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg flex items-center gap-2" type="button">
                <span className="material-symbols-outlined text-lg">
                  upload_file
                </span>
                {"Importer des notes"}
              </button>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-4 bg-primary-container text-on-primary rounded-lg p-6 flex flex-col justify-between h-52">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                  Partiel S5
                </span>
                <span className="material-symbols-outlined text-tertiary-fixed-dim">
                  analytics
                </span>
              </div>
              <div>
                <p className="font-headline-lg text-headline-lg">
                  14,2 / 20
                </p>
                <p className="font-body-md text-body-md text-on-primary-container">
                  Moyenne générale de la classe
                </p>
              </div>
            </div>
            <div className="col-span-4 bg-secondary-container text-on-secondary-container rounded-lg p-6 flex flex-col justify-between h-52">
              <div className="flex items-center justify-between">
                <span className="font-label-lg text-label-lg">
                  Taux de saisie
                </span>
                <span className="material-symbols-outlined">
                  check_circle
                </span>
              </div>
              <div>
                <p className="font-headline-lg text-headline-lg text-on-secondary-fixed">
                  32 / 32
                </p>
                <p className="font-body-md text-body-md text-on-secondary-fixed-variant">
                  Copies corrigées et validées
                </p>
              </div>
            </div>
            <div className="col-span-4 bg-surface-container-lowest rounded-lg p-6 flex flex-col justify-between h-52">
              <div className="flex items-center justify-between">
                <span className="font-label-lg text-label-lg text-on-surface">
                  Progression
                </span>
                <span className="material-symbols-outlined text-on-surface-variant">
                  trending_up
                </span>
              </div>
              <div>
                <p className="font-headline-lg text-headline-lg text-on-surface">
                  +1,4 pt
                </p>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Par rapport au Semestre 4
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
      <div className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-md flex items-center justify-center p-6" id="modal-backdrop">
        <div aria-labelledby="modal-title" aria-modal="true" className="bg-surface-container-lowest rounded-lg w-full max-w-2xl p-8 shadow-[0_24px_48px_rgba(17,17,17,0.12)] relative" role="dialog">
          <button aria-label="Fermer la fenêtre" className="absolute top-6 right-6 w-10 h-10 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-colors duration-200" id="close-modal-btn" type="button">
            <span className="material-symbols-outlined">
              close
            </span>
          </button>
          <div className="mb-6 pr-10">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm mb-3">
              {"Notes & Examens"}
            </span>
            <h2 className="font-headline-md text-headline-md text-on-surface" id="modal-title">
              {"Importer des notes"}
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1">
              {"Importez les notes d'une classe depuis un fichier CSV ou Excel (.xlsx)."}
            </p>
          </div>
          <form className="space-y-5" id="import-grades-form">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="classe-select">
                  {"Classe"}
                </label>
                <select className="w-full rounded-DEFAULT bg-surface-container-lowest border border-outline-variant/60 focus:border-primary focus:ring-1 focus:ring-primary px-4 py-2.5 font-body-md text-body-md text-on-surface" id="classe-select">
                  <option selected>
                    L3 Info - Groupe A
                  </option>
                  <option>
                    L3 Info - Groupe B
                  </option>
                  <option>
                    M1 Data Science
                  </option>
                  <option>
                    L2 Mathématiques
                  </option>
                </select>
              </div>
              <div>
                <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="semestre-select">
                  {"Semestre"}
                </label>
                <select className="w-full rounded-DEFAULT bg-surface-container-lowest border border-outline-variant/60 focus:border-primary focus:ring-1 focus:ring-primary px-4 py-2.5 font-body-md text-body-md text-on-surface" id="semestre-select">
                  <option selected>
                    Semestre 5 · 2024–2025
                  </option>
                  <option>
                    Semestre 6 · 2024–2025
                  </option>
                  <option>
                    Semestre 4 · 2023–2024
                  </option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="examen-select">
                  {"Examen / Contrôle"}
                </label>
                <select className="w-full rounded-DEFAULT bg-surface-container-lowest border border-outline-variant/60 focus:border-primary focus:ring-1 focus:ring-primary px-4 py-2.5 font-body-md text-body-md text-on-surface" id="examen-select">
                  <option selected>
                    Partiel S5
                  </option>
                  <option>
                    Contrôle continu 1
                  </option>
                  <option>
                    Contrôle continu 2
                  </option>
                  <option>
                    Session de rattrapage
                  </option>
                </select>
              </div>
              <div>
                <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="perimetre-select">
                  {"Périmètre"}
                </label>
                <select className="w-full rounded-DEFAULT bg-surface-container-lowest border border-outline-variant/60 focus:border-primary focus:ring-1 focus:ring-primary px-4 py-2.5 font-body-md text-body-md text-on-surface" id="perimetre-select">
                  <option selected>
                    Toutes les matières (multi-colonnes)
                  </option>
                  <option>
                    Matière spécifique
                  </option>
                </select>
              </div>
            </div>
            <div className="rounded-DEFAULT border-2 border-dashed border-outline-variant bg-surface-container-low/60 p-5 text-center transition-colors duration-200 hover:border-primary">
              <div className="w-11 h-11 rounded-full bg-surface-container-lowest mx-auto flex items-center justify-center mb-3 shadow-sm">
                <span className="material-symbols-outlined text-primary">
                  upload_file
                </span>
              </div>
              <p className="font-body-md text-body-md text-on-surface">
                {"Glissez-déposez votre fichier CSV ou Excel ici, ou"}
                <button className="font-label-lg text-label-lg text-primary underline underline-offset-4 hover:text-secondary" type="button">
                  parcourez
                </button>
              </p>
              <div className="mt-4 bg-surface-container-lowest rounded-DEFAULT px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-left">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-on-surface-variant text-xl">
                    description
                  </span>
                  <span className="font-label-lg text-label-lg text-on-surface">
                    notes_L3Info_PartielS5.xlsx (48 Ko)
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                  <span className="material-symbols-outlined text-sm" style={{"fontVariationSettings": "'FILL' 1"}}>
                    check_circle
                  </span>
                  {"Fichier valide · 32 étudiants détectés"}
                </span>
              </div>
              <div className="mt-3">
                <a className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant hover:text-primary underline underline-offset-4" href="#">
                  <span className="material-symbols-outlined text-base">
                    download
                  </span>
                  {"Télécharger le modèle CSV"}
                </a>
              </div>
            </div>
            <div className="bg-surface-container-low rounded-DEFAULT p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-body-md text-body-md text-on-surface">
                  Écraser les notes déjà saisies
                </span>
                <button aria-checked="false" className="toggle-switch relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full bg-outline-variant transition-colors duration-200 focus:outline-none" role="switch" type="button">
                  <span className="toggle-knob pointer-events-none inline-block h-5 w-5 transform rounded-full bg-surface-container-lowest shadow-sm transition duration-200 translate-x-0.5 translate-y-0.5"></span>
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-body-md text-body-md text-on-surface">
                  Ignorer les cellules vides
                </span>
                <button aria-checked="true" className="toggle-switch relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full bg-primary transition-colors duration-200 focus:outline-none" role="switch" type="button">
                  <span className="toggle-knob pointer-events-none inline-block h-5 w-5 transform rounded-full bg-surface-container-lowest shadow-sm transition duration-200 translate-x-5 translate-y-0.5"></span>
                </button>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button className="px-6 py-3 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface font-label-lg text-label-lg transition-colors duration-200" id="cancel-modal-btn" type="button">
                {"Annuler"}
              </button>
              <button className="px-6 py-3 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg transition-colors duration-200" type="submit">
                {"Lancer l'importation"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
    </div>
  );
}
