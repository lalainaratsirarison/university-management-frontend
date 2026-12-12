/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_gestion_des_comptes_utilisateurs/code.html — ne pas éditer à la main. */
export default function GestionDesComptesUtilisateursPage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-8">
        <a className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight" href="#" title="UniPortail — Administration">
          {"U"}
        </a>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4">
          <a className="group relative flex items-center justify-center w-12 h-12 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined">
              dashboard
            </span>
          </a>
          <a className="group relative flex items-center justify-center w-12 h-12 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Étudiants">
            <span className="material-symbols-outlined">
              school
            </span>
          </a>
          <a className="group relative flex items-center justify-center w-12 h-12 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Emploi du temps">
            <span className="material-symbols-outlined">
              calendar_month
            </span>
          </a>
          <a className="group relative flex items-center justify-center w-12 h-12 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined">
              grading
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-4">
        <a aria-current="page" className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-surface-container-lowest ambient-shadow text-primary dark:text-inverse-primary font-bold transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
            settings
          </span>
        </a>
        <a className="group relative flex items-center justify-center w-12 h-12 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="md:pl-20 pb-24 md:pb-12 min-h-screen flex flex-col">
      <header className="w-full bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-6 flex-1">
            <span className="font-headline-sm text-headline-sm font-extrabold tracking-tight text-on-surface dark:text-inverse-on-surface">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-full max-w-xs ambient-shadow">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2">
                search
              </span>
              <input className="bg-transparent border-none focus:ring-0 p-0 text-body-md font-body-md text-on-surface placeholder:text-outline w-full" placeholder="Recherche rapide..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="relative flex items-center justify-center w-10 h-10 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined">
                notifications
              </span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button aria-label="Aide" className="flex items-center justify-center w-10 h-10 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" type="button">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover bg-surface-container-high" data-alt="Portrait éditorial professionnel d'un doyen d'université français souriant légèrement, vêtu d'un blazer sombre sur une chemise blanche, éclairage naturel doux de studio, arrière-plan neutre gris très clair, esthétique minimaliste moderne." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjd6AuQecxZNdP9-nM2RZXkajCFZg-A6oRpghrnrSlsg8zS3Au5EWGkPzHva2jQZq3BTKFybYIDCpnjVAybPh6JzvPpbK-Pfzq0Dy9abiAtE2ozx-l3ircZ89YQFK3MOgmgkgh4otcnputQtrrMpQtubnB3impkxUNX9VKyFGuIcS9zkZEqeds7bKhx_Xxh9zcSy3wFNVxIZmcp5jzxgCqB5jjVGFx4bq7fpfEo_w" />
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 md:pt-6 flex-1 flex flex-col gap-8">
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm w-fit">
              <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></span>
              {"Administration"}
            </div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
              {"Gestion des comptes utilisateurs"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              {"Administration des accès, rôles et sécurité du portail"}
            </p>
          </div>
          <button className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary rounded-full px-6 py-3.5 font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 shrink-0 w-full md:w-auto" id="openNewUserBtn" type="button">
            <span className="material-symbols-outlined text-[20px]">
              add
            </span>
            <span>
              + Nouvel utilisateur
            </span>
          </button>
        </section>
        <section aria-label="Indicateurs clés des comptes" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <article className="bg-primary text-on-primary rounded-lg p-6 flex flex-col justify-between gap-6 ambient-shadow">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-primary-fixed">
                Total comptes
              </span>
              <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-tertiary-fixed-dim">
                <span className="material-symbols-outlined">
                  group
                </span>
              </div>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-headline-lg text-headline-lg text-on-primary">
                13 240
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary-container text-tertiary-fixed-dim font-label-sm text-label-sm">
                {"+3,4%"}
              </span>
            </div>
          </article>
          <article className="bg-surface-container-lowest text-on-surface rounded-lg p-6 flex flex-col justify-between gap-6 ambient-shadow">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Comptes actifs
              </span>
              <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined">
                  verified_user
                </span>
              </div>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-headline-lg text-headline-lg text-on-surface">
                12 890
              </span>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                {"97,3%"}
              </span>
            </div>
          </article>
          <article className="bg-tertiary-fixed text-on-tertiary-fixed rounded-lg p-6 flex flex-col justify-between gap-6 ambient-shadow">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-tertiary-fixed-variant">
                Administrateurs & Scolarité
              </span>
              <div className="w-10 h-10 rounded-full bg-tertiary-fixed-dim flex items-center justify-center text-on-tertiary-fixed">
                <span className="material-symbols-outlined">
                  admin_panel_settings
                </span>
              </div>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-headline-lg text-headline-lg text-on-tertiary-fixed">
                42
              </span>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm">
                {"2FA 100%"}
              </span>
            </div>
          </article>
          <article className="bg-secondary-container text-on-secondary-container rounded-lg p-6 flex flex-col justify-between gap-6 ambient-shadow">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-secondary-fixed">
                Comptes suspendus / En attente
              </span>
              <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-container">
                <span className="material-symbols-outlined">
                  gpp_maybe
                </span>
              </div>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-headline-lg text-headline-lg text-on-secondary-fixed">
                18
              </span>
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-container font-label-sm text-label-sm">
                {"À vérifier"}
              </span>
            </div>
          </article>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-4 md:p-5 ambient-shadow flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="relative flex-1">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
              search
            </span>
            <input className="w-full pl-11 pr-4 py-3 rounded-DEFAULT bg-surface-container-low border-none focus:ring-2 focus:ring-primary text-body-md font-body-md text-on-surface placeholder:text-outline transition-all" id="userSearchInput" placeholder="Rechercher par nom, email ou identifiant..." type="text" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 shrink-0">
            <select className="rounded-DEFAULT bg-surface-container-low border-none focus:ring-2 focus:ring-primary py-3 pl-4 pr-10 text-label-lg font-label-lg text-on-surface cursor-pointer" id="roleFilter">
              <option value="all">
                Tous les rôles
              </option>
              <option value="Administrateur">
                Administrateur
              </option>
              <option value="Scolarité">
                Scolarité
              </option>
              <option value="Enseignant">
                Enseignant
              </option>
              <option value="Étudiant">
                Étudiant
              </option>
            </select>
            <select className="rounded-DEFAULT bg-surface-container-low border-none focus:ring-2 focus:ring-primary py-3 pl-4 pr-10 text-label-lg font-label-lg text-on-surface cursor-pointer" id="statusFilter">
              <option value="all">
                Tous les statuts
              </option>
              <option value="Actif">
                Actif
              </option>
              <option value="Suspendu">
                Suspendu
              </option>
            </select>
            <select className="rounded-DEFAULT bg-surface-container-low border-none focus:ring-2 focus:ring-primary py-3 pl-4 pr-10 text-label-lg font-label-lg text-on-surface cursor-pointer" id="twoFaFilter">
              <option value="all">
                Authentification 2FA
              </option>
              <option value="Activée">
                Activée
              </option>
              <option value="Désactivée">
                Désactivée
              </option>
            </select>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg ambient-shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
                  <th className="py-4 px-6 font-semibold">
                    Utilisateur
                  </th>
                  <th className="py-4 px-4 font-semibold">
                    Rôle
                  </th>
                  <th className="py-4 px-4 font-semibold">
                    Département / Faculté
                  </th>
                  <th className="py-4 px-4 font-semibold">
                    Dernière connexion
                  </th>
                  <th className="py-4 px-4 font-semibold">
                    Sécurité 2FA
                  </th>
                  <th className="py-4 px-4 font-semibold">
                    Statut
                  </th>
                  <th className="py-4 px-6 font-semibold text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low" id="usersTableBody">
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-2fa="Activée" data-role="Administrateur" data-search="claire moreau claire.moreau@uniportail.fr adm-001" data-status="Actif">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <img alt="Claire Moreau" className="w-10 h-10 rounded-full object-cover shrink-0 bg-surface-container-high" data-alt="Portrait professionnel d'une administratrice universitaire française de quarante ans, lunettes fines, chemisier blanc minimaliste, éclairage doux de studio, fond neutre gris clair, esthétique éditoriale moderne." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCF0EhqThFoNhoObo6isKRuUUftMUtGE-pVcmQ-UjtpQYV36ojwV-1uaZ7nYQbs23WTwx8ZhFGjWBiHcWBoswI0rpMNj7thiAkN7kUi3mLQjJSsTrqTdbITEtzhEGFNhR4AJeRhRXvgPvWJrkJpmFTdwVSPjgyqHi7i142PlnvRm-oTdWOUzn212A3riobaPoC5P8m9Y5rM3FZ1r26m9_jOu-byw2fb9rGJUUSWUKQ" />
                      <div className="flex flex-col">
                        <span className="font-title-md text-title-md text-on-surface">
                          Claire Moreau
                        </span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          claire.moreau@uniportail.fr
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary text-on-primary font-label-sm text-label-sm">
                      Administrateur
                    </span>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface">
                    Direction des Systèmes d'Information
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface-variant">
                    Aujourd'hui, 09:42
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface">
                      <span className="material-symbols-outlined text-[18px] text-tertiary-fixed-dim" style={{"fontVariationSettings": "'FILL' 1"}}>
                        verified_user
                      </span>
                      {"Activée"}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      {"Actif"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      <button className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" title="Voir le profil" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          visibility
                        </span>
                      </button>
                      <button className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" title="Modifier les permissions" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          admin_panel_settings
                        </span>
                      </button>
                      <button className="p-2 rounded-full text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-colors" title="Suspendre le compte" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          block
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-2fa="Activée" data-role="Scolarité" data-search="julien lefevre julien.lefevre@uniportail.fr sco-014" data-status="Actif">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <img alt="Julien Lefèvre" className="w-10 h-10 rounded-full object-cover shrink-0 bg-surface-container-high" data-alt="Portrait d'un responsable de scolarité universitaire trentenaire souriant, pull léger gris anthracite sur chemise claire, lumière naturelle de bureau moderne, arrière-plan neutre épuré." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCf6Am52afByghGPd-bmvNEsR_8OyFm3noA9T9BOA0beoEmVvG0DRGlKzoPtHvOf83noKDK3HH4vTVnrHdabf5HEHQeZAa1drIHmqA4Ftq75d9cVzj-E3h7_cyPJoJJ6XlibG6M_V9PJTjFiSeo_S3MlpCEenTHAYAsHIZjqy5-p1mSE8oGH0ZDg9y8qHrCBaq7Av5pCN7PNFyFpj1x5H-hnYZRqNbjBklMTvISYOk" />
                      <div className="flex flex-col">
                        <span className="font-title-md text-title-md text-on-surface">
                          Julien Lefèvre
                        </span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          julien.lefevre@uniportail.fr
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm">
                      Scolarité
                    </span>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface">
                    Faculté des Sciences & Ingénierie
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface-variant">
                    Aujourd'hui, 08:15
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface">
                      <span className="material-symbols-outlined text-[18px] text-tertiary-fixed-dim" style={{"fontVariationSettings": "'FILL' 1"}}>
                        verified_user
                      </span>
                      {"Activée"}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      {"Actif"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      <button className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" title="Voir le profil" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          visibility
                        </span>
                      </button>
                      <button className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" title="Modifier les permissions" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          admin_panel_settings
                        </span>
                      </button>
                      <button className="p-2 rounded-full text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-colors" title="Suspendre le compte" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          block
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-2fa="Activée" data-role="Enseignant" data-search="sophie bernard sophie.bernard@uniportail.fr ens-108" data-status="Actif">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <img alt="Sophie Bernard" className="w-10 h-10 rounded-full object-cover shrink-0 bg-surface-container-high" data-alt="Portrait d'une professeure d'université française souriante, veste tailleur noire minimaliste, cheveux attachés, éclairage doux haute luminosité, fond gris clair épuré." src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8SsTz-PaucifyWtDgmqwL_E1mjlSFRn9HEdbVqG_VMCqc7swz2dFDO5m0bKzvxApynS3IKLHl-9YD56E_YUrTF0SO8SR-QJ817POYKvW7u2KyeGmRF6dOuKOiTynZZCp7O9X_K-CYJ9VukwUsMtQMAWrQQCzoZS75ZPVfzrO0hnfH8RW0SwQZ7Qp7AjwCBM8-SAC9_8cfH-iATbRP0BQEQ_sKH_wHoHspA2Jgxrg" />
                      <div className="flex flex-col">
                        <span className="font-title-md text-title-md text-on-surface">
                          Sophie Bernard
                        </span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          sophie.bernard@uniportail.fr
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm">
                      Enseignant
                    </span>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface">
                    Droit, Économie & Gestion
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface-variant">
                    Hier, 17:50
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface">
                      <span className="material-symbols-outlined text-[18px] text-tertiary-fixed-dim" style={{"fontVariationSettings": "'FILL' 1"}}>
                        verified_user
                      </span>
                      {"Activée"}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      {"Actif"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      <button className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" title="Voir le profil" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          visibility
                        </span>
                      </button>
                      <button className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" title="Modifier les permissions" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          admin_panel_settings
                        </span>
                      </button>
                      <button className="p-2 rounded-full text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-colors" title="Suspendre le compte" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          block
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-2fa="Désactivée" data-role="Étudiant" data-search="lucas dubois lucas.dubois@etu.uniportail.fr etu-20491" data-status="Actif">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <img alt="Lucas Dubois" className="w-10 h-10 rounded-full object-cover shrink-0 bg-surface-container-high" data-alt="Portrait d'un jeune étudiant universitaire de vingt ans, sweat-shirt sobre gris clair, regard confiant, lumière naturelle douce de campus moderne, arrière-plan minimaliste." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDo8W3TPPFGz5LpuE2A-y1Gqg_5Z9aSRSi42XRqjySEXn-4vOvsMsZX0YZ3EGo7y5Co_qs1MaelaDL8gYvCBm-eqPHeYN060-QsgcMZjAMeca5wPxrbTHyXyhhxooCrsHLHO5rE0hqpSaccBiON0bOn6sJLOY4Ek5nzxusdgGSH3gEysFO1riTuaiwFrqTfPKc-Y16terudQB2HK236d4RosbtvDVePxE3GUMKImXs" />
                      <div className="flex flex-col">
                        <span className="font-title-md text-title-md text-on-surface">
                          Lucas Dubois
                        </span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          lucas.dubois@etu.uniportail.fr
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                      Étudiant
                    </span>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface">
                    Lettres, Langues & Arts
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface-variant">
                    Il y a 2 jours
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant">
                      <span className="material-symbols-outlined text-[18px] text-outline">
                        gpp_bad
                      </span>
                      {"Désactivée"}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>
                      {"Actif"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      <button className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" title="Voir le profil" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          visibility
                        </span>
                      </button>
                      <button className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" title="Modifier les permissions" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          admin_panel_settings
                        </span>
                      </button>
                      <button className="p-2 rounded-full text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-colors" title="Suspendre le compte" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          block
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container-low/60 transition-colors" data-2fa="Désactivée" data-role="Étudiant" data-search="amina benali amina.benali@etu.uniportail.fr etu-19834" data-status="Suspendu">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <img alt="Amina Benali" className="w-10 h-10 rounded-full object-cover shrink-0 bg-surface-container-high" data-alt="Portrait d'une étudiante universitaire de vingt-deux ans, pull en maille crème minimaliste, éclairage naturel doux de studio, arrière-plan neutre gris très clair, style éditorial contemporain." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5JliCXRn2wiKFkfWmVYcCaJsOlcv51dWjqz2BclHRFWvRd5pzwL0HXViBcipdE_sO_8aLs9YqdXZNlsS-g_nabBvDPJ4XECiuP6_5wG2NBoT6MROCPTbadr1bc0pUjGmgbnGEB9Z8liJisZ8MwcedmTNIj010HC1__Pok4VkZdx9SKufgmVNK_StlhqxfD9oBON5UzOUXTO6cFnhQGjwCw4ppBOYeq4KkxJO7cNY" />
                      <div className="flex flex-col">
                        <span className="font-title-md text-title-md text-on-surface">
                          Amina Benali
                        </span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">
                          amina.benali@etu.uniportail.fr
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm">
                      Étudiant
                    </span>
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface">
                    Médecine & Pharmacie
                  </td>
                  <td className="py-4 px-4 font-body-md text-body-md text-on-surface-variant">
                    14 oct. 2024
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant">
                      <span className="material-symbols-outlined text-[18px] text-outline">
                        gpp_bad
                      </span>
                      {"Désactivée"}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-error"></span>
                      {"Suspendu"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="inline-flex items-center justify-end gap-1">
                      <button className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" title="Voir le profil" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          visibility
                        </span>
                      </button>
                      <button className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" title="Modifier les permissions" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          admin_panel_settings
                        </span>
                      </button>
                      <button className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors" title="Réactiver le compte" type="button">
                        <span className="material-symbols-outlined text-[20px]">
                          check_circle
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 bg-surface-container-low/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="font-body-sm text-body-sm text-on-surface-variant" id="tableCountLabel">
              {"Affichage de 1 à 5 sur 13 240 comptes"}
            </span>
            <div className="flex items-center gap-2">
              <button className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest text-on-surface-variant font-label-sm text-label-sm hover:bg-surface-container-high transition-colors" type="button">
                Précédent
              </button>
              <button className="w-8 h-8 rounded-full bg-primary text-on-primary font-label-sm text-label-sm flex items-center justify-center" type="button">
                1
              </button>
              <button className="w-8 h-8 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm hover:bg-surface-container-high flex items-center justify-center transition-colors" type="button">
                2
              </button>
              <button className="w-8 h-8 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm hover:bg-surface-container-high flex items-center justify-center transition-colors" type="button">
                3
              </button>
              <button className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest text-on-surface font-label-sm text-label-sm hover:bg-surface-container-high transition-colors" type="button">
                Suivant
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest ambient-shadow px-4 py-2 flex items-center justify-around">
      <a className="flex flex-col items-center gap-0.5 py-1 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau de bord
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi du temps
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center gap-0.5 py-1 text-primary font-bold" href="#">
        <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
          settings
        </span>
        <span className="font-label-sm text-label-sm">
          Paramètres
        </span>
      </a>
    </nav>
    </div>
  );
}
