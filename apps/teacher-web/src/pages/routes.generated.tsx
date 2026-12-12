// Généré depuis le manifeste des pages du projet
import { Navigate, Route, Routes } from "react-router-dom";
import FeuilleDAppelPrSencesEns04Component from "./attendance/uniportail_feuille_d_appel_pr_sences_ens_04";
import MesCoursEmploiDuTempsEns02Component from "./scheduling/uniportail_mes_cours_emploi_du_temps_ens_02";
import MesEnseignementsSupportsEns03Component from "./teaching/uniportail_mes_enseignements_supports_ens_03";
import MesExamensSurveillancesEns06Component from "./examination/uniportail_mes_examens_surveillances_ens_06";
import MonProfilDisponibilitSEns07Component from "./scheduling/uniportail_mon_profil_disponibilit_s_ens_07";
import SaisieDesNotesEns05Component from "./teaching/uniportail_saisie_des_notes_ens_05";
import TableauDeBordEnseignantEns01Component from "./teaching/uniportail_tableau_de_bord_enseignant_ens_01";

export function GeneratedRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/p/uniportail_feuille_d_appel_pr_sences_ens_04" replace />} />
      <Route path="/p/uniportail_feuille_d_appel_pr_sences_ens_04" element={<FeuilleDAppelPrSencesEns04Component />} />
      <Route path="/p/uniportail_mes_cours_emploi_du_temps_ens_02" element={<MesCoursEmploiDuTempsEns02Component />} />
      <Route path="/p/uniportail_mes_enseignements_supports_ens_03" element={<MesEnseignementsSupportsEns03Component />} />
      <Route path="/p/uniportail_mes_examens_surveillances_ens_06" element={<MesExamensSurveillancesEns06Component />} />
      <Route path="/p/uniportail_mon_profil_disponibilit_s_ens_07" element={<MonProfilDisponibilitSEns07Component />} />
      <Route path="/p/uniportail_saisie_des_notes_ens_05" element={<SaisieDesNotesEns05Component />} />
      <Route path="/p/uniportail_tableau_de_bord_enseignant_ens_01" element={<TableauDeBordEnseignantEns01Component />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
