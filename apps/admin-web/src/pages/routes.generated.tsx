// Généré depuis le manifeste des pages du projet
import { Navigate, Route, Routes } from "react-router-dom";
import PlateformeDeGestionTableauDeBordComponent from "./analytics/plateforme_de_gestion_tableau_de_bord";
import AlertesSeuilsDAssiduitAdm73Component from "./attendance/uniportail_alertes_seuils_d_assiduit_adm_73";
import AnnEsUniversitairesAdm40Component from "./general/uniportail_ann_es_universitaires_adm_40";
import BulletinsRelevSOfficielsAdm83Component from "./examination/uniportail_bulletins_relev_s_officiels_adm_83";
import CalendrierAcadMiqueAdm41Component from "./academic/uniportail_calendrier_acad_mique_adm_41";
import ClassesAdm44Component from "./academic/uniportail_classes_adm_44";
import ConnexionComponent from "./auth/uniportail_connexion";
import ConstructionDEmploiDuTempsAdm64Component from "./scheduling/uniportail_construction_d_emploi_du_temps_adm_64";
import CrAtionDEnseignementAdm53Component from "./teaching/uniportail_cr_ation_d_enseignement_adm_53";
import CrNeauxHorairesAdm61Component from "./scheduling/uniportail_cr_neaux_horaires_adm_61";
import DLibRationsJurysAdm82Component from "./teaching/uniportail_d_lib_rations_jurys_adm_82";
import DTailDUnEnseignementAdm54Component from "./teaching/uniportail_d_tail_d_un_enseignement_adm_54";
import DTailsDUnCompteUtilisateurComponent from "./administration/uniportail_d_tails_d_un_compte_utilisateur";
import DisponibilitSAdm62Component from "./scheduling/uniportail_disponibilit_s_adm_62";
import FeatureFlagsAdm23Component from "./administration/uniportail_feature_flags_adm_23";
import FeuilleDAppelAdm71Component from "./attendance/uniportail_feuille_d_appel_adm_71";
import FicheDTaillEDUnTudiantComponent from "./students/uniportail_fiche_d_taill_e_d_un_tudiant";
import FicheEnseignantAdm51Component from "./teaching/uniportail_fiche_enseignant_adm_51";
import GestionDesAnnoncesComponent from "./communication/uniportail_gestion_des_annonces";
import GestionDesComptesUtilisateursComponent from "./general/uniportail_gestion_des_comptes_utilisateurs";
import GestionDesEnseignantsComponent from "./teaching/uniportail_gestion_des_enseignants";
import GestionDesFacultSComponent from "./academic/uniportail_gestion_des_facult_s";
import GestionDesNotesParClasseComponent from "./academic/uniportail_gestion_des_notes_par_classe";
import GroupesDUneVagueAdm46Component from "./academic/uniportail_groupes_d_une_vague_adm_46";
import HistoriqueAcadMiqueAdm34Component from "./academic/uniportail_historique_acad_mique_adm_34";
import ImportEnMasseCsvAdm35Component from "./students/uniportail_import_en_masse_csv_adm_35";
import InscriptionAnnuelleAdm33Component from "./students/uniportail_inscription_annuelle_adm_33";
import JobsIntGrationsAdm24Component from "./administration/uniportail_jobs_int_grations_adm_24";
import JournalDActivitDuCompteUtilisateurComponent from "./administration/uniportail_journal_d_activit_du_compte_utilisateur";
import JustificatifsDAbsenceAdm72Component from "./attendance/uniportail_justificatifs_d_absence_adm_72";
import MaintenanceSauvegardesAdm25Component from "./administration/uniportail_maintenance_sauvegardes_adm_25";
import MatiResUeEcAdm52Component from "./teaching/uniportail_mati_res_ue_ec_adm_52";
import MatriceDesPermissionsRLesComponent from "./administration/uniportail_matrice_des_permissions_r_les";
import MessagerieDemandesAdministrativesComponent from "./communication/uniportail_messagerie_demandes_administratives";
import ModifierUnCompteUtilisateurComponent from "./administration/uniportail_modifier_un_compte_utilisateur";
import MonProfilPrFRencesComponent from "./general/uniportail_mon_profil_pr_f_rences";
import NiveauxDUneFormationAdm43Component from "./academic/uniportail_niveaux_d_une_formation_adm_43";
import NumRotationAutomatiqueAdm22Component from "./administration/uniportail_num_rotation_automatique_adm_22";
import OccurrencesModificationsAdm65Component from "./scheduling/uniportail_occurrences_modifications_adm_65";
import ParamTresComponent from "./administration/uniportail_param_tres";
import PolitiquesDeRTentionAdm27Component from "./administration/uniportail_politiques_de_r_tention_adm_27";
import ProgrammeCurriculumAdm47Component from "./academic/uniportail_programme_curriculum_adm_47";
import RFRentielsAdm21Component from "./administration/uniportail_r_f_rentiels_adm_21";
import RessourcesSallesAdm60Component from "./scheduling/uniportail_ressources_salles_adm_60";
import SaisieValidationDesNotesAdm81Component from "./teaching/uniportail_saisie_validation_des_notes_adm_81";
import SessionsActivesRVoquerComponent from "./administration/uniportail_sessions_actives_r_voquer";
import SuiviDesPrSencesAdm70Component from "./attendance/uniportail_suivi_des_pr_sences_adm_70";
import TableauDeBordPrincipalComponent from "./analytics/uniportail_tableau_de_bord_principal";
import TudiantsInscriptionsComponent from "./students/uniportail_tudiants_inscriptions";
import VaguesDUneClasseAdm45Component from "./academic/uniportail_vagues_d_une_classe_adm_45";
import ValuationsExamensAdm80Component from "./teaching/uniportail_valuations_examens_adm_80";
import VersionsPublicationAdm66Component from "./scheduling/uniportail_versions_publication_adm_66";
import WorkflowsAdm26Component from "./administration/uniportail_workflows_adm_26";

export function GeneratedRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/p/plateforme_de_gestion_tableau_de_bord" replace />} />
      <Route path="/login" element={<ConnexionComponent />} />
      <Route path="/p/plateforme_de_gestion_tableau_de_bord" element={<PlateformeDeGestionTableauDeBordComponent />} />
      <Route path="/p/uniportail_alertes_seuils_d_assiduit_adm_73" element={<AlertesSeuilsDAssiduitAdm73Component />} />
      <Route path="/p/uniportail_ann_es_universitaires_adm_40" element={<AnnEsUniversitairesAdm40Component />} />
      <Route path="/p/uniportail_bulletins_relev_s_officiels_adm_83" element={<BulletinsRelevSOfficielsAdm83Component />} />
      <Route path="/p/uniportail_calendrier_acad_mique_adm_41" element={<CalendrierAcadMiqueAdm41Component />} />
      <Route path="/p/uniportail_classes_adm_44" element={<ClassesAdm44Component />} />
      <Route path="/p/uniportail_connexion" element={<ConnexionComponent />} />
      <Route path="/p/uniportail_construction_d_emploi_du_temps_adm_64" element={<ConstructionDEmploiDuTempsAdm64Component />} />
      <Route path="/p/uniportail_cr_ation_d_enseignement_adm_53" element={<CrAtionDEnseignementAdm53Component />} />
      <Route path="/p/uniportail_cr_neaux_horaires_adm_61" element={<CrNeauxHorairesAdm61Component />} />
      <Route path="/p/uniportail_d_lib_rations_jurys_adm_82" element={<DLibRationsJurysAdm82Component />} />
      <Route path="/p/uniportail_d_tail_d_un_enseignement_adm_54" element={<DTailDUnEnseignementAdm54Component />} />
      <Route path="/p/uniportail_d_tails_d_un_compte_utilisateur" element={<DTailsDUnCompteUtilisateurComponent />} />
      <Route path="/p/uniportail_disponibilit_s_adm_62" element={<DisponibilitSAdm62Component />} />
      <Route path="/p/uniportail_feature_flags_adm_23" element={<FeatureFlagsAdm23Component />} />
      <Route path="/p/uniportail_feuille_d_appel_adm_71" element={<FeuilleDAppelAdm71Component />} />
      <Route path="/p/uniportail_fiche_d_taill_e_d_un_tudiant" element={<FicheDTaillEDUnTudiantComponent />} />
      <Route path="/p/uniportail_fiche_enseignant_adm_51" element={<FicheEnseignantAdm51Component />} />
      <Route path="/p/uniportail_gestion_des_annonces" element={<GestionDesAnnoncesComponent />} />
      <Route path="/p/uniportail_gestion_des_comptes_utilisateurs" element={<GestionDesComptesUtilisateursComponent />} />
      <Route path="/p/uniportail_gestion_des_enseignants" element={<GestionDesEnseignantsComponent />} />
      <Route path="/p/uniportail_gestion_des_facult_s" element={<GestionDesFacultSComponent />} />
      <Route path="/p/uniportail_gestion_des_notes_par_classe" element={<GestionDesNotesParClasseComponent />} />
      <Route path="/p/uniportail_groupes_d_une_vague_adm_46" element={<GroupesDUneVagueAdm46Component />} />
      <Route path="/p/uniportail_historique_acad_mique_adm_34" element={<HistoriqueAcadMiqueAdm34Component />} />
      <Route path="/p/uniportail_import_en_masse_csv_adm_35" element={<ImportEnMasseCsvAdm35Component />} />
      <Route path="/p/uniportail_inscription_annuelle_adm_33" element={<InscriptionAnnuelleAdm33Component />} />
      <Route path="/p/uniportail_jobs_int_grations_adm_24" element={<JobsIntGrationsAdm24Component />} />
      <Route path="/p/uniportail_journal_d_activit_du_compte_utilisateur" element={<JournalDActivitDuCompteUtilisateurComponent />} />
      <Route path="/p/uniportail_justificatifs_d_absence_adm_72" element={<JustificatifsDAbsenceAdm72Component />} />
      <Route path="/p/uniportail_maintenance_sauvegardes_adm_25" element={<MaintenanceSauvegardesAdm25Component />} />
      <Route path="/p/uniportail_mati_res_ue_ec_adm_52" element={<MatiResUeEcAdm52Component />} />
      <Route path="/p/uniportail_matrice_des_permissions_r_les" element={<MatriceDesPermissionsRLesComponent />} />
      <Route path="/p/uniportail_messagerie_demandes_administratives" element={<MessagerieDemandesAdministrativesComponent />} />
      <Route path="/p/uniportail_modifier_un_compte_utilisateur" element={<ModifierUnCompteUtilisateurComponent />} />
      <Route path="/p/uniportail_mon_profil_pr_f_rences" element={<MonProfilPrFRencesComponent />} />
      <Route path="/p/uniportail_niveaux_d_une_formation_adm_43" element={<NiveauxDUneFormationAdm43Component />} />
      <Route path="/p/uniportail_num_rotation_automatique_adm_22" element={<NumRotationAutomatiqueAdm22Component />} />
      <Route path="/p/uniportail_occurrences_modifications_adm_65" element={<OccurrencesModificationsAdm65Component />} />
      <Route path="/p/uniportail_param_tres" element={<ParamTresComponent />} />
      <Route path="/p/uniportail_politiques_de_r_tention_adm_27" element={<PolitiquesDeRTentionAdm27Component />} />
      <Route path="/p/uniportail_programme_curriculum_adm_47" element={<ProgrammeCurriculumAdm47Component />} />
      <Route path="/p/uniportail_r_f_rentiels_adm_21" element={<RFRentielsAdm21Component />} />
      <Route path="/p/uniportail_ressources_salles_adm_60" element={<RessourcesSallesAdm60Component />} />
      <Route path="/p/uniportail_saisie_validation_des_notes_adm_81" element={<SaisieValidationDesNotesAdm81Component />} />
      <Route path="/p/uniportail_sessions_actives_r_voquer" element={<SessionsActivesRVoquerComponent />} />
      <Route path="/p/uniportail_suivi_des_pr_sences_adm_70" element={<SuiviDesPrSencesAdm70Component />} />
      <Route path="/p/uniportail_tableau_de_bord_principal" element={<TableauDeBordPrincipalComponent />} />
      <Route path="/p/uniportail_tudiants_inscriptions" element={<TudiantsInscriptionsComponent />} />
      <Route path="/p/uniportail_vagues_d_une_classe_adm_45" element={<VaguesDUneClasseAdm45Component />} />
      <Route path="/p/uniportail_valuations_examens_adm_80" element={<ValuationsExamensAdm80Component />} />
      <Route path="/p/uniportail_versions_publication_adm_66" element={<VersionsPublicationAdm66Component />} />
      <Route path="/p/uniportail_workflows_adm_26" element={<WorkflowsAdm26Component />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
