/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_inscription_annuelle_adm_33/code.html — ne pas éditer à la main. */
export default function InscriptionAnnuelleAdm33Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-8">
        <a className="w-11 h-11 rounded-2xl bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight transition-transform duration-200 hover:scale-105" href="#" title="UniPortail · Administration">
          {"U"}
        </a>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4">
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined">
              dashboard
            </span>
          </a>
          <a aria-current="page" className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest text-primary dark:text-inverse-primary font-bold ambient-shadow transition-all duration-200" href="#" title="Étudiants">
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
      <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 md:hidden">
              <div className="w-9 h-9 rounded-xl bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm">
                U
              </div>
            </div>
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center gap-2 bg-surface-container-lowest px-4 py-2 rounded-full ambient-shadow w-64 lg:w-80">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                search
              </span>
              <input className="bg-transparent border-0 p-0 text-body-md font-body-md text-on-surface placeholder:text-outline focus:ring-0 w-full" placeholder="Rechercher un étudiant, un dossier..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="relative w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 ambient-shadow" type="button">
              <span className="material-symbols-outlined text-[20px]">
                notifications
              </span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 ambient-shadow" type="button">
              <span className="material-symbols-outlined text-[20px]">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover ring-2 ring-surface-container-lowest ambient-shadow" data-alt="Portrait éditorial lumineux du Doyen de l'université dans un bureau contemporain baigné de lumière naturelle, portant une veste sombre structurée sur une chemise blanche, expression bienveillante et assurée, arrière-plan épuré gris clair #f8f9fa avec touche de corail doux, esthétique minimaliste moderne." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDqCRN_skeR74V9x-75rBMjVT4RddaIN6l81wq2UDAP57vf8_h7h6fjyBjiiryFSbM0ndI4vvV8HnscHhjnPp0AcoKQuOGieIyKACDOTxhjBiweBWVtiaPyuFStTG2Ceb3R81p6IDw2OIW52tEx5ecoZwfW4M3o5f_4uiE6Sk13Kn-T_lCnA-cryzm-V4p-MmJRswFV23qhkOmXfIITpTUxMuhVnIso90rHXhPtjQ" />
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 md:pt-6">
        <div className="flex flex-col gap-3 mb-8">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary-container"></span>
              {"ADM-33 · Étudiants & Inscriptions"}
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              Session 2024 – 2025
            </span>
          </div>
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
            {"Inscription annuelle d'un étudiant"}
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            {"Finalisez l'affectation pédagogique en sélectionnant la classe, la vague d'inscription et le groupe de travaux dirigés avant la validation administrative."}
          </p>
        </div>
        <section aria-label="Progression de l'inscription" className="bg-surface-container-lowest rounded-lg p-5 md:p-6 ambient-shadow mb-8">
          <ol className="grid grid-cols-1 sm:grid-cols-5 gap-4 sm:gap-2 items-start">
            <li className="flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2 relative">
              <div className="flex items-center w-full gap-2">
                <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 font-label-lg text-label-lg">
                  <span className="material-symbols-outlined text-[18px]">
                    check
                  </span>
                </span>
                <div className="hidden sm:block h-0.5 flex-1 bg-primary rounded-full"></div>
              </div>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Étape 1
                </p>
                <p className="font-label-lg text-label-lg text-on-surface">
                  Année universitaire
                </p>
              </div>
            </li>
            <li className="flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2 relative">
              <div className="flex items-center w-full gap-2">
                <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 font-label-lg text-label-lg">
                  <span className="material-symbols-outlined text-[18px]">
                    check
                  </span>
                </span>
                <div className="hidden sm:block h-0.5 flex-1 bg-primary rounded-full"></div>
              </div>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Étape 2
                </p>
                <p className="font-label-lg text-label-lg text-on-surface">
                  Formation
                </p>
              </div>
            </li>
            <li className="flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2 relative">
              <div className="flex items-center w-full gap-2">
                <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 font-label-lg text-label-lg">
                  <span className="material-symbols-outlined text-[18px]">
                    check
                  </span>
                </span>
                <div className="hidden sm:block h-0.5 flex-1 bg-secondary-container rounded-full"></div>
              </div>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Étape 3
                </p>
                <p className="font-label-lg text-label-lg text-on-surface">
                  Niveau
                </p>
              </div>
            </li>
            <li aria-current="step" className="flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2 relative">
              <div className="flex items-center w-full gap-2">
                <span className="w-8 h-8 rounded-full bg-secondary-container text-on-secondary-fixed flex items-center justify-center shrink-0 font-label-lg text-label-lg ring-4 ring-secondary-fixed">
                  {"4"}
                </span>
                <div className="hidden sm:block h-0.5 flex-1 bg-surface-container-high rounded-full"></div>
              </div>
              <div>
                <p className="font-label-sm text-label-sm text-secondary font-semibold">
                  Étape 4 · En cours
                </p>
                <p className="font-label-lg text-label-lg text-on-surface">
                  Classe / Vague / Groupe
                </p>
              </div>
            </li>
            <li className="flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2 relative opacity-60">
              <div className="flex items-center w-full gap-2">
                <span className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center shrink-0 font-label-lg text-label-lg">
                  {"5"}
                </span>
              </div>
              <div>
                <p className="font-label-sm text-label-sm text-on-surface-variant">
                  Étape 5
                </p>
                <p className="font-label-lg text-label-lg text-on-surface-variant">
                  Validation
                </p>
              </div>
            </li>
          </ol>
        </section>
        <section aria-label="Récapitulatif de l'étudiant" className="bg-primary-container text-on-primary rounded-lg p-6 md:p-8 ambient-shadow-lg mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4 md:gap-5">
              <img alt="Camille Bernard" className="w-16 h-16 rounded-full object-cover ring-2 ring-tertiary-fixed-dim shrink-0" data-alt="Portrait photographique éditorial de Camille Bernard, étudiante universitaire souriante en informatique, lumière douce naturelle de studio, pull minimaliste clair, fond neutre épuré avec contraste noir et blanc et accent jaune doré subtil, style contemporain." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHLnXTzq-5AbSA3igcy9R7moVff26cPKB1vWVneI14N9z3FDfXZxOvK0mnBgfvCktjXz5dvMZkCIP3kfDSb9WPIaydZ25PlKwlMSWEqbF4r2xSnGg8v8409D6Qx6kEV1VGTCq4LDKuDn8EDNUnvMBbw_GzfimDRVW0oYyQAIbtgJg8emInj2lP3d_rvxsJdFydx1DFEq5IoEBan8IZBumXUueV1CQkBQrygBTQAY0" />
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h2 className="font-headline-sm text-headline-sm text-on-primary">
                    Camille Bernard
                  </h2>
                  <span className="px-3 py-0.5 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm font-semibold">
                    {"#ETU-2024-142"}
                  </span>
                </div>
                <p className="font-body-md text-body-md text-primary-fixed-dim mt-1">
                  {"camille.bernard@univ-portail.fr · Statut : Réinscription validée financièrement"}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 md:gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 border-on-primary-container/20">
              <div className="bg-inverse-surface/60 rounded-2xl px-4 py-3">
                <p className="font-label-sm text-label-sm text-primary-fixed-dim">
                  Année
                </p>
                <p className="font-title-md text-title-md text-on-primary mt-0.5">
                  2024 – 2025
                </p>
              </div>
              <div className="bg-inverse-surface/60 rounded-2xl px-4 py-3">
                <p className="font-label-sm text-label-sm text-primary-fixed-dim">
                  Formation
                </p>
                <p className="font-title-md text-title-md text-on-primary mt-0.5">
                  Licence Info
                </p>
              </div>
              <div className="bg-inverse-surface/60 rounded-2xl px-4 py-3">
                <p className="font-label-sm text-label-sm text-primary-fixed-dim">
                  Niveau
                </p>
                <p className="font-title-md text-title-md text-tertiary-fixed-dim mt-0.5">
                  L3 (Sem. 5)
                </p>
              </div>
            </div>
          </div>
        </section>
        <form className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start" id="wizard-step-4">
          <div className="lg:col-span-8 bg-surface-container-lowest rounded-lg p-6 md:p-8 ambient-shadow flex flex-col gap-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-headline-md text-headline-md text-on-surface">
                  Affectation pédagogique
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant mt-1">
                  {"Sélectionnez la classe, la vague et le groupe de TD pour l'étudiant."}
                </p>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-[16px]">
                  tune
                </span>
                {"Étape 4 / 5"}
              </span>
            </div>
            <div className="flex flex-col gap-3">
              <label className="font-label-lg text-label-lg text-on-surface flex items-center gap-2" htmlFor="select-classe">
                <span className="material-symbols-outlined text-[20px] text-secondary">
                  class
                </span>
                {"Classe"}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="classe-options">
                <label className="cursor-pointer group">
                  <input checked className="peer sr-only" data-capacity="12" data-total="35" name="classe" type="radio" value="L3 Info - Groupe A" />
                  <div className="p-4 rounded-2xl bg-surface-container-low peer-checked:bg-primary peer-checked:text-on-primary transition-all duration-200 flex items-center justify-between">
                    <div>
                      <p className="font-title-md text-title-md">
                        L3 Info - Groupe A
                      </p>
                      <p className="font-body-sm text-body-sm opacity-75 mt-0.5">
                        Parcours Génie Logiciel · Matin
                      </p>
                    </div>
                    <span className="material-symbols-outlined opacity-0 peer-checked:opacity-100 text-tertiary-fixed-dim">
                      check_circle
                    </span>
                  </div>
                </label>
                <label className="cursor-pointer group">
                  <input className="peer sr-only" data-capacity="5" data-total="35" name="classe" type="radio" value="L3 Info - Groupe B" />
                  <div className="p-4 rounded-2xl bg-surface-container-low peer-checked:bg-primary peer-checked:text-on-primary transition-all duration-200 flex items-center justify-between">
                    <div>
                      <p className="font-title-md text-title-md">
                        L3 Info - Groupe B
                      </p>
                      <p className="font-body-sm text-body-sm opacity-75 mt-0.5">
                        Parcours Data & IA · Après-midi
                      </p>
                    </div>
                    <span className="material-symbols-outlined opacity-0 peer-checked:opacity-100 text-tertiary-fixed-dim">
                      check_circle
                    </span>
                  </div>
                </label>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <label className="font-label-lg text-label-lg text-on-surface flex items-center gap-2" htmlFor="select-vague">
                <span className="material-symbols-outlined text-[20px] text-secondary">
                  event_upcoming
                </span>
                {"Vague d'inscription"}
              </label>
              <select className="w-full rounded-2xl bg-surface-container-low border-0 px-4 py-3.5 font-body-lg text-body-lg text-on-surface focus:ring-2 focus:ring-primary transition-all" id="select-vague" name="vague">
                <option selected value="Vague 1 - Septembre">
                  Vague 1 - Septembre (Rentrée principale)
                </option>
                <option value="Vague 2 - Octobre">
                  Vague 2 - Octobre (Rentrée décalée)
                </option>
                <option value="Vague 3 - Janvier">
                  Vague 3 - Janvier (Semestre 6)
                </option>
              </select>
            </div>
            <div className="flex flex-col gap-3">
              <span className="font-label-lg text-label-lg text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] text-secondary">
                  groups
                </span>
                {"Groupe de TD"}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3" id="td-options">
                <label className="cursor-pointer">
                  <input className="peer sr-only" data-td-cap="4" data-td-total="20" name="td" type="radio" value="TD-01" />
                  <div className="p-4 rounded-2xl bg-surface-container-low peer-checked:bg-secondary-container peer-checked:text-on-secondary-fixed transition-all duration-200 text-center">
                    <p className="font-title-md text-title-md">
                      TD-01
                    </p>
                    <p className="font-label-sm text-label-sm opacity-80 mt-0.5">
                      4 places libres
                    </p>
                  </div>
                </label>
                <label className="cursor-pointer">
                  <input checked className="peer sr-only" data-td-cap="12" data-td-total="20" name="td" type="radio" value="TD-02" />
                  <div className="p-4 rounded-2xl bg-surface-container-low peer-checked:bg-secondary-container peer-checked:text-on-secondary-fixed transition-all duration-200 text-center">
                    <p className="font-title-md text-title-md">
                      TD-02
                    </p>
                    <p className="font-label-sm text-label-sm opacity-80 mt-0.5">
                      12 places libres
                    </p>
                  </div>
                </label>
                <label className="cursor-pointer">
                  <input className="peer sr-only" data-td-cap="9" data-td-total="20" name="td" type="radio" value="TD-03" />
                  <div className="p-4 rounded-2xl bg-surface-container-low peer-checked:bg-secondary-container peer-checked:text-on-secondary-fixed transition-all duration-200 text-center">
                    <p className="font-title-md text-title-md">
                      TD-03
                    </p>
                    <p className="font-label-sm text-label-sm opacity-80 mt-0.5">
                      9 places libres
                    </p>
                  </div>
                </label>
              </div>
            </div>
            <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 pt-4">
              <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg hover:bg-surface-container-high transition-all duration-200" type="button">
                <span className="material-symbols-outlined text-[20px]">
                  arrow_back
                </span>
                {"Précédent"}
              </button>
              <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 ambient-shadow" type="submit">
                {"Continuer vers la validation"}
                <span className="material-symbols-outlined text-[20px] text-tertiary-fixed-dim">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
          <aside className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-secondary-container text-on-secondary-fixed rounded-lg p-6 ambient-shadow">
              <div className="flex items-center justify-between mb-4">
                <span className="font-label-sm text-label-sm uppercase tracking-wider opacity-80">
                  Capacité restante
                </span>
                <span className="w-9 h-9 rounded-full bg-on-secondary-fixed/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">
                    chair_alt
                  </span>
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-headline-lg text-headline-lg" id="capacity-count">
                  12
                </span>
                <span className="font-body-lg text-body-lg opacity-85">
                  places restantes
                </span>
              </div>
              <p className="font-body-sm text-body-sm opacity-85 mt-1" id="capacity-detail">
                {"Sur 20 places disponibles pour le groupe TD-02"}
              </p>
              <div className="w-full h-2.5 bg-on-secondary-fixed/15 rounded-full mt-5 overflow-hidden">
                <div className="h-full bg-on-secondary-fixed rounded-full transition-all duration-300" id="capacity-bar" style={{"width": "40%"}}></div>
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col gap-4">
              <h4 className="font-title-md text-title-md text-on-surface">
                Résumé de l'affectation
              </h4>
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between py-2 border-b border-surface-container">
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Classe
                  </span>
                  <span className="font-label-lg text-label-lg text-on-surface" id="recap-classe">
                    L3 Info - Groupe A
                  </span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-surface-container">
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Vague
                  </span>
                  <span className="font-label-lg text-label-lg text-on-surface" id="recap-vague">
                    Vague 1 - Septembre
                  </span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Groupe de TD
                  </span>
                  <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm font-semibold" id="recap-td">
                    TD-02
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </form>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2 flex items-center justify-around ambient-shadow-lg">
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center gap-1 py-1 px-3 text-primary font-bold" href="#">
        <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes
        </span>
      </a>
    </nav>
    </div>
  );
}
