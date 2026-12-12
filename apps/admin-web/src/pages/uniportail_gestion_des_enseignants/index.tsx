/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_gestion_des_enseignants/code.html — ne pas éditer à la main. */
export default function GestionDesEnseignantsPage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-6">
        <a className="w-11 h-11 rounded-2xl bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm shadow-sm" href="#" title="UniPortail">
          {"U"}
        </a>
        <nav className="flex flex-col items-center gap-3 bg-surface-container-low p-2 rounded-3xl">
          <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-lowest transition-all duration-200" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined" data-icon="dashboard">
              dashboard
            </span>
          </a>
          <a className="w-11 h-11 rounded-2xl flex items-center justify-center bg-surface-container-lowest text-primary dark:text-inverse-primary font-bold ambient-shadow transition-all duration-200" href="#" title="Étudiants & Corps professoral">
            <span className="material-symbols-outlined" data-icon="school" data-weight="fill" style={{"fontVariationSettings": "'FILL' 1"}}>
              school
            </span>
          </a>
          <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-lowest transition-all duration-200" href="#" title="Emploi du temps">
            <span className="material-symbols-outlined" data-icon="calendar_month">
              calendar_month
            </span>
          </a>
          <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-lowest transition-all duration-200" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined" data-icon="grading">
              grading
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-3">
        <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined" data-icon="settings">
            settings
          </span>
        </a>
        <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-error hover:bg-error-container/40 transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined" data-icon="logout">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="md:hidden w-9 h-9 rounded-xl bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm">
                U
              </span>
              <div>
                <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
                  UniPortail
                </span>
                <span className="hidden sm:inline-block ml-2 px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                  Administration
                </span>
              </div>
            </div>
            <div className="hidden lg:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-72 ambient-shadow">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2" data-icon="search">
                search
              </span>
              <input className="bg-transparent border-none focus:ring-0 p-0 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant w-full" placeholder="Recherche rapide..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="relative w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 ambient-shadow" type="button">
              <span className="material-symbols-outlined text-[22px]" data-icon="notifications">
                notifications
              </span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 ambient-shadow" type="button">
              <span className="material-symbols-outlined text-[22px]" data-icon="help_outline">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img className="w-10 h-10 rounded-full object-cover ring-2 ring-surface-container-lowest" data-alt="Portrait éditorial minimaliste d'un doyen d'université souriant en costume sombre sur fond gris clair neutre, éclairage doux de studio, esthétique moderne et institutionnelle." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMEhShlGeEKfCeQw2zZpG-WR-waFOY8lTsj8xBUlwMBOLNc1eFJrt3ouOcB3-jORKtx0WznjcSO1ObIvtyfnZ4msZaaiGyIXogxNon_BOrj4eOOYyOAyhKzHzM9NesY_wspiVIImgkaTnko2emvMVW6MhRMeF4CHM64JXxlhIqKOzhHcdM3-hRw8NMS6t-UOHmzeI9m5T2orAvt_7JOzizggLT7YeWfszK_T2KOLU" />
              <div className="hidden sm:block text-left">
                <p className="font-label-lg text-label-lg text-on-surface leading-tight">
                  Pr. H. Moreau
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-tight">
                  Doyen
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 space-y-6">
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              Gestion des enseignants
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-1">
              Annuaire du corps professoral, charges horaires et affectations de cours
            </p>
          </div>
          <button className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-primary-container font-label-lg text-label-lg px-6 py-3 rounded-full transition-all duration-200 shrink-0 self-start md:self-auto" id="openModalBtn" type="button">
            <span className="material-symbols-outlined text-[20px]" data-icon="add">
              add
            </span>
            <span>
              Ajouter un enseignant
            </span>
          </button>
        </section>
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-primary-container text-on-primary rounded-lg p-6 flex flex-col justify-between min-h-[148px]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-primary-fixed-dim">
                Total enseignants
              </span>
              <span className="w-9 h-9 rounded-full bg-on-primary/10 flex items-center justify-center text-tertiary-fixed-dim">
                <span className="material-symbols-outlined text-[20px]" data-icon="groups">
                  groups
                </span>
              </span>
            </div>
            <div className="flex items-baseline justify-between mt-4">
              <span className="font-headline-lg text-headline-lg text-on-primary">
                148
              </span>
              <span className="px-2.5 py-1 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm">
                +6 ce semestre
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-6 flex flex-col justify-between min-h-[148px] ambient-shadow">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Professeurs titulaires
              </span>
              <span className="w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface">
                <span className="material-symbols-outlined text-[20px]" data-icon="workspace_premium">
                  workspace_premium
                </span>
              </span>
            </div>
            <div className="flex items-baseline justify-between mt-4">
              <span className="font-headline-lg text-headline-lg text-on-surface">
                64
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                43% du corps
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-6 flex flex-col justify-between min-h-[148px] ambient-shadow">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Heures de cours ce semestre
              </span>
              <span className="w-9 h-9 rounded-full bg-tertiary-fixed/40 flex items-center justify-center text-on-tertiary-fixed">
                <span className="material-symbols-outlined text-[20px]" data-icon="schedule">
                  schedule
                </span>
              </span>
            </div>
            <div className="flex items-baseline justify-between mt-4">
              <span className="font-headline-lg text-headline-lg text-on-surface">
                4 820 h
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                94% affectées
              </span>
            </div>
          </div>
          <div className="bg-secondary-container text-on-secondary-fixed rounded-lg p-6 flex flex-col justify-between min-h-[148px]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-secondary-fixed">
                Postes à pourvoir
              </span>
              <span className="w-9 h-9 rounded-full bg-on-secondary-fixed/10 flex items-center justify-center text-on-secondary-fixed">
                <span className="material-symbols-outlined text-[20px]" data-icon="person_search">
                  person_search
                </span>
              </span>
            </div>
            <div className="flex items-baseline justify-between mt-4">
              <span className="font-headline-lg text-headline-lg text-on-secondary-fixed">
                5
              </span>
              <a className="font-label-sm text-label-sm underline underline-offset-4 hover:opacity-80" href="#">
                Voir les offres
              </a>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg p-4 md:p-5 ambient-shadow flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="relative flex-1">
            <span className="material-symbols-outlined text-on-surface-variant text-[20px] absolute left-4 top-1/2 -translate-y-1/2" data-icon="search">
              search
            </span>
            <input className="w-full pl-11 pr-4 py-2.5 bg-surface-container-low rounded-xl border-none focus:ring-2 focus:ring-primary font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant" id="searchInput" placeholder="Rechercher par nom, grade ou matière..." type="text" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <select className="bg-surface-container-low rounded-xl border-none focus:ring-2 focus:ring-primary py-2.5 px-4 font-label-lg text-label-lg text-on-surface" id="facultyFilter">
              <option value="">
                Toutes les facultés
              </option>
              <option value="Sciences & Technologies">
                Sciences & Technologies
              </option>
              <option value="Lettres & Sciences Humaines">
                Lettres & Sciences Humaines
              </option>
              <option value="Droit & Économie">
                Droit & Économie
              </option>
              <option value="Médecine & Santé">
                Médecine & Santé
              </option>
            </select>
            <select className="bg-surface-container-low rounded-xl border-none focus:ring-2 focus:ring-primary py-2.5 px-4 font-label-lg text-label-lg text-on-surface" id="statusFilter">
              <option value="">
                Tous les statuts
              </option>
              <option value="Titulaire">
                Titulaire
              </option>
              <option value="Vacataire">
                Vacataire
              </option>
              <option value="Chercheur">
                Chercheur
              </option>
            </select>
            <select className="bg-surface-container-low rounded-xl border-none focus:ring-2 focus:ring-primary py-2.5 px-4 font-label-lg text-label-lg text-on-surface" id="availabilityFilter">
              <option value="">
                Toutes disponibilités
              </option>
              <option value="Disponible">
                Disponible
              </option>
              <option value="En cours">
                En cours
              </option>
              <option value="Congé">
                Congé
              </option>
            </select>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg ambient-shadow overflow-hidden">
          <div className="px-6 py-4 flex items-center justify-between bg-surface-container-low/50">
            <div className="flex items-center gap-2">
              <h2 className="font-title-md text-title-md text-on-surface">
                Corps professoral
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm" id="teacherCount">
                4 affichés
              </span>
            </div>
            <span className="font-body-sm text-body-sm text-on-surface-variant hidden sm:inline">
              Semestre d'automne 2024–2025
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low/30 text-on-surface-variant font-label-sm text-label-sm">
                  <th className="py-3.5 px-6">
                    Enseignant
                  </th>
                  <th className="py-3.5 px-4">
                    Département
                  </th>
                  <th className="py-3.5 px-4">
                    Matières enseignées
                  </th>
                  <th className="py-3.5 px-4">
                    Charge horaire
                  </th>
                  <th className="py-3.5 px-4">
                    Statut
                  </th>
                  <th className="py-3.5 px-6 text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-low" id="teachersTableBody">
                <tr className="teacher-row hover:bg-surface-container-low/40 transition-colors" data-availability="Disponible" data-faculty="Sciences & Technologies" data-type="Titulaire">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <img className="w-11 h-11 rounded-full object-cover shrink-0" data-alt="Portrait professionnel d'une professeure d'université souriante aux cheveux bruns, portant des lunettes fines et une veste claire sur fond studio neutre, lumière naturelle douce." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9PDUmw8oYZfHSM-7qV2K8DyU8-GPLge8nL7bU17wUspCNyDA0p1dNEjhExmCm7hm-hylbntGcI4dv0Q5-lV98C302qShds0szykNtHYbRIF9SMDQLIj-jlS1TRWZLuLmc6-jycTtco7pepFjNcM9L6OQ7sOd77ZQtI3U3CIXi1XEH3dSXA0Jp-WthV9oHK5Ed64WSw465SrzJRf9Q1hgE5o8-2B140vVU3S4u30s" />
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Dr. Claire Martin
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          Maître de conférences · Titulaire
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <p className="font-body-md text-body-md text-on-surface">
                      Informatique & IA
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Sciences & Technologies
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                        Algorithmique
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-tertiary-fixed/40 text-on-tertiary-fixed font-label-sm text-label-sm">
                        Machine Learning
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4 min-w-[170px]">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-label-sm text-label-sm text-on-surface">
                        192h / 200h
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        96%
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-surface-container-low overflow-hidden">
                      <div className="h-full rounded-full bg-primary" style={{"width": "96%"}}></div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed/50 text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                      {"Disponible"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors" title="Voir fiche" type="button">
                        <span className="material-symbols-outlined text-[20px]" data-icon="visibility">
                          visibility
                        </span>
                      </button>
                      <button className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors" title="Modifier" type="button">
                        <span className="material-symbols-outlined text-[20px]" data-icon="edit">
                          edit
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="teacher-row hover:bg-surface-container-low/40 transition-colors" data-availability="En cours" data-faculty="Droit & Économie" data-type="Titulaire">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <img className="w-11 h-11 rounded-full object-cover shrink-0" data-alt="Portrait d'un professeur d'université expérimenté aux cheveux poivre et sel, portant une chemise blanche et un blazer sombre, ambiance académique moderne et chaleureuse." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIk4i-pYWZG4TIKWjVf46Yg-_vctMh3nFDMJiy38SuPAbSeOwI--slYDxegeXovCWFzdieQUluhTBQEGXs8EpE-BbuUc5rHSUXHbKE760m9qNUyRWhwfQJhbU8TmqogwBVt9yUWt3adMQS7Fln_ndNVI1S3WsieRvGMY25tAua5QdC5KpeOSYT6vlQYOujtRws65WN6SB6K5JAk0uygkqiGKdcXp8LlqiqbCxs_0Q" />
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Pr. Marc Lefèvre
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          Professeur des universités · Titulaire
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <p className="font-body-md text-body-md text-on-surface">
                      Droit Public
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Droit & Économie
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                        Droit constitutionnel
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                        Finances publiques
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4 min-w-[170px]">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-label-sm text-label-sm text-on-surface">
                        160h / 192h
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        83%
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-surface-container-low overflow-hidden">
                      <div className="h-full rounded-full bg-tertiary-fixed-dim" style={{"width": "83%"}}></div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                      {"En cours"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors" title="Voir fiche" type="button">
                        <span className="material-symbols-outlined text-[20px]" data-icon="visibility">
                          visibility
                        </span>
                      </button>
                      <button className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors" title="Modifier" type="button">
                        <span className="material-symbols-outlined text-[20px]" data-icon="edit">
                          edit
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="teacher-row hover:bg-surface-container-low/40 transition-colors" data-availability="Disponible" data-faculty="Médecine & Santé" data-type="Chercheur">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <img className="w-11 h-11 rounded-full object-cover shrink-0" data-alt="Portrait d'une jeune chercheuse universitaire souriante en blouse de laboratoire sobre sur pull noir, éclairage lumineux et épuré de style éditorial." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDl7WJZ0AZCalQPgXcUonkAXhifFpoYlO2MrlGrb9lEioUZno-6t9JwDJazoOXB8Bc0rcq4yx9BippF85NcZ4Cion3Ci5Fd4sLLD752il_lj1aGbQELM1ZXo2VRgFfTGgv3sQkysMTsN4FJwqglzH63f9oxqgcsfMKkHtKhv9HP_4j9VhbgtY119fVAr5YFnyRyC4q572Gxo22aIcL7ycLGd1CQRe-h7CvCbrkptA8" />
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Dr. Sofia Benali
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          Chargée de recherche · Chercheur
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <p className="font-body-md text-body-md text-on-surface">
                      Biochimie
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Médecine & Santé
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                        Biologie cellulaire
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-secondary-fixed/60 text-on-secondary-fixed font-label-sm text-label-sm">
                        Génétique
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4 min-w-[170px]">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-label-sm text-label-sm text-on-surface">
                        128h / 160h
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        80%
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-surface-container-low overflow-hidden">
                      <div className="h-full rounded-full bg-primary" style={{"width": "80%"}}></div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed/50 text-on-tertiary-fixed font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                      {"Disponible"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors" title="Voir fiche" type="button">
                        <span className="material-symbols-outlined text-[20px]" data-icon="visibility">
                          visibility
                        </span>
                      </button>
                      <button className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors" title="Modifier" type="button">
                        <span className="material-symbols-outlined text-[20px]" data-icon="edit">
                          edit
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="teacher-row hover:bg-surface-container-low/40 transition-colors" data-availability="Congé" data-faculty="Lettres & Sciences Humaines" data-type="Vacataire">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3.5">
                      <img className="w-11 h-11 rounded-full object-cover shrink-0" data-alt="Portrait d'un enseignant universitaire en sciences humaines avec barbe soignée et pull col rond gris foncé, arrière-plan minimaliste clair." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsiYmUs3eEPXVz6MZghmTs-qC5MVqFms-sftEwfU5WA_lpFLLQe9oE9_OMOZhTsBzo_E4fuRpl7m3l542QNXFqTHiNDyK1aGW97ovm02vFhUAY7m91NaNl6v57MTovPgIQ5LJi4TlU-HULMUfSOUvCGPECLLMOC7AKmGADg-AapYjHiKMXyWiyRTjeUj9G95TH098nUr88CjC6Tj5IZQ25SPAQMbw2xfnamz_OI9c" />
                      <div>
                        <p className="font-title-md text-title-md text-on-surface">
                          Dr. Thomas Bernard
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          Intervenant associé · Vacataire
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <p className="font-body-md text-body-md text-on-surface">
                      Histoire Contemporaine
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Lettres & Sciences Humaines
                    </p>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                        Histoire européenne
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                        Méthodologie
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4 min-w-[170px]">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-label-sm text-label-sm text-on-surface">
                        64h / 96h
                      </span>
                      <span className="font-body-sm text-body-sm text-on-surface-variant">
                        67%
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-surface-container-low overflow-hidden">
                      <div className="h-full rounded-full bg-secondary-container" style={{"width": "67%"}}></div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-outline"></span>
                      {"Congé"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors" title="Voir fiche" type="button">
                        <span className="material-symbols-outlined text-[20px]" data-icon="visibility">
                          visibility
                        </span>
                      </button>
                      <button className="p-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors" title="Modifier" type="button">
                        <span className="material-symbols-outlined text-[20px]" data-icon="edit">
                          edit
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2 flex items-center justify-around ambient-shadow">
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="dashboard">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau de bord
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 text-primary font-bold" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="school" data-weight="fill" style={{"fontVariationSettings": "'FILL' 1"}}>
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="calendar_month">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi du temps
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 px-3 text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]" data-icon="grading">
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
