/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_importation_des_notes_avec_erreurs_modale/code.html — ne pas éditer à la main. */
export default function ImportationDesNotesAvecErreursModalePage() {
  return (
    <div className="stitch-page min-h-screen">
    <div aria-hidden="true" className="relative min-h-screen w-full filter blur-[6px] scale-[1.01] pointer-events-none select-none opacity-85">
      <aside className="bg-surface flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40">
        <div className="flex flex-col items-center gap-8">
          <div className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm">
            {"U"}
          </div>
          <nav className="flex flex-col items-center gap-4">
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Tableau de bord">
              <span className="material-symbols-outlined">
                dashboard
              </span>
            </a>
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Étudiants">
              <span className="material-symbols-outlined">
                school
              </span>
            </a>
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Emploi du temps">
              <span className="material-symbols-outlined">
                calendar_month
              </span>
            </a>
            <a className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest text-primary font-bold ambient-shadow transition-all duration-200" href="#" title="Notes & Examens">
              <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
                grading
              </span>
            </a>
          </nav>
        </div>
        <div className="flex flex-col items-center gap-4">
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Paramètres">
            <span className="material-symbols-outlined">
              settings
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Déconnexion">
            <span className="material-symbols-outlined">
              logout
            </span>
          </a>
        </div>
      </aside>
      <div className="pl-20 min-h-screen flex flex-col">
        <header className="bg-surface flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-6">
            <span className="font-headline-sm text-headline-sm text-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="relative w-80">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                search
              </span>
              <input className="w-full pl-11 pr-4 py-2.5 rounded-full bg-surface-container-lowest text-body-md font-body-md text-on-surface-variant border-none ambient-shadow" readOnly type="text" value="Rechercher un étudiant, une matière..." />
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
            <div className="flex items-center gap-3 pl-2">
              <img className="w-10 h-10 rounded-full object-cover" data-alt="Portrait studio professionnel d'un doyen d'université souriant, lumière douce et claire sur fond neutre gris très pâle, style éditorial moderne et épuré avec vêtements académiques contemporains sombres" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAvCfMoGGnQbiPYrc3QVM8tT_mu3kdi0ZyD4bjG_OTEawo3eLaQXEjpM3FiwqmBjzifZzRYgGIIhgmy1zMyEmzszz7sMgLMLU7z7tUIyWIYmjnATGwhMsSrYdrA87JipDV-GJP3-TGFvB7Mc7uBtq7-dij7yRWuUSLAlXbaYlvcx94hv_H68LeJtptN5TGKml7uMVlcjVu3ZJ4w8AWeR-AmAsamFvpFupUWYJ9DiMI" />
              <div className="hidden lg:flex flex-col">
                <span className="font-label-lg text-label-lg text-on-surface">
                  Prof. Marc Delacroix
                </span>
                <span className="font-body-sm text-body-sm text-on-surface-variant">
                  Administration
                </span>
              </div>
            </div>
          </div>
        </header>
        <main className="max-w-7xl w-full mx-auto px-8 py-6 flex-1">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-sm text-label-sm mb-3">
                {"Semestre 5 · Année 2024-2025"}
              </span>
              <h1 className="font-headline-lg text-headline-lg text-on-surface">
                Gestion des notes par classe
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant mt-1">
                L3 Info - Groupe A · Partiel S5
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-5 py-3 rounded-full bg-surface-container-lowest text-on-surface font-label-lg text-label-lg ambient-shadow flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">
                  upload_file
                </span>
                {"Importer (.xlsx)"}
              </button>
              <button className="px-6 py-3 rounded-full bg-primary text-on-primary font-label-lg text-label-lg flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">
                  check_circle
                </span>
                {"Publier les notes"}
              </button>
            </div>
          </div>
          <div className="grid grid-cols-12 gap-6 mb-8">
            <div className="col-span-5 bg-primary text-on-primary rounded-lg p-7 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-label-lg text-label-lg text-primary-fixed-dim">
                  Moyenne générale
                </span>
                <span className="material-symbols-outlined text-tertiary-fixed-dim">
                  trending_up
                </span>
              </div>
              <div className="mt-4">
                <span className="font-headline-lg text-headline-lg">
                  13,74 / 20
                </span>
                <p className="font-body-md text-body-md text-primary-fixed-dim mt-1">
                  30 étudiants évalués sur 5 matières
                </p>
              </div>
            </div>
            <div className="col-span-4 bg-secondary-container text-on-secondary-fixed rounded-lg p-7 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-label-lg text-label-lg">
                  Taux de réussite
                </span>
                <span className="material-symbols-outlined">
                  workspace_premium
                </span>
              </div>
              <div className="mt-4">
                <span className="font-headline-lg text-headline-lg">
                  86,7 %
                </span>
                <p className="font-body-md text-body-md mt-1">
                  26 étudiants au-dessus de 10/20
                </p>
              </div>
            </div>
            <div className="col-span-3 bg-surface-container-lowest rounded-lg p-7 ambient-shadow flex flex-col justify-between">
              <span className="font-label-lg text-label-lg text-on-surface-variant">
                Statut saisie
              </span>
              <div className="mt-4">
                <span className="font-headline-md text-headline-md text-on-surface">
                  148 / 152
                </span>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                  4 lignes en attente
                </p>
              </div>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-lg p-6 ambient-shadow">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Tableau récapitulatif des notes
              </h2>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Mise à jour à l'instant
              </span>
            </div>
            <div className="space-y-3">
              <div className="grid grid-cols-7 gap-4 px-4 py-3 rounded-xl bg-surface-container-low font-label-sm text-label-sm text-on-surface-variant">
                <span className="col-span-2">
                  Étudiant
                </span>
                <span>
                  INF301
                </span>
                <span>
                  INF302
                </span>
                <span>
                  INF303
                </span>
                <span>
                  INF304
                </span>
                <span className="text-right">
                  Moyenne
                </span>
              </div>
              <div className="grid grid-cols-7 gap-4 px-4 py-3.5 rounded-xl bg-surface-container-lowest font-body-md text-body-md text-on-surface">
                <span className="col-span-2 font-medium">
                  Camille Laurent · MAT-20240142
                </span>
                <span>
                  15,5
                </span>
                <span>
                  14,0
                </span>
                <span>
                  16,5
                </span>
                <span>
                  13,0
                </span>
                <span className="text-right font-semibold">
                  14,75
                </span>
              </div>
              <div className="grid grid-cols-7 gap-4 px-4 py-3.5 rounded-xl bg-surface-container-lowest font-body-md text-body-md text-on-surface">
                <span className="col-span-2 font-medium">
                  Lucas Moreau · MAT-20240149
                </span>
                <span>
                  12,0
                </span>
                <span>
                  11,5
                </span>
                <span>
                  14,0
                </span>
                <span>
                  12,5
                </span>
                <span className="text-right font-semibold">
                  12,50
                </span>
              </div>
              <div className="grid grid-cols-7 gap-4 px-4 py-3.5 rounded-xl bg-surface-container-lowest font-body-md text-body-md text-on-surface">
                <span className="col-span-2 font-medium">
                  Inès Benali · MAT-20240154
                </span>
                <span>
                  16,0
                </span>
                <span className="text-error font-semibold">
                  --
                </span>
                <span>
                  15,0
                </span>
                <span>
                  14,5
                </span>
                <span className="text-right font-semibold">
                  15,17
                </span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
    <div className="fixed inset-0 bg-primary/25 backdrop-blur-[2px] z-50 flex items-center justify-center p-6">
      <section aria-labelledby="modal-title" aria-modal="true" className="bg-surface-container-lowest w-full max-w-[680px] rounded-lg modal-shadow overflow-hidden" role="dialog">
        <div className="px-8 pt-7 pb-5">
          <div className="flex items-center justify-between mb-5">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[16px]">
                grading
              </span>
              {"Notes & Examens"}
            </span>
            <button aria-label="Fermer la fenêtre" className="w-9 h-9 rounded-full bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-colors duration-200" type="button">
              <span className="material-symbols-outlined text-[20px]">
                close
              </span>
            </button>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-error-container text-error flex items-center justify-center shrink-0 mt-0.5">
              <span className="material-symbols-outlined text-[26px]" style={{"fontVariationSettings": "'FILL' 1"}}>
                warning
              </span>
            </div>
            <div>
              <h1 className="font-headline-md text-headline-md text-on-surface" id="modal-title">
                {"Importation partielle avec erreurs"}
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1.5">
                {"Le fichier"}
                <span className="font-semibold text-on-surface">
                  notes_L3Info_PartielS5.xlsx
                </span>
                 a été traité pour 
                <span className="font-semibold text-on-surface">
                  L3 Info - Groupe A
                </span>
                 (Partiel S5 · Semestre 5), mais 
                <span className="font-semibold text-error">
                  4 lignes ont été rejetées
                </span>
                {"."}
              </p>
            </div>
          </div>
        </div>
        <div className="px-8 pb-6 space-y-5">
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-surface-container-low rounded-2xl p-4">
              <span className="font-label-sm text-label-sm text-on-surface-variant block">
                Notes importées
              </span>
              <span className="font-headline-md text-headline-md text-on-surface block mt-1">
                148
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant block mt-0.5">
                30 étudiants · 5 matières
              </span>
            </div>
            <div className="bg-error-container/60 rounded-2xl p-4 border border-error/15">
              <span className="font-label-sm text-label-sm text-on-error-container block">
                Lignes rejetées
              </span>
              <span className="font-headline-md text-headline-md text-error block mt-1">
                4
              </span>
              <span className="font-body-sm text-body-sm text-on-error-container block mt-0.5">
                erreurs détectées
              </span>
            </div>
            <div className="bg-surface-container-low rounded-2xl p-4">
              <span className="font-label-sm text-label-sm text-on-surface-variant block">
                Nouvelle moyenne
              </span>
              <span className="font-headline-md text-headline-md text-on-surface block mt-1">
                13,74 / 20
              </span>
              <span className="font-body-sm text-body-sm text-on-surface-variant block mt-0.5">
                provisoire
              </span>
            </div>
          </div>
          <div className="bg-surface rounded-2xl border border-outline-variant/40 p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="font-label-lg text-label-lg text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] text-error">
                  error_outline
                </span>
                {"Détail des erreurs détectées"}
              </span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                4 anomalies
              </span>
            </div>
            <div className="space-y-3.5 font-body-sm text-body-sm text-on-surface">
              <details open className="group space-y-2">
                <summary className="flex items-center justify-between px-2 py-1.5 rounded-lg cursor-pointer hover:bg-surface-container-low transition-colors list-none [&::-webkit-details-marker]:hidden select-none">
                  <span className="font-label-sm text-label-sm text-on-surface-variant font-semibold">
                    Valeurs hors barème
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm font-semibold">
                      2
                    </span>
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant transition-transform duration-200 group-open:rotate-180">
                      expand_more
                    </span>
                  </div>
                </summary>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2.5 bg-surface-container-lowest px-3.5 py-2.5 rounded-xl border border-outline-variant/25">
                    <span className="w-1.5 h-1.5 rounded-full bg-error mt-1.5 shrink-0"></span>
                    <span>
                      Ligne 12 · MAT-20240154 (INF302) : Note hors barème (22,5 / 20)
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 bg-surface-container-lowest px-3.5 py-2.5 rounded-xl border border-outline-variant/25">
                    <span className="w-1.5 h-1.5 rounded-full bg-error mt-1.5 shrink-0"></span>
                    <span>
                      Ligne 28 · MAT-20240210 (INF304) : Valeur négative (-2,0)
                    </span>
                  </li>
                </ul>
              </details>
              <details className="group space-y-2">
                <summary className="flex items-center justify-between px-2 py-1.5 rounded-lg cursor-pointer hover:bg-surface-container-low transition-colors list-none [&::-webkit-details-marker]:hidden select-none">
                  <span className="font-label-sm text-label-sm text-on-surface-variant font-semibold">
                    Format invalide
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm font-semibold">
                      1
                    </span>
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant transition-transform duration-200 group-open:rotate-180">
                      expand_more
                    </span>
                  </div>
                </summary>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2.5 bg-surface-container-lowest px-3.5 py-2.5 rounded-xl border border-outline-variant/25">
                    <span className="w-1.5 h-1.5 rounded-full bg-error mt-1.5 shrink-0"></span>
                    <span>
                      Ligne 19 · MAT-20240178 (INF301) : Format invalide (« ABS_? »)
                    </span>
                  </li>
                </ul>
              </details>
              <details className="group space-y-2">
                <summary className="flex items-center justify-between px-2 py-1.5 rounded-lg cursor-pointer hover:bg-surface-container-low transition-colors list-none [&::-webkit-details-marker]:hidden select-none">
                  <span className="font-label-sm text-label-sm text-on-surface-variant font-semibold">
                    Matricule introuvable
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm font-semibold">
                      1
                    </span>
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant transition-transform duration-200 group-open:rotate-180">
                      expand_more
                    </span>
                  </div>
                </summary>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2.5 bg-surface-container-lowest px-3.5 py-2.5 rounded-xl border border-outline-variant/25">
                    <span className="w-1.5 h-1.5 rounded-full bg-error mt-1.5 shrink-0"></span>
                    <span>
                      Ligne 24 · MAT-20240192 : Matricule étudiant introuvable dans la classe
                    </span>
                  </li>
                </ul>
              </details>
            </div>
          </div>
        </div>
        <div className="px-8 py-5 bg-surface-container-low flex items-center justify-between gap-4">
          <button className="px-5 py-3 rounded-full bg-surface-container-lowest hover:bg-surface-container-high text-on-surface font-label-lg text-label-lg border border-outline-variant/40 flex items-center gap-2 transition-colors duration-200" type="button">
            <span className="material-symbols-outlined text-[18px]">
              download
            </span>
            {"Télécharger le rapport d'erreurs (.csv)"}
          </button>
          <button className="px-6 py-3 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg flex items-center gap-2 transition-colors duration-200" type="button">
            {"Ignorer et voir le tableau"}
          </button>
        </div>
      </section>
    </div>
    </div>
  );
}
