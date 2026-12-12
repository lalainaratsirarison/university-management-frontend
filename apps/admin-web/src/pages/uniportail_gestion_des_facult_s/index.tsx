/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_gestion_des_facult_s/code.html — ne pas éditer à la main. */
export default function GestionDesFacultSPage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-6">
        <a className="w-11 h-11 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm shadow-sm transition-all duration-200 hover:scale-105" href="#" title="UniPortail — Administration">
          {"U"}
        </a>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-3 bg-surface-container-low p-2 rounded-full">
          <a className="w-11 h-11 rounded-full flex items-center justify-center bg-surface-container-lowest text-primary dark:text-inverse-primary font-bold shadow-[0_4px_12px_rgba(17,17,17,0.06)] transition-all duration-200" data-icon="dashboard" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
              dashboard
            </span>
          </a>
          <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-lowest transition-all duration-200" data-icon="school" href="#" title="Étudiants">
            <span className="material-symbols-outlined">
              school
            </span>
          </a>
          <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-lowest transition-all duration-200" data-icon="calendar_month" href="#" title="Emploi du temps">
            <span className="material-symbols-outlined">
              calendar_month
            </span>
          </a>
          <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-lowest transition-all duration-200" data-icon="grading" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined">
              grading
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-3 bg-surface-container-low p-2 rounded-full">
        <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-lowest transition-all duration-200" data-icon="settings" href="#" title="Paramètres">
          <span className="material-symbols-outlined">
            settings
          </span>
        </a>
        <a className="w-11 h-11 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-error hover:bg-error-container transition-all duration-200" data-icon="logout" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-md">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-6 flex-1">
            <div className="flex items-center gap-2.5">
              <span className="font-headline-sm text-headline-sm font-extrabold tracking-tight text-on-surface dark:text-inverse-on-surface">
                UniPortail
              </span>
              <span className="hidden sm:inline-flex px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                Administration
              </span>
            </div>
            <div className="hidden sm:flex items-center flex-1 max-w-md bg-surface-container-lowest rounded-full px-4 py-2 shadow-[0_4px_16px_rgba(17,17,17,0.03)] focus-within:ring-1 focus-within:ring-primary transition-all duration-200">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2.5">
                search
              </span>
              <input className="w-full bg-transparent border-none p-0 font-body-md text-body-md text-on-surface placeholder:text-outline focus:ring-0" id="faculty-search" placeholder="Rechercher une faculté, un doyen, une filière..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <button aria-label="Notifications" className="relative w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" data-icon="notifications" type="button">
              <span className="material-symbols-outlined">
                notifications
              </span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" data-icon="help_outline" type="button">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <div className="pl-1">
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover shadow-sm" data-alt="Portrait éditorial professionnel d'un doyen d'université souriant, portant une veste sombre sur fond clair neutre, éclairage doux et naturel, esthétique minimaliste et moderne." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPGsDDrGP-AMV60Acpidjv5SIOCdBiLNRmdtRBkq_Evw-_iK8PTHJQ7VmTXWOskfQA5_tms7cQQDhkm53iE1rIwlOuOZNEoV0YP_tCy7sDjxQQoWW_E6QWoGUDVSewHl_-4w4Iyjeym3IYOOkwsfazRniQsVTBLYd9TiVxm4VJziZgqS077HBg5_Db0QoqhM9KGTalZzLgWFyT_c4Hn8Wrp6we46tmhUtzz0-jiE0" />
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 md:pt-6 space-y-8">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
              {"Gestion des facultés & départements"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              {"Structure académique, doyens, filières et effectifs par composante"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="inline-flex items-center gap-2 bg-primary text-on-primary hover:bg-primary-container rounded-full px-6 py-3.5 font-label-lg text-label-lg shadow-[0_8px_20px_rgba(17,17,17,0.12)] transition-all duration-200 hover:-translate-y-0.5" type="button">
              <span>
                + Nouvelle faculté
              </span>
            </button>
          </div>
        </section>
        <section aria-label="Indicateurs clés" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-primary-container text-on-primary rounded-lg p-6 flex flex-col justify-between gap-4 shadow-[0_8px_24px_rgba(17,17,17,0.08)]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-primary-fixed-dim">
                Facultés actives
              </span>
              <span className="w-10 h-10 rounded-full bg-tertiary-container flex items-center justify-center text-tertiary-fixed-dim">
                <span className="material-symbols-outlined">
                  account_balance
                </span>
              </span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="font-headline-lg text-headline-lg text-on-primary">
                6
              </span>
              <span className="px-2.5 py-1 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm font-semibold">
                100% actives
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest text-on-surface rounded-lg p-6 flex flex-col justify-between gap-4 shadow-[0_8px_24px_rgba(17,17,17,0.04)]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Départements
              </span>
              <span className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined">
                  domain
                </span>
              </span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="font-headline-lg text-headline-lg text-on-surface">
                24
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                4 par faculté en moy.
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest text-on-surface rounded-lg p-6 flex flex-col justify-between gap-4 shadow-[0_8px_24px_rgba(17,17,17,0.04)]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Filières & Parcours
              </span>
              <span className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined">
                  auto_stories
                </span>
              </span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="font-headline-lg text-headline-lg text-on-surface">
                58
              </span>
              <span className="px-2.5 py-1 rounded-full bg-secondary-fixed/60 text-on-secondary-fixed-variant font-label-sm text-label-sm">
                +4 cette année
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest text-on-surface rounded-lg p-6 flex flex-col justify-between gap-4 shadow-[0_8px_24px_rgba(17,17,17,0.04)]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Étudiants inscrits
              </span>
              <span className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed-variant">
                <span className="material-symbols-outlined">
                  groups
                </span>
              </span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="font-headline-lg text-headline-lg text-on-surface">
                12 450
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Année 2024-2025
              </span>
            </div>
          </div>
        </section>
        <section aria-label="Liste des facultés" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Composantes universitaires
            </h2>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              4 facultés principales affichées
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" id="faculties-grid">
            <article className="faculty-card bg-surface-container-lowest rounded-lg p-6 md:p-8 shadow-[0_8px_24px_rgba(17,17,17,0.04)] flex flex-col justify-between gap-6 transition-all duration-200 hover:shadow-[0_12px_32px_rgba(17,17,17,0.08)]">
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-primary-container text-tertiary-fixed-dim flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[28px]">
                        science
                      </span>
                    </div>
                    <div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">
                        Faculté des Sciences & Technologies
                      </h3>
                      <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
                        Doyen : 
                        <span className="font-semibold text-on-surface">
                          Pr. Alain Dupuis
                        </span>
                      </p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm font-semibold shrink-0">
                    {"Actif"}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3 bg-surface-container-low rounded-2xl p-4">
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Étudiants
                    </p>
                    <p className="font-title-md text-title-md text-on-surface mt-0.5">
                      3 420
                    </p>
                  </div>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Enseignants
                    </p>
                    <p className="font-title-md text-title-md text-on-surface mt-0.5">
                      48
                    </p>
                  </div>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Filières
                    </p>
                    <p className="font-title-md text-title-md text-on-surface mt-0.5">
                      14
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-primary-container rounded-full px-5 py-2.5 font-label-lg text-label-lg transition-all duration-200" type="button">
                  <span>
                    Gérer les départements
                  </span>
                </button>
                <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-surface-container-low text-on-surface hover:bg-surface-container rounded-full px-5 py-2.5 font-label-lg text-label-lg transition-all duration-200" type="button">
                  <span>
                    Voir les statistiques
                  </span>
                </button>
              </div>
            </article>
            <article className="faculty-card bg-surface-container-lowest rounded-lg p-6 md:p-8 shadow-[0_8px_24px_rgba(17,17,17,0.04)] flex flex-col justify-between gap-6 transition-all duration-200 hover:shadow-[0_12px_32px_rgba(17,17,17,0.08)]">
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-secondary-container text-on-secondary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[28px]">
                        balance
                      </span>
                    </div>
                    <div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">
                        Faculté de Droit, Économie & Gestion
                      </h3>
                      <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
                        Doyenne : 
                        <span className="font-semibold text-on-surface">
                          Pr. Hélène Laurent
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 bg-surface-container-low rounded-2xl p-4">
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Étudiants
                    </p>
                    <p className="font-title-md text-title-md text-on-surface mt-0.5">
                      2 890
                    </p>
                  </div>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Enseignants
                    </p>
                    <p className="font-title-md text-title-md text-on-surface mt-0.5">
                      36
                    </p>
                  </div>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Filières
                    </p>
                    <p className="font-title-md text-title-md text-on-surface mt-0.5">
                      12
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-primary-container rounded-full px-5 py-2.5 font-label-lg text-label-lg transition-all duration-200" type="button">
                  <span>
                    Gérer les départements
                  </span>
                </button>
                <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-surface-container-low text-on-surface hover:bg-surface-container rounded-full px-5 py-2.5 font-label-lg text-label-lg transition-all duration-200" type="button">
                  <span>
                    Voir les statistiques
                  </span>
                </button>
              </div>
            </article>
            <article className="faculty-card bg-surface-container-lowest rounded-lg p-6 md:p-8 shadow-[0_8px_24px_rgba(17,17,17,0.04)] flex flex-col justify-between gap-6 transition-all duration-200 hover:shadow-[0_12px_32px_rgba(17,17,17,0.08)]">
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-tertiary-fixed-dim text-on-tertiary-fixed flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[28px]">
                        menu_book
                      </span>
                    </div>
                    <div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">
                        Faculté des Lettres & Sciences Humaines
                      </h3>
                      <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
                        Doyen : 
                        <span className="font-semibold text-on-surface">
                          Pr. Jean-Luc Moreau
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 bg-surface-container-low rounded-2xl p-4">
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Étudiants
                    </p>
                    <p className="font-title-md text-title-md text-on-surface mt-0.5">
                      2 150
                    </p>
                  </div>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Enseignants
                    </p>
                    <p className="font-title-md text-title-md text-on-surface mt-0.5">
                      32
                    </p>
                  </div>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Filières
                    </p>
                    <p className="font-title-md text-title-md text-on-surface mt-0.5">
                      10
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-primary-container rounded-full px-5 py-2.5 font-label-lg text-label-lg transition-all duration-200" type="button">
                  <span>
                    Gérer les départements
                  </span>
                </button>
                <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-surface-container-low text-on-surface hover:bg-surface-container rounded-full px-5 py-2.5 font-label-lg text-label-lg transition-all duration-200" type="button">
                  <span>
                    Voir les statistiques
                  </span>
                </button>
              </div>
            </article>
            <article className="faculty-card bg-surface-container-lowest rounded-lg p-6 md:p-8 shadow-[0_8px_24px_rgba(17,17,17,0.04)] flex flex-col justify-between gap-6 transition-all duration-200 hover:shadow-[0_12px_32px_rgba(17,17,17,0.08)]">
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-surface-container-high text-on-surface flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[28px]">
                        medical_services
                      </span>
                    </div>
                    <div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">
                        Faculté de Médecine & Pharmacie
                      </h3>
                      <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
                        Doyenne : 
                        <span className="font-semibold text-on-surface">
                          Pr. Nadia Khelifi
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 bg-surface-container-low rounded-2xl p-4">
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Étudiants
                    </p>
                    <p className="font-title-md text-title-md text-on-surface mt-0.5">
                      1 980
                    </p>
                  </div>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Enseignants
                    </p>
                    <p className="font-title-md text-title-md text-on-surface mt-0.5">
                      42
                    </p>
                  </div>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Filières
                    </p>
                    <p className="font-title-md text-title-md text-on-surface mt-0.5">
                      8
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-primary-container rounded-full px-5 py-2.5 font-label-lg text-label-lg transition-all duration-200" type="button">
                  <span>
                    Gérer les départements
                  </span>
                </button>
                <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-surface-container-low text-on-surface hover:bg-surface-container rounded-full px-5 py-2.5 font-label-lg text-label-lg transition-all duration-200" type="button">
                  <span>
                    Voir les statistiques
                  </span>
                </button>
              </div>
            </article>
          </div>
        </section>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md shadow-[0_-4px_20px_rgba(17,17,17,0.06)] px-4 py-2 flex items-center justify-around">
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-primary font-bold" data-icon="dashboard" href="#">
        <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau de bord
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" data-icon="school" href="#">
        <span className="material-symbols-outlined">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" data-icon="calendar_month" href="#">
        <span className="material-symbols-outlined">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi du temps
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" data-icon="grading" href="#">
        <span className="material-symbols-outlined">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes & Examens
        </span>
      </a>
    </nav>
    <div className="fixed bottom-20 md:bottom-8 right-4 md:right-8 z-50 hidden items-center gap-3 bg-primary-container text-on-primary px-5 py-3.5 rounded-full shadow-lg font-body-md text-body-md" id="action-toast">
      <span className="material-symbols-outlined text-tertiary-fixed-dim">
        check_circle
      </span>
      <span>
        Assistant de création de faculté prêt.
      </span>
    </div>
    </div>
  );
}
