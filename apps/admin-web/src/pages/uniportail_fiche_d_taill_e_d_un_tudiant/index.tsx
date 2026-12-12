/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_fiche_d_taill_e_d_un_tudiant/code.html — ne pas éditer à la main. */
export default function FicheDTaillEDUnTudiantPage() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-2">
        <a className="w-11 h-11 rounded-2xl bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm font-bold tracking-tight transition-all duration-200 hover:scale-105" href="#" title="UniPortail — Administration">
          {"U"}
        </a>
      </div>
      <nav aria-label="Navigation principale" className="flex flex-col items-center gap-3 bg-surface-container-low p-2 rounded-3xl">
        <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-lowest transition-all duration-200" href="#" title="Tableau de bord">
          <span className="material-symbols-outlined">
            dashboard
          </span>
        </a>
        <a aria-current="page" className="w-11 h-11 rounded-2xl flex items-center justify-center bg-surface-container-lowest text-primary dark:text-inverse-primary font-bold ambient-shadow transition-all duration-200" href="#" title="Étudiants">
          <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
            school
          </span>
        </a>
        <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-lowest transition-all duration-200" href="#" title="Emploi du temps">
          <span className="material-symbols-outlined">
            calendar_month
          </span>
        </a>
        <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-lowest transition-all duration-200" href="#" title="Notes & Examens">
          <span className="material-symbols-outlined">
            grading
          </span>
        </a>
      </nav>
      <div className="flex flex-col items-center gap-3">
        <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined">
            settings
          </span>
        </a>
        <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-error hover:bg-error-container/40 transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2 flex items-center justify-around ambient-shadow">
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-2xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-xl">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-2xl text-primary font-bold bg-surface-container-low" href="#">
        <span className="material-symbols-outlined text-xl" style={{"fontVariationSettings": "'FILL' 1"}}>
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-2xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-xl">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Agenda
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-2xl text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-xl">
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes
        </span>
      </a>
    </nav>
    <div className="md:pl-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="sticky top-0 z-30 bg-surface/90 backdrop-blur-md">
        <div className="flex justify-between items-center w-full px-4 sm:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-6 flex-1">
            <div className="flex items-center gap-2.5">
              <span className="font-headline-sm text-headline-sm font-extrabold tracking-tight text-on-surface dark:text-inverse-on-surface">
                UniPortail
              </span>
              <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                Administration
              </span>
            </div>
            <div className="hidden sm:flex items-center relative max-w-xs w-full">
              <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-lg pointer-events-none">
                search
              </span>
              <input className="w-full pl-10 pr-4 py-2 rounded-full bg-surface-container-lowest text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant/70 border-0 ring-1 ring-outline-variant/40 focus:ring-2 focus:ring-primary transition-all duration-200" placeholder="Rechercher un étudiant, une UE..." type="search" />
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <button className="relative w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" title="Notifications" type="button">
              <span className="material-symbols-outlined">
                notifications
              </span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" title="Aide" type="button">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <div className="pl-1">
              <img className="w-10 h-10 rounded-full object-cover ring-2 ring-surface-container-lowest ambient-shadow" data-alt="Portrait professionnel d'un doyen d'université souriant, portant une veste sombre sobre sur une chemise claire, dans un bureau lumineux et épuré. Éclairage doux et naturel, style éditorial moderne avec palette noir, blanc cassé et touches chaleureuses." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCXheHl1XdrEO4-ANVg_znU6bWu6iFElIlO5Uc1jhWugM0I4Ht4FJOl7G6J5B4qUllI2tqtUwiwFeWbpO7E9JK_YWckH3Mcajbu1mRCAI7wxXpE4PeISNJ84fa4tmlY7cClv7phKp0PFumYXexhrEYM38DRfDUUj9ep2jGkxLzc2zJHR8zIHQS7wbaSh_U3i6HePhQ6hfizeF08dFTQBp5DzuW6aARKdgxPvfah0oA" />
            </div>
          </div>
        </div>
      </header>
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-2 space-y-6">
        <nav aria-label="Fil d'Ariane" className="flex items-center gap-2 font-label-sm text-label-sm text-on-surface-variant">
          <a className="hover:text-on-surface transition-colors" href="#">
            Étudiants
          </a>
          <span className="material-symbols-outlined text-base">
            chevron_right
          </span>
          <a className="hover:text-on-surface transition-colors" href="#">
            Fiche détaillée
          </a>
          <span className="material-symbols-outlined text-base">
            chevron_right
          </span>
          <span className="text-on-surface font-semibold">
            Léa Moreau
          </span>
        </nav>
        <section className="bg-surface-container-lowest rounded-lg p-6 sm:p-8 ambient-shadow">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <div className="relative shrink-0">
                <img className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl object-cover ring-4 ring-surface" data-alt="Portrait naturel et lumineux d'une jeune étudiante française en informatique nommée Léa Moreau, souriante, cheveux châtains, portant un pull moderne sobre, arrière-plan universitaire clair et minimaliste. Esthétique éditoriale moderne, lumière douce." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVi8YEUpMdrAxQaAn81XBrrBGufoorRXcfIxTRU1fUF4K45vnQjN1FphjWfSEOMwXRe9jr5zLsJjPJ3Us70t6f-2o6CBtfsNyLRYewhrS0KqVGkcKS0c1ootyD5hoIrDx7z0GL56soqqlJnQ7SV6PR4vdZ1hhFsP_933OXEGgeS4Pcd-H7_9kNRHwANkuyImqOSHdAEcPoqkV2N6EKgQfwsge7878Iew-iCecze5o" />
                <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed flex items-center justify-center ring-2 ring-surface-container-lowest" title="Dossier vérifié">
                  <span className="material-symbols-outlined text-sm" style={{"fontVariationSettings": "'FILL' 1"}}>
                    verified
                  </span>
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface tracking-tight">
                    Léa Moreau
                  </h1>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm">
                    {"Licence 3 · Informatique"}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-body-md font-body-md text-on-surface-variant">
                  <span className="inline-flex items-center gap-1.5 font-medium text-on-surface">
                    <span className="material-symbols-outlined text-base text-on-surface-variant">
                      badge
                    </span>
                    {"ETU-2025-0842"}
                  </span>
                  <span className="text-outline-variant">
                    •
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed"></span>
                    {"Inscrite · Boursière"}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg text-label-lg transition-all duration-200" type="button">
                <span className="material-symbols-outlined text-lg">
                  edit
                </span>
                {"Modifier le profil"}
              </button>
              <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg transition-all duration-200" type="button">
                <span className="material-symbols-outlined text-lg">
                  picture_as_pdf
                </span>
                {"Exporter le dossier PDF"}
              </button>
            </div>
          </div>
        </section>
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-primary-container text-on-primary rounded-lg p-6 flex flex-col justify-between gap-4 ambient-shadow">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-primary-fixed-dim">
                Moyenne générale
              </span>
              <span className="w-9 h-9 rounded-2xl bg-tertiary-fixed-dim/20 text-tertiary-fixed-dim flex items-center justify-center">
                <span className="material-symbols-outlined text-xl">
                  auto_awesome
                </span>
              </span>
            </div>
            <div>
              <div className="font-headline-md text-headline-md text-on-primary">
                15,4 
                <span className="text-body-lg font-body-lg text-primary-fixed-dim">
                  / 20
                </span>
              </div>
              <p className="font-body-sm text-body-sm text-tertiary-fixed-dim mt-1">
                +0,6 pt par rapport au S4
              </p>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-6 flex flex-col justify-between gap-4 ambient-shadow">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Crédits ECTS validés
              </span>
              <span className="w-9 h-9 rounded-2xl bg-surface-container-low text-on-surface flex items-center justify-center">
                <span className="material-symbols-outlined text-xl">
                  workspace_premium
                </span>
              </span>
            </div>
            <div>
              <div className="font-headline-md text-headline-md text-on-surface">
                150 
                <span className="text-body-lg font-body-lg text-on-surface-variant">
                  / 180
                </span>
              </div>
              <div className="w-full h-1.5 bg-surface-container rounded-full mt-2 overflow-hidden">
                <div className="h-full bg-primary-container rounded-full" style={{"width": "83.3%"}}></div>
              </div>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-6 flex flex-col justify-between gap-4 ambient-shadow">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Taux d'assiduité
              </span>
              <span className="w-9 h-9 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center">
                <span className="material-symbols-outlined text-xl">
                  event_available
                </span>
              </span>
            </div>
            <div>
              <div className="font-headline-md text-headline-md text-on-surface">
                96%
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                2 absences justifiées ce semestre
              </p>
            </div>
          </div>
          <div className="bg-secondary-container text-on-secondary rounded-lg p-6 flex flex-col justify-between gap-4 ambient-shadow">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-secondary/90">
                Statut administratif
              </span>
              <span className="w-9 h-9 rounded-2xl bg-surface-container-lowest/20 text-on-secondary flex items-center justify-center">
                <span className="material-symbols-outlined text-xl">
                  verified_user
                </span>
              </span>
            </div>
            <div>
              <div className="font-headline-md text-headline-md text-on-secondary">
                À jour
              </div>
              <p className="font-body-sm text-body-sm text-on-secondary/90 mt-1">
                CVEC & inscription 2024–2025 validées
              </p>
            </div>
          </div>
        </section>
        <div aria-label="Sections du dossier étudiant" className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar" role="tablist">
          <button aria-selected="true" className="tab-btn px-5 py-2.5 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg whitespace-nowrap transition-all duration-200" role="tab" type="button">
            {"Vue d'ensemble"}
          </button>
          <button aria-selected="false" className="tab-btn px-5 py-2.5 rounded-full bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low font-label-lg text-label-lg whitespace-nowrap transition-all duration-200" role="tab" type="button">
            {"Relevé de notes"}
          </button>
          <button aria-selected="false" className="tab-btn px-5 py-2.5 rounded-full bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low font-label-lg text-label-lg whitespace-nowrap transition-all duration-200" role="tab" type="button">
            {"Assiduité"}
          </button>
          <button aria-selected="false" className="tab-btn px-5 py-2.5 rounded-full bg-surface-container-lowest text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low font-label-lg text-label-lg whitespace-nowrap transition-all duration-200" role="tab" type="button">
            {"Documents administratifs"}
          </button>
        </div>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-headline-sm text-headline-sm text-on-surface">
                  Informations personnelles
                </h2>
                <span className="w-8 h-8 rounded-full bg-surface-container-low text-on-surface-variant flex items-center justify-center">
                  <span className="material-symbols-outlined text-lg">
                    person
                  </span>
                </span>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-surface-container-low/60">
                  <span className="material-symbols-outlined text-on-surface-variant text-xl mt-0.5">
                    mail
                  </span>
                  <div className="min-w-0">
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Email universitaire
                    </p>
                    <p className="font-body-md text-body-md text-on-surface font-medium truncate">
                      lea.moreau@etu.uniportail.fr
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-surface-container-low/60">
                  <span className="material-symbols-outlined text-on-surface-variant text-xl mt-0.5">
                    call
                  </span>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Téléphone
                    </p>
                    <p className="font-body-md text-body-md text-on-surface font-medium">
                      +33 6 42 89 15 04
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-surface-container-low/60">
                  <span className="material-symbols-outlined text-on-surface-variant text-xl mt-0.5">
                    cake
                  </span>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Date de naissance
                    </p>
                    <p className="font-body-md text-body-md text-on-surface font-medium">
                      14 mai 2004 (20 ans)
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-surface-container-low/60">
                  <span className="material-symbols-outlined text-on-surface-variant text-xl mt-0.5">
                    location_on
                  </span>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">
                      Adresse
                    </p>
                    <p className="font-body-md text-body-md text-on-surface font-medium">
                      24 Rue des Écoles, 69007 Lyon
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 p-3 rounded-2xl bg-tertiary-fixed/40">
                  <span className="material-symbols-outlined text-on-tertiary-fixed text-xl mt-0.5">
                    supervisor_account
                  </span>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-tertiary-fixed-variant">
                      Tuteur pédagogique
                    </p>
                    <p className="font-body-md text-body-md text-on-tertiary-fixed font-semibold">
                      Pr. Marc Delacroix
                    </p>
                    <p className="font-body-sm text-body-sm text-on-tertiary-fixed-variant">
                      Département Informatique
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    Parcours académique & notes récentes
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Semestre 5 — Licence 3 Informatique (2024–2025)
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm self-start sm:self-auto">
                  <span className="material-symbols-outlined text-base text-tertiary-fixed-dim" style={{"fontVariationSettings": "'FILL' 1"}}>
                    star
                  </span>
                  {"Mention Bien"}
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-on-surface-variant font-label-sm text-label-sm bg-surface-container-low/70">
                      <th className="py-3 px-4 rounded-l-2xl">
                        Unité d'Enseignement (UE)
                      </th>
                      <th className="py-3 px-4 text-center">
                        Coeff.
                      </th>
                      <th className="py-3 px-4 text-right">
                        Note / 20
                      </th>
                      <th className="py-3 px-4 text-right rounded-r-2xl">
                        Statut
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container-low font-body-md text-body-md">
                    <tr className="hover:bg-surface-container-low/40 transition-colors">
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-on-surface">
                          Algorithmique avancée & Graphes
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          UE501 · 6 ECTS
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-center text-on-surface-variant">
                        4
                      </td>
                      <td className="py-3.5 px-4 text-right font-bold text-on-surface">
                        16,5
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                          {"Validé"}
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-surface-container-low/40 transition-colors">
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-on-surface">
                          Systèmes d'exploitation & Réseaux
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          UE502 · 6 ECTS
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-center text-on-surface-variant">
                        4
                      </td>
                      <td className="py-3.5 px-4 text-right font-bold text-on-surface">
                        14,8
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                          {"Validé"}
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-surface-container-low/40 transition-colors">
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-on-surface">
                          Bases de données & Big Data
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          UE503 · 5 ECTS
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-center text-on-surface-variant">
                        3
                      </td>
                      <td className="py-3.5 px-4 text-right font-bold text-on-surface">
                        15,9
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                          {"Validé"}
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-surface-container-low/40 transition-colors">
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-on-surface">
                          Génie Logiciel & Projet Web
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          UE504 · 6 ECTS
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-center text-on-surface-variant">
                        4
                      </td>
                      <td className="py-3.5 px-4 text-right font-bold text-on-surface">
                        15,0
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                          {"Validé"}
                        </span>
                      </td>
                    </tr>
                    <tr className="hover:bg-surface-container-low/40 transition-colors">
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-on-surface">
                          Anglais scientifique & Communication
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          UE505 · 3 ECTS
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-center text-on-surface-variant">
                        2
                      </td>
                      <td className="py-3.5 px-4 text-right font-bold text-on-surface">
                        14,5
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                          {"Validé"}
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    Documents administratifs récents
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Pièces officielles générées et vérifiées
                  </p>
                </div>
                <a className="font-label-lg text-label-lg text-secondary hover:underline" href="#">
                  Tout voir
                </a>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-surface-container-low/70 flex flex-col justify-between gap-4 hover:bg-surface-container-low transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <span className="w-10 h-10 rounded-2xl bg-surface-container-lowest text-on-surface flex items-center justify-center ambient-shadow">
                      <span className="material-symbols-outlined">
                        description
                      </span>
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      PDF · 240 Ko
                    </span>
                  </div>
                  <div>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Attestation de scolarité
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      Année 2024–2025
                    </p>
                  </div>
                  <button className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-full bg-surface-container-lowest hover:bg-primary-container hover:text-on-primary text-on-surface font-label-sm text-label-sm transition-all duration-200 ambient-shadow" type="button">
                    <span className="material-symbols-outlined text-base">
                      download
                    </span>
                    {"Télécharger"}
                  </button>
                </div>
                <div className="p-4 rounded-2xl bg-surface-container-low/70 flex flex-col justify-between gap-4 hover:bg-surface-container-low transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <span className="w-10 h-10 rounded-2xl bg-surface-container-lowest text-on-surface flex items-center justify-center ambient-shadow">
                      <span className="material-symbols-outlined">
                        fact_check
                      </span>
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      PDF · 410 Ko
                    </span>
                  </div>
                  <div>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Relevé S4
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      Validé · 14,8 / 20
                    </p>
                  </div>
                  <button className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-full bg-surface-container-lowest hover:bg-primary-container hover:text-on-primary text-on-surface font-label-sm text-label-sm transition-all duration-200 ambient-shadow" type="button">
                    <span className="material-symbols-outlined text-base">
                      download
                    </span>
                    {"Télécharger"}
                  </button>
                </div>
                <div className="p-4 rounded-2xl bg-surface-container-low/70 flex flex-col justify-between gap-4 hover:bg-surface-container-low transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <span className="w-10 h-10 rounded-2xl bg-surface-container-lowest text-on-surface flex items-center justify-center ambient-shadow">
                      <span className="material-symbols-outlined">
                        badge
                      </span>
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">
                      PNG · 1,1 Mo
                    </span>
                  </div>
                  <div>
                    <h3 className="font-title-md text-title-md text-on-surface">
                      Carte étudiante
                    </h3>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      Format numérique
                    </p>
                  </div>
                  <button className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-full bg-surface-container-lowest hover:bg-primary-container hover:text-on-primary text-on-surface font-label-sm text-label-sm transition-all duration-200 ambient-shadow" type="button">
                    <span className="material-symbols-outlined text-base">
                      download
                    </span>
                    {"Télécharger"}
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
