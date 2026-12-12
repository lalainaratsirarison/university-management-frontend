/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_exporter_des_donn_es_modale/code.html — ne pas éditer à la main. */
export default function ExporterDesDonnEsModalePage() {
  return (
    <div className="stitch-page min-h-screen">
    <div className="min-h-screen flex bg-surface">
      <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-10 bg-surface">
        <div className="flex flex-col items-center gap-6">
          <div className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm font-bold">
            {"U"}
          </div>
          <nav className="flex flex-col items-center gap-3 mt-4">
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" data-icon="dashboard" href="#" title="Tableau de bord">
              <span className="material-symbols-outlined">
                dashboard
              </span>
            </a>
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest text-primary font-bold ambient-shadow transition-all duration-200" data-icon="school" data-weight="fill" href="#" title="Étudiants">
              <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
                school
              </span>
            </a>
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" data-icon="calendar_month" href="#" title="Emploi du temps">
              <span className="material-symbols-outlined">
                calendar_month
              </span>
            </a>
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" data-icon="grading" href="#" title="Notes & Examens">
              <span className="material-symbols-outlined">
                grading
              </span>
            </a>
          </nav>
        </div>
        <div className="flex flex-col items-center gap-3">
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" data-icon="settings" href="#" title="Paramètres">
            <span className="material-symbols-outlined">
              settings
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" data-icon="logout" href="#" title="Déconnexion">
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
            <div className="hidden sm:flex items-center gap-2 bg-surface-container-lowest px-4 py-2 rounded-full w-72 ambient-shadow">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                search
              </span>
              <input className="bg-transparent border-none focus:ring-0 p-0 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant w-full" placeholder="Rechercher un étudiant..." readOnly type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant ambient-shadow">
              <span className="material-symbols-outlined text-[20px]">
                notifications
              </span>
            </button>
            <button className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant ambient-shadow">
              <span className="material-symbols-outlined text-[20px]">
                help_outline
              </span>
            </button>
            <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover ml-1" data-alt="Portrait éditorial moderne d'un doyen d'université souriant, lumière naturelle douce, fond neutre minimaliste blanc cassé, esthétique campus moderne et professionnelle." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAI8n8c_J2H2NzvCaMelyxZGM01G_QFJUK1hnABTu9lNjy7F9vBeoBeGyLF4Y4BX3FtzBrQXUH7ZICAHFThSbD12u9PPFFXIN64hQ30IOA_kW67UGI4pLrq89fUpQ7KJeqHCvP_VNMXyl-yE_EJZZHj2Vrldyvp3YbhQ6YF27XWX0SX_W0-5yCZU-HWPO2A2rIhvx9JVxeoKsjNYJLa-eZJ4AENX1l1Ai-bknXtJRk" />
          </div>
        </header>
        <main className="flex-1 px-8 py-6 max-w-7xl mx-auto w-full">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <p className="font-label-sm text-label-sm text-on-surface-variant mb-1">
                Administration académique
              </p>
              <h1 className="font-headline-lg text-headline-lg text-on-surface">
                Étudiants & Inscriptions
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-5 py-2.5 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg ambient-shadow flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">
                  download
                </span>
                {"Exporter"}
              </button>
              <button className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">
                  add
                </span>
                {"Nouvel étudiant"}
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-primary text-on-primary rounded-3xl p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-label-lg text-label-lg text-primary-fixed-dim">
                  Total inscrits
                </span>
                <span className="material-symbols-outlined text-tertiary-fixed-dim">
                  school
                </span>
              </div>
              <div className="mt-4">
                <p className="font-headline-lg text-headline-lg">
                  1 248
                </p>
                <p className="font-body-sm text-body-sm text-primary-fixed-dim mt-1">
                  +8,4 % ce semestre
                </p>
              </div>
            </div>
            <div className="bg-secondary-container text-on-secondary-fixed rounded-3xl p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-label-lg text-label-lg">
                  Dossiers en attente
                </span>
                <span className="material-symbols-outlined">
                  pending_actions
                </span>
              </div>
              <div className="mt-4">
                <p className="font-headline-lg text-headline-lg">
                  24
                </p>
                <p className="font-body-sm text-body-sm mt-1">
                  Validation requise avant vendredi
                </p>
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-3xl p-6 ambient-shadow flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-label-lg text-label-lg text-on-surface-variant">
                  Taux d'assiduité moyen
                </span>
                <span className="material-symbols-outlined text-on-tertiary-container">
                  verified
                </span>
              </div>
              <div className="mt-4">
                <p className="font-headline-lg text-headline-lg text-on-surface">
                  94,2 %
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  Toutes facultés confondues
                </p>
              </div>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-3xl p-6 ambient-shadow space-y-4">
            <div className="flex items-center justify-between pb-3">
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Résultats filtrés (24 étudiants)
              </h2>
              <span className="px-3 py-1 rounded-full bg-surface-container-low font-label-sm text-label-sm text-on-surface-variant">
                Faculté des Sciences
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-surface-container-low flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center font-label-lg text-label-lg">
                    CL
                  </div>
                  <div>
                    <p className="font-title-md text-title-md text-on-surface">
                      Camille Laurent
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Licence 3 • Informatique
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-surface-container-lowest font-label-sm text-label-sm text-on-surface">
                  Inscrite
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-surface-container-low flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center font-label-lg text-label-lg">
                    TM
                  </div>
                  <div>
                    <p className="font-title-md text-title-md text-on-surface">
                      Théo Moreau
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Master 1 • Data Science
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-surface-container-lowest font-label-sm text-label-sm text-on-surface">
                  Inscrit
                </span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/45 backdrop-blur-md transition-opacity duration-200" id="exportModalOverlay">
      <div aria-labelledby="modal-title" aria-modal="true" className="bg-surface-container-lowest w-full max-w-2xl rounded-3xl modal-shadow overflow-hidden flex flex-col max-h-[942px]" role="dialog">
        <div className="px-8 pt-7 pb-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-[24px]">
                download
              </span>
            </div>
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface" id="modal-title">
                Exporter des données
              </h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Configurez le format et le contenu de votre fichier
              </p>
            </div>
          </div>
          <button aria-label="Fermer la fenêtre" className="w-10 h-10 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-colors" id="closeModalBtn" type="button">
            <span className="material-symbols-outlined text-[20px]">
              close
            </span>
          </button>
        </div>
        <div className="px-8 py-2 overflow-y-auto space-y-6">
          <div>
            <h3 className="font-label-lg text-label-lg text-on-surface mb-3">
              Format d'exportation
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button className="format-card text-left p-4 rounded-2xl border-2 border-primary bg-surface-container-lowest transition-all duration-200 flex items-start gap-3.5 relative" data-format="excel" type="button">
                <div className="w-11 h-11 rounded-xl bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">
                    table_view
                  </span>
                </div>
                <div className="pr-5">
                  <p className="font-title-md text-title-md text-on-surface">
                    Excel (.xlsx)
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    Idéal pour l'analyse et les tableaux croisés
                  </p>
                </div>
                <span className="format-check material-symbols-outlined text-[20px] text-primary absolute top-4 right-4" style={{"fontVariationSettings": "'FILL' 1"}}>
                  check_circle
                </span>
              </button>
              <button className="format-card text-left p-4 rounded-2xl border-2 border-outline-variant/40 bg-surface-container-low/50 hover:bg-surface-container-low transition-all duration-200 flex items-start gap-3.5 relative" data-format="pdf" type="button">
                <div className="w-11 h-11 rounded-xl bg-secondary-fixed text-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">
                    picture_as_pdf
                  </span>
                </div>
                <div className="pr-5">
                  <p className="font-title-md text-title-md text-on-surface">
                    PDF (.pdf)
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    Document mis en page prêt pour l'impression
                  </p>
                </div>
                <span className="format-check material-symbols-outlined text-[20px] text-primary absolute top-4 right-4 hidden" style={{"fontVariationSettings": "'FILL' 1"}}>
                  check_circle
                </span>
              </button>
            </div>
          </div>
          <div>
            <h3 className="font-label-lg text-label-lg text-on-surface mb-3">
              Données à inclure
            </h3>
            <div className="bg-surface-container-low/70 rounded-2xl p-2 space-y-1">
              <label className="flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-surface-container-lowest cursor-pointer transition-colors">
                <span className="font-body-md text-body-md text-on-surface">
                  Informations personnelles et coordonnées
                </span>
                <input checked className="w-5 h-5 rounded-md border-outline-variant text-primary focus:ring-primary focus:ring-offset-0 cursor-pointer" type="checkbox" />
              </label>
              <label className="flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-surface-container-lowest cursor-pointer transition-colors">
                <span className="font-body-md text-body-md text-on-surface">
                  Statut d'inscription et faculté
                </span>
                <input checked className="w-5 h-5 rounded-md border-outline-variant text-primary focus:ring-primary focus:ring-offset-0 cursor-pointer" type="checkbox" />
              </label>
              <label className="flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-surface-container-lowest cursor-pointer transition-colors">
                <span className="font-body-md text-body-md text-on-surface">
                  Moyennes et résultats académiques
                </span>
                <input className="w-5 h-5 rounded-md border-outline-variant text-primary focus:ring-primary focus:ring-offset-0 cursor-pointer" type="checkbox" />
              </label>
              <label className="flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-surface-container-lowest cursor-pointer transition-colors">
                <span className="font-body-md text-body-md text-on-surface">
                  Taux d'assiduité
                </span>
                <input checked className="w-5 h-5 rounded-md border-outline-variant text-primary focus:ring-primary focus:ring-offset-0 cursor-pointer" type="checkbox" />
              </label>
            </div>
          </div>
          <div>
            <h3 className="font-label-lg text-label-lg text-on-surface mb-3">
              Périmètre
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="flex items-center gap-3 p-3.5 rounded-2xl bg-surface-container-low/70 hover:bg-surface-container-low cursor-pointer transition-colors has-[:checked]:bg-surface-container-lowest has-[:checked]:ring-2 has-[:checked]:ring-primary">
                <input checked className="w-4 h-4 text-primary border-outline-variant focus:ring-primary cursor-pointer" name="perimetre" type="radio" value="filtered" />
                <span className="font-body-md text-body-md text-on-surface">
                  Tous les résultats filtrés (24 étudiants)
                </span>
              </label>
              <label className="flex items-center gap-3 p-3.5 rounded-2xl bg-surface-container-low/70 hover:bg-surface-container-low cursor-pointer transition-colors has-[:checked]:bg-surface-container-lowest has-[:checked]:ring-2 has-[:checked]:ring-primary">
                <input className="w-4 h-4 text-primary border-outline-variant focus:ring-primary cursor-pointer" name="perimetre" type="radio" value="all" />
                <span className="font-body-md text-body-md text-on-surface">
                  Toute la base (1 248 étudiants)
                </span>
              </label>
            </div>
          </div>
        </div>
        <div className="px-8 py-6 mt-2 bg-surface-container-lowest flex items-center justify-end gap-3">
          <button className="px-6 py-3 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface font-label-lg text-label-lg transition-colors" id="cancelModalBtn" type="button">
            {"Annuler"}
          </button>
          <button className="px-6 py-3 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg flex items-center gap-2 transition-colors" id="downloadExportBtn" type="button">
            <span className="material-symbols-outlined text-[18px]">
              download
            </span>
            {"Télécharger l'export"}
          </button>
        </div>
      </div>
    </div>
    </div>
  );
}
