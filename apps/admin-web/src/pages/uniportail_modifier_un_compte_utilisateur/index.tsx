/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_modifier_un_compte_utilisateur/code.html — ne pas éditer à la main. */
export default function ModifierUnCompteUtilisateurPage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="bg-surface dark:bg-inverse-surface flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40">
      <div className="flex flex-col items-center gap-space-lg">
        <a aria-label="UniPortail" className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight" href="#">
          {"U"}
        </a>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-space-md mt-4">
          <a className="text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 w-12 h-12 rounded-full flex items-center justify-center" data-icon="dashboard" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined">
              dashboard
            </span>
          </a>
          <a className="text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 w-12 h-12 rounded-full flex items-center justify-center" data-icon="school" href="#" title="Étudiants">
            <span className="material-symbols-outlined">
              school
            </span>
          </a>
          <a className="text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 w-12 h-12 rounded-full flex items-center justify-center" data-icon="calendar_month" href="#" title="Emploi du temps">
            <span className="material-symbols-outlined">
              calendar_month
            </span>
          </a>
          <a className="text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 w-12 h-12 rounded-full flex items-center justify-center" data-icon="grading" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined">
              grading
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-space-md">
        <a className="text-primary dark:text-inverse-primary font-bold bg-surface-container-lowest shadow-[0_8px_24px_rgba(17,17,17,0.06)] hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 w-12 h-12 rounded-full flex items-center justify-center" data-icon="settings" href="#" title="Paramètres">
          <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
            settings
          </span>
        </a>
        <a className="text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 w-12 h-12 rounded-full flex items-center justify-center" data-icon="logout" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="pl-20 min-h-screen flex flex-col">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-space-xl">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="relative hidden md:flex items-center">
              <span className="material-symbols-outlined text-on-surface-variant absolute left-3.5 text-[20px]" data-icon="search">
                search
              </span>
              <input className="bg-surface-container-lowest text-on-surface font-body-md text-body-md pl-10 pr-4 py-2.5 rounded-full w-72 border-0 ring-1 ring-outline-variant/40 focus:ring-2 focus:ring-primary transition-all duration-200 placeholder:text-on-surface-variant/70" placeholder="Rechercher un compte, un cours..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-space-md">
            <button aria-label="Notifications" className="text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 w-10 h-10 rounded-full flex items-center justify-center relative" type="button">
              <span className="material-symbols-outlined" data-icon="notifications">
                notifications
              </span>
              <span className="w-2 h-2 rounded-full bg-secondary-container absolute top-2.5 right-2.5"></span>
            </button>
            <button aria-label="Aide" className="text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 w-10 h-10 rounded-full flex items-center justify-center" type="button">
              <span className="material-symbols-outlined" data-icon="help_outline">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover ring-2 ring-surface-container-lowest shadow-sm" data-alt="Portrait éditorial lumineux d'un doyen d'université souriant en costume sombre sur fond gris clair minimaliste, éclairage doux de studio, esthétique moderne et raffinée avec des tons neutres et une touche chaleureuse." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTeZkSxEhTLGTG8iVC9SHxhlU-rnOy5tznpuoBJeEjGQrjyZZWKCDFOgk2lu42LvrfrrL-YgX-mwj-mvPVqeU82l4CStR-_D5ixD04czU1O_sJIdIO62DQEqPC1u9OzwPXDlMb0JEHTsclkAAvmuikiZwzKCjEARizOoINYY64-XpNJ-p4k6K0BAufLLDxaxfExo2cpcS-3dPQlU-q0l9KeKNht2ibI0iV585xtSs" />
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-8 pb-12 pt-2 flex-1">
        <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 font-label-sm text-label-sm text-on-surface-variant mb-6">
          <a className="hover:text-on-surface transition-colors" href="#">
            Administration
          </a>
          <span className="material-symbols-outlined text-[16px]" data-icon="chevron_right">
            chevron_right
          </span>
          <a className="hover:text-on-surface transition-colors" href="#">
            Comptes utilisateurs
          </a>
          <span className="material-symbols-outlined text-[16px]" data-icon="chevron_right">
            chevron_right
          </span>
          <a className="hover:text-on-surface transition-colors" href="#">
            Claire Moreau
          </a>
          <span className="material-symbols-outlined text-[16px]" data-icon="chevron_right">
            chevron_right
          </span>
          <span className="text-on-surface font-semibold">
            Modifier
          </span>
        </nav>
        <section className="bg-surface-container-lowest rounded-lg p-8 shadow-[0_8px_24px_rgba(17,17,17,0.04)] mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-center gap-5">
              <img alt="Avatar de Claire Moreau" className="w-20 h-20 rounded-full object-cover ring-4 ring-surface" data-alt="Portrait professionnel lumineux de Claire Moreau, administratrice universitaire souriante aux cheveux châtains, portant un blazer moderne sur un fond clair épuré #F8F9FA, éclairage naturel doux, style éditorial contemporain." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhcqtXyFE-zpgecB9LTKUpRndqx68SSXOJkgC5b-BT_BRqfgjJE1HMubc9WLRl1tusXWqnISc0HUx4Yq6J6dUqB_Heu_3Kk3A-_7PHev_habTG0NBFK2dMkOW89GNUEp-UwPhEaB3i5_Ts5Ml2whmBclyvAFPHrpYwe0VHvAJ8Pu5YlajjDRV0tE1-A-AlSCU9wZimAynWp-TQIAWbZg_vEHhJqrpxJ78dWORJEHk" />
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="font-headline-md text-headline-md text-on-surface">
                    Claire Moreau
                  </h1>
                  <span className="px-3.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                    Administrateur
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                  claire.moreau@uniportail.fr · Direction des Systèmes d'Information
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 bg-surface p-1.5 rounded-full">
              <a className="px-4 py-2 rounded-full font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all duration-200" href="#">
                Informations générales
              </a>
              <a className="px-4 py-2 rounded-full font-label-lg text-label-lg bg-primary text-on-primary transition-all duration-200" href="#">
                Modifier les détails
              </a>
              <a className="px-4 py-2 rounded-full font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all duration-200" href="#">
                Sécurité & 2FA
              </a>
              <a className="px-4 py-2 rounded-full font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all duration-200" href="#">
                Journal d'activité
              </a>
            </div>
          </div>
        </section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          <div className="lg:col-span-4 flex flex-col gap-gutter">
            <div className="bg-primary-container text-on-primary rounded-lg p-7 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-inverse-surface text-inverse-on-surface font-label-sm text-label-sm">
                    Compte vérifié
                  </span>
                  <span className="material-symbols-outlined text-tertiary-fixed-dim" data-icon="verified_user">
                    verified_user
                  </span>
                </div>
                <h2 className="font-headline-sm text-headline-sm text-on-primary">
                  Profil d'administration
                </h2>
                <p className="font-body-md text-body-md text-primary-fixed-dim mt-2">
                  {"Ce compte dispose des privilèges d'administration complète sur les modules académiques et la gestion des utilisateurs."}
                </p>
              </div>
              <div className="pt-4 border-t border-inverse-surface flex flex-col gap-3">
                <div className="flex items-center justify-between font-body-sm text-body-sm">
                  <span className="text-primary-fixed-dim">
                    Dernière connexion
                  </span>
                  <span className="text-on-primary font-medium">
                    Aujourd'hui, 09:42
                  </span>
                </div>
                <div className="flex items-center justify-between font-body-sm text-body-sm">
                  <span className="text-primary-fixed-dim">
                    Identifiant interne
                  </span>
                  <span className="text-on-primary font-medium">
                    ADM-2024-089
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-secondary-container text-on-secondary-container rounded-lg p-7">
              <div className="flex items-center gap-3 mb-3">
                <span className="material-symbols-outlined text-on-secondary-container" data-icon="info">
                  info
                </span>
                <h3 className="font-title-md text-title-md text-on-secondary-container">
                  Audit de sécurité
                </h3>
              </div>
              <p className="font-body-md text-body-md text-on-secondary-fixed">
                {"Toute modification du rôle ou du statut de ce compte génère automatiquement une entrée dans le journal d'activité."}
              </p>
            </div>
          </div>
          <form className="lg:col-span-8 bg-surface-container-lowest rounded-lg p-8 shadow-[0_8px_24px_rgba(17,17,17,0.04)] flex flex-col gap-8" id="editUserForm">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-full bg-surface flex items-center justify-center text-on-surface">
                  <span className="material-symbols-outlined text-[20px]" data-icon="person">
                    person
                  </span>
                </div>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Identité & Coordonnées
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="firstName">
                    Prénom
                  </label>
                  <input className="w-full bg-surface-container-lowest text-on-surface font-body-md text-body-md px-4 py-3 rounded-DEFAULT border border-outline-variant/50 focus:outline-none focus:ring-2 focus:ring-primary transition-all" id="firstName" type="text" value="Claire" />
                </div>
                <div>
                  <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="lastName">
                    Nom
                  </label>
                  <input className="w-full bg-surface-container-lowest text-on-surface font-body-md text-body-md px-4 py-3 rounded-DEFAULT border border-outline-variant/50 focus:outline-none focus:ring-2 focus:ring-primary transition-all" id="lastName" type="text" value="Moreau" />
                </div>
                <div>
                  <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="email">
                    Email universitaire
                  </label>
                  <input className="w-full bg-surface-container-lowest text-on-surface font-body-md text-body-md px-4 py-3 rounded-DEFAULT border border-outline-variant/50 focus:outline-none focus:ring-2 focus:ring-primary transition-all" id="email" type="email" value="claire.moreau@uniportail.fr" />
                </div>
                <div>
                  <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="phone">
                    Téléphone
                  </label>
                  <input className="w-full bg-surface-container-lowest text-on-surface font-body-md text-body-md px-4 py-3 rounded-DEFAULT border border-outline-variant/50 focus:outline-none focus:ring-2 focus:ring-primary transition-all" id="phone" type="tel" value="+33 6 42 89 15 30" />
                </div>
              </div>
            </div>
            <div className="pt-6 border-t border-surface-container">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-full bg-surface flex items-center justify-center text-on-surface">
                  <span className="material-symbols-outlined text-[20px]" data-icon="badge">
                    badge
                  </span>
                </div>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Rôle & Affectation
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="role">
                    Rôle
                  </label>
                  <select className="w-full bg-surface-container-lowest text-on-surface font-body-md text-body-md px-4 py-3 rounded-DEFAULT border border-outline-variant/50 focus:outline-none focus:ring-2 focus:ring-primary transition-all" id="role">
                    <option selected value="admin">
                      Administrateur
                    </option>
                    <option value="teacher">
                      Enseignant
                    </option>
                    <option value="staff">
                      Personnel administratif
                    </option>
                    <option value="student">
                      Étudiant
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="department">
                    Département / Faculté
                  </label>
                  <select className="w-full bg-surface-container-lowest text-on-surface font-body-md text-body-md px-4 py-3 rounded-DEFAULT border border-outline-variant/50 focus:outline-none focus:ring-2 focus:ring-primary transition-all" id="department">
                    <option selected value="dsi">
                      Direction des Systèmes d'Information
                    </option>
                    <option value="sciences">
                      Faculté des Sciences
                    </option>
                    <option value="droit">
                      Faculté de Droit et Économie
                    </option>
                    <option value="lettres">
                      Faculté des Lettres
                    </option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <span className="block font-label-lg text-label-lg text-on-surface mb-2">
                    Statut du compte
                  </span>
                  <div className="inline-flex p-1.5 rounded-full bg-surface gap-1">
                    <button className="px-5 py-2 rounded-full font-label-lg text-label-lg bg-primary text-on-primary transition-all duration-200" id="statusActive" type="button">
                      Actif
                    </button>
                    <button className="px-5 py-2 rounded-full font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all duration-200" id="statusSuspended" type="button">
                      Suspendu
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="pt-6 border-t border-surface-container">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-full bg-surface flex items-center justify-center text-on-surface">
                  <span className="material-symbols-outlined text-[20px]" data-icon="shield">
                    shield
                  </span>
                </div>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Préférences & Sécurité
                </h2>
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between p-4 rounded-DEFAULT bg-surface">
                  <div>
                    <p className="font-title-md text-title-md text-on-surface">
                      Authentification à deux facteurs (2FA)
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      Exiger un code de vérification lors de chaque nouvelle connexion.
                    </p>
                  </div>
                  <button aria-checked="true" className="w-12 h-7 rounded-full bg-primary p-1 transition-colors duration-200 flex items-center justify-end" id="toggle2FA" role="switch" type="button">
                    <span className="w-5 h-5 rounded-full bg-surface-container-lowest shadow-sm"></span>
                  </button>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-DEFAULT bg-surface">
                  <div>
                    <p className="font-title-md text-title-md text-on-surface">
                      Réinitialisation du mot de passe
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      Envoyer un lien sécurisé à claire.moreau@uniportail.fr.
                    </p>
                  </div>
                  <button className="px-5 py-2.5 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg ring-1 ring-outline-variant/60 hover:bg-surface-container-low transition-all duration-200 shrink-0" id="resetPwdBtn" type="button">
                    {"Envoyer le lien"}
                  </button>
                </div>
              </div>
            </div>
            <div className="pt-6 border-t border-surface-container flex flex-col sm:flex-row items-center justify-end gap-3">
              <button className="w-full sm:w-auto px-6 py-3 rounded-full bg-surface text-on-surface font-label-lg text-label-lg hover:bg-surface-container transition-all duration-200" type="button">
                {"Annuler"}
              </button>
              <button className="w-full sm:w-auto px-7 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200" type="submit">
                {"Enregistrer les modifications"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
    <div className="fixed bottom-6 right-6 bg-primary text-on-primary px-6 py-3.5 rounded-full shadow-lg font-label-lg text-label-lg flex items-center gap-3 opacity-0 pointer-events-none transition-all duration-300 z-50" id="toast">
      <span className="material-symbols-outlined text-tertiary-fixed-dim" data-icon="check_circle">
        check_circle
      </span>
      <span id="toastMessage">
        Modifications enregistrées avec succès.
      </span>
    </div>
    </div>
  );
}
