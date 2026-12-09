import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { PublicLayout } from "./components/layout/PublicLayout";
import { Home } from "./pages/Home";
import { Formations, FormationDetail } from "./pages/Formations";
import { Admissions, Candidature, Contact } from "./pages/Candidature";
import { Actualites, ArticleDetail, VieUniversitaire } from "./pages/Content";
import { Universite, MotDirecteur, Organisation, MentionLegale, Confidentialite } from "./pages/Institution";
import { Connexion } from "./pages/Connexion";

/** Remonte en haut de page à chaque navigation */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <PublicLayout>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/universite" element={<Universite />} />
        <Route path="/universite/directeur" element={<MotDirecteur />} />
        <Route path="/universite/valeurs" element={<Universite />} />
        <Route path="/universite/organisation" element={<Organisation />} />
        <Route path="/formations" element={<Formations />} />
        <Route path="/formations/:slug" element={<FormationDetail />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/admissions/conditions" element={<Admissions />} />
        <Route path="/admissions/procedure" element={<Admissions />} />
        <Route path="/admissions/pieces-a-fournir" element={<Admissions />} />
        <Route path="/candidature" element={<Candidature />} />
        <Route path="/vie-universitaire" element={<VieUniversitaire />} />
        <Route path="/actualites" element={<Actualites />} />
        <Route path="/actualites/:slug" element={<ArticleDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/mentions-legales" element={<MentionLegale />} />
        <Route path="/confidentialite" element={<Confidentialite />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </PublicLayout>
  );
}
