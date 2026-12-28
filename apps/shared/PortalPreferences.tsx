import { Link } from "react-router-dom";
import { PageHeader, Panel, Select, useTheme } from "@university/ui";

function Preferences() {
  const { theme, setTheme } = useTheme();
  return <Panel title="Apparence">
    <Select label="Thème du portail" value={theme} onChange={(event) => {
      const value = event.target.value;
      if (value === "light" || value === "dark" || value === "system") setTheme(value);
    }}>
      <option value="system">Préférence du système</option>
      <option value="light">Clair</option>
      <option value="dark">Sombre</option>
    </Select>
  </Panel>;
}

export function PortalPreferences({ name }: { name: string }) {
  return <div className="ui-dashboard">
    <PageHeader title="Profil et préférences" description={name} />
    <Preferences />
    <Link to="/login">Ouvrir l’écran de connexion</Link>
  </div>;
}
