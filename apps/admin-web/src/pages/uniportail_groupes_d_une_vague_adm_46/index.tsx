/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_groupes_d_une_vague_adm_46/code.html — ne pas éditer à la main. */
export default function GroupesDUneVagueAdm46Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-space-lg">
        <a className="w-11 h-11 rounded-2xl bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm font-bold tracking-tight transition-all duration-200 hover:scale-105" href="#" title="UniPortail">
          {"U"}
        </a>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-space-md mt-4">
          <a className="group relative w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined text-[22px]">
              dashboard
            </span>
          </a>
          <a className="group relative w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest text-primary dark:text-inverse-primary font-bold ambient-shadow transition-all duration-200" href="#" title="Étudiants">
            <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
              school
            </span>
          </a>
          <a className="group relative w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Emploi du temps">
            <span className="material-symbols-outlined text-[22px]">
              calendar_month
            </span>
          </a>
          <a className="group relative w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined text-[22px]">
              grading
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-space-sm">
        <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined text-[22px]">
            settings
          </span>
        </a>
        <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-error hover:bg-error-container/40 transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined text-[22px]">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-6 flex-1">
            <div className="flex items-center gap-2.5">
              <span className="font-headline-sm text-headline-sm font-bold tracking-tight text-on-surface dark:text-inverse-on-surface">
                UniPortail
              </span>
              <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                Administration
              </span>
            </div>
            <div className="hidden sm:flex items-center relative max-w-xs w-full">
              <span className="material-symbols-outlined text-[18px] text-on-surface-variant absolute left-3.5 pointer-events-none">
                search
              </span>
              <input className="w-full pl-10 pr-4 py-2 rounded-full bg-surface-container-lowest text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all duration-200" id="groupSearch" placeholder="Rechercher un groupe, un enseignant..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="relative w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-[22px]">
                notifications
              </span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined text-[22px]">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover ring-2 ring-surface-container-lowest ambient-shadow" data-alt="Portrait éditorial du Doyen de l'université, homme d'âge mûr en costume sombre élégant avec une chemise blanche, souriant avec bienveillance dans un bureau universitaire lumineux et moderne aux tons blancs et gris doux, éclairage naturel doux, style campus moderne minimaliste." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYhgz3P3nkx0T6MqI2iqrRSPTj5gM035fOHpypOZQMapH54ZGnZkj3A6PeKcWf8KXeKXZlA50q0TSyBX1UvolDZ8X-TqqJKmsVq2z9nISSgU0z5godIgs0tqdlsQpoinfwHI-Em7HcYR2zd7d_ZWsvfxEcrAlSuHr7Yb9fARESocSUoCOtTSnCXmOkquPR_IXVEVNda2toGGsde5JzuOL5BIh0ZxwEBwDrfWmcQZo" />
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 pt-2 md:pt-4 space-y-space-xl">
        <section className="flex flex-col gap-space-md">
          <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-1.5 text-label-sm font-label-sm text-on-surface-variant">
            <a className="hover:text-on-surface transition-colors" href="#">
              Classes
            </a>
            <span className="material-symbols-outlined text-[16px] text-outline">
              chevron_right
            </span>
            <a className="hover:text-on-surface transition-colors" href="#">
              L3 Info - Groupe A
            </a>
            <span className="material-symbols-outlined text-[16px] text-outline">
              chevron_right
            </span>
            <a className="hover:text-on-surface transition-colors" href="#">
              Vague 1 - Septembre
            </a>
            <span className="material-symbols-outlined text-[16px] text-outline">
              chevron_right
            </span>
            <span className="text-on-surface font-semibold">
              Groupes
            </span>
          </nav>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                <span className="w-2 h-2 rounded-full bg-secondary-container"></span>
                <span>
                  ADM-46 · Structure académique
                </span>
              </div>
              <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface tracking-tight">
                {"Groupes de TD/TP — Vague 1"}
              </h1>
            </div>
            <button className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 ambient-shadow self-start sm:self-auto" id="openNewGroupBtn" type="button">
              <span className="material-symbols-outlined text-[20px]">
                add
              </span>
              <span>
                + Nouveau groupe
              </span>
            </button>
          </div>
        </section>
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-space-lg">
          <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex items-center justify-between">
            <div className="space-y-1">
              <p className="font-label-sm text-label-sm text-on-surface-variant">
                Groupes créés
              </p>
              <p className="font-headline-lg text-headline-lg text-on-surface">
                4
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Vague 1 · L3 Info
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-surface-container-low flex items-center justify-center text-on-surface">
              <span className="material-symbols-outlined text-[24px]">
                workspaces
              </span>
            </div>
          </div>
          <div className="bg-primary-container text-on-primary rounded-lg p-6 ambient-shadow flex items-center justify-between">
            <div className="space-y-1">
              <p className="font-label-sm text-label-sm text-inverse-primary">
                Capacité totale
              </p>
              <p className="font-headline-lg text-headline-lg text-tertiary-fixed-dim">
                80 
                <span className="font-headline-sm text-headline-sm text-on-primary">
                  places
                </span>
              </p>
              <p className="font-body-sm text-body-sm text-inverse-primary">
                20 places / groupe max
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-on-primary/10 flex items-center justify-center text-tertiary-fixed-dim">
              <span className="material-symbols-outlined text-[24px]">
                groups
              </span>
            </div>
          </div>
          <div className="bg-secondary-container text-on-secondary-fixed rounded-lg p-6 ambient-shadow flex items-center justify-between">
            <div className="space-y-1">
              <p className="font-label-sm text-label-sm text-on-secondary-fixed/80">
                Places restantes
              </p>
              <p className="font-headline-lg text-headline-lg text-on-secondary-fixed">
                15
              </p>
              <p className="font-body-sm text-body-sm text-on-secondary-fixed/80">
                65 étudiants inscrits
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-surface-container-lowest/30 flex items-center justify-center text-on-secondary-fixed">
              <span className="material-symbols-outlined text-[24px]">
                event_seat
              </span>
            </div>
          </div>
        </section>
        <section className="space-y-space-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">
              Répartition des groupes
            </h2>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              4 groupes actifs
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-space-lg" id="groupsGrid">
            <article className="group-card bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-0.5" data-name="td-01 marc lefevre">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm">
                      {"01"}
                    </div>
                    <div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">
                        TD-01
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Salle B204 · Mardi 08h30
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                    {"Complet"}
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-label-sm font-label-sm">
                    <span className="text-on-surface-variant">
                      Effectif inscrit
                    </span>
                    <span className="text-on-surface font-semibold">
                      20 / 20
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-surface-container overflow-hidden">
                    <div className="h-full rounded-full bg-secondary" style={{"width": "100%"}}></div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                      person
                    </span>
                    <span className="font-body-md text-body-md text-on-surface">
                      Dr. Marc Lefèvre
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      <img alt="Étudiante 1" className="w-7 h-7 rounded-full object-cover ring-2 ring-surface-container-lowest" data-alt="Portrait étudiant universitaire jeune femme souriante aux cheveux bruns, pull beige minimaliste, fond clair épuré, éclairage naturel doux, esthétique campus moderne." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBC9kgIuaQSwj9-zIJvRJlRAe50c5DCB9ytoCi6Pb5BIe_2EJ3oe5AgkXp0XenLoDL4cbm2TUCRVqSs5_fOxXXnsQZIBO5iThEzzm81AxtyQPo4WcbJNrHMx7oY_0zmYgf_tuMmFmIiV-sPzsRG2c9un4XpOVVJSCFVui9PaQlUabcdAyLVPYNz5TqIQWH-daM9jU58J4_yNmRcV1-9VM-NfHIhIG6k2990HOSsp3I" />
                      <img alt="Étudiant 2" className="w-7 h-7 rounded-full object-cover ring-2 ring-surface-container-lowest" data-alt="Portrait étudiant universitaire jeune homme avec lunettes modernes et chemise bleu clair, expression confiante, fond blanc minimaliste, style éditorial." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAZrHKKozHnCQ8uG8L8rCGDvWh5LB3720WfwAn4OF6wUlg_YeU-ocnNJaxRXfzAtgnmov8j3nFxKY2X_kiR0supP1cxk-YAL0iXl3xbjK2yRZe-V2dxm_TDL5MTiybFCQoDrv_FZDbkIZB7GNIRW59HufYS9FqOEmUKHPxKSaRtq9AJloa50uQPDSB6Gc9Yue_fNsIs8p83I0VmP0QV5ucZjkk_NQQLDHC7fTaex8" />
                      <img alt="Étudiante 3" className="w-7 h-7 rounded-full object-cover ring-2 ring-surface-container-lowest" data-alt="Portrait étudiante universitaire jeune femme portant un blazer noir décontracté, sourire chaleureux, fond gris très clair, éclairage studio doux." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuuhBF4hihbJ72_ptTdByTaH-WygxVQy_JLkBUlJmvXsVi6dBeyfKZJo2BM24z7VGvc7QytPJN7g4y_Us842mREdcsi_xJlpqC5BChvsVTjwVjtspjkve9fD0VnBqLeQpii9z5f_SgMyySyQ6SOY8awjxgGYeLjXa7IFePZkS3T6vfdt9ouRia90pZrtmCNED1umZ-5G35x7bXJIWnlOAlAGygXt1SM2004bdCCYM" />
                    </div>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      +17
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 pt-3 border-t border-surface-container">
                <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg hover:bg-surface-container-high transition-colors" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    group
                  </span>
                  <span>
                    Voir les étudiants
                  </span>
                </button>
                <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-on-surface-variant font-label-lg text-label-lg hover:text-on-surface hover:bg-surface-container-low transition-colors" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    edit
                  </span>
                  <span>
                    Modifier
                  </span>
                </button>
              </div>
            </article>
            <article className="group-card bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-0.5" data-name="td-02 claire moreau">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-surface-container text-on-surface flex items-center justify-center font-headline-sm text-headline-sm">
                      {"02"}
                    </div>
                    <div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">
                        TD-02
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Salle B206 · Mardi 10h30
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-container"></span>
                    {"4 places libres"}
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-label-sm font-label-sm">
                    <span className="text-on-surface-variant">
                      Effectif inscrit
                    </span>
                    <span className="text-on-surface font-semibold">
                      16 / 20
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-surface-container overflow-hidden">
                    <div className="h-full rounded-full bg-primary" style={{"width": "80%"}}></div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                      person
                    </span>
                    <span className="font-body-md text-body-md text-on-surface">
                      Prof. Claire Moreau
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      <img alt="Étudiant 4" className="w-7 h-7 rounded-full object-cover ring-2 ring-surface-container-lowest" data-alt="Portrait étudiant universitaire jeune homme aux cheveux bouclés portant un sweat-shirt gris minimaliste, fond blanc lumineux, style campus moderne." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCb41_Uqp26VSf5pu_isp-PwP324P2xt7dGuY5xzSCniBfpDVPrDDaQYDUsnvLPozj7LEQD-RUFhpFBWApqYRLH1BMWm_WsY2eQIH6wbbsPdDsKlKbrZXD-rJXoGqFuMwocUpO652HnwBk3v96UdVwXpMwmVM14FJUAZg8ZGGDYb66FHc5exJdQpFF-T_qSZP8ugLzbMBR1iBVRfhNlkSdVk8x7F12EoaWHq-ayat8" />
                      <img alt="Étudiante 5" className="w-7 h-7 rounded-full object-cover ring-2 ring-surface-container-lowest" data-alt="Portrait étudiante universitaire jeune femme aux cheveux châtains, chemise blanche épurée, regard attentif, fond neutre clair." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsUvKCcpdXlcQN-1IkFZb6C3N5HCG6y1Zw5roQtRL67G-_MG-_D0P_S0BoFDgQ2lz49RrO6eg3GY3wnikjfOfP7T7xGKTVzFKUq0nU8m9DTysTjaCRw9hXGCRifqv8nnfd2jBHg5iiUrGvHQY2v7Ka2_xq0yVvurhal3rcj9F0oKwRU5Cc2F12EjFcNx_yrQgmhIQIj_wu8gIducsfp8Lz9l53RVBAsvkBAUNnX50" />
                      <img alt="Étudiant 6" className="w-7 h-7 rounded-full object-cover ring-2 ring-surface-container-lowest" data-alt="Portrait étudiant universitaire jeune homme souriant, veste noire minimaliste, éclairage naturel doux sur fond clair." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3YQhMXB0XklmXcg_n6xeWZcsMae4nZhEOGenWM3xAFGVVTxREmmEzxf5GVhkEsFKp3hwbDU_0U3ubf5cokMKvOImsQ-FUQ1SOQ5-ITFeE04ws3QsadjiR7-ToWlM2C0O-U9bw9HMwZ4K7VhDQRIIUTi95nK27t2c1rhVR5TG9Eh4MOwHKRWFAoNPY3mYU5cM6X_SHbDnzeiO4octTRlXoHKZ6wnAhwM3jZqinnPI" />
                    </div>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      +13
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 pt-3 border-t border-surface-container">
                <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg hover:bg-surface-container-high transition-colors" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    group
                  </span>
                  <span>
                    Voir les étudiants
                  </span>
                </button>
                <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-on-surface-variant font-label-lg text-label-lg hover:text-on-surface hover:bg-surface-container-low transition-colors" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    edit
                  </span>
                  <span>
                    Modifier
                  </span>
                </button>
              </div>
            </article>
            <article className="group-card bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-0.5" data-name="td-03 karim benali">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-surface-container text-on-surface flex items-center justify-center font-headline-sm text-headline-sm">
                      {"03"}
                    </div>
                    <div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">
                        TD-03
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Labo Info A · Jeudi 14h00
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-sm text-label-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-container"></span>
                    {"2 places libres"}
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-label-sm font-label-sm">
                    <span className="text-on-surface-variant">
                      Effectif inscrit
                    </span>
                    <span className="text-on-surface font-semibold">
                      18 / 20
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-surface-container overflow-hidden">
                    <div className="h-full rounded-full bg-primary" style={{"width": "90%"}}></div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                      person
                    </span>
                    <span className="font-body-md text-body-md text-on-surface">
                      Dr. Karim Benali
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      <img alt="Étudiante 7" className="w-7 h-7 rounded-full object-cover ring-2 ring-surface-container-lowest" data-alt="Portrait étudiante universitaire jeune femme souriante avec lunettes fines, pull col roulé noir, fond blanc minimaliste." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCC0G6boo9084H8GROpfQb-30Sgz4RJ8QjuWxjmCMCeQeOsSxS6N-87DSKh3jtuT_L1MEhvrOZYX1Uf7dc-V1NHuAYZiifbTd3vZ8Rtu7dz7Gn7lWpv5xLb5JrZQC_7AZ_LA-MlbgBLZ6fNse2R0piPKPnb1lXeF09O1j68OIyf7XNpH2Npf8B_hRY6CkciMJ2MKS9AFqKbYpxYIWAJ2pwIfaG1BnwhD7FGi6dgYD0" />
                      <img alt="Étudiant 8" className="w-7 h-7 rounded-full object-cover ring-2 ring-surface-container-lowest" data-alt="Portrait étudiant universitaire jeune homme en chemise oxford grise, expression posée, fond clair épuré, esthétique moderne." src="https://lh3.googleusercontent.com/aida-public/AB6AXuALscbbtoDy66SqE51X7BNAAtFWUu2fmdKWrF3MBu-6NHt1LjdwlX_tDtZ_Bi1uWDRRu4m5dJjHfDDRfyTVBVqLNJ1Z5QYI_80xVxQtFxlqi2-HMadbm65skORJiuho7N6m_obPhHSwvzScmGi3Ooa4rMSmrZ5lTq_bkg2Z9muM6Imz-lp9FMSqGi59BnKRlF0_nZejM9hfQLO9x0y0lK58-Dq8AshgQzn9P77uUmo" />
                      <img alt="Étudiante 9" className="w-7 h-7 rounded-full object-cover ring-2 ring-surface-container-lowest" data-alt="Portrait étudiante universitaire jeune femme aux cheveux courts, veste beige claire, éclairage naturel doux." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCD8Si0nMGJzrIDcuQK8gLCgiRgu11wpqJ3Xcj0iApemRMSVWGVjvTSbx2Uj0KtLAaeeal-CSpcpoagdp7BFfCBhb6tVG_KhTuClQ7idjILR2nCx1A3PxKwDiY90TYHQPytASqF-GUN4B0e0rwqT5RZG5FWStvytcbrVVMS_xstiM7TY5RgCKrldaN8GeDPu8zSgTMMNBse8pPt5dM5WHbz58rTg8BxQnFjLlPtbuo" />
                    </div>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      +15
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 pt-3 border-t border-surface-container">
                <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg hover:bg-surface-container-high transition-colors" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    group
                  </span>
                  <span>
                    Voir les étudiants
                  </span>
                </button>
                <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-on-surface-variant font-label-lg text-label-lg hover:text-on-surface hover:bg-surface-container-low transition-colors" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    edit
                  </span>
                  <span>
                    Modifier
                  </span>
                </button>
              </div>
            </article>
            <article className="group-card bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-0.5" data-name="td-04 sophie laurent">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-surface-container text-on-surface flex items-center justify-center font-headline-sm text-headline-sm">
                      {"04"}
                    </div>
                    <div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface">
                        TD-04
                      </h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Labo Info B · Vendredi 09h00
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary-fixed-dim"></span>
                    {"9 places libres"}
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-label-sm font-label-sm">
                    <span className="text-on-surface-variant">
                      Effectif inscrit
                    </span>
                    <span className="text-on-surface font-semibold">
                      11 / 20
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-surface-container overflow-hidden">
                    <div className="h-full rounded-full bg-tertiary-fixed-dim" style={{"width": "55%"}}></div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                      person
                    </span>
                    <span className="font-body-md text-body-md text-on-surface">
                      Mme Sophie Laurent
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      <img alt="Étudiant 10" className="w-7 h-7 rounded-full object-cover ring-2 ring-surface-container-lowest" data-alt="Portrait étudiant universitaire jeune homme souriant, pull bleu marine minimaliste, fond blanc studio, style éditorial." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDY0a_sY_JUx01z3AWAUt3DauzoaLdLwZaQM5LcyBwrsoy3gJjQo2yrmCexzZqtH_63r_Ngk2qTkCTzQ59Pkc7oIHjCOW8pzD2OtsNwCI0mi39qABuMge-p0FWJlGyezXwR4CON-9l3D9jeM0mg7PPyyDGpuTh4r9cJuGKQ9LF5rsDYhLG0_Eu9adgDVzsJeQAipeZU_xw-lmGqDWmhdR8B2ejsyxBeK9J1kTR8mlE" />
                      <img alt="Étudiante 11" className="w-7 h-7 rounded-full object-cover ring-2 ring-surface-container-lowest" data-alt="Portrait étudiante universitaire jeune femme avec cheveux attachés, chemise claire, expression dynamique, fond gris très clair." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAo8TxLLohmg9n_hp9ZWaudrcCrp72koN_BQ9cn7-qdyhanso9yHfC1vfmJZhYERYBhDSJgX5qGbSoHUZ5SXtB6lKcQuFQILKins1xf6ju91mZNpeE3aWw4Q1yja3xwnG3DN8FNc4dI6vH4WpkmRQNbE-fLJZDYKy8MEzdjGAzg0awZ4MiueTjTzrGWXYb7_fXGeyJUALyFo8Ekfzb8eR9EJ1ct5X_jjKDILE5-S1Y" />
                    </div>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      +9
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 pt-3 border-t border-surface-container">
                <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg hover:bg-surface-container-high transition-colors" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    group
                  </span>
                  <span>
                    Voir les étudiants
                  </span>
                </button>
                <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-on-surface-variant font-label-lg text-label-lg hover:text-on-surface hover:bg-surface-container-low transition-colors" type="button">
                  <span className="material-symbols-outlined text-[18px]">
                    edit
                  </span>
                  <span>
                    Modifier
                  </span>
                </button>
              </div>
            </article>
          </div>
        </section>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2 flex items-center justify-around ambient-shadow">
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 text-primary font-bold" href="#">
        <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes
        </span>
      </a>
    </nav>
    <div className="fixed inset-0 z-50 hidden items-center justify-center bg-primary/40 backdrop-blur-sm p-4" id="studentsModal">
      <div className="bg-surface-container-lowest rounded-lg max-w-lg w-full p-6 ambient-shadow space-y-5">
        <div className="flex items-start justify-between">
          <div>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              Liste des inscrits
            </span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface" id="modalTitle">
              TD-01 — 20/20
            </h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant" id="modalSubtitle">
              Responsable : Dr. Marc Lefèvre
            </p>
          </div>
          <button className="w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:text-on-surface" type="button">
            <span className="material-symbols-outlined text-[20px]">
              close
            </span>
          </button>
        </div>
        <div className="divide-y divide-surface-container max-h-64 overflow-y-auto pr-1">
          <div className="py-2.5 flex items-center justify-between">
            <span className="font-body-md text-body-md text-on-surface">
              Camille Dupont
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              L3-2024-014
            </span>
          </div>
          <div className="py-2.5 flex items-center justify-between">
            <span className="font-body-md text-body-md text-on-surface">
              Lucas Martin
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              L3-2024-028
            </span>
          </div>
          <div className="py-2.5 flex items-center justify-between">
            <span className="font-body-md text-body-md text-on-surface">
              Inès Rahmani
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              L3-2024-039
            </span>
          </div>
          <div className="py-2.5 flex items-center justify-between">
            <span className="font-body-md text-body-md text-on-surface">
              Théo Bernard
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">
              L3-2024-052
            </span>
          </div>
        </div>
        <div className="flex justify-end">
          <button className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg" type="button">
            {"Fermer"}
          </button>
        </div>
      </div>
    </div>
    </div>
  );
}
