/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_r_f_rentiels_adm_21/code.html — ne pas éditer à la main. */
export default function RFRentielsAdm21Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-1">
        <a className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight transition-all duration-200 hover:scale-105" href="#" title="UniPortail — Administration">
          {"U"}
        </a>
      </div>
      <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4">
        <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
          <span className="material-symbols-outlined" data-icon="dashboard">
            dashboard
          </span>
        </a>
        <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Étudiants">
          <span className="material-symbols-outlined" data-icon="school">
            school
          </span>
        </a>
        <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Emploi du temps">
          <span className="material-symbols-outlined" data-icon="calendar_month">
            calendar_month
          </span>
        </a>
        <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Notes & Examens">
          <span className="material-symbols-outlined" data-icon="grading">
            grading
          </span>
        </a>
      </nav>
      <div className="flex flex-col items-center gap-3">
        <a aria-current="page" className="w-12 h-12 rounded-full flex items-center justify-center bg-surface-container-lowest ambient-shadow text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined" data-icon="settings" data-weight="fill" style={{"fontVariationSettings": "'FILL' 1"}}>
            settings
          </span>
        </a>
        <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined" data-icon="logout">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="w-full bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-6 flex-1">
            <div className="flex items-center gap-3">
              <span className="font-headline-sm text-headline-sm font-bold tracking-tight text-on-surface dark:text-inverse-on-surface">
                UniPortail
              </span>
              <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                {"Administration"}
              </span>
            </div>
            <div className="hidden sm:flex items-center relative max-w-xs w-full">
              <span className="material-symbols-outlined text-on-surface-variant absolute left-3.5 text-[20px]" data-icon="search">
                search
              </span>
              <input className="w-full pl-10 pr-4 py-2 rounded-full bg-surface-container-lowest text-body-md font-body-md text-on-surface placeholder:text-outline border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary/15 transition-all" placeholder="Rechercher dans le portail..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <button aria-label="Notifications" className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 relative" type="button">
              <span className="material-symbols-outlined" data-icon="notifications">
                notifications
              </span>
              <span className="w-2 h-2 rounded-full bg-secondary-container absolute top-2.5 right-2.5"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined" data-icon="help_outline">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover bg-surface-container-high" data-alt="A refined editorial portrait of a university dean in smart casual attire, standing in a bright, minimalist architectural office with soft natural daylight. Clean light-mode aesthetic with neutral off-white background, subtle warm skin tones, and crisp focus, matching a modern academic portal design." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4q_QS-fftuRT9BvI5fODq2BrRnfZgIIvElzi5Ohy0I9sOrHI5TuK4q19XlKGcjGSWYN2BHMNvBJ-xZapbPfX50V-CIIPreQJAvOj4XAlauHFVVMQBQA0dDnZ45icJ_lKz7fcj8qNds6cqrbzQf5qategFX5MplUgAiepSdq6xNj0n-JR1U_imqKhe2sLXnbDHn9U2fNb8OyOyx6WCoHRKfl8eOfmS4P-_vxmdoMI" />
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 space-y-8">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              {"ADM-21 · Administration système"}
            </div>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {"Référentiels & données de référence"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              {"Configurez les nomenclatures officielles, codes normalisés et tables de valeurs partagées sur l'ensemble des modules académiques et administratifs."}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 ambient-shadow" type="button">
              <span className="material-symbols-outlined text-[20px]" data-icon="add">
                add
              </span>
              {"+ Ajouter une entrée"}
            </button>
          </div>
        </section>
        <section aria-label="Indicateurs clés des référentiels" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Total référentiels
              </span>
              <span className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined text-[20px]" data-icon="database">
                  database
                </span>
              </span>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="font-headline-md text-headline-md text-on-surface">
                6
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                tables système actives
              </span>
            </div>
          </div>
          <div className="bg-primary-container text-on-primary rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-primary-fixed-dim">
                Entrées actives
              </span>
              <span className="w-10 h-10 rounded-full bg-tertiary-container flex items-center justify-center text-tertiary-fixed-dim">
                <span className="material-symbols-outlined text-[20px]" data-icon="check_circle">
                  check_circle
                </span>
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <div className="flex items-baseline gap-2">
                <span className="font-headline-md text-headline-md text-on-primary" id="kpi-active-count">
                  142
                </span>
                <span className="font-body-sm text-body-sm text-primary-fixed-dim">
                  / 148 total
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm">
                {"95,9 % actifs"}
              </span>
            </div>
          </div>
          <div className="bg-secondary-container text-on-secondary-fixed rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-secondary-fixed">
                Dernière mise à jour
              </span>
              <span className="w-10 h-10 rounded-full bg-surface-container-lowest/30 flex items-center justify-center text-on-secondary-fixed">
                <span className="material-symbols-outlined text-[20px]" data-icon="history">
                  history
                </span>
              </span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="font-headline-sm text-headline-sm text-on-secondary-fixed">
                Aujourd'hui, 09:42
              </span>
              <span className="font-body-sm text-body-sm text-on-secondary-fixed-variant">
                Par A. Moreau · Direction SI
              </span>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow space-y-6">
          <div className="flex flex-col gap-3">
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              Sélectionner un référentiel
            </span>
            <div aria-label="Liste des référentiels" className="flex flex-wrap items-center gap-2" id="referential-tabs" role="tablist"></div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <div className="relative flex-1 max-w-md">
              <span className="material-symbols-outlined text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px]" data-icon="search">
                search
              </span>
              <input className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface text-body-md font-body-md text-on-surface placeholder:text-outline border border-outline-variant/50 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" id="table-search" placeholder="Filtrer par code, libellé ou description..." type="text" />
            </div>
            <div className="flex items-center gap-3 text-body-sm font-body-sm text-on-surface-variant">
              <span id="table-count-label">
                Affichage de 6 entrées
              </span>
            </div>
          </div>
          <div className="overflow-x-auto -mx-6 px-6">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-on-surface-variant font-label-sm text-label-sm bg-surface-container-low/70">
                  <th className="py-3.5 px-4 rounded-l-xl">
                    Code
                  </th>
                  <th className="py-3.5 px-4">
                    Libellé
                  </th>
                  <th className="py-3.5 px-4">
                    Description
                  </th>
                  <th className="py-3.5 px-4 text-center">
                    Ordre
                  </th>
                  <th className="py-3.5 px-4">
                    Statut
                  </th>
                  <th className="py-3.5 px-4 rounded-r-xl text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low font-body-md text-body-md" id="referential-tbody"></tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest ambient-shadow px-4 py-2 flex items-center justify-around">
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="dashboard">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Accueil
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="school">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="calendar_month">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Planning
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center gap-1 py-1 px-3 text-primary font-bold" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="settings" data-weight="fill" style={{"fontVariationSettings": "'FILL' 1"}}>
          settings
        </span>
        <span className="font-label-sm text-label-sm">
          Paramètres
        </span>
      </a>
    </nav>
    <div className="fixed inset-0 z-50 hidden items-center justify-center bg-primary/40 backdrop-blur-sm p-4" id="entry-modal">
      <div className="bg-surface-container-lowest rounded-lg p-6 md:p-8 max-w-lg w-full ambient-shadow space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-headline-sm text-headline-sm text-on-surface" id="modal-title">
            Ajouter une entrée
          </h2>
          <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low" type="button">
            <span className="material-symbols-outlined" data-icon="close">
              close
            </span>
          </button>
        </div>
        <form className="space-y-4" id="entry-form">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-1 space-y-1.5">
              <label className="font-label-sm text-label-sm text-on-surface-variant">
                Code
              </label>
              <input className="w-full px-3.5 py-2.5 rounded-xl bg-surface text-body-md border border-outline-variant/50 focus:outline-none focus:ring-2 focus:ring-primary/20" id="input-code" placeholder="Ex: FR" required type="text" />
            </div>
            <div className="sm:col-span-2 space-y-1.5">
              <label className="font-label-sm text-label-sm text-on-surface-variant">
                Libellé
              </label>
              <input className="w-full px-3.5 py-2.5 rounded-xl bg-surface text-body-md border border-outline-variant/50 focus:outline-none focus:ring-2 focus:ring-primary/20" id="input-label" placeholder="Ex: France" required type="text" />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="font-label-sm text-label-sm text-on-surface-variant">
              Description
            </label>
            <input className="w-full px-3.5 py-2.5 rounded-xl bg-surface text-body-md border border-outline-variant/50 focus:outline-none focus:ring-2 focus:ring-primary/20" id="input-desc" placeholder="Description courte de l'entrée" required type="text" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="font-label-sm text-label-sm text-on-surface-variant">
                Ordre d'affichage
              </label>
              <input className="w-full px-3.5 py-2.5 rounded-xl bg-surface text-body-md border border-outline-variant/50 focus:outline-none focus:ring-2 focus:ring-primary/20" id="input-order" min="1" required type="number" value="1" />
            </div>
            <div className="space-y-1.5">
              <label className="font-label-sm text-label-sm text-on-surface-variant">
                Statut
              </label>
              <select className="w-full px-3.5 py-2.5 rounded-xl bg-surface text-body-md border border-outline-variant/50 focus:outline-none focus:ring-2 focus:ring-primary/20" id="input-status">
                <option value="true">
                  Actif
                </option>
                <option value="false">
                  Inactif
                </option>
              </select>
            </div>
          </div>
          <div className="flex items-center justify-end gap-3 pt-2">
            <button className="px-5 py-2.5 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg hover:bg-surface-container-high transition-all" type="button">
              Annuler
            </button>
            <button className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all" type="submit">
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
    </div>
  );
}
