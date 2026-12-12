/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_tableau_de_bord_principal/code.html — ne pas éditer à la main. */
export default function TableauDeBordPrincipalPage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed z-40 dark:bg-inverse-surface h-[calc(100vh-2rem)] left-4 top-4 bg-surface-container-low rounded-[28px]">
      <div className="flex flex-col items-center gap-space-lg">
        <a aria-label="UniPortail" className="w-11 h-11 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight" href="#">
          {"U"}
        </a>
      </div>
      <nav aria-label="Navigation principale" className="flex flex-col items-center gap-space-md">
        <a aria-current="page" className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest ambient-shadow text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Tableau de bord">
          <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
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
      <div className="flex flex-col items-center gap-space-md">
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
    <div className="md:pl-20 min-h-screen flex flex-col">
      <header className="bg-surface dark:bg-inverse-surface w-full">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-space-md">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 ambient-shadow w-64 lg:w-80">
              <span className="material-symbols-outlined text-on-surface-variant text-xl mr-2">
                search
              </span>
              <input className="bg-transparent border-none p-0 text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant focus:ring-0 w-full" placeholder="Rechercher un étudiant, un cours..." type="search" />
            </div>
          </div>
          <div className="flex items-center gap-space-sm">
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
            <img className="w-10 h-10 rounded-full object-cover ml-2" data-alt="Portrait éditorial lumineux du Doyen de la faculté, Pr. Jean-Luc Moreau, homme distingué d'une cinquantaine d'années portant des lunettes fines et une veste sombre sur fond clair minimaliste, éclairage studio doux, esthétique moderne et chaleureuse." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0ZUqNNPDeu4jhv8QHgyUTMf0cDaCDWr4pvrg-_5Qu8jevw72YKn_9HPk29r2z5TQ4His8_jKaQUEV5UwENVjPx7fYQb0-4P2Kd24CYIcYp8z0PA9CRedaeSjE9s2gtQ2Unyj94Mru12liAFxXaETzwfCCne32PntriRLEJv6lZlWu9bb21pOxGS9mk1XrClwDpv5kKVGw9WRxBX2uyrS7DAthunJu03kJJGTFiiE" />
          </div>
        </div>
      </header>
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 pt-2 pb-28 md:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          <section className="lg:col-span-4 flex flex-col gap-space-lg">
            <div className="flex items-center gap-space-md">
              <img className="w-12 h-12 rounded-full object-cover" data-alt="Portrait professionnel du Pr. Jean-Luc Moreau, Doyen de la Faculté, souriant avec bienveillance, vêtu d'une chemise claire et d'un blazer anthracite, arrière-plan neutre lumineux, style éditorial universitaire contemporain." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDw9Nk_V5m5ucON5Wzep2Pl7OhaqPE1dj0-SRDFmJSukwb7yLuG99BnmBCdkb6-kWyFr0TxsAflO5a723CxDU7Pnjze1LexDnXTF8HNw01CPNGWu-PQV-fYACElInrkj0zlopii7NFQvqvsYQJC2V1HqRsS25KTB4CiASb-tTuMBvawTNZ01i3CVYdvRW72Lgmvsn7s9nCmtvX0audZVZR_G2l-6PGpUGj-jnNrz2I" />
              <div>
                <p className="font-title-md text-title-md text-on-surface">
                  Pr. Jean-Luc Moreau
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Doyen de la Faculté
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-space-sm">
              <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
                {"Gestion Académique & Campus"}
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                {"Pilotez les inscriptions, suivez la performance des facultés et coordonnez la vie universitaire depuis un espace unifié, clair et réactif."}
              </p>
            </div>
            <div className="flex flex-col gap-space-md pt-2">
              <div className="flex items-center justify-between">
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Avis & Retours
                </h2>
                <span className="px-3 py-1 rounded-full bg-surface-container-low font-label-sm text-label-sm text-on-surface-variant">
                  3 récents
                </span>
              </div>
              <div className="flex flex-col gap-space-md">
                <article className="bg-surface-container-lowest rounded-2xl p-4 ambient-shadow flex items-start gap-space-md">
                  <img className="w-11 h-11 rounded-full object-cover shrink-0" data-alt="Portrait d'une étudiante universitaire souriante en master, cheveux châtains, pull léger pastel, éclairage naturel doux sur fond blanc épuré, esthétique éditoriale moderne." src="https://lh3.googleusercontent.com/aida-public/AB6AXuByUSFPaYA_Lank06Fpy_2gS5UkAo33EMRJZu56PKSRCuWzunhayhm_GaNNmbl1sf_0rgRLY_eg_7ZR4CbqjCPH7P5bTtW9fpzkCsrPLvnyspRQfpGJxrw0lMqrWF3aZynETUaWEIaQTqFvljNdPGp1cB_WaCBzsQ1Usfjigm_YRSEgK4SCU1ALydCv0hgDJ18b-8k4ZRyAL_PSTj0WMwXw8WEQ-8EIhRq4JGLl3EA" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-title-md text-title-md text-on-surface truncate">
                        Camille Laurent
                      </p>
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="material-symbols-outlined text-tertiary-fixed-dim text-base" style={{"fontVariationSettings": "'FILL' 1"}}>
                          star
                        </span>
                        <span className="font-label-lg text-label-lg text-on-surface">
                          4.8
                        </span>
                      </div>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      {"L'inscription pédagogique en ligne est devenue fluide. J'ai pu valider mes options de semestre en quelques minutes."}
                    </p>
                    <p className="font-label-sm text-label-sm text-outline mt-2">
                      16 Avr
                    </p>
                  </div>
                </article>
                <article className="bg-surface-container-lowest rounded-2xl p-4 ambient-shadow flex items-start gap-space-md">
                  <img className="w-11 h-11 rounded-full object-cover shrink-0" data-alt="Portrait d'un professeur d'université souriant portant des lunettes, chemise bleue décontractée, lumière naturelle douce sur fond clair minimaliste, style éditorial académique." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDjpI74VWT8VjRmqqu9NCWsBiqHbg8I8NQ_TDkmfgFZUuU84DoOFRQWgCWLRK2B4Fgj0J0Oq-umZPC9hkrEr9Eh8F6i6zRwqd8xBoELfg50Ci6SNVhqfqcVIksjV-K6PnAgCjWMPS9WIADs7UW7OUM7tiZBJalVNmhxwYia5CIXErD-KHLMeSXIMkfa1Y-1rUinxR2cPwZbpXR1y_MESPZSRWnKtIDPalOzMrE8rE" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-title-md text-title-md text-on-surface truncate">
                        Pr. Marc Delacroix
                      </p>
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="material-symbols-outlined text-tertiary-fixed-dim text-base" style={{"fontVariationSettings": "'FILL' 1"}}>
                          star
                        </span>
                        <span className="font-label-lg text-label-lg text-on-surface">
                          5.0
                        </span>
                      </div>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      {"La saisie des notes et le suivi des jurys d'examens gagnent un temps précieux pour toute l'équipe enseignante."}
                    </p>
                    <p className="font-label-sm text-label-sm text-outline mt-2">
                      02 Avr
                    </p>
                  </div>
                </article>
                <article className="bg-surface-container-lowest rounded-2xl p-4 ambient-shadow flex items-start gap-space-md">
                  <img className="w-11 h-11 rounded-full object-cover shrink-0" data-alt="Portrait d'une jeune étudiante en licence souriante, cheveux roux, veste en jean claire, lumière douce de studio sur fond blanc minimaliste, style moderne." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUe8OkYDzaWWttvCx4Xh91AjNkukHkm-w5k3wH0I3g9u-xOdvxDJQYLlXgC1jmAXVQr5JxYbMRkDBubhP2VB9_CJakKUca6bA-E2THgM1JAr9ecV8Rn2K3KowKNM8hN9P-sN586f6cxEPxWsh77w9v2XuWcNrv01OBXNbdxK1W3wl0i3c67-SSZY3O4-yha9rWuRhIM4oA1i1SEBM_1Iw10iVbamd17TXNEjKQZbU" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-title-md text-title-md text-on-surface truncate">
                        Inès Benali
                      </p>
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="material-symbols-outlined text-tertiary-fixed-dim text-base" style={{"fontVariationSettings": "'FILL' 1"}}>
                          star
                        </span>
                        <span className="font-label-lg text-label-lg text-on-surface">
                          5.0
                        </span>
                      </div>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      {"L'emploi du temps synchronisé et les alertes de changement de salle sont vraiment pratiques au quotidien."}
                    </p>
                    <p className="font-label-sm text-label-sm text-outline mt-2">
                      28 Mar
                    </p>
                  </div>
                </article>
              </div>
              <div className="pt-1">
                <a className="font-label-lg text-label-lg text-on-surface underline underline-offset-4 hover:text-secondary transition-colors" href="#">
                  {"Tout voir"}
                </a>
              </div>
            </div>
          </section>
          <section className="lg:col-span-8 flex flex-col gap-gutter">
            <div className="bg-primary-container text-on-primary rounded-lg p-6 md:p-8 relative overflow-hidden grid grid-cols-1 md:grid-cols-12 gap-space-lg items-center">
              <div className="md:col-span-7 flex flex-col gap-space-lg z-10">
                <div className="flex flex-col gap-space-md">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-highest/10 text-tertiary-fixed font-label-sm text-label-sm w-fit">
                    {"Session Automne"}
                  </span>
                  <h2 className="font-headline-md text-headline-md md:font-headline-lg md:text-headline-lg text-on-primary">
                    {"Rentrée Universitaire 2025"}
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-on-primary/90">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-tertiary-fixed-dim text-xl" style={{"fontVariationSettings": "'FILL' 1"}}>
                      star
                    </span>
                    <span className="font-label-lg text-label-lg">
                      4.8
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-tertiary-fixed-dim text-xl">
                      school
                    </span>
                    <span className="font-body-md text-body-md">
                      12 400 étudiants
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-tertiary-fixed-dim text-xl">
                      domain
                    </span>
                    <span className="font-body-md text-body-md">
                      6 facultés
                    </span>
                  </div>
                </div>
                <div className="pt-2">
                  <button className="bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-lg text-label-lg px-6 py-3 rounded-full hover:bg-tertiary-fixed transition-all duration-200" type="button">
                    {"Gérer les inscriptions"}
                  </button>
                </div>
              </div>
              <div className="md:col-span-5 flex items-center justify-center z-10">
                <img className="w-full max-w-xs h-52 md:h-60 object-cover rounded-2xl" data-alt="Illustration vectorielle éditoriale moderne sur fond noir profond, représentant une tablette graphique avec des courbes de progression académique, une loupe stylisée, des formes organiques jaune doré et orange corail, esthétique minimaliste et dynamique." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCheOiPyIHGVHjpX6KXw6NW_-2aEdjHprN8_ncQdr-R1llNq4z1z0PZXR5-20Rnr5-akMm0kR_OF1UD7AgfAm1rOEpjxFUSM_-On88fZPcfmKX-c37h3UqgRv1h1-AuEeHz8W5nMdYalS3dfoq1OsFCBg6EcKKwpxbjpCGF1E5cVXsdWkoHAdNLjYQImoaSg_mTKx7gK1AnOyPUMEG7vQm97CUd5i5bAKv9zVc2S9U" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
              <div className="md:col-span-5 bg-secondary-container text-on-primary rounded-lg p-6 flex flex-col justify-between min-h-[260px] relative overflow-hidden">
                <div className="flex flex-col gap-space-sm z-10">
                  <span className="font-label-sm text-label-sm text-on-secondary-container bg-secondary-fixed/90 px-3 py-1 rounded-full w-fit">
                    {"Passer au portail Pro"}
                  </span>
                  <h3 className="font-headline-md text-headline-md text-on-primary mt-1">
                    {"Publier les résultats"}
                  </h3>
                  <p className="font-body-sm text-body-sm text-on-primary/90">
                    {"Validez les procès-verbaux et diffusez les relevés officiels en un clic."}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-6 z-10">
                  <button className="bg-primary text-on-primary font-label-lg text-label-lg px-5 py-2.5 rounded-full hover:bg-primary-container transition-all duration-200" type="button">
                    {"Publier maintenant"}
                  </button>
                  <div className="w-12 h-12 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed flex items-center justify-center">
                    <span className="material-symbols-outlined">
                      arrow_forward
                    </span>
                  </div>
                </div>
              </div>
              <div className="md:col-span-7 flex flex-col gap-space-md justify-between">
                <a className="bg-surface-container-lowest rounded-2xl p-4 ambient-shadow flex items-center justify-between gap-space-md hover:bg-surface-container-low transition-all duration-200" href="#">
                  <div className="flex items-center gap-space-md min-w-0">
                    <div className="w-12 h-12 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined">
                        science
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-title-md text-title-md text-on-surface truncate">
                        Sciences & Ingénierie
                      </h4>
                      <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                        4 250 inscrits • 18 laboratoires
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="material-symbols-outlined text-tertiary-fixed-dim text-lg" style={{"fontVariationSettings": "'FILL' 1"}}>
                      star
                    </span>
                    <span className="font-title-md text-title-md text-on-surface">
                      8.4
                    </span>
                  </div>
                </a>
                <a className="bg-surface-container-lowest rounded-2xl p-4 ambient-shadow flex items-center justify-between gap-space-md hover:bg-surface-container-low transition-all duration-200" href="#">
                  <div className="flex items-center gap-space-md min-w-0">
                    <div className="w-12 h-12 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined">
                        trending_up
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-title-md text-title-md text-on-surface truncate">
                        Économie & Gestion
                      </h4>
                      <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                        3 890 inscrits • 12 parcours
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="material-symbols-outlined text-tertiary-fixed-dim text-lg" style={{"fontVariationSettings": "'FILL' 1"}}>
                      star
                    </span>
                    <span className="font-title-md text-title-md text-on-surface">
                      7.8
                    </span>
                  </div>
                </a>
                <a className="bg-surface-container-lowest rounded-2xl p-4 ambient-shadow flex items-center justify-between gap-space-md hover:bg-surface-container-low transition-all duration-200" href="#">
                  <div className="flex items-center gap-space-md min-w-0">
                    <div className="w-12 h-12 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined">
                        balance
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-title-md text-title-md text-on-surface truncate">
                        Droit & Lettres
                      </h4>
                      <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                        4 260 inscrits • 15 départements
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="material-symbols-outlined text-tertiary-fixed-dim text-lg" style={{"fontVariationSettings": "'FILL' 1"}}>
                      star
                    </span>
                    <span className="font-title-md text-title-md text-on-surface">
                      9.3
                    </span>
                  </div>
                </a>
              </div>
            </div>
            <div className="flex flex-col gap-space-md">
              <div className="flex items-center justify-between">
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Annonces récentes
                </h2>
                <a className="font-label-lg text-label-lg text-on-surface underline underline-offset-4 hover:text-secondary transition-colors" href="#">
                  Voir tout
                </a>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
                <article className="bg-surface-container-lowest rounded-2xl p-4 ambient-shadow flex flex-col justify-between gap-space-md hover:bg-surface-container-low transition-all duration-200">
                  <div className="flex items-start justify-between gap-2">
                    <div className="w-10 h-10 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-xl">
                        campaign
                      </span>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-surface-container-low font-label-sm text-label-sm text-on-surface-variant">
                      18 Avr
                    </span>
                  </div>
                  <div>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Clôture des inscriptions pédagogiques
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      Date limite de validation des choix de cours pour le semestre d'automne.
                    </p>
                  </div>
                </article>
                <article className="bg-surface-container-lowest rounded-2xl p-4 ambient-shadow flex flex-col justify-between gap-space-md hover:bg-surface-container-low transition-all duration-200">
                  <div className="flex items-start justify-between gap-2">
                    <div className="w-10 h-10 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-xl">
                        groups
                      </span>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-surface-container-low font-label-sm text-label-sm text-on-surface-variant">
                      22 Avr
                    </span>
                  </div>
                  <div>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Réunion du conseil scientifique
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      Ordre du jour : allocation des crédits de recherche et nouveaux laboratoires.
                    </p>
                  </div>
                </article>
                <article className="bg-surface-container-lowest rounded-2xl p-4 ambient-shadow flex flex-col justify-between gap-space-md hover:bg-surface-container-low transition-all duration-200">
                  <div className="flex items-start justify-between gap-2">
                    <div className="w-10 h-10 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-xl">
                        build
                      </span>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-surface-container-low font-label-sm text-label-sm text-on-surface-variant">
                      25 Avr
                    </span>
                  </div>
                  <div>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Maintenance du portail étudiant
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      Interruption programmée de 02h00 à 04h00 pour mise à jour de sécurité.
                    </p>
                  </div>
                </article>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-surface-container-lowest ambient-shadow px-4 py-2 flex items-center justify-around">
      <a aria-current="page" className="flex flex-col items-center gap-1 py-1 px-3 text-primary font-bold" href="#">
        <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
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
      <a className="flex flex-col items-center gap-1 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined">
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
          Notes
        </span>
      </a>
    </nav>
    </div>
  );
}
