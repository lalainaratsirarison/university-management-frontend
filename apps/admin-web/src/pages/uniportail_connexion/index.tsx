/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_connexion/code.html — ne pas éditer à la main. */
export default function ConnexionPage() {
  return (
    <div className="stitch-page min-h-screen">
    <main className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
      <section className="lg:col-span-6 bg-primary-container text-on-primary rounded-lg p-8 md:p-12 flex flex-col justify-between relative overflow-hidden min-h-[420px] lg:min-h-[640px]">
        <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-secondary-container/15 blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-tertiary-fixed-dim/15 blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-DEFAULT bg-tertiary-fixed-dim text-on-tertiary-fixed flex items-center justify-center">
            <span className="material-symbols-outlined" style={{"fontVariationSettings": "'FILL' 1"}}>
              school
            </span>
          </div>
          <span className="font-headline-sm text-headline-sm text-on-primary tracking-tight">
            UniPortail
          </span>
        </div>
        <div className="relative z-10 my-10 lg:my-0 space-y-6">
          <h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-primary">
            {"Portail de gestion universitaire"}
          </h1>
          <p className="font-body-lg text-body-lg text-primary-fixed-dim max-w-md">
            {"Centralisez votre parcours académique, consultez vos emplois du temps en temps réel et gérez vos démarches administratives en toute simplicité."}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-tertiary-fixed-dim text-on-tertiary-fixed font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[18px]">
                grading
              </span>
              {"Suivi académique"}
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary-container text-on-secondary-fixed font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[18px]">
                calendar_month
              </span>
              {"Emplois du temps"}
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-highest/15 text-on-primary font-label-sm text-label-sm">
              <span className="material-symbols-outlined text-[18px]">
                account_balance
              </span>
              {"Scolarité"}
            </span>
          </div>
        </div>
        <div className="relative z-10 flex items-center justify-between pt-6 border-t border-on-primary/10">
          <span className="font-body-sm text-body-sm text-on-primary-container">
            Campus Moderne • Année 2024–2025
          </span>
          <span className="font-label-sm text-label-sm text-tertiary-fixed-dim">
            v2.4
          </span>
        </div>
      </section>
      <section className="lg:col-span-6 flex items-center justify-center">
        <div className="w-full max-w-md bg-surface-container-lowest rounded-lg p-8 md:p-10 ambient-shadow">
          <div className="mb-8">
            <h2 className="font-headline-md text-headline-md text-on-surface mb-2">
              {"Connexion à votre espace"}
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              {"Accédez à votre tableau de bord UniPortail"}
            </p>
          </div>
          <form className="space-y-5" id="login-form" noValidate>
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="email">
                {"Email universitaire"}
              </label>
              <div className="relative">
                <input className="w-full px-4 py-3 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200" id="email" name="email" placeholder="prenom.nom@uniportail.fr" required type="email" />
              </div>
            </div>
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="password">
                {"Mot de passe"}
              </label>
              <div className="relative">
                <input className="w-full px-4 py-3 pr-12 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant text-on-surface font-body-md text-body-md placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-200" id="password" name="password" placeholder="••••••••••••" required type="password" />
                <button aria-label="Afficher ou masquer le mot de passe" className="absolute inset-y-0 right-0 px-3.5 flex items-center text-on-surface-variant hover:text-on-surface transition-colors" id="toggle-password" type="button">
                  <span className="material-symbols-outlined text-[20px]" id="toggle-password-icon">
                    visibility
                  </span>
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between pt-1">
              <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                <input className="w-4 h-4 rounded-[0.375rem] border-outline-variant text-primary focus:ring-primary" id="remember" name="remember" type="checkbox" />
                <span className="font-body-md text-body-md text-on-surface-variant">
                  Se souvenir de moi
                </span>
              </label>
              <a className="font-label-lg text-label-lg text-secondary hover:text-on-secondary-fixed-variant transition-colors" href="#">
                {"Mot de passe oublié ?"}
              </a>
            </div>
            <button className="w-full py-3.5 px-6 rounded-full bg-primary text-on-primary font-label-lg text-label-lg hover:bg-primary-container transition-all duration-200 flex items-center justify-center gap-2 mt-2" type="submit">
              <span>
                Se connecter
              </span>
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </button>
            <div className="relative flex items-center py-3">
              <div className="flex-grow border-t border-outline-variant/60"></div>
              <span className="flex-shrink mx-4 font-body-sm text-body-sm text-on-surface-variant">
                ou
              </span>
              <div className="flex-grow border-t border-outline-variant/60"></div>
            </div>
            <button className="w-full py-3.5 px-6 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg hover:bg-surface-container transition-all duration-200 flex items-center justify-center gap-2.5" type="button">
              <span className="material-symbols-outlined text-[20px]">
                verified_user
              </span>
              <span>
                Connexion via SSO Universitaire
              </span>
            </button>
          </form>
        </div>
      </section>
    </main>
    </div>
  );
}
