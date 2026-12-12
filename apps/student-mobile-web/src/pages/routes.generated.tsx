// Généré depuis le manifeste des pages du projet
import { Navigate, Route, Routes } from "react-router-dom";
import MobileConnexionComponent from "./auth/uniportail_mobile_connexion";
import MobileMesExamensConvocationsEtu05Component from "./examination/uniportail_mobile_mes_examens_convocations_etu_05";
import MobileMesNotesRSultatsEtu04Component from "./teaching/uniportail_mobile_mes_notes_r_sultats_etu_04";
import MobileMonEmploiDuTempsEtu02Component from "./scheduling/uniportail_mobile_mon_emploi_du_temps_etu_02";
import MobileMotDePasseOubliComponent from "./auth/uniportail_mobile_mot_de_passe_oubli";
import MobileTableauDeBordTudiantEtu01Component from "./students/uniportail_mobile_tableau_de_bord_tudiant_etu_01";

export function GeneratedRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/p/uniportail_mobile_connexion" replace />} />
      <Route path="/p/uniportail_mobile_connexion" element={<MobileConnexionComponent />} />
      <Route path="/p/uniportail_mobile_mes_examens_convocations_etu_05" element={<MobileMesExamensConvocationsEtu05Component />} />
      <Route path="/p/uniportail_mobile_mes_notes_r_sultats_etu_04" element={<MobileMesNotesRSultatsEtu04Component />} />
      <Route path="/p/uniportail_mobile_mon_emploi_du_temps_etu_02" element={<MobileMonEmploiDuTempsEtu02Component />} />
      <Route path="/p/uniportail_mobile_mot_de_passe_oubli" element={<MobileMotDePasseOubliComponent />} />
      <Route path="/p/uniportail_mobile_tableau_de_bord_tudiant_etu_01" element={<MobileTableauDeBordTudiantEtu01Component />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
