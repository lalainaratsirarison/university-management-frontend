/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_notes_examens_r_sultats/code.html — ne pas éditer à la main. */
export default function NotesExamensRSultatsPage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed z-40 dark:bg-inverse-surface left-4 top-4 bottom-4 bg-surface-container-low rounded-[28px]">
      <div className="flex flex-col items-center gap-8">
        <a className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm" href="#" title="UniPortail">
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
          <a aria-current="page" className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest ambient-shadow text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
              grading
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-3">
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined">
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
    <div className="md:pl-20 pb-24 md:pb-12">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-4 flex-1">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-full max-w-sm ambient-shadow">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2">
                search
              </span>
              <input className="bg-transparent border-none focus:ring-0 p-0 text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant w-full" placeholder="Rechercher un module, une promotion..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-3">
            <button aria-label="notifications" className="w-10 h-10 rounded-full bg-surface-container-lowest ambient-shadow flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 relative" type="button">
              <span className="material-symbols-outlined text-[20px]">
                notifications
              </span>
              <span className="w-2 h-2 rounded-full bg-secondary-container absolute top-2.5 right-2.5"></span>
            </button>
            <button aria-label="help_outline" className="w-10 h-10 rounded-full bg-surface-container-lowest ambient-shadow flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-[20px]">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover ambient-shadow" data-alt="Portrait éditorial du Doyen de l'université, homme d'âge mûr souriant en costume sombre sur fond gris clair minimaliste, lumière naturelle douce, esthétique moderne et chaleureuse." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCf5lLelLt9iUlQefYJ8Rzl1xs72xuJLxbT5RnODWGorZG_pyHer_dWaSDT4hXIHqqY2Xhs0aajCqK7ylrjkze5lSQ7Ymjxl3KC2Lea_pCPdiJFVVGhPSc0ZRm6a8jO8we_R7cMwIXCoZbXtKG2EosgSBICFnjALygOogj2HtNHBeVKo6qj26NzN_iT4UY3ZeW6025FrKV33xo8mKEI9_jql7UkiM2JfzsSDp-vH-U" />
              <div className="hidden lg:block text-left">
                <p className="font-label-lg text-label-lg text-on-surface leading-tight">
                  Pr. Marc Laurent
                </p>
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Administration
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 md:px-8 pt-4 space-y-8">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="font-label-sm text-label-sm text-on-surface-variant mb-1">
              Année universitaire 2024–2025
            </p>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Notes, Examens & Résultats
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div aria-label="Sélecteur de semestre" className="inline-flex items-center bg-surface-container-lowest p-1 rounded-full ambient-shadow" role="group">
              <button className="semester-btn px-4 py-2 rounded-full font-label-lg text-label-lg bg-primary text-on-primary transition-all duration-200" data-semester="S1" type="button">
                Semestre 1
              </button>
              <button className="semester-btn px-4 py-2 rounded-full font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-all duration-200" data-semester="S2" type="button">
                Semestre 2
              </button>
            </div>
            <div className="relative">
              <select aria-label="Filtrer par promotion" className="appearance-none bg-surface-container-lowest rounded-full pl-4 pr-10 py-2.5 font-label-lg text-label-lg text-on-surface border-none ambient-shadow focus:ring-2 focus:ring-primary cursor-pointer" id="promotion-filter">
                <option value="all">
                  Toutes les promotions
                </option>
                <option value="L3 Informatique">
                  L3 Informatique
                </option>
                <option value="M1 Data Science">
                  M1 Data Science
                </option>
                <option value="L2 Économie">
                  L2 Économie
                </option>
                <option value="M2 Marketing Digital">
                  M2 Marketing Digital
                </option>
              </select>
              <span className="material-symbols-outlined text-[18px] text-on-surface-variant absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                expand_more
              </span>
            </div>
            <button className="inline-flex items-center gap-2 bg-tertiary-fixed-dim text-on-tertiary-fixed px-6 py-2.5 rounded-full font-label-lg text-label-lg hover:opacity-90 transition-all duration-200" id="publish-btn" type="button">
              <span className="material-symbols-outlined text-[18px]">
                publish
              </span>
              <span>
                Publier les relevés
              </span>
            </button>
          </div>
        </section>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-primary-container text-on-primary rounded-lg p-6 md:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-tertiary-fixed-dim mb-3">
                  <span className="material-symbols-outlined text-[20px]" style={{"fontVariationSettings": "'FILL' 1"}}>
                    star
                  </span>
                  <span className="font-label-sm text-label-sm">
                    Performance globale
                  </span>
                </div>
                <h2 className="font-headline-md text-headline-md text-on-primary">
                  Moyenne générale : 14.2 / 20
                </h2>
                <p className="font-body-md text-body-md text-on-primary-container mt-1">
                  +0.6 pt par rapport au semestre précédent
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-on-primary/10 text-tertiary-fixed-dim font-label-sm text-label-sm whitespace-nowrap">
                2 480 copies
              </span>
            </div>
            <div className="mt-8 space-y-3">
              <div className="flex items-center justify-between text-label-sm font-label-sm text-on-primary-container">
                <span>
                  Répartition des mentions
                </span>
                <span className="text-on-primary">
                  100%
                </span>
              </div>
              <div className="grid grid-cols-4 gap-3 items-end h-28 pt-2">
                <div className="flex flex-col items-center gap-2 h-full justify-end">
                  <span className="font-label-sm text-label-sm text-tertiary-fixed-dim">
                    18%
                  </span>
                  <div className="w-full bg-tertiary-fixed-dim rounded-2xl h-[42%]"></div>
                  <span className="font-label-sm text-label-sm text-on-primary-container">
                    Très Bien
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2 h-full justify-end">
                  <span className="font-label-sm text-label-sm text-on-primary">
                    34%
                  </span>
                  <div className="w-full bg-secondary-container rounded-2xl h-[78%]"></div>
                  <span className="font-label-sm text-label-sm text-on-primary-container">
                    Bien
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2 h-full justify-end">
                  <span className="font-label-sm text-label-sm text-on-primary">
                    31%
                  </span>
                  <div className="w-full bg-on-primary/25 rounded-2xl h-[70%]"></div>
                  <span className="font-label-sm text-label-sm text-on-primary-container">
                    Assez Bien
                  </span>
                </div>
                <div className="flex flex-col items-center gap-2 h-full justify-end">
                  <span className="font-label-sm text-label-sm text-on-primary-container">
                    17%
                  </span>
                  <div className="w-full bg-on-primary/10 rounded-2xl h-[38%]"></div>
                  <span className="font-label-sm text-label-sm text-on-primary-container">
                    Passable
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-3 bg-secondary-container text-on-secondary rounded-lg p-6 md:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="w-11 h-11 rounded-2xl bg-on-secondary/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-on-secondary">
                  edit_note
                </span>
              </span>
              <span className="px-3 py-1 rounded-full bg-on-secondary/20 font-label-sm text-label-sm">
                Urgent
              </span>
            </div>
            <div className="my-6">
              <h2 className="font-headline-md text-headline-md text-on-secondary">
                Examens à corriger : 12
              </h2>
              <p className="font-body-md text-body-md text-on-secondary/90 mt-2">
                3 jurys prévus cette semaine avant la clôture des notes.
              </p>
            </div>
            <button className="w-full bg-primary text-on-primary py-3 px-5 rounded-full font-label-lg text-label-lg hover:opacity-90 transition-all duration-200 flex items-center justify-center gap-2" type="button">
              <span>
                Voir les copies
              </span>
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </button>
          </div>
          <div className="lg:col-span-3 bg-surface-container-lowest text-on-surface rounded-lg p-6 md:p-8 ambient-shadow flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="w-11 h-11 rounded-2xl bg-surface-container-low flex items-center justify-center">
                <span className="material-symbols-outlined text-on-surface">
                  verified
                </span>
              </span>
              <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                +2.4%
              </span>
            </div>
            <div className="my-6">
              <h2 className="font-headline-md text-headline-md text-on-surface">
                Taux de réussite : 89.5%
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-2">
                Validation en première session sur l'ensemble des licences et masters.
              </p>
            </div>
            <div className="space-y-2">
              <div className="w-full h-2.5 bg-surface-container-low rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{"width": "89.5%"}}></div>
              </div>
              <div className="flex justify-between font-label-sm text-label-sm text-on-surface-variant">
                <span>
                  Objectif : 85%
                </span>
                <span>
                  89.5% atteint
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Évaluations par module
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Suivi détaillé des examens, moyennes et statuts de validation
              </p>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-surface-container-low font-label-sm text-label-sm text-on-surface-variant" id="results-count">
              6 modules affichés
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-on-surface-variant font-label-sm text-label-sm">
                  <th className="pb-4 pr-4 font-semibold">
                    Intitulé du cours
                  </th>
                  <th className="pb-4 px-4 font-semibold">
                    Promotion
                  </th>
                  <th className="pb-4 px-4 font-semibold">
                    Date d'examen
                  </th>
                  <th className="pb-4 px-4 font-semibold">
                    Moyenne
                  </th>
                  <th className="pb-4 px-4 font-semibold">
                    Crédits ECTS
                  </th>
                  <th className="pb-4 pl-4 font-semibold text-right">
                    Statut de validation
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low font-body-md text-body-md" id="evaluations-tbody">
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-promotion="L3 Informatique">
                  <td className="py-4 pr-4">
                    <p className="font-title-md text-title-md text-on-surface">
                      Algorithmique avancée & Graphes
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Code : INF-304
                    </p>
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">
                    L3 Informatique
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">
                    14 janv. 2025
                  </td>
                  <td className="py-4 px-4 font-label-lg text-label-lg text-on-surface">
                    14.8 / 20
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">
                    6 ECTS
                  </td>
                  <td className="py-4 pl-4 text-right">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                      Validé
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-promotion="M1 Data Science">
                  <td className="py-4 pr-4">
                    <p className="font-title-md text-title-md text-on-surface">
                      Apprentissage Statistique & IA
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Code : DAT-412
                    </p>
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">
                    M1 Data Science
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">
                    18 janv. 2025
                  </td>
                  <td className="py-4 px-4 font-label-lg text-label-lg text-on-surface">
                    15.4 / 20
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">
                    5 ECTS
                  </td>
                  <td className="py-4 pl-4 text-right">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                      Validé
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-promotion="L2 Économie">
                  <td className="py-4 pr-4">
                    <p className="font-title-md text-title-md text-on-surface">
                      Macroéconomie & Politiques Monétaires
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Code : ECO-208
                    </p>
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">
                    L2 Économie
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">
                    21 janv. 2025
                  </td>
                  <td className="py-4 px-4 font-label-lg text-label-lg text-on-surface">
                    11.9 / 20
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">
                    4 ECTS
                  </td>
                  <td className="py-4 pl-4 text-right">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
                      En cours de correction
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-promotion="M2 Marketing Digital">
                  <td className="py-4 pr-4">
                    <p className="font-title-md text-title-md text-on-surface">
                      Stratégie E-commerce & Acquisition
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Code : MKT-502
                    </p>
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">
                    M2 Marketing Digital
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">
                    23 janv. 2025
                  </td>
                  <td className="py-4 px-4 font-label-lg text-label-lg text-on-surface">
                    16.1 / 20
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">
                    6 ECTS
                  </td>
                  <td className="py-4 pl-4 text-right">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                      Validé
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-promotion="L3 Informatique">
                  <td className="py-4 pr-4">
                    <p className="font-title-md text-title-md text-on-surface">
                      Bases de Données Relationnelles
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Code : INF-309
                    </p>
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">
                    L3 Informatique
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">
                    25 janv. 2025
                  </td>
                  <td className="py-4 px-4 font-label-lg text-label-lg text-on-surface">
                    13.2 / 20
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">
                    5 ECTS
                  </td>
                  <td className="py-4 pl-4 text-right">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                      Jury en attente
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-promotion="M1 Data Science">
                  <td className="py-4 pr-4">
                    <p className="font-title-md text-title-md text-on-surface">
                      Visualisation de Données Massives
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Code : DAT-419
                    </p>
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">
                    M1 Data Science
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">
                    27 janv. 2025
                  </td>
                  <td className="py-4 px-4 font-label-lg text-label-lg text-on-surface">
                    14.0 / 20
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">
                    4 ECTS
                  </td>
                  <td className="py-4 pl-4 text-right">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                      Validé
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest ambient-shadow px-4 py-2 flex items-center justify-around">
      <a className="flex flex-col items-center gap-1 py-1 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau de bord
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi du temps
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center gap-1 py-1 text-primary font-bold" href="#">
        <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes & Examens
        </span>
      </a>
    </nav>
    <div className="fixed bottom-24 md:bottom-8 right-6 z-50 hidden bg-primary-container text-on-primary px-5 py-3 rounded-full ambient-shadow flex items-center gap-3" id="toast">
      <span className="material-symbols-outlined text-tertiary-fixed-dim text-[20px]" style={{"fontVariationSettings": "'FILL' 1"}}>
        check_circle
      </span>
      <span className="font-label-lg text-label-lg">
        Les relevés de notes ont été publiés.
      </span>
    </div>
    </div>
  );
}
