/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_paiement_des_frais_modale/code.html — ne pas éditer à la main. */
export default function PaiementDesFraisModalePage() {
  return (
    <div className="stitch-page min-h-screen">
    <div aria-hidden="true" className="min-h-screen flex bg-surface">
      <aside className="hidden md:flex flex-col items-center justify-between py-8 w-20 h-screen fixed left-0 top-0 z-10 bg-surface dark:bg-inverse-surface">
        <div className="flex flex-col items-center gap-space-lg">
          <div className="w-11 h-11 rounded-2xl bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm">
            {"U"}
          </div>
          <nav className="flex flex-col items-center gap-space-md mt-4">
            <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Tableau de bord">
              <span className="material-symbols-outlined">
                dashboard
              </span>
            </a>
            <a className="w-11 h-11 rounded-2xl flex items-center justify-center bg-surface-container-lowest text-primary dark:text-inverse-primary font-bold shadow-sm transition-all duration-200" href="#" title="Étudiants">
              <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
                school
              </span>
            </a>
            <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Emploi du temps">
              <span className="material-symbols-outlined">
                calendar_month
              </span>
            </a>
            <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Notes & Examens">
              <span className="material-symbols-outlined">
                grading
              </span>
            </a>
          </nav>
        </div>
        <div className="flex flex-col items-center gap-space-md">
          <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Paramètres">
            <span className="material-symbols-outlined">
              settings
            </span>
          </a>
          <a className="w-11 h-11 rounded-2xl flex items-center justify-center text-on-surface-variant dark:text-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-all duration-200" href="#" title="Déconnexion">
            <span className="material-symbols-outlined">
              logout
            </span>
          </a>
        </div>
      </aside>
      <div className="flex-1 md:pl-20 flex flex-col min-h-screen">
        <header className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto bg-surface dark:bg-inverse-surface">
          <div className="flex items-center gap-space-lg">
            <span className="font-headline-sm text-headline-sm text-on-surface dark:text-inverse-on-surface font-bold tracking-tight">
              UniPortail
            </span>
            <div className="hidden sm:flex items-center gap-2 bg-surface-container-lowest px-4 py-2 rounded-full w-72">
              <span className="material-symbols-outlined text-on-surface-variant text-body-lg">
                search
              </span>
              <span className="font-body-md text-body-md text-on-surface-variant">
                Rechercher un étudiant...
              </span>
            </div>
          </div>
          <div className="flex items-center gap-space-md">
            <button className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant">
              <span className="material-symbols-outlined">
                notifications
              </span>
            </button>
            <button className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface-variant">
              <span className="material-symbols-outlined">
                help_outline
              </span>
            </button>
            <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-label-lg text-label-lg">
              {"AD"}
            </div>
          </div>
        </header>
        <main className="max-w-7xl w-full mx-auto px-8 py-6 grid grid-cols-12 gap-gutter">
          <div className="col-span-12 flex items-end justify-between mb-2">
            <div>
              <p className="font-label-sm text-label-sm text-on-surface-variant">
                Administration · 2024–2025
              </p>
              <h1 className="font-headline-lg text-headline-lg text-on-surface">
                Étudiants & Inscriptions
              </h1>
            </div>
            <div className="bg-primary text-on-primary px-6 py-3 rounded-full font-label-lg text-label-lg">
              {"+ Nouvel étudiant"}
            </div>
          </div>
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-gutter">
            <div className="bg-primary text-on-primary rounded-3xl p-6 flex flex-col justify-between h-48">
              <span className="font-label-sm text-label-sm text-tertiary-fixed">
                Inscriptions validées
              </span>
              <p className="font-headline-lg text-headline-lg">
                2 840
              </p>
              <span className="font-body-sm text-body-sm text-on-primary-container">
                +12 % par rapport à 2023
              </span>
            </div>
            <div className="bg-secondary-container text-on-secondary-container rounded-3xl p-6 flex flex-col justify-between h-40">
              <span className="font-label-lg text-label-lg">
                Paiements en attente
              </span>
              <p className="font-headline-md text-headline-md text-on-primary">
                142 dossiers
              </p>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-3xl p-6 flex flex-col gap-space-md">
            <div className="flex items-center justify-between">
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Dossiers récents
              </h2>
              <span className="font-label-sm text-label-sm text-on-surface-variant">
                Septembre 2024
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-low">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center font-label-lg text-label-lg">
                    CB
                  </div>
                  <div>
                    <p className="font-title-md text-title-md text-on-surface">
                      Camille Bernard
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      L3 Sciences & Technologies · #ETU-2024-142
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
                  450,00 € dû
                </span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-surface-container-low">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-surface-container-highest text-on-surface flex items-center justify-center font-label-lg text-label-lg">
                    ML
                  </div>
                  <div>
                    <p className="font-title-md text-title-md text-on-surface">
                      Marc Lefèvre
                    </p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">
                      M1 Droit des Affaires · #ETU-2024-089
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-surface-container-highest text-on-surface-variant font-label-sm text-label-sm">
                  Réglé
                </span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-on-background/45 backdrop-blur-md">
      <div aria-labelledby="modal-title" aria-modal="true" className="w-full max-w-xl bg-surface-container-lowest rounded-3xl shadow-2xl overflow-hidden flex flex-col" role="dialog">
        <div className="px-6 sm:px-8 pt-6 sm:pt-8 pb-5 flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined">
                payments
              </span>
            </div>
            <div>
              <h2 className="font-headline-sm text-headline-sm text-on-surface" id="modal-title">
                Paiement des frais universitaires
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-0.5">
                Enregistrer ou régler un paiement étudiant
              </p>
            </div>
          </div>
          <button aria-label="Fermer" className="w-10 h-10 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-colors duration-200 shrink-0" type="button">
            <span className="material-symbols-outlined">
              close
            </span>
          </button>
        </div>
        <form className="px-6 sm:px-8 pb-6 sm:pb-8 flex flex-col gap-5">
          <div className="bg-surface-container-low rounded-2xl p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant flex items-center justify-center font-label-lg text-label-lg shrink-0">
                {"CB"}
              </div>
              <div>
                <p className="font-title-md text-title-md text-on-surface">
                  Camille Bernard
                </p>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  L3 Sciences & Technologies · #ETU-2024-142
                </p>
              </div>
            </div>
            <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full bg-surface-container-lowest text-on-surface-variant font-label-sm text-label-sm">
              {"Dossier actif"}
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="font-label-lg text-label-lg text-on-surface" htmlFor="fee-type">
              Type de frais
            </label>
            <div className="relative">
              <select className="w-full appearance-none bg-surface-container-lowest border border-outline-variant/60 rounded-xl px-4 py-3 pr-10 font-body-md text-body-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" id="fee-type">
                <option selected>
                  Frais d'inscription 2024–2025
                </option>
                <option>
                  Cotisation vie étudiante et de campus (CVEC)
                </option>
                <option>
                  Frais de bibliothèque et ressources
                </option>
                <option>
                  Droits d'examen de rattrapage
                </option>
              </select>
              <span className="material-symbols-outlined pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant">
                expand_more
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <label className="font-label-lg text-label-lg text-on-surface" htmlFor="amount">
                Montant à régler
              </label>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-body-sm">
                  event
                </span>
                {"Échéance : 30 Sept. 2024"}
              </span>
            </div>
            <input className="w-full bg-surface-container-lowest border border-outline-variant/60 rounded-xl px-4 py-3 font-title-md text-title-md text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" id="amount" type="text" value="450,00 €" />
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-label-lg text-label-lg text-on-surface">
              Mode de paiement
            </span>
            <div className="grid grid-cols-3 gap-2.5" id="payment-methods">
              <button className="payment-method-btn flex flex-col sm:flex-row items-center justify-center gap-2 py-3 px-3 rounded-xl bg-primary text-on-primary font-label-lg text-label-lg transition-all duration-200" data-method="card" type="button">
                <span className="material-symbols-outlined text-body-lg">
                  credit_card
                </span>
                <span>
                  Carte bancaire
                </span>
              </button>
              <button className="payment-method-btn flex flex-col sm:flex-row items-center justify-center gap-2 py-3 px-3 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface-variant font-label-lg text-label-lg transition-all duration-200" data-method="transfer" type="button">
                <span className="material-symbols-outlined text-body-lg">
                  account_balance
                </span>
                <span>
                  Virement
                </span>
              </button>
              <button className="payment-method-btn flex flex-col sm:flex-row items-center justify-center gap-2 py-3 px-3 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface-variant font-label-lg text-label-lg transition-all duration-200" data-method="counter" type="button">
                <span className="material-symbols-outlined text-body-lg">
                  storefront
                </span>
                <span>
                  Guichet
                </span>
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="font-label-lg text-label-lg text-on-surface" htmlFor="tx-ref">
              {"Référence de transaction"}
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                (optionnel)
              </span>
            </label>
            <input className="w-full bg-surface-container-lowest border border-outline-variant/60 rounded-xl px-4 py-3 font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" id="tx-ref" placeholder="Ex. TX-2024-88412" type="text" />
          </div>
          <label className="flex items-center gap-3 cursor-pointer select-none pt-1">
            <input checked className="w-5 h-5 rounded-md border-outline-variant text-primary focus:ring-primary" type="checkbox" />
            <span className="font-body-md text-body-md text-on-surface">
              Envoyer le reçu de paiement par email
            </span>
          </label>
          <div className="flex items-center justify-end gap-3 pt-4 mt-1">
            <button className="px-6 py-3 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-lg text-label-lg transition-colors duration-200" type="button">
              {"Annuler"}
            </button>
            <button className="px-6 py-3 rounded-full bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg transition-colors duration-200 flex items-center gap-2" type="submit">
              <span>
                Confirmer le paiement
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
    </div>
  );
}
