/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_relev_de_notes_d_taill/code.html — ne pas éditer à la main. */
export default function RelevDeNotesDTaillPage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-1">
        <a className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm font-bold tracking-tight" href="#">
          {"U"}
        </a>
      </div>
      <nav aria-label="Navigation principale" className="flex flex-col items-center gap-6">
        <a className="p-3 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 flex items-center justify-center" href="#" title="Tableau de bord">
          <span className="material-symbols-outlined">
            dashboard
          </span>
        </a>
        <a aria-current="page" className="p-3 rounded-full bg-surface-container-lowest text-primary dark:text-inverse-primary font-bold ambient-shadow transition-all duration-200 flex items-center justify-center" href="#" title="Étudiants">
          <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
            school
          </span>
        </a>
        <a className="p-3 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 flex items-center justify-center" href="#" title="Emploi du temps">
          <span className="material-symbols-outlined">
            calendar_month
          </span>
        </a>
        <a className="p-3 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 flex items-center justify-center" href="#" title="Notes & Examens">
          <span className="material-symbols-outlined">
            grading
          </span>
        </a>
      </nav>
      <div className="flex flex-col items-center gap-4">
        <a className="p-3 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 flex items-center justify-center" href="#" title="Paramètres">
          <span className="material-symbols-outlined">
            settings
          </span>
        </a>
        <a className="p-3 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200 flex items-center justify-center" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="md:pl-20 pb-24 md:pb-12 min-h-screen flex flex-col">
      <header className="w-full bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-6 flex-1">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-full max-w-sm ambient-shadow">
              <span className="material-symbols-outlined text-on-surface-variant text-xl mr-2">
                search
              </span>
              <input className="bg-transparent border-none focus:ring-0 p-0 w-full font-body-md text-body-md text-on-surface placeholder:text-outline" placeholder="Rechercher un étudiant, une UE..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="p-2.5 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 relative" type="button">
              <span className="material-symbols-outlined">
                notifications
              </span>
              <span className="w-2 h-2 rounded-full bg-secondary-container absolute top-2.5 right-2.5"></span>
            </button>
            <button aria-label="Aide" className="p-2.5 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover bg-surface-container" data-alt="Portrait éditorial du Doyen de l'université, homme d'âge mûr souriant en costume sombre sur fond gris clair minimaliste, éclairage studio doux et naturel, style campus moderne épuré avec contraste noir et blanc" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMVgcdBhHXGLxmp8Hz8_DRzRH74JKqB46C7C4QXnX9n-EKWJP6AvV3LBm_Sw63nWD2yqTMvlPTUf81PnvtXs-y6z9e33nrJAJ0N0Os8blnEAQE14jUIX2-Zp_BdWxiv8TLO2GfLra2as1U9tvO-INuQCdZAOO4B2_7tMiRByyYvrAgYM7uq75sHGQ7GJgjIwKWdPfYhkyE7muvVvfq5RU4iaHJw6NOSPjsi_qHIUM" />
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 pt-2 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
            <a className="hover:text-on-surface transition-colors" href="#">
              Étudiants
            </a>
            <span className="material-symbols-outlined text-base text-outline">
              chevron_right
            </span>
            <a className="hover:text-on-surface transition-colors" href="#">
              Fiche détaillée
            </a>
            <span className="material-symbols-outlined text-base text-outline">
              chevron_right
            </span>
            <a className="hover:text-on-surface transition-colors" href="#">
              Léa Moreau
            </a>
            <span className="material-symbols-outlined text-base text-outline">
              chevron_right
            </span>
            <span className="text-on-surface font-semibold">
              Relevé de notes
            </span>
          </nav>
          <div className="flex flex-wrap items-center gap-3">
            <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg ambient-shadow hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-lg">
                edit
              </span>
              <span>
                Modifier le profil
              </span>
            </button>
            <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200" id="exportPdfBtn" type="button">
              <span className="material-symbols-outlined text-lg">
                picture_as_pdf
              </span>
              <span>
                Exporter le relevé PDF
              </span>
            </button>
          </div>
        </div>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <img alt="Léa Moreau" className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover bg-surface-container shrink-0" data-alt="Portrait studio lumineux d'une jeune étudiante française nommée Léa Moreau, cheveux châtains attachés, pull minimaliste noir, sourire confiant et chaleureux sur fond blanc pur, esthétique éditoriale campus moderne" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIQgLCke6oXZSRclzwaPxQeg3UoD2ykRDIErAZNBLeaTALa-vpZzxArk9MuELZeJijBdXKCkOLtPqY1vgIsgwBwXKdDJa_HRdN8sBS2iBv2XCdY4rQwpyYy0SepWODReSgURstaM1sjMNXG1ocZ7qVaEzmxC-gjgK56Ofs-t9G74NXe0AJcmnnJXTaIuuMkpq5zciLQqFDtpEqLdoJT3DocLlZs2G6dJ23-3vUgs0" />
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="font-headline-lg-mobile md:font-headline-md text-headline-lg-mobile md:text-headline-md text-on-surface">
                  Léa Moreau
                </h1>
                <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                  Inscrite
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-on-surface-variant font-body-md text-body-md">
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base">
                    badge
                  </span>
                  {"ETU-2025-0842"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base">
                    computer
                  </span>
                  {"Licence 3 Informatique"}
                </span>
              </div>
            </div>
          </div>
          <nav aria-label="Onglets du dossier étudiant" className="flex flex-wrap items-center gap-2 bg-surface-container-low p-1.5 rounded-full">
            <a className="px-4 py-2 rounded-full font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all duration-200" href="#">
              Vue d'ensemble
            </a>
            <a aria-current="page" className="px-4 py-2 rounded-full font-label-lg text-label-lg bg-primary text-on-primary transition-all duration-200" href="#">
              Relevé de notes
            </a>
            <a className="px-4 py-2 rounded-full font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all duration-200" href="#">
              Assiduité
            </a>
            <a className="px-4 py-2 rounded-full font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all duration-200" href="#">
              Documents administratifs
            </a>
          </nav>
        </section>
        <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div aria-label="Sélecteur de semestre" className="flex flex-wrap items-center gap-2" id="semesterTabs" role="tablist">
            <button className="semester-btn px-4 py-2 rounded-full font-label-lg text-label-lg bg-primary text-on-primary transition-all duration-200" data-semester="s5" type="button">
              {"Semestre 5 - En cours"}
            </button>
            <button className="semester-btn px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface ambient-shadow transition-all duration-200" data-semester="s4" type="button">
              {"Semestre 4 - Validé"}
            </button>
            <button className="semester-btn px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface ambient-shadow transition-all duration-200" data-semester="s3" type="button">
              {"Semestre 3 - Validé"}
            </button>
            <button className="semester-btn px-4 py-2 rounded-full font-label-lg text-label-lg bg-surface-container-lowest text-on-surface-variant hover:text-on-surface ambient-shadow transition-all duration-200" data-semester="all" type="button">
              {"Tous les semestres"}
            </button>
          </div>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            Année universitaire 2024–2025
          </span>
        </section>
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-primary-container text-on-primary rounded-lg p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm text-primary-fixed-dim">
                Moyenne du semestre
              </span>
              <span className="material-symbols-outlined text-tertiary-fixed-dim">
                analytics
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-headline-md text-headline-md" id="kpiAverage">
                15,4
              </span>
              <span className="font-body-md text-body-md text-primary-fixed-dim">
                / 20
              </span>
            </div>
          </div>
          <div className="bg-secondary-container text-on-secondary rounded-lg p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm text-on-secondary">
                Rang
              </span>
              <span className="material-symbols-outlined text-on-secondary">
                leaderboard
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-headline-md text-headline-md" id="kpiRank">
                4e
              </span>
              <span className="font-body-md text-body-md text-on-secondary">
                / 128
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest text-on-surface rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Crédits ECTS acquis
              </span>
              <span className="material-symbols-outlined text-secondary">
                verified
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-headline-md text-headline-md" id="kpiEcts">
                30
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                / 30
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest text-on-surface rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Décision du jury
              </span>
              <span className="material-symbols-outlined text-tertiary-fixed-dim" style={{"fontVariationSettings": "'FILL' 1"}}>
                workspace_premium
              </span>
            </div>
            <div>
              <span className="font-title-md text-title-md text-on-surface" id="kpiDecision">
                Admis · Mention Bien
              </span>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg ambient-shadow overflow-hidden">
          <div className="px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-surface-container-lowest">
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Relevé de notes détaillé
              </h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Unités d'Enseignement — Semestre 5 (Licence 3 Informatique)
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm w-fit">
              <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></span>
              {"Session 1"}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  <th className="py-3.5 px-6" scope="col">
                    Code & Intitulé de l'UE
                  </th>
                  <th className="py-3.5 px-4 text-right" scope="col">
                    Contrôle Continu (40%)
                  </th>
                  <th className="py-3.5 px-4 text-right" scope="col">
                    Examen Final (60%)
                  </th>
                  <th className="py-3.5 px-4 text-right" scope="col">
                    Moyenne UE
                  </th>
                  <th className="py-3.5 px-4 text-center" scope="col">
                    Coeff.
                  </th>
                  <th className="py-3.5 px-4 text-center" scope="col">
                    Crédits ECTS
                  </th>
                  <th className="py-3.5 px-6 text-right" scope="col">
                    Statut
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low font-body-md text-body-md">
                <tr className="hover:bg-surface-container-low/60 transition-colors">
                  <td className="py-4 px-6">
                    <div className="font-title-md text-title-md text-on-surface">
                      UE501
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Algorithmique avancée & Graphes
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right text-on-surface">
                    16,50
                  </td>
                  <td className="py-4 px-4 text-right text-on-surface">
                    15,50
                  </td>
                  <td className="py-4 px-4 text-right font-label-lg text-label-lg text-on-surface">
                    15,90
                  </td>
                  <td className="py-4 px-4 text-center text-on-surface-variant">
                    6
                  </td>
                  <td className="py-4 px-4 text-center text-on-surface">
                    6
                  </td>
                  <td className="py-4 px-6 text-right">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      Validé
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors">
                  <td className="py-4 px-6">
                    <div className="font-title-md text-title-md text-on-surface">
                      UE502
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Systèmes d'exploitation & Réseaux
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right text-on-surface">
                    14,00
                  </td>
                  <td className="py-4 px-4 text-right text-on-surface">
                    15,00
                  </td>
                  <td className="py-4 px-4 text-right font-label-lg text-label-lg text-on-surface">
                    14,60
                  </td>
                  <td className="py-4 px-4 text-center text-on-surface-variant">
                    6
                  </td>
                  <td className="py-4 px-4 text-center text-on-surface">
                    6
                  </td>
                  <td className="py-4 px-6 text-right">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      Validé
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors">
                  <td className="py-4 px-6">
                    <div className="font-title-md text-title-md text-on-surface">
                      UE503
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Bases de données & Big Data
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right text-on-surface">
                    15,50
                  </td>
                  <td className="py-4 px-4 text-right text-on-surface">
                    16,00
                  </td>
                  <td className="py-4 px-4 text-right font-label-lg text-label-lg text-on-surface">
                    15,80
                  </td>
                  <td className="py-4 px-4 text-center text-on-surface-variant">
                    6
                  </td>
                  <td className="py-4 px-4 text-center text-on-surface">
                    6
                  </td>
                  <td className="py-4 px-6 text-right">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      Validé
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors">
                  <td className="py-4 px-6">
                    <div className="font-title-md text-title-md text-on-surface">
                      UE504
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Génie Logiciel & Projet Web
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right text-on-surface">
                    17,00
                  </td>
                  <td className="py-4 px-4 text-right text-on-surface">
                    15,50
                  </td>
                  <td className="py-4 px-4 text-right font-label-lg text-label-lg text-on-surface">
                    16,10
                  </td>
                  <td className="py-4 px-4 text-center text-on-surface-variant">
                    8
                  </td>
                  <td className="py-4 px-4 text-center text-on-surface">
                    8
                  </td>
                  <td className="py-4 px-6 text-right">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      Validé
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors">
                  <td className="py-4 px-6">
                    <div className="font-title-md text-title-md text-on-surface">
                      UE505
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Anglais scientifique & Communication
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right text-on-surface">
                    14,50
                  </td>
                  <td className="py-4 px-4 text-right text-on-surface">
                    13,50
                  </td>
                  <td className="py-4 px-4 text-right font-label-lg text-label-lg text-on-surface">
                    13,90
                  </td>
                  <td className="py-4 px-4 text-center text-on-surface-variant">
                    4
                  </td>
                  <td className="py-4 px-4 text-center text-on-surface">
                    4
                  </td>
                  <td className="py-4 px-6 text-right">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      Validé
                    </span>
                  </td>
                </tr>
              </tbody>
              <tfoot>
                <tr className="bg-surface-container-low font-label-lg text-label-lg text-on-surface">
                  <td className="py-4 px-6" colSpan={3}>
                    Moyenne générale pondérée & Total ECTS
                  </td>
                  <td className="py-4 px-4 text-right font-headline-sm text-headline-sm text-on-surface">
                    15,40 / 20
                  </td>
                  <td className="py-4 px-4 text-center text-on-surface-variant">
                    30
                  </td>
                  <td className="py-4 px-4 text-center font-headline-sm text-headline-sm text-on-surface">
                    30 / 30
                  </td>
                  <td className="py-4 px-6 text-right">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary text-on-primary font-label-sm text-label-sm">
                      Admis
                    </span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest px-4 py-2 flex items-center justify-around ambient-shadow">
      <a className="flex flex-col items-center gap-1 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center gap-1 p-2 text-primary font-bold" href="#">
        <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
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
          Emploi
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes
        </span>
      </a>
    </nav>
    </div>
  );
}
