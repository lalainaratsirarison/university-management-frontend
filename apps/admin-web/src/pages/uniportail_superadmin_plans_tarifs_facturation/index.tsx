/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_superadmin_plans_tarifs_facturation/code.html — ne pas éditer à la main. */
export default function SuperadminPlansTarifsFacturationPage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface-container-low rounded-r-lg">
      <div className="flex flex-col items-center gap-6">
        <a className="w-11 h-11 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm shadow-sm" href="#" title="UniPortail — Administration">
          {"U"}
        </a>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4 mt-4">
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-all duration-200" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined" data-icon="dashboard">
              dashboard
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-all duration-200" href="#" title="Étudiants">
            <span className="material-symbols-outlined" data-icon="school">
              school
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-all duration-200" href="#" title="Emploi du temps">
            <span className="material-symbols-outlined" data-icon="calendar_month">
              calendar_month
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-all duration-200" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined" data-icon="grading">
              grading
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-3">
        <a aria-current="page" className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest text-primary font-bold ambient-shadow transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined" data-icon="settings" style={{"fontVariationSettings": "'FILL' 1"}}>
            settings
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error-container/40 transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined" data-icon="logout">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="bg-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-6 flex-1">
            <span className="font-headline-sm text-headline-sm font-bold tracking-tight text-on-surface">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-full max-w-md ambient-shadow">
              <span className="material-symbols-outlined text-on-surface-variant mr-2 text-lg" data-icon="search">
                search
              </span>
              <input className="bg-transparent border-none focus:ring-0 p-0 w-full font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant" placeholder="Rechercher un établissement, une facture, un plan..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 ambient-shadow relative" type="button">
              <span className="material-symbols-outlined" data-icon="notifications">
                notifications
              </span>
              <span className="w-2 h-2 rounded-full bg-secondary-container absolute top-2.5 right-2.5"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 ambient-shadow" type="button">
              <span className="material-symbols-outlined" data-icon="help_outline">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover ambient-shadow" data-alt="Portrait éditorial minimaliste d'un administrateur universitaire ou doyen souriant, vêtu d'un blazer sombre élégant sur un fond gris très clair et lumineux. Éclairage doux et naturel, esthétique moderne et épurée avec une palette de noirs profonds, blancs purs et une touche subtile de corail." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBX2JB-ABOg5HLD3CLoSQEw977QWi38BtkENjmPEJsnk9XntP7v3_FueH2rr9xmBqA4LH5jxurs2YaG7Ot-UGJtV_OsS9_PVLVodGZ2MA844TVF1gIm5H-SJ5M_0NVmJ7YsiZ55QiXZufT1NkTrp3VJV2nJQCUo5ozWisy_wsv0SlMnANRg8wbG-eGvV7L0kRXLI1s8UVIaLjbjQ3rZODoUSRxUOgIZVqh4IUETFZ4" />
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 space-y-10">
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              {"Espace Superadmin"}
            </div>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {"Plans, Tarifs & Facturation"}
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant">
              {"Gérez les offres d'abonnement des établissements et suivez l'état des factures récentes."}
            </p>
          </div>
          <button className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg hover:opacity-90 transition-all duration-200 shrink-0" type="button">
            {"+ Créer un nouveau plan"}
          </button>
        </section>
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-headline-md text-headline-md text-on-surface">
              Offres d'abonnement actives
            </h2>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              42 établissements actifs
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            <article className="bg-surface-container-lowest rounded-lg p-8 ambient-shadow flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    Plan École
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                    {"12 établissements abonnés"}
                  </span>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-headline-lg text-headline-lg text-on-surface">
                    290 €
                  </span>
                  <span className="font-body-md text-body-md text-on-surface-variant">
                    / mois
                  </span>
                </div>
                <ul className="space-y-3 pt-2">
                  <li className="flex items-center gap-3 font-body-md text-body-md text-on-surface">
                    <span className="material-symbols-outlined text-on-surface-variant text-xl" data-icon="group">
                      group
                    </span>
                    {"Jusqu'à 500 utilisateurs"}
                  </li>
                  <li className="flex items-center gap-3 font-body-md text-body-md text-on-surface">
                    <span className="material-symbols-outlined text-on-surface-variant text-xl" data-icon="cloud_done">
                      cloud_done
                    </span>
                    {"50 Go de stockage"}
                  </li>
                </ul>
              </div>
              <div className="pt-8">
                <button className="w-full py-3 px-6 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg hover:opacity-90 transition-all duration-200" type="button">
                  {"Modifier le plan"}
                </button>
              </div>
            </article>
            <article className="bg-secondary-container text-on-secondary rounded-lg p-8 ambient-shadow flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5">
              <div className="space-y-6">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-headline-sm text-headline-sm text-on-secondary">
                    Plan Campus
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-surface-container-lowest text-on-secondary-fixed font-label-sm text-label-sm">
                    {"Le plus populaire"}
                  </span>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-headline-lg text-headline-lg text-on-secondary">
                    690 €
                  </span>
                  <span className="font-body-md text-body-md text-on-secondary/80">
                    / mois
                  </span>
                </div>
                <ul className="space-y-3 pt-2">
                  <li className="flex items-center gap-3 font-body-md text-body-md text-on-secondary">
                    <span className="material-symbols-outlined text-on-secondary text-xl" data-icon="group">
                      group
                    </span>
                    {"Jusqu'à 2 000 utilisateurs"}
                  </li>
                  <li className="flex items-center gap-3 font-body-md text-body-md text-on-secondary">
                    <span className="material-symbols-outlined text-on-secondary text-xl" data-icon="cloud_done">
                      cloud_done
                    </span>
                    {"200 Go de stockage"}
                  </li>
                  <li className="flex items-center gap-3 font-body-md text-body-md text-on-secondary">
                    <span className="material-symbols-outlined text-on-secondary text-xl" data-icon="domain">
                      domain
                    </span>
                    {"19 établissements abonnés"}
                  </li>
                </ul>
              </div>
              <div className="pt-8">
                <button className="w-full py-3 px-6 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg hover:bg-surface-container-low transition-all duration-200" type="button">
                  {"Modifier le plan"}
                </button>
              </div>
            </article>
            <article className="bg-primary-container text-on-primary rounded-lg p-8 ambient-shadow flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-headline-sm text-headline-sm text-on-primary">
                    Plan Université
                  </h3>
                  <span className="px-3 py-1 rounded-full bg-inverse-surface text-inverse-on-surface font-label-sm text-label-sm">
                    {"11 établissements abonnés"}
                  </span>
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-headline-lg text-headline-lg text-on-primary">
                    1 200 €
                  </span>
                  <span className="font-body-md text-body-md text-inverse-primary">
                    / mois
                  </span>
                </div>
                <ul className="space-y-3 pt-2">
                  <li className="flex items-center gap-3 font-body-md text-body-md text-on-primary">
                    <span className="material-symbols-outlined text-tertiary-fixed-dim text-xl" data-icon="group">
                      group
                    </span>
                    {"Jusqu'à 10 000 utilisateurs"}
                  </li>
                  <li className="flex items-center gap-3 font-body-md text-body-md text-on-primary">
                    <span className="material-symbols-outlined text-tertiary-fixed-dim text-xl" data-icon="cloud_done">
                      cloud_done
                    </span>
                    {"1 To de stockage"}
                  </li>
                  <li className="flex items-center gap-3 font-body-md text-body-md text-on-primary">
                    <span className="material-symbols-outlined text-tertiary-fixed-dim text-xl" data-icon="support_agent">
                      support_agent
                    </span>
                    {"Support dédié 24/7"}
                  </li>
                </ul>
              </div>
              <div className="pt-8">
                <button className="w-full py-3 px-6 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg hover:bg-tertiary-fixed transition-all duration-200" type="button">
                  {"Modifier le plan"}
                </button>
              </div>
            </article>
          </div>
        </section>
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-headline-md text-headline-md text-on-surface">
              Suivi des factures récentes
            </h2>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1.5 rounded-full bg-surface-container-lowest text-on-surface-variant font-label-sm text-label-sm ambient-shadow">
                {"Toutes les factures"}
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg ambient-shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                    <th className="py-4 px-6">
                      N° Facture
                    </th>
                    <th className="py-4 px-6">
                      Établissement
                    </th>
                    <th className="py-4 px-6">
                      Plan
                    </th>
                    <th className="py-4 px-6">
                      Montant
                    </th>
                    <th className="py-4 px-6">
                      Date d'échéance
                    </th>
                    <th className="py-4 px-6">
                      Statut
                    </th>
                    <th className="py-4 px-6 text-right">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-low">
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-4 px-6 font-label-lg text-label-lg text-on-surface">
                      FAC-2025-0418
                    </td>
                    <td className="py-4 px-6 font-body-md text-body-md text-on-surface">
                      Université Lumière Lyon 2
                    </td>
                    <td className="py-4 px-6 font-body-md text-body-md text-on-surface-variant">
                      Plan Université
                    </td>
                    <td className="py-4 px-6 font-label-lg text-label-lg text-on-surface">
                      1 200 €
                    </td>
                    <td className="py-4 px-6 font-body-md text-body-md text-on-surface-variant">
                      15 mai 2025
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                        {"Payée"}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm hover:bg-surface-container-high transition-colors" type="button">
                        <span className="material-symbols-outlined text-base" data-icon="download">
                          download
                        </span>
                        {"Télécharger"}
                      </button>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-4 px-6 font-label-lg text-label-lg text-on-surface">
                      FAC-2025-0419
                    </td>
                    <td className="py-4 px-6 font-body-md text-body-md text-on-surface">
                      Institut Supérieur de Commerce Paris
                    </td>
                    <td className="py-4 px-6 font-body-md text-body-md text-on-surface-variant">
                      Plan Campus
                    </td>
                    <td className="py-4 px-6 font-label-lg text-label-lg text-on-surface">
                      690 €
                    </td>
                    <td className="py-4 px-6 font-body-md text-body-md text-on-surface-variant">
                      18 mai 2025
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-container"></span>
                        {"En attente"}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm hover:bg-secondary-fixed-dim transition-colors" type="button">
                        <span className="material-symbols-outlined text-base" data-icon="send">
                          send
                        </span>
                        {"Relancer"}
                      </button>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-4 px-6 font-label-lg text-label-lg text-on-surface">
                      FAC-2025-0420
                    </td>
                    <td className="py-4 px-6 font-body-md text-body-md text-on-surface">
                      École Polytechnique de Nantes
                    </td>
                    <td className="py-4 px-6 font-body-md text-body-md text-on-surface-variant">
                      Plan Campus
                    </td>
                    <td className="py-4 px-6 font-label-lg text-label-lg text-on-surface">
                      690 €
                    </td>
                    <td className="py-4 px-6 font-body-md text-body-md text-on-surface-variant">
                      10 mai 2025
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
                        {"Échouée"}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm hover:bg-secondary-fixed-dim transition-colors" type="button">
                        <span className="material-symbols-outlined text-base" data-icon="send">
                          send
                        </span>
                        {"Relancer"}
                      </button>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/50 transition-colors">
                    <td className="py-4 px-6 font-label-lg text-label-lg text-on-surface">
                      FAC-2025-0421
                    </td>
                    <td className="py-4 px-6 font-body-md text-body-md text-on-surface">
                      Lycée & Prépa Saint-Exupéry
                    </td>
                    <td className="py-4 px-6 font-body-md text-body-md text-on-surface-variant">
                      Plan École
                    </td>
                    <td className="py-4 px-6 font-label-lg text-label-lg text-on-surface">
                      290 €
                    </td>
                    <td className="py-4 px-6 font-body-md text-body-md text-on-surface-variant">
                      22 mai 2025
                    </td>
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                        {"Payée"}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm hover:bg-surface-container-high transition-colors" type="button">
                        <span className="material-symbols-outlined text-base" data-icon="download">
                          download
                        </span>
                        {"Télécharger"}
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 bg-surface-container-lowest px-4 py-2 flex items-center justify-around z-40 ambient-shadow">
      <a className="flex flex-col items-center gap-1 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined" data-icon="dashboard">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau de bord
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined" data-icon="school">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined" data-icon="calendar_month">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi du temps
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center gap-1 p-2 text-primary font-bold" href="#">
        <span className="material-symbols-outlined" data-icon="settings" style={{"fontVariationSettings": "'FILL' 1"}}>
          settings
        </span>
        <span className="font-label-sm text-label-sm">
          Paramètres
        </span>
      </a>
    </nav>
    </div>
  );
}
