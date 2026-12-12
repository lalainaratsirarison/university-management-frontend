/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_d_poser_un_justificatif_modale/code.html — ne pas éditer à la main. */
export default function DPoserUnJustificatifModalePage() {
  return (
    <div className="stitch-page min-h-screen">
    <div aria-hidden="true" className="relative min-h-screen w-full flex bg-surface select-none pointer-events-none">
      <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-10 bg-surface">
        <div className="flex flex-col items-center gap-8">
          <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm">
            {"U"}
          </div>
          <nav className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant">
              <span className="material-symbols-outlined">
                dashboard
              </span>
            </div>
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-primary bg-surface-container-lowest ambient-shadow font-bold">
              <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
                school
              </span>
            </div>
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant">
              <span className="material-symbols-outlined">
                calendar_month
              </span>
            </div>
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant">
              <span className="material-symbols-outlined">
                grading
              </span>
            </div>
          </nav>
        </div>
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant">
            <span className="material-symbols-outlined">
              settings
            </span>
          </div>
          <div className="w-12 h-12 rounded-full flex items-center justify-center text-on-surface-variant">
            <span className="material-symbols-outlined">
              logout
            </span>
          </div>
        </div>
      </aside>
      <div className="flex-1 md:pl-20 flex flex-col min-h-screen">
        <header className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <span className="font-headline-sm text-headline-sm text-on-surface">
              UniPortail
            </span>
            <span className="px-3 py-1 rounded-full bg-surface-container text-on-surface-variant font-label-sm text-label-sm">
              ETU-06
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant">
              <span className="material-symbols-outlined">
                notifications
              </span>
            </div>
            <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-label-lg text-label-lg">
              {"CD"}
            </div>
          </div>
        </header>
        <main className="flex-1 max-w-7xl w-full mx-auto px-8 py-6 grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            <div className="bg-primary-container text-on-primary rounded-lg p-6 flex flex-col gap-4">
              <span className="font-label-sm text-label-sm text-tertiary-fixed-dim">
                Taux de présence
              </span>
              <span className="font-headline-lg text-headline-lg">
                94,5 %
              </span>
              <p className="font-body-md text-body-md text-on-primary-container">
                Semestre 2 • Licence 3 Informatique
              </p>
            </div>
            <div className="bg-secondary-container text-on-secondary-container rounded-lg p-6 flex flex-col gap-3">
              <span className="font-headline-md text-headline-md text-on-secondary">
                1 absence à justifier
              </span>
              <p className="font-body-md text-body-md text-on-secondary">
                Architecture des Systèmes (TD) — 14 Mars
              </p>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
            <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow">
              <h2 className="font-headline-md text-headline-md text-on-surface mb-4">
                Mon assiduité & Justificatifs
              </h2>
              <div className="space-y-4">
                <div className="p-4 rounded-DEFAULT bg-surface-container-low flex items-center justify-between">
                  <div>
                    <p className="font-title-md text-title-md text-on-surface">
                      Architecture des Systèmes (TD)
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Ven. 14 Mars 2025 • 14h00–16h00
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label-sm text-label-sm">
                    En attente
                  </span>
                </div>
                <div className="p-4 rounded-DEFAULT bg-surface-container-low flex items-center justify-between">
                  <div>
                    <p className="font-title-md text-title-md text-on-surface">
                      Algorithmique Avancée (CM)
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      Lun. 03 Mars 2025 • 09h00–11h00
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
                    Validé
                  </span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
    <div className="fixed inset-0 z-50 bg-on-surface/40 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div aria-labelledby="modal-title" aria-modal="true" className="bg-surface-container-lowest w-full max-w-2xl rounded-lg modal-shadow p-6 sm:p-8 my-auto flex flex-col gap-6" role="dialog">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="font-headline-md text-headline-md text-on-surface" id="modal-title">
              {"Déposer un justificatif d'absence"}
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant">
              {"Espace Étudiant • Camille Dupont (N° 22401842)"}
            </p>
          </div>
          <button aria-label="Fermer la modale" className="w-10 h-10 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-colors duration-200 shrink-0" id="close-modal-btn" type="button">
            <span className="material-symbols-outlined">
              close
            </span>
          </button>
        </div>
        <div className="flex items-start gap-3 p-4 rounded-DEFAULT bg-tertiary-fixed/40 text-on-tertiary-fixed">
          <span className="material-symbols-outlined text-on-tertiary-container shrink-0 mt-0.5">
            schedule
          </span>
          <p className="font-body-sm text-body-sm text-on-tertiary-fixed-variant">
            {"Délai réglementaire : tout justificatif doit être déposé sous 48 heures ouvrées après l'absence."}
          </p>
        </div>
        <form className="flex flex-col gap-5" id="justificatif-form">
          <div className="flex flex-col gap-2">
            <label className="font-label-lg text-label-lg text-on-surface" htmlFor="seance-select">
              {"1. Séance ou période concernée"}
            </label>
            <div className="relative">
              <select className="w-full rounded-DEFAULT bg-surface-container-lowest border border-outline-variant/60 px-4 py-3 pr-10 font-body-md text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary appearance-none transition-colors" id="seance-select" name="seance">
                <option selected value="2025-03-14-arch">
                  Ven. 14 Mars 2025 • 14h00–16h00 — Architecture des Systèmes (TD)
                </option>
                <option value="2025-03-14-bdd">
                  Ven. 14 Mars 2025 • 10h00–12h00 — Bases de Données (TP)
                </option>
                <option value="2025-03-13-res">
                  Jeu. 13 Mars 2025 • 08h30–10h30 — Réseaux & Protocoles (CM)
                </option>
              </select>
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">
                expand_more
              </span>
            </div>
            <label className="inline-flex items-center gap-3 mt-1 cursor-pointer select-none">
              <input className="w-4 h-4 rounded-sm border-outline text-primary focus:ring-primary" id="multi-seances" type="checkbox" />
              <span className="font-body-md text-body-md text-on-surface-variant">
                Ce justificatif couvre plusieurs séances / une période
              </span>
            </label>
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-label-lg text-label-lg text-on-surface" htmlFor="motif-select">
              {"2. Motif de l'absence"}
            </label>
            <div className="relative">
              <select className="w-full rounded-DEFAULT bg-surface-container-lowest border border-outline-variant/60 px-4 py-3 pr-10 font-body-md text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary appearance-none transition-colors" id="motif-select" name="motif">
                <option selected value="medical">
                  Certificat médical
                </option>
                <option value="convocation">
                  Convocation administrative
                </option>
                <option value="familial">
                  Événement familial
                </option>
                <option value="force_majeure">
                  Force majeure
                </option>
                <option value="autre">
                  Autre
                </option>
              </select>
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">
                expand_more
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <label className="font-label-lg text-label-lg text-on-surface">
              {"3. Pièce justificative"}
            </label>
            <label className="flex flex-col items-center justify-center gap-2 p-6 rounded-DEFAULT border-2 border-dashed border-outline-variant bg-surface-container-low/60 hover:bg-surface-container-low hover:border-secondary-container cursor-pointer transition-all text-center" htmlFor="file-upload">
              <div className="w-12 h-12 rounded-full bg-surface-container-lowest ambient-shadow flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined">
                  cloud_upload
                </span>
              </div>
              <p className="font-label-lg text-label-lg text-on-surface">
                {"Glissez votre fichier ici ou"}
                <span className="text-secondary underline underline-offset-2">
                  parcourir
                </span>
              </p>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                {"PDF, JPG, PNG (max. 5 Mo)"}
              </p>
              <input accept=".pdf,.jpg,.jpeg,.png" className="sr-only" id="file-upload" type="file" />
            </label>
            <div className="flex items-center justify-between gap-3 p-3.5 rounded-DEFAULT bg-surface-container-low" id="file-preview">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined">
                    picture_as_pdf
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="font-label-lg text-label-lg text-on-surface truncate" id="file-name">
                    Certificat_medical_1403.pdf (1,2 Mo)
                  </p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Prêt pour l'envoi
                  </p>
                </div>
              </div>
              <button aria-label="Supprimer le fichier" className="w-8 h-8 rounded-full hover:bg-error-container text-on-surface-variant hover:text-on-error-container flex items-center justify-center transition-colors shrink-0" id="remove-file-btn" type="button">
                <span className="material-symbols-outlined">
                  delete
                </span>
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-label-lg text-label-lg text-on-surface" htmlFor="commentaire">
              {"4. Commentaire"}
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                (optionnel)
              </span>
            </label>
            <textarea className="w-full rounded-DEFAULT bg-surface-container-lowest border border-outline-variant/60 px-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary resize-none transition-colors" id="commentaire" name="commentaire" placeholder="Ajoutez une précision pour le secrétariat pédagogique..." rows={3}></textarea>
          </div>
          <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-3 pt-2">
            <button className="w-full sm:w-auto px-6 py-3 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg text-label-lg transition-colors" id="cancel-btn" type="button">
              {"Annuler"}
            </button>
            <button className="w-full sm:w-auto px-6 py-3 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg transition-colors flex items-center justify-center gap-2" type="submit">
              <span>
                Envoyer le justificatif
              </span>
              <span className="material-symbols-outlined">
                send
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
    </div>
  );
}
