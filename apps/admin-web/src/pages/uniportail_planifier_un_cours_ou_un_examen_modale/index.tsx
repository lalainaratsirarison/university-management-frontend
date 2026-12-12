/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_planifier_un_cours_ou_un_examen_modale/code.html — ne pas éditer à la main. */
export default function PlanifierUnCoursOuUnExamenModalePage() {
  return (
    <div className="stitch-page min-h-screen">
    <div aria-hidden="true" className="flex min-h-screen bg-surface select-none pointer-events-none">
      <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-10 bg-surface">
        <div className="flex flex-col items-center gap-8">
          <div className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm">
            {"U"}
          </div>
          <nav className="flex flex-col items-center gap-6">
            <a className="p-3 rounded-full text-on-surface-variant transition-all duration-200" href="#" title="Tableau de bord">
              <span className="material-symbols-outlined">
                dashboard
              </span>
            </a>
            <a className="p-3 rounded-full text-on-surface-variant transition-all duration-200" href="#" title="Étudiants">
              <span className="material-symbols-outlined">
                school
              </span>
            </a>
            <a className="p-3 rounded-full bg-surface-container-lowest text-primary font-bold shadow-sm transition-all duration-200" href="#" title="Emploi du temps">
              <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
                calendar_month
              </span>
            </a>
            <a className="p-3 rounded-full text-on-surface-variant transition-all duration-200" href="#" title="Notes & Examens">
              <span className="material-symbols-outlined">
                grading
              </span>
            </a>
          </nav>
        </div>
        <div className="flex flex-col items-center gap-5">
          <a className="p-3 rounded-full text-on-surface-variant transition-all duration-200" href="#" title="Paramètres">
            <span className="material-symbols-outlined">
              settings
            </span>
          </a>
          <a className="p-3 rounded-full text-on-surface-variant transition-all duration-200" href="#" title="Déconnexion">
            <span className="material-symbols-outlined">
              logout
            </span>
          </a>
        </div>
      </aside>
      <div className="flex-1 md:pl-20 flex flex-col">
        <header className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto bg-surface">
          <div className="flex items-center gap-6">
            <span className="font-headline-sm text-headline-sm text-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center gap-2 bg-surface-container-lowest px-4 py-2 rounded-full w-72">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                search
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                Rechercher un cours, une salle...
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined">
                notifications
              </span>
            </button>
            <button className="p-2 rounded-full text-on-surface-variant">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover" data-alt="Portrait éditorial minimaliste d'un doyen d'université souriant, vêtu d'une veste sombre élégante sur un fond gris clair neutre, éclairage doux et naturel, photographie professionnelle contemporaine dans une palette noir, blanc et tons chauds." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDL18FdFYBClUerapEfA9iSjoa41r4gF7M0xXHFCHYroiFOBkI7Qm99EWmhOVr3dBVFbY46lSQ6WJeQBawhrNg4GZjHFQZmmLl-K8sJXMBULG8r2AHkAx9azMXwbPbd4IvfZZDqXh8vNaRMX9VM7JO1xy9gu5j3IzllroPWrq5b80xup_S10PQAuwD3IYcDy3FsvWqvwl4Ywcu57gib1RrKh_BUDanLibNTAM_PZr0" />
          </div>
        </header>
        <main className="max-w-7xl w-full mx-auto px-8 py-6 grid grid-cols-12 gap-6">
          <div className="col-span-12 flex items-center justify-between">
            <div>
              <h1 className="font-headline-lg text-headline-lg text-on-surface">
                Emploi du temps & Cours
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Semaine du 17 au 22 Mars 2025 — Semestre de printemps
              </p>
            </div>
            <div className="px-6 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px]">
                add
              </span>
              <span>
                Planifier une séance
              </span>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            <div className="bg-primary text-on-primary rounded-3xl p-6 flex flex-col gap-4">
              <span className="font-label-sm text-label-sm text-tertiary-fixed-dim">
                PROCHAINE ÉPREUVE
              </span>
              <h2 className="font-headline-md text-headline-md">
                Algorithmique avancée
              </h2>
              <p className="font-body-md text-body-md text-primary-fixed-dim">
                Mardi 18 Mars • 09:00 - 11:00 • Amphi B
              </p>
            </div>
            <div className="bg-secondary-container text-on-secondary rounded-3xl p-6 flex flex-col gap-2">
              <span className="font-label-sm text-label-sm">
                OCCUPATION DES SALLES
              </span>
              <p className="font-headline-md text-headline-md">
                84 % aujourd'hui
              </p>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-3xl p-6 grid grid-cols-5 gap-4 h-96">
            <div className="bg-surface-container-low rounded-2xl p-4">
              <p className="font-label-lg text-label-lg text-on-surface">
                Lun 17
              </p>
            </div>
            <div className="bg-surface-container-low rounded-2xl p-4">
              <p className="font-label-lg text-label-lg text-on-surface">
                Mar 18
              </p>
            </div>
            <div className="bg-surface-container-low rounded-2xl p-4">
              <p className="font-label-lg text-label-lg text-on-surface">
                Mer 19
              </p>
            </div>
            <div className="bg-surface-container-low rounded-2xl p-4">
              <p className="font-label-lg text-label-lg text-on-surface">
                Jeu 20
              </p>
            </div>
            <div className="bg-surface-container-low rounded-2xl p-4">
              <p className="font-label-lg text-label-lg text-on-surface">
                Ven 21
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-on-background/45 backdrop-blur-md">
      <div aria-labelledby="modal-title" aria-modal="true" className="w-full max-w-2xl bg-surface-container-lowest rounded-3xl shadow-[0_24px_60px_rgba(17,17,17,0.18)] overflow-hidden flex flex-col max-h-[942px]" role="dialog">
        <div className="px-6 sm:px-8 pt-7 pb-5 flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[24px]">
                calendar_add_on
              </span>
            </div>
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface" id="modal-title">
                {"Planifier un cours ou un examen"}
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
                {"Ajouter une séance ou une épreuve à l'emploi du temps"}
              </p>
            </div>
          </div>
          <button aria-label="Fermer la fenêtre" className="w-10 h-10 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-colors duration-200 shrink-0" type="button">
            <span className="material-symbols-outlined text-[22px]">
              close
            </span>
          </button>
        </div>
        <form className="px-6 sm:px-8 pb-6 overflow-y-auto flex flex-col gap-5">
          <div>
            <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2.5">
              {"Type de séance"}
            </label>
            <div className="flex flex-wrap gap-2.5" id="type-selector">
              <button className="type-pill px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-all duration-200" data-type="cm" type="button">
                {"Cours magistral"}
              </button>
              <button className="type-pill px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-surface-container-low text-on-surface-variant hover:bg-surface-container transition-all duration-200" data-type="td" type="button">
                {"Travaux dirigés"}
              </button>
              <button className="type-pill px-5 py-2.5 rounded-full font-label-lg text-label-lg bg-primary text-on-primary transition-all duration-200" data-type="examen" type="button">
                {"Examen"}
              </button>
            </div>
          </div>
          <div>
            <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5" htmlFor="module-select">
              {"Module / Matière"}
            </label>
            <div className="relative">
              <select className="w-full appearance-none bg-surface-container-lowest border border-outline-variant/60 rounded-xl px-4 py-3 pr-10 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" id="module-select">
                <option selected>
                  Algorithmique avancée — L3 Info
                </option>
                <option>
                  Bases de données relationnelles — L3 Info
                </option>
                <option>
                  Architecture des ordinateurs — L2 Info
                </option>
                <option>
                  Intelligence artificielle — M1 Info
                </option>
              </select>
              <span className="material-symbols-outlined pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                expand_more
              </span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5" htmlFor="teacher-select">
                {"Enseignant responsable"}
              </label>
              <div className="relative">
                <select className="w-full appearance-none bg-surface-container-lowest border border-outline-variant/60 rounded-xl px-4 py-3 pr-10 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" id="teacher-select">
                  <option selected>
                    Dr. Marc Lefèvre
                  </option>
                  <option>
                    Pr. Claire Moreau
                  </option>
                  <option>
                    Dr. Nadia Benali
                  </option>
                  <option>
                    M. Thomas Girard
                  </option>
                </select>
                <span className="material-symbols-outlined pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                  expand_more
                </span>
              </div>
            </div>
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5" htmlFor="room-select">
                {"Salle / Amphithéâtre"}
              </label>
              <div className="relative">
                <select className="w-full appearance-none bg-surface-container-lowest border border-outline-variant/60 rounded-xl px-4 py-3 pr-10 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" id="room-select">
                  <option selected>
                    Amphi B — Bâtiment Sciences
                  </option>
                  <option>
                    Amphi A — Bâtiment Principal
                  </option>
                  <option>
                    Salle 204 — Bâtiment Informatique
                  </option>
                  <option>
                    Salle 108 — Bâtiment Sciences
                  </option>
                </select>
                <span className="material-symbols-outlined pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                  expand_more
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5" htmlFor="date-select">
                {"Date"}
              </label>
              <div className="relative">
                <span className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                  calendar_today
                </span>
                <select className="w-full appearance-none bg-surface-container-lowest border border-outline-variant/60 rounded-xl pl-11 pr-10 py-3 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" id="date-select">
                  <option selected>
                    18 Mars 2025
                  </option>
                  <option>
                    19 Mars 2025
                  </option>
                  <option>
                    20 Mars 2025
                  </option>
                  <option>
                    21 Mars 2025
                  </option>
                </select>
                <span className="material-symbols-outlined pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                  expand_more
                </span>
              </div>
            </div>
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5">
                {"Créneau horaire"}
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="relative">
                  <span className="material-symbols-outlined pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">
                    schedule
                  </span>
                  <input aria-label="Heure de début" className="w-full bg-surface-container-lowest border border-outline-variant/60 rounded-xl pl-9 pr-3 py-3 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" type="text" value="09:00" />
                </div>
                <div className="relative">
                  <span className="material-symbols-outlined pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">
                    schedule
                  </span>
                  <input aria-label="Heure de fin" className="w-full bg-surface-container-lowest border border-outline-variant/60 rounded-xl pl-9 pr-3 py-3 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" type="text" value="11:00" />
                </div>
              </div>
            </div>
          </div>
          <label className="flex items-center gap-3 cursor-pointer pt-1 group">
            <input className="w-5 h-5 rounded-md border-outline-variant text-primary focus:ring-primary focus:ring-offset-0 cursor-pointer" type="checkbox" />
            <span className="font-body-md text-body-md text-on-surface group-hover:text-primary transition-colors">
              {"Répéter chaque semaine jusqu'à la fin du semestre"}
            </span>
          </label>
        </form>
        <div className="px-6 sm:px-8 py-5 bg-surface-container-low/70 flex items-center justify-end gap-3">
          <button className="px-6 py-3 rounded-full font-label-lg text-label-lg text-on-surface bg-surface-container-lowest hover:bg-surface-container transition-colors duration-200" type="button">
            {"Annuler"}
          </button>
          <button className="px-7 py-3 rounded-full font-label-lg text-label-lg bg-primary text-on-primary hover:bg-primary-container transition-colors duration-200 flex items-center gap-2" type="submit">
            <span className="material-symbols-outlined text-[20px]">
              check
            </span>
            <span>
              Enregistrer la séance
            </span>
          </button>
        </div>
      </div>
    </div>
    </div>
  );
}
