/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_disponibilit_s_adm_62/code.html — ne pas éditer à la main. */
export default function DisponibilitSAdm62Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-8">
        <a className="w-11 h-11 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight" href="#" title="UniPortail — Administration">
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
          <a aria-current="page" className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest ambient-card text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Emploi du temps">
            <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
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
    <div className="md:pl-20 pb-24 md:pb-12 min-h-screen flex flex-col">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-6 flex-1">
            <span className="font-headline-sm text-headline-sm font-bold tracking-tight text-on-surface dark:text-inverse-on-surface">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-full max-w-sm ambient-card">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2">
                search
              </span>
              <input className="bg-transparent border-none focus:ring-0 p-0 text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant w-full" placeholder="Rechercher un enseignant, une salle, un cours..." type="text" />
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
            <div className="flex items-center gap-3 pl-2">
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover bg-surface-container-high" data-alt="Portrait éditorial lumineux d'un doyen universitaire souriant en costume sombre sur fond blanc épuré, éclairage doux de studio, esthétique minimaliste moderne avec touches subtiles de jaune doré et corail." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1ch6GDkB1h7Q8-xffIPK33rN2PGN9NomqDn69Jshi7URUc_f5JuuGfg3Yn2FIXMRcQAqRKlwn8HWAEhlLKVeAJ9hKb2K-hDwg3tUXfiLNorCcLxnnX463lKwf37egZ7gFZGtI6GOhZDWqwtg7AYpodNxJLvTM7lrwvmQCoh0QlMjjMVK9T3T3M6P1B3cpacLCyNC7OPUQkM7QLVFyaiGPuiw25XuReku_xoZeKBQ" />
              <div className="hidden lg:flex flex-col">
                <span className="font-label-lg text-label-lg text-on-surface">
                  UniPortail
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Administration
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 space-y-6 flex-1">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
              {"ADM-62 · Emplois du temps"}
            </span>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {"Disponibilités"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              {"Consultez et gérez les créneaux disponibles des enseignants et des salles."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div aria-label="Mode d'affichage" className="inline-flex p-1 rounded-full bg-surface-container-low" role="tablist">
              <button aria-selected="true" className="px-5 py-2 rounded-full bg-primary text-on-primary font-label-lg text-label-lg transition-all duration-200" id="mode-teachers" role="tab" type="button">
                {"Enseignants"}
              </button>
              <button aria-selected="false" className="px-5 py-2 rounded-full text-on-surface-variant hover:text-on-surface font-label-lg text-label-lg transition-all duration-200" id="mode-rooms" role="tab" type="button">
                {"Salles"}
              </button>
            </div>
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 ambient-card" id="save-btn" type="button">
              <span className="material-symbols-outlined text-[20px]">
                check_circle
              </span>
              <span>
                Enregistrer les disponibilités
              </span>
            </button>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-4 md:p-6 ambient-card flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1">
            <div className="flex items-center gap-2 bg-surface-container-low rounded-xl px-4 py-2.5 flex-1 max-w-md">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px]" id="selector-icon">
                person
              </span>
              <select aria-label="Sélectionner un enseignant ou une salle" className="bg-transparent border-none focus:ring-0 p-0 font-title-md text-title-md text-on-surface w-full cursor-pointer" id="entity-select">
                <option value="lefevre">
                  Dr. Marc Lefèvre — Informatique
                </option>
                <option value="moreau">
                  Pr. Claire Moreau — Mathématiques
                </option>
                <option value="diallo">
                  Dr. Aminata Diallo — Réseaux & Systèmes
                </option>
              </select>
            </div>
            <div className="flex items-center justify-between gap-2 bg-surface-container-low rounded-xl px-3 py-2">
              <button aria-label="Semaine précédente" className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-container-high text-on-surface-variant transition-colors" type="button">
                <span className="material-symbols-outlined text-[20px]">
                  chevron_left
                </span>
              </button>
              <div className="flex items-center gap-2 px-2">
                <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
                  date_range
                </span>
                <span className="font-label-lg text-label-lg text-on-surface whitespace-nowrap">
                  Semaine 42 · 14–19 Oct. 2024
                </span>
              </div>
              <button aria-label="Semaine suivante" className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-surface-container-high text-on-surface-variant transition-colors" type="button">
                <span className="material-symbols-outlined text-[20px]">
                  chevron_right
                </span>
              </button>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 pt-2 xl:pt-0">
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded-full bg-tertiary-fixed inline-block"></span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Disponible
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded-full bg-primary-container inline-block"></span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Occupé par un cours
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 rounded-full bg-secondary-container inline-block"></span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Indisponible / Bloqué
              </span>
            </div>
          </div>
        </section>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-surface-container-lowest rounded-lg p-4 md:p-6 ambient-card overflow-x-auto">
            <div className="min-w-[680px]">
              <div className="grid grid-cols-7 gap-2.5 mb-3">
                <div className="px-2 py-2 font-label-sm text-label-sm text-on-surface-variant">
                  Créneau
                </div>
                <div className="px-2 py-2 text-center font-label-lg text-label-lg text-on-surface">
                  Lundi 
                  <span className="block font-body-sm text-body-sm text-on-surface-variant">
                    14 oct.
                  </span>
                </div>
                <div className="px-2 py-2 text-center font-label-lg text-label-lg text-on-surface">
                  Mardi 
                  <span className="block font-body-sm text-body-sm text-on-surface-variant">
                    15 oct.
                  </span>
                </div>
                <div className="px-2 py-2 text-center font-label-lg text-label-lg text-on-surface">
                  Mercredi 
                  <span className="block font-body-sm text-body-sm text-on-surface-variant">
                    16 oct.
                  </span>
                </div>
                <div className="px-2 py-2 text-center font-label-lg text-label-lg text-on-surface">
                  Jeudi 
                  <span className="block font-body-sm text-body-sm text-on-surface-variant">
                    17 oct.
                  </span>
                </div>
                <div className="px-2 py-2 text-center font-label-lg text-label-lg text-on-surface">
                  Vendredi 
                  <span className="block font-body-sm text-body-sm text-on-surface-variant">
                    18 oct.
                  </span>
                </div>
                <div className="px-2 py-2 text-center font-label-lg text-label-lg text-on-surface">
                  Samedi 
                  <span className="block font-body-sm text-body-sm text-on-surface-variant">
                    19 oct.
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-2.5 mb-2.5 items-stretch">
                <div className="flex flex-col justify-center px-2 py-3 rounded-2xl bg-surface-container-low">
                  <span className="font-label-lg text-label-lg text-on-surface">
                    C1
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    08h00–10h00
                  </span>
                </div>
                <button className="slot-cell p-2.5 rounded-2xl bg-primary-container text-on-primary text-left flex flex-col justify-between min-h-[76px] transition-all duration-200" data-state="occupied" type="button">
                  <span className="font-label-sm text-label-sm">
                    Occupé · INF301 (L3 Info)
                  </span>
                  <span className="material-symbols-outlined text-[16px] text-tertiary-fixed-dim self-end">
                    lock
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="available" type="button">
                  <span className="font-label-sm text-label-sm">
                    Disponible
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    check
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-primary-container text-on-primary text-left flex flex-col justify-between min-h-[76px] transition-all duration-200" data-state="occupied" type="button">
                  <span className="font-label-sm text-label-sm">
                    Occupé · INF204 (L2 Info)
                  </span>
                  <span className="material-symbols-outlined text-[16px] text-tertiary-fixed-dim self-end">
                    lock
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="available" type="button">
                  <span className="font-label-sm text-label-sm">
                    Disponible
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    check
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="available" type="button">
                  <span className="font-label-sm text-label-sm">
                    Disponible
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    check
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="available" type="button">
                  <span className="font-label-sm text-label-sm">
                    Disponible
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    check
                  </span>
                </button>
              </div>
              <div className="grid grid-cols-7 gap-2.5 mb-2.5 items-stretch">
                <div className="flex flex-col justify-center px-2 py-3 rounded-2xl bg-surface-container-low">
                  <span className="font-label-lg text-label-lg text-on-surface">
                    C2
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    10h15–12h15
                  </span>
                </div>
                <button className="slot-cell p-2.5 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="available" type="button">
                  <span className="font-label-sm text-label-sm">
                    Disponible
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    check
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-primary-container text-on-primary text-left flex flex-col justify-between min-h-[76px] transition-all duration-200" data-state="occupied" type="button">
                  <span className="font-label-sm text-label-sm">
                    Occupé · INF301 (L3 Info)
                  </span>
                  <span className="material-symbols-outlined text-[16px] text-tertiary-fixed-dim self-end">
                    lock
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="available" type="button">
                  <span className="font-label-sm text-label-sm">
                    Disponible
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    check
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-primary-container text-on-primary text-left flex flex-col justify-between min-h-[76px] transition-all duration-200" data-state="occupied" type="button">
                  <span className="font-label-sm text-label-sm">
                    Occupé · ALG401 (M1 Info)
                  </span>
                  <span className="material-symbols-outlined text-[16px] text-tertiary-fixed-dim self-end">
                    lock
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="available" type="button">
                  <span className="font-label-sm text-label-sm">
                    Disponible
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    check
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-secondary-container text-on-secondary-container text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="unavailable" type="button">
                  <span className="font-label-sm text-label-sm">
                    Indisponible (Réunion / Contrainte)
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    block
                  </span>
                </button>
              </div>
              <div className="grid grid-cols-7 gap-2.5 mb-2.5 items-stretch">
                <div className="flex flex-col justify-center px-2 py-3 rounded-2xl bg-surface-container-low">
                  <span className="font-label-lg text-label-lg text-on-surface">
                    C3
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    13h30–15h30
                  </span>
                </div>
                <button className="slot-cell p-2.5 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="available" type="button">
                  <span className="font-label-sm text-label-sm">
                    Disponible
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    check
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-secondary-container text-on-secondary-container text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="unavailable" type="button">
                  <span className="font-label-sm text-label-sm">
                    Indisponible (Réunion / Contrainte)
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    block
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="available" type="button">
                  <span className="font-label-sm text-label-sm">
                    Disponible
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    check
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="available" type="button">
                  <span className="font-label-sm text-label-sm">
                    Disponible
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    check
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-secondary-container text-on-secondary-container text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="unavailable" type="button">
                  <span className="font-label-sm text-label-sm">
                    Indisponible (Réunion / Contrainte)
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    block
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-secondary-container text-on-secondary-container text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="unavailable" type="button">
                  <span className="font-label-sm text-label-sm">
                    Indisponible (Réunion / Contrainte)
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    block
                  </span>
                </button>
              </div>
              <div className="grid grid-cols-7 gap-2.5 mb-2.5 items-stretch">
                <div className="flex flex-col justify-center px-2 py-3 rounded-2xl bg-surface-container-low">
                  <span className="font-label-lg text-label-lg text-on-surface">
                    C4
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    15h45–17h45
                  </span>
                </div>
                <button className="slot-cell p-2.5 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="available" type="button">
                  <span className="font-label-sm text-label-sm">
                    Disponible
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    check
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="available" type="button">
                  <span className="font-label-sm text-label-sm">
                    Disponible
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    check
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-primary-container text-on-primary text-left flex flex-col justify-between min-h-[76px] transition-all duration-200" data-state="occupied" type="button">
                  <span className="font-label-sm text-label-sm">
                    Occupé · INF301 (L3 Info)
                  </span>
                  <span className="material-symbols-outlined text-[16px] text-tertiary-fixed-dim self-end">
                    lock
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="available" type="button">
                  <span className="font-label-sm text-label-sm">
                    Disponible
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    check
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-secondary-container text-on-secondary-container text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="unavailable" type="button">
                  <span className="font-label-sm text-label-sm">
                    Indisponible (Réunion / Contrainte)
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    block
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-secondary-container text-on-secondary-container text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="unavailable" type="button">
                  <span className="font-label-sm text-label-sm">
                    Indisponible (Réunion / Contrainte)
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    block
                  </span>
                </button>
              </div>
              <div className="grid grid-cols-7 gap-2.5 items-stretch">
                <div className="flex flex-col justify-center px-2 py-3 rounded-2xl bg-surface-container-low">
                  <span className="font-label-lg text-label-lg text-on-surface">
                    C5
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    18h00–20h00
                  </span>
                </div>
                <button className="slot-cell p-2.5 rounded-2xl bg-secondary-container text-on-secondary-container text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="unavailable" type="button">
                  <span className="font-label-sm text-label-sm">
                    Indisponible (Réunion / Contrainte)
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    block
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="available" type="button">
                  <span className="font-label-sm text-label-sm">
                    Disponible
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    check
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="available" type="button">
                  <span className="font-label-sm text-label-sm">
                    Disponible
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    check
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-secondary-container text-on-secondary-container text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="unavailable" type="button">
                  <span className="font-label-sm text-label-sm">
                    Indisponible (Réunion / Contrainte)
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    block
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-secondary-container text-on-secondary-container text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="unavailable" type="button">
                  <span className="font-label-sm text-label-sm">
                    Indisponible (Réunion / Contrainte)
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    block
                  </span>
                </button>
                <button className="slot-cell p-2.5 rounded-2xl bg-secondary-container text-on-secondary-container text-left flex flex-col justify-between min-h-[76px] hover:opacity-90 transition-all duration-200" data-state="unavailable" type="button">
                  <span className="font-label-sm text-label-sm">
                    Indisponible (Réunion / Contrainte)
                  </span>
                  <span className="material-symbols-outlined text-[16px] self-end">
                    block
                  </span>
                </button>
              </div>
            </div>
          </div>
          <aside className="lg:col-span-4 space-y-4">
            <div className="bg-primary-container text-on-primary rounded-lg p-6 space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-headline-sm text-headline-sm">
                  Récapitulatif
                </span>
                <span className="material-symbols-outlined text-tertiary-fixed-dim">
                  analytics
                </span>
              </div>
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-inverse-surface flex items-center justify-between">
                  <div>
                    <p className="font-body-sm text-body-sm text-inverse-primary">
                      Heures disponibles cette semaine
                    </p>
                    <p className="font-headline-md text-headline-md text-tertiary-fixed mt-1" id="available-hours">
                      18h
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-tertiary-fixed-dim text-[28px]">
                    event_available
                  </span>
                </div>
                <div className="p-4 rounded-2xl bg-inverse-surface flex items-center justify-between">
                  <div>
                    <p className="font-body-sm text-body-sm text-inverse-primary">
                      Heures déjà planifiées
                    </p>
                    <p className="font-headline-md text-headline-md text-on-primary mt-1" id="planned-hours">
                      10h
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-on-primary text-[28px]">
                    schedule
                  </span>
                </div>
              </div>
              <p className="font-body-sm text-body-sm text-inverse-primary">
                {"Cliquez sur un créneau disponible ou indisponible dans la grille pour modifier son statut en temps réel."}
              </p>
            </div>
            <div className="bg-secondary-container text-on-secondary-container rounded-lg p-6 space-y-3">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined">
                  warning
                </span>
                <h2 className="font-title-md text-title-md">
                  Contraintes déclarées
                </h2>
              </div>
              <p className="font-body-md text-body-md font-medium">
                {"Vendredi après-midi indisponible"}
              </p>
              <p className="font-body-sm text-body-sm">
                {"Réunion de département informatique et encadrement des projets de fin d'études (13h30–20h00)."}
              </p>
            </div>
          </aside>
        </section>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface dark:bg-inverse-surface px-4 py-2 flex items-center justify-around ambient-card">
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau de bord
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center gap-1 py-1 px-3 text-primary font-bold" href="#">
        <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi du temps
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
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
