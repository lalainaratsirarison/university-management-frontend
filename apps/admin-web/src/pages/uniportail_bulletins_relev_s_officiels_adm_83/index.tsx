/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_bulletins_relev_s_officiels_adm_83/code.html — ne pas éditer à la main. */
export default function BulletinsRelevSOfficielsAdm83Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-2">
        <div className="w-11 h-11 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm">
          {"U"}
        </div>
      </div>
      <nav aria-label="Navigation principale" className="flex flex-col items-center gap-4 w-full px-2">
        <a className="flex flex-col items-center justify-center w-12 h-12 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Tableau de bord">
          <span className="material-symbols-outlined">
            dashboard
          </span>
        </a>
        <a className="flex flex-col items-center justify-center w-12 h-12 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Étudiants">
          <span className="material-symbols-outlined">
            school
          </span>
        </a>
        <a className="flex flex-col items-center justify-center w-12 h-12 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Emploi du temps">
          <span className="material-symbols-outlined">
            calendar_month
          </span>
        </a>
        <a aria-current="page" className="flex flex-col items-center justify-center w-12 h-12 rounded-full bg-surface-container-lowest text-primary dark:text-inverse-primary font-bold shadow-[0_8px_24px_rgba(17,17,17,0.06)] transition-all duration-200" href="#" title="Notes & Examens">
          <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
            grading
          </span>
        </a>
      </nav>
      <div className="flex flex-col items-center gap-3 w-full px-2">
        <a className="flex items-center justify-center w-11 h-11 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Paramètres">
          <span className="material-symbols-outlined">
            settings
          </span>
        </a>
        <a className="flex items-center justify-center w-11 h-11 rounded-full text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest shadow-[0_-8px_24px_rgba(17,17,17,0.06)] flex justify-around items-center py-2 px-3">
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-full text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Tableau de bord
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-full text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-1 py-1 px-3 rounded-full text-on-surface-variant" href="#">
        <span className="material-symbols-outlined text-[22px]">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi du temps
        </span>
      </a>
      <a aria-current="page" className="flex flex-col items-center gap-1 py-1 px-3 rounded-full text-primary font-bold" href="#">
        <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
          grading
        </span>
        <span className="font-label-sm text-label-sm">
          Notes & Examens
        </span>
      </a>
    </nav>
    <div className="md:pl-20 min-h-screen flex flex-col">
      <header className="w-full bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-6 flex-1">
            <div className="flex items-center gap-2">
              <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
                UniPortail
              </span>
              <span className="hidden sm:inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
                Administration
              </span>
            </div>
            <div className="hidden sm:flex items-center bg-surface-container-lowest rounded-full px-4 py-2 w-full max-w-xs shadow-[0_4px_16px_rgba(17,17,17,0.03)] focus-within:ring-2 focus-within:ring-primary transition-all duration-200">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px] mr-2">
                search
              </span>
              <input className="bg-transparent border-none focus:ring-0 p-0 w-full font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant" id="globalSearch" placeholder="Rechercher un étudiant, une UE..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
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
            <div className="flex items-center gap-3 pl-2">
              <img alt="Avatar du Doyen" className="w-10 h-10 rounded-full object-cover bg-surface-container" data-alt="Portrait éditorial moderne d'un doyen d'université souriant dans un bureau lumineux aux tons clairs, vêtu d'une veste sobre et élégante, lumière naturelle douce, esthétique minimaliste et chaleureuse avec arrière-plan neutre gris perle et blanc." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJpax8AMLycM7M0LKhDA5_xw33H23-gEL0S6skUrOmi9hoQUR3EPXk95fCbUna40yl7aZpzLL-svjc2HgT42a7pkop2wa_XTcUlGrxaCFDFDHUkKqvTqGTHgdjkB8_XG2uJ2pXqwFldWA85vUEDXypmIOdglkS6h0Y8V2Yg6QQZhlEuKrFdk4HPdjPkIx06ckNpOC-jwpVp4-1JMS6btIMGcXyzTHv4V-OxINNWFI" />
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 pb-24 md:pb-12">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
              <span className="w-2 h-2 rounded-full bg-secondary"></span>
              <span>
                ADM-83 · Évaluations & notes
              </span>
            </div>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-on-surface">
              {"Bulletins & relevés officiels"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              {"Générez, signez numériquement et diffusez les relevés de notes officiels de la session 2024-2025 auprès des étudiants."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-primary-container text-on-primary font-label-lg text-label-lg hover:opacity-90 transition-all duration-200 shadow-[0_8px_24px_rgba(17,17,17,0.12)]" id="bulkGenerateBtn" type="button">
              <span className="material-symbols-outlined text-[20px] text-tertiary-fixed-dim">
                send
              </span>
              <span>
                Générer & diffuser la promotion
              </span>
            </button>
          </div>
        </section>
        <section aria-label="Indicateurs clés" className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-primary-container text-on-primary rounded-lg p-6 flex flex-col justify-between gap-4 shadow-[0_8px_24px_rgba(17,17,17,0.08)]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-primary-container">
                Bulletins générés
              </span>
              <span className="w-10 h-10 rounded-full bg-on-primary-fixed-variant/40 flex items-center justify-center text-tertiary-fixed-dim">
                <span className="material-symbols-outlined">
                  description
                </span>
              </span>
            </div>
            <div>
              <div className="font-headline-md text-headline-md text-on-primary">
                1 420 / 1 480
              </div>
              <div className="mt-3 w-full h-2 rounded-full bg-on-primary-fixed-variant/40 overflow-hidden">
                <div className="h-full bg-tertiary-fixed-dim rounded-full" style={{"width": "96%"}}></div>
              </div>
              <p className="font-body-sm text-body-sm text-on-primary-container mt-2">
                60 dossiers en attente de validation du jury
              </p>
            </div>
          </div>
          <div className="bg-secondary-container text-on-secondary-fixed rounded-lg p-6 flex flex-col justify-between gap-4 shadow-[0_8px_24px_rgba(17,17,17,0.06)]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-secondary-fixed">
                Envois notifiés par e-mail
              </span>
              <span className="w-10 h-10 rounded-full bg-surface-container-lowest/30 flex items-center justify-center text-on-secondary-fixed">
                <span className="material-symbols-outlined">
                  mark_email_read
                </span>
              </span>
            </div>
            <div>
              <div className="font-headline-md text-headline-md text-on-secondary-fixed">
                96 %
              </div>
              <p className="font-body-sm text-body-sm text-on-secondary-fixed-variant mt-2">
                1 363 accusés de réception confirmés
              </p>
            </div>
          </div>
          <div className="bg-surface-container-lowest text-on-surface rounded-lg p-6 flex flex-col justify-between gap-4 shadow-[0_8px_24px_rgba(17,17,17,0.04)]">
            <div className="flex items-center justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Signatures numériques
              </span>
              <span className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed">
                <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
                  verified_user
                </span>
              </span>
            </div>
            <div>
              <div className="font-headline-sm text-headline-sm text-on-surface">
                Actives · Certificat 2024-2025
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                Horodatage eIDAS conforme · Clé RSA-4096
              </p>
            </div>
          </div>
        </section>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="bg-surface-container-lowest rounded-lg p-6 shadow-[0_8px_24px_rgba(17,17,17,0.04)]">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-title-md text-title-md text-on-surface">
                  Filtres de promotion
                </h2>
                <button className="font-label-sm text-label-sm text-secondary hover:underline" id="resetFiltersBtn" type="button">
                  Réinitialiser
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5" htmlFor="filterFormation">
                    Formation
                  </label>
                  <select className="w-full rounded-DEFAULT bg-surface-container-low border-none font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary py-2.5 px-3" id="filterFormation">
                    <option value="all">
                      Toutes
                    </option>
                    <option value="Licence Informatique">
                      Licence Informatique
                    </option>
                    <option value="Master Data Science">
                      Master Data Science
                    </option>
                    <option value="Licence Économie">
                      Licence Économie
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5" htmlFor="filterNiveau">
                    Niveau
                  </label>
                  <select className="w-full rounded-DEFAULT bg-surface-container-low border-none font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary py-2.5 px-3" id="filterNiveau">
                    <option value="all">
                      Tous
                    </option>
                    <option value="L3">
                      L3
                    </option>
                    <option value="M1">
                      M1
                    </option>
                    <option value="M2">
                      M2
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5" htmlFor="filterSemestre">
                    Semestre
                  </label>
                  <select className="w-full rounded-DEFAULT bg-surface-container-low border-none font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary py-2.5 px-3" id="filterSemestre">
                    <option value="all">
                      Tous
                    </option>
                    <option value="S5">
                      Semestre 5
                    </option>
                    <option value="S6">
                      Semestre 6
                    </option>
                    <option value="S1">
                      Semestre 1
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5" htmlFor="filterStatut">
                    Statut d'envoi
                  </label>
                  <select className="w-full rounded-DEFAULT bg-surface-container-low border-none font-body-md text-body-md text-on-surface focus:ring-2 focus:ring-primary py-2.5 px-3" id="filterStatut">
                    <option value="all">
                      Tous
                    </option>
                    <option value="Envoyé">
                      Envoyé
                    </option>
                    <option value="Généré">
                      Généré
                    </option>
                    <option value="En attente">
                      En attente
                    </option>
                  </select>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-lg p-6 shadow-[0_8px_24px_rgba(17,17,17,0.04)]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="font-title-md text-title-md text-on-surface">
                    Étudiants & relevés
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant" id="studentCountLabel">
                    5 dossiers affichés · Cliquez sur un étudiant pour prévisualiser
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-3" id="studentList"></div>
            </div>
          </div>
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="bg-surface-container-low rounded-lg p-4 md:p-5">
              <div className="flex items-center justify-between mb-4 px-1">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary text-[20px]">
                    picture_as_pdf
                  </span>
                  <span className="font-label-lg text-label-lg text-on-surface">
                    Aperçu officiel PDF
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button className="w-9 h-9 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface hover:bg-primary hover:text-on-primary transition-all duration-200 shadow-[0_4px_12px_rgba(17,17,17,0.04)]" id="previewDownloadBtn" title="Télécharger le PDF" type="button">
                    <span className="material-symbols-outlined text-[18px]">
                      download
                    </span>
                  </button>
                  <button className="w-9 h-9 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface hover:bg-primary hover:text-on-primary transition-all duration-200 shadow-[0_4px_12px_rgba(17,17,17,0.04)]" id="previewPrintBtn" title="Imprimer" type="button">
                    <span className="material-symbols-outlined text-[18px]">
                      print
                    </span>
                  </button>
                </div>
              </div>
              <div className="bg-surface-container-lowest rounded-DEFAULT p-6 shadow-[0_12px_32px_rgba(17,17,17,0.08)] flex flex-col gap-5">
                <div className="flex items-start justify-between gap-4 pb-4 bg-surface-container-low/60 -mx-6 -mt-6 p-6 rounded-t-DEFAULT">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm">
                      U
                    </div>
                    <div>
                      <div className="font-label-lg text-label-lg text-on-surface">
                        Université UniPortail
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant">
                        Direction des Études & Scolarité
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-2.5 py-1 rounded-full bg-primary-container text-on-primary font-label-sm text-label-sm">
                      RELEVÉ OFFICIEL
                    </span>
                    <div className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      Année 2024-2025
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 bg-surface-container-low rounded-DEFAULT p-4">
                  <div>
                    <div className="font-label-sm text-label-sm text-on-surface-variant">
                      Étudiant(e)
                    </div>
                    <div className="font-title-md text-title-md text-on-surface" id="pdfStudentName">
                      Camille Laurent
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant" id="pdfStudentId">
                      N° 20240891
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-label-sm text-label-sm text-on-surface-variant">
                      Formation
                    </div>
                    <div className="font-label-lg text-label-lg text-on-surface" id="pdfStudentProgram">
                      Licence Informatique
                    </div>
                    <div className="font-body-sm text-body-sm text-on-surface-variant" id="pdfStudentSemester">
                      L3 · Semestre 5
                    </div>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="text-on-surface-variant font-label-sm text-label-sm">
                        <th className="pb-2.5">
                          UE / Matière
                        </th>
                        <th className="pb-2.5 text-right">
                          Note
                        </th>
                        <th className="pb-2.5 text-right">
                          ECTS
                        </th>
                        <th className="pb-2.5 text-right">
                          Résultat
                        </th>
                      </tr>
                    </thead>
                    <tbody className="font-body-sm text-body-sm divide-y divide-surface-container" id="pdfGradesBody"></tbody>
                  </table>
                </div>
                <div className="flex items-center justify-between bg-primary-container text-on-primary rounded-DEFAULT p-4">
                  <div>
                    <div className="font-label-sm text-label-sm text-on-primary-container">
                      Moyenne générale
                    </div>
                    <div className="font-headline-sm text-headline-sm text-on-primary" id="pdfAverage">
                      15,85 / 20
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm" id="pdfMention">
                      Mention Bien
                    </span>
                    <div className="font-body-sm text-body-sm text-on-primary-container mt-1" id="pdfTotalEcts">
                      30 / 30 ECTS acquis
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed">
                      <span className="material-symbols-outlined text-[20px]" style={{"fontVariationSettings": "'FILL' 1"}}>
                        verified
                      </span>
                    </div>
                    <div>
                      <div className="font-label-sm text-label-sm text-on-surface">
                        Cachet numérique vérifié
                      </div>
                      <div className="font-body-sm text-body-sm text-on-surface-variant">
                        SHA-256 · Certificat 2024-2025
                      </div>
                    </div>
                  </div>
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Signé par le Doyen
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
    <div className="fixed bottom-20 md:bottom-8 right-4 md:right-8 z-50 hidden items-center gap-3 px-5 py-3.5 rounded-full bg-primary-container text-on-primary shadow-[0_12px_32px_rgba(17,17,17,0.18)] font-label-lg text-label-lg" id="toast">
      <span className="material-symbols-outlined text-tertiary-fixed-dim text-[20px]">
        check_circle
      </span>
      <span id="toastMessage">
        Action effectuée
      </span>
    </div>
    </div>
  );
}
