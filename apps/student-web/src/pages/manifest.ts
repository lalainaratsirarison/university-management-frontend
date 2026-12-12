// Manifeste des pages du projet (source de vérité des routes)
export const pages = [
  {
    "folder": "uniportail_assiduit_de_l_tudiant",
    "component": "AssiduitDeLTudiantComponent",
    "domain": "students",
    "title": "UniPortail — Assiduité de Léa Moreau",
    "status": "page",
    "route": "/p/uniportail_assiduit_de_l_tudiant"
  },
  {
    "folder": "uniportail_documents_administratifs_de_l_tudiant",
    "component": "DocumentsAdministratifsDeLTudiantComponent",
    "domain": "students",
    "title": "UniPortail — Documents administratifs | Léa Moreau",
    "status": "page",
    "route": "/p/uniportail_documents_administratifs_de_l_tudiant"
  },
  {
    "folder": "uniportail_emploi_du_temps_cours",
    "component": "EmploiDuTempsCoursComponent",
    "domain": "scheduling",
    "title": "UniPortail — Emploi du temps &amp; Cours",
    "status": "page",
    "route": "/p/uniportail_emploi_du_temps_cours"
  },
  {
    "folder": "uniportail_mes_cours_supports_etu_03",
    "component": "MesCoursSupportsEtu03Component",
    "domain": "general",
    "title": "UniPortail — Mes cours &amp; Supports",
    "status": "page",
    "route": "/p/uniportail_mes_cours_supports_etu_03"
  },
  {
    "folder": "uniportail_mes_d_marches_profil_etu_07",
    "component": "MesDMarchesProfilEtu07Component",
    "domain": "general",
    "title": "ETU-07 · Mes démarches &amp; Profil",
    "status": "page",
    "route": "/p/uniportail_mes_d_marches_profil_etu_07"
  },
  {
    "folder": "uniportail_mes_examens_convocations_etu_05",
    "component": "MesExamensConvocationsEtu05Component",
    "domain": "examination",
    "title": "UniPortail — Mes examens &amp; Convocations",
    "status": "page",
    "route": "/p/uniportail_mes_examens_convocations_etu_05"
  },
  {
    "folder": "uniportail_mes_notes_r_sultats_etu_04",
    "component": "MesNotesRSultatsEtu04Component",
    "domain": "teaching",
    "title": "UniPortail — Mes notes &amp; Résultats",
    "status": "page",
    "route": "/p/uniportail_mes_notes_r_sultats_etu_04"
  },
  {
    "folder": "uniportail_mon_assiduit_justificatifs_etu_06",
    "component": "MonAssiduitJustificatifsEtu06Component",
    "domain": "attendance",
    "title": "ETU-06 · Mon assiduité &amp; Justificatifs",
    "status": "page",
    "route": "/p/uniportail_mon_assiduit_justificatifs_etu_06"
  },
  {
    "folder": "uniportail_mon_emploi_du_temps_etu_02",
    "component": "MonEmploiDuTempsEtu02Component",
    "domain": "scheduling",
    "title": "ETU-02 · Mon emploi du temps",
    "status": "page",
    "route": "/p/uniportail_mon_emploi_du_temps_etu_02"
  },
  {
    "folder": "uniportail_notes_examens_r_sultats",
    "component": "NotesExamensRSultatsComponent",
    "domain": "teaching",
    "title": "UniPortail — Notes, Examens &amp; Résultats",
    "status": "page",
    "route": "/p/uniportail_notes_examens_r_sultats"
  },
  {
    "folder": "uniportail_relev_de_notes_d_taill",
    "component": "RelevDeNotesDTaillComponent",
    "domain": "teaching",
    "title": "UniPortail — Relevé de notes · Léa Moreau",
    "status": "page",
    "route": "/p/uniportail_relev_de_notes_d_taill"
  },
  {
    "folder": "uniportail_tableau_de_bord_tudiant_etu_01",
    "component": "TableauDeBordTudiantEtu01Component",
    "domain": "students",
    "title": "ETU-01 · Tableau de bord Étudiant",
    "status": "page",
    "route": "/p/uniportail_tableau_de_bord_tudiant_etu_01"
  }
] as const;
