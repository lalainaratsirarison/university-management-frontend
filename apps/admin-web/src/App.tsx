import { Routes, Route, Navigate } from "react-router-dom";
import { MainLayout } from "./components/layout/MainLayout";
import { LoginPage } from "./pages/auth/Login";
import { usePageMeta } from "@university/hooks";

function Placeholder({ title, description }: { title: string; description: string }) {
  usePageMeta(title);
  return (
    <div className="animate-fade-up mx-auto max-w-3xl">
      <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">{title}</h1>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{description}</p>
      <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
        <p className="text-sm text-slate-400">Ce module sera implémenté par le développeur responsable du domaine.</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Auth — sans layout */}
      <Route path="/login" element={<LoginPage />} />

      {/* Routes protégées (avec layout) */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Placeholder title="Tableau de bord" description="KPIs et indicateurs clés — module analytics (Dev 4)." />} />
        <Route path="/academic" element={<Placeholder title="Années & classes" description="Années universitaires, formations, niveaux, classes et groupes — modules academic (Dev 2)." />} />
        <Route path="/students" element={<Placeholder title="Étudiants" description="Dossiers étudiants, inscriptions, matricules — module student (Dev 2)." />} />
        <Route path="/teaching" element={<Placeholder title="Enseignement" description="Matières, UE, EC et affectations — module teaching (Dev 2)." />} />
        <Route path="/scheduling" element={<Placeholder title="Emplois du temps" description="Salles, créneaux et séances — module scheduling (Dev 3)." />} />
        <Route path="/attendance" element={<Placeholder title="Présences" description="Sessions et relevés de présence — module attendance (Dev 3)." />} />
        <Route path="/examinations" element={<Placeholder title="Examens" description="Convocations, salles et surveillance — module examination (Dev 3)." />} />
        <Route path="/finance" element={<Placeholder title="Finance" description="Frais, factures et paiements — module finance (Dev 4)." />} />
        <Route path="/documents" element={<Placeholder title="Documents" description="Gestion documentaire et génération PDF — module document (Dev 4)." />} />
        <Route path="/communication" element={<Placeholder title="Communication" description="Notifications, emails et templates — module communication (Dev 4)." />} />
        <Route path="/analytics" element={<Placeholder title="Statistiques" description="Tableaux de bord et rapports — module analytics (Dev 4)." />} />
        <Route path="/admin" element={<Placeholder title="Administration" description="Paramètres, référentiels et feature flags — module administration (Dev 1 : votre périmètre)." />} />
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
