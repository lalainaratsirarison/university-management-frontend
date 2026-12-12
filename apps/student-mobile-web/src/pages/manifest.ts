// Manifeste des pages du projet (source de vérité des routes)
export const pages = [
  {
    "folder": "uniportail_mobile_connexion",
    "component": "MobileConnexionComponent",
    "domain": "auth",
    "title": "UniPortail — Connexion",
    "status": "page",
    "route": "/p/uniportail_mobile_connexion"
  },
  {
    "folder": "uniportail_mobile_mes_examens_convocations_etu_05",
    "component": "MobileMesExamensConvocationsEtu05Component",
    "domain": "examination",
    "title": "UniPortail — Mes examens &amp; Convocations",
    "status": "page",
    "route": "/p/uniportail_mobile_mes_examens_convocations_etu_05"
  },
  {
    "folder": "uniportail_mobile_mes_notes_r_sultats_etu_04",
    "component": "MobileMesNotesRSultatsEtu04Component",
    "domain": "teaching",
    "title": "UniPortail — Mes notes &amp; Résultats",
    "status": "page",
    "route": "/p/uniportail_mobile_mes_notes_r_sultats_etu_04"
  },
  {
    "folder": "uniportail_mobile_mon_emploi_du_temps_etu_02",
    "component": "MobileMonEmploiDuTempsEtu02Component",
    "domain": "scheduling",
    "title": "UniPortail — Mon emploi du temps",
    "status": "page",
    "route": "/p/uniportail_mobile_mon_emploi_du_temps_etu_02"
  },
  {
    "folder": "uniportail_mobile_mot_de_passe_oubli",
    "component": "MobileMotDePasseOubliComponent",
    "domain": "auth",
    "title": "UniPortail — Mot de passe oublié",
    "status": "page",
    "route": "/p/uniportail_mobile_mot_de_passe_oubli"
  },
  {
    "folder": "uniportail_mobile_tableau_de_bord_tudiant_etu_01",
    "component": "MobileTableauDeBordTudiantEtu01Component",
    "domain": "students",
    "title": "UniPortail — Tableau de bord Étudiant",
    "status": "page",
    "route": "/p/uniportail_mobile_tableau_de_bord_tudiant_etu_01"
  }
] as const;
