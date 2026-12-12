/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_mobile_connexion/code.html — ne pas éditer à la main. */
export default function MobileConnexionPage() {
  return (
    <div className="stitch-page min-h-screen">
    <main className="w-full max-w-md mx-auto my-auto flex flex-col gap-6">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-DEFAULT bg-primary text-on-primary flex items-center justify-center shadow-sm">
            <span className="font-headline-sm text-headline-sm">
              U
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline-sm text-headline-sm text-on-surface tracking-tight">
              UniPortail
            </span>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-secondary-container"></span>
          {"Espace Étudiant"}
        </span>
      </header>
      <section className="flex flex-col gap-1.5 mt-1">
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
          {"Connexion"}
        </h1>
        <p className="font-body-md text-body-md text-on-surface-variant">
          {"Accédez à vos cours, notes et convocations"}
        </p>
      </section>
      <section className="bg-surface-container-lowest rounded-lg p-6 ambient-card flex flex-col gap-5">
        <form className="flex flex-col gap-4" id="login-form">
          <div className="flex flex-col gap-1.5">
            <label className="font-label-lg text-label-lg text-on-surface" htmlFor="email">
              {"Identifiant ou email universitaire"}
            </label>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-xl pointer-events-none">
                {"person"}
              </span>
              <input autoComplete="username" className="w-full pl-11 pr-4 py-3 bg-surface-container-lowest border border-outline-variant/40 rounded-DEFAULT font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" id="email" name="email" placeholder="camille.dupont@etu.univ-portail.fr" required type="email" />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="font-label-lg text-label-lg text-on-surface" htmlFor="password">
              {"Mot de passe"}
            </label>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-3.5 text-on-surface-variant text-xl pointer-events-none">
                {"lock"}
              </span>
              <input autoComplete="current-password" className="w-full pl-11 pr-11 py-3 bg-surface-container-lowest border border-outline-variant/40 rounded-DEFAULT font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" id="password" name="password" placeholder="••••••••••••" required type="password" />
              <button aria-label="Afficher ou masquer le mot de passe" className="absolute right-3 p-1 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors flex items-center justify-center" id="toggle-password" type="button">
                <span className="material-symbols-outlined text-xl" id="eye-icon">
                  {"visibility"}
                </span>
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between pt-1">
            <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
              <input className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary focus:ring-offset-0 transition-colors" name="remember" type="checkbox" />
              <span className="font-body-sm text-body-sm text-on-surface-variant">
                {"Se souvenir de moi"}
              </span>
            </label>
            <a className="font-label-sm text-label-sm text-secondary hover:text-on-secondary-container transition-colors" href="#">
              {"Mot de passe oublié ?"}
            </a>
          </div>
          <button className="w-full mt-2 py-3.5 px-6 rounded-full bg-primary text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-2 hover:bg-primary-container active:scale-[0.98] transition-all duration-200" id="submit-btn" type="submit">
            <span>
              Se connecter
            </span>
            <span className="material-symbols-outlined text-lg">
              arrow_forward
            </span>
          </button>
        </form>
        <div className="flex items-center gap-3 my-1">
          <div className="h-px flex-1 bg-surface-container-high"></div>
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            ou
          </span>
          <div className="h-px flex-1 bg-surface-container-high"></div>
        </div>
        <button className="w-full py-3.5 px-5 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg flex items-center justify-center gap-2.5 hover:bg-surface-container active:scale-[0.98] transition-all duration-200" type="button">
          <span className="material-symbols-outlined text-xl text-secondary">
            school
          </span>
          <span>
            Continuer avec le compte universitaire (SSO)
          </span>
        </button>
      </section>
    </main>
    <footer className="w-full max-w-md mx-auto pt-6 pb-2 text-center">
      <p className="font-body-sm text-body-sm text-on-surface-variant">
        {"Besoin d'aide ?"}
        <a className="font-label-sm text-label-sm text-on-surface underline decoration-secondary-container decoration-2 underline-offset-4 hover:text-secondary transition-colors" href="#">
          {"Contacter le support"}
        </a>
      </p>
    </footer>
    </div>
  );
}
