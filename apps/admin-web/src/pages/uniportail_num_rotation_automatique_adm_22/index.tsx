/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_num_rotation_automatique_adm_22/code.html — ne pas éditer à la main. */
export default function NumRotationAutomatiqueAdm22Page() {
  return (
    <div className="stitch-page min-h-screen">
    <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-40 bg-surface dark:bg-inverse-surface">
      <div className="flex flex-col items-center gap-8">
        <a className="flex flex-col items-center gap-1 group" href="#" title="UniPortail — Administration">
          <div className="w-11 h-11 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-headline-sm text-headline-sm shadow-sm group-hover:scale-105 transition-all duration-200">
            {"U"}
          </div>
        </a>
        <nav aria-label="Navigation principale" className="flex flex-col items-center gap-3">
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" data-icon="dashboard" href="#" title="Tableau de bord">
            <span className="material-symbols-outlined">
              dashboard
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" data-icon="school" href="#" title="Étudiants">
            <span className="material-symbols-outlined">
              school
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" data-icon="calendar_month" href="#" title="Emploi du temps">
            <span className="material-symbols-outlined">
              calendar_month
            </span>
          </a>
          <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" data-icon="grading" href="#" title="Notes & Examens">
            <span className="material-symbols-outlined">
              grading
            </span>
          </a>
        </nav>
      </div>
      <div className="flex flex-col items-center gap-3">
        <a aria-current="page" className="w-12 h-12 rounded-2xl flex items-center justify-center bg-surface-container-lowest text-primary dark:text-inverse-primary font-bold shadow-[0_8px_24px_rgba(17,17,17,0.06)] transition-all duration-200" data-icon="settings" href="#" title="Paramètres">
          <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
            settings
          </span>
        </a>
        <a className="w-12 h-12 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface dark:hover:text-inverse-on-surface hover:bg-surface-container-low dark:hover:bg-surface-container-high transition-all duration-200" data-icon="logout" href="#" title="Déconnexion">
          <span className="material-symbols-outlined">
            logout
          </span>
        </a>
      </div>
    </aside>
    <nav aria-label="Navigation mobile" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md px-4 py-2 flex items-center justify-around shadow-[0_-4px_20px_rgba(17,17,17,0.06)]">
      <a className="flex flex-col items-center gap-0.5 py-1 px-2 text-on-surface-variant" data-icon="dashboard" href="#">
        <span className="material-symbols-outlined text-[22px]">
          dashboard
        </span>
        <span className="font-label-sm text-label-sm">
          Accueil
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 px-2 text-on-surface-variant" data-icon="school" href="#">
        <span className="material-symbols-outlined text-[22px]">
          school
        </span>
        <span className="font-label-sm text-label-sm">
          Étudiants
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 px-2 text-on-surface-variant" data-icon="calendar_month" href="#">
        <span className="material-symbols-outlined text-[22px]">
          calendar_month
        </span>
        <span className="font-label-sm text-label-sm">
          Emploi
        </span>
      </a>
      <a className="flex flex-col items-center gap-0.5 py-1 px-2 text-primary font-bold" data-icon="settings" href="#">
        <span className="material-symbols-outlined text-[22px]" style={{"fontVariationSettings": "'FILL' 1"}}>
          settings
        </span>
        <span className="font-label-sm text-label-sm">
          Paramètres
        </span>
      </a>
    </nav>
    <div className="md:ml-20 min-h-screen flex flex-col pb-24 md:pb-12">
      <header className="bg-surface dark:bg-inverse-surface sticky top-0 z-30">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto gap-4">
          <div className="flex items-center gap-4 flex-1 max-w-md">
            <span className="font-headline-sm text-headline-sm font-bold tracking-tight text-on-surface dark:text-inverse-on-surface md:hidden">
              UniPortail
            </span>
            <div className="relative flex-1 hidden sm:block">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]" data-icon="search">
                search
              </span>
              <input className="w-full pl-11 pr-4 py-2.5 bg-surface-container-lowest rounded-full text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant border-0 ring-1 ring-outline-variant/40 focus:ring-2 focus:ring-primary transition-all duration-200" id="global-search" placeholder="Rechercher une séquence, un préfixe..." type="text" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden lg:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm">
              <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim"></span>
              {"UniPortail · Administration"}
            </span>
            <button aria-label="Notifications" className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200 relative" data-icon="notifications" type="button">
              <span className="material-symbols-outlined text-[20px]">
                notifications
              </span>
              <span className="w-2 h-2 rounded-full bg-secondary-container absolute top-2.5 right-2.5"></span>
            </button>
            <button aria-label="Aide" className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" data-icon="help_outline" type="button">
              <span className="material-symbols-outlined text-[20px]">
                help_outline
              </span>
            </button>
            <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-surface-container-lowest shadow-sm">
              <img alt="Avatar du Doyen" className="w-full h-full object-cover" data-alt="Portrait éditorial moderne d'un doyen d'université dans un bureau lumineux aux tons neutres blanc cassé et gris clair, éclairage naturel doux, style minimaliste contemporain avec des touches subtiles de noir et d'orange corail." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEnOzZahNS30TZc2dtPJvUqS_TKa2tYuyR6s_66K0uKbfjcktURJ_hptpgwbKRz7JXeHY0XMLvJHcs6JcBN66y_mdFGqteLIoZVGQI9BvgsHvtITvW6mAMfOGwsriuS2CAigDVKurYw0Ry_NC1CR2Y0TYz8AOGSJMmfzxG_nGZw6mGhVArjweQkBYRQfTZ8Nk1cSJc96Yk6B-MtpIQhU2ZilBioUGVM3L6zqd9mIY" />
            </div>
          </div>
        </div>
      </header>
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 pt-4 space-y-8">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[16px]" data-icon="tag">
                tag
              </span>
              {"ADM-22 · Administration système"}
            </div>
            <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {"Numérotation automatique"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              {"Configurez les séquences d'identifiants uniques pour les dossiers étudiants, la facturation et les documents officiels de l'université."}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 shadow-[0_8px_24px_rgba(17,17,17,0.12)]" id="btn-new-sequence" type="button">
              <span className="material-symbols-outlined text-[20px]" data-icon="add">
                add
              </span>
              {"+ Nouvelle séquence"}
            </button>
          </div>
        </section>
        <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5 bg-primary-container text-on-primary rounded-lg p-6 md:p-7 flex flex-col justify-between gap-6 relative overflow-hidden">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="font-label-sm text-label-sm text-on-primary-container uppercase tracking-wider">
                  Séquences actives
                </span>
                <div className="font-headline-md text-headline-md text-on-primary" id="stat-active-count">
                  5 / 5
                </div>
              </div>
              <span className="w-11 h-11 rounded-2xl bg-tertiary-container text-tertiary-fixed-dim flex items-center justify-center">
                <span className="material-symbols-outlined" data-icon="bolt">
                  bolt
                </span>
              </span>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-on-primary/10">
              <span className="font-body-sm text-body-sm text-primary-fixed-dim">
                Génération atomique sans doublon
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm">
                {"Opérationnel"}
              </span>
            </div>
          </div>
          <div className="md:col-span-4 bg-secondary-container text-on-secondary-fixed rounded-lg p-6 md:p-7 flex flex-col justify-between gap-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="font-label-sm text-label-sm text-on-secondary-fixed/80">
                  Prochaine réinitialisation
                </span>
                <div className="font-headline-md text-headline-md text-on-secondary-fixed">
                  01 Janv. 2026
                </div>
              </div>
              <span className="w-11 h-11 rounded-2xl bg-on-secondary-fixed/10 text-on-secondary-fixed flex items-center justify-center">
                <span className="material-symbols-outlined" data-icon="autorenew">
                  autorenew
                </span>
              </span>
            </div>
            <p className="font-body-sm text-body-sm text-on-secondary-fixed/90">
              {"3 séquences configurées en cycle annuel et 1 en cycle mensuel."}
            </p>
          </div>
          <div className="md:col-span-3 bg-surface-container-lowest rounded-lg p-6 md:p-7 flex flex-col justify-between gap-6 shadow-[0_8px_24px_rgba(17,17,17,0.04)]">
            <div className="space-y-1">
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Dernier identifiant
              </span>
              <div className="font-headline-sm text-headline-sm text-on-surface font-mono tracking-tight" id="stat-last-id">
                FAC-2025-00142
              </div>
            </div>
            <div className="flex items-center gap-2 text-on-surface-variant font-body-sm text-body-sm">
              <span className="material-symbols-outlined text-[18px] text-secondary" data-icon="receipt_long">
                receipt_long
              </span>
              <span>
                Numéro de facture · Il y a 4 min
              </span>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-lowest rounded-lg shadow-[0_8px_24px_rgba(17,17,17,0.04)] overflow-hidden">
          <div className="p-6 md:px-8 md:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface-container-lowest">
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Séquences configurées
              </h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Cliquez sur « Configurer / Réinitialiser » pour ajuster le masque ou remettre le compteur à zéro.
              </p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <button className="filter-btn px-4 py-2 rounded-full bg-primary text-on-primary font-label-sm text-label-sm transition-all" data-filter="all" type="button">
                Toutes (5)
              </button>
              <button className="filter-btn px-4 py-2 rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-container font-label-sm text-label-sm transition-all" data-filter="Annuelle" type="button">
                Annuelle
              </button>
              <button className="filter-btn px-4 py-2 rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-container font-label-sm text-label-sm transition-all" data-filter="Mensuelle" type="button">
                Mensuelle
              </button>
              <button className="filter-btn px-4 py-2 rounded-full bg-surface-container-low text-on-surface-variant hover:bg-surface-container font-label-sm text-label-sm transition-all" data-filter="Jamais" type="button">
                Jamais
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low/70 text-on-surface-variant font-label-sm text-label-sm">
                  <th className="py-4 px-6 md:pl-8">
                    Séquence
                  </th>
                  <th className="py-4 px-4">
                    Préfixe
                  </th>
                  <th className="py-4 px-4">
                    Format / Masque
                  </th>
                  <th className="py-4 px-4">
                    Compteur actuel
                  </th>
                  <th className="py-4 px-4">
                    Réinitialisation
                  </th>
                  <th className="py-4 px-4">
                    Aperçu en direct
                  </th>
                  <th className="py-4 px-4">
                    Statut
                  </th>
                  <th className="py-4 px-6 md:pr-8 text-right">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container" id="sequences-tbody"></tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
    <div className="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-primary/40 backdrop-blur-sm" id="sequence-modal">
      <div className="bg-surface-container-lowest rounded-lg w-full max-w-lg p-6 md:p-8 shadow-2xl space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider" id="modal-badge">
              Configuration
            </span>
            <h3 className="font-headline-sm text-headline-sm text-on-surface mt-1" id="modal-title">
              Configurer la séquence
            </h3>
          </div>
          <button className="w-9 h-9 rounded-full bg-surface-container-low flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors" data-icon="close" id="close-modal" type="button">
            <span className="material-symbols-outlined text-[20px]">
              close
            </span>
          </button>
        </div>
        <form className="space-y-4" id="sequence-form">
          <input id="seq-id" type="hidden" />
          <div>
            <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5" htmlFor="seq-name">
              Nom de la séquence
            </label>
            <input className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border-0 ring-1 ring-outline-variant/50 focus:ring-2 focus:ring-primary font-body-md text-body-md text-on-surface" id="seq-name" required type="text" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5" htmlFor="seq-prefix">
                Préfixe
              </label>
              <input className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border-0 ring-1 ring-outline-variant/50 focus:ring-2 focus:ring-primary font-mono text-body-md text-on-surface" id="seq-prefix" required type="text" />
            </div>
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5" htmlFor="seq-counter">
                Compteur actuel
              </label>
              <input className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border-0 ring-1 ring-outline-variant/50 focus:ring-2 focus:ring-primary font-mono text-body-md text-on-surface" id="seq-counter" min="0" required type="number" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5" htmlFor="seq-mask">
                Format / Masque
              </label>
              <input className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border-0 ring-1 ring-outline-variant/50 focus:ring-2 focus:ring-primary font-mono text-body-md text-on-surface" id="seq-mask" required type="text" />
            </div>
            <div>
              <label className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5" htmlFor="seq-reset">
                Réinitialisation
              </label>
              <select className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border-0 ring-1 ring-outline-variant/50 focus:ring-2 focus:ring-primary font-body-md text-body-md text-on-surface" id="seq-reset">
                <option value="Annuelle">
                  Annuelle
                </option>
                <option value="Mensuelle">
                  Mensuelle
                </option>
                <option value="Jamais">
                  Jamais
                </option>
              </select>
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-primary-container text-on-primary flex items-center justify-between">
            <span className="font-label-sm text-label-sm text-primary-fixed-dim">
              Aperçu en direct
            </span>
            <span className="font-mono font-bold text-title-md tracking-wide text-tertiary-fixed-dim" id="modal-live-preview">
              ETU-2025-0001
            </span>
          </div>
          <div className="flex items-center justify-between pt-2 gap-3">
            <button className="px-4 py-2.5 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm hover:opacity-90 transition-opacity" id="btn-reset-counter" type="button">
              {"Réinitialiser à 0"}
            </button>
            <div className="flex items-center gap-2">
              <button className="px-5 py-2.5 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg hover:bg-surface-container transition-colors" id="cancel-modal" type="button">
                {"Annuler"}
              </button>
              <button className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-colors" type="submit">
                {"Enregistrer"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
    </div>
  );
}
