import { Card, Input, Alert, Logo } from "@university/ui";
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, Loader2 } from "lucide-react";
import { usePageMeta } from "@university/hooks";

/**
 * Page de connexion admin — périmètre Dev 1.
 * L'authentification réelle se fera via POST /api/v1/auth/login (JWT + refresh token)
 * à travers @university/api-client. Ici : validation UX complète côté client.
 */
export function LoginPage() {
  usePageMeta("Connexion — Administration");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Veuillez saisir un email valide.");
    if (password.length < 8) return setError("Le mot de passe doit contenir au moins 8 caractères.");
    setLoading(true);
    try {
      // TODO Dev 1 : appel apiClient.post("/auth/login", { email, password })
      // puis stockage des tokens via useAuth (localStorage + refresh silencieux)
      await new Promise((r) => setTimeout(r, 800));
      setError("Service d'authentification bientôt connecté au backend.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 dark:bg-slate-950">
      <Card className="w-full max-w-md p-8 sm:p-10">
        <div className="mb-8 flex flex-col items-center text-center">
          <Logo />
          <h1 className="font-display mt-6 text-2xl font-bold text-slate-900 dark:text-white">Administration</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Accès réservé au personnel de l'université.
          </p>
        </div>

        {error ? (
          <Alert variant="danger" icon={<AlertTriangle className="h-4 w-4" aria-hidden="true" />} message={error} className="mb-5" />
        ) : null}

        <form onSubmit={submit} className="space-y-5" noValidate>
          <Input
            label="Email professionnel"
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
            hint="8 caractères minimum"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
              <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
              Se souvenir de moi
            </label>
            <button type="button" className="font-medium text-primary-700 hover:underline dark:text-primary-300">
              Mot de passe oublié ?
            </button>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary-800 px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-700 disabled:opacity-60"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
            {loading ? "Connexion…" : "Se connecter"}
          </button>
        </form>

        <p className="mt-8 border-t border-slate-200 pt-6 text-center text-xs text-slate-400 dark:border-slate-800">
          Vos tentatives de connexion sont journalisées pour la sécurité de la plateforme.{" "}
          <Link to="/" className="underline">
            Retour au site public
          </Link>
        </p>
      </Card>
    </div>
  );
}
