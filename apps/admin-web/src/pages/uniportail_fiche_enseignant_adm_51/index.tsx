/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_fiche_enseignant_adm_51/code.html — ne pas éditer à la main. */
export default function FicheEnseignantAdm51Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-6">
        <div className="w-11 h-11 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm">
          {"U"}
        </div>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-3 mt-4">
          <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined">
              dashboard
            </span>
          </a>
          <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Étudiants">
            <span className="material-symbols-outlined">
              school
            </span>
          </a>
          <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Emploi du temps">
            <span className="material-symbols-outlined">
              calendar_month
            </span>
          </a>
          <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined">
              grading
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-3">
        <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined">
            settings
          </span>
        </a>
        <a className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="md:pl-20 pb-24 md:pb-12">
      <header className="bg-surface dark:bg-inverse-surface">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-6">
            <span className="font-headline-sm text-headline-sm font-bold tracking-tight text-on-surface dark:text-inverse-on-surface">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 ambient-shadow w-64 md:w-80">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2">
                search
              </span>
              <input className="bg-transparent border-0 p-0 text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant focus:ring-0 w-full" placeholder="Rechercher un enseignant, un cours..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 relative" type="button">
              <span className="material-symbols-outlined">
                notifications
              </span>
              <span className="w-2 h-2 rounded-full bg-secondary-container absolute top-2.5 right-2.5"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover ml-1" data-alt="Editorial portrait of a distinguished university dean in his fifties wearing modern minimalist glasses and a dark charcoal blazer, set against a soft light gray studio background. High-key natural lighting, clean modern academic aesthetic, sharp focus, warm and approachable expression." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAh1_H9AuAvXTEgVsgKxOAxAdq9jeTZAElE6gLwkYYjeNl9qc_TFLP_mXAtZf-aNo5vsxvCy7vd9zi7hR-DfVX31NUnd8wCsavndtPieJ6fMKlgMls4DCikKSkQHmmmj0fV3UcXmWQzEiJOe2dyh1vhN4GEgHFchSd6NyBGNZuLVyzX4rwDcmFfO896nws8Zb7qqV9yYNLvnHzyMVxRgKd64eweGcDhscmrEFhz-jI" />
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 md:px-8 pt-4">
        <section className="mb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 text-body-md font-body-md text-on-surface-variant">
              <a className="hover:text-on-surface transition-colors" href="#">
                Enseignants
              </a>
              <span className="material-symbols-outlined text-[18px]">
                chevron_right
              </span>
              <span className="text-on-surface font-label-lg text-label-lg">
                Dr. Marc Lefèvre
              </span>
            </nav>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary-container"></span>
              {"ADM-51 · Enseignants & enseignements"}
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
                Fiche enseignant
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                Gestion du profil académique, des affectations et du volume horaire annuel 2024-2025.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg ambient-shadow hover:bg-surface-container-low transition-all duration-200" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  edit
                </span>
                {"Modifier le profil"}
              </button>
              <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200" type="button">
                <span className="material-symbols-outlined text-[18px]">
                  add
                </span>
                {"Affecter un enseignement"}
              </button>
            </div>
          </div>
        </section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 flex flex-col gap-6">
            <article className="bg-primary-container text-on-primary rounded-lg p-6 md:p-7">
              <div className="flex items-start justify-between gap-4 mb-6">
                <img alt="Portrait de Dr. Marc Lefèvre" className="w-20 h-20 rounded-full object-cover ring-2 ring-tertiary-fixed-dim" data-alt="Contemporary editorial portrait of a French university computer science professor in his early forties, wearing a casual dark knit sweater over a crisp white shirt. Soft studio lighting against a deep charcoal background, confident and warm expression, minimalist modern aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhbvaUBCpmyPYBX563-6O6kakkrTV4NLKKAtpP10bR31SoadwV9BiokFACQvfXKBtlDnoZYHYv92TXDKYI8w1VZ1kg946lWP3zls9qeax03NXWHLg2TqkNDI34tpaTcxbOR8krw7MFCeM6J9P5Px1MatH5InIH8BYZscjxvnDv12DFT7wqYuNJOb95Wvl668VRge4RGxyE6p37AVEIjHTpI4YGTZHp2OM_G6UK75I" />
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                  {"Actif"}
                </span>
              </div>
              <h2 className="font-headline-md text-headline-md text-on-primary">
                Dr. Marc Lefèvre
              </h2>
              <p className="font-body-md text-body-md text-on-primary-container mt-1">
                Maître de Conférences · Informatique
              </p>
              <div className="mt-6 pt-6 border-t border-on-primary-fixed-variant/40 flex flex-col gap-3.5">
                <div className="flex items-center gap-3 text-body-md font-body-md">
                  <span className="material-symbols-outlined text-tertiary-fixed-dim text-[20px]">
                    mail
                  </span>
                  <span className="text-on-primary truncate">
                    marc.lefevre@uniportail.fr
                  </span>
                </div>
                <div className="flex items-center gap-3 text-body-md font-body-md">
                  <span className="material-symbols-outlined text-tertiary-fixed-dim text-[20px]">
                    call
                  </span>
                  <span className="text-on-primary">
                    +33 1 42 68 55 12
                  </span>
                </div>
                <div className="flex items-center gap-3 text-body-md font-body-md">
                  <span className="material-symbols-outlined text-tertiary-fixed-dim text-[20px]">
                    location_on
                  </span>
                  <span className="text-on-primary">
                    Bâtiment B · Bureau 304
                  </span>
                </div>
              </div>
            </article>
            <article className="bg-secondary-container text-on-secondary-fixed rounded-lg p-6 md:p-7">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-label-sm text-label-sm text-on-secondary-fixed-variant">
                  Volume horaire annuel
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container-lowest/80 text-on-secondary-fixed font-label-sm text-label-sm">
                  {"100 %"}
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-headline-md text-headline-md text-on-secondary-fixed">
                  192h effectuées
                </span>
                <span className="font-body-md text-body-md text-on-secondary-fixed-variant">
                  / 192h statutaires
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-on-secondary-fixed/15 mt-4 overflow-hidden">
                <div className="h-full rounded-full bg-primary-container w-full"></div>
              </div>
              <div className="grid grid-cols-3 gap-3 mt-6 pt-5 border-t border-on-secondary-fixed/15">
                <div className="bg-surface-container-lowest/75 rounded-DEFAULT p-3 text-center">
                  <span className="block font-label-sm text-label-sm text-on-secondary-fixed-variant">
                    CM
                  </span>
                  <span className="block font-title-md text-title-md text-on-secondary-fixed mt-0.5">
                    64h
                  </span>
                </div>
                <div className="bg-surface-container-lowest/75 rounded-DEFAULT p-3 text-center">
                  <span className="block font-label-sm text-label-sm text-on-secondary-fixed-variant">
                    TD
                  </span>
                  <span className="block font-title-md text-title-md text-on-secondary-fixed mt-0.5">
                    80h
                  </span>
                </div>
                <div className="bg-surface-container-lowest/75 rounded-DEFAULT p-3 text-center">
                  <span className="block font-label-sm text-label-sm text-on-secondary-fixed-variant">
                    TP
                  </span>
                  <span className="block font-title-md text-title-md text-on-secondary-fixed mt-0.5">
                    48h
                  </span>
                </div>
              </div>
            </article>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div aria-label="Sections de la fiche enseignant" className="bg-surface-container-lowest rounded-full p-1.5 ambient-shadow inline-flex flex-wrap gap-1 self-start" role="tablist">
              <button aria-selected="true" className="tab-btn px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg transition-all duration-200" data-tab-target="tab-overview" role="tab" type="button">
                {"Vue d'ensemble & Affectations"}
              </button>
              <button aria-selected="false" className="tab-btn px-5 py-2.5 rounded-full text-on-surface-variant hover:text-on-surface font-label-lg text-label-lg transition-all duration-200" data-tab-target="tab-hours" role="tab" type="button">
                {"Volumes horaires"}
              </button>
              <button aria-selected="false" className="tab-btn px-5 py-2.5 rounded-full text-on-surface-variant hover:text-on-surface font-label-lg text-label-lg transition-all duration-200" data-tab-target="tab-availability" role="tab" type="button">
                {"Disponibilités"}
              </button>
            </div>
            <div className="tab-panel flex flex-col gap-4" id="tab-overview">
              <div className="flex items-center justify-between">
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Enseignements affectés · 2024-2025
                </h2>
                <span className="font-label-sm text-label-sm text-on-surface-variant">
                  3 modules · 192h
                </span>
              </div>
              <article className="bg-surface-container-lowest rounded-lg p-5 md:p-6 ambient-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-surface-container-low transition-colors duration-200">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-container text-tertiary-fixed-dim flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined">
                      code
                    </span>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-title-md text-title-md text-on-surface">
                        Algorithmique avancée
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                        L3
                      </span>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                      Classes cibles : L3 Informatique · Groupes A & B
                    </p>
                    <div className="flex flex-wrap items-center gap-2 mt-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                        CM · 24h
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                        TD · 32h
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm">
                        TP · 16h
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                  <span className="font-headline-sm text-headline-sm text-on-surface">
                    72h
                  </span>
                  <button className="text-on-surface-variant hover:text-on-surface font-label-sm text-label-sm inline-flex items-center gap-1" type="button">
                    {"Détails"}
                    <span className="material-symbols-outlined text-[16px]">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </article>
              <article className="bg-surface-container-lowest rounded-lg p-5 md:p-6 ambient-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-surface-container-low transition-colors duration-200">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-fixed flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined">
                      database
                    </span>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-title-md text-title-md text-on-surface">
                        Bases de données
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                        L3
                      </span>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                      Classes cibles : L3 Informatique · Groupe A
                    </p>
                    <div className="flex flex-wrap items-center gap-2 mt-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                        CM · 20h
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                        TD · 24h
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm">
                        TP · 20h
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                  <span className="font-headline-sm text-headline-sm text-on-surface">
                    64h
                  </span>
                  <button className="text-on-surface-variant hover:text-on-surface font-label-sm text-label-sm inline-flex items-center gap-1" type="button">
                    {"Détails"}
                    <span className="material-symbols-outlined text-[16px]">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </article>
              <article className="bg-surface-container-lowest rounded-lg p-5 md:p-6 ambient-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-surface-container-low transition-colors duration-200">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined">
                      account_tree
                    </span>
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-title-md text-title-md text-on-surface">
                        Structures de données
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                        L2
                      </span>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                      Classes cibles : L2 Informatique · Groupes 1 & 2
                    </p>
                    <div className="flex flex-wrap items-center gap-2 mt-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                        CM · 20h
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                        TD · 24h
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm">
                        TP · 12h
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                  <span className="font-headline-sm text-headline-sm text-on-surface">
                    56h
                  </span>
                  <button className="text-on-surface-variant hover:text-on-surface font-label-sm text-label-sm inline-flex items-center gap-1" type="button">
                    {"Détails"}
                    <span className="material-symbols-outlined text-[16px]">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </article>
            </div>
            <div className="tab-panel hidden flex-col gap-4" id="tab-hours">
              <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow">
                <h2 className="font-headline-sm text-headline-sm text-on-surface mb-4">
                  Synthèse des heures par semestre
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-DEFAULT bg-surface-container-low">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      Semestre 1 (Automne)
                    </span>
                    <p className="font-headline-md text-headline-md text-on-surface mt-1">
                      104h
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      36h CM · 44h TD · 24h TP
                    </p>
                  </div>
                  <div className="p-4 rounded-DEFAULT bg-surface-container-low">
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      Semestre 2 (Printemps)
                    </span>
                    <p className="font-headline-md text-headline-md text-on-surface mt-1">
                      88h
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      28h CM · 36h TD · 24h TP
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="tab-panel hidden flex-col gap-4" id="tab-availability">
              <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow">
                <h2 className="font-headline-sm text-headline-sm text-on-surface mb-4">
                  Créneaux préférentiels d'enseignement
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-DEFAULT bg-surface-container-low">
                    <span className="font-label-lg text-label-lg text-on-surface">
                      Lundi
                    </span>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      08h30 – 12h30 · 14h00 – 17h30
                    </p>
                  </div>
                  <div className="p-4 rounded-DEFAULT bg-surface-container-low">
                    <span className="font-label-lg text-label-lg text-on-surface">
                      Mercredi
                    </span>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      09h00 – 12h30
                    </p>
                  </div>
                  <div className="p-4 rounded-DEFAULT bg-surface-container-low">
                    <span className="font-label-lg text-label-lg text-on-surface">
                      Jeudi
                    </span>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      08h30 – 16h30
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 bg-surface-container-lowest ambient-shadow flex items-center justify-around py-3 px-4 z-40">
      <a className="flex flex-col items-center gap-1 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau de bord
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi du temps
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes & Examens
        </span>
      </a>
    </nav>
    </div>
  );
}
