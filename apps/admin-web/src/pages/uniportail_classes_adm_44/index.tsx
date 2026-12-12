/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_classes_adm_44/code.html — ne pas éditer à la main. */
export default function ClassesAdm44Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-8">
        <a className="w-11 h-11 rounded-2xl bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm transition-all duration-200 hover:scale-105" href="#" title="UniPortail — Administration">
          {"U"}
        </a>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4">
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined">
              dashboard
            </span>
          </a>
          <a aria-current="page" className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest ambient-shadow text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Étudiants">
            <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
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
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined">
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
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-6 flex-1">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-full max-w-sm ambient-shadow focus-within:ring-1 focus-within:ring-primary transition-all duration-200">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2">
                search
              </span>
              <input className="bg-transparent border-none focus:ring-0 p-0 w-full font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant" id="globalSearch" placeholder="Rechercher une classe, un code, une formation..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 relative" type="button">
              <span className="material-symbols-outlined">
                notifications
              </span>
              <span className="w-2 h-2 rounded-full bg-secondary absolute top-2.5 right-2.5"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover ambient-shadow" data-alt="Portrait éditorial lumineux du Doyen de l'université dans un bureau contemporain baigné de lumière naturelle, costume sombre minimaliste, arrière-plan épuré gris perle et blanc cassé, esthétique campus moderne et chaleureuse." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5fY78Z55qBmF8FSSI9hA9mHbd65NO7LTgN9-M2hk7RqdcOB_YbW7acn6yI7Ir_wDrJlGqmrwKxxnwRhgZThHB81AJWZeQi2ZI3yF_5wg2OkFUGkfNBvS75VFYUyiYs7fpJYpUgN4MxP2l3PIZREwaUrDMAtgl3AzPYwLRNxDyzIGf-N0sAphJAm-0v2OKuav0423MQCTc9v3KKGll0wrhayB6vHjnViqZ-lLOXx8" />
              <div className="hidden lg:flex flex-col text-left">
                <span className="font-label-lg text-label-lg text-on-surface">
                  Pr. Marc Delacroix
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Administration
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 space-y-8">
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              <span>
                ADM-44 · Structure académique
              </span>
            </div>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {"Gestion des classes"}
            </h1>
          </div>
          <button className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary transition-all duration-200 ambient-shadow self-start sm:self-auto" id="openModalBtn" type="button">
            <span className="material-symbols-outlined text-[20px]">
              add
            </span>
            <span>
              + Nouvelle classe
            </span>
          </button>
        </section>
        <section aria-label="Indicateurs clés" className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-4 bg-primary-container text-on-primary rounded-lg p-6 flex flex-col justify-between min-h-[156px]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-primary-container">
                Classes actives
              </span>
              <span className="w-10 h-10 rounded-full bg-inverse-surface flex items-center justify-center text-tertiary-fixed-dim">
                <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
                  class
                </span>
              </span>
            </div>
            <div className="flex items-baseline justify-between mt-4">
              <span className="font-headline-lg text-headline-lg text-on-primary">
                24
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-tertiary-container text-tertiary-fixed-dim font-label-sm text-label-sm">
                {"+3 ce semestre"}
              </span>
            </div>
          </div>
          <div className="md:col-span-4 bg-secondary-container text-on-secondary-fixed rounded-lg p-6 flex flex-col justify-between min-h-[156px]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-secondary-container">
                Effectif total
              </span>
              <span className="w-10 h-10 rounded-full bg-secondary-fixed/60 flex items-center justify-center text-on-secondary-fixed">
                <span className="material-symbols-outlined">
                  groups
                </span>
              </span>
            </div>
            <div className="flex items-baseline justify-between mt-4">
              <span className="font-headline-lg text-headline-lg text-on-secondary-fixed">
                1 480
              </span>
              <span className="font-label-sm text-label-sm text-on-secondary-container">
                {"Étudiants inscrits"}
              </span>
            </div>
          </div>
          <div className="md:col-span-4 bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between min-h-[156px]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Taux de remplissage moyen
              </span>
              <span className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined">
                  donut_large
                </span>
              </span>
            </div>
            <div className="space-y-3 mt-4">
              <div className="flex items-baseline justify-between">
                <span className="font-headline-lg text-headline-lg text-on-surface">
                  88 %
                </span>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  Capacité optimale
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-container-low overflow-hidden">
                <div className="h-full rounded-full bg-primary-container" style={{"width": "88%"}}></div>
              </div>
            </div>
          </div>
        </section>
        <section aria-label="Filtres des classes" className="bg-surface-container-lowest rounded-lg p-4 md:p-5 ambient-shadow flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 flex-1">
            <div className="flex items-center gap-2 bg-surface-container-low rounded-full px-4 py-2">
              <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
                calendar_today
              </span>
              <label className="font-label-sm text-label-sm text-on-surface-variant" htmlFor="filterYear">
                Année :
              </label>
              <select className="bg-transparent border-none focus:ring-0 p-0 pr-6 font-label-lg text-label-lg text-on-surface cursor-pointer" id="filterYear">
                <option value="2024–2025">
                  2024–2025
                </option>
                <option value="2023–2024">
                  2023–2024
                </option>
              </select>
            </div>
            <div className="flex items-center gap-2 bg-surface-container-low rounded-full px-4 py-2">
              <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
                menu_book
              </span>
              <label className="font-label-sm text-label-sm text-on-surface-variant" htmlFor="filterFormation">
                Formation :
              </label>
              <select className="bg-transparent border-none focus:ring-0 p-0 pr-6 font-label-lg text-label-lg text-on-surface cursor-pointer" id="filterFormation">
                <option value="all">
                  Toutes
                </option>
                <option value="Licence Info">
                  Licence Info
                </option>
                <option value="Master Droit">
                  Master Droit
                </option>
                <option value="Licence Éco-Gestion">
                  Licence Éco-Gestion
                </option>
              </select>
            </div>
            <div className="flex items-center gap-2 bg-surface-container-low rounded-full px-4 py-2">
              <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
                layers
              </span>
              <label className="font-label-sm text-label-sm text-on-surface-variant" htmlFor="filterLevel">
                Niveau :
              </label>
              <select className="bg-transparent border-none focus:ring-0 p-0 pr-6 font-label-lg text-label-lg text-on-surface cursor-pointer" id="filterLevel">
                <option value="all">
                  Tous
                </option>
                <option value="L1">
                  L1
                </option>
                <option value="L2">
                  L2
                </option>
                <option value="L3">
                  L3
                </option>
                <option value="M1">
                  M1
                </option>
              </select>
            </div>
          </div>
          <button className="font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-colors px-3 py-1.5 rounded-full hover:bg-surface-container-low" id="resetFilters" type="button">
            {"Réinitialiser"}
          </button>
        </section>
        <section className="bg-surface-container-lowest rounded-lg ambient-shadow overflow-hidden">
          <div className="px-6 py-5 flex items-center justify-between">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Liste des classes
            </h2>
            <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container-low px-3 py-1 rounded-full" id="rowCount">
              5 classes affichées
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  <th className="py-3.5 px-6">
                    Classe
                  </th>
                  <th className="py-3.5 px-4">
                    Formation
                  </th>
                  <th className="py-3.5 px-4">
                    Niveau
                  </th>
                  <th className="py-3.5 px-4">
                    Année
                  </th>
                  <th className="py-3.5 px-4">
                    Vagues
                  </th>
                  <th className="py-3.5 px-4 min-w-[200px]">
                    Effectif / Capacité
                  </th>
                  <th className="py-3.5 px-4">
                    Statut
                  </th>
                  <th className="py-3.5 px-6 text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low font-body-md text-body-md" id="classesTableBody">
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-formation="Licence Info" data-level="L3" data-year="2024–2025">
                  <td className="py-4 px-6">
                    <div className="font-title-md text-title-md text-on-surface">
                      L3 Info - Groupe A
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Code : INF-L3-A
                    </div>
                  </td>
                  <td className="py-4 px-4 text-on-surface">
                    Licence Info
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      L3
                    </span>
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">
                    2024–2025
                  </td>
                  <td className="py-4 px-4 text-on-surface">
                    2 vagues
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-between font-label-sm text-label-sm mb-1.5">
                      <span className="text-on-surface font-semibold">
                        42 / 45
                      </span>
                      <span className="text-on-surface-variant">
                        93 %
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-surface-container-low overflow-hidden">
                      <div className="h-full rounded-full bg-primary-container" style={{"width": "93%"}}></div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                      {"Ouverte"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      <button className="px-3 py-1.5 rounded-full font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" type="button">
                        Vagues
                      </button>
                      <button className="px-3 py-1.5 rounded-full font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" type="button">
                        Emploi du temps
                      </button>
                      <button className="px-3 py-1.5 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface hover:bg-surface-container-high transition-colors" type="button">
                        Modifier
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-formation="Licence Info" data-level="L3" data-year="2024–2025">
                  <td className="py-4 px-6">
                    <div className="font-title-md text-title-md text-on-surface">
                      L3 Info - Groupe B
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Code : INF-L3-B
                    </div>
                  </td>
                  <td className="py-4 px-4 text-on-surface">
                    Licence Info
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      L3
                    </span>
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">
                    2024–2025
                  </td>
                  <td className="py-4 px-4 text-on-surface">
                    2 vagues
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-between font-label-sm text-label-sm mb-1.5">
                      <span className="text-on-surface font-semibold">
                        38 / 45
                      </span>
                      <span className="text-on-surface-variant">
                        84 %
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-surface-container-low overflow-hidden">
                      <div className="h-full rounded-full bg-primary-container" style={{"width": "84%"}}></div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                      {"Ouverte"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      <button className="px-3 py-1.5 rounded-full font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" type="button">
                        Vagues
                      </button>
                      <button className="px-3 py-1.5 rounded-full font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" type="button">
                        Emploi du temps
                      </button>
                      <button className="px-3 py-1.5 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface hover:bg-surface-container-high transition-colors" type="button">
                        Modifier
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-formation="Licence Info" data-level="L2" data-year="2024–2025">
                  <td className="py-4 px-6">
                    <div className="font-title-md text-title-md text-on-surface">
                      L2 Info - Tronc commun
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Code : INF-L2-TC
                    </div>
                  </td>
                  <td className="py-4 px-4 text-on-surface">
                    Licence Info
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      L2
                    </span>
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">
                    2024–2025
                  </td>
                  <td className="py-4 px-4 text-on-surface">
                    3 vagues
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-between font-label-sm text-label-sm mb-1.5">
                      <span className="text-on-surface font-semibold">
                        118 / 120
                      </span>
                      <span className="text-secondary font-semibold">
                        98 %
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-surface-container-low overflow-hidden">
                      <div className="h-full rounded-full bg-secondary-container" style={{"width": "98%"}}></div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      {"Presque pleine"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      <button className="px-3 py-1.5 rounded-full font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" type="button">
                        Vagues
                      </button>
                      <button className="px-3 py-1.5 rounded-full font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" type="button">
                        Emploi du temps
                      </button>
                      <button className="px-3 py-1.5 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface hover:bg-surface-container-high transition-colors" type="button">
                        Modifier
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-formation="Master Droit" data-level="M1" data-year="2024–2025">
                  <td className="py-4 px-6">
                    <div className="font-title-md text-title-md text-on-surface">
                      M1 Droit des Affaires
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Code : DRT-M1-AF
                    </div>
                  </td>
                  <td className="py-4 px-4 text-on-surface">
                    Master Droit
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      M1
                    </span>
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">
                    2024–2025
                  </td>
                  <td className="py-4 px-4 text-on-surface">
                    1 vague
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-between font-label-sm text-label-sm mb-1.5">
                      <span className="text-on-surface font-semibold">
                        34 / 40
                      </span>
                      <span className="text-on-surface-variant">
                        85 %
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-surface-container-low overflow-hidden">
                      <div className="h-full rounded-full bg-primary-container" style={{"width": "85%"}}></div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                      {"Ouverte"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      <button className="px-3 py-1.5 rounded-full font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" type="button">
                        Vagues
                      </button>
                      <button className="px-3 py-1.5 rounded-full font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" type="button">
                        Emploi du temps
                      </button>
                      <button className="px-3 py-1.5 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface hover:bg-surface-container-high transition-colors" type="button">
                        Modifier
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-formation="Licence Éco-Gestion" data-level="L1" data-year="2024–2025">
                  <td className="py-4 px-6">
                    <div className="font-title-md text-title-md text-on-surface">
                      L1 Économie & Gestion
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Code : ECO-L1-G1
                    </div>
                  </td>
                  <td className="py-4 px-4 text-on-surface">
                    Licence Éco-Gestion
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      L1
                    </span>
                  </td>
                  <td className="py-4 px-4 text-on-surface-variant">
                    2024–2025
                  </td>
                  <td className="py-4 px-4 text-on-surface">
                    4 vagues
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-between font-label-sm text-label-sm mb-1.5">
                      <span className="text-on-surface font-semibold">
                        150 / 150
                      </span>
                      <span className="text-error font-semibold">
                        100 %
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-surface-container-low overflow-hidden">
                      <div className="h-full rounded-full bg-error" style={{"width": "100%"}}></div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
                      {"Complète"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      <button className="px-3 py-1.5 rounded-full font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" type="button">
                        Vagues
                      </button>
                      <button className="px-3 py-1.5 rounded-full font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" type="button">
                        Emploi du temps
                      </button>
                      <button className="px-3 py-1.5 rounded-full font-label-sm text-label-sm bg-surface-container-low text-on-surface hover:bg-surface-container-high transition-colors" type="button">
                        Modifier
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 bg-surface-container-lowest ambient-shadow z-40 px-4 py-2 flex items-center justify-around">
      <a className="flex flex-col items-center gap-1 py-1 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau de bord
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center gap-1 py-1 text-primary font-bold" href="#">
        <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi du temps
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes & Examens
        </span>
      </a>
    </nav>
    <div className="hidden fixed inset-0 z-50 bg-primary/40 backdrop-blur-sm flex items-center justify-center p-4" id="newClassModal">
      <div className="bg-surface-container-lowest rounded-lg p-6 md:p-8 w-full max-w-lg ambient-shadow space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="font-headline-sm text-headline-sm text-on-surface">
            Créer une nouvelle classe
          </h3>
          <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low" id="closeModalBtn" type="button">
            <span className="material-symbols-outlined">
              close
            </span>
          </button>
        </div>
        <form className="space-y-4" id="newClassForm">
          <div>
            <label className="block font-label-lg text-label-lg text-on-surface mb-1.5">
              Intitulé de la classe
            </label>
            <input className="w-full rounded-DEFAULT bg-surface-container-low border-none focus:ring-2 focus:ring-primary px-4 py-2.5 font-body-md text-body-md" placeholder="Ex. L3 Info - Groupe C" required type="text" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-1.5">
                Formation
              </label>
              <select className="w-full rounded-DEFAULT bg-surface-container-low border-none focus:ring-2 focus:ring-primary px-4 py-2.5 font-body-md text-body-md">
                <option>
                  Licence Info
                </option>
                <option>
                  Master Droit
                </option>
                <option>
                  Licence Éco-Gestion
                </option>
              </select>
            </div>
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-1.5">
                Niveau
              </label>
              <select className="w-full rounded-DEFAULT bg-surface-container-low border-none focus:ring-2 focus:ring-primary px-4 py-2.5 font-body-md text-body-md">
                <option>
                  L1
                </option>
                <option>
                  L2
                </option>
                <option>
                  L3
                </option>
                <option>
                  M1
                </option>
              </select>
            </div>
          </div>
          <div className="flex items-center justify-end gap-3 pt-2">
            <button className="px-5 py-2.5 rounded-full font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-low" id="cancelModalBtn" type="button">
              Annuler
            </button>
            <button className="px-6 py-2.5 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-primary" type="submit">
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
    </div>
  );
}
