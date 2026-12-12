/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_confirmation_de_suppression_modale/code.html — ne pas éditer à la main. */
export default function ConfirmationDeSuppressionModalePage() {
  return (
    <div className="stitch-page min-h-screen">
    <div aria-hidden="true" className="min-h-screen flex bg-surface select-none pointer-events-none">
      <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-10 bg-surface dark:bg-inverse-surface">
        <div className="flex flex-col items-center gap-8">
          <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm">
            {"U"}
          </div>
          <nav className="flex flex-col items-center gap-6">
            <a className="p-3 rounded-full text-on-surface-variant dark:text-surface-variant transition-all duration-200 flex items-center justify-center" href="#" title="Tableau de bord">
              <span className="material-symbols-outlined">
                dashboard
              </span>
            </a>
            <a className="p-3 rounded-full bg-surface-container-lowest text-primary dark:text-inverse-primary font-bold shadow-sm transition-all duration-200 flex items-center justify-center" href="#" title="Étudiants">
              <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
                school
              </span>
            </a>
            <a className="p-3 rounded-full text-on-surface-variant dark:text-surface-variant transition-all duration-200 flex items-center justify-center" href="#" title="Emploi du temps">
              <span className="material-symbols-outlined">
                calendar_month
              </span>
            </a>
            <a className="p-3 rounded-full text-on-surface-variant dark:text-surface-variant transition-all duration-200 flex items-center justify-center" href="#" title="Notes & Examens">
              <span className="material-symbols-outlined">
                grading
              </span>
            </a>
          </nav>
        </div>
        <div className="flex flex-col items-center gap-4">
          <a className="p-3 rounded-full text-on-surface-variant dark:text-surface-variant transition-all duration-200 flex items-center justify-center" href="#" title="Paramètres">
            <span className="material-symbols-outlined">
              settings
            </span>
          </a>
          <a className="p-3 rounded-full text-on-surface-variant dark:text-surface-variant transition-all duration-200 flex items-center justify-center" href="#" title="Déconnexion">
            <span className="material-symbols-outlined">
              logout
            </span>
          </a>
        </div>
      </aside>
      <div className="flex-1 md:pl-20 flex flex-col min-h-screen">
        <header className="bg-surface dark:bg-inverse-surface w-full">
          <div className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
            <div className="flex items-center gap-6">
              <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
                UniPortail
              </span>
              <div className="hidden sm:flex items-center gap-2 bg-surface-container-lowest px-4 py-2 rounded-full w-72">
                <span className="material-symbols-outlined text-on-surface-variant text-lg">
                  search
                </span>
                <span className="font-body-md text-body-md text-on-surface-variant">
                  Rechercher un étudiant...
                </span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 rounded-full text-on-surface-variant">
                <span className="material-symbols-outlined">
                  notifications
                </span>
              </button>
              <button className="p-2 rounded-full text-on-surface-variant">
                <span className="material-symbols-outlined">
                  help_outline
                </span>
              </button>
              <img className="w-10 h-10 rounded-full object-cover" data-alt="Portrait éditorial minimaliste d'un doyen d'université souriant, vêtu d'une veste sombre élégante sur un fond blanc lumineux. Éclairage doux et naturel, esthétique moderne de campus universitaire épurée avec une palette de noirs profonds, blancs purs et touches subtiles." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDg7Tr5MJV1__ZV97D6vCSpHlggmlZMpyZHhXpjbQbK_Uw6YkrbG4QlzbA1q2deAFsCaqr27Fi0pkvRtmtmyIv0IxX7NMajmvLslJmc2cTv_SWLh4Eyx5XlNba8HpvX0ZUnKRysiL1DLRJ1J6Wc-mNlQhDdX2IuZhiQqZmvc7E47VS52LvFi2eQm_6GD-jaetLSb5mUxJH-PVlf2M3ARcLK92ZM5JJ0WKQmzqDxn9U" />
            </div>
          </div>
        </header>
        <main className="flex-1 px-8 py-6 max-w-7xl mx-auto w-full space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-label-sm text-label-sm text-on-surface-variant">
                Administration
              </p>
              <h1 className="font-headline-lg text-headline-lg text-on-surface">
                Gestion des comptes utilisateurs
              </h1>
            </div>
            <button className="bg-primary text-on-primary font-label-lg text-label-lg px-6 py-3 rounded-full flex items-center gap-2">
              <span className="material-symbols-outlined">
                person_add
              </span>
              <span>
                Nouvel utilisateur
              </span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-primary-container text-on-primary rounded-lg p-6 flex flex-col justify-between">
              <span className="font-label-sm text-label-sm text-tertiary-fixed-dim">
                Total actifs
              </span>
              <p className="font-headline-lg text-headline-lg mt-2">
                4 820
              </p>
              <p className="font-body-sm text-body-sm text-primary-fixed-dim mt-1">
                Comptes étudiants et enseignants
              </p>
            </div>
            <div className="bg-secondary-container text-on-secondary-container rounded-lg p-6 flex flex-col justify-between">
              <span className="font-label-sm text-label-sm">
                En attente
              </span>
              <p className="font-headline-lg text-headline-lg mt-2">
                34
              </p>
              <p className="font-body-sm text-body-sm mt-1">
                Validations d'inscription requises
              </p>
            </div>
            <div className="bg-surface-container-lowest text-on-surface rounded-lg p-6 flex flex-col justify-between">
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Dernière mise à jour
              </span>
              <p className="font-headline-md text-headline-md mt-2">
                Aujourd'hui
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                Synchronisation annuaire OK
              </p>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-6 space-y-4">
            <div className="flex items-center justify-between pb-2">
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Comptes récents
              </h2>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                3 affichés
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 rounded-DEFAULT bg-surface-container-low">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center font-label-lg text-label-lg">
                    LD
                  </div>
                  <div>
                    <p className="font-title-md text-title-md text-on-surface">
                      Lucas Dubois
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      lucas.dubois@etu.uniportail.fr
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-surface-container-lowest font-label-sm text-label-sm text-on-surface-variant">
                  Étudiant
                </span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-DEFAULT bg-surface-container-low">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center font-label-lg text-label-lg">
                    CM
                  </div>
                  <div>
                    <p className="font-title-md text-title-md text-on-surface">
                      Camille Moreau
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      camille.moreau@univ.uniportail.fr
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-surface-container-lowest font-label-sm text-label-sm text-on-surface-variant">
                  Enseignante
                </span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
    <div className="fixed inset-0 z-50 bg-primary/40 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
      <div aria-labelledby="modal-title" aria-modal="true" className="relative w-full max-w-md bg-surface-container-lowest rounded-xl p-6 sm:p-8 shadow-2xl" role="dialog">
        <button aria-label="Fermer" className="absolute top-5 right-5 w-10 h-10 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-all duration-200" type="button">
          <span className="material-symbols-outlined">
            close
          </span>
        </button>
        <div className="flex flex-col items-center text-center mt-2">
          <div className="w-16 h-16 rounded-full bg-error-container text-error flex items-center justify-center mb-5">
            <span className="material-symbols-outlined text-3xl" style={{"fontVariationSettings": "'FILL' 1"}}>
              delete_forever
            </span>
          </div>
          <h2 className="font-headline-md text-headline-md text-on-surface mb-3" id="modal-title">
            {"Confirmer la suppression"}
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant mb-6">
            {"Êtes-vous sûr de vouloir supprimer cet élément ? Cette action est irréversible et entraînera la suppression définitive des données associées."}
          </p>
          <div className="w-full bg-surface-container-low p-4 mb-8 flex items-center gap-3 text-left rounded-xl">
            <div className="w-10 h-10 rounded-full bg-surface-container-lowest text-on-surface flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-xl">
                person
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-label-sm text-label-sm text-on-surface-variant">
                Compte utilisateur
              </p>
              <p className="font-title-md text-title-md text-on-surface truncate">
                Lucas Dubois · lucas.dubois@etu.uniportail.fr
              </p>
            </div>
          </div>
          <div className="w-full text-left mb-6">
            <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2" htmlFor="confirm-name">
              Pour confirmer, saisissez « 
              <span className="font-bold text-on-surface">
                Lucas Dubois
              </span>
               » ci-dessous
            </label>
            <input className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md focus:outline-none focus:border-primary transition-all duration-200 rounded-xl" id="confirm-name" placeholder="Lucas Dubois" type="text" />
          </div>
          <div className="w-full flex flex-col-reverse sm:flex-row items-center gap-3">
            <button className="w-full sm:flex-1 py-3 px-6 rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface font-label-lg text-label-lg transition-all duration-200" type="button">
              {"Annuler"}
            </button>
            <button className="w-full sm:flex-1 py-3 px-6 rounded-full bg-error text-on-error font-label-lg text-label-lg transition-all duration-200 opacity-50 cursor-not-allowed" disabled type="button">
              Supprimer définitivement
            </button>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
