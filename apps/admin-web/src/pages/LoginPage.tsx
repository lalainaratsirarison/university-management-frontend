import { Navigate, useLocation } from "react-router-dom";
import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight, CalendarDays, Eye, EyeOff, GraduationCap, ShieldCheck } from "lucide-react";
import { Alert, Badge, Button, Card, Input } from "@university/ui";
import { useAccounts } from "@university/mocks/accounts/useAccounts";
import { useAdminSession } from "../features/session/AdminSessionProvider";
import { demoPassword, demoProfiles } from "@university/mocks/session/mockSession";

function LoginForm() {
  const { signIn } = useAdminSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const accounts = useAccounts();
  const login = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) => signIn(email, password),
  });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!login.isPending) login.mutate({ email, password });
  }

  return <main className="ui-auth admin-login">
    <Card tone="ink" className="ui-auth-banner ui-feature">
      <strong className="ui-inline"><GraduationCap aria-hidden="true" /> UniPortail</strong>
      <div className="ui-stack">
        <h1>Portail de gestion universitaire</h1>
        <p>Administrez les comptes et coordonnez la vie universitaire depuis votre espace UniPortail.</p>
        <div className="ui-inline">
          <Badge variant="warning"><ShieldCheck size={16} aria-hidden="true" /> Comptes et accès</Badge>
          <Badge variant="coral"><CalendarDays size={16} aria-hidden="true" /> Gestion académique</Badge>
        </div>
      </div>
      <p>INEDIT Université · Administration</p>
    </Card>
    <Card className="ui-auth-card">
      <header className="ui-stack">
        <div><Badge variant="warning">Démonstration</Badge></div>
        <h2>Connexion à votre espace</h2>
        <p className="ui-muted">Accédez au tableau de bord d’administration.</p>
      </header>
      <form className="ui-form" onSubmit={submit}>
        <Input label="Email universitaire" type="email" autoComplete="username" required
          placeholder="prenom.nom@example.test" value={email} onChange={(event) => setEmail(event.target.value)} />
        <div className="admin-password">
          <Input label="Mot de passe" type={visible ? "text" : "password"} autoComplete="current-password" required
            value={password} onChange={(event) => setPassword(event.target.value)} />
          <Button variant="ghost" className="ui-icon-button" aria-label={visible ? "Masquer le mot de passe" : "Afficher le mot de passe"}
            onClick={() => setVisible(!visible)}>
            {visible ? <EyeOff size={20} aria-hidden="true" /> : <Eye size={20} aria-hidden="true" />}
          </Button>
        </div>
        {login.error && <Alert tone="danger">{login.error.message}</Alert>}
        <Button type="submit" variant="secondary" size="lg" isLoading={login.isPending}>
          Se connecter <ArrowRight size={18} aria-hidden="true" />
        </Button>
      </form>
      <div className="admin-demo-profiles ui-stack">
        <p>Remplir le formulaire avec un compte fictif</p>
        <div className="ui-inline">
          {demoProfiles.map((profile) => <Button key={profile.id} variant="outline" size="sm" disabled={login.isPending}
            onClick={() => {
              login.reset();
              setEmail(accounts.data?.find((account) => account.id === profile.id)?.email ?? profile.email);
              setPassword(demoPassword);
            }}>{profile.label}</Button>)}
        </div>
      </div>
    </Card>
  </main>;
}

export function LoginPage() {
  const { session } = useAdminSession();
  const { state } = useLocation();
  if (!session) return <LoginForm />;
  const from: unknown = state?.from;
  const destination = typeof from === "string" && /^\/(?![\\/])/.test(from) ? from : "/";
  return <Navigate to={destination} replace />;
}
