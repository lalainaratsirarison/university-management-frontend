/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_nouvelle_inscription_tudiante_modale/code.html — ne pas éditer à la main. */
export default function NouvelleInscriptionTudianteModalePage() {
  return (
    <div className="stitch-page min-h-screen">
    <div className="min-h-screen flex">
      <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-20 bg-surface">
        <div className="flex flex-col items-center gap-6">
          <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm">
            {"U"}
          </div>
          <nav className="flex flex-col items-center gap-4 mt-4">
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Tableau de bord">
              <span className="material-symbols-outlined">
                dashboard
              </span>
            </a>
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest text-primary font-bold shadow-sm transition-all duration-200" href="#" title="Étudiants">
              <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
                school
              </span>
            </a>
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Emploi du temps">
              <span className="material-symbols-outlined">
                calendar_month
              </span>
            </a>
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Notes & Examens">
              <span className="material-symbols-outlined">
                grading
              </span>
            </a>
          </nav>
        </div>
        <div className="flex flex-col items-center gap-4">
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Paramètres">
            <span className="material-symbols-outlined">
              settings
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Déconnexion">
            <span className="material-symbols-outlined">
              logout
            </span>
          </a>
        </div>
      </aside>
      <div className="flex-1 md:pl-20 flex flex-col min-h-screen">
        <header className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto bg-surface">
          <div className="flex items-center gap-6">
            <span className="font-headline-sm text-headline-sm text-on-surface font-bold tracking-tight">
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
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low transition-all duration-200">
              <span className="material-symbols-outlined">
                notifications
              </span>
            </button>
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low transition-all duration-200">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover" data-alt="A refined editorial portrait of a university dean in a bright, minimalist academic office with soft natural daylight, neutral off-white background, wearing modern dark tailored attire, calm and approachable expression, high-key lighting matching a clean light-mode UI palette." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAn_0SantVNS2582ezU2TRBbSPXIuuH1UtwhRPsT1AN-vZrhVB-G5WjhkiM1FEJcReYCvoDIO88nnES8Ds6hy9LnqOgeHVvtmyOqupSksSWJjXwHRCRng2fqmFY_kEkM0t5NMuFu-7h1kQQ68UIZGnDHrQ72TXtYlXgAFk--FXgAu8UpsgT_mHbVofw2ijJw540AiHIG3Az74Fu-k4G-83GVCjBmy9JmIuT_U9Kvv0" />
          </div>
        </header>
        <main className="max-w-7xl w-full mx-auto px-8 py-6 grid grid-cols-12 gap-6">
          <div className="col-span-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-headline-lg text-headline-lg text-on-surface">
                Étudiants & Inscriptions
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant mt-1">
                Gestion des dossiers académiques et suivi des promotions 2024–2025
              </p>
            </div>
            <button className="bg-primary text-on-primary px-6 py-3 rounded-full font-label-lg text-label-lg inline-flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">
                person_add
              </span>
              {"Nouvelle inscription"}
            </button>
          </div>
          <div className="col-span-12 lg:col-span-4 bg-primary text-on-primary rounded-3xl p-6 flex flex-col justify-between min-h-[200px]">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm text-tertiary-fixed-dim uppercase">
                Effectif total
              </span>
              <span className="material-symbols-outlined text-tertiary-fixed-dim">
                groups
              </span>
            </div>
            <div>
              <div className="font-headline-lg text-headline-lg">
                4 892
              </div>
              <p className="font-body-md text-body-md text-primary-fixed-dim mt-1">
                +12,4 % par rapport à l'an dernier
              </p>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-4 bg-secondary-container text-on-secondary-fixed rounded-3xl p-6 flex flex-col justify-between min-h-[200px]">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm text-on-secondary-container uppercase">
                Dossiers en attente
              </span>
              <span className="material-symbols-outlined text-on-secondary-container">
                pending_actions
              </span>
            </div>
            <div>
              <div className="font-headline-lg text-headline-lg text-on-secondary">
                128
              </div>
              <p className="font-body-md text-body-md text-on-secondary-fixed-variant mt-1">
                Validation administrative requise
              </p>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-4 bg-surface-container-lowest rounded-3xl p-6 flex flex-col justify-between min-h-[200px]">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
                Boursiers actifs
              </span>
              <span className="material-symbols-outlined text-on-surface-variant">
                workspace_premium
              </span>
            </div>
            <div>
              <div className="font-headline-lg text-headline-lg text-on-surface">
                1 415
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                28,9 % des étudiants inscrits
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
    <div className="fixed inset-0 z-40 bg-on-background/45 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-surface-container-lowest w-full max-w-2xl rounded-3xl shadow-2xl p-6 sm:p-8 my-auto relative" id="enrollment-modal">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-primary shrink-0">
              <span className="material-symbols-outlined">
                person_add
              </span>
            </div>
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Nouvelle inscription étudiante
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
                Enregistrer un nouvel étudiant dans le portail
              </p>
            </div>
          </div>
          <button aria-label="Fermer" className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-all duration-200 font-title-md text-title-md" id="close-modal-btn" type="button">
            {"×"}
          </button>
        </div>
        <form className="space-y-5" id="enrollment-form">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="first-name">
                Prénom
              </label>
              <input className="w-full rounded-xl bg-surface-container-lowest border border-outline-variant/60 px-4 py-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" id="first-name" type="text" value="Camille" />
            </div>
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="last-name">
                Nom
              </label>
              <input className="w-full rounded-xl bg-surface-container-lowest border border-outline-variant/60 px-4 py-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" id="last-name" type="text" value="Bernard" />
            </div>
          </div>
          <div>
            <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="email">
              Email universitaire
            </label>
            <input className="w-full rounded-xl bg-surface-container-lowest border border-outline-variant/60 px-4 py-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" id="email" type="email" value="camille.bernard@etu.uniportail.fr" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="faculty">
                Faculté / Département
              </label>
              <select className="w-full rounded-xl bg-surface-container-lowest border border-outline-variant/60 px-4 py-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" id="faculty">
                <option selected>
                  Sciences & Technologies
                </option>
                <option>
                  Droit & Sciences Politiques
                </option>
                <option>
                  Économie & Gestion
                </option>
                <option>
                  Lettres & Sciences Humaines
                </option>
                <option>
                  Médecine & Santé
                </option>
              </select>
            </div>
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-1.5" htmlFor="academic-year">
                Année universitaire
              </label>
              <input className="w-full rounded-xl bg-surface-container-lowest border border-outline-variant/60 px-4 py-2.5 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" id="academic-year" type="text" value="2024–2025" />
            </div>
          </div>
          <div>
            <span className="block font-label-lg text-label-lg text-on-surface mb-2">
              Niveau d'études
            </span>
            <div className="flex flex-wrap gap-2" id="level-pills">
              <button className="level-pill px-4 py-1.5 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high transition-all" data-level="L1" type="button">
                L1
              </button>
              <button className="level-pill px-4 py-1.5 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high transition-all" data-level="L2" type="button">
                L2
              </button>
              <button className="level-pill px-4 py-1.5 rounded-full font-label-sm text-label-sm bg-primary text-on-primary transition-all" data-level="L3" type="button">
                L3
              </button>
              <button className="level-pill px-4 py-1.5 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high transition-all" data-level="M1" type="button">
                M1
              </button>
              <button className="level-pill px-4 py-1.5 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high transition-all" data-level="M2" type="button">
                M2
              </button>
              <button className="level-pill px-4 py-1.5 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high transition-all" data-level="Doctorat" type="button">
                Doctorat
              </button>
            </div>
          </div>
          <div>
            <span className="block font-label-lg text-label-lg text-on-surface mb-2">
              Statut d'inscription
            </span>
            <div className="flex flex-wrap gap-2" id="status-pills">
              <button className="status-pill px-4 py-1.5 rounded-full font-label-sm text-label-sm bg-secondary-fixed/50 text-on-secondary-fixed inline-flex items-center gap-2 transition-all" data-status="Inscrit" type="button">
                <span className="w-2 h-2 rounded-full bg-secondary-container"></span>
                {"Inscrit"}
              </button>
              <button className="status-pill px-4 py-1.5 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high inline-flex items-center gap-2 transition-all" data-status="En attente" type="button">
                {"En attente"}
              </button>
              <button className="status-pill px-4 py-1.5 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high inline-flex items-center gap-2 transition-all" data-status="Boursier" type="button">
                {"Boursier"}
              </button>
            </div>
          </div>
          <div className="pt-1">
            <label className="inline-flex items-center gap-3 cursor-pointer select-none">
              <input checked className="w-4 h-4 rounded-md border-outline-variant text-primary focus:ring-primary" type="checkbox" />
              <span className="font-body-md text-body-md text-on-surface">
                Envoyer les identifiants d'accès par email
              </span>
            </label>
          </div>
          <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-3 pt-4">
            <button className="w-full sm:w-auto px-6 py-3 rounded-full font-label-lg text-label-lg text-on-surface bg-surface-container-low hover:bg-surface-container-high transition-all" id="cancel-btn" type="button">
              {"Annuler"}
            </button>
            <button className="w-full sm:w-auto px-6 py-3 rounded-full font-label-lg text-label-lg bg-primary text-on-primary hover:bg-primary-container transition-all" id="submit-btn" type="submit">
              {"Valider l'inscription"}
            </button>
          </div>
        </form>
      </div>
    </div>
    </div>
  );
}
