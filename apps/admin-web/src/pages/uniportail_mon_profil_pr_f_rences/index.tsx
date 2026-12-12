/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_mon_profil_pr_f_rences/code.html — ne pas éditer à la main. */
export default function MonProfilPrFRencesPage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-space-xs">
        <a className="w-11 h-11 rounded-DEFAULT bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm transition-all duration-200 hover:scale-105" href="#" title="UniPortail — Administration">
          {"U"}
        </a>
      </div>
      <nav aria-label="Navigation principale" className="flex flex-col items-center gap-space-md">
        <a className="group relative flex items-center justify-center w-12 h-12 rounded-DEFAULT text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
          <span className="material-symbols-outlined">
            dashboard
          </span>
        </a>
        <a className="group relative flex items-center justify-center w-12 h-12 rounded-DEFAULT text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Étudiants">
          <span className="material-symbols-outlined">
            school
          </span>
        </a>
        <a className="group relative flex items-center justify-center w-12 h-12 rounded-DEFAULT text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Emploi du temps">
          <span className="material-symbols-outlined">
            calendar_month
          </span>
        </a>
        <a className="group relative flex items-center justify-center w-12 h-12 rounded-DEFAULT text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Notes & Examens">
          <span className="material-symbols-outlined">
            grading
          </span>
        </a>
      </nav>
      <div className="flex flex-col items-center gap-space-sm">
        <a aria-current="page" className="flex items-center justify-center w-12 h-12 rounded-DEFAULT bg-surface-container-lowest ambient-shadow text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
            settings
          </span>
        </a>
        <a className="flex items-center justify-center w-12 h-12 rounded-DEFAULT text-on-surface-variant dark:text-surface-variant hover:text-error hover:bg-error-container/40 transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-6 flex-1">
            <div className="flex items-center gap-2.5">
              <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
                UniPortail
              </span>
              <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                Administration
              </span>
            </div>
            <div className="hidden sm:flex items-center flex-1 max-w-md relative">
              <span className="material-symbols-outlined text-on-surface-variant absolute left-3.5 text-[20px]">
                search
              </span>
              <input className="w-full pl-11 pr-4 py-2.5 bg-surface-container-lowest rounded-full border border-outline-variant/40 text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200" placeholder="Rechercher un étudiant, un cours, un paramètre..." type="search" />
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <button aria-label="Notifications" className="relative w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined">
                notifications
              </span>
              <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <div className="pl-1">
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover ring-2 ring-surface-container-lowest ambient-shadow" data-alt="Portrait éditorial et professionnel du Doyen de l'université Jean-Luc Martin, homme d'âge mûr aux cheveux poivre et sel, portant un costume sombre moderne et une chemise blanche, souriant avec bienveillance dans un bureau universitaire lumineux et minimaliste aux tons neutres blanc et gris clair." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCw5T8ps4GGRARubCkVqvpq7EBW2drmo_wXqkNKANeXgz8CPmYVPBP2a3gi8pBS7Gfqzi3EwEkeI2y2nlmMPe-y6IgCgOnfzm2QooBnV-9EOsL8_CaBQqyBh9teRGKPiwt6b-PmRU7ng6gtDmDWXvMP9YDeojt1enRFe4BcsmzXqFaqiQ2XVnb1KN_m-mcmS7TDdSFHUYub1FyhOkkRYNxEpD3vZn5EXn63BwetEDQ" />
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 md:pt-6 flex-1">
        <section className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
                {"Mon profil & préférences"}
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant mt-1.5">
                {"Gérez vos informations personnelles, votre sécurité et vos préférences d'interface"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container-lowest ambient-shadow text-on-surface-variant font-label-sm text-label-sm">
                <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></span>
                {"Compte vérifié"}
              </span>
            </div>
          </div>
        </section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          <div className="lg:col-span-4 flex flex-col gap-gutter">
            <div className="bg-primary-container text-on-primary rounded-lg p-space-xl relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-36 h-36 rounded-full bg-secondary-container/15 pointer-events-none"></div>
              <div className="flex flex-col items-center text-center relative z-10">
                <div className="relative mb-5">
                  <img alt="Portrait du Doyen de l'université" className="w-28 h-28 rounded-full object-cover ring-4 ring-on-primary/15" data-alt="Portrait éditorial haute définition de Jean-Luc Martin, Doyen de l'université, homme distingué de 52 ans portant des lunettes fines et un blazer noir structuré, éclairage studio doux et naturel, arrière-plan minimaliste gris clair, esthétique académique contemporaine." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_pPEWccALpe13WFnl2t428UMZ3T4GP6mE0a4p556c1z-9S-tALYH9Msw5jQvv37hBSFA3zZo3Y5Uu9dPCkKWRTG8RRSZa0W60q08oG7nbqIE3K2WpvhORw1ay-Aob6QbvvbBKqVd4Kke3m-zZZy0jgEqTJXl_-bnSf3SALfHq59B0VCzZdj5Ihwx2ySSpwzX4cXbCF5dXpkWo8tSGmZfObEmrJIS_251BMkiETo0" />
                  <span className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-tertiary-fixed-dim border-2 border-primary-container" title="En ligne"></span>
                </div>
                <h2 className="font-headline-md text-headline-md text-on-primary">
                  Jean-Luc Martin
                </h2>
                <p className="font-label-lg text-label-lg text-tertiary-fixed-dim mt-1">
                  {"Doyen de l'université · Administrateur"}
                </p>
                <p className="font-body-md text-body-md text-inverse-primary mt-1.5">
                  {"jl.martin@uniportail.fr"}
                </p>
                <button className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg hover:bg-tertiary-fixed transition-all duration-200" type="button">
                  <span className="material-symbols-outlined text-[20px]">
                    photo_camera
                  </span>
                  {"Changer la photo"}
                </button>
              </div>
              <div className="mt-8 pt-6 border-t border-on-primary/10 grid grid-cols-2 gap-4">
                <div className="bg-on-primary/5 rounded-DEFAULT p-3.5">
                  <div className="flex items-center gap-1.5 text-tertiary-fixed-dim mb-1">
                    <span className="material-symbols-outlined text-[18px]">
                      schedule
                    </span>
                    <span className="font-label-sm text-label-sm text-inverse-primary">
                      Dernière connexion
                    </span>
                  </div>
                  <p className="font-title-md text-title-md text-on-primary">
                    Aujourd'hui, 08:42
                  </p>
                </div>
                <div className="bg-on-primary/5 rounded-DEFAULT p-3.5">
                  <div className="flex items-center gap-1.5 text-secondary-container mb-1">
                    <span className="material-symbols-outlined text-[18px]">
                      devices
                    </span>
                    <span className="font-label-sm text-label-sm text-inverse-primary">
                      Sessions actives
                    </span>
                  </div>
                  <p className="font-title-md text-title-md text-on-primary">
                    2 appareils
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-secondary-container text-on-secondary-fixed rounded-lg p-6 flex items-center justify-between gap-4">
              <div>
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-secondary-container">
                  Sécurité
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-secondary-fixed mt-0.5">
                  Protection renforcée
                </h3>
                <p className="font-body-sm text-body-sm text-on-secondary-container mt-1">
                  {"L'authentification 2FA est active sur votre compte administrateur."}
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-on-secondary-fixed/10 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-on-secondary-fixed">
                  verified_user
                </span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-gutter">
            <div aria-label="Sections du profil" className="bg-surface-container-lowest rounded-full p-1.5 ambient-shadow flex flex-wrap sm:flex-nowrap gap-1" role="tablist">
              <button aria-selected="true" className="tab-btn flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full font-label-lg text-label-lg bg-primary text-on-primary transition-all duration-200" data-tab="personal" role="tab" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  person
                </span>
                <span>
                  Informations personnelles
                </span>
              </button>
              <button aria-selected="false" className="tab-btn flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" data-tab="security" role="tab" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  lock
                </span>
                <span>
                  Sécurité du compte
                </span>
              </button>
              <button aria-selected="false" className="tab-btn flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-full font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" data-tab="preferences" role="tab" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  tune
                </span>
                <span>
                  Préférences d'interface
                </span>
              </button>
            </div>
            <section className="tab-panel bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow" id="tab-personal">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    Informations personnelles
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
                    {"Mettez à jour vos coordonnées administratives et votre rattachement."}
                  </p>
                </div>
              </div>
              <form className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="prenom">
                      Prénom
                    </label>
                    <input className="w-full px-4 py-3 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant/60 text-body-md font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all" id="prenom" type="text" value="Jean-Luc" />
                  </div>
                  <div>
                    <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="nom">
                      Nom
                    </label>
                    <input className="w-full px-4 py-3 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant/60 text-body-md font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all" id="nom" type="text" value="Martin" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="email">
                      Email universitaire
                    </label>
                    <input className="w-full px-4 py-3 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant/60 text-body-md font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all" id="email" type="email" value="jl.martin@uniportail.fr" />
                  </div>
                  <div>
                    <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="telephone">
                      Téléphone
                    </label>
                    <input className="w-full px-4 py-3 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant/60 text-body-md font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all" id="telephone" type="tel" value="+33 1 45 67 89 10" />
                  </div>
                </div>
                <div>
                  <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="bureau">
                    Bureau / Département
                  </label>
                  <input className="w-full px-4 py-3 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant/60 text-body-md font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all" id="bureau" type="text" value="Bâtiment A · Bureau 304 — Direction Générale" />
                </div>
                <div className="pt-3 flex justify-end">
                  <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200" type="submit">
                    <span className="material-symbols-outlined text-[18px]">
                      check
                    </span>
                    {"Enregistrer les modifications"}
                  </button>
                </div>
              </form>
            </section>
            <section className="tab-panel hidden bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow" id="tab-security">
              <div className="mb-6">
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Sécurité du compte
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
                  {"Modifiez votre mot de passe et configurez l'authentification à deux facteurs."}
                </p>
              </div>
              <form className="space-y-5">
                <div>
                  <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="current-password">
                    Mot de passe actuel
                  </label>
                  <input className="w-full px-4 py-3 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant/60 text-body-md font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all" id="current-password" placeholder="••••••••••••" type="password" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="new-password">
                      Nouveau mot de passe
                    </label>
                    <input className="w-full px-4 py-3 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant/60 text-body-md font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all" id="new-password" placeholder="Minimum 12 caractères" type="password" />
                  </div>
                  <div>
                    <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="confirm-password">
                      Confirmation
                    </label>
                    <input className="w-full px-4 py-3 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant/60 text-body-md font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary transition-all" id="confirm-password" placeholder="Confirmer le mot de passe" type="password" />
                  </div>
                </div>
                <div className="mt-6 p-5 rounded-DEFAULT bg-surface-container-low flex items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary shrink-0">
                      <span className="material-symbols-outlined">
                        phonelink_lock
                      </span>
                    </div>
                    <div>
                      <h3 className="font-title-md text-title-md text-on-surface">
                        Authentification à deux facteurs (2FA)
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                        {"Exige un code de validation temporaire lors de chaque nouvelle connexion."}
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer shrink-0">
                    <input checked className="sr-only peer" type="checkbox" />
                    <div className="w-12 h-7 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-surface-container-lowest after:rounded-full after:h-[22px] after:w-[22px] after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
                <div className="pt-3 flex justify-end">
                  <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200" type="submit">
                    <span className="material-symbols-outlined text-[18px]">
                      security
                    </span>
                    {"Mettre à jour la sécurité"}
                  </button>
                </div>
              </form>
            </section>
            <section className="tab-panel hidden bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow" id="tab-preferences">
              <div className="mb-6">
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Préférences d'interface & notifications
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
                  {"Personnalisez votre environnement de travail et vos alertes."}
                </p>
              </div>
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="langue">
                      Langue
                    </label>
                    <select className="w-full px-4 py-3 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant/60 text-body-md font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary" id="langue">
                      <option selected>
                        Français
                      </option>
                      <option>
                        English (US)
                      </option>
                      <option>
                        Español
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="timezone">
                      Fuseau horaire
                    </label>
                    <select className="w-full px-4 py-3 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant/60 text-body-md font-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary" id="timezone">
                      <option selected>
                        Europe/Paris (UTC+01:00)
                      </option>
                      <option>
                        Europe/London (UTC+00:00)
                      </option>
                      <option>
                        America/Montreal (UTC-05:00)
                      </option>
                    </select>
                  </div>
                </div>
                <div>
                  <span className="block font-label-lg text-label-lg text-on-surface mb-2.5">
                    Thème
                  </span>
                  <div className="grid grid-cols-2 gap-3 max-w-sm">
                    <button className="flex items-center justify-center gap-2 px-4 py-3 rounded-DEFAULT border-2 border-primary bg-surface-container-low font-label-lg text-label-lg text-on-surface transition-all" id="theme-light-btn" type="button">
                      <span className="material-symbols-outlined text-[20px]">
                        light_mode
                      </span>
                      {"Clair"}
                    </button>
                    <button className="flex items-center justify-center gap-2 px-4 py-3 rounded-DEFAULT border border-outline-variant/60 bg-surface-container-lowest font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all" id="theme-dark-btn" type="button">
                      <span className="material-symbols-outlined text-[20px]">
                        dark_mode
                      </span>
                      {"Sombre"}
                    </button>
                  </div>
                </div>
                <div className="pt-2 space-y-3">
                  <h3 className="font-title-md text-title-md text-on-surface">
                    Notifications
                  </h3>
                  <div className="p-4 rounded-DEFAULT bg-surface-container-low flex items-center justify-between gap-4">
                    <div>
                      <p className="font-label-lg text-label-lg text-on-surface">
                        Notifications par email
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Recevoir les résumés d'activité et demandes étudiantes.
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer shrink-0">
                      <input checked className="sr-only peer" type="checkbox" />
                      <div className="w-12 h-7 bg-surface-container-highest rounded-full peer peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-surface-container-lowest after:rounded-full after:h-[22px] after:w-[22px] after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                  <div className="p-4 rounded-DEFAULT bg-surface-container-low flex items-center justify-between gap-4">
                    <div>
                      <p className="font-label-lg text-label-lg text-on-surface">
                        Alertes de sécurité
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Être averti immédiatement en cas de connexion inhabituelle.
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer shrink-0">
                      <input checked className="sr-only peer" type="checkbox" />
                      <div className="w-12 h-7 bg-surface-container-highest rounded-full peer peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-surface-container-lowest after:rounded-full after:h-[22px] after:w-[22px] after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                  <div className="p-4 rounded-DEFAULT bg-surface-container-low flex items-center justify-between gap-4">
                    <div>
                      <p className="font-label-lg text-label-lg text-on-surface">
                        Rapports hebdomadaires
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Synthèse statistique des inscriptions et examens chaque lundi.
                      </p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer shrink-0">
                      <input className="sr-only peer" type="checkbox" />
                      <div className="w-12 h-7 bg-surface-container-highest rounded-full peer peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-surface-container-lowest after:rounded-full after:h-[22px] after:w-[22px] after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                </div>
                <div className="pt-3 flex justify-end">
                  <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200" type="button">
                    <span className="material-symbols-outlined text-[18px]">
                      check
                    </span>
                    {"Enregistrer les préférences"}
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest ambient-shadow px-4 py-2 flex items-center justify-around">
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center gap-0.5 py-1 px-3 text-primary font-bold" href="#">
        <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
          settings
        </span>
        <span className="font-label-sm text-label-sm">
          Paramètres
        </span>
      </a>
    </nav>
    <div className="fixed bottom-20 md:bottom-6 right-6 z-50 hidden items-center gap-2.5 px-5 py-3 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg ambient-shadow transition-all duration-300" id="toast">
      <span className="material-symbols-outlined text-tertiary-fixed-dim text-[20px]">
        check_circle
      </span>
      <span id="toast-message">
        Modifications enregistrées
      </span>
    </div>
    </div>
  );
}
