/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_confirmation_d_importation_des_notes_modale/code.html — ne pas éditer à la main. */
export default function ConfirmationDImportationDesNotesModalePage() {
  return (
    <div className="stitch-page min-h-screen">
    <div aria-hidden="true" className="relative min-h-screen w-full filter blur-[3px] scale-[1.005] pointer-events-none select-none opacity-85">
      <aside className="bg-surface dark:bg-inverse-surface flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40">
        <div className="flex flex-col items-center gap-space-lg">
          <div className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm">
            {"U"}
          </div>
          <nav className="flex flex-col items-center gap-space-md mt-4">
            <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
              <span className="material-symbols-outlined">
                dashboard
              </span>
            </a>
            <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Étudiants">
              <span className="material-symbols-outlined">
                school
              </span>
            </a>
            <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Emploi du temps">
              <span className="material-symbols-outlined">
                calendar_month
              </span>
            </a>
            <a className="w-11 h-11 rounded-full flex items-center justify-center bg-surface-container-lowest text-primary dark:text-inverse-primary font-bold shadow-sm transition-all duration-200" href="#" title="Notes & Examens">
              <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
                grading
              </span>
            </a>
          </nav>
        </div>
        <div className="flex flex-col items-center gap-space-md">
          <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
            <span className="material-symbols-outlined">
              settings
            </span>
          </a>
          <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Déconnexion">
            <span className="material-symbols-outlined">
              logout
            </span>
          </a>
        </div>
      </aside>
      <div className="pl-20 min-h-screen flex flex-col">
        <header className="bg-surface dark:bg-inverse-surface flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-space-lg">
            <span className="font-headline-sm text-headline-sm font-extrabold tracking-tight text-on-surface dark:text-inverse-on-surface">
              UniPortail
            </span>
            <div className="hidden md:flex items-center gap-space-sm bg-surface-container-lowest rounded-full px-4 py-2 w-72">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                search
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                Rechercher un étudiant, un cours...
              </span>
            </div>
          </div>
          <div className="flex items-center gap-space-md">
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant">
              <span className="material-symbols-outlined">
                notifications
              </span>
            </button>
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <img className="w-10 h-10 rounded-full object-cover" data-alt="Portrait éditorial lumineux et moderne d'un doyen d'université en tenue académique contemporaine, éclairage naturel doux sur fond gris clair minimaliste, esthétique épurée et chaleureuse de campus moderne avec des tons neutres et une touche subtile de noir et de doré." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyjSj3RjjVIdVUKCaOqI9SzB3rq2tfpfdSf9wFUtdL4VyNjBz9iLv0EIVBnBMXpfi1ELsoTLNtA_qsI_cu8RTZUIzeTC3TBqy6pAHrmeHhwXVCsN7NDwHPecSJqyU_-4VOO4Ucpn1WXyM4lTj7lmg7V1eMd2ztyrUiyTKy9Bk6REv4vu9NdrrpmgK9ACQm6Sv_D_eOhurHUSgn599TTkPM4ejfY5MVHhxjLfwSjwQ" />
          </div>
        </header>
        <main className="max-w-7xl w-full mx-auto px-8 py-6 grid grid-cols-12 gap-gutter">
          <div className="col-span-12 flex items-center justify-between">
            <div>
              <h1 className="font-headline-lg text-headline-lg text-on-surface">
                Gestion des notes par classe
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant mt-1">
                L3 Info - Groupe A · Partiel S5 · Semestre 5
              </p>
            </div>
            <div className="flex items-center gap-space-md">
              <div className="px-5 py-2.5 rounded-full bg-surface-container-lowest font-label-lg text-label-lg text-on-surface">
                Importer un fichier
              </div>
              <div className="px-5 py-2.5 rounded-full bg-primary font-label-lg text-label-lg text-on-primary">
                Valider & enregistrer
              </div>
            </div>
          </div>
          <div className="col-span-4 bg-primary text-on-primary rounded-3xl p-6 flex flex-col justify-between h-44">
            <span className="font-label-sm text-label-sm text-tertiary-fixed-dim">
              Moyenne de la promotion
            </span>
            <div className="font-headline-lg text-headline-lg">
              13,82 / 20
            </div>
            <span className="font-body-sm text-body-sm text-primary-fixed-dim">
              32 étudiants inscrits · 5 matières
            </span>
          </div>
          <div className="col-span-4 bg-secondary-container text-on-secondary-container rounded-3xl p-6 flex flex-col justify-between h-44">
            <span className="font-label-sm text-label-sm">
              Statut du relevé
            </span>
            <div className="font-headline-md text-headline-md text-on-primary">
              Brouillon
            </div>
            <span className="font-body-sm text-body-sm text-on-primary">
              En attente de validation finale
            </span>
          </div>
          <div className="col-span-4 bg-surface-container-lowest rounded-3xl p-6 flex flex-col justify-between h-44">
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              Taux de réussite
            </span>
            <div className="font-headline-md text-headline-md text-on-surface">
              87,5 %
            </div>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              28 étudiants au-dessus de 10/20
            </span>
          </div>
          <div className="col-span-12 bg-surface-container-lowest rounded-3xl p-6 h-80">
            <div className="flex items-center justify-between mb-4">
              <span className="font-title-md text-title-md text-on-surface">
                Tableau des notes
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                160 notes saisies
              </span>
            </div>
            <div className="space-y-3">
              <div className="h-10 bg-surface-container-low rounded-xl"></div>
              <div className="h-10 bg-surface-container-low rounded-xl"></div>
              <div className="h-10 bg-surface-container-low rounded-xl"></div>
              <div className="h-10 bg-surface-container-low rounded-xl"></div>
            </div>
          </div>
        </main>
      </div>
    </div>
    <div aria-labelledby="modal-title" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-primary/45 backdrop-blur-md" id="import-success-modal" role="dialog">
      <div className="bg-surface-container-lowest w-full max-w-xl rounded-3xl p-6 sm:p-8 shadow-[0_24px_60px_rgba(17,17,17,0.16)] relative transition-all duration-200">
        <div className="flex items-center justify-between mb-6">
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
            {"Notes & Examens"}
          </span>
          <button aria-label="Fermer la fenêtre" className="w-9 h-9 rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-container hover:text-on-surface flex items-center justify-center transition-all duration-200" type="button">
            <span className="material-symbols-outlined text-[20px]">
              close
            </span>
          </button>
        </div>
        <div className="flex flex-col items-start mb-6">
          <div className="w-14 h-14 rounded-full bg-tertiary-fixed flex items-center justify-center mb-4">
            <span className="material-symbols-outlined text-on-tertiary-fixed-variant text-[30px]" style={{"fontVariationSettings": "'FILL' 1"}}>
              check_circle
            </span>
          </div>
          <h2 className="font-headline-md text-headline-md text-on-surface" id="modal-title">
            {"Importation réussie"}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-2">
            {"Les notes du fichier"}
            <span className="font-label-lg text-label-lg text-on-surface">
              notes_L3Info_PartielS5.xlsx
            </span>
             ont été importées pour 
            <span className="font-label-lg text-label-lg text-on-surface">
              L3 Info - Groupe A
            </span>
            {"(Partiel S5 · Semestre 5)."}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
          <div className="bg-surface-container-low rounded-2xl p-4 flex flex-col justify-between">
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              Notes importées
            </span>
            <span className="font-headline-md text-headline-md text-on-surface mt-2">
              160
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              32 étudiants · 5 matières
            </span>
          </div>
          <div className="bg-surface-container-low rounded-2xl p-4 flex flex-col justify-between">
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              Cellules ignorées
            </span>
            <span className="font-headline-md text-headline-md text-on-surface mt-2">
              2
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant mt-1">
              cellules vides conservées
            </span>
          </div>
          <div className="bg-surface-container-low rounded-2xl p-4 flex flex-col justify-between">
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              Nouvelle moyenne
            </span>
            <span className="font-headline-md text-headline-md text-on-surface mt-2">
              13,82 / 20
            </span>
            <span className="font-body-sm text-body-sm text-on-tertiary-container mt-1">
              +0,17 pts
            </span>
          </div>
        </div>
        <div className="bg-tertiary-fixed/40 rounded-2xl p-4 flex items-start gap-3 mb-7">
          <span className="material-symbols-outlined text-on-tertiary-fixed-variant text-[20px] shrink-0 mt-0.5">
            info
          </span>
          <p className="font-body-sm text-body-sm text-on-tertiary-fixed">
            {"Les notes importées sont actuellement en mode brouillon. Cliquez sur « Valider & enregistrer » dans le tableau pour les verrouiller."}
          </p>
        </div>
        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3">
          <button className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface font-label-lg text-label-lg transition-all duration-200" type="button">
            <span className="material-symbols-outlined text-[18px]">
              download
            </span>
            <span>
              Télécharger le rapport
            </span>
          </button>
          <button className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg transition-all duration-200" type="button">
            {"Voir le tableau des notes"}
          </button>
        </div>
      </div>
    </div>
    </div>
  );
}
