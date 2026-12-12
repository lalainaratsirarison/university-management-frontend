// Généré depuis le manifeste des pages du projet
import { Navigate, Route, Routes } from "react-router-dom";
import AssiduitDeLTudiantComponent from "./students/uniportail_assiduit_de_l_tudiant";
import DocumentsAdministratifsDeLTudiantComponent from "./students/uniportail_documents_administratifs_de_l_tudiant";
import EmploiDuTempsCoursComponent from "./scheduling/uniportail_emploi_du_temps_cours";
import MesCoursSupportsEtu03Component from "./general/uniportail_mes_cours_supports_etu_03";
import MesDMarchesProfilEtu07Component from "./general/uniportail_mes_d_marches_profil_etu_07";
import MesExamensConvocationsEtu05Component from "./examination/uniportail_mes_examens_convocations_etu_05";
import MesNotesRSultatsEtu04Component from "./teaching/uniportail_mes_notes_r_sultats_etu_04";
import MonAssiduitJustificatifsEtu06Component from "./attendance/uniportail_mon_assiduit_justificatifs_etu_06";
import MonEmploiDuTempsEtu02Component from "./scheduling/uniportail_mon_emploi_du_temps_etu_02";
import NotesExamensRSultatsComponent from "./teaching/uniportail_notes_examens_r_sultats";
import RelevDeNotesDTaillComponent from "./teaching/uniportail_relev_de_notes_d_taill";
import TableauDeBordTudiantEtu01Component from "./students/uniportail_tableau_de_bord_tudiant_etu_01";

export function GeneratedRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/p/uniportail_assiduit_de_l_tudiant" replace />} />
      <Route path="/p/uniportail_assiduit_de_l_tudiant" element={<AssiduitDeLTudiantComponent />} />
      <Route path="/p/uniportail_documents_administratifs_de_l_tudiant" element={<DocumentsAdministratifsDeLTudiantComponent />} />
      <Route path="/p/uniportail_emploi_du_temps_cours" element={<EmploiDuTempsCoursComponent />} />
      <Route path="/p/uniportail_mes_cours_supports_etu_03" element={<MesCoursSupportsEtu03Component />} />
      <Route path="/p/uniportail_mes_d_marches_profil_etu_07" element={<MesDMarchesProfilEtu07Component />} />
      <Route path="/p/uniportail_mes_examens_convocations_etu_05" element={<MesExamensConvocationsEtu05Component />} />
      <Route path="/p/uniportail_mes_notes_r_sultats_etu_04" element={<MesNotesRSultatsEtu04Component />} />
      <Route path="/p/uniportail_mon_assiduit_justificatifs_etu_06" element={<MonAssiduitJustificatifsEtu06Component />} />
      <Route path="/p/uniportail_mon_emploi_du_temps_etu_02" element={<MonEmploiDuTempsEtu02Component />} />
      <Route path="/p/uniportail_notes_examens_r_sultats" element={<NotesExamensRSultatsComponent />} />
      <Route path="/p/uniportail_relev_de_notes_d_taill" element={<RelevDeNotesDTaillComponent />} />
      <Route path="/p/uniportail_tableau_de_bord_tudiant_etu_01" element={<TableauDeBordTudiantEtu01Component />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
