/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_assiduit_de_l_tudiant/code.html — ne pas éditer à la main. */
export default function AssiduitDeLTudiantPage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="bg-surface dark:bg-inverse-surface flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40">
      <div className="flex flex-col items-center gap-2">
        <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight">
          {"U"}
        </div>
      </div>
      <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4">
        <a className="text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 w-12 h-12 rounded-2xl flex items-center justify-center" data-icon="dashboard" href="#" title="Tableau de bord">
          <span className="material-symbols-outlined">
            dashboard
          </span>
        </a>
        <a className="text-primary dark:text-inverse-primary font-bold bg-surface-container-lowest ambient-shadow hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 w-12 h-12 rounded-2xl flex items-center justify-center" data-icon="school" data-weight="fill" href="#" title="Étudiants">
          <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
            school
          </span>
        </a>
        <a className="text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 w-12 h-12 rounded-2xl flex items-center justify-center" data-icon="calendar_month" href="#" title="Emploi du temps">
          <span className="material-symbols-outlined">
            calendar_month
          </span>
        </a>
        <a className="text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 w-12 h-12 rounded-2xl flex items-center justify-center" data-icon="grading" href="#" title="Notes & Examens">
          <span className="material-symbols-outlined">
            grading
          </span>
        </a>
      </nav>
      <div className="flex flex-col items-center gap-3">
        <a className="text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 w-11 h-11 rounded-2xl flex items-center justify-center" data-icon="settings" href="#" title="Paramètres">
          <span className="material-symbols-outlined">
            settings
          </span>
        </a>
        <a className="text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 w-11 h-11 rounded-2xl flex items-center justify-center" data-icon="logout" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="pl-20 min-h-screen flex flex-col">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-8">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
              {"UniPortail"}
            </span>
            <div className="relative w-80 hidden md:block">
              <span className="material-symbols-outlined text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px]">
                search
              </span>
              <input className="w-full bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant font-body-md text-body-md pl-11 pr-4 py-2.5 rounded-full border border-outline-variant/30 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Rechercher un étudiant, un cours, un matricule..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 w-10 h-10 rounded-full flex items-center justify-center relative" data-icon="notifications" type="button">
              <span className="material-symbols-outlined">
                notifications
              </span>
              <span className="w-2 h-2 rounded-full bg-secondary-container absolute top-2.5 right-2.5"></span>
            </button>
            <button aria-label="Aide" className="text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 w-10 h-10 rounded-full flex items-center justify-center" data-icon="help_outline" type="button">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover bg-surface-container-high" data-alt="Portrait éditorial minimaliste du Doyen de l'université, homme d'âge mûr en costume sombre élégant, éclairage naturel doux sur fond gris clair neutre, style photographique moderne et épuré avec contraste net et palette noir, blanc et touches corail." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBj_rEBDUNhG3o3MEa9hvFSRlgFMnc1hvw1XjHcK3KtpMLTrCDB1E1NQ9KkgIq6lwYJ8K4v1gceDioxYNUOE5z6Ph9wgTFNN1gyRYXU-tth8nFR3hWDjTcV-VI-DKzjwAAuygLmmvcPO6tTcEE0-qxlYiuHaMUnK9d0BmBBg_ZZd0b_lajJCdklHyd3vWoadYbDfbrxJSAUtZkE9qsb4sd4ySk8wPiN1ymPuyCArAU" />
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-8 py-6 space-y-6 flex-1">
        <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 font-label-sm text-label-sm text-on-surface-variant">
          <a className="hover:text-on-surface transition-colors" href="#">
            Étudiants
          </a>
          <span className="material-symbols-outlined text-[16px]">
            chevron_right
          </span>
          <a className="hover:text-on-surface transition-colors" href="#">
            Licence 3 Informatique
          </a>
          <span className="material-symbols-outlined text-[16px]">
            chevron_right
          </span>
          <span className="text-on-surface font-semibold">
            Léa Moreau
          </span>
        </nav>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <img alt="Portrait de Léa Moreau" className="w-20 h-20 rounded-full object-cover bg-surface-container-high shrink-0" data-alt="Portrait photographique éditorial d'une jeune étudiante universitaire souriante, Léa Moreau, cheveux châtains, tenue décontractée chic, lumière naturelle douce sur fond blanc épuré, esthétique moderne et lumineuse." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXEfp5wJyzSaKBvOcOVoZ7V0zqxxeHFXkGANFppk_lmMPok_sGCqdGN1dkFjoyB8bR6VCKW_HFAwXtfpncJLBlbup3yABUZIsirbA2V32pC8Vpkn5PPxS1Uj9pw67_3FHB946bn6U6VmgBwW9LxKTO84qNKRSfu9_v6tt6gI5HaatEqaMAHEnM_rusKM67l1kCPwqdcSfdN83e4o9mj4FTvn4466HlYJkv4Pc7xYg" />
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="font-headline-md text-headline-md text-on-surface">
                    Léa Moreau
                  </h1>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    {"Inscrite"}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-on-surface-variant font-body-md text-body-md">
                  <span className="font-label-lg text-label-lg text-on-surface">
                    ETU-2025-0842
                  </span>
                  <span className="text-outline-variant">
                    •
                  </span>
                  <span>
                    Licence 3 Informatique
                  </span>
                  <span className="text-outline-variant">
                    •
                  </span>
                  <span>
                    lea.moreau@univ-portail.fr
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg text-label-lg transition-colors" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  edit
                </span>
                {"Modifier le profil"}
              </button>
              <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg transition-colors" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  picture_as_pdf
                </span>
                {"Exporter le relevé PDF"}
              </button>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 mt-8 pt-6 border-t border-surface-container">
            <a className="px-5 py-2.5 rounded-full font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors" href="#">
              {"Vue d'ensemble"}
            </a>
            <a className="px-5 py-2.5 rounded-full font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors" href="#">
              {"Relevé de notes"}
            </a>
            <a aria-current="page" className="px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-primary text-on-primary transition-colors" href="#">
              {"Assiduité"}
            </a>
            <a className="px-5 py-2.5 rounded-full font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors" href="#">
              {"Documents administratifs"}
            </a>
          </div>
        </section>
        <section aria-label="Indicateurs d'assiduité" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          <div className="bg-primary-container text-on-primary rounded-lg p-6 flex flex-col justify-between min-h-[156px]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-primary-fixed">
                Taux d'assiduité global
              </span>
              <span className="w-10 h-10 rounded-full bg-on-primary/10 flex items-center justify-center text-tertiary-fixed-dim">
                <span className="material-symbols-outlined text-[22px]">
                  verified
                </span>
              </span>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="font-headline-lg text-headline-lg text-on-primary">
                96%
              </span>
              <span className="font-label-sm text-label-sm px-2.5 py-1 rounded-full bg-tertiary-fixed-dim/20 text-tertiary-fixed-dim">
                {"Excellent"}
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between min-h-[156px]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Heures de présence
              </span>
              <span className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined text-[22px]">
                  schedule
                </span>
              </span>
            </div>
            <div className="mt-4">
              <div className="flex items-baseline gap-1.5">
                <span className="font-headline-md text-headline-md text-on-surface">
                  288h
                </span>
                <span className="font-body-md text-body-md text-on-surface-variant">
                  / 300h
                </span>
              </div>
              <div className="w-full h-1.5 bg-surface-container rounded-full mt-3 overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{"width": "96%"}}></div>
              </div>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between min-h-[156px]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Absences justifiées
              </span>
              <span className="w-10 h-10 rounded-full bg-tertiary-fixed/50 flex items-center justify-center text-on-tertiary-fixed">
                <span className="material-symbols-outlined text-[22px]">
                  assignment_turned_in
                </span>
              </span>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="font-headline-md text-headline-md text-on-surface">
                2
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                Total : 8h
              </span>
            </div>
          </div>
          <div className="bg-secondary-container text-on-secondary-fixed rounded-lg p-6 flex flex-col justify-between min-h-[156px]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-secondary-fixed">
                Absences injustifiées
              </span>
              <span className="w-10 h-10 rounded-full bg-on-secondary-fixed/10 flex items-center justify-center text-on-secondary-fixed">
                <span className="material-symbols-outlined text-[22px]">
                  event_busy
                </span>
              </span>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="font-headline-lg text-headline-lg text-on-secondary-fixed">
                0
              </span>
              <span className="font-label-sm text-label-sm px-2.5 py-1 rounded-full bg-on-secondary-fixed/10 text-on-secondary-fixed">
                {"Aucune alerte"}
              </span>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Historique des présences & absences
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
                Suivi détaillé par séance de cours, TD et TP
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <select aria-label="Sélectionner un semestre" className="appearance-none bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg text-label-lg pl-4 pr-10 py-2.5 rounded-full border-0 focus:ring-2 focus:ring-primary/20 cursor-pointer transition-colors">
                  <option value="s5">
                    Semestre 5 — 2025/2026
                  </option>
                  <option value="s4">
                    Semestre 4 — 2024/2025
                  </option>
                  <option value="s3">
                    Semestre 3 — 2024/2025
                  </option>
                </select>
                <span className="material-symbols-outlined text-[18px] text-on-surface-variant absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                  expand_more
                </span>
              </div>
              <div className="relative">
                <select aria-label="Filtrer par statut" className="appearance-none bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg text-label-lg pl-4 pr-10 py-2.5 rounded-full border-0 focus:ring-2 focus:ring-primary/20 cursor-pointer transition-colors" id="status-filter">
                  <option value="all">
                    Tous les statuts
                  </option>
                  <option value="Présent">
                    Présent
                  </option>
                  <option value="Absence justifiée">
                    Absence justifiée
                  </option>
                  <option value="Retard">
                    Retard
                  </option>
                </select>
                <span className="material-symbols-outlined text-[18px] text-on-surface-variant absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                  filter_list
                </span>
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-surface-container text-on-surface-variant font-label-sm text-label-sm">
                  <th className="py-3.5 px-4 font-semibold">
                    Date & Horaire
                  </th>
                  <th className="py-3.5 px-4 font-semibold">
                    Unité d'Enseignement / Cours
                  </th>
                  <th className="py-3.5 px-4 font-semibold">
                    Type
                  </th>
                  <th className="py-3.5 px-4 font-semibold">
                    Enseignant
                  </th>
                  <th className="py-3.5 px-4 font-semibold">
                    Statut
                  </th>
                  <th className="py-3.5 px-4 font-semibold text-right">
                    Justificatif
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low font-body-md text-body-md" id="attendance-tbody">
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-status="Présent">
                  <td className="py-4 px-4 whitespace-nowrap">
                    <div className="font-semibold text-on-surface">
                      18 Oct. 2025
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      08:30 — 10:30
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="font-semibold text-on-surface">
                      Algorithmique avancée
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      UE INFO-501 • Salle B204
                    </div>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                      CM
                    </span>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap text-on-surface-variant">
                    Pr. Marc Delacroix
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      {"Présent"}
                    </span>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap text-right text-on-surface-variant">
                    —
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-status="Absence justifiée">
                  <td className="py-4 px-4 whitespace-nowrap">
                    <div className="font-semibold text-on-surface">
                      16 Oct. 2025
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      14:00 — 18:00
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="font-semibold text-on-surface">
                      Bases de données relationnelles
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      UE INFO-502 • Labo Info 3
                    </div>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                      TP
                    </span>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap text-on-surface-variant">
                    Dr. Sophie Laurent
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                      {"Absence justifiée"}
                    </span>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap text-right">
                    <a className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface hover:text-secondary transition-colors" href="#">
                      <span className="material-symbols-outlined text-[16px]">
                        description
                      </span>
                      {"Certificat_medical.pdf"}
                    </a>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-status="Retard">
                  <td className="py-4 px-4 whitespace-nowrap">
                    <div className="font-semibold text-on-surface">
                      14 Oct. 2025
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      10:45 — 12:45
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="font-semibold text-on-surface">
                      Réseaux & Protocoles
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      UE INFO-503 • Salle A102
                    </div>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                      TD
                    </span>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap text-on-surface-variant">
                    M. Thomas Garnier
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      {"Retard (12 min)"}
                    </span>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap text-right text-on-surface-variant">
                    Transport
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-status="Présent">
                  <td className="py-4 px-4 whitespace-nowrap">
                    <div className="font-semibold text-on-surface">
                      11 Oct. 2025
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      09:00 — 12:00
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="font-semibold text-on-surface">
                      Génie Logiciel & Architecture
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      UE INFO-504 • Amphi Curie
                    </div>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                      CM
                    </span>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap text-on-surface-variant">
                    Pr. Claire Lefèvre
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      {"Présent"}
                    </span>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap text-right text-on-surface-variant">
                    —
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-status="Absence justifiée">
                  <td className="py-4 px-4 whitespace-nowrap">
                    <div className="font-semibold text-on-surface">
                      07 Oct. 2025
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      13:30 — 17:30
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="font-semibold text-on-surface">
                      Systèmes d'exploitation
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      UE INFO-505 • Labo Info 1
                    </div>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="px-2.5 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                      TP
                    </span>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap text-on-surface-variant">
                    Dr. Karim Benali
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                      {"Absence justifiée"}
                    </span>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap text-right">
                    <a className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface hover:text-secondary transition-colors" href="#">
                      <span className="material-symbols-outlined text-[16px]">
                        description
                      </span>
                      {"Convocation_exam.pdf"}
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
    </div>
  );
}
