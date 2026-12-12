/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_maintenance_sauvegardes_adm_25/code.html — ne pas éditer à la main. */
export default function MaintenanceSauvegardesAdm25Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-8">
        <a className="w-11 h-11 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm font-bold shadow-sm transition-all duration-200 hover:scale-105" href="#" title="UniPortail · Administration">
          {"U"}
        </a>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-3">
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 group relative" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined">
              dashboard
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 group relative" href="#" title="Étudiants">
            <span className="material-symbols-outlined">
              school
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 group relative" href="#" title="Emploi du temps">
            <span className="material-symbols-outlined">
              calendar_month
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 group relative" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined">
              grading
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-3">
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest ambient-shadow text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
            settings
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-error hover:bg-error-container/40 transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md">
        <div className="flex justify-between items-center w-full px-4 sm:px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-6">
            <span className="font-headline-sm text-headline-sm font-extrabold tracking-tight text-on-surface dark:text-inverse-on-surface">
              {"UniPortail"}
            </span>
            <div className="hidden sm:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-72 ambient-shadow focus-within:ring-1 focus-within:ring-primary transition-all duration-200">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2">
                search
              </span>
              <input className="bg-transparent border-none p-0 w-full font-body-md text-body-md text-on-surface placeholder:text-outline focus:ring-0" placeholder="Rechercher une sauvegarde, un outil..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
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
            <div className="pl-2 flex items-center gap-3">
              <img className="w-10 h-10 rounded-full object-cover ambient-shadow" data-alt="Portrait éditorial professionnel du Doyen de l'université dans un bureau lumineux et minimaliste, éclairage naturel doux, arrière-plan neutre gris clair et blanc cassé, style photographique moderne et épuré cohérent avec l'esthétique éditoriale d'UniPortail." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD03zwfiNhQsnlTvheuQ9ar7MpYs_BgCy30BRvqbPp_C9jBb5eAPclhnWjswM-zUF5MGgBaJ_FDlV8AQe33Fo-XAiKc8B0GIbiESRUjJkqCGu4ya-QLzRvZs7NvKmGkjzodcl2VKD-FKnhc3i5Wo7TJ_DwThZE4K_cIMgIvkNAv6fWVcnGPX83SC4QnIkZtCCIIQdudObTptUrEbICKDboOw0Uw3zN9Arfl6h0V740" />
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-4 sm:pt-6 flex-1 space-y-8">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-lowest ambient-shadow">
              <span className="w-2 h-2 rounded-full bg-secondary-container"></span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                ADM-25 · Administration système
              </span>
            </div>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {"Maintenance & sauvegardes"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              {"Supervisez l'intégrité des données universitaires, planifiez vos points de restauration et optimisez les ressources du serveur."}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary transition-all duration-200 shadow-sm active:scale-95" id="btn-create-backup" type="button">
              <span className="material-symbols-outlined text-[20px] text-tertiary-fixed-dim">
                add
              </span>
              <span>
                + Créer une sauvegarde
              </span>
            </button>
          </div>
        </section>
        <section aria-label="Indicateurs clés" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-lg bg-primary-container text-on-primary p-6 sm:p-7 flex flex-col justify-between gap-6 relative overflow-hidden">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-label-sm text-label-sm text-on-primary-container">
                  Espace utilisé
                </span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-headline-md text-headline-md text-on-primary">
                    64,2 Go
                  </span>
                  <span className="font-body-md text-body-md text-on-primary-container">
                    / 100 Go
                  </span>
                </div>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-inverse-surface flex items-center justify-center text-tertiary-fixed-dim">
                <span className="material-symbols-outlined">
                  hard_drive
                </span>
              </div>
            </div>
            <div className="space-y-2.5">
              <div className="w-full h-2.5 rounded-full bg-inverse-surface overflow-hidden">
                <div className="h-full rounded-full bg-tertiary-fixed-dim" style={{"width": "64.2%"}}></div>
              </div>
              <div className="flex items-center justify-between font-body-sm text-body-sm text-on-primary-container">
                <span>
                  64,2 % occupé
                </span>
                <span>
                  35,8 Go disponibles
                </span>
              </div>
            </div>
          </div>
          <div className="rounded-lg bg-surface-container-lowest p-6 sm:p-7 ambient-shadow flex flex-col justify-between gap-6">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Dernière sauvegarde
                </span>
                <div className="mt-2 font-headline-md text-headline-md text-on-surface">
                  {"Aujourd'hui 03:00"}
                </div>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-surface-container-low flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined">
                  cloud_done
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-[16px]" style={{"fontVariationSettings": "'FILL' 1"}}>
                  check_circle
                </span>
                {"Complète · 14,8 Go"}
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                Auto-planifiée
              </span>
            </div>
          </div>
          <div className="rounded-lg bg-surface-container-lowest p-6 sm:p-7 ambient-shadow flex flex-col justify-between gap-6 transition-colors duration-200" id="maintenance-card">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Mode maintenance
                </span>
                <div className="mt-2 font-headline-md text-headline-md text-on-surface" id="maintenance-status-text">
                  {"Désactivé"}
                </div>
              </div>
              <button aria-checked="false" aria-label="Activer le mode maintenance" className="relative inline-flex h-8 w-14 shrink-0 cursor-pointer rounded-full bg-surface-container-high p-1 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary" id="maintenance-toggle" role="switch" type="button">
                <span className="pointer-events-none inline-block h-6 w-6 transform rounded-full bg-surface-container-lowest shadow-sm transition duration-200 translate-x-0" id="maintenance-toggle-knob"></span>
              </button>
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className="font-body-sm text-body-sm text-on-surface-variant" id="maintenance-desc">
                {"Portail accessible aux étudiants et enseignants."}
              </span>
            </div>
          </div>
        </section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-8 rounded-lg bg-surface-container-lowest p-6 sm:p-8 ambient-shadow space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Sauvegardes récentes
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                  Historique des points de restauration du système
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button className="px-3.5 py-1.5 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm" type="button">
                  Toutes
                </button>
                <button className="px-3.5 py-1.5 rounded-full bg-surface-container-low text-on-surface-variant hover:text-on-surface font-label-sm text-label-sm transition-colors" type="button">
                  Complètes
                </button>
                <button className="px-3.5 py-1.5 rounded-full bg-surface-container-low text-on-surface-variant hover:text-on-surface font-label-sm text-label-sm transition-colors" type="button">
                  Incrémentielles
                </button>
              </div>
            </div>
            <div className="overflow-x-auto -mx-6 sm:mx-0">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="text-on-surface-variant font-label-sm text-label-sm bg-surface-container-low/70">
                    <th className="py-3.5 px-4 rounded-l-2xl">
                      Date
                    </th>
                    <th className="py-3.5 px-4">
                      Type
                    </th>
                    <th className="py-3.5 px-4">
                      Taille
                    </th>
                    <th className="py-3.5 px-4">
                      Statut
                    </th>
                    <th className="py-3.5 px-4 rounded-r-2xl text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-low font-body-md text-body-md" id="backups-tbody">
                  <tr className="hover:bg-surface-container-low/40 transition-colors">
                    <td className="py-4 px-4">
                      <div className="font-title-md text-title-md text-on-surface">
                        Aujourd'hui, 03:00
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant">
                        bkp-20250512-0300
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                        {"Complète"}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-on-surface">
                      14,8 Go
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                        {"Succès"}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors" title="Télécharger" type="button">
                          <span className="material-symbols-outlined text-[20px]">
                            download
                          </span>
                        </button>
                        <button className="p-2 rounded-full text-on-surface-variant hover:text-secondary hover:bg-secondary-fixed/40 transition-colors" title="Restaurer" type="button">
                          <span className="material-symbols-outlined text-[20px]">
                            restore
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/40 transition-colors">
                    <td className="py-4 px-4">
                      <div className="font-title-md text-title-md text-on-surface">
                        Hier, 03:00
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant">
                        bkp-20250511-0300
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                        {"Incrémentielle"}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-on-surface">
                      1,4 Go
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                        {"Succès"}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors" title="Télécharger" type="button">
                          <span className="material-symbols-outlined text-[20px]">
                            download
                          </span>
                        </button>
                        <button className="p-2 rounded-full text-on-surface-variant hover:text-secondary hover:bg-secondary-fixed/40 transition-colors" title="Restaurer" type="button">
                          <span className="material-symbols-outlined text-[20px]">
                            restore
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/40 transition-colors">
                    <td className="py-4 px-4">
                      <div className="font-title-md text-title-md text-on-surface">
                        10 Mai 2025, 03:00
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant">
                        bkp-20250510-0300
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                        {"Incrémentielle"}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-on-surface">
                      2,1 Go
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                        {"Succès"}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors" title="Télécharger" type="button">
                          <span className="material-symbols-outlined text-[20px]">
                            download
                          </span>
                        </button>
                        <button className="p-2 rounded-full text-on-surface-variant hover:text-secondary hover:bg-secondary-fixed/40 transition-colors" title="Restaurer" type="button">
                          <span className="material-symbols-outlined text-[20px]">
                            restore
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/40 transition-colors">
                    <td className="py-4 px-4">
                      <div className="font-title-md text-title-md text-on-surface">
                        05 Mai 2025, 02:00
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant">
                        bkp-20250505-0200
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                        {"Complète"}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-on-surface">
                      14,5 Go
                    </td>
                    <td className="py-4 px-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                        {"Succès"}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors" title="Télécharger" type="button">
                          <span className="material-symbols-outlined text-[20px]">
                            download
                          </span>
                        </button>
                        <button className="p-2 rounded-full text-on-surface-variant hover:text-secondary hover:bg-secondary-fixed/40 transition-colors" title="Restaurer" type="button">
                          <span className="material-symbols-outlined text-[20px]">
                            restore
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
          <section className="lg:col-span-4 space-y-6">
            <div className="rounded-lg bg-surface-container-lowest p-6 sm:p-7 ambient-shadow space-y-5">
              <div>
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Outils de nettoyage
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                  Libérez de l'espace et optimisez les performances
                </p>
              </div>
              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-surface-container-low/70 flex items-center justify-between gap-4 hover:bg-surface-container-low transition-colors">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface shrink-0 ambient-shadow">
                      <span className="material-symbols-outlined text-[20px]">
                        cached
                      </span>
                    </div>
                    <div>
                      <div className="font-title-md text-title-md text-on-surface">
                        Vider le cache système
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant">
                        1,8 Go actuellement en cache
                      </div>
                    </div>
                  </div>
                  <button className="px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm hover:bg-primary-container hover:text-on-primary transition-colors ambient-shadow shrink-0" type="button">
                    {"Vider"}
                  </button>
                </div>
                <div className="p-4 rounded-2xl bg-surface-container-low/70 flex items-center justify-between gap-4 hover:bg-surface-container-low transition-colors">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface shrink-0 ambient-shadow">
                      <span className="material-symbols-outlined text-[20px]">
                        person_off
                      </span>
                    </div>
                    <div>
                      <div className="font-title-md text-title-md text-on-surface">
                        Purger les sessions expirées
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant">
                        1 248 jetons inactifs
                      </div>
                    </div>
                  </div>
                  <button className="px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm hover:bg-primary-container hover:text-on-primary transition-colors ambient-shadow shrink-0" type="button">
                    {"Purger"}
                  </button>
                </div>
                <div className="p-4 rounded-2xl bg-surface-container-low/70 flex items-center justify-between gap-4 hover:bg-surface-container-low transition-colors">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface shrink-0 ambient-shadow">
                      <span className="material-symbols-outlined text-[20px]">
                        delete_sweep
                      </span>
                    </div>
                    <div>
                      <div className="font-title-md text-title-md text-on-surface">
                        Nettoyer les fichiers temporaires
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant">
                        420 Mo de journaux & exports
                      </div>
                    </div>
                  </div>
                  <button className="px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm hover:bg-primary-container hover:text-on-primary transition-colors ambient-shadow shrink-0" type="button">
                    {"Nettoyer"}
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2 flex items-center justify-around ambient-shadow">
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Accueil
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Agenda
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-primary font-bold" href="#">
        <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
          settings
        </span>
        <span className="font-label-sm text-label-sm">
          Paramètres
        </span>
      </a>
    </nav>
    <div className="fixed bottom-20 md:bottom-8 right-4 sm:right-8 z-50 transform translate-y-6 opacity-0 pointer-events-none transition-all duration-300" id="toast">
      <div className="flex items-center gap-3 px-5 py-3.5 rounded-full bg-primary-container text-on-primary shadow-lg">
        <span className="material-symbols-outlined text-tertiary-fixed-dim text-[20px]" style={{"fontVariationSettings": "'FILL' 1"}}>
          check_circle
        </span>
        <span className="font-label-lg text-label-lg" id="toast-message">
          Action effectuée
        </span>
      </div>
    </div>
    </div>
  );
}
