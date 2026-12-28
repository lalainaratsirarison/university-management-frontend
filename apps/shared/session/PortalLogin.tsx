import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight, CalendarDays, Eye, EyeOff, GraduationCap, ListChecks } from "lucide-react";
import { Navigate, useLocation } from "react-router-dom";
import { Alert, Badge, Button, Card, Input } from "@university/ui";
import { demoPassword } from "@university/mocks/session/demoSession";
import { usePortalSession } from "./PortalSession";

interface PortalLoginProps {
  space: string;
  email: string;
  demoLabel: string;
}

function LoginForm({ space, email: demoEmail, demoLabel }: PortalLoginProps) {
  const { signIn } = usePortalSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const login = useMutation({ mutationFn: () => signIn(email, password) });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!login.isPending) login.mutate();
  }

  return <main className="ui-auth">
    <Card tone="ink" className="ui-auth-banner ui-feature">
      <strong className="ui-inline"><GraduationCap aria-hidden="true" /> UniPortail</strong>
      <div className="ui-stack">
        <h1>Portail de gestion universitaire</h1>
        <p>Consultez vos emplois du temps et gérez vos démarches universitaires depuis un même espace.</p>
        <div className="ui-inline"><Badge variant="warning"><ListChecks size={14} aria-hidden="true" />Suivi académique</Badge>
          <Badge variant="coral"><CalendarDays size={14} aria-hidden="true" />Emplois du temps</Badge></div>
      </div>
      <p>INEDIT Université · {space}</p>
    </Card>
    <Card className="ui-auth-card">
      <header className="ui-stack">
        <div><Badge variant="warning">Démonstration</Badge></div>
        <h2>Connexion à votre espace</h2>
        <p className="ui-muted">{space}</p>
      </header>
      <form className="ui-form" onSubmit={submit}>
        <Input label="Email universitaire" type="email" autoComplete="username" placeholder="prenom.nom@example.test" required
          value={email} onChange={(event) => setEmail(event.target.value)} />
        <Input label="Mot de passe" type={visible ? "text" : "password"} autoComplete="current-password" required
          value={password} onChange={(event) => setPassword(event.target.value)} />
        <Button variant="ghost" aria-pressed={visible} onClick={() => setVisible(!visible)}>
          {visible ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />} Afficher le mot de passe
        </Button>
        {login.error && <Alert tone="danger">{login.error.message}</Alert>}
        <Button type="submit" variant="secondary" isLoading={login.isPending}>Se connecter <ArrowRight size={18} aria-hidden="true" /></Button>
      </form>
      <div className="ui-stack">
        <p>Remplir le formulaire avec le compte fictif</p>
        <div className="ui-inline">
          <Button variant="outline" size="sm" disabled={login.isPending} onClick={() => {
            login.reset();
            setEmail(demoEmail);
            setPassword(demoPassword);
          }}>{demoLabel}</Button>
        </div>
      </div>
    </Card>
  </main>;
}

export function PortalLogin(props: PortalLoginProps) {
  const { accountId } = usePortalSession();
  const { state } = useLocation();
  if (!accountId) return <LoginForm {...props} />;
  const from: unknown = state?.from;
  const destination = typeof from === "string" && /^\/(?![\\/])/.test(from) ? from : "/";
  return <Navigate to={destination} replace />;
}
