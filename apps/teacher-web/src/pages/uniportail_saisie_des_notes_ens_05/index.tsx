/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_saisie_des_notes_ens_05/code.html — ne pas éditer à la main. */
export default function SaisieDesNotesEns05Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-8">
        <a className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm" href="#" title="UniPortail">
          {"U"}
        </a>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4">
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined" data-icon="dashboard">
              dashboard
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Étudiants">
            <span className="material-symbols-outlined" data-icon="school">
              school
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Emploi du temps">
            <span className="material-symbols-outlined" data-icon="calendar_month">
              calendar_month
            </span>
          </a>
          <a aria-current="page" className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest ambient-shadow text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined" data-icon="grading" style={{"fontVariationSettings": "'FILL' 1"}}>
              grading
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-4">
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined" data-icon="settings">
            settings
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined" data-icon="logout">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="md:pl-20 pb-24 md:pb-12 min-h-screen flex flex-col">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-6 flex-1">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-full max-w-md ambient-shadow">
              <span className="material-symbols-outlined text-on-surface-variant mr-2 text-lg" data-icon="search">
                search
              </span>
              <input className="bg-transparent border-none focus:ring-0 p-0 text-body-md font-body-md text-on-surface placeholder:text-outline w-full" placeholder="Rechercher un cours, un étudiant, une UE..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="w-10 h-10 rounded-full bg-surface-container-lowest ambient-shadow flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 relative" type="button">
              <span className="material-symbols-outlined" data-icon="notifications">
                notifications
              </span>
              <span className="w-2 h-2 rounded-full bg-secondary-container absolute top-2.5 right-2.5"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full bg-surface-container-lowest ambient-shadow flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined" data-icon="help_outline">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <div className="hidden lg:block text-right">
                <p className="font-label-lg text-label-lg text-on-surface leading-tight">
                  Prof. Marc Laurent
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Département Informatique
                </p>
              </div>
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover bg-surface-container-high" data-alt="Portrait éditorial professionnel d'un professeur d'université masculin d'environ quarante-cinq ans, lunettes fines, veste sombre minimaliste sur fond gris clair lumineux, style photographie de studio moderne et chaleureux, palette neutre noir et blanc cassé" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD23VwkyujojsDeMtA_4D10PrIlBR20NL_4l7aY6jhTZKwA-Lh_Dt6DaZjj9CSTkvnB5JCokmVPNEH1drr2BDjaDBTypsfI9fIUzrzOSEU5Rm0voSzFXzvHYJhgxGhWbYubKEUtFfOQTuVuxfSAqmQcQb4T1AZWlSY7aEtoF-z9tlKlhdkMwlSfiBfbC8LyAvWFng9W8v0tBjGDMGe77Q-wNG0VshZn3BoFH6AGdDE" />
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 space-y-6 flex-1">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest ambient-shadow font-label-sm text-label-sm text-on-surface-variant">
              <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></span>
              {"Espace Enseignant • Semestre de Printemps 2024–2025"}
            </span>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Saisie des notes
            </h1>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative bg-surface-container-lowest rounded-2xl ambient-shadow px-4 py-2.5 flex items-center gap-2 min-w-[280px] sm:min-w-[360px]">
              <span className="material-symbols-outlined text-on-surface-variant text-xl" data-icon="assignment">
                assignment
              </span>
              <select aria-label="Sélectionner une évaluation" className="bg-transparent border-none focus:ring-0 p-0 pr-6 font-label-lg text-label-lg text-on-surface w-full cursor-pointer">
                <option selected>
                  Partiel d'Algorithmique Avancée — L3 Informatique • Coeff. 2 • Barème /20
                </option>
                <option>
                  TP Structures de Données — L3 Informatique • Coeff. 1 • Barème /20
                </option>
                <option>
                  Projet Compilation — M1 Informatique • Coeff. 3 • Barème /20
                </option>
              </select>
            </div>
            <div className="flex items-center gap-2.5">
              <button className="px-5 py-3 rounded-full bg-surface-container-lowest ambient-shadow font-label-lg text-label-lg text-on-surface hover:bg-surface-container-low transition-all duration-200 whitespace-nowrap" id="btn-draft" type="button">
                {"Enregistrer le brouillon"}
              </button>
              <button className="px-6 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 flex items-center justify-center gap-2 whitespace-nowrap" id="btn-submit" type="button">
                <span className="material-symbols-outlined text-lg" data-icon="lock">
                  lock
                </span>
                {"Soumettre et verrouiller"}
              </button>
            </div>
          </div>
        </section>
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Copies évaluées
              </span>
              <span className="w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined text-lg" data-icon="fact_check">
                  fact_check
                </span>
              </span>
            </div>
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-headline-md text-headline-md text-on-surface" id="kpi-graded">
                  44
                </span>
                <span className="font-body-lg text-body-lg text-on-surface-variant">
                  / 68
                </span>
              </div>
              <div className="w-full h-2 bg-surface-container rounded-full mt-3 overflow-hidden">
                <div className="h-full bg-primary rounded-full transition-all duration-300" id="kpi-progress" style={{"width": "65%"}}></div>
              </div>
            </div>
          </div>
          <div className="bg-primary-container text-on-primary rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-primary-fixed-dim">
                Moyenne provisoire
              </span>
              <span className="w-9 h-9 rounded-full bg-inverse-surface flex items-center justify-center text-tertiary-fixed-dim">
                <span className="material-symbols-outlined text-lg" data-icon="analytics">
                  analytics
                </span>
              </span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-headline-md text-headline-md text-on-primary" id="kpi-avg">
                13,4
              </span>
              <span className="font-body-lg text-body-lg text-primary-fixed-dim">
                / 20
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Note max / min
              </span>
              <span className="w-9 h-9 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed">
                <span className="material-symbols-outlined text-lg" data-icon="swap_vert">
                  swap_vert
                </span>
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-headline-md text-headline-md text-on-surface">
                18,5
              </span>
              <span className="font-body-lg text-body-lg text-on-surface-variant">
                / 06,5
              </span>
            </div>
          </div>
          <div className="bg-secondary-container text-on-secondary-fixed rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-secondary-fixed">
                Échéance de saisie
              </span>
              <span className="px-2.5 py-1 rounded-full bg-on-secondary-fixed text-on-primary font-label-sm text-label-sm">
                {"J-3"}
              </span>
            </div>
            <div>
              <p className="font-headline-sm text-headline-sm text-on-secondary-fixed">
                21 Mars 2025
              </p>
              <p className="font-body-sm text-body-sm text-on-secondary-fixed-variant mt-0.5">
                Verrouillage automatique à 23h59
              </p>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg ambient-shadow overflow-hidden">
          <div className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-surface-container-lowest">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1">
              <div className="relative flex items-center bg-surface-container-low rounded-xl px-3.5 py-2.5 w-full sm:max-w-xs">
                <span className="material-symbols-outlined text-on-surface-variant mr-2 text-lg" data-icon="search">
                  search
                </span>
                <input className="bg-transparent border-none focus:ring-0 p-0 font-body-md text-body-md text-on-surface placeholder:text-outline w-full" id="student-search" placeholder="Nom ou N° étudiant..." type="text" />
              </div>
              <div aria-label="Filtrer les étudiants" className="flex flex-wrap items-center gap-2" role="group">
                <button className="filter-pill px-4 py-2 rounded-full font-label-sm text-label-sm bg-primary text-on-primary transition-all duration-200" data-filter="all" type="button">
                  Tous
                </button>
                <button className="filter-pill px-4 py-2 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-all duration-200" data-filter="graded" type="button">
                  Saisis
                </button>
                <button className="filter-pill px-4 py-2 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-all duration-200" data-filter="pending" type="button">
                  À saisir
                </button>
                <button className="filter-pill px-4 py-2 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-all duration-200" data-filter="absent" type="button">
                  Absents
                </button>
              </div>
            </div>
            <button className="px-4 py-2.5 rounded-full bg-surface-container-low hover:bg-surface-container font-label-lg text-label-lg text-on-surface flex items-center justify-center gap-2 transition-all duration-200 whitespace-nowrap" type="button">
              <span className="material-symbols-outlined text-lg" data-icon="upload_file">
                upload_file
              </span>
              {"Importer CSV"}
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  <th className="py-3.5 px-6">
                    Étudiant
                  </th>
                  <th className="py-3.5 px-4">
                    Statut
                  </th>
                  <th className="py-3.5 px-4">
                    Note /20
                  </th>
                  <th className="py-3.5 px-4">
                    Appréciation
                  </th>
                  <th className="py-3.5 px-6 text-right">
                    Dernière modification
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container" id="grades-tbody">
                <tr className="student-row hover:bg-surface-container-low/50 transition-colors" data-name="camille dupont 22401842" data-status="graded">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img alt="Camille Dupont" className="w-10 h-10 rounded-full object-cover bg-surface-container" data-alt="Portrait étudiante universitaire souriante, jeune femme aux cheveux châtains attachés, pull minimaliste beige clair, éclairage naturel doux de campus moderne, fond neutre lumineux" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6TPVdJ0N_mqtMNNeXXwaAPi2YkBe50mR_bohonnJbKEYLlvIhFhEIX4FaoFMa4j_33RAL6JKXJQBAIVa4qjrK7P5m7dgVhTZBejykrA8BYdY6kr9Cczly07yfLDmmDZwy4yldsGhDygyPVLN6uQwJvBJ5aU3jyalo2IOO4ucAY9UVemRWVeikzSt2g_Ka5tblFnHtNe4EMi1o8unqn7T99x7H19vZBTG3Cua8z34" />
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Camille Dupont
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          N° 22401842
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <select className="status-select rounded-full bg-surface-container-low border-none font-label-sm text-label-sm text-on-surface py-1.5 pl-3 pr-8 focus:ring-1 focus:ring-primary">
                      <option selected>
                        Présent
                      </option>
                      <option>
                        Absent justifié
                      </option>
                      <option>
                        Absent injustifié
                      </option>
                    </select>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <input className="grade-input w-24 rounded-xl bg-surface-container-lowest border border-outline-variant/40 px-3 py-2 font-title-md text-title-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary" max="20" min="0" step="0.5" type="number" value="16.5" />
                      <span className="material-symbols-outlined text-primary text-lg valid-icon" data-icon="check_circle">
                        check_circle
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <input className="w-full min-w-[200px] rounded-xl bg-surface-container-low border-none px-3 py-2 font-body-md text-body-md text-on-surface focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary" type="text" value="Très bonne maîtrise des graphes" />
                  </td>
                  <td className="py-4 px-6 text-right font-body-sm text-body-sm text-on-surface-variant">
                    {"Aujourd'hui, 14:12"}
                  </td>
                </tr>
                <tr className="student-row hover:bg-surface-container-low/50 transition-colors" data-name="lucas benali 22402109" data-status="graded">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img alt="Lucas Benali" className="w-10 h-10 rounded-full object-cover bg-surface-container" data-alt="Portrait étudiant universitaire jeune homme cheveux courts bouclés, sweat-shirt sombre minimaliste, lumière naturelle douce, fond gris très clair épuré" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBblBWEw3pAyZ4AjttopiB7-5uLI7ATAi4s59LzRr50COr21S9e5m7-fa43-twxXX2XEpuh1206bBdY9kOuicY6IEOId0WgJKtkKD2lKVNR7kygQKXlpz7wIzJ4NrllIuBkZ_9uALp4BHEuOwY40V1nQYuGr-Bg68lriC2yo_EWiRsZIdr3l0iHcWYl1Cj7SEpmKT6TGqwoD228X4OuyDHpBUdkVu4olBDsJjyXr0k" />
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Lucas Benali
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          N° 22402109
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <select className="status-select rounded-full bg-surface-container-low border-none font-label-sm text-label-sm text-on-surface py-1.5 pl-3 pr-8 focus:ring-1 focus:ring-primary">
                      <option selected>
                        Présent
                      </option>
                      <option>
                        Absent justifié
                      </option>
                      <option>
                        Absent injustifié
                      </option>
                    </select>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <input className="grade-input w-24 rounded-xl bg-surface-container-lowest border border-outline-variant/40 px-3 py-2 font-title-md text-title-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary" max="20" min="0" step="0.5" type="number" value="14.0" />
                      <span className="material-symbols-outlined text-primary text-lg valid-icon" data-icon="check_circle">
                        check_circle
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <input className="w-full min-w-[200px] rounded-xl bg-surface-container-low border-none px-3 py-2 font-body-md text-body-md text-on-surface focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary" type="text" value="Raisonnement solide, complexité à revoir" />
                  </td>
                  <td className="py-4 px-6 text-right font-body-sm text-body-sm text-on-surface-variant">
                    {"Aujourd'hui, 14:08"}
                  </td>
                </tr>
                <tr className="student-row hover:bg-surface-container-low/50 transition-colors" data-name="ines moreau 22401577" data-status="pending">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img alt="Inès Moreau" className="w-10 h-10 rounded-full object-cover bg-surface-container" data-alt="Portrait étudiante universitaire jeune femme aux cheveux noirs lisses, chemise blanche minimaliste, expression concentrée et chaleureuse, fond clair uniforme" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACG7JCS5h8Nl7WisKPfANBxk5_zcrJ3HOG_68wbMOpgzXeHZm6vPvamE-0apN79do_4POG8i8YzB5wZxAl3Wx1VyYpL-69w_1FiSE_xuV-lWiUw0WHeHMdJpfeMudZJL__dq7MN1j3JlTWowJLqhXcgn8ien43TUOy5GKs8Vh4ghs6X6LvwBA1A5Uw9Shj2D_T6BZq1PD9eI62U-PdYEgDN9gGuCNbMIR20B_WdeM" />
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Inès Moreau
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          N° 22401577
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <select className="status-select rounded-full bg-surface-container-low border-none font-label-sm text-label-sm text-on-surface py-1.5 pl-3 pr-8 focus:ring-1 focus:ring-primary">
                      <option selected>
                        Présent
                      </option>
                      <option>
                        Absent justifié
                      </option>
                      <option>
                        Absent injustifié
                      </option>
                    </select>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <input className="grade-input w-24 rounded-xl bg-surface-container-lowest border border-secondary-container px-3 py-2 font-title-md text-title-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary" max="20" min="0" placeholder="—" step="0.5" type="number" />
                      <span className="material-symbols-outlined text-secondary text-lg valid-icon" data-icon="pending">
                        pending
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <input className="w-full min-w-[200px] rounded-xl bg-surface-container-low border-none px-3 py-2 font-body-md text-body-md text-on-surface placeholder:text-outline focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary" placeholder="Ajouter une appréciation..." type="text" />
                  </td>
                  <td className="py-4 px-6 text-right font-body-sm text-body-sm text-outline">
                    {"Non saisi"}
                  </td>
                </tr>
                <tr className="student-row hover:bg-surface-container-low/50 transition-colors" data-name="theo mercier 22403012" data-status="absent">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img alt="Théo Mercier" className="w-10 h-10 rounded-full object-cover bg-surface-container" data-alt="Portrait étudiant universitaire jeune homme blond avec lunettes légères, pull gris chiné, éclairage doux naturel de campus, fond blanc cassé minimaliste" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOS3FM4AJfCDIaurUUdv8RoeCaH5-ioeMQf-VGsZGVZACJ2mpXtdxwca-iZskVJ7CcL4pVVcaQibIg2LOZAd_GzFICAf1eDj6N3N8ruOzqQaWgwaU6fEBZJ40kuJzT5KuskR2KbP9GMCy1V9zRPEZieVCcdyMjblzTFXgLBhdtImY1EaibD2T1NhBXvbU2-CFhaYtwNRGby6qb3MtM3ZmT-K0vYMQYE35W-Ol36t0" />
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Théo Mercier
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          N° 22403012
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <select className="status-select rounded-full bg-secondary-fixed border-none font-label-sm text-label-sm text-on-secondary-fixed py-1.5 pl-3 pr-8 focus:ring-1 focus:ring-secondary">
                      <option>
                        Présent
                      </option>
                      <option selected>
                        Absent justifié
                      </option>
                      <option>
                        Absent injustifié
                      </option>
                    </select>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <input className="grade-input w-24 rounded-xl bg-surface-container border-none px-3 py-2 font-title-md text-title-md text-outline cursor-not-allowed" disabled placeholder="ABS" type="number" />
                      <span className="material-symbols-outlined text-on-surface-variant text-lg" data-icon="event_busy">
                        event_busy
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <input className="w-full min-w-[200px] rounded-xl bg-surface-container-low border-none px-3 py-2 font-body-md text-body-md text-on-surface focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary" type="text" value="Justificatif médical validé" />
                  </td>
                  <td className="py-4 px-6 text-right font-body-sm text-body-sm text-on-surface-variant">
                    {"Hier, 17:45"}
                  </td>
                </tr>
                <tr className="student-row hover:bg-surface-container-low/50 transition-colors" data-name="amina diallo 22401934" data-status="graded">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img alt="Amina Diallo" className="w-10 h-10 rounded-full object-cover bg-surface-container" data-alt="Portrait étudiante universitaire jeune femme noire souriante, tresses élégantes, veste moutarde douce, lumière naturelle chaleureuse, fond neutre clair" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfYkY5ph-JXK-_C1URDVVnDDhEUE5eqVJl9erI6n_dNALovro36_w1Gr9jVcdm6gDGT_Mk-3u1klryBt8VGUOGXhVLlCHwTsx4vQF5dYkinUPCh0gBpTAeLxl2qc84uXxERLpe-rB2epHauhrdP-sTUd-tbzhN6hIZN--6cRtKDZojxQjY2scSulnwUkXkn6sP-Q_o6zLnV3WvM9cJgLFrqlzNrso4p14sUdDNEpM" />
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Amina Diallo
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          N° 22401934
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <select className="status-select rounded-full bg-surface-container-low border-none font-label-sm text-label-sm text-on-surface py-1.5 pl-3 pr-8 focus:ring-1 focus:ring-primary">
                      <option selected>
                        Présent
                      </option>
                      <option>
                        Absent justifié
                      </option>
                      <option>
                        Absent injustifié
                      </option>
                    </select>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <input className="grade-input w-24 rounded-xl bg-surface-container-lowest border border-outline-variant/40 px-3 py-2 font-title-md text-title-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary" max="20" min="0" step="0.5" type="number" value="18.5" />
                      <span className="material-symbols-outlined text-primary text-lg valid-icon" data-icon="check_circle">
                        check_circle
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <input className="w-full min-w-[200px] rounded-xl bg-surface-container-low border-none px-3 py-2 font-body-md text-body-md text-on-surface focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary" type="text" value="Excellent devoir, code optimal" />
                  </td>
                  <td className="py-4 px-6 text-right font-body-sm text-body-sm text-on-surface-variant">
                    {"Aujourd'hui, 13:50"}
                  </td>
                </tr>
                <tr className="student-row hover:bg-surface-container-low/50 transition-colors" data-name="hugo lefebvre 22402481" data-status="graded">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img alt="Hugo Lefebvre" className="w-10 h-10 rounded-full object-cover bg-surface-container" data-alt="Portrait étudiant universitaire jeune homme cheveux bruns mi-longs, t-shirt noir sous chemise ouverte claire, style éditorial moderne, fond gris clair" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_KwUlOM5uiOStlCHepIBVASPMh-ja3mnrkE6z1XQyezhLD9xyBC4dJ3Ln-5imns_vtda19wV8jAO6hlzrx_v29CC4LFvtFF1vJbTXtP2aADRBBHRsDsTB1R4ZUXlWEcjvIdVbA0MJx4UFHHNZc2eR5d6KptxpjEtO7h-oO_3O1DR3j_15XiAz4hlIUzG1G2QLhUGbXokr8Kg7qZHsnnw1rAI6tXfCgfmvERr5azM" />
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Hugo Lefebvre
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          N° 22402481
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <select className="status-select rounded-full bg-surface-container-low border-none font-label-sm text-label-sm text-on-surface py-1.5 pl-3 pr-8 focus:ring-1 focus:ring-primary">
                      <option selected>
                        Présent
                      </option>
                      <option>
                        Absent justifié
                      </option>
                      <option>
                        Absent injustifié
                      </option>
                    </select>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <input className="grade-input w-24 rounded-xl bg-surface-container-lowest border border-outline-variant/40 px-3 py-2 font-title-md text-title-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary" max="20" min="0" step="0.5" type="number" value="11.5" />
                      <span className="material-symbols-outlined text-primary text-lg valid-icon" data-icon="check_circle">
                        check_circle
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <input className="w-full min-w-[200px] rounded-xl bg-surface-container-low border-none px-3 py-2 font-body-md text-body-md text-on-surface focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary" type="text" value="Ensemble correct, manque de rigueur" />
                  </td>
                  <td className="py-4 px-6 text-right font-body-sm text-body-sm text-on-surface-variant">
                    {"Aujourd'hui, 13:22"}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 bg-surface-container-low flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 font-body-sm text-body-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-base text-primary" data-icon="cloud_done">
                cloud_done
              </span>
              <span id="autosave-text">
                Dernière sauvegarde il y a 2 min
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-body-sm text-body-sm text-on-surface-variant mr-2">
                Page 1 sur 12
              </span>
              <button aria-label="Page précédente" className="w-9 h-9 rounded-full bg-surface-container-lowest ambient-shadow flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors" type="button">
                <span className="material-symbols-outlined text-lg" data-icon="chevron_left">
                  chevron_left
                </span>
              </button>
              <button className="w-9 h-9 rounded-full bg-primary text-on-primary font-label-sm text-label-sm flex items-center justify-center" type="button">
                1
              </button>
              <button className="w-9 h-9 rounded-full bg-surface-container-lowest ambient-shadow font-label-sm text-label-sm text-on-surface hover:bg-surface-container transition-colors" type="button">
                2
              </button>
              <button className="w-9 h-9 rounded-full bg-surface-container-lowest ambient-shadow font-label-sm text-label-sm text-on-surface hover:bg-surface-container transition-colors" type="button">
                3
              </button>
              <button aria-label="Page suivante" className="w-9 h-9 rounded-full bg-surface-container-lowest ambient-shadow flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors" type="button">
                <span className="material-symbols-outlined text-lg" data-icon="chevron_right">
                  chevron_right
                </span>
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 bg-surface-container-lowest ambient-shadow z-40 px-4 py-2 flex items-center justify-around">
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined" data-icon="dashboard">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined" data-icon="school">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined" data-icon="calendar_month">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center gap-1 py-1 px-3 text-primary font-bold" href="#">
        <span className="material-symbols-outlined" data-icon="grading" style={{"fontVariationSettings": "'FILL' 1"}}>
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes
        </span>
      </a>
    </nav>
    <div className="fixed bottom-20 md:bottom-6 right-6 bg-primary-container text-on-primary px-5 py-3 rounded-full ambient-shadow font-label-lg text-label-lg flex items-center gap-2.5 opacity-0 pointer-events-none transition-opacity duration-300 z-50" id="toast">
      <span className="material-symbols-outlined text-tertiary-fixed-dim text-lg" data-icon="check_circle">
        check_circle
      </span>
      <span id="toast-msg">
        Brouillon enregistré
      </span>
    </div>
    </div>
  );
}
