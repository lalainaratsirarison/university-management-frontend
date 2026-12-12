/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_tats_vides_alertes_messages_syst_me/code.html — ne pas éditer à la main. */
export default function TatsVidesAlertesMessagesSystMePage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-8">
        <a className="w-11 h-11 rounded-2xl bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight transition-all duration-200 hover:scale-105" href="#" title="UniPortail — Administration">
          {"U"}
        </a>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4">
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
      <div className="flex flex-col items-center gap-4">
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-primary dark:text-inverse-primary font-bold bg-surface-container-lowest ambient-shadow transition-all duration-200" href="#" title="Paramètres">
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
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2 flex items-center justify-around ambient-shadow">
      <a className="flex flex-col items-center gap-1 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau de bord
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi du temps
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 p-2 text-primary font-bold" href="#">
        <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
          settings
        </span>
        <span className="font-label-sm text-label-sm">
          Paramètres
        </span>
      </a>
    </nav>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-16">
      <header className="w-full bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-6 flex-1">
            <div className="flex items-center gap-3">
              <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
                UniPortail
              </span>
              <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                {"Système de Design"}
              </span>
            </div>
            <div className="hidden sm:flex items-center relative max-w-xs w-full">
              <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-[20px]">
                search
              </span>
              <input className="w-full pl-10 pr-4 py-2 rounded-full bg-surface-container-lowest text-on-surface font-body-md text-body-md placeholder:text-outline border-0 ring-1 ring-outline-variant/40 focus:ring-2 focus:ring-primary focus:outline-none transition-all duration-200" placeholder="Rechercher un composant..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 relative" type="button">
              <span className="material-symbols-outlined">
                notifications
              </span>
              <span className="w-2 h-2 rounded-full bg-secondary-container absolute top-2.5 right-2.5"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-high ring-2 ring-surface-container-lowest">
              <img alt="Avatar du Doyen" className="w-full h-full object-cover" data-alt="A refined, editorial portrait of a university dean in smart casual attire, standing against a clean, soft light-gray minimalist architectural background. Natural diffused daylight illuminates the subject, reflecting the modern, warm, and structured Campus Moderne aesthetic with neutral whites, deep charcoal, and subtle warm tones." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbBmtf-N2lZ8y26Bc87eSNSExhu7vbVQTxxqDriIMs0-UA7eYiWI5p2uC92KouxZiSsGGLgbgiXXIRwAFmGAgMMX98VIMFJ2f1f2GZljQhnDDm2j5Iydao4b9nUEoEepLoEKcKSevJ7Q_AzpUwjBaKLfVRpHkTxCb6T50yObyk5p6RUecITtOjwJYZBcx0llgeG4VHK87vm2FkkhWnPaBnXWwdDY5RhU9tG-inVmw" />
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 pt-6 space-y-12">
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[16px]">
                palette
              </span>
              <span>
                Campus Moderne · v2.4
              </span>
            </div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
              {"États vides, alertes & messages système"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              {"Composants éditoriaux conçus pour guider les étudiants, enseignants et personnels administratifs avec clarté, sérénité et réactivité."}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a className="px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg ambient-shadow hover:bg-surface-container-low transition-all duration-200" href="#section-1">
              1. États vides
            </a>
            <a className="px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg ambient-shadow hover:bg-surface-container-low transition-all duration-200" href="#section-2">
              2. Alertes
            </a>
            <a className="px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg ambient-shadow hover:bg-surface-container-low transition-all duration-200" href="#section-3">
              3. Système
            </a>
          </div>
        </section>
        <section className="space-y-6" id="section-1">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-lg text-label-lg">
              1
            </span>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              États vides (Empty States)
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 bg-surface-container-lowest rounded-lg p-8 ambient-shadow flex flex-col items-center justify-center text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant">
                <span className="material-symbols-outlined text-[32px]">
                  person_search
                </span>
              </div>
              <div className="space-y-2 max-w-sm">
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Aucun étudiant trouvé
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {"Aucun dossier ne correspond aux critères de recherche ou aux filtres sélectionnés pour ce semestre."}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button className="px-6 py-3 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary transition-all duration-200" type="button">
                  {"Réinitialiser les filtres"}
                </button>
                <button className="px-6 py-3 rounded-full bg-surface-container text-on-surface font-label-lg text-label-lg hover:bg-surface-container-high transition-all duration-200" type="button">
                  {"Voir tous les étudiants"}
                </button>
              </div>
            </div>
            <div className="lg:col-span-6 bg-surface-container-lowest rounded-lg p-8 ambient-shadow flex flex-col items-center justify-center text-center space-y-5 relative overflow-hidden">
              <div className="relative w-20 h-20 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-tertiary-fixed/60"></div>
                <div className="relative w-14 h-14 rounded-2xl bg-tertiary-fixed-dim text-on-tertiary-fixed flex items-center justify-center rotate-3">
                  <span className="material-symbols-outlined text-[28px]" style={{"fontVariationSettings": "'FILL' 1"}}>
                    campaign
                  </span>
                </div>
              </div>
              <div className="space-y-2 max-w-sm">
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Aucune annonce publiée
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  {"Informez vos étudiants et collègues des prochaines conférences, délais d'inscription ou changements de salle."}
                </p>
              </div>
              <div className="pt-2">
                <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg hover:bg-tertiary-fixed transition-all duration-200" type="button">
                  <span className="material-symbols-outlined text-[20px]">
                    add
                  </span>
                  <span>
                    Créer une annonce
                  </span>
                </button>
              </div>
            </div>
            <div className="lg:col-span-12 bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center text-on-surface-variant shrink-0">
                  <span className="material-symbols-outlined text-[24px]">
                    event_busy
                  </span>
                </div>
                <div>
                  <h3 className="font-title-md text-title-md text-on-surface">
                    Aucun examen planifié cette semaine
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Votre calendrier d'évaluation est libre jusqu'au lundi suivant.
                  </p>
                </div>
              </div>
              <a className="inline-flex items-center gap-1.5 font-label-lg text-label-lg text-primary hover:text-secondary transition-colors duration-200 shrink-0" href="#">
                <span>
                  Planifier une session
                </span>
                <span className="material-symbols-outlined text-[18px]">
                  arrow_forward
                </span>
              </a>
            </div>
            <div className="lg:col-span-12 bg-surface-container-lowest rounded-lg p-8 ambient-shadow flex flex-col items-center justify-center text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-error-container flex items-center justify-center text-error">
                <span className="material-symbols-outlined text-[32px]">
                  lock
                </span>
              </div>
              <div className="space-y-2 max-w-sm">
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  404 — Page introuvable ou accès refusé
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Vous n'avez pas les autorisations nécessaires ou cette ressource n'existe plus.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button className="px-6 py-3 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary transition-all duration-200" type="button">
                  Retour au tableau de bord
                </button>
                <button className="px-6 py-3 rounded-full bg-surface-container text-on-surface font-label-lg text-label-lg hover:bg-surface-container-high transition-all duration-200" type="button">
                  Contacter le support
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="space-y-6" id="section-2">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-lg text-label-lg">
              2
            </span>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              Bannières d'alerte (Alert Banners)
            </h2>
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow space-y-4">
            <div className="rounded-2xl bg-surface-container-low p-4 md:p-5 flex items-start sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]">
                    info
                  </span>
                </div>
                <div>
                  <h3 className="font-title-md text-title-md text-on-surface">
                    Ouverture des inscriptions pédagogiques
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Les choix de modules optionnels pour le second semestre sont ouverts jusqu'au 15 octobre.
                  </p>
                </div>
              </div>
              <button aria-label="Fermer" className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all duration-200 shrink-0" type="button">
                <span className="material-symbols-outlined text-[20px]">
                  close
                </span>
              </button>
            </div>
            <div className="rounded-2xl bg-surface-container-low p-4 md:p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]">
                    check_circle
                  </span>
                </div>
                <div>
                  <h3 className="font-title-md text-title-md text-on-surface">
                    Relevé de notes validé
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Les notes du contrôle continu ont été publiées et transmises aux étudiants.
                  </p>
                </div>
              </div>
            </div>
            <div className="rounded-2xl bg-tertiary-fixed/50 p-4 md:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
                    warning
                  </span>
                </div>
                <div>
                  <h3 className="font-title-md text-title-md text-on-tertiary-fixed">
                    Pièces justificatives expirées
                  </h3>
                  <p className="font-body-md text-body-md text-on-tertiary-fixed-variant">
                    Votre attestation d'assurance responsabilité civile doit être renouvelée avant le 30 novembre.
                  </p>
                </div>
              </div>
              <button className="px-5 py-2.5 rounded-full bg-on-tertiary-fixed text-on-primary font-label-lg text-label-lg hover:opacity-90 transition-all duration-200 shrink-0 self-start sm:self-center" type="button">
                {"Mettre à jour"}
              </button>
            </div>
            <div className="rounded-2xl bg-error-container p-4 md:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-error text-on-error flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]">
                    error
                  </span>
                </div>
                <div>
                  <h3 className="font-title-md text-title-md text-on-error-container">
                    Échec de la synchronisation bancaire
                  </h3>
                  <p className="font-body-md text-body-md text-on-error-container">
                    Impossible de vérifier le paiement des frais de scolarité. Veuillez réessayer dans quelques instants.
                  </p>
                </div>
              </div>
              <button className="px-5 py-2.5 rounded-full bg-error text-on-error font-label-lg text-label-lg hover:opacity-90 transition-all duration-200 shrink-0 self-start sm:self-center" type="button">
                {"Réessayer"}
              </button>
            </div>
          </div>
        </section>
        <section className="space-y-6" id="section-3">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-lg text-label-lg">
              3
            </span>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              Messages système (System Messages)
            </h2>
          </div>
          <div className="space-y-6">
            <div className="w-full rounded-lg bg-primary-container text-on-primary p-6 md:px-8 md:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm w-fit">
                  <span className="material-symbols-outlined text-[16px]">
                    build
                  </span>
                  <span>
                    Maintenance
                  </span>
                </span>
                <p className="font-body-lg text-body-lg text-on-primary">
                  {"Une intervention technique est prévue ce dimanche de 02h00 à 04h00. L'accès aux examens en ligne sera temporairement suspendu."}
                </p>
              </div>
              <a className="font-label-lg text-label-lg text-tertiary-fixed-dim hover:underline shrink-0" href="#">
                {"En savoir plus"}
              </a>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 bg-surface-container-lowest rounded-lg p-6 ambient-shadow space-y-4">
                <h3 className="font-title-md text-title-md text-on-surface">
                  Statuts de synchronisation
                </h3>
                <div className="flex flex-wrap gap-3">
                  <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-surface-container text-on-surface-variant font-label-lg text-label-lg">
                    <span className="material-symbols-outlined text-[18px] text-error">
                      cloud_off
                    </span>
                    <span>
                      Mode hors-ligne · Modifications locales
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-primary text-on-primary font-label-lg text-label-lg">
                    <span className="material-symbols-outlined text-[18px] animate-spin">
                      sync
                    </span>
                    <span>
                      Synchronisation des notes...
                    </span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7 bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-secondary-fixed text-on-secondary-fixed-variant flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[24px]">
                      auto_awesome
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">
                        Nouvelle version disponible
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                        v2.5
                      </span>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant">
                      {"Découvrez le nouveau module de suivi d'assiduité et les exports PDF améliorés pour les conseils de classe."}
                    </p>
                  </div>
                </div>
                <button className="px-6 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 shrink-0 self-start sm:self-center" type="button">
                  {"Découvrir les nouveautés"}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
    </div>
  );
}
