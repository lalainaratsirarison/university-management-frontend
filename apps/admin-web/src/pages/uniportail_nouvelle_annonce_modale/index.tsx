/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_nouvelle_annonce_modale/code.html — ne pas éditer à la main. */
export default function NouvelleAnnonceModalePage() {
  return (
    <div className="stitch-page min-h-screen">
    <div className="min-h-screen flex">
      <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-30 bg-surface">
        <div className="flex flex-col items-center gap-space-xl">
          <div className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm">
            {"U"}
          </div>
          <nav className="flex flex-col items-center gap-space-lg">
            <a className="w-11 h-11 rounded-full flex items-center justify-center text-primary font-bold bg-surface-container-lowest ambient-shadow transition-all duration-200" href="#" title="Tableau de bord">
              <span className="material-symbols-outlined">
                dashboard
              </span>
            </a>
            <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Étudiants">
              <span className="material-symbols-outlined">
                school
              </span>
            </a>
            <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Emploi du temps">
              <span className="material-symbols-outlined">
                calendar_month
              </span>
            </a>
            <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Notes & Examens">
              <span className="material-symbols-outlined">
                grading
              </span>
            </a>
          </nav>
        </div>
        <div className="flex flex-col items-center gap-space-md">
          <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Paramètres">
            <span className="material-symbols-outlined">
              settings
            </span>
          </a>
          <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Déconnexion">
            <span className="material-symbols-outlined">
              logout
            </span>
          </a>
        </div>
      </aside>
      <div className="flex-1 md:pl-20 flex flex-col min-h-screen">
        <header className="w-full bg-surface">
          <div className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
            <div className="flex items-center gap-space-lg">
              <span className="font-headline-sm text-headline-sm text-on-surface font-bold tracking-tight">
                UniPortail
              </span>
              <div className="hidden sm:flex items-center gap-space-sm bg-surface-container-lowest px-4 py-2 rounded-full ambient-shadow w-72">
                <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                  search
                </span>
                <input className="bg-transparent border-none focus:ring-0 p-0 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant w-full" placeholder="Rechercher une annonce..." type="text" />
              </div>
            </div>
            <div className="flex items-center gap-space-md">
              <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200">
                <span className="material-symbols-outlined">
                  notifications
                </span>
              </button>
              <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200">
                <span className="material-symbols-outlined">
                  help_outline
                </span>
              </button>
              <img className="w-10 h-10 rounded-full object-cover" data-alt="Portrait éditorial lumineux et moderne du doyen d'une université européenne, souriant avec bienveillance dans un bureau minimaliste baigné de lumière naturelle, palette claire blanc et gris doux avec accents noir et corail, style photographique professionnel haute définition." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4ZZyLcPYs7JwH_eZbA79D4hJIaeOOHmYzganXaT6P895PzUcV93kT0y6SFKpUY5hQ4GNfCZuR7JbRvjn_lu1jA0E80xYvlEpQ4N8R0EOFK7fND807gHVIswv1b2ymisxsANv7w_kspRNtIEjf3x7AhzjkSlwGo52_15A-jpKhM7zhY8JZr0PT2KCROG4m_cHfii2KmcKYgUroHsW7qaJ0NxtRhQY-y8INeJexXFM" />
            </div>
          </div>
        </header>
        <main className="flex-1 max-w-7xl w-full mx-auto px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-md mb-space-xl">
            <div>
              <h1 className="font-headline-lg text-headline-lg text-on-surface">
                Gestion des Annonces
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant mt-1">
                Communications officielles et notifications du campus
              </p>
            </div>
            <button className="bg-primary text-on-primary font-label-lg text-label-lg px-6 py-3 rounded-full inline-flex items-center gap-space-sm">
              <span className="material-symbols-outlined text-[20px]">
                add
              </span>
              <span>
                Nouvelle annonce
              </span>
            </button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
            <div className="lg:col-span-4 bg-primary text-on-primary rounded-lg p-space-xl flex flex-col justify-between min-h-[220px]">
              <div className="flex items-center justify-between">
                <span className="font-label-sm text-label-sm bg-on-primary/10 px-3 py-1 rounded-full text-tertiary-fixed">
                  En direct
                </span>
                <span className="material-symbols-outlined text-tertiary-fixed">
                  campaign
                </span>
              </div>
              <div>
                <p className="font-headline-lg text-headline-lg">
                  24
                </p>
                <p className="font-body-md text-body-md text-on-primary/80">
                  Annonces publiées ce semestre
                </p>
              </div>
            </div>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-gutter">
              <div className="bg-surface-container-lowest rounded-lg p-space-lg ambient-shadow flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm bg-secondary-fixed text-on-secondary-fixed px-3 py-1 rounded-full">
                    Académique
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Il y a 2h
                  </span>
                </div>
                <h3 className="font-title-md text-title-md text-on-surface mt-space-md">
                  Calendrier des soutenances de Master 2
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                  Consultez les salles et créneaux attribués par département.
                </p>
              </div>
              <div className="bg-surface-container-lowest rounded-lg p-space-lg ambient-shadow flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm bg-tertiary-fixed text-on-tertiary-fixed px-3 py-1 rounded-full">
                    Événement
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Hier
                  </span>
                </div>
                <h3 className="font-title-md text-title-md text-on-surface mt-space-md">
                  Forum des métiers & stages 2025
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                  Plus de 40 entreprises partenaires présentes dans le hall central.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
    <div className="fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto" id="modal-overlay">
      <div aria-labelledby="modal-title" aria-modal="true" className="bg-surface-container-lowest rounded-lg modal-shadow w-full max-w-2xl overflow-hidden my-auto" role="dialog">
        <div className="px-6 sm:px-8 pt-6 sm:pt-8 pb-4 flex items-start justify-between gap-space-md">
          <div className="flex items-center gap-space-md">
            <div className="w-12 h-12 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[24px]">
                campaign
              </span>
            </div>
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface" id="modal-title">
                Nouvelle annonce
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Publier une communication officielle sur le portail
              </p>
            </div>
          </div>
          <button aria-label="Fermer la fenêtre" className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 shrink-0" type="button">
            <span className="material-symbols-outlined">
              close
            </span>
          </button>
        </div>
        <form className="px-6 sm:px-8 py-4 space-y-5" id="announcement-form">
          <div>
            <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="announcement-title">
              {"Titre de l'annonce"}
            </label>
            <input className="w-full bg-surface-container-low border border-outline-variant/40 rounded-DEFAULT px-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200" id="announcement-title" placeholder="Ouverture des inscriptions aux examens du Semestre 5" required type="text" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="announcement-category">
                {"Catégorie"}
              </label>
              <div className="relative">
                <select className="w-full appearance-none bg-surface-container-low border border-outline-variant/40 rounded-DEFAULT px-4 py-3 pr-10 font-body-md text-body-md text-on-surface focus:bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200" id="announcement-category">
                  <option value="academique">
                    Académique
                  </option>
                  <option value="administration">
                    Administration
                  </option>
                  <option value="evenement">
                    Événement
                  </option>
                  <option value="urgent">
                    Urgent
                  </option>
                </select>
                <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                  expand_more
                </span>
              </div>
            </div>
            <div>
              <span className="block font-label-lg text-label-lg text-on-surface mb-2">
                {"Public cible"}
              </span>
              <div aria-label="Public cible" className="flex flex-wrap gap-2" role="group">
                <button className="audience-chip px-3.5 py-2 rounded-full font-label-sm text-label-sm bg-primary text-on-primary transition-all duration-200" data-audience="tous" type="button">
                  {"Tous les utilisateurs"}
                </button>
                <button className="audience-chip px-3.5 py-2 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high transition-all duration-200" data-audience="etudiants" type="button">
                  {"Étudiants"}
                </button>
                <button className="audience-chip px-3.5 py-2 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high transition-all duration-200" data-audience="enseignants" type="button">
                  {"Enseignants"}
                </button>
              </div>
            </div>
          </div>
          <div>
            <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="announcement-content">
              {"Contenu du message"}
            </label>
            <div className="bg-surface-container-low border border-outline-variant/40 rounded-DEFAULT overflow-hidden focus-within:bg-surface-container-lowest focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all duration-200">
              <div className="flex items-center gap-1 px-3 py-2 border-b border-outline-variant/30 bg-surface-container/60">
                <button className="toolbar-btn w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest transition-all duration-150" title="Gras" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    format_bold
                  </span>
                </button>
                <button className="toolbar-btn w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest transition-all duration-150" title="Italique" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    format_italic
                  </span>
                </button>
                <button className="toolbar-btn w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest transition-all duration-150" title="Liste à puces" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    format_list_bulleted
                  </span>
                </button>
                <button className="toolbar-btn w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest transition-all duration-150" title="Insérer un lien" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    link
                  </span>
                </button>
              </div>
              <textarea className="w-full bg-transparent border-none focus:ring-0 px-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/70 resize-none" id="announcement-content" placeholder="Rédigez les détails de votre communication officielle ici..." rows={4}></textarea>
            </div>
          </div>
          <div>
            <span className="block font-label-lg text-label-lg text-on-surface mb-2.5">
              {"Options de publication"}
            </span>
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                <input checked className="w-4 h-4 rounded-[0.375rem] border-outline-variant text-primary focus:ring-primary" type="checkbox" />
                <span className="font-body-md text-body-md text-on-surface">
                  Épingler en haut du tableau de bord
                </span>
              </label>
              <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                <input className="w-4 h-4 rounded-[0.375rem] border-outline-variant text-secondary focus:ring-secondary" type="checkbox" />
                <span className="font-body-md text-body-md text-on-surface">
                  Envoyer une notification par email
                </span>
              </label>
            </div>
          </div>
          <div className="pt-4 pb-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
            <button className="px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-surface-container text-on-surface hover:bg-surface-container-high transition-all duration-200 text-center" type="button">
              {"Enregistrer en brouillon"}
            </button>
            <div className="flex items-center justify-end gap-3">
              <button className="px-5 py-2.5 rounded-full font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
                {"Annuler"}
              </button>
              <button className="px-6 py-2.5 rounded-full font-label-lg text-label-lg bg-primary text-on-primary hover:bg-primary-container transition-all duration-200 inline-flex items-center justify-center gap-2" type="submit">
                <span>
                  Publier l'annonce
                </span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
    <div className="fixed bottom-6 right-6 z-50 hidden bg-primary text-on-primary px-5 py-3 rounded-full font-label-lg text-label-lg modal-shadow items-center gap-2" id="toast">
      <span className="material-symbols-outlined text-tertiary-fixed text-[20px]">
        check_circle
      </span>
      <span id="toast-message">
        Annonce publiée
      </span>
    </div>
    </div>
  );
}
