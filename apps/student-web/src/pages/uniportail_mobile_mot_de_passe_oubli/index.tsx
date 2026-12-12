/* Généré depuis templates/stitch_plateforme_de_gestion/uniportail_mobile_mot_de_passe_oubli/code.html — ne pas éditer à la main. */
export default function MobileMotDePasseOubliPage() {
  return (
    <div className="stitch-page min-h-screen">
    <div className="w-full max-w-md mx-auto flex-1 flex flex-col px-4 pt-6 pb-8">
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-primary text-on-primary flex items-center justify-center font-headline-sm text-headline-sm tracking-tight">
            {"U"}
          </div>
          <span className="font-title-md text-title-md text-on-surface font-bold tracking-tight">
            UniPortail
          </span>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-sm text-label-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-on-tertiary-fixed-variant"></span>
          <span>
            Espace Étudiant
          </span>
        </div>
      </header>
      <main className="flex-1 flex flex-col justify-center">
        <div className="mb-6">
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface mb-2">
            {"Mot de passe oublié ?"}
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            {"Saisissez votre identifiant ou email universitaire pour recevoir un lien de réinitialisation."}
          </p>
        </div>
        <section className="bg-surface-container-lowest rounded-lg p-6 ambient-card-shadow">
          <form className="space-y-5" id="reset-form" noValidate>
            <div>
              <label className="block font-label-lg text-label-lg text-on-surface mb-2" htmlFor="university-email">
                {"Identifiant ou email universitaire"}
              </label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-[20px] pointer-events-none">
                  {"mail"}
                </span>
                <input className="w-full pl-11 pr-4 py-3 bg-surface-container-lowest border border-outline-variant/60 rounded-xl font-body-md text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" id="university-email" name="university-email" placeholder="camille.dupont@etu.univ-portail.fr" required type="email" />
              </div>
            </div>
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-surface-container-low text-on-surface-variant">
              <span className="material-symbols-outlined text-on-tertiary-fixed-variant text-[20px] shrink-0 mt-0.5">
                {"info"}
              </span>
              <p className="font-body-sm text-body-sm leading-relaxed">
                {"Pensez à vérifier vos courriers indésirables (spams) et utilisez impérativement votre adresse institutionnelle."}
              </p>
            </div>
            <div className="hidden items-start gap-3 p-3.5 rounded-xl bg-tertiary-fixed/50 text-on-tertiary-fixed" id="confirmation-banner">
              <span className="material-symbols-outlined text-on-tertiary-fixed-variant text-[20px] shrink-0 mt-0.5" style={{"fontVariationSettings": "'FILL' 1"}}>
                {"check_circle"}
              </span>
              <p className="font-body-sm text-body-sm leading-relaxed">
                {"Si un compte correspond à cette adresse, un lien de réinitialisation vient d'être envoyé."}
              </p>
            </div>
            <button className="w-full py-3.5 px-6 rounded-full bg-primary text-on-primary font-label-lg text-label-lg flex items-center justify-center gap-2 hover:bg-primary-container active:scale-[0.98] transition-all duration-200" type="submit">
              <span>
                Envoyer le lien de réinitialisation
              </span>
              <span className="material-symbols-outlined text-[18px]">
                arrow_forward
              </span>
            </button>
            <div className="pt-1 text-center">
              <a className="inline-flex items-center justify-center gap-1.5 font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-colors" href="#connexion">
                <span>
                  ← Retour à la connexion
                </span>
              </a>
            </div>
          </form>
        </section>
      </main>
      <footer className="mt-8 text-center">
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          {"Besoin d'aide ?"}
          <a className="font-label-sm text-label-sm text-secondary underline underline-offset-4 hover:text-on-secondary-container transition-colors" href="#support">
            {"Contacter le support"}
          </a>
        </p>
      </footer>
    </div>
    </div>
  );
}
