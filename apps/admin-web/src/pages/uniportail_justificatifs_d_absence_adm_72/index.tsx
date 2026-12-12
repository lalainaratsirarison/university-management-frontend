/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_justificatifs_d_absence_adm_72/code.html — ne pas éditer à la main. */
export default function JustificatifsDAbsenceAdm72Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="bg-surface dark:bg-inverse-surface flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40">
      <div className="flex flex-col items-center gap-space-lg">
        <a className="w-11 h-11 rounded-2xl bg-primary text-on-primary flex items-center justify-center shadow-[0_8px_24px_rgba(17,17,17,0.08)]" href="#" title="UniPortail — Administration">
          <span className="font-headline-sm text-headline-sm font-bold">
            U
          </span>
        </a>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-space-md mt-4">
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined" data-icon="dashboard">
              dashboard
            </span>
          </a>
          <a aria-current="page" className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest text-primary dark:text-inverse-primary font-bold shadow-[0_8px_24px_rgba(17,17,17,0.06)] transition-all duration-200" href="#" title="Étudiants">
            <span className="material-symbols-outlined" data-icon="school" style={{"fontVariationSettings": "'FILL' 1"}}>
              school
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Emploi du temps">
            <span className="material-symbols-outlined" data-icon="calendar_month">
              calendar_month
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined" data-icon="grading">
              grading
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-space-md">
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined" data-icon="settings">
            settings
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-error hover:bg-error-container/40 transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined" data-icon="logout">
            logout
          </span>
        </a>
      </div>
    </aside>
    <div className="pl-20 min-h-screen flex flex-col">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-8">
            <div className="flex items-baseline gap-3">
              <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
                UniPortail
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container-low px-2.5 py-0.5 rounded-full">
                Administration
              </span>
            </div>
            <div className="relative w-80 hidden md:block">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]" data-icon="search">
                search
              </span>
              <input className="w-full pl-10 pr-4 py-2.5 bg-surface-container-lowest rounded-xl text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant/70 border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-primary transition-all" id="searchInput" placeholder="Rechercher un étudiant, un cours..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button aria-label="Notifications" className="relative w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 shadow-[0_8px_24px_rgba(17,17,17,0.04)]" type="button">
              <span className="material-symbols-outlined text-[20px]" data-icon="notifications">
                notifications
              </span>
              <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-secondary-container"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 shadow-[0_8px_24px_rgba(17,17,17,0.04)]" type="button">
              <span className="material-symbols-outlined text-[20px]" data-icon="help_outline">
                help_outline
              </span>
            </button>
            <div className="flex items-center gap-3 pl-2">
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover ring-2 ring-surface-container-lowest shadow-[0_8px_24px_rgba(17,17,17,0.06)]" data-alt="Portrait éditorial professionnel du Doyen de l'université, homme d'âge mûr souriant avec des lunettes fines et une veste sombre, dans un bureau universitaire lumineux aux tons blancs et gris doux, lumière naturelle douce, esthétique minimaliste contemporaine." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXW7CsPieVTjR_754wMj-z-kttSqbGQKrHA54XJ3kSxJlreAL5qIXOo8Qh42GcX57K3Uu3STRuF8F4zLZNN7hgQuT1-dB9P9bB2nL7WVKJXNcbkgPl7QzGJec3uiUwibMIv-NvyetqOuwis_UTd7bAxoNYwQ2yvkKfp5rr-Z84KUOj7qcOR6LFuBL0encH1As0avMxsPaT_wXg_5rxQy1bp9UBjMCUZeFFy8BIBc8" />
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-8 pb-12 pt-4">
        <section className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              <span>
                ADM-72 · Présences
              </span>
            </div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
              Justificatifs d'absence
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              {"Examinez les pièces justificatives déposées par les étudiants et validez ou refusez les demandes."}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg shadow-[0_8px_24px_rgba(17,17,17,0.04)] hover:bg-surface-container-low transition-all" type="button">
              <span className="material-symbols-outlined text-[18px]" data-icon="download">
                download
              </span>
              <span>
                Exporter le relevé
              </span>
            </button>
          </div>
        </section>
        <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-8">
          <div className="bg-primary-container text-on-primary rounded-lg p-6 flex items-center justify-between shadow-[0_8px_24px_rgba(17,17,17,0.08)]">
            <div className="space-y-2">
              <span className="font-label-sm text-label-sm text-tertiary-fixed-dim uppercase tracking-wider">
                À traiter en priorité
              </span>
              <p className="font-body-md text-body-md text-inverse-on-surface/80">
                En attente de traitement
              </p>
              <p className="font-headline-lg text-headline-lg text-on-primary" id="kpi-pending">
                14
              </p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-tertiary-container flex items-center justify-center text-tertiary-fixed-dim">
              <span className="material-symbols-outlined text-[28px]" data-icon="hourglass_top">
                hourglass_top
              </span>
            </div>
          </div>
          <div className="bg-secondary-container text-on-secondary-fixed rounded-lg p-6 flex items-center justify-between shadow-[0_8px_24px_rgba(17,17,17,0.04)]">
            <div className="space-y-2">
              <span className="font-label-sm text-label-sm text-on-secondary-fixed/80 uppercase tracking-wider">
                Octobre 2024
              </span>
              <p className="font-body-md text-body-md text-on-secondary-fixed">
                Validés ce mois
              </p>
              <p className="font-headline-lg text-headline-lg text-on-secondary-fixed" id="kpi-approved">
                68
              </p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-surface-container-lowest/30 flex items-center justify-center text-on-secondary-fixed">
              <span className="material-symbols-outlined text-[28px]" data-icon="verified">
                verified
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest text-on-surface rounded-lg p-6 flex items-center justify-between shadow-[0_8px_24px_rgba(17,17,17,0.04)]">
            <div className="space-y-2">
              <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                Hors délai / Incomplet
              </span>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Refusés
              </p>
              <p className="font-headline-lg text-headline-lg text-on-surface" id="kpi-rejected">
                9
              </p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-error-container/60 flex items-center justify-center text-error">
              <span className="material-symbols-outlined text-[28px]" data-icon="cancel">
                cancel
              </span>
            </div>
          </div>
        </section>
        <section className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div aria-label="Filtrer les justificatifs" className="inline-flex items-center gap-2 p-1.5 bg-surface-container-low rounded-full" role="tablist">
            <button className="filter-tab px-5 py-2 rounded-full bg-primary text-on-primary font-label-lg text-label-lg transition-all" data-filter="pending" role="tab" type="button">
              {"En attente ("}
              <span id="tab-count-pending">
                14
              </span>
              {")"}
            </button>
            <button className="filter-tab px-5 py-2 rounded-full text-on-surface-variant hover:text-on-surface font-label-lg text-label-lg transition-all" data-filter="approved" role="tab" type="button">
              {"Validés"}
            </button>
            <button className="filter-tab px-5 py-2 rounded-full text-on-surface-variant hover:text-on-surface font-label-lg text-label-lg transition-all" data-filter="rejected" role="tab" type="button">
              {"Refusés"}
            </button>
            <button className="filter-tab px-5 py-2 rounded-full text-on-surface-variant hover:text-on-surface font-label-lg text-label-lg transition-all" data-filter="all" role="tab" type="button">
              {"Tous"}
            </button>
          </div>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            Trié par : 
            <strong className="text-on-surface font-semibold">
              Plus récent
            </strong>
          </span>
        </section>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          <div className="lg:col-span-5 space-y-3" id="requestsList">
            <article className="request-card cursor-pointer bg-surface-container-lowest rounded-2xl p-4 shadow-[0_8px_24px_rgba(17,17,17,0.06)] ring-2 ring-primary transition-all" data-id="req-1" data-status="pending">
              <div className="flex items-start gap-3.5">
                <img alt="Léa Moreau" className="w-12 h-12 rounded-full object-cover shrink-0" data-alt="Portrait d'une jeune étudiante française nommée Léa Moreau, cheveux châtains attachés, expression calme et sérieuse, portant un pull clair dans un campus universitaire moderne et lumineux, style éditorial épuré avec palette blanc et gris doux." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrEBiAoPct8tzK6vUkkFQs3nP5T0Z4aHABly0Cbnn54B3NSIEjeyivTTM-p4Jo4dKG9gOG3N-BQuJhcrv4T-4mb_rfXTTSZSDdseFjiM0EK0EfW4pQGYdPTj03wz2k4lOToQ4sfNg78oQloro9Cj96zo1Dsw2QKasuJoBkNX_XxD2pIAyp4If2y-g4NWnQVTE4amHw8jGwCi1RacIGImtjaNyZY_eQI-4Z3v4iaM0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-title-md text-title-md text-on-surface truncate">
                      Léa Moreau
                    </h3>
                    <span className="status-badge shrink-0 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      En attente
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    L3 Info · 15 oct. 2024 · Algorithmique avancée
                  </p>
                  <div className="mt-2.5 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[14px]" data-icon="medical_services">
                        medical_services
                      </span>
                      {"Certificat médical"}
                    </span>
                  </div>
                </div>
              </div>
            </article>
            <article className="request-card cursor-pointer bg-surface-container-lowest rounded-2xl p-4 shadow-[0_8px_24px_rgba(17,17,17,0.04)] hover:bg-surface-container-low/60 transition-all" data-id="req-2" data-status="pending">
              <div className="flex items-start gap-3.5">
                <img alt="Lucas Bernard" className="w-12 h-12 rounded-full object-cover shrink-0" data-alt="Portrait d'un étudiant en informatique nommé Lucas Bernard, cheveux courts bruns, t-shirt sobre, souriant légèrement devant un mur clair de bibliothèque universitaire, éclairage naturel doux et esthétique minimaliste." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhwxIGMk8v0r3VpOuCU-wF4ob0kplVTDQCbE-6RiubhXH85qu2vpZJ90V6kYRi7mBqeZfkU4tdG5irM19bqgayEqiMN2vboABeL9VkMhhrW7w13rKWtk5o0c8T3Od8e-beqXYCzO2222qM1kQOaui_eSQ9rHMz_i0rcpp0OW3WgKRjh3Yh1vbo6ipTZblNfW5U1pbaAvwfBIsu5KD1EdxDD2Zd77p-9-uhgz4xNrw" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-title-md text-title-md text-on-surface truncate">
                      Lucas Bernard
                    </h3>
                    <span className="status-badge shrink-0 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      En attente
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    L3 Info · 14 oct. 2024 · Bases de données
                  </p>
                  <div className="mt-2.5 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[14px]" data-icon="train">
                        train
                      </span>
                      {"Perturbation transport"}
                    </span>
                  </div>
                </div>
              </div>
            </article>
            <article className="request-card cursor-pointer bg-surface-container-lowest rounded-2xl p-4 shadow-[0_8px_24px_rgba(17,17,17,0.04)] hover:bg-surface-container-low/60 transition-all" data-id="req-3" data-status="pending">
              <div className="flex items-start gap-3.5">
                <img alt="Camille Petit" className="w-12 h-12 rounded-full object-cover shrink-0" data-alt="Portrait d'une étudiante universitaire nommée Camille Petit, lunettes rondes modernes, chemise claire, dans un couloir lumineux d'université contemporaine, rendu photographique net aux tons neutres." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5pzcooBgnx5da4EndY6cNh2fUZBEOV7QBCxiZSdkTCKPmGetuZvlaAiUBYqCYotmxslazqfqcgXJLmv3CtZVvtUy3GMZhUZTXmoATKKIHsqfguC9YOQNsAUvAV78u8k3NLxA-alcX__xkknqE8IFLRj42gcGi8A333rB7bzQwkZaJjaQqew6M2GaCda0oRK-UjtmlGUFr-1tvEdnBjWU1gvKAOSLUvaFQCCo3KIA" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-title-md text-title-md text-on-surface truncate">
                      Camille Petit
                    </h3>
                    <span className="status-badge shrink-0 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      En attente
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    L3 Info · 14 oct. 2024 · Réseaux & Sécurité
                  </p>
                  <div className="mt-2.5 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[14px]" data-icon="gavel">
                        gavel
                      </span>
                      {"Convocation officielle"}
                    </span>
                  </div>
                </div>
              </div>
            </article>
            <article className="request-card cursor-pointer bg-surface-container-lowest rounded-2xl p-4 shadow-[0_8px_24px_rgba(17,17,17,0.04)] hover:bg-surface-container-low/60 transition-all" data-id="req-4" data-status="pending">
              <div className="flex items-start gap-3.5">
                <img alt="Hugo Lefèvre" className="w-12 h-12 rounded-full object-cover shrink-0" data-alt="Portrait d'un jeune étudiant nommé Hugo Lefèvre, cheveux bouclés, sweat-shirt minimaliste gris, arrière-plan flou de salle d'étude lumineuse, lumière du jour douce et style éditorial moderne." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAk4VYx-TA0SNacpyt4XolIr2ZzFmU2duRpCRkqX0hsMBSg4kzbw-OaJ86gv-l_ezMyuP_dka7Iq9n0agCLaRadaz7wU00cjmLYVJj6oXvkSnrtDaaK-gmrK4I9lDOCwxeKYyj_scmRk0lM8Sl0t1tEVgIU4K5HSWyxXI7xnmiq96yLVKSU6LNYaJXwnRUIIEN9-nlP-Q6K23bGILV9a2-1t42-H_KZDzrOAVXS4c" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-title-md text-title-md text-on-surface truncate">
                      Hugo Lefèvre
                    </h3>
                    <span className="status-badge shrink-0 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                      En attente
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    L3 Info · 13 oct. 2024 · Génie logiciel
                  </p>
                  <div className="mt-2.5 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[14px]" data-icon="medical_services">
                        medical_services
                      </span>
                      {"Certificat médical"}
                    </span>
                  </div>
                </div>
              </div>
            </article>
            <article className="request-card hidden cursor-pointer bg-surface-container-lowest rounded-2xl p-4 shadow-[0_8px_24px_rgba(17,17,17,0.04)] hover:bg-surface-container-low/60 transition-all" data-id="req-5" data-status="approved">
              <div className="flex items-start gap-3.5">
                <img alt="Inès Mansouri" className="w-12 h-12 rounded-full object-cover shrink-0" data-alt="Portrait d'une étudiante nommée Inès Mansouri, sourire confiant, veste blazer claire sur t-shirt blanc, dans un environnement universitaire lumineux et épuré, esthétique moderne." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKkH6KrTSwthPY0oK34aqdJ3f-X1P45M9OZcxr3s-hCm7D3HhAWTiXIyshFefg1Is2INv9s_YhRehlgwoyFA9xeKMkXg579SA7kY1AcS8x_8eHwRKsgt-WRUGH1Q9rzNLgqRzd75MZ9_zRVW69Kg75GzBg2RXfYzPxpcQ4PoedbkfFzBR_1VlMp-4zGLXbydLl5GWiY4jj6CApUOr1lTI44Nh-66UVenP5n8Rbv-c" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-title-md text-title-md text-on-surface truncate">
                      Inès Mansouri
                    </h3>
                    <span className="status-badge shrink-0 px-2.5 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                      Validé
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                    L3 Info · 11 oct. 2024 · Intelligence artificielle
                  </p>
                  <div className="mt-2.5 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                      <span className="material-symbols-outlined text-[14px]" data-icon="medical_services">
                        medical_services
                      </span>
                      {"Certificat médical"}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          </div>
          <div className="lg:col-span-7 bg-surface-container-lowest rounded-lg p-8 shadow-[0_8px_24px_rgba(17,17,17,0.04)] sticky top-24">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-outline-variant/30">
              <div className="flex items-center gap-4">
                <img alt="Léa Moreau" className="w-16 h-16 rounded-full object-cover ring-2 ring-surface-container-low" data-alt="Portrait d'une jeune étudiante française nommée Léa Moreau, cheveux châtains attachés, expression calme et sérieuse, portant un pull clair dans un campus universitaire moderne et lumineux, style éditorial épuré avec palette blanc et gris doux." id="detail-avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGyVUpMTrTbqlP_Fhs_slHPEcE4EXOhfS5JZuqDJ5q7C-DJU7us0wtdsMZru4tCyv8Bt0FT0JOpYT3_RLOKDNt54QbDjsFtbRfxvaoZQ_Xx0lsjRg1XXLHnz8Ndklsd1Qsy3OAo40t2fEYL7topT1DP3tHeUj1dDniLCJGBzebF1qtA-KP_ZytZJ1XFvbuFwnsfDJpMXTk311-3Uocj8IGmC7dNIMFi9khaz_ywpc" />
                <div>
                  <div className="flex items-center gap-2.5">
                    <h2 className="font-headline-md text-headline-md text-on-surface" id="detail-name">
                      Léa Moreau
                    </h2>
                    <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm" id="detail-status-badge">
                      En attente
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-0.5" id="detail-meta">
                    L3 Info · N° étudiant 22104892 · Déposé le 15 oct. 2024 à 14:22
                  </p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6">
              <div className="p-4 rounded-2xl bg-surface-container-low">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                  Motif déclaré
                </span>
                <p className="font-title-md text-title-md text-on-surface mt-1 flex items-center gap-2" id="detail-reason">
                  <span className="material-symbols-outlined text-[20px] text-secondary" data-icon="medical_services">
                    medical_services
                  </span>
                  {"Certificat médical"}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-surface-container-low">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
                  Dates d'absence & Cours
                </span>
                <p className="font-title-md text-title-md text-on-surface mt-1" id="detail-dates">
                  15 oct. 2024 · 08:30 – 12:30
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant" id="detail-course">
                  Algorithmique avancée (CM + TD)
                </p>
              </div>
            </div>
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="font-label-lg text-label-lg text-on-surface">
                  Pièce justificative jointe
                </span>
                <a className="inline-flex items-center gap-1.5 font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-colors" href="#">
                  <span className="material-symbols-outlined text-[16px]" data-icon="open_in_new">
                    open_in_new
                  </span>
                  {"Ouvrir en plein écran"}
                </a>
              </div>
              <div className="rounded-2xl bg-surface-container-low p-4 border border-outline-variant/40">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-outline-variant/30">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-error-container text-error flex items-center justify-center">
                      <span className="material-symbols-outlined text-[22px]" data-icon="picture_as_pdf">
                        picture_as_pdf
                      </span>
                    </div>
                    <div>
                      <p className="font-label-lg text-label-lg text-on-surface" id="detail-filename">
                        certificat_medical_15oct.pdf
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Document PDF · 428 Ko · 1 page
                      </p>
                    </div>
                  </div>
                  <button className="w-9 h-9 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface shadow-[0_8px_24px_rgba(17,17,17,0.04)]" title="Télécharger le PDF" type="button">
                    <span className="material-symbols-outlined text-[18px]" data-icon="download">
                      download
                    </span>
                  </button>
                </div>
                <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_8px_24px_rgba(17,17,17,0.04)] text-on-surface space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-label-lg text-label-lg">
                        Cabinet Médical Saint-Michel
                      </p>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Dr. Claire Vance · Médecine Générale
                      </p>
                    </div>
                    <span className="font-body-sm text-body-sm text-on-surface-variant">
                      Le 15/10/2024
                    </span>
                  </div>
                  <div className="pt-2 space-y-1.5">
                    <p className="font-body-md text-body-md">
                      Je soussignée, Dr. Claire Vance, certifie que l'état de santé de 
                      <strong className="font-semibold">
                        Mme Léa Moreau
                      </strong>
                       nécessite un repos médical et ne lui permet pas d'assister aux enseignements universitaires ce jour, 
                      <strong className="font-semibold">
                        mardi 15 octobre 2024
                      </strong>
                      .
                    </p>
                  </div>
                  <div className="pt-3 flex justify-end">
                    <span className="font-label-sm text-label-sm text-on-surface-variant italic">
                      Signature & cachet numérique vérifiés
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="mb-6">
              <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="adminComment">
                Commentaire administratif (optionnel)
              </label>
              <textarea className="w-full rounded-xl bg-surface-container-lowest border border-outline-variant/60 p-3.5 text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary transition-all" id="adminComment" placeholder="Ajoutez une note interne ou un motif de refus destiné à l'étudiant..." rows={3}></textarea>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button className="px-6 py-3 rounded-full bg-error-container text-on-error-container font-label-lg text-label-lg hover:bg-error hover:text-on-error transition-all inline-flex items-center gap-2" id="btnReject" type="button">
                <span className="material-symbols-outlined text-[18px]" data-icon="close">
                  close
                </span>
                {"Refuser"}
              </button>
              <button className="px-6 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all inline-flex items-center gap-2 shadow-[0_8px_24px_rgba(17,17,17,0.12)]" id="btnApprove" type="button">
                <span className="material-symbols-outlined text-[18px]" data-icon="check">
                  check
                </span>
                {"Valider le justificatif"}
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
    <div className="fixed bottom-6 right-6 z-50 hidden items-center gap-3 px-5 py-3.5 rounded-full bg-primary text-on-primary shadow-[0_8px_24px_rgba(17,17,17,0.16)] font-label-lg text-label-lg" id="toast">
      <span className="material-symbols-outlined text-tertiary-fixed-dim text-[20px]" data-icon="check_circle">
        check_circle
      </span>
      <span id="toastMessage">
        Justificatif validé avec succès.
      </span>
    </div>
    </div>
  );
}
