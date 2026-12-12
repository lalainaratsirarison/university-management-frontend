/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_sessions_actives_r_voquer/code.html — ne pas éditer à la main. */
export default function SessionsActivesRVoquerPage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface-container-low rounded-r-2xl">
      <div className="flex flex-col items-center gap-2">
        <a className="w-11 h-11 rounded-2xl bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight transition-all duration-200 hover:scale-105" href="#" title="UniPortail — Administration">
          {"U"}
        </a>
      </div>
      <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4">
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-200" href="#" title="Tableau de bord">
          <span className="material-symbols-outlined">
            dashboard
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-200" href="#" title="Étudiants">
          <span className="material-symbols-outlined">
            school
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-200" href="#" title="Emploi du temps">
          <span className="material-symbols-outlined">
            calendar_month
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-all duration-200" href="#" title="Notes & Examens">
          <span className="material-symbols-outlined">
            grading
          </span>
        </a>
      </nav>
      <div className="flex flex-col items-center gap-3">
        <a aria-current="page" className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest text-primary font-bold ambient-shadow transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
            settings
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-error hover:bg-error-container/40 transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2 flex items-center justify-around ambient-shadow">
      <a className="flex flex-col items-center gap-0.5 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 p-2 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 p-2 text-primary font-bold" href="#">
        <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
          settings
        </span>
        <span className="font-label-sm text-label-sm">
          Sécurité
        </span>
      </a>
    </nav>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="w-full bg-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-6 flex-1">
            <div className="flex items-center gap-2.5">
              <span className="font-headline-sm text-headline-sm text-on-surface font-bold tracking-tight">
                UniPortail
              </span>
              <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                {"Administration"}
              </span>
            </div>
            <div className="hidden sm:flex items-center relative max-w-xs w-full">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px] absolute left-3.5 pointer-events-none">
                search
              </span>
              <input className="w-full pl-10 pr-4 py-2 rounded-full bg-surface-container-lowest text-body-md font-body-md text-on-surface placeholder:text-outline border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Rechercher dans le portail..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <button aria-label="Notifications" className="relative w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined">
                notifications
              </span>
              <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <div className="h-6 w-px bg-outline-variant/40 mx-1 hidden sm:block"></div>
            <button className="flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-full hover:bg-surface-container-low transition-all duration-200" type="button">
              <img className="w-9 h-9 rounded-full object-cover bg-surface-container" data-alt="Portrait éditorial professionnel du Doyen de l'université, homme d'âge mûr souriant avec des lunettes fines et une veste sombre minimaliste, éclairage doux de studio sur fond gris clair neutre, esthétique moderne et épurée." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4kF1O5OuUY9gENz3whSe4RzJ2MUwmw6EoTFk4tjDznSDEykMInuACghF45XVsuPHobmNYXLtGj2hs-O_PfKNGa8YzXgFBaf9eZatgnid_DuedWbvShWvZH0UzAICUNl8FwOhAhzAv9-1SXbdBTep-ygOYXbDeEvN4sXjngZ5hUJExJzOIPO1nlAYccc3yZ1bItaFyxO_mamw0LU_dzPt4SAHDZSIbXOtNnnGzspg" />
              <div className="hidden lg:flex flex-col items-start text-left">
                <span className="font-label-lg text-label-lg text-on-surface leading-tight">
                  Prof. M. Lefèvre
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant leading-tight">
                  Doyen
                </span>
              </div>
            </button>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 md:pt-6 flex-1 space-y-8">
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
              <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></span>
              {"ADM-14 · Sécurité & Contrôle d'accès"}
            </div>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {"Sessions actives & sécurité"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              {"Surveillance des connexions en cours sur le portail et révocation d'accès"}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 ambient-shadow active:scale-[0.98]" id="revoke-all-btn" type="button">
              <span className="material-symbols-outlined text-[20px]">
                power_settings_new
              </span>
              {"Tout déconnecter"}
            </button>
          </div>
        </section>
        <section aria-label="Indicateurs clés de sécurité" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-primary-container text-on-primary p-6 md:p-7 flex flex-col justify-between min-h-[168px] relative overflow-hidden">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <span className="font-label-lg text-label-lg text-on-primary-container">
                  Sessions actives
                </span>
                <div className="flex items-baseline gap-3">
                  <span className="font-headline-lg text-headline-lg text-on-primary" id="kpi-total">
                    142
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-tertiary-container text-tertiary-fixed-dim font-label-sm text-label-sm">
                    {"+12% aujourd'hui"}
                  </span>
                </div>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-on-primary/10 flex items-center justify-center text-tertiary-fixed-dim">
                <span className="material-symbols-outlined">
                  devices
                </span>
              </div>
            </div>
            <p className="font-body-sm text-body-sm text-on-primary-container mt-4">
              {"Étudiants, enseignants et personnel administratif connectés"}
            </p>
          </div>
          <div className="rounded-2xl bg-secondary-container text-on-secondary-fixed p-6 md:p-7 flex flex-col justify-between min-h-[168px]">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <span className="font-label-lg text-label-lg text-on-secondary-container">
                  Appareils mobiles
                </span>
                <div className="flex items-baseline gap-3">
                  <span className="font-headline-lg text-headline-lg text-on-secondary-fixed">
                    38
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-on-secondary/25 text-on-secondary-fixed font-label-sm text-label-sm">
                    {"26,7 % du trafic"}
                  </span>
                </div>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-on-secondary/20 flex items-center justify-center text-on-secondary-fixed">
                <span className="material-symbols-outlined">
                  smartphone
                </span>
              </div>
            </div>
            <p className="font-body-sm text-body-sm text-on-secondary-container mt-4">
              {"Connexions via iOS et Android sur l'application campus"}
            </p>
          </div>
          <div className="rounded-2xl bg-surface-container-lowest text-on-surface p-6 md:p-7 flex flex-col justify-between min-h-[168px] ambient-shadow">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <span className="font-label-lg text-label-lg text-on-surface-variant">
                  Alertes de connexion
                </span>
                <div className="flex items-baseline gap-3">
                  <span className="font-headline-lg text-headline-lg text-error" id="kpi-alerts">
                    3
                  </span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm">
                    {"Action requise"}
                  </span>
                </div>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-error-container/60 flex items-center justify-center text-error">
                <span className="material-symbols-outlined">
                  gpp_maybe
                </span>
              </div>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-4">
              {"Localisations inhabituelles ou tentatives multiples détectées"}
            </p>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-2xl p-4 md:p-5 ambient-shadow flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <span className="material-symbols-outlined text-on-surface-variant text-[20px] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
              search
            </span>
            <input className="w-full pl-11 pr-4 py-2.5 rounded-xl bg-surface text-body-md font-body-md text-on-surface placeholder:text-outline border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" id="session-search" placeholder="Filtrer par utilisateur, rôle, appareil ou localisation..." type="text" />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <select className="px-4 py-2.5 rounded-xl bg-surface text-body-md font-body-md text-on-surface border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer" id="filter-role">
              <option value="all">
                Tous les rôles
              </option>
              <option value="Étudiant">
                Étudiant
              </option>
              <option value="Enseignant">
                Enseignant
              </option>
              <option value="Administration">
                Administration
              </option>
            </select>
            <select className="px-4 py-2.5 rounded-xl bg-surface text-body-md font-body-md text-on-surface border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer" id="filter-device">
              <option value="all">
                Tous les appareils
              </option>
              <option value="Ordinateur">
                Ordinateur
              </option>
              <option value="Mobile">
                Mobile
              </option>
            </select>
            <select className="px-4 py-2.5 rounded-xl bg-surface text-body-md font-body-md text-on-surface border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer" id="filter-status">
              <option value="all">
                Tous les statuts
              </option>
              <option value="Actif">
                Actif
              </option>
              <option value="Inactif">
                Inactif
              </option>
              <option value="Suspect">
                Suspect
              </option>
            </select>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-2xl ambient-shadow overflow-hidden">
          <div className="px-6 py-5 flex items-center justify-between bg-surface-container-lowest">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Sessions en cours
            </h2>
            <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm" id="session-count-badge">
              {"6 sessions affichées"}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  <th className="py-3.5 px-6">
                    Utilisateur
                  </th>
                  <th className="py-3.5 px-6">
                    Appareil & Navigateur
                  </th>
                  <th className="py-3.5 px-6">
                    Adresse IP & Localisation
                  </th>
                  <th className="py-3.5 px-6">
                    Dernière activité
                  </th>
                  <th className="py-3.5 px-6">
                    Statut
                  </th>
                  <th className="py-3.5 px-6 text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container" id="sessions-tbody">
                <tr className="session-row hover:bg-surface-container-low/60 transition-colors duration-150" data-device="Ordinateur" data-role="Administration" data-search="claire dubois administration chrome macos 192.168.1.45 paris" data-status="Actif">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <img className="w-10 h-10 rounded-full object-cover bg-surface-container shrink-0" data-alt="Portrait professionnel d'une administratrice universitaire souriante, cheveux châtains attachés, chemisier blanc minimaliste sur fond gris clair neutre, lumière naturelle douce, style éditorial moderne." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDqy9FR90HCGSFi9yEMiIZxTb1i9TqHMIHVEhhWecu8ai_n-rQolhFuAYGYyWvDo10tZai8FRqv5aFTM2W-5xwKK_un2vklmZDrBNcMJojEANzSBpSXRAyiDv3_7LrSmx-HLwcwgUULJo_rPeGLOtFUwn_6pSX98BrEAh3K5adMnYD5vjXa4D9YSi8mZMM2YzODc92FIe6YJoi9QPBkYKoJLj9Td2qAAfPGPuTO5w" />
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          Claire Dubois
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          Administration · Scolarité
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2.5 text-on-surface">
                      <span className="material-symbols-outlined text-[20px] text-on-surface-variant">
                        laptop_mac
                      </span>
                      <div>
                        <div className="font-body-md text-body-md">
                          Chrome · macOS
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          Ordinateur
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="font-body-md text-body-md text-on-surface">
                      192.168.1.45 · Paris, FR
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Réseau Campus Nord
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="font-body-md text-body-md text-on-surface">
                      À l'instant
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      {"Actif"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="revoke-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-error-container/50 text-on-error-container hover:bg-error-container font-label-sm text-label-sm transition-colors" type="button">
                      <span className="material-symbols-outlined text-[16px]">
                        block
                      </span>
                      {"Révoquer"}
                    </button>
                  </td>
                </tr>
                <tr className="session-row hover:bg-surface-container-low/60 transition-colors duration-150" data-device="Mobile" data-role="Étudiant" data-search="lucas martin étudiant safari ios 82.64.112.89 lyon" data-status="Actif">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <img className="w-10 h-10 rounded-full object-cover bg-surface-container shrink-0" data-alt="Portrait d'un jeune étudiant universitaire avec un pull noir minimaliste, regard confiant, éclairage doux de studio sur fond blanc cassé, esthétique moderne et épurée." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdVDQwkv64FJNOGUCpklK87KzxNDyzSzT_39SPbRJa-ovuQ_ateZwk39hEYi57bEoNA4vDHRFhE0ZQweStiqJfiILc46044U8TFT72QtOiqkFYCF-oyQTV22RbtrKLOAhzoePbCTFJYHpuCkECp96gkRqpjKYmwb3Tv0SDvppPkkYPTVBKN_LGfR0nFBLxPLiyxubvwP7yydldgKTDyV4S-Jy0HJGvdfFKJ6VIDtY" />
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          Lucas Martin
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          Étudiant · Master 2 Info
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2.5 text-on-surface">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        smartphone
                      </span>
                      <div>
                        <div className="font-body-md text-body-md">
                          Safari · iOS 17
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          Mobile
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="font-body-md text-body-md text-on-surface">
                      82.64.112.89 · Lyon, FR
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Orange Mobile 5G
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="font-body-md text-body-md text-on-surface">
                      Il y a 4 min
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      {"Actif"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="revoke-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-error-container/50 text-on-error-container hover:bg-error-container font-label-sm text-label-sm transition-colors" type="button">
                      <span className="material-symbols-outlined text-[16px]">
                        block
                      </span>
                      {"Révoquer"}
                    </button>
                  </td>
                </tr>
                <tr className="session-row bg-error-container/15 hover:bg-error-container/25 transition-colors duration-150" data-device="Ordinateur" data-role="Enseignant" data-search="antoine bernard enseignant firefox linux 185.220.101.4 franckfort" data-status="Suspect">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <img className="w-10 h-10 rounded-full object-cover bg-surface-container shrink-0" data-alt="Portrait d'un professeur d'université avec une barbe soignée et une veste grise texturée, fond clair minimaliste, éclairage éditorial doux et net." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDO1JcWGFqwtsKVwl0Flaes5-YLWOuIV8kRzulMQWddxo8VdmPY_SFECAQBRajeojLwRi1OeaOmpUcuJiuRi6vvXKt4H4fFuW1VDQZDbFW5YNj805QqynN2iv5Zgt12ZaARlKEF0KNxOumdtqSKSLYiGwIX6aPwOlku0mDGnThTUWtBYO3A-996UlCKhKzcDq_n-mHGJk-Fx-i3AoQ9tr7OWpqYo-ajLCoMFr62JKs" />
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          Prof. Antoine Bernard
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          Enseignant · Mathématiques
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2.5 text-on-surface">
                      <span className="material-symbols-outlined text-[20px] text-error">
                        computer
                      </span>
                      <div>
                        <div className="font-body-md text-body-md">
                          Firefox · Linux
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          Ordinateur
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="font-body-md text-body-md text-error font-medium">
                      185.220.101.4 · Francfort, DE
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Nœud de sortie VPN inconnu
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="font-body-md text-body-md text-on-surface">
                      Il y a 12 min
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
                      {"Suspect"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="revoke-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-error text-on-error hover:bg-on-error-container font-label-sm text-label-sm transition-colors" type="button">
                      <span className="material-symbols-outlined text-[16px]">
                        block
                      </span>
                      {"Révoquer"}
                    </button>
                  </td>
                </tr>
                <tr className="session-row hover:bg-surface-container-low/60 transition-colors duration-150" data-device="Ordinateur" data-role="Étudiant" data-search="emma petit étudiant edge windows 90.12.44.18 bordeaux" data-status="Inactif">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <img className="w-10 h-10 rounded-full object-cover bg-surface-container shrink-0" data-alt="Portrait d'une étudiante souriante aux cheveux bouclés portant un col roulé beige, fond neutre gris très clair, éclairage studio moderne et chaleureux." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDX7PuPsOtb7JsLEDnI_H06Koz0jgG4CgaLuNIVKZ4FkBfG9b6m6Uamea6Twgy7kj0BFjS-iPrxvPCgaOezzNntk3mxuQyXamiga9ozgFw02LO0bdA511TwQbskir09fPTjafZF0i2acamVrwbPzcaq1J29ui0QGgD22PlORO7m0jKtWhq2EkijCLmXqwQ-VC5ZG08c6fIRhxxiwuIpfXfhVtyWM3w5Oap-0DIWQCU" />
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          Emma Petit
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          Étudiant · Licence 3 Droit
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2.5 text-on-surface">
                      <span className="material-symbols-outlined text-[20px] text-on-surface-variant">
                        desktop_windows
                      </span>
                      <div>
                        <div className="font-body-md text-body-md">
                          Edge · Windows 11
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          Ordinateur
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="font-body-md text-body-md text-on-surface">
                      90.12.44.18 · Bordeaux, FR
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Résidence Universitaire
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="font-body-md text-body-md text-on-surface-variant">
                      Il y a 45 min
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
                      {"Inactif"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="revoke-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-error-container/50 text-on-error-container hover:bg-error-container font-label-sm text-label-sm transition-colors" type="button">
                      <span className="material-symbols-outlined text-[16px]">
                        block
                      </span>
                      {"Révoquer"}
                    </button>
                  </td>
                </tr>
                <tr className="session-row hover:bg-surface-container-low/60 transition-colors duration-150" data-device="Mobile" data-role="Enseignant" data-search="sophie laurent enseignant chrome android 172.16.4.22 paris" data-status="Actif">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <img className="w-10 h-10 rounded-full object-cover bg-surface-container shrink-0" data-alt="Portrait d'une professeure universitaire élégante avec des lunettes noires modernes et un blazer sombre, fond gris clair minimaliste, lumière douce." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8c7ztGXgiUDS7OkBzYevDz40WTQ75wbvAQKAsTvcvoUF4rKOeXDInyfI3tFFZBVvAR2vUCDgMQahM27mZ9QIO9jNQpcpGfmEhaAjWWcT2Gzz6XT4kjraW1WUFVIKwXeNqjklzWL24WkOEgCodCYEyeqHKbTDLKGE66Mhc77CM7igucFog3KSZXJ4CDIy1XJNNS5l4rgCyHaRqzMIzHmNl3fmu78iUNvtaGt2LULE" />
                      <div>
                        <div className="font-title-md text-title-md text-on-surface">
                          Dr. Sophie Laurent
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          Enseignant · Biologie
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2.5 text-on-surface">
                      <span className="material-symbols-outlined text-[20px] text-secondary">
                        smartphone
                      </span>
                      <div>
                        <div className="font-body-md text-body-md">
                          Chrome · Android 14
                        </div>
                        <div className="font-body-sm text-body-sm text-on-surface-variant">
                          Mobile
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="font-body-md text-body-md text-on-surface">
                      172.16.4.22 · Paris, FR
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant">
                      Wi-Fi Campus Sud
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="font-body-md text-body-md text-on-surface">
                      Il y a 2 min
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      {"Actif"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button className="revoke-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-error-container/50 text-on-error-container hover:bg-error-container font-label-sm text-label-sm transition-colors" type="button">
                      <span className="material-symbols-outlined text-[16px]">
                        block
                      </span>
                      {"Révoquer"}
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
    <div className="fixed bottom-20 md:bottom-8 right-4 md:right-8 z-50 hidden items-center gap-3 px-5 py-3.5 rounded-full bg-primary-container text-on-primary ambient-shadow transition-all duration-300" id="toast">
      <span className="material-symbols-outlined text-tertiary-fixed-dim text-[20px]">
        check_circle
      </span>
      <span className="font-label-lg text-label-lg" id="toast-message">
        Session révoquée avec succès
      </span>
    </div>
    </div>
  );
}
