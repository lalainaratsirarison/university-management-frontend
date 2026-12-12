/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_nouvel_utilisateur_modale/code.html — ne pas éditer à la main. */
export default function NouvelUtilisateurModalePage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="bg-surface dark:bg-inverse-surface flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-20">
      <div className="flex flex-col items-center gap-6">
        <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm">
          {"U"}
        </div>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4 mt-4">
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined" data-icon="dashboard">
              dashboard
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Étudiants">
            <span className="material-symbols-outlined" data-icon="school">
              school
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Emploi du temps">
            <span className="material-symbols-outlined" data-icon="calendar_month">
              calendar_month
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined" data-icon="grading">
              grading
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-4">
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest ambient-shadow text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined" data-icon="settings" data-weight="fill" style={{"fontVariationSettings": "'FILL' 1"}}>
            settings
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined" data-icon="logout">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="pl-20 min-h-screen flex flex-col">
      <header className="bg-surface dark:bg-inverse-surface flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-6">
          <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
            UniPortail
          </span>
          <div className="relative w-80">
            <span className="material-symbols-outlined text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px]" data-icon="search">
              search
            </span>
            <input className="w-full pl-11 pr-4 py-2.5 bg-surface-container-lowest rounded-full border-0 text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant ambient-shadow focus:ring-2 focus:ring-primary" placeholder="Rechercher un compte, un rôle..." type="text" />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
            <span className="material-symbols-outlined" data-icon="notifications">
              notifications
            </span>
          </button>
          <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
            <span className="material-symbols-outlined" data-icon="help_outline">
              help_outline
            </span>
          </button>
          <img className="w-10 h-10 rounded-full object-cover ml-2" data-alt="Portrait éditorial moderne d'un doyen d'université souriant, vêtu d'une veste sombre minimaliste, photographié sur un fond gris clair neutre #f8f9fa avec un éclairage doux et naturel, esthétique épurée et contemporaine." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5QzaN8HuO2RRh4Dy1Ods2ZjQyKPCWKZ7V2LFK0nwTTGqBVVJhLQ0ns8Yn3uuT6RRaSHsr7e2Fw0-dmygKqfesiJjfawxRUM8sxzIv-o4o9TWfWIwVgmXw499xFeA5poY00LFZdFTFABibBuzrhFoMCKkfk5ggznrGuYiSKkP27L_Rk38qnzPe6i0d7HprjIvCn_3rUqZ_5tjMFP_8N7hc0rNdp1zTfLGXGb-fcuI" />
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-8 py-6 space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="font-label-sm text-label-sm text-on-surface-variant mb-1">
              Administration
            </p>
            <h1 className="font-headline-lg text-headline-lg text-on-surface">
              Gestion des comptes utilisateurs
            </h1>
          </div>
          <button className="bg-primary text-on-primary font-label-lg text-label-lg px-6 py-3 rounded-full flex items-center gap-2" type="button">
            <span className="material-symbols-outlined text-[20px]" data-icon="person_add">
              person_add
            </span>
            <span>
              Nouvel utilisateur
            </span>
          </button>
        </div>
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-4 bg-primary-container text-on-primary rounded-lg p-6 flex flex-col justify-between min-h-[160px]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-primary-fixed-dim">
                Comptes actifs
              </span>
              <span className="material-symbols-outlined text-tertiary-fixed-dim" data-icon="verified_user">
                verified_user
              </span>
            </div>
            <div>
              <p className="font-headline-lg text-headline-lg">
                4 892
              </p>
              <p className="font-body-sm text-body-sm text-primary-fixed-dim">
                +124 ce semestre
              </p>
            </div>
          </div>
          <div className="col-span-4 bg-secondary-container text-on-secondary-fixed rounded-lg p-6 flex flex-col justify-between min-h-[160px]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg">
                Invitations en attente
              </span>
              <span className="material-symbols-outlined" data-icon="mail">
                mail
              </span>
            </div>
            <div>
              <p className="font-headline-lg text-headline-lg">
                38
              </p>
              <p className="font-body-sm text-body-sm">
                Liens d'activation envoyés
              </p>
            </div>
          </div>
          <div className="col-span-4 bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between min-h-[160px]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Sécurité 2FA
              </span>
              <span className="material-symbols-outlined text-on-surface" data-icon="security">
                security
              </span>
            </div>
            <div>
              <p className="font-headline-lg text-headline-lg text-on-surface">
                94%
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Protection activée
              </p>
            </div>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Répertoire récent
            </h2>
            <span className="font-label-sm text-label-sm px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant">
              6 résultats affichés
            </span>
          </div>
          <div className="divide-y divide-surface-container">
            <div className="py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center font-label-lg text-label-lg">
                  CL
                </div>
                <div>
                  <p className="font-title-md text-title-md text-on-surface">
                    Claire Laurent
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    c.laurent@univ-portail.fr
                  </p>
                </div>
              </div>
              <span className="font-label-sm text-label-sm px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed">
                Enseignant
              </span>
            </div>
            <div className="py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center font-label-lg text-label-lg">
                  MD
                </div>
                <div>
                  <p className="font-title-md text-title-md text-on-surface">
                    Marc Dubois
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    m.dubois@univ-portail.fr
                  </p>
                </div>
              </div>
              <span className="font-label-sm text-label-sm px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed">
                Scolarité
              </span>
            </div>
            <div className="py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center font-label-lg text-label-lg">
                  SB
                </div>
                <div>
                  <p className="font-title-md text-title-md text-on-surface">
                    Sofia Benali
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    s.benali@univ-portail.fr
                  </p>
                </div>
              </div>
              <span className="font-label-sm text-label-sm px-3 py-1 rounded-full bg-surface-container text-on-surface-variant">
                Étudiant
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
    <div aria-labelledby="modal-title" aria-modal="true" className="fixed inset-0 z-50 bg-primary/40 backdrop-blur-[2px] flex items-center justify-center p-6" role="dialog">
      <div className="bg-surface-container-lowest w-full max-w-2xl rounded-lg modal-shadow overflow-hidden">
        <div className="px-8 pt-7 pb-5 flex items-center justify-between bg-surface-container-lowest">
          <div>
            <p className="font-label-sm text-label-sm text-on-surface-variant mb-0.5">
              Créer un nouvel utilisateur
            </p>
            <h2 className="font-headline-md text-headline-md text-on-surface" id="modal-title">
              Nouvel utilisateur
            </h2>
          </div>
          <button aria-label="Fermer" className="w-10 h-10 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface flex items-center justify-center transition-colors duration-150" type="button">
            <span className="text-headline-sm leading-none font-normal">
              ×
            </span>
          </button>
        </div>
        <form className="px-8 pb-8 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="first-name">
                Prénom
              </label>
              <input className="w-full px-4 py-2.5 bg-surface-container-lowest rounded-xl border border-outline-variant/60 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-1 focus:ring-primary" id="first-name" placeholder="Ex. Camille" type="text" />
            </div>
            <div className="space-y-1.5">
              <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="last-name">
                Nom
              </label>
              <input className="w-full px-4 py-2.5 bg-surface-container-lowest rounded-xl border border-outline-variant/60 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-1 focus:ring-primary" id="last-name" placeholder="Ex. Moreau" type="text" />
            </div>
            <div className="space-y-1.5">
              <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="uni-email">
                Email universitaire
              </label>
              <input className="w-full px-4 py-2.5 bg-surface-container-lowest rounded-xl border border-outline-variant/60 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-1 focus:ring-primary" id="uni-email" placeholder="camille.moreau@univ-portail.fr" type="email" />
            </div>
            <div className="space-y-1.5">
              <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="phone">
                Téléphone
              </label>
              <input className="w-full px-4 py-2.5 bg-surface-container-lowest rounded-xl border border-outline-variant/60 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-1 focus:ring-primary" id="phone" placeholder="+33 6 12 34 56 78" type="tel" />
            </div>
          </div>
          <div className="space-y-2">
            <span className="block font-label-lg text-label-lg text-on-surface">
              Rôle
            </span>
            <div className="grid grid-cols-4 gap-3" id="role-selector">
              <button className="role-pill px-4 py-2.5 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-all duration-150 text-center" data-role="Administrateur" type="button">
                {"Administrateur"}
              </button>
              <button className="role-pill px-4 py-2.5 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-all duration-150 text-center" data-role="Scolarité" type="button">
                {"Scolarité"}
              </button>
              <button className="role-pill px-4 py-2.5 rounded-full font-label-lg text-label-lg bg-primary text-on-primary transition-all duration-150 text-center" data-role="Enseignant" type="button">
                {"Enseignant"}
              </button>
              <button className="role-pill px-4 py-2.5 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-all duration-150 text-center" data-role="Étudiant" type="button">
                {"Étudiant"}
              </button>
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="block font-label-lg text-label-lg text-on-surface" htmlFor="faculty">
              Faculté / Département
            </label>
            <select className="w-full px-4 py-2.5 bg-surface-container-lowest rounded-xl border border-outline-variant/60 font-body-md text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary" id="faculty">
              <option value="">
                Sélectionner une faculté ou un département
              </option>
              <option selected value="sciences">
                Faculté des Sciences & Ingénierie
              </option>
              <option value="droit">
                Faculté de Droit, Économie & Gestion
              </option>
              <option value="lettres">
                Faculté des Lettres & Sciences Humaines
              </option>
              <option value="sante">
                Faculté de Médecine & Santé
              </option>
              <option value="admin">
                Services Centraux & Scolarité
              </option>
            </select>
          </div>
          <div className="bg-surface-container-low rounded-2xl p-4 space-y-3">
            <span className="block font-label-lg text-label-lg text-on-surface">
              Sécurité
            </span>
            <label className="flex items-center gap-3 cursor-pointer">
              <input checked className="w-5 h-5 rounded-md border-outline-variant text-primary focus:ring-primary" type="checkbox" />
              <span className="font-body-md text-body-md text-on-surface">
                Activer l'authentification à deux facteurs (2FA) par défaut
              </span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input checked className="w-5 h-5 rounded-md border-outline-variant text-primary focus:ring-primary" type="checkbox" />
              <span className="font-body-md text-body-md text-on-surface">
                Envoyer un email d'invitation avec lien d'activation
              </span>
            </label>
          </div>
          <div className="pt-2 flex items-center justify-end gap-3">
            <button className="px-6 py-3 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-label-lg text-label-lg transition-colors duration-150" type="button">
              {"Annuler"}
            </button>
            <button className="px-6 py-3 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg transition-colors duration-150" type="submit">
              {"Créer le compte"}
            </button>
          </div>
        </form>
      </div>
    </div>
    </div>
  );
}
