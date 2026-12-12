// Généré par scripts/convert-stitch.py
import { Navigate, Route, Routes } from "react-router-dom";
import AssiduitDeLTudiantPage from "./uniportail_assiduit_de_l_tudiant";
import DocumentsAdministratifsDeLTudiantPage from "./uniportail_documents_administratifs_de_l_tudiant";
import EmploiDuTempsCoursPage from "./uniportail_emploi_du_temps_cours";
import MesCoursSupportsEtu03Page from "./uniportail_mes_cours_supports_etu_03";
import MesDMarchesProfilEtu07Page from "./uniportail_mes_d_marches_profil_etu_07";
import MesExamensConvocationsEtu05Page from "./uniportail_mes_examens_convocations_etu_05";
import MesNotesRSultatsEtu04Page from "./uniportail_mes_notes_r_sultats_etu_04";
import MobileConnexionPage from "./uniportail_mobile_connexion";
import MobileMesExamensConvocationsEtu05Page from "./uniportail_mobile_mes_examens_convocations_etu_05";
import MobileMesNotesRSultatsEtu04Page from "./uniportail_mobile_mes_notes_r_sultats_etu_04";
import MobileMonEmploiDuTempsEtu02Page from "./uniportail_mobile_mon_emploi_du_temps_etu_02";
import MobileMotDePasseOubliPage from "./uniportail_mobile_mot_de_passe_oubli";
import MobileTableauDeBordTudiantEtu01Page from "./uniportail_mobile_tableau_de_bord_tudiant_etu_01";
import MonAssiduitJustificatifsEtu06Page from "./uniportail_mon_assiduit_justificatifs_etu_06";
import MonEmploiDuTempsEtu02Page from "./uniportail_mon_emploi_du_temps_etu_02";
import NotesExamensRSultatsPage from "./uniportail_notes_examens_r_sultats";
import RelevDeNotesDTaillPage from "./uniportail_relev_de_notes_d_taill";
import TableauDeBordTudiantEtu01Page from "./uniportail_tableau_de_bord_tudiant_etu_01";

export function GeneratedRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/p/uniportail_assiduit_de_l_tudiant" replace />} />
      <Route path="/login" element={<MobileConnexionPage />} />
      <Route path="/p/uniportail_assiduit_de_l_tudiant" element={<AssiduitDeLTudiantPage />} />
      <Route path="/p/uniportail_documents_administratifs_de_l_tudiant" element={<DocumentsAdministratifsDeLTudiantPage />} />
      <Route path="/p/uniportail_emploi_du_temps_cours" element={<EmploiDuTempsCoursPage />} />
      <Route path="/p/uniportail_mes_cours_supports_etu_03" element={<MesCoursSupportsEtu03Page />} />
      <Route path="/p/uniportail_mes_d_marches_profil_etu_07" element={<MesDMarchesProfilEtu07Page />} />
      <Route path="/p/uniportail_mes_examens_convocations_etu_05" element={<MesExamensConvocationsEtu05Page />} />
      <Route path="/p/uniportail_mes_notes_r_sultats_etu_04" element={<MesNotesRSultatsEtu04Page />} />
      <Route path="/p/uniportail_mobile_connexion" element={<MobileConnexionPage />} />
      <Route path="/p/uniportail_mobile_mes_examens_convocations_etu_05" element={<MobileMesExamensConvocationsEtu05Page />} />
      <Route path="/p/uniportail_mobile_mes_notes_r_sultats_etu_04" element={<MobileMesNotesRSultatsEtu04Page />} />
      <Route path="/p/uniportail_mobile_mon_emploi_du_temps_etu_02" element={<MobileMonEmploiDuTempsEtu02Page />} />
      <Route path="/p/uniportail_mobile_mot_de_passe_oubli" element={<MobileMotDePasseOubliPage />} />
      <Route path="/p/uniportail_mobile_tableau_de_bord_tudiant_etu_01" element={<MobileTableauDeBordTudiantEtu01Page />} />
      <Route path="/p/uniportail_mon_assiduit_justificatifs_etu_06" element={<MonAssiduitJustificatifsEtu06Page />} />
      <Route path="/p/uniportail_mon_emploi_du_temps_etu_02" element={<MonEmploiDuTempsEtu02Page />} />
      <Route path="/p/uniportail_notes_examens_r_sultats" element={<NotesExamensRSultatsPage />} />
      <Route path="/p/uniportail_relev_de_notes_d_taill" element={<RelevDeNotesDTaillPage />} />
      <Route path="/p/uniportail_tableau_de_bord_tudiant_etu_01" element={<TableauDeBordTudiantEtu01Page />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
