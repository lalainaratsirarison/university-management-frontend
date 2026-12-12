/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_import_en_masse_csv_adm_35/code.html — ne pas éditer à la main. */
export default function ImportEnMasseCsvAdm35Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-2">
        <a className="w-11 h-11 rounded-2xl bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm transition-all duration-200 hover:scale-105" href="#" title="UniPortail">
          {"U"}
        </a>
      </div>
      <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4">
        <a className="group flex flex-col items-center justify-center w-12 h-12 rounded-2xl text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
          <span className="material-symbols-outlined">
            dashboard
          </span>
        </a>
        <a aria-current="page" className="group flex flex-col items-center justify-center w-12 h-12 rounded-2xl bg-surface-container-lowest ambient-shadow text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Étudiants">
          <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
            school
          </span>
        </a>
        <a className="group flex flex-col items-center justify-center w-12 h-12 rounded-2xl text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Emploi du temps">
          <span className="material-symbols-outlined">
            calendar_month
          </span>
        </a>
        <a className="group flex flex-col items-center justify-center w-12 h-12 rounded-2xl text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Notes & Examens">
          <span className="material-symbols-outlined">
            grading
          </span>
        </a>
      </nav>
      <div className="flex flex-col items-center gap-3">
        <a className="flex items-center justify-center w-11 h-11 rounded-2xl text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined">
            settings
          </span>
        </a>
        <a className="flex items-center justify-center w-11 h-11 rounded-2xl text-on-surface-variant dark:text-surface-variant hover:text-error hover:bg-error-container/40 transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2 flex items-center justify-around ambient-shadow">
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau de bord
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-primary font-bold" href="#">
        <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi du temps
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes & Examens
        </span>
      </a>
    </nav>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 sm:px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-6">
            <span className="font-headline-sm text-headline-sm font-bold tracking-tight text-on-surface dark:text-inverse-on-surface">
              {"UniPortail"}
            </span>
            <div className="hidden sm:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-72 ambient-shadow">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2">
                search
              </span>
              <input className="bg-transparent border-0 p-0 w-full font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant focus:ring-0" placeholder="Rechercher un étudiant, un cours..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="relative w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 ambient-shadow" type="button">
              <span className="material-symbols-outlined text-[20px]">
                notifications
              </span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 ambient-shadow" type="button">
              <span className="material-symbols-outlined text-[20px]">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover ambient-shadow" data-alt="Portrait éditorial professionnel d'un doyen d'université souriant, vêtu d'une veste sombre élégante sur un fond clair et minimaliste. Éclairage doux et naturel, palette neutre et raffinée cohérente avec le design UniPortail." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBH9_dx9vc5_vav-ddGFteSADlzrUulesl9lT6O09LpOYiDvMyXFM8HLZhKsNtBKWZCaGYfkyeQobaJEscQrFjD2JXvGgvjQAVslyzB-vjqf3x7VZYvGXy8k5GB-1eb3j_ESzbpi7JMuT_rUgmodiRFiNB7-ESnh8CQCrwkTx6ozHpmKky-bXGcz6FM2bLGorj0a-6Lp7PpdkVM3b_BpqLQGStnl4t4lH97e-zW1m0" />
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-4 space-y-6">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              {"ADM-35 · Étudiants & Inscriptions"}
            </div>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {"Import en masse d'étudiants"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              {"Importez rapidement une promotion complète depuis un fichier CSV, vérifiez le mappage des colonnes et validez les données avant l'inscription."}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg ambient-shadow hover:bg-surface-container-low transition-all duration-200" id="downloadTemplateBtn" type="button">
              <span className="material-symbols-outlined text-[20px]">
                download
              </span>
              {"Télécharger le modèle CSV"}
            </button>
          </div>
        </section>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow border-2 border-dashed border-outline-variant hover:border-primary transition-all duration-200 flex flex-col items-center justify-center text-center cursor-pointer min-h-[220px]" id="dropZone">
              <div className="w-14 h-14 rounded-2xl bg-surface-container-low flex items-center justify-center mb-4 text-primary">
                <span className="material-symbols-outlined text-[28px]">
                  upload_file
                </span>
              </div>
              <p className="font-title-md text-title-md text-on-surface mb-1">
                {"Glissez-déposez votre fichier CSV ici"}
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant mb-4">
                {"Format accepté : .csv (UTF-8, séparateur virgule ou point-virgule, max 10 Mo)"}
              </p>
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container text-on-surface font-label-lg text-label-lg hover:bg-surface-container-high transition-all duration-200">
                <span className="material-symbols-outlined text-[18px]">
                  folder_open
                </span>
                {"Parcourir les fichiers"}
              </span>
              <input accept=".csv" className="hidden" id="csvFileInput" type="file" />
            </div>
            <div className="bg-primary-container text-on-primary rounded-lg p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-2xl bg-tertiary-container text-tertiary-fixed-dim flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[24px]">
                    description
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-label-sm text-label-sm text-tertiary-fixed-dim">
                      Fichier sélectionné
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary-fixed-dim"></span>
                  </div>
                  <p className="font-title-md text-title-md text-on-primary truncate" id="selectedFileName">
                    {"etudiants_rentree_2025.csv (248 lignes)"}
                  </p>
                </div>
              </div>
              <button className="w-9 h-9 rounded-full bg-on-primary/10 hover:bg-on-primary/20 flex items-center justify-center text-on-primary transition-all duration-200 shrink-0" id="resetFileBtn" title="Changer de fichier" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  close
                </span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-7 bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    Mappage des colonnes
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    {"Associez les en-têtes de votre fichier CSV aux champs académiques d'UniPortail."}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm shrink-0">
                  <span className="material-symbols-outlined text-[16px] text-secondary">
                    auto_fix_high
                  </span>
                  {"Détection auto"}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-surface-container-low flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="block font-label-sm text-label-sm text-on-surface-variant">
                      Colonne CSV
                    </span>
                    <span className="font-title-md text-title-md text-on-surface truncate block">
                      nom_famille
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant text-[18px] shrink-0">
                    arrow_forward
                  </span>
                  <select className="rounded-xl bg-surface-container-lowest border-0 py-2 pl-3 pr-8 font-label-lg text-label-lg text-on-surface focus:ring-2 focus:ring-primary">
                    <option selected>
                      Nom
                    </option>
                    <option>
                      Prénom
                    </option>
                    <option>
                      Ignorer
                    </option>
                  </select>
                </div>
                <div className="p-3.5 rounded-2xl bg-surface-container-low flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="block font-label-sm text-label-sm text-on-surface-variant">
                      Colonne CSV
                    </span>
                    <span className="font-title-md text-title-md text-on-surface truncate block">
                      prenom
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant text-[18px] shrink-0">
                    arrow_forward
                  </span>
                  <select className="rounded-xl bg-surface-container-lowest border-0 py-2 pl-3 pr-8 font-label-lg text-label-lg text-on-surface focus:ring-2 focus:ring-primary">
                    <option selected>
                      Prénom
                    </option>
                    <option>
                      Nom
                    </option>
                    <option>
                      Ignorer
                    </option>
                  </select>
                </div>
                <div className="p-3.5 rounded-2xl bg-surface-container-low flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="block font-label-sm text-label-sm text-on-surface-variant">
                      Colonne CSV
                    </span>
                    <span className="font-title-md text-title-md text-on-surface truncate block">
                      courriel_univ
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant text-[18px] shrink-0">
                    arrow_forward
                  </span>
                  <select className="rounded-xl bg-surface-container-lowest border-0 py-2 pl-3 pr-8 font-label-lg text-label-lg text-on-surface focus:ring-2 focus:ring-primary">
                    <option selected>
                      Email institutionnel
                    </option>
                    <option>
                      Email personnel
                    </option>
                    <option>
                      Ignorer
                    </option>
                  </select>
                </div>
                <div className="p-3.5 rounded-2xl bg-surface-container-low flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <span className="block font-label-sm text-label-sm text-on-surface-variant">
                      Colonne CSV
                    </span>
                    <span className="font-title-md text-title-md text-on-surface truncate block">
                      code_filiere
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant text-[18px] shrink-0">
                    arrow_forward
                  </span>
                  <select className="rounded-xl bg-surface-container-lowest border-0 py-2 pl-3 pr-8 font-label-lg text-label-lg text-on-surface focus:ring-2 focus:ring-primary">
                    <option selected>
                      Filière / Programme
                    </option>
                    <option>
                      Niveau d'étude
                    </option>
                    <option>
                      Ignorer
                    </option>
                  </select>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-4 flex items-center justify-between text-on-surface-variant font-body-sm text-body-sm">
              <span>
                4 colonnes obligatoires mappées sur 4
              </span>
              <span className="inline-flex items-center gap-1 text-on-surface font-label-lg text-label-lg">
                <span className="material-symbols-outlined text-[18px] text-secondary">
                  check_circle
                </span>
                {"Schéma conforme"}
              </span>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Aperçu des données importées
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                {"Vérification automatique de l'intégrité des lignes avant création des comptes étudiants."}
              </p>
            </div>
            <div aria-label="Filtrer les lignes" className="inline-flex items-center p-1 rounded-full bg-surface-container-low self-start sm:self-auto" role="group">
              <button className="filter-btn px-4 py-1.5 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm transition-all duration-200" data-filter="all" type="button">
                {"Toutes (248)"}
              </button>
              <button className="filter-btn px-4 py-1.5 rounded-full text-on-surface-variant hover:text-on-surface font-label-sm text-label-sm transition-all duration-200" data-filter="valid" type="button">
                {"Valides (245)"}
              </button>
              <button className="filter-btn px-4 py-1.5 rounded-full text-on-surface-variant hover:text-on-surface font-label-sm text-label-sm transition-all duration-200" data-filter="error" type="button">
                {"Erreurs (3)"}
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-on-surface-variant font-label-sm text-label-sm border-b border-surface-container">
                  <th className="py-3 px-4">
                    Ligne
                  </th>
                  <th className="py-3 px-4">
                    Nom
                  </th>
                  <th className="py-3 px-4">
                    Prénom
                  </th>
                  <th className="py-3 px-4">
                    Email institutionnel
                  </th>
                  <th className="py-3 px-4">
                    Filière / Programme
                  </th>
                  <th className="py-3 px-4">
                    Statut de validation
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container font-body-md text-body-md" id="previewTableBody">
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-status="valid">
                  <td className="py-3.5 px-4 text-on-surface-variant">
                    #001
                  </td>
                  <td className="py-3.5 px-4 font-title-md text-title-md text-on-surface">
                    Lefèvre
                  </td>
                  <td className="py-3.5 px-4 text-on-surface">
                    Camille
                  </td>
                  <td className="py-3.5 px-4 text-on-surface-variant">
                    camille.lefevre@uniportail.fr
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-full bg-surface-container-low font-label-sm text-label-sm text-on-surface">
                      L3 Informatique
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed/60 text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[16px]">
                        check_circle
                      </span>
                      {"Valide"}
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-status="valid">
                  <td className="py-3.5 px-4 text-on-surface-variant">
                    #002
                  </td>
                  <td className="py-3.5 px-4 font-title-md text-title-md text-on-surface">
                    Benali
                  </td>
                  <td className="py-3.5 px-4 text-on-surface">
                    Yanis
                  </td>
                  <td className="py-3.5 px-4 text-on-surface-variant">
                    yanis.benali@uniportail.fr
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-full bg-surface-container-low font-label-sm text-label-sm text-on-surface">
                      M1 Droit des Affaires
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed/60 text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[16px]">
                        check_circle
                      </span>
                      {"Valide"}
                    </span>
                  </td>
                </tr>
                <tr className="bg-error-container/25 hover:bg-error-container/40 transition-colors" data-status="error">
                  <td className="py-3.5 px-4 text-on-error-container font-label-lg text-label-lg">
                    #003
                  </td>
                  <td className="py-3.5 px-4 font-title-md text-title-md text-on-surface">
                    Moreau
                  </td>
                  <td className="py-3.5 px-4 text-on-surface">
                    Lucas
                  </td>
                  <td className="py-3.5 px-4 text-error italic">
                    —
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-full bg-surface-container-low font-label-sm text-label-sm text-on-surface">
                      L1 Économie
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[16px]">
                        error
                      </span>
                      {"Erreur : email manquant"}
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-status="valid">
                  <td className="py-3.5 px-4 text-on-surface-variant">
                    #004
                  </td>
                  <td className="py-3.5 px-4 font-title-md text-title-md text-on-surface">
                    Diallo
                  </td>
                  <td className="py-3.5 px-4 text-on-surface">
                    Aïssatou
                  </td>
                  <td className="py-3.5 px-4 text-on-surface-variant">
                    aissatou.diallo@uniportail.fr
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-full bg-surface-container-low font-label-sm text-label-sm text-on-surface">
                      M2 Design Numérique
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed/60 text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[16px]">
                        check_circle
                      </span>
                      {"Valide"}
                    </span>
                  </td>
                </tr>
                <tr className="bg-error-container/25 hover:bg-error-container/40 transition-colors" data-status="error">
                  <td className="py-3.5 px-4 text-on-error-container font-label-lg text-label-lg">
                    #005
                  </td>
                  <td className="py-3.5 px-4 font-title-md text-title-md text-on-surface">
                    Rousseau
                  </td>
                  <td className="py-3.5 px-4 text-on-surface">
                    Chloé
                  </td>
                  <td className="py-3.5 px-4 text-on-surface-variant">
                    chloe.rousseau@uniportail.fr
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-full bg-surface-container-low font-label-sm text-label-sm text-on-surface">
                      L2 Psychologie
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[16px]">
                        error
                      </span>
                      {"Erreur : doublon"}
                    </span>
                  </td>
                </tr>
                <tr className="bg-error-container/25 hover:bg-error-container/40 transition-colors" data-status="error">
                  <td className="py-3.5 px-4 text-on-error-container font-label-lg text-label-lg">
                    #006
                  </td>
                  <td className="py-3.5 px-4 font-title-md text-title-md text-on-surface">
                    Nguyen
                  </td>
                  <td className="py-3.5 px-4 text-on-surface">
                    Minh
                  </td>
                  <td className="py-3.5 px-4 text-error italic">
                    —
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-full bg-surface-container-low font-label-sm text-label-sm text-on-surface">
                      L3 Mathématiques
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[16px]">
                        error
                      </span>
                      {"Erreur : email manquant"}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-5 sm:p-6 ambient-shadow flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">
                  verified
                </span>
              </div>
              <div>
                <p className="font-title-md text-title-md text-on-surface">
                  245 lignes valides
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Prêtes pour l'inscription
                </p>
              </div>
            </div>
            <div className="h-8 w-px bg-surface-container hidden sm:block"></div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-error-container text-on-error-container flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">
                  warning
                </span>
              </div>
              <div>
                <p className="font-title-md text-title-md text-error">
                  3 erreurs détectées
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Ces lignes seront ignorées lors de l'import
                </p>
              </div>
            </div>
          </div>
          <button className="w-full md:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 ambient-shadow" id="launchImportBtn" type="button">
            <span className="material-symbols-outlined text-[20px]">
              publish
            </span>
            {"Lancer l'importation (245 étudiants)"}
          </button>
        </section>
      </main>
    </div>
    <div className="fixed bottom-20 md:bottom-6 right-6 z-50 hidden items-center gap-3 px-5 py-3.5 rounded-2xl bg-primary-container text-on-primary ambient-shadow transition-all duration-300" id="toast">
      <span className="material-symbols-outlined text-tertiary-fixed-dim">
        check_circle
      </span>
      <span className="font-label-lg text-label-lg" id="toastMessage"></span>
    </div>
    </div>
  );
}
