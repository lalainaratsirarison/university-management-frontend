/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_demander_un_document_modale/code.html — ne pas éditer à la main. */
export default function DemanderUnDocumentModalePage() {
  return (
    <div className="stitch-page min-h-screen">
    <div aria-hidden="true" className="relative min-h-screen w-full filter blur-[3px] scale-[1.01] pointer-events-none select-none opacity-85">
      <aside className="bg-surface dark:bg-inverse-surface flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-30">
        <div className="flex flex-col items-center gap-8">
          <div className="w-11 h-11 rounded-2xl bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm">
            {"U"}
          </div>
          <nav className="flex flex-col items-center gap-4">
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant transition-all duration-200" href="#" title="Tableau de bord">
              <span className="material-symbols-outlined">
                dashboard
              </span>
            </a>
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest text-primary font-bold ambient-shadow transition-all duration-200" href="#" title="Étudiants">
              <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
                school
              </span>
            </a>
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant transition-all duration-200" href="#" title="Emploi du temps">
              <span className="material-symbols-outlined">
                calendar_month
              </span>
            </a>
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant transition-all duration-200" href="#" title="Notes & Examens">
              <span className="material-symbols-outlined">
                grading
              </span>
            </a>
          </nav>
        </div>
        <div className="flex flex-col items-center gap-4">
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant transition-all duration-200" href="#" title="Paramètres">
            <span className="material-symbols-outlined">
              settings
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant transition-all duration-200" href="#" title="Déconnexion">
            <span className="material-symbols-outlined">
              logout
            </span>
          </a>
        </div>
      </aside>
      <div className="pl-20 min-h-screen flex flex-col">
        <header className="bg-surface dark:bg-inverse-surface flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-6">
            <span className="font-headline-sm text-headline-sm text-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="flex items-center gap-2 bg-surface-container-lowest px-4 py-2.5 rounded-full w-72 ambient-shadow">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px]">
                search
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                Rechercher un dossier, étudiant...
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant ambient-shadow">
              <span className="material-symbols-outlined text-[20px]">
                notifications
              </span>
            </button>
            <button className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant ambient-shadow">
              <span className="material-symbols-outlined text-[20px]">
                help_outline
              </span>
            </button>
            <img className="w-10 h-10 rounded-full object-cover" data-alt="Portrait professionnel d'une étudiante universitaire souriante, Léa Moreau, avec un éclairage doux et naturel dans un campus moderne minimaliste aux tons clairs et neutres, style éditorial contemporain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBf6XPKEnH40R6Ppp-NhGaCtO1zbJ6lBFXpbPLSNxZMmQk1ZvEOlxgNO13NtnV7eFKIgeQtw3kFQShNV-6btQRm9JNCTzDjGWS3ruElFK4A_Pad_ysS2z4F2q_jGrq8SGl_qTPpA4TLCDzzKd5352Lm-15WStI0mwhWKXa719aWCjkvHJ0X18B8u-pcW9pt5GIqvO66qRDSbqZbVk_hCc7hsr98wpa-zb7w7mtlHPM" />
          </div>
        </header>
        <main className="max-w-7xl w-full mx-auto px-8 py-6 grid grid-cols-12 gap-6">
          <div className="col-span-4 flex flex-col gap-6">
            <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed font-headline-sm text-headline-sm">
                  {"LM"}
                </div>
                <div>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    Léa Moreau
                  </h2>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    ETU-2025-0842 · Licence 3 Informatique
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="px-3 py-1 rounded-full bg-surface-container-low text-on-surface font-label-sm text-label-sm">
                  Inscrite 2024-2025
                </span>
                <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                  Semestre 5
                </span>
              </div>
            </div>
            <div className="bg-secondary-container rounded-lg p-6 text-on-secondary-fixed flex flex-col gap-3">
              <span className="material-symbols-outlined text-[28px]">
                description
              </span>
              <h3 className="font-headline-md text-headline-md text-on-primary">
                Nouvelle demande
              </h3>
              <p className="font-body-md text-body-md text-on-primary opacity-90">
                Obtenez vos attestations et relevés signés numériquement.
              </p>
            </div>
          </div>
          <div className="col-span-8 flex flex-col gap-6">
            <div className="bg-primary text-on-primary rounded-lg p-8 flex items-center justify-between">
              <div>
                <p className="font-label-lg text-label-lg text-tertiary-fixed-dim mb-1">
                  Dossier académique
                </p>
                <h1 className="font-headline-lg text-headline-lg">
                  Documents administratifs de l'étudiant
                </h1>
              </div>
              <button className="px-6 py-3 rounded-full bg-tertiary-fixed-dim text-primary font-label-lg text-label-lg">
                {"+ Demander"}
              </button>
            </div>
            <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow flex flex-col gap-4">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">
                Documents récents
              </h3>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-low">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary">
                      verified
                    </span>
                  </div>
                  <div>
                    <p className="font-title-md text-title-md text-on-surface">
                      Attestation de scolarité 2024-2025
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Délivrée le 14 sept. 2024 · PDF signé
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                  Disponible
                </span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-low">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary">
                      receipt_long
                    </span>
                  </div>
                  <div>
                    <p className="font-title-md text-title-md text-on-surface">
                      Relevé de notes — Semestre 4
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Délivré le 28 juin 2024 · PDF signé
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                  Disponible
                </span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
    <div className="fixed inset-0 bg-primary/45 backdrop-blur-sm z-40 flex items-center justify-center p-6">
      <div aria-labelledby="modal-title" aria-modal="true" className="bg-surface-container-lowest w-full max-w-2xl rounded-lg modal-shadow p-8 relative flex flex-col gap-6 max-h-[942px] overflow-y-auto" role="dialog">
        <button aria-label="Fermer la fenêtre" className="absolute top-6 right-6 w-10 h-10 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface flex items-center justify-center transition-colors duration-200" type="button">
          <span className="material-symbols-outlined text-[20px]">
            close
          </span>
        </button>
        <div className="pr-12">
          <p className="font-label-lg text-label-lg text-secondary mb-1">
            Documents administratifs · Léa Moreau
          </p>
          <h2 className="font-headline-md text-headline-md text-on-surface" id="modal-title">
            Demander un document
          </h2>
        </div>
        <form className="flex flex-col gap-5" id="document-request-form">
          <div className="flex flex-col gap-2.5">
            <label className="font-label-lg text-label-lg text-on-surface">
              Type de document
            </label>
            <div className="grid grid-cols-2 gap-2.5" id="doc-type-group">
              <button className="doc-pill active flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-primary text-on-primary font-label-lg text-label-lg text-left transition-all duration-200" data-doc="Attestation de scolarité" type="button">
                <span className="material-symbols-outlined text-[18px] text-tertiary-fixed-dim">
                  school
                </span>
                <span>
                  Attestation de scolarité
                </span>
              </button>
              <button className="doc-pill flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-surface-container-low hover:bg-surface-container-high text-on-surface font-body-md text-body-md text-left transition-all duration-200" data-doc="Relevé de notes officiel" type="button">
                <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                  grading
                </span>
                <span>
                  Relevé de notes officiel
                </span>
              </button>
              <button className="doc-pill flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-surface-container-low hover:bg-surface-container-high text-on-surface font-body-md text-body-md text-left transition-all duration-200" data-doc="Certificat de réussite" type="button">
                <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                  workspace_premium
                </span>
                <span>
                  Certificat de réussite
                </span>
              </button>
              <button className="doc-pill flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-surface-container-low hover:bg-surface-container-high text-on-surface font-body-md text-body-md text-left transition-all duration-200" data-doc="Convention de stage" type="button">
                <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                  work_outline
                </span>
                <span>
                  Convention de stage
                </span>
              </button>
              <button className="doc-pill flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-surface-container-low hover:bg-surface-container-high text-on-surface font-body-md text-body-md text-left transition-all duration-200" data-doc="Attestation de bourse / CROUS" type="button">
                <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                  account_balance
                </span>
                <span>
                  Attestation de bourse / CROUS
                </span>
              </button>
              <button className="doc-pill flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-surface-container-low hover:bg-surface-container-high text-on-surface font-body-md text-body-md text-left transition-all duration-200" data-doc="Autre document" type="button">
                <span className="material-symbols-outlined text-[18px] text-on-surface-variant">
                  note_add
                </span>
                <span>
                  Autre document
                </span>
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-label-lg text-label-lg text-on-surface" htmlFor="academic-year">
              Année universitaire / Semestre concerné
            </label>
            <div className="relative">
              <select className="w-full appearance-none bg-surface-container-lowest border border-outline-variant/60 rounded-2xl px-4 py-3 pr-10 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" id="academic-year">
                <option selected value="2024-2025-s5">
                  2024-2025 — Semestre 5 (En cours)
                </option>
                <option value="2023-2024-s4">
                  2023-2024 — Semestre 4
                </option>
                <option value="2023-2024-s3">
                  2023-2024 — Semestre 3
                </option>
                <option value="2022-2023-all">
                  2022-2023 — Année complète
                </option>
              </select>
              <span className="material-symbols-outlined pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant">
                expand_more
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-label-lg text-label-lg text-on-surface" htmlFor="request-reason">
              Motif de la demande
            </label>
            <input className="w-full bg-surface-container-lowest border border-outline-variant/60 rounded-2xl px-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" id="request-reason" placeholder="Ex. : Dossier de candidature stage de fin d'études" type="text" value="Dossier de candidature stage de fin d'études" />
            <textarea className="w-full bg-surface-container-lowest border border-outline-variant/60 rounded-2xl px-4 py-2.5 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none" id="request-comment" placeholder="Commentaire optionnel (précisions pour la scolarité...)" rows={2}></textarea>
          </div>
          <div className="flex flex-col gap-2.5">
            <label className="font-label-lg text-label-lg text-on-surface">
              Format & Remise
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="format-option cursor-pointer flex items-start gap-3 p-3.5 rounded-2xl border-2 border-primary bg-surface-container-low transition-all">
                <input checked className="mt-0.5 text-primary focus:ring-primary border-outline" name="delivery_format" type="radio" value="pdf" />
                <div className="flex flex-col">
                  <span className="font-label-lg text-label-lg text-on-surface">
                    PDF signé numériquement
                  </span>
                  <span className="font-body-sm text-body-sm text-secondary font-medium">
                    Immédiat
                  </span>
                </div>
              </label>
              <label className="format-option cursor-pointer flex items-start gap-3 p-3.5 rounded-2xl border border-outline-variant/60 bg-surface-container-lowest hover:bg-surface-container-low transition-all">
                <input className="mt-0.5 text-primary focus:ring-primary border-outline" name="delivery_format" type="radio" value="paper" />
                <div className="flex flex-col">
                  <span className="font-label-lg text-label-lg text-on-surface">
                    Version papier signée
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">
                    Retrait Scolarité
                  </span>
                </div>
              </label>
            </div>
          </div>
          <label className="flex items-center gap-3 cursor-pointer select-none pt-1">
            <input checked className="w-5 h-5 rounded-md text-primary focus:ring-primary border-outline" type="checkbox" />
            <span className="font-body-md text-body-md text-on-surface">
              Recevoir une notification par email dès que le document est disponible
            </span>
          </label>
          <div className="flex items-center justify-end gap-3 pt-4">
            <button className="px-6 py-3 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-label-lg text-label-lg transition-colors duration-200" type="button">
              {"Annuler"}
            </button>
            <button className="px-6 py-3 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg transition-colors duration-200" type="submit">
              {"Envoyer la demande"}
            </button>
          </div>
        </form>
      </div>
    </div>
    </div>
  );
}
