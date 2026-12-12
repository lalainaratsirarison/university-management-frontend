// Généré par scripts/convert-stitch.py
import { Navigate, Route, Routes } from "react-router-dom";
import FeuilleDAppelPrSencesEns04Page from "./uniportail_feuille_d_appel_pr_sences_ens_04";
import MesCoursEmploiDuTempsEns02Page from "./uniportail_mes_cours_emploi_du_temps_ens_02";
import MesEnseignementsSupportsEns03Page from "./uniportail_mes_enseignements_supports_ens_03";
import MesExamensSurveillancesEns06Page from "./uniportail_mes_examens_surveillances_ens_06";
import MonProfilDisponibilitSEns07Page from "./uniportail_mon_profil_disponibilit_s_ens_07";
import SaisieDesNotesEns05Page from "./uniportail_saisie_des_notes_ens_05";
import TableauDeBordEnseignantEns01Page from "./uniportail_tableau_de_bord_enseignant_ens_01";

export function GeneratedRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/p/uniportail_feuille_d_appel_pr_sences_ens_04" replace />} />
      <Route path="/p/uniportail_feuille_d_appel_pr_sences_ens_04" element={<FeuilleDAppelPrSencesEns04Page />} />
      <Route path="/p/uniportail_mes_cours_emploi_du_temps_ens_02" element={<MesCoursEmploiDuTempsEns02Page />} />
      <Route path="/p/uniportail_mes_enseignements_supports_ens_03" element={<MesEnseignementsSupportsEns03Page />} />
      <Route path="/p/uniportail_mes_examens_surveillances_ens_06" element={<MesExamensSurveillancesEns06Page />} />
      <Route path="/p/uniportail_mon_profil_disponibilit_s_ens_07" element={<MonProfilDisponibilitSEns07Page />} />
      <Route path="/p/uniportail_saisie_des_notes_ens_05" element={<SaisieDesNotesEns05Page />} />
      <Route path="/p/uniportail_tableau_de_bord_enseignant_ens_01" element={<TableauDeBordEnseignantEns01Page />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
