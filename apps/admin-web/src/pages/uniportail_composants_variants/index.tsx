/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_composants_variants/code.html — ne pas éditer à la main. */
export default function ComposantsVariantsPage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside aria-label="Navigation principale" className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-8">
        <a className="w-11 h-11 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm transition-all duration-200 hover:scale-105" href="#top" title="UniPortail — Administration">
          {"U"}
        </a>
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
      </div>
      <div className="flex flex-col items-center gap-4">
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest ambient-shadow text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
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
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest ambient-shadow px-4 py-2 flex items-center justify-around">
      <a className="flex flex-col items-center gap-1 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 p-2 text-primary font-bold" href="#">
        <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
          settings
        </span>
        <span className="font-label-sm text-label-sm">
          UI Kit
        </span>
      </a>
    </nav>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-16" id="top">
      <header className="w-full bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-6 flex-1">
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
                UniPortail
              </span>
              <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                UI Kit
              </span>
            </div>
            <div className="relative max-w-xs w-full hidden sm:block">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                search
              </span>
              <input className="w-full pl-10 pr-4 py-2 rounded-full bg-surface-container-lowest text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant border-0 ambient-shadow focus:ring-2 focus:ring-primary-container transition-all duration-200" placeholder="Rechercher un composant..." type="text" />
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
              <img className="w-10 h-10 rounded-full object-cover ambient-shadow" data-alt="Portrait éditorial moderne d'un doyen d'université souriant, portant une veste sombre minimaliste sur un fond gris clair neutre #f8f9fa, éclairage doux de studio, style photographie institutionnelle contemporaine et chaleureuse." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdbvG0wM9Nbc3NNgIiqrm1xHkta00KIBkYLxFdTMOzB2Fl7QCgq3x7dP0M5Sp7guBgJXqBHrOfXZVLsgz25Uof-E-a96gFJFOs57WYFV_vfwj27gQU1PVtn6vNYOUDMq9v-RA26OIfVgZU9cJtP-b4ogdaNJ_IpayOpHA5wMCzmPH-gxl2YuNxFssMZIRIHfT-wUmNoxts1V3WRmd3HWc4dXnA_pqqAHZpWwQ_GE4" />
              <div className="hidden lg:block">
                <p className="font-label-lg text-label-lg text-on-surface leading-tight">
                  Prof. M. Laurent
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-tight">
                  Administration
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 pt-6 space-y-10">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-lowest ambient-shadow font-label-sm text-label-sm text-on-surface-variant">
              <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></span>
              {"Documentation Design System v2.4"}
            </div>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {"Système de Design & Composants"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              {"Référentiel des composants, variants, états interactifs et effets de survol — Campus Moderne"}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm ambient-shadow hover:bg-surface-container-low transition-all duration-200" href="#couleurs">
              Couleurs
            </a>
            <a className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm ambient-shadow hover:bg-surface-container-low transition-all duration-200" href="#boutons">
              Boutons
            </a>
            <a className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm ambient-shadow hover:bg-surface-container-low transition-all duration-200" href="#badges">
              Badges
            </a>
            <a className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm ambient-shadow hover:bg-surface-container-low transition-all duration-200" href="#saisie">
              Contrôles
            </a>
            <a className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm ambient-shadow hover:bg-surface-container-low transition-all duration-200" href="#cartes">
              Cartes
            </a>
            <a className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm ambient-shadow hover:bg-surface-container-low transition-all duration-200" href="#navigation">
              Navigation
            </a>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow space-y-6" id="couleurs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="font-headline-md text-headline-md text-on-surface">
                1. Palette de Couleurs & Surfaces
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Contraste éditorial entre noir profond, accents énergiques et surfaces tonales claires.
              </p>
            </div>
            <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container-low px-3 py-1 rounded-full self-start">
              Tokens Tailwind
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-2xl bg-surface-container-low p-3 space-y-3">
              <div className="h-24 rounded-xl bg-primary-container flex items-end p-3">
                <span className="font-label-sm text-label-sm text-on-primary bg-tertiary/40 px-2 py-0.5 rounded-full">
                  #111111 / #1C1B1B
                </span>
              </div>
              <div className="px-1">
                <p className="font-title-md text-title-md text-on-surface">
                  Noir Profond
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Primary Container & Cartes KPI
                </p>
              </div>
            </div>
            <div className="rounded-2xl bg-surface-container-low p-3 space-y-3">
              <div className="h-24 rounded-xl bg-tertiary-fixed-dim flex items-end p-3">
                <span className="font-label-sm text-label-sm text-on-tertiary-fixed bg-surface-container-lowest/80 px-2 py-0.5 rounded-full">
                  #F1C031
                </span>
              </div>
              <div className="px-1">
                <p className="font-title-md text-title-md text-on-surface">
                  Jaune Doré
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Accent primaire & CTA sur fond sombre
                </p>
              </div>
            </div>
            <div className="rounded-2xl bg-surface-container-low p-3 space-y-3">
              <div className="h-24 rounded-xl bg-secondary-container flex items-end p-3">
                <span className="font-label-sm text-label-sm text-on-secondary-container bg-surface-container-lowest/85 px-2 py-0.5 rounded-full">
                  #FE835B
                </span>
              </div>
              <div className="px-1">
                <p className="font-title-md text-title-md text-on-surface">
                  Orange Corail
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Accent secondaire & Cartes d'action
                </p>
              </div>
            </div>
            <div className="rounded-2xl bg-surface-container-low p-3 space-y-3">
              <div className="h-24 rounded-xl bg-error flex items-end p-3">
                <span className="font-label-sm text-label-sm text-on-error bg-tertiary/30 px-2 py-0.5 rounded-full">
                  #BA1A1A
                </span>
              </div>
              <div className="px-1">
                <p className="font-title-md text-title-md text-on-surface">
                  Rouge Erreur
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Actions destructives & alertes
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
            <div className="space-y-3">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Surfaces & Élévation Tonale
              </h3>
              <div className="grid grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 space-y-1">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    #FFFFFF
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface font-semibold">
                    Carte Pure
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-surface space-y-1">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    #F8F9FA
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface font-semibold">
                    Fond Portail
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-surface-container-low space-y-1">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    #F3F4F5
                  </span>
                  <p className="font-body-sm text-body-sm text-on-surface font-semibold">
                    Conteneur Bas
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Hiérarchie des Textes
              </h3>
              <div className="grid grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-surface-container-low space-y-1">
                  <p className="font-title-md text-title-md text-on-surface">
                    Aa Bb
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    #191C1D · Principal
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-surface-container-low space-y-1">
                  <p className="font-title-md text-title-md text-on-surface-variant">
                    Aa Bb
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    #444748 · Secondaire
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-surface-container-low space-y-1">
                  <p className="font-title-md text-title-md text-outline">
                    Aa Bb
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    #747878 · Discret
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow space-y-6" id="boutons">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-headline-md text-headline-md text-on-surface">
                2. Boutons & Variants
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Matrice complète des états interactifs : Défaut, Survol (élévation/teinte), Actif et Désactivé.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg hover:bg-tertiary-fixed transition-all duration-200 ambient-shadow" type="button">
                <span className="material-symbols-outlined text-[20px]">
                  add
                </span>
                {"Nouvelle annonce"}
              </button>
              <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg hover:bg-on-primary-fixed-variant transition-all duration-200" type="button">
                <span className="material-symbols-outlined text-[20px]">
                  save
                </span>
                {"Enregistrer"}
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <div className="min-w-[720px] space-y-3">
              <div className="grid grid-cols-5 gap-4 px-4 py-2 text-on-surface-variant font-label-sm text-label-sm">
                <div>
                  Variant
                </div>
                <div>
                  Défaut
                </div>
                <div>
                  Survol (Hover)
                </div>
                <div>
                  Actif (Pressed)
                </div>
                <div>
                  Désactivé
                </div>
              </div>
              <div className="grid grid-cols-5 gap-4 items-center p-4 rounded-2xl bg-surface-container-low">
                <div>
                  <p className="font-label-lg text-label-lg text-on-surface">
                    Primaire
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Jaune Doré
                  </p>
                </div>
                <div>
                  <button className="px-5 py-2.5 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg" type="button">
                    Action
                  </button>
                </div>
                <div className="space-y-1">
                  <button className="px-5 py-2.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-lg text-label-lg -translate-y-0.5 ambient-shadow-hover" type="button">
                    Action
                  </button>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Teinte claire + élévation
                  </p>
                </div>
                <div>
                  <button className="px-5 py-2.5 rounded-full bg-on-tertiary-container text-on-tertiary font-label-lg text-label-lg scale-95" type="button">
                    Action
                  </button>
                </div>
                <div>
                  <button className="px-5 py-2.5 rounded-full bg-surface-container-high text-outline font-label-lg text-label-lg cursor-not-allowed opacity-70" disabled type="button">
                    Action
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-5 gap-4 items-center p-4 rounded-2xl bg-surface-container-low">
                <div>
                  <p className="font-label-lg text-label-lg text-on-surface">
                    Secondaire
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Noir Profond
                  </p>
                </div>
                <div>
                  <button className="px-5 py-2.5 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg" type="button">
                    Valider
                  </button>
                </div>
                <div className="space-y-1">
                  <button className="px-5 py-2.5 rounded-full bg-on-primary-fixed-variant text-on-primary font-label-lg text-label-lg -translate-y-0.5 ambient-shadow-hover" type="button">
                    Valider
                  </button>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Gris anthracite + ombre
                  </p>
                </div>
                <div>
                  <button className="px-5 py-2.5 rounded-full bg-tertiary text-on-primary font-label-lg text-label-lg scale-95" type="button">
                    Valider
                  </button>
                </div>
                <div>
                  <button className="px-5 py-2.5 rounded-full bg-surface-container-high text-outline font-label-lg text-label-lg cursor-not-allowed opacity-70" disabled type="button">
                    Valider
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-5 gap-4 items-center p-4 rounded-2xl bg-surface-container-low">
                <div>
                  <p className="font-label-lg text-label-lg text-on-surface">
                    Contour
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Outline
                  </p>
                </div>
                <div>
                  <button className="px-5 py-2.5 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface font-label-lg text-label-lg" type="button">
                    Exporter
                  </button>
                </div>
                <div className="space-y-1">
                  <button className="px-5 py-2.5 rounded-full border border-on-surface bg-surface-container-high text-on-surface font-label-lg text-label-lg" type="button">
                    Exporter
                  </button>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Fond ton neutre
                  </p>
                </div>
                <div>
                  <button className="px-5 py-2.5 rounded-full border border-primary-container bg-surface-container-highest text-on-surface font-label-lg text-label-lg scale-95" type="button">
                    Exporter
                  </button>
                </div>
                <div>
                  <button className="px-5 py-2.5 rounded-full border border-outline-variant/50 text-outline font-label-lg text-label-lg cursor-not-allowed opacity-60" disabled type="button">
                    Exporter
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-5 gap-4 items-center p-4 rounded-2xl bg-surface-container-low">
                <div>
                  <p className="font-label-lg text-label-lg text-on-surface">
                    Fantôme
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Ghost
                  </p>
                </div>
                <div>
                  <button className="px-5 py-2.5 rounded-full text-on-surface font-label-lg text-label-lg" type="button">
                    Annuler
                  </button>
                </div>
                <div className="space-y-1">
                  <button className="px-5 py-2.5 rounded-full bg-surface-container-highest text-on-surface font-label-lg text-label-lg" type="button">
                    Annuler
                  </button>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Fond gris subtil
                  </p>
                </div>
                <div>
                  <button className="px-5 py-2.5 rounded-full bg-surface-dim text-on-surface font-label-lg text-label-lg scale-95" type="button">
                    Annuler
                  </button>
                </div>
                <div>
                  <button className="px-5 py-2.5 rounded-full text-outline font-label-lg text-label-lg cursor-not-allowed opacity-60" disabled type="button">
                    Annuler
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-5 gap-4 items-center p-4 rounded-2xl bg-surface-container-low">
                <div>
                  <p className="font-label-lg text-label-lg text-on-surface">
                    Destructif
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Suppression
                  </p>
                </div>
                <div>
                  <button className="px-5 py-2.5 rounded-full bg-error text-on-error font-label-lg text-label-lg" type="button">
                    Supprimer
                  </button>
                </div>
                <div className="space-y-1">
                  <button className="px-5 py-2.5 rounded-full bg-on-error-container text-on-error font-label-lg text-label-lg -translate-y-0.5 ambient-shadow-hover" type="button">
                    Supprimer
                  </button>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Rouge soutenu
                  </p>
                </div>
                <div>
                  <button className="px-5 py-2.5 rounded-full bg-on-error-container text-on-error font-label-lg text-label-lg scale-95" type="button">
                    Supprimer
                  </button>
                </div>
                <div>
                  <button className="px-5 py-2.5 rounded-full bg-error-container text-on-error-container/50 font-label-lg text-label-lg cursor-not-allowed opacity-70" disabled type="button">
                    Supprimer
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow space-y-6" id="badges">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              3. Badges, Pilules & Filtres
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Indicateurs de statuts éditoriaux et pilules de filtrage interactives.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-4">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Variants de statuts
              </h3>
              <div className="flex flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                  {"Publiée"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                  {"Planifiée"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-highest text-on-surface-variant font-label-sm text-label-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
                  {"Brouillon"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm">
                  <span className="material-symbols-outlined text-[14px]">
                    priority_high
                  </span>
                  {"Urgent"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm">
                  {"Académique"}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant font-label-sm text-label-sm">
                  {"Maintenance"}
                </span>
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-4">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Pilules de filtres
              </h3>
              <div className="flex flex-wrap items-center gap-3">
                <button className="px-4 py-2 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg" type="button">
                  {"Toutes (Actif)"}
                </button>
                <button className="px-4 py-2 rounded-full bg-surface-container-lowest text-on-surface-variant font-label-lg text-label-lg hover:bg-surface-container-high hover:text-on-surface transition-all duration-200" type="button">
                  {"Catégorie (Inactif)"}
                </button>
                <button className="px-4 py-2 rounded-full bg-surface-container-high text-on-surface font-label-lg text-label-lg ambient-shadow" type="button">
                  {"Survol (Simulé)"}
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow space-y-6" id="saisie">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              4. Champs de Saisie & Contrôles
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Formulaires épurés avec états de focus nets et interrupteurs tactiles.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block font-label-lg text-label-lg text-on-surface">
                Barre de recherche arrondie
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                  search
                </span>
                <input className="w-full pl-11 pr-4 py-3 rounded-full bg-surface-container-low text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant border border-outline-variant/40 focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary-container focus:border-transparent transition-all duration-200" placeholder="Rechercher un étudiant, un cours..." type="text" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block font-label-lg text-label-lg text-on-surface">
                Menu déroulant (Select)
              </label>
              <select className="w-full px-4 py-3 rounded-xl bg-surface-container-lowest text-body-md font-body-md text-on-surface border border-outline-variant focus:ring-2 focus:ring-primary-container focus:border-transparent transition-all duration-200">
                <option>
                  Faculté des Sciences & Technologies
                </option>
                <option>
                  Faculté de Droit & Économie
                </option>
                <option>
                  Institut Universitaire de Design
                </option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="block font-label-lg text-label-lg text-on-surface">
                Champ texte standard
              </label>
              <input className="w-full px-4 py-3 rounded-xl bg-surface-container-lowest text-body-md font-body-md text-on-surface border border-outline-variant focus:ring-2 focus:ring-primary-container focus:border-transparent transition-all duration-200" type="text" value="Licence 3 Informatique" />
            </div>
            <div className="space-y-2">
              <label className="block font-label-lg text-label-lg text-on-surface">
                Champ avec Focus (Simulé)
              </label>
              <input className="w-full px-4 py-3 rounded-xl bg-surface-container-lowest text-body-md font-body-md text-on-surface ring-2 ring-secondary-container border-transparent outline-none" type="text" value="Saisie active en cours..." />
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-surface-container-low space-y-4">
            <h3 className="font-label-lg text-label-lg text-on-surface">
              Interrupteurs (Toggles)
            </h3>
            <div className="flex flex-wrap items-center gap-8">
              <div className="flex items-center gap-3">
                <button aria-checked="true" className="w-12 h-7 rounded-full bg-primary-container p-1 flex items-center justify-end transition-all duration-200" role="switch" type="button">
                  <span className="w-5 h-5 rounded-full bg-surface-container-lowest ambient-shadow"></span>
                </button>
                <span className="font-body-md text-body-md text-on-surface">
                  Activé
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button aria-checked="false" className="w-12 h-7 rounded-full bg-surface-container-highest p-1 flex items-center justify-start transition-all duration-200" role="switch" type="button">
                  <span className="w-5 h-5 rounded-full bg-surface-container-lowest ambient-shadow"></span>
                </button>
                <span className="font-body-md text-body-md text-on-surface-variant">
                  Désactivé
                </span>
              </div>
              <div className="flex items-center gap-3">
                <button aria-checked="true" className="w-12 h-7 rounded-full bg-secondary-container p-1 flex items-center justify-end ring-4 ring-secondary-fixed transition-all duration-200" role="switch" type="button">
                  <span className="w-5 h-5 rounded-full bg-surface-container-lowest ambient-shadow"></span>
                </button>
                <span className="font-body-md text-body-md text-on-surface">
                  Survol (Simulé)
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow space-y-6" id="cartes">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              5. Cartes & Conteneurs (Variants & Survol)
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Cartes KPI à fort contraste et conteneurs standards avec élévation au survol.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-lg bg-primary-container text-on-primary p-6 flex flex-col justify-between space-y-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm">
                  {"+12.4% ce semestre"}
                </span>
                <div className="w-10 h-10 rounded-full bg-on-primary/10 flex items-center justify-center text-tertiary-fixed-dim">
                  <span className="material-symbols-outlined">
                    school
                  </span>
                </div>
              </div>
              <div>
                <p className="font-headline-lg text-headline-lg text-on-primary">
                  14 820
                </p>
                <p className="font-body-md text-body-md text-on-primary-container">
                  Étudiants inscrits
                </p>
              </div>
            </div>
            <div className="rounded-lg bg-secondary-container text-on-secondary-fixed p-6 flex flex-col justify-between space-y-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-lowest text-on-secondary-container font-label-sm text-label-sm">
                  {"Action requise"}
                </span>
                <div className="w-10 h-10 rounded-full bg-surface-container-lowest/30 flex items-center justify-center text-on-secondary-fixed">
                  <span className="material-symbols-outlined">
                    payments
                  </span>
                </div>
              </div>
              <div>
                <p className="font-headline-lg text-headline-lg text-surface-container-lowest">
                  94.2%
                </p>
                <p className="font-body-md text-body-md text-on-secondary-fixed">
                  Frais de scolarité réglés
                </p>
              </div>
            </div>
            <div className="rounded-lg bg-surface-container-lowest border border-outline-variant/60 p-6 flex flex-col justify-between space-y-6 ambient-shadow-hover -translate-y-1 transition-all duration-200">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  {"État Survol (Simulé)"}
                </span>
                <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface">
                  <span className="material-symbols-outlined">
                    event_available
                  </span>
                </div>
              </div>
              <div>
                <p className="font-headline-md text-headline-md text-on-surface">
                  Session d'examens
                </p>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Ombre ambiante douce et bordure subtile au survol.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow space-y-6" id="navigation">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              6. Navigation & Actions Rapides
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              États des éléments de menu latéral et boutons d'actions rapides de tableau.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-3">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Items de menu
              </h3>
              <div className="space-y-2 max-w-sm">
                <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-surface-container-lowest ambient-shadow text-primary font-bold">
                  <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
                    dashboard
                  </span>
                  <span className="font-label-lg text-label-lg">
                    Tableau de bord (Actif)
                  </span>
                </div>
                <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-surface-container-high text-on-surface">
                  <span className="material-symbols-outlined">
                    school
                  </span>
                  <span className="font-label-lg text-label-lg">
                    Étudiants (Survol)
                  </span>
                </div>
                <div className="flex items-center gap-3 px-4 py-3 rounded-2xl text-on-surface-variant">
                  <span className="material-symbols-outlined">
                    calendar_month
                  </span>
                  <span className="font-label-lg text-label-lg">
                    Emploi du temps (Inactif)
                  </span>
                </div>
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-4">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Actions rapides de tableau
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-lowest">
                  <span className="font-body-md text-body-md text-on-surface-variant">
                    État Défaut
                  </span>
                  <div className="flex items-center gap-2">
                    <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-all duration-200" title="Voir" type="button">
                      <span className="material-symbols-outlined text-[20px]">
                        visibility
                      </span>
                    </button>
                    <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-all duration-200" title="Modifier" type="button">
                      <span className="material-symbols-outlined text-[20px]">
                        edit
                      </span>
                    </button>
                    <button className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-error-container hover:text-error transition-all duration-200" title="Supprimer" type="button">
                      <span className="material-symbols-outlined text-[20px]">
                        delete
                      </span>
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-surface-container-lowest">
                  <span className="font-body-md text-body-md text-on-surface-variant">
                    État Survol (Simulé)
                  </span>
                  <div className="flex items-center gap-2">
                    <button className="w-9 h-9 rounded-full flex items-center justify-center bg-surface-container-high text-on-surface" title="Voir" type="button">
                      <span className="material-symbols-outlined text-[20px]">
                        visibility
                      </span>
                    </button>
                    <button className="w-9 h-9 rounded-full flex items-center justify-center bg-tertiary-fixed text-on-tertiary-fixed" title="Modifier" type="button">
                      <span className="material-symbols-outlined text-[20px]">
                        edit
                      </span>
                    </button>
                    <button className="w-9 h-9 rounded-full flex items-center justify-center bg-error-container text-error" title="Supprimer" type="button">
                      <span className="material-symbols-outlined text-[20px]">
                        delete
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow space-y-6" id="modales-infobulles">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              7. Modales & Infobulles
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Fenêtres de dialogue, confirmations et bulles d'aide contextuelles
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-4">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Modales (Dialogues)
              </h3>
              <div className="space-y-4">
                <div className="rounded-2xl bg-surface-container-lowest p-5 ambient-shadow border border-outline-variant/30 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        info
                      </span>
                    </div>
                    <div className="space-y-1">
                      <p className="font-title-md text-title-md text-on-surface">
                        Confirmer la publication ?
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Cette annonce sera immédiatement visible sur le portail étudiant.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-2.5">
                    <button className="px-4 py-2 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface font-label-lg text-label-lg hover:bg-surface-container-low transition-all duration-200" type="button">
                      Annuler
                    </button>
                    <button className="px-4 py-2 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg hover:bg-tertiary-fixed transition-all duration-200" type="button">
                      Publier
                    </button>
                  </div>
                </div>
                <div className="rounded-2xl bg-surface-container-lowest p-5 ambient-shadow border border-outline-variant/30 space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-error-container text-on-error-container flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        warning
                      </span>
                    </div>
                    <div className="space-y-1">
                      <p className="font-title-md text-title-md text-on-surface">
                        Supprimer l'annonce ?
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Cette action est irréversible. Les données associées seront définitivement effacées.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-2.5">
                    <button className="px-4 py-2 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface font-label-lg text-label-lg hover:bg-surface-container-low transition-all duration-200" type="button">
                      Annuler
                    </button>
                    <button className="px-4 py-2 rounded-full bg-error text-on-error font-label-lg text-label-lg hover:bg-on-error-container transition-all duration-200" type="button">
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-4">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Infobulles (Tooltips)
              </h3>
              <div className="space-y-6 pt-2">
                <div className="flex items-center justify-between p-4 rounded-xl bg-surface-container-lowest">
                  <span className="font-body-md text-body-md text-on-surface-variant">
                    Au-dessus d'un bouton d'icône
                  </span>
                  <div className="relative inline-flex flex-col items-center">
                    <div className="mb-2 px-3 py-1.5 rounded-lg bg-primary-container text-on-primary font-label-sm text-label-sm whitespace-nowrap relative ambient-shadow">
                      Modifier l'élément
                      <span className="w-2 h-2 bg-primary-container rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2"></span>
                    </div>
                    <button className="w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface" title="Modifier" type="button">
                      <span className="material-symbols-outlined text-[20px]">
                        edit
                      </span>
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-surface-container-lowest">
                  <div className="flex items-center gap-2">
                    <span className="font-label-lg text-label-lg text-on-surface">
                      Visibilité publique
                    </span>
                    <span className="w-5 h-5 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-label-sm text-label-sm">
                      ?
                    </span>
                  </div>
                  <div className="relative inline-flex items-center">
                    <div className="px-3 py-1.5 rounded-lg bg-primary-container text-on-primary font-label-sm text-label-sm relative ambient-shadow">
                      <span className="w-2 h-2 bg-primary-container rotate-45 absolute -left-1 top-1/2 -translate-y-1/2"></span>
                      Visible par tous les étudiants inscrits
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-surface-container-lowest">
                  <span className="font-body-md text-body-md text-on-surface-variant">
                    État & raccourci clavier
                  </span>
                  <div className="relative inline-flex flex-col items-center">
                    <div className="mb-2 px-3 py-1.5 rounded-lg bg-primary-container text-on-primary font-label-sm text-label-sm whitespace-nowrap relative ambient-shadow flex items-center gap-2">
                      <span>
                        Enregistrer
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-on-primary/10 text-on-primary text-[11px]">
                        Ctrl+S
                      </span>
                      <span className="w-2 h-2 bg-primary-container rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2"></span>
                    </div>
                    <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg" type="button">
                      <span className="material-symbols-outlined text-[18px]">
                        save
                      </span>
                      Enregistrer
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow space-y-6" id="notifications-progression">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              8. Notifications Toast & Barres de progression
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Retours visuels éphémères, alertes d'action et indicateurs d'avancement.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-4">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Notifications Toast
              </h3>
              <div className="space-y-3">
                <div className="rounded-2xl bg-surface-container-lowest border border-outline-variant/40 p-4 ambient-shadow flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        check_circle
                      </span>
                    </div>
                    <div className="space-y-0.5">
                      <p className="font-title-md text-title-md text-on-surface">
                        Annonce publiée avec succès
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Visible immédiatement par tous les étudiants.
                      </p>
                    </div>
                  </div>
                  <button aria-label="Fermer" className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-all duration-200 shrink-0" type="button">
                    <span className="material-symbols-outlined text-[18px]">
                      close
                    </span>
                  </button>
                </div>
                <div className="rounded-2xl bg-primary-container text-on-primary p-4 ambient-shadow flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-tertiary-fixed-dim text-[22px] shrink-0">
                      info
                    </span>
                    <p className="font-body-md text-body-md text-on-primary">
                      3 notes en attente de validation
                    </p>
                  </div>
                  <button className="px-3 py-1 rounded-full text-tertiary-fixed-dim font-label-lg text-label-lg hover:bg-on-primary/10 transition-all duration-200 shrink-0" type="button">
                    Consulter
                  </button>
                </div>
                <div className="rounded-2xl bg-surface-container-lowest border border-error p-4 ambient-shadow flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-error-container text-error flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        error
                      </span>
                    </div>
                    <div className="space-y-0.5">
                      <p className="font-title-md text-title-md text-on-surface">
                        Échec de la synchronisation
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Veuillez réessayer dans quelques instants.
                      </p>
                    </div>
                  </div>
                  <button aria-label="Fermer" className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-error-container hover:text-error transition-all duration-200 shrink-0" type="button">
                    <span className="material-symbols-outlined text-[18px]">
                      close
                    </span>
                  </button>
                </div>
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-6">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Barres de progression
              </h3>
              <div className="space-y-5">
                <div className="p-4 rounded-xl bg-surface-container-lowest space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label-lg text-label-lg text-on-surface">
                      Importation des dossiers étudiants
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      75%
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-surface-container-low overflow-hidden">
                    <div className="h-full rounded-full bg-tertiary-fixed-dim" style={{"width": "75%"}}></div>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-surface-container-lowest space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label-lg text-label-lg text-on-surface">
                      Capacité d'accueil amphithéâtre
                    </span>
                    <span className="font-label-sm text-label-sm text-secondary">
                      92%
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-surface-container-low overflow-hidden">
                    <div className="h-full rounded-full bg-secondary-container" style={{"width": "92%"}}></div>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-surface-container-lowest space-y-3">
                  <span className="block font-label-lg text-label-lg text-on-surface">
                    Progression par étapes
                  </span>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="w-7 h-7 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-label-sm text-label-sm">
                        <span className="material-symbols-outlined text-[16px]">
                          check
                        </span>
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface">
                        1. Brouillon
                      </span>
                    </div>
                    <div className="flex-1 h-0.5 bg-primary-container"></div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="w-7 h-7 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed flex items-center justify-center font-label-sm text-label-sm font-bold">
                        2
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface font-semibold">
                        2. Révision
                      </span>
                    </div>
                    <div className="flex-1 h-0.5 bg-surface-container-highest"></div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="w-7 h-7 rounded-full bg-surface-container-highest text-on-surface-variant flex items-center justify-center font-label-sm text-label-sm">
                        3
                      </span>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        3. Publication
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow space-y-6" id="tableaux-pagination">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              9. Tableaux & Pagination
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Tableaux de données structurés, états de survol de ligne et barre de pagination complète.
            </p>
          </div>
          <div className="rounded-2xl border border-outline-variant/40 overflow-hidden bg-surface-container-lowest">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="bg-surface-container-low border-b border-outline-variant/40">
                    <th className="py-3.5 px-5 font-label-sm text-label-sm text-on-surface-variant">
                      Étudiant
                    </th>
                    <th className="py-3.5 px-5 font-label-sm text-label-sm text-on-surface-variant">
                      Filière
                    </th>
                    <th className="py-3.5 px-5 font-label-sm text-label-sm text-on-surface-variant">
                      Date d'inscription
                    </th>
                    <th className="py-3.5 px-5 font-label-sm text-label-sm text-on-surface-variant">
                      Statut
                    </th>
                    <th className="py-3.5 px-5 font-label-sm text-label-sm text-on-surface-variant text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/30">
                  <tr className="hover:bg-surface-container-low/60 transition-colors duration-150">
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-label-sm text-label-sm font-bold">
                          CL
                        </div>
                        <div>
                          <p className="font-label-lg text-label-lg text-on-surface">
                            Camille Lefèvre
                          </p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            c.lefevre@uniportail.fr
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-5 font-body-md text-body-md text-on-surface">
                      Licence 3 Informatique
                    </td>
                    <td className="py-4 px-5 font-body-md text-body-md text-on-surface-variant">
                      12 sept. 2024
                    </td>
                    <td className="py-4 px-5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                        Inscrit
                      </span>
                    </td>
                    <td className="py-4 px-5 text-right">
                      <button className="w-8 h-8 rounded-full inline-flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" type="button">
                        <span className="material-symbols-outlined text-[18px]">
                          more_horiz
                        </span>
                      </button>
                    </td>
                  </tr>
                  <tr className="bg-surface-container-low transition-colors duration-150">
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-secondary-container text-on-secondary-fixed flex items-center justify-center font-label-sm text-label-sm font-bold">
                          TM
                        </div>
                        <div>
                          <p className="font-label-lg text-label-lg text-on-surface">
                            Thomas Moreau 
                            <span className="ml-1.5 text-[11px] font-normal text-on-surface-variant">
                              (Survol simulé)
                            </span>
                          </p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            t.moreau@uniportail.fr
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-5 font-body-md text-body-md text-on-surface">
                      Master 1 Droit Public
                    </td>
                    <td className="py-4 px-5 font-body-md text-body-md text-on-surface-variant">
                      14 sept. 2024
                    </td>
                    <td className="py-4 px-5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                        En attente
                      </span>
                    </td>
                    <td className="py-4 px-5 text-right">
                      <button className="w-8 h-8 rounded-full inline-flex items-center justify-center bg-surface-container-high text-on-surface transition-all" type="button">
                        <span className="material-symbols-outlined text-[18px]">
                          more_horiz
                        </span>
                      </button>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/60 transition-colors duration-150">
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-surface-container-highest text-on-surface flex items-center justify-center font-label-sm text-label-sm font-bold">
                          SB
                        </div>
                        <div>
                          <p className="font-label-lg text-label-lg text-on-surface">
                            Sarah Benali
                          </p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            s.benali@uniportail.fr
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-5 font-body-md text-body-md text-on-surface">
                      Licence 2 Économie
                    </td>
                    <td className="py-4 px-5 font-body-md text-body-md text-on-surface-variant">
                      15 sept. 2024
                    </td>
                    <td className="py-4 px-5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                        Inscrit
                      </span>
                    </td>
                    <td className="py-4 px-5 text-right">
                      <button className="w-8 h-8 rounded-full inline-flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" type="button">
                        <span className="material-symbols-outlined text-[18px]">
                          more_horiz
                        </span>
                      </button>
                    </td>
                  </tr>
                  <tr className="hover:bg-surface-container-low/60 transition-colors duration-150">
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-error-container text-on-error-container flex items-center justify-center font-label-sm text-label-sm font-bold">
                          LD
                        </div>
                        <div>
                          <p className="font-label-lg text-label-lg text-on-surface">
                            Lucas Dubois
                          </p>
                          <p className="font-body-sm text-body-sm text-on-surface-variant">
                            l.dubois@uniportail.fr
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-5 font-body-md text-body-md text-on-surface">
                      Master 2 Design
                    </td>
                    <td className="py-4 px-5 font-body-md text-body-md text-on-surface-variant">
                      09 sept. 2024
                    </td>
                    <td className="py-4 px-5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
                        Suspendu
                      </span>
                    </td>
                    <td className="py-4 px-5 text-right">
                      <button className="w-8 h-8 rounded-full inline-flex items-center justify-center text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-all" type="button">
                        <span className="material-symbols-outlined text-[18px]">
                          more_horiz
                        </span>
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-5 py-4 border-t border-outline-variant/40 bg-surface-container-low/50">
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Affichage de 
                <span className="font-semibold text-on-surface">
                  1
                </span>
                 à 
                <span className="font-semibold text-on-surface">
                  5
                </span>
                 sur 
                <span className="font-semibold text-on-surface">
                  48
                </span>
                 résultats
              </p>
              <div className="flex items-center gap-1.5">
                <button className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-outline-variant/60 bg-surface-container-lowest text-on-surface-variant font-label-sm text-label-sm hover:bg-surface-container-high hover:text-on-surface transition-all" type="button">
                  <span className="material-symbols-outlined text-[16px]">
                    chevron_left
                  </span>
                  Précédent
                </button>
                <button className="w-8 h-8 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm font-bold flex items-center justify-center" type="button">
                  1
                </button>
                <button className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface font-label-sm text-label-sm flex items-center justify-center" title="État survol simulé" type="button">
                  2
                </button>
                <button className="w-8 h-8 rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface font-label-sm text-label-sm flex items-center justify-center transition-all" type="button">
                  3
                </button>
                <span className="px-1.5 text-on-surface-variant font-label-sm text-label-sm">
                  ...
                </span>
                <button className="w-8 h-8 rounded-full text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface font-label-sm text-label-sm flex items-center justify-center transition-all" type="button">
                  10
                </button>
                <button className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-outline-variant/60 bg-surface-container-lowest text-on-surface font-label-sm text-label-sm hover:bg-surface-container-high transition-all" type="button">
                  Suivant
                  <span className="material-symbols-outlined text-[16px]">
                    chevron_right
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow space-y-6" id="skeletons">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              10. Squelettes de chargement (Skeletons)
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Indicateurs de chargement structurels avec animation pulse subtile.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-4">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Squelette de carte KPI
              </h3>
              <div className="rounded-2xl bg-surface-container-lowest p-5 border border-outline-variant/30 space-y-5 animate-pulse">
                <div className="flex items-center justify-between">
                  <div className="h-6 w-28 rounded-full bg-surface-container-highest"></div>
                  <div className="w-10 h-10 rounded-full bg-surface-container-highest"></div>
                </div>
                <div className="space-y-2">
                  <div className="h-9 w-32 rounded-xl bg-surface-container-highest"></div>
                  <div className="h-4 w-40 rounded-full bg-surface-container-high"></div>
                </div>
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-4">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Squelette de ligne de tableau
              </h3>
              <div className="space-y-3 animate-pulse">
                <div className="p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-surface-container-highest shrink-0"></div>
                    <div className="space-y-2">
                      <div className="h-3.5 w-32 rounded-full bg-surface-container-highest"></div>
                      <div className="h-3 w-24 rounded-full bg-surface-container-high"></div>
                    </div>
                  </div>
                  <div className="h-6 w-16 rounded-full bg-surface-container-highest shrink-0"></div>
                </div>
                <div className="p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-surface-container-highest shrink-0"></div>
                    <div className="space-y-2">
                      <div className="h-3.5 w-28 rounded-full bg-surface-container-highest"></div>
                      <div className="h-3 w-20 rounded-full bg-surface-container-high"></div>
                    </div>
                  </div>
                  <div className="h-6 w-16 rounded-full bg-surface-container-highest shrink-0"></div>
                </div>
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-4">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Squelette de fiche profil / article
              </h3>
              <div className="rounded-2xl bg-surface-container-lowest p-4 border border-outline-variant/30 space-y-4 animate-pulse">
                <div className="h-28 w-full rounded-xl bg-surface-container-highest"></div>
                <div className="space-y-2.5">
                  <div className="h-4 w-3/4 rounded-full bg-surface-container-highest"></div>
                  <div className="h-3 w-full rounded-full bg-surface-container-high"></div>
                  <div className="h-3 w-5/6 rounded-full bg-surface-container-high"></div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow space-y-6" id="onglets-accordeons">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              11. Onglets & Accordéons
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Navigation par onglets et panneaux dépliables pour organiser le contenu.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-4">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Onglets (Tabs)
              </h3>
              <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-full bg-surface-container-lowest border border-outline-variant/30">
                <button className="px-4 py-2 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg" type="button">
                  Aperçu (Actif)
                </button>
                <button className="px-4 py-2 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg" type="button">
                  Survol (Simulé)
                </button>
                <button className="px-4 py-2 rounded-full text-on-surface-variant hover:text-on-surface font-label-lg text-label-lg transition-all" type="button">
                  Notes
                </button>
                <button className="px-4 py-2 rounded-full text-on-surface-variant hover:text-on-surface font-label-lg text-label-lg transition-all" type="button">
                  Documents
                </button>
              </div>
              <div className="p-4 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 space-y-1.5">
                <p className="font-title-md text-title-md text-on-surface">
                  Synthèse du dossier
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Consultez les informations générales, le parcours académique et les inscriptions actives de l'étudiant.
                </p>
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-4">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Accordéons (Accordions)
              </h3>
              <div className="space-y-3">
                <div className="rounded-2xl bg-surface-container-lowest border border-outline-variant/40 p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-title-md text-title-md text-on-surface">
                      Modalités d'inscription administrative
                    </span>
                    <span className="material-symbols-outlined text-on-surface">
                      expand_less
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Les pièces justificatives doivent être déposées avant le 30 septembre sur le portail étudiant pour valider l'année universitaire.
                  </p>
                </div>
                <div className="rounded-2xl bg-surface-container-high border border-outline-variant/40 p-4 flex items-center justify-between gap-2">
                  <span className="font-title-md text-title-md text-on-surface">
                    Calendrier des examens (Survol Simulé)
                  </span>
                  <span className="material-symbols-outlined text-on-surface">
                    expand_more
                  </span>
                </div>
                <div className="rounded-2xl bg-surface-container-lowest border border-outline-variant/30 p-4 flex items-center justify-between gap-2">
                  <span className="font-title-md text-title-md text-on-surface">
                    Bourses & aides financières
                  </span>
                  <span className="material-symbols-outlined text-on-surface-variant">
                    expand_more
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow space-y-6" id="selecteurs-choix">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              12. Sélecteurs & Choix multiples
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Sélecteur de date, sélection multiple avec étiquettes, boutons radio et cases à cocher.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-4">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Sélecteur de date (Date Picker)
              </h3>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                  calendar_today
                </span>
                <input className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-surface-container-lowest text-body-md font-body-md text-on-surface border border-outline-variant" readOnly type="text" value="18 Avril 2025" />
              </div>
              <div className="rounded-2xl bg-surface-container-lowest border border-outline-variant/30 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-label-lg text-label-lg text-on-surface">
                    Avril 2025
                  </span>
                  <div className="flex items-center gap-1">
                    <button className="w-7 h-7 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low" type="button">
                      <span className="material-symbols-outlined text-[18px]">
                        chevron_left
                      </span>
                    </button>
                    <button className="w-7 h-7 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low" type="button">
                      <span className="material-symbols-outlined text-[18px]">
                        chevron_right
                      </span>
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center font-label-sm text-label-sm text-on-surface-variant">
                  <span>
                    Lu
                  </span>
                  <span>
                    Ma
                  </span>
                  <span>
                    Me
                  </span>
                  <span>
                    Je
                  </span>
                  <span>
                    Ve
                  </span>
                  <span>
                    Sa
                  </span>
                  <span>
                    Di
                  </span>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center font-body-sm text-body-sm">
                  <span className="py-1.5 text-outline">
                    31
                  </span>
                  <span className="py-1.5 text-on-surface">
                    1
                  </span>
                  <span className="py-1.5 text-on-surface">
                    2
                  </span>
                  <span className="py-1.5 text-on-surface">
                    3
                  </span>
                  <span className="py-1.5 text-on-surface">
                    4
                  </span>
                  <span className="py-1.5 text-on-surface">
                    5
                  </span>
                  <span className="py-1.5 text-on-surface">
                    6
                  </span>
                  <span className="py-1.5 text-on-surface">
                    7
                  </span>
                  <span className="py-1.5 text-on-surface">
                    8
                  </span>
                  <span className="py-1.5 text-on-surface">
                    9
                  </span>
                  <span className="py-1.5 text-on-surface">
                    10
                  </span>
                  <span className="py-1.5 text-on-surface">
                    11
                  </span>
                  <span className="py-1.5 text-on-surface">
                    12
                  </span>
                  <span className="py-1.5 text-on-surface">
                    13
                  </span>
                  <span className="py-1.5 text-on-surface">
                    14
                  </span>
                  <span className="py-1.5 text-on-surface">
                    15
                  </span>
                  <span className="py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-semibold" title="Survol simulé">
                    16
                  </span>
                  <span className="py-1.5 text-on-surface">
                    17
                  </span>
                  <span className="py-1.5 rounded-full bg-primary-container text-on-primary font-bold">
                    18
                  </span>
                  <span className="py-1.5 text-on-surface">
                    19
                  </span>
                  <span className="py-1.5 text-on-surface">
                    20
                  </span>
                </div>
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-4">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Sélecteur multiple (Multi-select)
              </h3>
              <div className="p-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm">
                  Licence 3
                  <button className="hover:text-tertiary-fixed-dim" type="button">
                    ×
                  </button>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm">
                  Master 1
                  <button className="hover:text-tertiary-fixed-dim" type="button">
                    ×
                  </button>
                </span>
              </div>
              <div className="rounded-2xl bg-surface-container-lowest border border-outline-variant/40 p-2 space-y-1 ambient-shadow">
                <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-surface-container-low">
                  <span className="w-4 h-4 rounded bg-primary-container text-on-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[14px]">
                      check
                    </span>
                  </span>
                  <span className="font-body-md text-body-md text-on-surface">
                    Licence 3
                  </span>
                </div>
                <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-surface-container-low">
                  <span className="w-4 h-4 rounded bg-primary-container text-on-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[14px]">
                      check
                    </span>
                  </span>
                  <span className="font-body-md text-body-md text-on-surface">
                    Master 1
                  </span>
                </div>
                <div className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-surface-container-low/60">
                  <span className="w-4 h-4 rounded border border-outline-variant bg-surface-container-lowest"></span>
                  <span className="font-body-md text-body-md text-on-surface-variant">
                    Master 2
                  </span>
                </div>
                <div className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-surface-container-low/60">
                  <span className="w-4 h-4 rounded border border-outline-variant bg-surface-container-lowest"></span>
                  <span className="font-body-md text-body-md text-on-surface-variant">
                    Doctorat
                  </span>
                </div>
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-5">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Sélecteurs d'options (Radio & Checkbox)
              </h3>
              <div className="space-y-2.5">
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Boutons Radio
                </p>
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full border-4 border-primary-container bg-surface-container-lowest"></span>
                  <span className="font-body-md text-body-md text-on-surface">
                    Semestre 1 (Sélectionné)
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full border border-outline-variant bg-surface-container-lowest"></span>
                  <span className="font-body-md text-body-md text-on-surface">
                    Semestre 2
                  </span>
                </div>
                <div className="flex items-center gap-3 opacity-60">
                  <span className="w-5 h-5 rounded-full border border-outline-variant bg-surface-container-high"></span>
                  <span className="font-body-md text-body-md text-outline">
                    Annuel (Désactivé)
                  </span>
                </div>
              </div>
              <div className="space-y-2.5 pt-2 border-t border-outline-variant/40">
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Cases à cocher
                </p>
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded bg-tertiary-fixed-dim text-on-tertiary-fixed flex items-center justify-center">
                    <span className="material-symbols-outlined text-[16px]">
                      check
                    </span>
                  </span>
                  <span className="font-body-md text-body-md text-on-surface">
                    Notifications par e-mail
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded border border-outline-variant bg-surface-container-lowest"></span>
                  <span className="font-body-md text-body-md text-on-surface">
                    Rappels SMS
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded border border-on-surface bg-surface-container-high ring-2 ring-surface-container-highest"></span>
                  <span className="font-body-md text-body-md text-on-surface">
                    Survol (Simulé)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow space-y-6" id="curseurs-televersement">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              13. Curseurs (Sliders) & Téléversement de fichiers
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Sélecteurs de valeurs continues, plages numériques et zones d'importation de documents.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-6">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Curseurs (Sliders)
              </h3>
              <div className="p-4 rounded-xl bg-surface-container-lowest space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label-lg text-label-lg text-on-surface">
                    Seuil de réussite
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm font-semibold">
                    13 / 20
                  </span>
                </div>
                <div className="relative w-full h-2 rounded-full bg-surface-container-highest">
                  <div className="h-full rounded-full bg-tertiary-fixed-dim" style={{"width": "65%"}}></div>
                  <span className="w-5 h-5 rounded-full bg-surface-container-lowest border-2 border-tertiary-fixed-dim ambient-shadow absolute top-1/2" style={{"left": "65%", "transform": "translate(-50%, -50%)"}}></span>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-lowest space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label-lg text-label-lg text-on-surface">
                    Capacité d'accueil (étudiants)
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface font-semibold">
                    50 — 150
                  </span>
                </div>
                <div className="relative w-full h-2 rounded-full bg-surface-container-highest">
                  <div className="h-full rounded-full bg-primary-container absolute" style={{"left": "25%", "width": "50%"}}></div>
                  <span className="w-5 h-5 rounded-full bg-surface-container-lowest border-2 border-primary-container ambient-shadow absolute top-1/2" style={{"left": "25%", "transform": "translate(-50%, -50%)"}}></span>
                  <span className="w-5 h-5 rounded-full bg-surface-container-lowest border-2 border-primary-container ambient-shadow absolute top-1/2" style={{"left": "75%", "transform": "translate(-50%, -50%)"}}></span>
                </div>
              </div>
              <div className="p-4 rounded-xl bg-surface-container-lowest space-y-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Survol (Simulé)
                    </span>
                  </div>
                  <div className="relative w-full h-2 rounded-full bg-surface-container-highest mt-4">
                    <div className="h-full rounded-full bg-tertiary-fixed-dim" style={{"width": "80%"}}></div>
                    <div className="absolute top-1/2" style={{"left": "80%", "transform": "translate(-50%, -50%)"}}>
                      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-lg bg-primary-container text-on-primary font-label-sm text-label-sm whitespace-nowrap ambient-shadow">
                        80%
                      </div>
                      <span className="block w-6 h-6 rounded-full bg-surface-container-lowest border-2 border-tertiary-fixed-dim ring-4 ring-tertiary-fixed ambient-shadow-hover"></span>
                    </div>
                  </div>
                </div>
                <div className="space-y-2 pt-2 border-t border-outline-variant/30 opacity-60">
                  <span className="font-body-sm text-body-sm text-outline">
                    Désactivé
                  </span>
                  <div className="relative w-full h-2 rounded-full bg-surface-container-highest">
                    <div className="h-full rounded-full bg-outline" style={{"width": "40%"}}></div>
                    <span className="w-5 h-5 rounded-full bg-surface-container-high border-2 border-outline absolute top-1/2" style={{"left": "40%", "transform": "translate(-50%, -50%)"}}></span>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-4">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Téléversement de fichiers (File Upload)
              </h3>
              <div className="border-2 border-dashed border-outline-variant rounded-2xl bg-surface-container-lowest p-6 flex flex-col items-center justify-center text-center gap-2">
                <div className="w-11 h-11 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant">
                  <span className="material-symbols-outlined text-[22px]">
                    cloud_upload
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface">
                  Glissez-déposez vos fichiers ici ou 
                  <span className="font-semibold underline">
                    parcourir
                  </span>
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  PDF, DOCX, PNG jusqu'à 10 Mo
                </p>
              </div>
              <div className="border-2 border-dashed border-tertiary-fixed-dim rounded-2xl bg-tertiary-fixed/20 p-4 flex flex-col items-center justify-center text-center gap-1.5">
                <div className="w-10 h-10 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">
                    file_upload
                  </span>
                </div>
                <p className="font-label-lg text-label-lg text-on-surface">
                  Relâchez pour importer les documents
                </p>
              </div>
              <div className="space-y-2.5">
                <div className="p-3.5 rounded-xl bg-surface-container-lowest border border-outline-variant/30 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-surface-container-low flex items-center justify-center text-on-surface shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        description
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="font-label-lg text-label-lg text-on-surface truncate">
                        Releve_Notes_S1.pdf
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        1.4 Mo
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      Importé
                    </span>
                    <button aria-label="Supprimer" className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-error-container hover:text-error transition-all" type="button">
                      <span className="material-symbols-outlined text-[18px]">
                        delete
                      </span>
                    </button>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-surface-container-lowest border border-outline-variant/30 space-y-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-surface-container-low flex items-center justify-center text-on-surface shrink-0">
                        <span className="material-symbols-outlined text-[20px]">
                          description
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="font-label-lg text-label-lg text-on-surface truncate">
                          Liste_Inscriptions_2025.xlsx
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          Importation en cours · 60%
                        </p>
                      </div>
                    </div>
                    <button aria-label="Annuler" className="w-8 h-8 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-all shrink-0" type="button">
                      <span className="material-symbols-outlined text-[18px]">
                        close
                      </span>
                    </button>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-surface-container-low overflow-hidden">
                    <div className="h-full rounded-full bg-tertiary-fixed-dim" style={{"width": "60%"}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow space-y-6" id="menus-contextuels">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              14. Menus contextuels & Listes d'actions
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Menus flottants avec raccourcis clavier et listes d'actions rapides pour l'administration.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-label-lg text-label-lg text-on-surface">
                  Menu contextuel (Context Menu)
                </h3>
                <button aria-label="Actions" className="w-9 h-9 rounded-full bg-surface-container-lowest ambient-shadow flex items-center justify-center text-on-surface" type="button">
                  <span className="material-symbols-outlined text-[20px]">
                    more_vert
                  </span>
                </button>
              </div>
              <div className="max-w-xs ml-auto rounded-2xl bg-surface-container-lowest border border-outline-variant/40 p-2 ambient-shadow space-y-1">
                <button className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-on-surface hover:bg-surface-container-low transition-colors" type="button">
                  <span className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                      edit
                    </span>
                    <span className="font-body-md text-body-md">
                      Modifier
                    </span>
                  </span>
                  <span className="font-label-sm text-label-sm text-outline">
                    Ctrl+E
                  </span>
                </button>
                <button className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-on-surface hover:bg-surface-container-low transition-colors" type="button">
                  <span className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                      content_copy
                    </span>
                    <span className="font-body-md text-body-md">
                      Dupliquer
                    </span>
                  </span>
                  <span className="font-label-sm text-label-sm text-outline">
                    Ctrl+D
                  </span>
                </button>
                <button className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-surface-container-high text-on-surface transition-colors" type="button">
                  <span className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[18px] text-on-surface">
                      picture_as_pdf
                    </span>
                    <span className="font-body-md text-body-md font-semibold">
                      Exporter en PDF
                    </span>
                  </span>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Survol
                  </span>
                </button>
                <div className="my-1 border-t border-outline-variant/40"></div>
                <button className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-error hover:bg-error-container transition-colors" type="button">
                  <span className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[18px]">
                      delete
                    </span>
                    <span className="font-body-md text-body-md font-semibold">
                      Supprimer
                    </span>
                  </span>
                  <span className="font-label-sm text-label-sm text-error/70">
                    Suppr
                  </span>
                </button>
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-4">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Liste d'actions / Menu rapide
              </h3>
              <div className="rounded-2xl bg-surface-container-lowest border border-outline-variant/40 divide-y divide-outline-variant/30 overflow-hidden">
                <button className="w-full flex items-center justify-between gap-4 p-4 text-left hover:bg-surface-container-low/60 transition-colors" type="button">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        campaign
                      </span>
                    </div>
                    <div>
                      <p className="font-title-md text-title-md text-on-surface">
                        Publier une annonce
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Diffuser une information sur le portail étudiant
                      </p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant">
                    chevron_right
                  </span>
                </button>
                <button className="w-full flex items-center justify-between gap-4 p-4 text-left bg-surface-container-low transition-colors" type="button">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-primary-container text-on-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        upload_file
                      </span>
                    </div>
                    <div>
                      <p className="font-title-md text-title-md text-on-surface">
                        Importer des notes 
                        <span className="ml-1.5 font-label-sm text-label-sm text-on-surface-variant font-normal">
                          (Survol simulé)
                        </span>
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Charger un fichier CSV ou Excel de résultats
                      </p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-on-surface">
                    chevron_right
                  </span>
                </button>
                <button className="w-full flex items-center justify-between gap-4 p-4 text-left hover:bg-surface-container-low/60 transition-colors" type="button">
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">
                        description
                      </span>
                    </div>
                    <div>
                      <p className="font-title-md text-title-md text-on-surface">
                        Générer un relevé
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Éditer les attestations et relevés officiels
                      </p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-on-surface-variant">
                    chevron_right
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow space-y-6" id="graphiques-indicateurs">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              15. Graphiques & Indicateurs de données
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Visualisations éditoriales des inscriptions, répartition par cycle et courbes de tendance.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-4 lg:col-span-2">
              <div className="flex items-center justify-between">
                <h3 className="font-label-lg text-label-lg text-on-surface">
                  Évolution des inscriptions mensuelles
                </h3>
                <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container-lowest px-3 py-1 rounded-full">
                  Jan — Juin 2025
                </span>
              </div>
              <div className="rounded-2xl bg-surface-container-lowest p-6 border border-outline-variant/30 pt-12">
                <div className="relative h-48">
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-7">
                    <div className="border-b border-dashed border-outline-variant/40 w-full"></div>
                    <div className="border-b border-dashed border-outline-variant/40 w-full"></div>
                    <div className="border-b border-dashed border-outline-variant/40 w-full"></div>
                    <div className="border-b border-outline-variant/60 w-full"></div>
                  </div>
                  <div className="relative z-10 grid grid-cols-6 gap-4 items-end h-full">
                    <div className="flex flex-col items-center gap-2.5 h-full justify-end">
                      <div className="w-10 rounded-t-xl bg-surface-container-high transition-all" style={{"height": "44%"}}></div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        Jan
                      </span>
                    </div>
                    <div className="flex flex-col items-center gap-2.5 h-full justify-end">
                      <div className="w-10 rounded-t-xl bg-surface-container-high transition-all" style={{"height": "58%"}}></div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        Fév
                      </span>
                    </div>
                    <div className="flex flex-col items-center gap-2.5 h-full justify-end">
                      <div className="w-10 rounded-t-xl bg-surface-container-high transition-all" style={{"height": "50%"}}></div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        Mar
                      </span>
                    </div>
                    <div className="flex flex-col items-center gap-2.5 h-full justify-end">
                      <div className="w-10 rounded-t-xl bg-surface-container-high transition-all" style={{"height": "70%"}}></div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        Avr
                      </span>
                    </div>
                    <div className="flex flex-col items-center gap-2.5 h-full justify-end relative">
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-[#111111] text-white font-label-sm text-label-sm whitespace-nowrap ambient-shadow">
                        420 inscrits
                        <span className="w-2 h-2 bg-[#111111] rotate-45 absolute -bottom-1 left-1/2 -translate-x-1/2"></span>
                      </div>
                      <div className="w-10 rounded-t-xl bg-[#f5c332] ambient-shadow" style={{"height": "92%"}}></div>
                      <span className="font-label-sm text-label-sm text-on-surface font-bold">
                        Mai
                      </span>
                    </div>
                    <div className="flex flex-col items-center gap-2.5 h-full justify-end">
                      <div className="w-10 rounded-t-xl bg-[#111111] transition-all" style={{"height": "76%"}}></div>
                      <span className="font-label-sm text-label-sm text-on-surface-variant">
                        Juin
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-4">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Répartition par cycle
              </h3>
              <div className="rounded-2xl bg-surface-container-lowest p-5 border border-outline-variant/30 flex items-center justify-between gap-4 h-[calc(100%-2.25rem)]">
                <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="45" fill="none" stroke="#e7e8e9" strokeWidth={14}></circle>
                    <circle cx="60" cy="60" r="45" fill="none" stroke="#111111" strokeWidth={14} strokeLinecap="round" strokeDasharray="154 283" stroke-dashoffset="0"></circle>
                    <circle cx="60" cy="60" r="45" fill="none" stroke="#f5c332" strokeWidth={14} strokeLinecap="round" strokeDasharray="75 283" stroke-dashoffset="-166"></circle>
                    <circle cx="60" cy="60" r="45" fill="none" stroke="#f57c42" strokeWidth={14} strokeLinecap="round" strokeDasharray="24 283" stroke-dashoffset="-253"></circle>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-headline-sm text-headline-sm text-on-surface font-bold leading-tight">
                      1 240
                    </span>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Étudiants
                    </span>
                  </div>
                </div>
                <div className="flex-1 space-y-3">
                  <div className="flex items-center justify-between text-body-sm">
                    <span className="flex items-center gap-2 text-on-surface">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#111111]"></span>
                      Licence
                    </span>
                    <span className="font-semibold text-on-surface">
                      58%
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-body-sm">
                    <span className="flex items-center gap-2 text-on-surface">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#f5c332]"></span>
                      Master
                    </span>
                    <span className="font-semibold text-on-surface">
                      30%
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-body-sm">
                    <span className="flex items-center gap-2 text-on-surface">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#f57c42]"></span>
                      Doctorat
                    </span>
                    <span className="font-semibold text-on-surface">
                      12%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-surface-container-low flex items-center justify-between gap-4">
              <div className="space-y-2">
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Taux de réussite
                </p>
                <div className="flex items-center gap-3">
                  <span className="font-headline-md text-headline-md text-on-surface">
                    86,4%
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                    +12,4%
                  </span>
                </div>
              </div>
              <svg className="w-32 h-12 shrink-0" viewBox="0 0 120 44" fill="none">
                <path d="M4 36 C24 34, 30 24, 48 26 C66 28, 76 14, 94 16 C104 17, 110 8, 116 6" stroke="#f5c332" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
            </div>
            <div className="p-5 rounded-2xl bg-surface-container-low flex items-center justify-between gap-4">
              <div className="space-y-2">
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Absentéisme
                </p>
                <div className="flex items-center gap-3">
                  <span className="font-headline-md text-headline-md text-on-surface">
                    4,8%
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                    -2,1%
                  </span>
                </div>
              </div>
              <svg className="w-32 h-12 shrink-0" viewBox="0 0 120 44" fill="none">
                <path d="M4 10 C22 12, 34 20, 52 18 C70 16, 82 28, 98 30 C106 31, 112 34, 116 36" stroke="#f57c42" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow space-y-6" id="profils-avatars">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              16. Cartes de profil & Avatars groupés
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Fiches enseignants, cartes compactes et piles d'avatars avec indicateurs de présence.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-4">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Carte de profil complète
              </h3>
              <div className="rounded-2xl bg-surface-container-lowest p-5 border border-outline-variant/30 space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-full bg-[#111111] text-white flex items-center justify-center font-headline-sm text-headline-sm shrink-0">
                      CM
                    </div>
                    <div>
                      <p className="font-title-md text-title-md text-on-surface">
                        Dr. Claire Martin
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Maître de conférences · Informatique
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                    Disponible
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-surface-container-low">
                  <div>
                    <p className="font-headline-sm text-headline-sm text-on-surface">
                      4 cours
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Semestre actif
                    </p>
                  </div>
                  <div>
                    <p className="font-headline-sm text-headline-sm text-on-surface">
                      180 étudiants
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Inscrits
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <button className="flex-1 px-4 py-2 rounded-full bg-[#111111] text-white font-label-lg text-label-lg hover:bg-on-primary-fixed-variant transition-all" type="button">
                    Contacter
                  </button>
                  <button className="flex-1 px-4 py-2 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface font-label-lg text-label-lg hover:bg-surface-container-low transition-all" type="button">
                    Voir le profil
                  </button>
                </div>
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-4">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Carte de profil compacte
              </h3>
              <div className="space-y-3">
                <div className="rounded-2xl bg-surface-container-lowest p-4 border border-outline-variant/30 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#f5c332] text-[#111111] flex items-center justify-center font-label-lg text-label-lg font-bold shrink-0">
                      AL
                    </div>
                    <div>
                      <p className="font-label-lg text-label-lg text-on-surface">
                        Antoine Lefèvre
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Responsable Scolarité
                      </p>
                    </div>
                  </div>
                  <button aria-label="Message" className="w-9 h-9 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-all" type="button">
                    <span className="material-symbols-outlined text-[20px]">
                      mail
                    </span>
                  </button>
                </div>
                <div className="rounded-2xl bg-surface-container-lowest p-4 border border-outline-variant/60 ambient-shadow-hover -translate-y-0.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#f57c42] text-white flex items-center justify-center font-label-lg text-label-lg font-bold shrink-0">
                      SB
                    </div>
                    <div>
                      <p className="font-label-lg text-label-lg text-on-surface">
                        Sarah Benali 
                        <span className="ml-1 font-normal text-[11px] text-on-surface-variant">
                          (Survol simulé)
                        </span>
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Coordinatrice Master
                      </p>
                    </div>
                  </div>
                  <button aria-label="Message" className="w-9 h-9 rounded-full flex items-center justify-center bg-surface-container-high text-on-surface transition-all" type="button">
                    <span className="material-symbols-outlined text-[20px]">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-5">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Avatars groupés (Avatar Stack)
              </h3>
              <div className="rounded-2xl bg-surface-container-lowest p-5 border border-outline-variant/30 space-y-5">
                <div className="space-y-2">
                  <p className="font-label-sm text-label-sm text-on-surface-variant">
                    Taille MD · Équipe pédagogique
                  </p>
                  <div className="flex items-center -space-x-3">
                    <div className="w-10 h-10 rounded-full bg-[#111111] text-white border-2 border-white flex items-center justify-center font-label-sm text-label-sm font-bold">
                      CM
                    </div>
                    <div className="w-10 h-10 rounded-full bg-[#f5c332] text-[#111111] border-2 border-white flex items-center justify-center font-label-sm text-label-sm font-bold">
                      AL
                    </div>
                    <div className="w-10 h-10 rounded-full bg-[#f57c42] text-white border-2 border-white flex items-center justify-center font-label-sm text-label-sm font-bold">
                      SB
                    </div>
                    <div className="w-10 h-10 rounded-full bg-[#111111] text-white border-2 border-white flex items-center justify-center font-label-sm text-label-sm font-bold">
                      +12
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="font-label-sm text-label-sm text-on-surface-variant">
                    Taille SM · Participants
                  </p>
                  <div className="flex items-center -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-surface-container-highest text-on-surface border-2 border-white flex items-center justify-center font-label-sm text-label-sm font-bold">
                      JD
                    </div>
                    <div className="w-8 h-8 rounded-full bg-tertiary-fixed text-on-tertiary-fixed border-2 border-white flex items-center justify-center font-label-sm text-label-sm font-bold">
                      ML
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#111111] text-white border-2 border-white flex items-center justify-center font-label-sm text-label-sm font-bold">
                      +8
                    </div>
                  </div>
                </div>
                <div className="space-y-2 pt-2 border-t border-outline-variant/30">
                  <p className="font-label-sm text-label-sm text-on-surface-variant">
                    Indicateurs de présence
                  </p>
                  <div className="flex items-center gap-5">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center font-label-sm text-label-sm font-bold">
                        EN
                      </div>
                      <span className="w-3 h-3 rounded-full bg-emerald-500 border-2 border-white absolute bottom-0 right-0" title="En ligne"></span>
                    </div>
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-surface-container-high text-on-surface flex items-center justify-center font-label-sm text-label-sm font-bold">
                        OC
                      </div>
                      <span className="w-3 h-3 rounded-full bg-[#f57c42] border-2 border-white absolute bottom-0 right-0" title="Occupé"></span>
                    </div>
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-label-sm text-label-sm font-bold">
                        HL
                      </div>
                      <span className="w-3 h-3 rounded-full bg-outline border-2 border-white absolute bottom-0 right-0" title="Hors ligne"></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow space-y-6" id="filtres-recherche">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              17. Filtres avancés & Barres de recherche
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Recherche rapide avec raccourci clavier, état actif et barre de filtres multicritères.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-4">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Barres de recherche
              </h3>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Standard avec raccourci clavier
                  </span>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-4 text-on-surface-variant text-[20px]">
                      search
                    </span>
                    <input className="w-full pl-11 pr-16 py-3 rounded-full bg-surface-container-lowest text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant border border-outline-variant/50" placeholder="Rechercher un étudiant, un cours..." type="text" />
                    <span className="absolute right-3.5 px-2 py-0.5 rounded-md bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm border border-outline-variant/40">
                      ⌘K
                    </span>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    État actif / Focus (Simulé)
                  </span>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-4 text-[#111111] text-[20px]">
                      search
                    </span>
                    <input className="w-full pl-11 pr-11 py-3 rounded-full bg-surface-container-lowest text-body-md font-body-md text-on-surface ring-2 ring-[#f5c332] border-transparent outline-none" type="text" value="Licence Informatique" />
                    <button aria-label="Effacer" className="absolute right-3 w-7 h-7 rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface flex items-center justify-center font-bold" type="button">
                      ×
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-5 rounded-2xl bg-surface-container-low space-y-4">
              <h3 className="font-label-lg text-label-lg text-on-surface">
                Barre de filtres avancés
              </h3>
              <div className="rounded-2xl bg-surface-container-lowest p-5 border border-outline-variant/30 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm hover:bg-surface-container-high transition-all" type="button">
                    <span>
                      Faculté : Sciences
                    </span>
                    <span className="material-symbols-outlined text-[18px]">
                      expand_more
                    </span>
                  </button>
                  <button className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm hover:bg-surface-container-high transition-all" type="button">
                    <span>
                      Année : 2024-2025
                    </span>
                    <span className="material-symbols-outlined text-[18px]">
                      expand_more
                    </span>
                  </button>
                  <button className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm hover:bg-surface-container-high transition-all" type="button">
                    <span>
                      Statut : Tous
                    </span>
                    <span className="material-symbols-outlined text-[18px]">
                      expand_more
                    </span>
                  </button>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-outline-variant/30">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#111111] text-white font-label-sm text-label-sm">
                      Licence 3
                      <button className="hover:text-[#f5c332]" type="button">
                        ×
                      </button>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#111111] text-white font-label-sm text-label-sm">
                      Boursier
                      <button className="hover:text-[#f5c332]" type="button">
                        ×
                      </button>
                    </span>
                  </div>
                  <button className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface underline" type="button">
                    Réinitialiser les filtres
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
    </div>
  );
}
