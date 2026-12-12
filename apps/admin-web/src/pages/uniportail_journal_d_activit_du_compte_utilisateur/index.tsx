/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_journal_d_activit_du_compte_utilisateur/code.html — ne pas éditer à la main. */
export default function JournalDActivitDuCompteUtilisateurPage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-8 w-full">
        <div className="flex flex-col items-center gap-1">
          <div className="w-11 h-11 rounded-2xl bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight">
            {"U"}
          </div>
        </div>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4 w-full px-3">
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined">
              dashboard
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Étudiants">
            <span className="material-symbols-outlined">
              school
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Emploi du temps">
            <span className="material-symbols-outlined">
              calendar_month
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined">
              grading
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-4 w-full px-3">
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest text-primary dark:text-inverse-primary font-bold ambient-shadow transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
            settings
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="flex-1 md:pl-20 flex flex-col min-h-screen pb-20 md:pb-12">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-6">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-64 lg:w-80 ambient-shadow">
              <span className="material-symbols-outlined text-on-surface-variant text-lg mr-2">
                search
              </span>
              <input className="bg-transparent border-none focus:ring-0 p-0 font-body-sm text-body-sm text-on-surface placeholder-outline w-full" placeholder="Rechercher un compte, un module..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 ambient-shadow relative" type="button">
              <span className="material-symbols-outlined">
                notifications
              </span>
              <span className="w-2 h-2 rounded-full bg-secondary-container absolute top-2.5 right-2.5"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 ambient-shadow" type="button">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover ambient-shadow" data-alt="Portrait éditorial minimaliste d'un doyen d'université souriant, portant des lunettes modernes et une veste sombre, sur un fond gris clair épuré #f8f9fa, éclairage doux de studio, esthétique académique contemporaine et professionnelle." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCrXcqOGs6kuy-ygoBC2Kl8xCif7IuDJtHXaj0Pt4P3dPuLROh2bs31-mvgq5t49CA5TcClc2SK9EksT4AtuxBp1GsXl1zF3BO3Rz9VDL5T8cKxkn0V-DGHZDFxpEH83JZ-7TiOLOk-siLlWm4WM5UWAS-pODEHnPEviPuYgU2G_HTYSNn5KsTpMOy-dyCCbIYwCrB9GfVnKeY3IPBCcG13MSTOy38AuJnKBSyVWE" />
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 pt-2 space-y-6">
        <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
          <a className="hover:text-on-surface transition-colors" href="#">
            Administration
          </a>
          <span className="material-symbols-outlined text-sm text-outline">
            chevron_right
          </span>
          <a className="hover:text-on-surface transition-colors" href="#">
            Comptes utilisateurs
          </a>
          <span className="material-symbols-outlined text-sm text-outline">
            chevron_right
          </span>
          <a className="hover:text-on-surface transition-colors" href="#">
            Claire Moreau
          </a>
          <span className="material-symbols-outlined text-sm text-outline">
            chevron_right
          </span>
          <span className="text-on-surface font-semibold">
            Journal d'activité
          </span>
        </nav>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="relative shrink-0">
              <img alt="Claire Moreau" className="w-20 h-20 rounded-2xl object-cover" data-alt="Portrait professionnel d'une administratrice universitaire française nommée Claire Moreau, femme de trente-cinq ans aux cheveux châtains, sourire confiant, tenue moderne sobre noire et blanche, fond neutre lumineux #f8f9fa, style éditorial minimaliste." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDceCNbP4HdHGaJLI6D-04UXL8LoTB-G82M6yyUYczY7q7SjEOxoMUkITKC2PuqeWvI5P0MIkLgO7mEqiGA6R_O1V3RMl1EEsqiMyIW8SQKFRgGIoIvKd8KgRlxhGwX7OFWF7vDhbrjCcrIi4mveZCciwmGuByxMwc9GeHOWSaHr-Q-k6TQEJ216ACdoniiGS9w2wr9UfWWKMxnpdPNEmG0K6x95dLfFT2HalReHtY" />
              <span className="w-4 h-4 rounded-full bg-tertiary-fixed-dim border-2 border-surface-container-lowest absolute -bottom-1 -right-1"></span>
            </div>
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="font-headline-md text-headline-md text-on-surface">
                  Claire Moreau
                </h1>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary text-on-primary font-label-sm text-label-sm">
                  {"Administrateur"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                  {"Actif"}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-on-surface-variant font-body-md text-body-md">
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base">
                    mail
                  </span>
                  {"claire.moreau@uniportail.fr"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base">
                    verified_user
                  </span>
                  {"2FA activée"}
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface font-label-lg text-label-lg transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-lg">
                edit
              </span>
              {"Modifier le compte"}
            </button>
            <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-lg">
                download
              </span>
              {"Exporter les logs"}
            </button>
          </div>
        </section>
        <nav aria-label="Onglets du compte utilisateur" className="flex items-center gap-2 overflow-x-auto pb-1">
          <a className="shrink-0 px-5 py-2.5 rounded-full bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low font-label-lg text-label-lg transition-all duration-200 ambient-shadow" href="#">
            {"Informations générales"}
          </a>
          <a className="shrink-0 px-5 py-2.5 rounded-full bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low font-label-lg text-label-lg transition-all duration-200 ambient-shadow" href="#">
            {"Modifier les détails"}
          </a>
          <a className="shrink-0 px-5 py-2.5 rounded-full bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low font-label-lg text-label-lg transition-all duration-200 ambient-shadow" href="#">
            {"Sécurité & 2FA"}
          </a>
          <a aria-current="page" className="shrink-0 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg transition-all duration-200" href="#">
            {"Journal d'activité"}
          </a>
        </nav>
        <section className="bg-surface-container-lowest rounded-2xl p-4 md:p-5 ambient-shadow flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-lg">
              search
            </span>
            <input className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-container-low border-none focus:ring-2 focus:ring-primary font-body-md text-body-md text-on-surface placeholder-outline" id="logSearch" placeholder="Rechercher par action ou adresse IP..." type="text" />
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <select aria-label="Type d'événement" className="w-full sm:w-52 pl-4 pr-10 py-2.5 rounded-xl bg-surface-container-low border-none focus:ring-2 focus:ring-primary font-label-lg text-label-lg text-on-surface cursor-pointer" id="eventTypeFilter">
                <option value="all">
                  Tous les événements
                </option>
                <option value="Connexions">
                  Connexions
                </option>
                <option value="Modifications">
                  Modifications
                </option>
                <option value="Sécurité">
                  Sécurité
                </option>
              </select>
            </div>
            <div className="relative">
              <select aria-label="Période" className="w-full sm:w-48 pl-4 pr-10 py-2.5 rounded-xl bg-surface-container-low border-none focus:ring-2 focus:ring-primary font-label-lg text-label-lg text-on-surface cursor-pointer" id="periodFilter">
                <option value="30d">
                  30 derniers jours
                </option>
                <option value="7d">
                  7 derniers jours
                </option>
                <option value="90d">
                  90 derniers jours
                </option>
              </select>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg ambient-shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wider">
                  <th className="py-4 px-6" scope="col">
                    Date & Heure
                  </th>
                  <th className="py-4 px-6" scope="col">
                    Action effectuée
                  </th>
                  <th className="py-4 px-6" scope="col">
                    Module
                  </th>
                  <th className="py-4 px-6" scope="col">
                    Adresse IP & Appareil
                  </th>
                  <th className="py-4 px-6 text-right" scope="col">
                    Statut
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container" id="activityTableBody">
                <tr className="log-row hover:bg-surface-container-low transition-colors duration-150" data-type="Connexions">
                  <td className="py-4 px-6 whitespace-nowrap font-body-md text-body-md text-on-surface">
                    {"Aujourd'hui, 09:42"}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-base">
                          login
                        </span>
                      </span>
                      <span className="font-title-md text-title-md text-on-surface">
                        Connexion réussie (2FA validée)
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                      {"Authentification"}
                    </span>
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap font-body-sm text-body-sm text-on-surface-variant">
                    {"192.168.1.45 · MacBook Pro Chrome"}
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap text-right">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                      {"Succès"}
                    </span>
                  </td>
                </tr>
                <tr className="log-row hover:bg-surface-container-low transition-colors duration-150" data-type="Connexions">
                  <td className="py-4 px-6 whitespace-nowrap font-body-md text-body-md text-on-surface">
                    {"Hier, 18:15"}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-base">
                          smartphone
                        </span>
                      </span>
                      <span className="font-title-md text-title-md text-on-surface">
                        Connexion mobile
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                      {"Authentification"}
                    </span>
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap font-body-sm text-body-sm text-on-surface-variant">
                    {"82.120.44.12 · iPhone 15 Safari"}
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap text-right">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                      {"Succès"}
                    </span>
                  </td>
                </tr>
                <tr className="log-row hover:bg-surface-container-low transition-colors duration-150" data-type="Modifications">
                  <td className="py-4 px-6 whitespace-nowrap font-body-md text-body-md text-on-surface">
                    {"14 oct. 2025, 16:30"}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-base">
                          admin_panel_settings
                        </span>
                      </span>
                      <span className="font-title-md text-title-md text-on-surface">
                        Modification des permissions du rôle 'Scolarité'
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                      {"Matrice des permissions"}
                    </span>
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap font-body-sm text-body-sm text-on-surface-variant">
                    {"192.168.1.45 · MacBook Pro"}
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap text-right">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-surface"></span>
                      {"Enregistré"}
                    </span>
                  </td>
                </tr>
                <tr className="log-row hover:bg-surface-container-low transition-colors duration-150" data-type="Modifications">
                  <td className="py-4 px-6 whitespace-nowrap font-body-md text-body-md text-on-surface">
                    {"12 oct. 2025, 11:05"}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-base">
                          person_add
                        </span>
                      </span>
                      <span className="font-title-md text-title-md text-on-surface">
                        Création du compte utilisateur 'Lucas Dubois'
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                      {"Gestion des comptes"}
                    </span>
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap font-body-sm text-body-sm text-on-surface-variant">
                    {"192.168.1.45 · MacBook Pro"}
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap text-right">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                      {"Succès"}
                    </span>
                  </td>
                </tr>
                <tr className="log-row hover:bg-surface-container-low transition-colors duration-150" data-type="Modifications">
                  <td className="py-4 px-6 whitespace-nowrap font-body-md text-body-md text-on-surface">
                    {"10 oct. 2025, 14:22"}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-base">
                          picture_as_pdf
                        </span>
                      </span>
                      <span className="font-title-md text-title-md text-on-surface">
                        Exportation du relevé PDF (ETU-2025-0842)
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                      {"Étudiants"}
                    </span>
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap font-body-sm text-body-sm text-on-surface-variant">
                    {"192.168.1.45 · MacBook Pro"}
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap text-right">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                      {"Succès"}
                    </span>
                  </td>
                </tr>
                <tr className="log-row hover:bg-surface-container-low transition-colors duration-150" data-type="Sécurité">
                  <td className="py-4 px-6 whitespace-nowrap font-body-md text-body-md text-on-surface">
                    {"08 oct. 2025, 08:50"}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center shrink-0">
                        <span className="material-symbols-outlined text-base">
                          gpp_bad
                        </span>
                      </span>
                      <span className="font-title-md text-title-md text-on-surface">
                        Tentative de connexion (mot de passe incorrect)
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                      {"Authentification"}
                    </span>
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap font-body-sm text-body-sm text-on-surface-variant">
                    {"185.22.14.90 · Inconnu"}
                  </td>
                  <td className="py-4 px-6 whitespace-nowrap text-right">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-secondary-fixed"></span>
                      {"Bloqué"}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 bg-surface-container-low flex flex-col sm:flex-row items-center justify-between gap-3 font-body-sm text-body-sm text-on-surface-variant">
            <span id="logCount">
              Affichage de 6 événements sur 6
            </span>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1.5 rounded-full bg-surface-container-lowest text-outline cursor-not-allowed font-label-sm text-label-sm" disabled type="button">
                Précédent
              </button>
              <button className="px-3 py-1.5 rounded-full bg-surface-container-lowest text-outline cursor-not-allowed font-label-sm text-label-sm" disabled type="button">
                Suivant
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface dark:bg-inverse-surface flex items-center justify-around py-2 px-2 ambient-shadow">
      <a className="flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau de bord
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi du temps
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl text-primary font-bold" href="#">
        <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
          settings
        </span>
        <span className="font-label-sm text-label-sm">
          Paramètres
        </span>
      </a>
    </nav>
    </div>
  );
}
