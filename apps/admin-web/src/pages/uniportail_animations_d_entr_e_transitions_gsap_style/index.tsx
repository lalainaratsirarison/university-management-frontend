/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_animations_d_entr_e_transitions_gsap_style/code.html — ne pas éditer à la main. */
export default function AnimationsDEntrETransitionsGsapStylePage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside aria-label="Navigation principale" className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-2">
        <div className="w-11 h-11 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight">
          {"U"}
        </div>
      </div>
      <nav className="flex flex-col items-center gap-4">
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
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Notes & Examens">
          <span className="material-symbols-outlined">
            grading
          </span>
        </a>
      </nav>
      <div className="flex flex-col items-center gap-3">
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest text-primary dark:text-inverse-primary font-bold ambient-shadow transition-all duration-200" href="#" title="Paramètres">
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
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2 flex items-center justify-around ambient-shadow">
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 rounded-xl text-primary font-bold" href="#">
        <span className="material-symbols-outlined text-[22px]">
          settings
        </span>
        <span className="font-label-sm text-label-sm">
          Système
        </span>
      </a>
    </nav>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="w-full bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-6 flex-1">
            <div className="flex items-center gap-3">
              <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
                UniPortail
              </span>
              <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                {"Administration"}
              </span>
            </div>
            <div className="hidden sm:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-full max-w-xs ambient-shadow focus-within:ring-2 focus-within:ring-primary/20 transition-all">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2">
                search
              </span>
              <input className="bg-transparent border-none p-0 w-full font-body-sm text-body-sm text-on-surface placeholder:text-on-surface-variant focus:ring-0" placeholder="Rechercher un composant..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 relative" title="Notifications" type="button">
              <span className="material-symbols-outlined">
                notifications
              </span>
              <span className="w-2 h-2 rounded-full bg-secondary-container absolute top-2.5 right-2.5"></span>
            </button>
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" title="Aide" type="button">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-2.5 pl-1">
              <img className="w-10 h-10 rounded-full object-cover bg-surface-container-high" data-alt="Portrait éditorial moderne du Doyen de l'université dans un bureau lumineux et minimaliste, portant une veste sombre structurée sur une chemise claire, lumière naturelle douce, palette blanc pur, gris clair et noir profond, style photographique institutionnel haut de gamme." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPCW4pBNAQLyeKaeqbPXznESrlTpShwuj3fMPXrHR6ap-XI2LCLTvGDty_1VhSWuEMjk7NC0EkAzmWKMHuDzupI4B4VodALmrKK8_uRG1U7Vi6JvxaPrbkp2hyf0NSXnl1-FwC6oQnta91MGxe51kgnf3yYZiZBEyxzQhrFD5gezaz3dXz1KOhapch-oZG71z9mxj4DaPk7z7I5jn_nnVo_5OUsoTQvKfojDuLhBs" />
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 space-y-8">
        <section className="bg-primary-container text-on-primary rounded-lg p-6 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tertiary-container text-tertiary-fixed-dim font-label-sm text-label-sm">
              <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></span>
              {"Système de Design • Motion & Rythme"}
            </div>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-primary">
              {"Animations d'entrée & Transitions (GSAP-style)"}
            </h1>
            <p className="font-body-md text-body-md text-primary-fixed-dim">
              {"Référentiel des courbes d'accélération, apparitions en cascade et micro-interactions du portail UniPortail. Conçu en CSS natif et JavaScript sans dépendance externe."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-inverse-surface text-inverse-on-surface font-label-lg text-label-lg hover:bg-on-primary-fixed-variant active:scale-[0.97] transition-all" id="toggle-reduced-motion" type="button">
              <span className="material-symbols-outlined text-[18px]">
                accessibility_new
              </span>
              <span id="reduced-motion-label">
                Simuler reduced-motion
              </span>
            </button>
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg hover:bg-tertiary-fixed active:scale-[0.97] transition-all" id="replay-all-btn" type="button">
              <span className="material-symbols-outlined text-[20px]">
                replay
              </span>
              {"Tout rejouer"}
            </button>
          </div>
        </section>
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-headline-md text-headline-md text-on-surface">
                1. Courbes d'accélération (Easings GSAP)
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Comparatif des fonctions 
                <code className="px-1.5 py-0.5 rounded bg-surface-container font-label-sm text-on-surface">
                  cubic-bezier
                </code>
                 utilisées pour les entrées et transitions.
              </p>
            </div>
            <button className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-on-primary-fixed-variant active:scale-[0.97] transition-all" type="button">
              <span className="material-symbols-outlined text-[18px]">
                play_arrow
              </span>
              {"Rejouer l'animation"}
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm mb-2">
                    Standard
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    Power3.out (Fluide)
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    cubic-bezier(0.22, 1, 0.36, 1)
                  </p>
                </div>
                <button className="w-9 h-9 rounded-full bg-surface-container-low hover:bg-surface-container flex items-center justify-center text-on-surface active:scale-[0.97] transition-all" title="Rejouer Power3.out" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    replay
                  </span>
                </button>
              </div>
              <div className="bg-surface-container-low rounded-full p-1.5 relative overflow-hidden">
                <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center anim-easing-power3" id="easing-track-1">
                  <span className="material-symbols-outlined text-[18px]">
                    east
                  </span>
                </div>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {"Décélération douce et naturelle. Recommandée pour les cartes éditoriales et panneaux latéraux."}
              </p>
            </div>
            <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm mb-2">
                    Dynamique
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    Back.out (Rebond léger)
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    cubic-bezier(0.34, 1.56, 0.64, 1)
                  </p>
                </div>
                <button className="w-9 h-9 rounded-full bg-surface-container-low hover:bg-surface-container flex items-center justify-center text-on-surface active:scale-[0.97] transition-all" title="Rejouer Back.out" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    replay
                  </span>
                </button>
              </div>
              <div className="bg-surface-container-low rounded-full p-1.5 relative overflow-hidden">
                <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-fixed flex items-center justify-center anim-easing-back" id="easing-track-2">
                  <span className="material-symbols-outlined text-[18px]">
                    bolt
                  </span>
                </div>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {"Léger dépassement en fin de course. Idéal pour les badges de réussite et compteurs KPI."}
              </p>
            </div>
            <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm mb-2">
                    Instantané
                  </span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    Expo.out (Rapide)
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                    cubic-bezier(0.16, 1, 0.3, 1)
                  </p>
                </div>
                <button className="w-9 h-9 rounded-full bg-surface-container-low hover:bg-surface-container flex items-center justify-center text-on-surface active:scale-[0.97] transition-all" title="Rejouer Expo.out" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    replay
                  </span>
                </button>
              </div>
              <div className="bg-surface-container-low rounded-full p-1.5 relative overflow-hidden">
                <div className="w-10 h-10 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed flex items-center justify-center anim-easing-expo" id="easing-track-3">
                  <span className="material-symbols-outlined text-[18px]">
                    speed
                  </span>
                </div>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {"Départ fulgurant et arrêt net. Parfait pour les menus contextuels et tiroirs de recherche."}
              </p>
            </div>
          </div>
        </section>
        <section className="space-y-6">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              2. Apparitions en cascade (Stagger)
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Synchronisation séquentielle des grilles et listes pour guider le regard sans surcharge cognitive.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    Grille KPI (Stagger 80ms)
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Décalage progressif vertical + échelle
                  </p>
                </div>
                <button className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg text-label-lg active:scale-[0.97] transition-all" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    replay
                  </span>
                  {"Rejouer l'animation"}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4" id="kpi-stagger-grid">
                <div className="kpi-card anim-kpi-stagger bg-surface-container-low rounded-2xl p-4" style={{"animationDelay": "0ms"}}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="material-symbols-outlined text-on-surface-variant">
                      groups
                    </span>
                    <span className="font-label-sm text-label-sm text-secondary font-semibold">
                      +12%
                    </span>
                  </div>
                  <div className="font-headline-sm text-headline-sm text-on-surface">
                    4 820
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    Étudiants inscrits
                  </div>
                </div>
                <div className="kpi-card anim-kpi-stagger bg-surface-container-low rounded-2xl p-4" style={{"animationDelay": "80ms"}}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="material-symbols-outlined text-on-surface-variant">
                      workspace_premium
                    </span>
                    <span className="font-label-sm text-label-sm text-on-tertiary-container font-semibold">
                      94.2%
                    </span>
                  </div>
                  <div className="font-headline-sm text-headline-sm text-on-surface">
                    18,4 / 20
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    Taux de réussite
                  </div>
                </div>
                <div className="kpi-card anim-kpi-stagger bg-surface-container-low rounded-2xl p-4" style={{"animationDelay": "160ms"}}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="material-symbols-outlined text-on-surface-variant">
                      menu_book
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      Semestre 2
                    </span>
                  </div>
                  <div className="font-headline-sm text-headline-sm text-on-surface">
                    142
                  </div>
                  <div className="font-body-sm text-body-sm text-on-surface-variant">
                    Cours actifs
                  </div>
                </div>
                <div className="kpi-card anim-kpi-stagger bg-secondary-container text-on-secondary-fixed rounded-2xl p-4" style={{"animationDelay": "240ms"}}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="material-symbols-outlined">
                      payments
                    </span>
                    <span className="font-label-sm text-label-sm font-semibold">
                      À jour
                    </span>
                  </div>
                  <div className="font-headline-sm text-headline-sm">
                    98 %
                  </div>
                  <div className="font-body-sm text-body-sm opacity-90">
                    Bourses versées
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    Lignes de tableau (Glissement)
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Apparition séquentielle horizontale (90ms)
                  </p>
                </div>
                <button className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg text-label-lg active:scale-[0.97] transition-all" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    replay
                  </span>
                  {"Rejouer l'animation"}
                </button>
              </div>
              <div className="space-y-2.5" id="table-stagger-list">
                <div className="row-item anim-row-stagger flex items-center justify-between p-3.5 rounded-2xl bg-surface-container-low" style={{"animationDelay": "0ms"}}>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-label-lg text-label-lg">
                      CL
                    </div>
                    <div>
                      <div className="font-title-md text-title-md text-on-surface">
                        Camille Laurent
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant">
                        Master 2 • Droit Numérique
                      </div>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                    Validé
                  </span>
                </div>
                <div className="row-item anim-row-stagger flex items-center justify-between p-3.5 rounded-2xl bg-surface-container-low" style={{"animationDelay": "90ms"}}>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-secondary-container text-on-secondary-fixed flex items-center justify-center font-label-lg text-label-lg">
                      TM
                    </div>
                    <div>
                      <div className="font-title-md text-title-md text-on-surface">
                        Théo Moreau
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant">
                        Licence 3 • Informatique
                      </div>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                    En cours
                  </span>
                </div>
                <div className="row-item anim-row-stagger flex items-center justify-between p-3.5 rounded-2xl bg-surface-container-low" style={{"animationDelay": "180ms"}}>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed flex items-center justify-center font-label-lg text-label-lg">
                      SB
                    </div>
                    <div>
                      <div className="font-title-md text-title-md text-on-surface">
                        Sarah Benali
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant">
                        Master 1 • Architecture
                      </div>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                    Validé
                  </span>
                </div>
                <div className="row-item anim-row-stagger flex items-center justify-between p-3.5 rounded-2xl bg-surface-container-low" style={{"animationDelay": "270ms"}}>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-label-lg text-label-lg">
                      LD
                    </div>
                    <div>
                      <div className="font-title-md text-title-md text-on-surface">
                        Lucas Dubois
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant">
                        Doctorat • Économie
                      </div>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
                    Action requise
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="space-y-4">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              3. Transitions de Modales & Notifications
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Élévation fluide des fenêtres de dialogue et apparition latérale des retours utilisateur.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    Modale (Scale 0.92 → 1 + Fade)
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Ouverture centrée avec fondu d'opacité
                  </p>
                </div>
                <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-on-primary-fixed-variant active:scale-[0.97] transition-all" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    open_in_new
                  </span>
                  {"Tester l'ouverture"}
                </button>
              </div>
              <div className="bg-surface-container-low rounded-2xl p-6 min-h-[210px] flex items-center justify-center relative overflow-hidden">
                <div className="w-full max-w-sm bg-surface-container-lowest rounded-2xl p-5 ambient-shadow anim-modal-in" id="demo-modal-card">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center">
                      <span className="material-symbols-outlined">
                        event_available
                      </span>
                    </div>
                    <button className="text-on-surface-variant hover:text-on-surface" title="Rejouer" type="button">
                      <span className="material-symbols-outlined text-[20px]">
                        replay
                      </span>
                    </button>
                  </div>
                  <h4 className="font-title-md text-title-md text-on-surface">
                    Confirmer l'inscription
                  </h4>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-1 mb-4">
                    {"Voulez-vous valider le choix des unités d'enseignement pour le semestre de printemps ?"}
                  </p>
                  <div className="flex items-center justify-end gap-2">
                    <button className="px-3.5 py-1.5 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm hover:bg-surface-container active:scale-[0.97] transition-all" type="button">
                      {"Annuler"}
                    </button>
                    <button className="px-4 py-1.5 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm hover:bg-on-primary-fixed-variant active:scale-[0.97] transition-all" type="button">
                      {"Confirmer"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">
                    Notifications Toast
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Entrée par la droite (translateX 32px → 0)
                  </p>
                </div>
                <button className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg text-label-lg active:scale-[0.97] transition-all" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    replay
                  </span>
                  {"Rejouer l'animation"}
                </button>
              </div>
              <div className="bg-surface-container-low rounded-2xl p-5 min-h-[210px] flex flex-col justify-center gap-3 overflow-hidden" id="toast-container">
                <div className="toast-item anim-toast-in bg-surface-container-lowest rounded-2xl p-4 ambient-shadow flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        check_circle
                      </span>
                    </div>
                    <div>
                      <div className="font-label-lg text-label-lg text-on-surface">
                        Relevé de notes publié
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant">
                        Les étudiants ont reçu la notification.
                      </div>
                    </div>
                  </div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    À l'instant
                  </span>
                </div>
                <div className="toast-item anim-toast-in bg-primary-container text-on-primary rounded-2xl p-4 ambient-shadow flex items-center justify-between gap-3" style={{"animationDelay": "120ms"}}>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-secondary-container text-on-secondary-fixed flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        warning
                      </span>
                    </div>
                    <div>
                      <div className="font-label-lg text-label-lg text-on-primary">
                        Clôture des vœux dans 24h
                      </div>
                      <div className="font-body-sm text-body-sm text-primary-fixed-dim">
                        14 dossiers en attente de validation.
                      </div>
                    </div>
                  </div>
                  <span className="font-label-sm text-label-sm text-tertiary-fixed-dim">
                    Urgent
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-headline-md text-headline-md text-on-surface">
                4. Micro-interactions & Survols
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Élévation des cartes, retour tactile au clic (
                <code className="px-1.5 py-0.5 rounded bg-surface-container font-label-sm text-on-surface">
                  scale(0.97)
                </code>
                ) et icônes réactives.
              </p>
            </div>
            <button className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface ambient-shadow font-label-lg text-label-lg hover:bg-surface-container-low active:scale-[0.97] transition-all" type="button">
              <span className="material-symbols-outlined text-[18px]">
                replay
              </span>
              {"Rejouer l'animation"}
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="micro-grid">
            <div className="micro-card bg-surface-container-lowest rounded-lg p-6 ambient-shadow ambient-shadow-hover cursor-pointer group">
              <div className="w-12 h-12 rounded-2xl bg-surface-container-low group-hover:bg-primary-container group-hover:text-on-primary flex items-center justify-center text-on-surface transition-colors duration-300 mb-4">
                <span className="material-symbols-outlined transition-transform duration-300 group-hover:translate-x-1">
                  arrow_forward
                </span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Élévation au survol
              </h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                {"Translation verticale de -4px accompagnée d'une ombre ambiante diffuse."}
              </p>
            </div>
            <div className="micro-card bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Retour tactile (Scale 0.97)
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  {"Cliquez sur le bouton ci-dessous pour ressentir la compression tactile."}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button className="px-5 py-2.5 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg hover:bg-tertiary-fixed active:scale-[0.97] transition-all" type="button">
                  {"Action principale"}
                </button>
                <button className="px-5 py-2.5 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-on-primary-fixed-variant active:scale-[0.97] transition-all" type="button">
                  {"Secondaire"}
                </button>
              </div>
            </div>
            <div className="micro-card bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-4">
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">
                  Icônes animées
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  {"Rotation et mise à l'échelle subtiles lors de l'interaction."}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button className="group w-12 h-12 rounded-2xl bg-surface-container-low hover:bg-secondary-container hover:text-on-secondary-fixed flex items-center justify-center text-on-surface active:scale-[0.97] transition-all" type="button">
                  <span className="material-symbols-outlined transition-transform duration-300 group-hover:rotate-90">
                    settings
                  </span>
                </button>
                <button className="group w-12 h-12 rounded-2xl bg-surface-container-low hover:bg-tertiary-fixed hover:text-on-tertiary-fixed flex items-center justify-center text-on-surface active:scale-[0.97] transition-all" type="button">
                  <span className="material-symbols-outlined transition-transform duration-300 group-hover:scale-125">
                    favorite
                  </span>
                </button>
                <button className="group w-12 h-12 rounded-2xl bg-surface-container-low hover:bg-primary-container hover:text-on-primary flex items-center justify-center text-on-surface active:scale-[0.97] transition-all" type="button">
                  <span className="material-symbols-outlined transition-transform duration-300 group-hover:-translate-y-1">
                    cloud_upload
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
    </div>
  );
}
