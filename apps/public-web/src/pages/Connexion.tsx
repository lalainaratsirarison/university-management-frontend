import { Card, Input, Alert, Logo } from "@university/ui";
import { Link, useSearchParams } from "react-router-dom";
import { useState, type FormEvent } from "react";
import { GraduationCap, UserCog, Building2, ShieldCheck, Lock } from "lucide-react";
import { usePageMeta } from "@university/hooks";

const espaces = [
  { key: "etudiant", label: "Espace étudiant", icon: GraduationCap, description: "Consultez vos cours, notes et emplois du temps" },
  { key: "enseignant", label: "Espace enseignant", icon: GraduationCap, description: "Gérez vos enseignements et relevés de présence" },
  { key: "personnel", label: "Espace personnel", icon: UserCog, description: "Accès administratif et pédagogique" },
  { key: "admin", label: "Administration", icon: Building2, description: "Gestion complète de l'université" },
];

/** Page de connexion unique pour les 4 espaces — délégue l'authentification au backend JWT */
export function Connexion() {
  const [params] = useSearchParams();
  const espace = params.get("espace") ?? "etudiant";
  usePageMeta("Connexion");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const active = espaces.find((e) => e.key === espace) ?? espaces[0];

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Veuillez saisir un email valide.");
    if (password.length < 8) return setError("Le mot de passe doit contenir au moins 8 caractères.");
    setLoading(true);
    try {
      // TODO : appel POST /auth/login via @university/api-client (JWT + refresh token)
      await new Promise((r) => setTimeout(r, 900));
      setError("Service d'authentification en cours de connexion. Réessayez plus tard.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="hero-pattern flex min-h-[calc(100vh-4rem)] items-center justify-center bg-primary-950 px-4 py-16">
      <div className="w-full max-w-4xl lg:grid lg:grid-cols-2 lg:gap-0 lg:rounded-2xl lg:overflow-hidden lg:shadow-lift">
        {/* Panneau identité */}
        <div className="hidden flex-col justify-between bg-primary-900 p-10 text-white lg:flex">
          <div>
            <Logo variant="light" />
            <h1 className="font-display mt-10 text-3xl font-extrabold leading-tight">{active.label}</h1>
            <p className="mt-3 text-slate-300">{active.description}</p>
          </div>
          <ul className="mt-10 space-y-4 text-sm text-slate-300">
            <li className="flex items-center gap-3"><Lock className="h-4 w-4 text-accent-400" aria-hidden="true" /> Connexion chiffrée de bout en bout</li>
            <li className="flex items-center gap-3"><ShieldCheck className="h-4 w-4 text-accent-400" aria-hidden="true" /> Sessions sécurisées avec expiration automatique</li>
            <li className="flex items-center gap-3"><GraduationCap className="h-4 w-4 text-accent-400" aria-hidden="true" /> Accès strictement limité à votre rôle</li>
          </ul>
        </div>

        {/* Formulaire */}
        <Card className="p-8 sm:p-10">
          <div className="mb-6 lg:hidden">
            <Logo />
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">{active.label}</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Connectez-vous avec vos identifiants universitaires.</p>

          {/* Sélecteur d'espace */}
          <div className="mt-5 grid grid-cols-2 gap-2" role="tablist" aria-label="Choisir un espace">
            {espaces.map((e) => (
              <Link
                key={e.key}
                to={`/connexion?espace=${e.key}`}
                role="tab"
                aria-selected={e.key === active.key}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                  e.key === active.key
                    ? "border-primary-600 bg-primary-50 text-primary-800 dark:bg-primary-900/30 dark:text-primary-200"
                    : "border-slate-200 text-slate-500 hover:border-slate-300 dark:border-slate-700 dark:text-slate-400"
                }`}
              >
                <e.icon className="h-4 w-4 shrink-0" aria-hidden="true" /> {e.label.replace("Espace ", "")}
              </Link>
            ))}
          </div>

          {error ? (
            <Alert variant="danger" className="mt-5" role="alert" message={error} />
          ) : null}

          <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
            <Input
              label="Email universitaire"
              type="email"
              autoComplete="email"
              required
              placeholder="prenom.nom@inedit.mg"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              label="Mot de passe"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              hint="8 caractères minimum"
            />
            <div className="flex items-center justify-between text-sm">
              <Link to="/mot-de-passe-oublie" className="font-medium text-primary-700 hover:underline dark:text-primary-300">
                Mot de passe oublié ?
              </Link>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary-800 px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-700 disabled:opacity-60"
            >
              {loading ? (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" aria-hidden="true" />
              ) : null}
              {loading ? "Connexion…" : "Se connecter"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
            Pas encore de compte ?{" "}
            <Link to="/candidature" className="font-semibold text-primary-700 hover:underline dark:text-primary-300">
              Créez un dossier de candidature
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
