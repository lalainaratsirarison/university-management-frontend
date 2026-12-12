/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_r_initialisation_de_mot_de_passe_modale/code.html — ne pas éditer à la main. */
export default function RInitialisationDeMotDePasseModalePage() {
  return (
    <div className="stitch-page min-h-screen">
    <div aria-hidden="true" className="min-h-screen flex bg-surface select-none pointer-events-none">
      <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 bg-surface z-10">
        <div className="flex flex-col items-center gap-8">
          <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm">
            {"U"}
          </div>
          <nav className="flex flex-col items-center gap-6">
            <span className="p-3 rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined">
                dashboard
              </span>
            </span>
            <span className="p-3 rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined">
                school
              </span>
            </span>
            <span className="p-3 rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined">
                calendar_month
              </span>
            </span>
            <span className="p-3 rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined">
                grading
              </span>
            </span>
          </nav>
        </div>
        <div className="flex flex-col items-center gap-4">
          <span className="p-3 rounded-full bg-surface-container-lowest text-primary font-bold">
            <span className="material-symbols-outlined">
              settings
            </span>
          </span>
          <span className="p-3 rounded-full text-on-surface-variant">
            <span className="material-symbols-outlined">
              logout
            </span>
          </span>
        </div>
      </aside>
      <div className="flex-1 md:pl-20 flex flex-col">
        <header className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto bg-surface">
          <div className="flex items-center gap-4">
            <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
              UniPortail
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container-low px-3 py-1 rounded-full">
              Administration
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="p-2 text-on-surface-variant">
              <span className="material-symbols-outlined">
                notifications
              </span>
            </span>
            <span className="p-2 text-on-surface-variant">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </span>
            <div className="w-9 h-9 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-label-lg text-label-lg">
              CM
            </div>
          </div>
        </header>
        <main className="max-w-7xl w-full mx-auto px-8 py-6 grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-4 space-y-6">
            <div className="bg-surface-container-lowest rounded-lg p-6 shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-md text-headline-md">
                  CM
                </div>
                <div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    Claire Moreau
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Administrateur
                  </p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="h-10 bg-surface-container-low rounded"></div>
                <div className="h-10 bg-surface-container-low rounded"></div>
                <div className="h-10 bg-surface-container-low rounded"></div>
              </div>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-8 space-y-6">
            <div className="bg-primary-container text-on-primary rounded-lg p-8">
              <h3 className="font-headline-md text-headline-md mb-2">
                Sécurité & Accès
              </h3>
              <p className="font-body-md text-body-md text-on-primary-container">
                Gestion des identifiants, sessions actives et permissions.
              </p>
            </div>
            <div className="bg-surface-container-lowest rounded-lg p-6 h-64"></div>
          </div>
        </main>
      </div>
    </div>
    <div className="fixed inset-0 z-40 bg-primary-container/45 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
      <div aria-labelledby="modal-title" aria-modal="true" className="w-full max-w-lg bg-surface-container-lowest rounded-lg p-6 sm:p-8 shadow-2xl transition-all duration-200" role="dialog">
        <div className="flex items-start justify-between mb-5">
          <div className="w-12 h-12 rounded-full bg-surface-container-low text-primary flex items-center justify-center">
            <span className="material-symbols-outlined">
              lock_reset
            </span>
          </div>
          <button aria-label="Fermer la fenêtre" className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors" id="close-modal-btn" type="button">
            <span className="material-symbols-outlined">
              close
            </span>
          </button>
        </div>
        <div className="mb-6">
          <h1 className="font-headline-md text-headline-md text-on-surface mb-2" id="modal-title">
            {"Réinitialiser le mot de passe"}
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {"Un lien sécurisé à usage unique sera envoyé à l'utilisateur afin qu'il puisse définir un nouveau mot de passe."}
          </p>
        </div>
        <div className="bg-surface-container-low rounded p-4 mb-6 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-label-lg text-label-lg shrink-0">
            {"CM"}
          </div>
          <div className="min-w-0">
            <p className="font-title-md text-title-md text-on-surface truncate">
              {"Claire Moreau"}
            </p>
            <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
              {"Claire Moreau · claire.moreau@uniportail.fr · Administrateur"}
            </p>
          </div>
        </div>
        <form className="space-y-3 mb-8" id="reset-password-form">
          <label className="flex items-start gap-3 p-3.5 rounded bg-surface-container-lowest hover:bg-surface-container-low cursor-pointer transition-colors">
            <input checked className="mt-0.5 w-4 h-4 rounded text-primary border-outline-variant focus:ring-primary" name="send_email" type="checkbox" />
            <span className="font-body-md text-body-md text-on-surface">
              {"Envoyer un lien de réinitialisation par email"}
            </span>
          </label>
          <label className="flex items-start gap-3 p-3.5 rounded bg-surface-container-lowest hover:bg-surface-container-low cursor-pointer transition-colors">
            <input checked className="mt-0.5 w-4 h-4 rounded text-primary border-outline-variant focus:ring-primary" name="force_change" type="checkbox" />
            <span className="font-body-md text-body-md text-on-surface">
              {"Forcer le changement de mot de passe à la prochaine connexion"}
            </span>
          </label>
          <label className="flex items-start gap-3 p-3.5 rounded bg-surface-container-lowest hover:bg-surface-container-low cursor-pointer transition-colors">
            <input className="mt-0.5 w-4 h-4 rounded text-primary border-outline-variant focus:ring-primary" name="revoke_sessions" type="checkbox" />
            <span className="font-body-md text-body-md text-on-surface">
              {"Révoquer toutes les sessions actives"}
            </span>
          </label>
          <div className="hidden rounded bg-tertiary-fixed text-on-tertiary-fixed px-4 py-3 font-body-sm text-body-sm flex items-center gap-2" id="feedback-banner">
            <span className="material-symbols-outlined text-on-tertiary-fixed">
              check_circle
            </span>
            <span>
              Lien de réinitialisation envoyé à claire.moreau@uniportail.fr.
            </span>
          </div>
          <div className="flex items-center justify-end gap-3 pt-4">
            <button className="px-6 py-3 rounded-full bg-surface-container-low text-on-surface hover:bg-surface-container-high font-label-lg text-label-lg transition-all duration-200" id="cancel-btn" type="button">
              {"Annuler"}
            </button>
            <button className="px-6 py-3 rounded-full bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg transition-all duration-200 flex items-center gap-2" id="submit-btn" type="submit">
              <span>
                Envoyer le lien
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
    </div>
  );
}
