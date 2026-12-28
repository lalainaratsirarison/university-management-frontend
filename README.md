# INEDIT Université — Frontend

La reconstruction repart de l’arborescence React, TypeScript et Vite du commit `868734e`. Les espaces administration, étudiant et enseignant utilisent le même système de composants avec une navigation adaptée aux petits écrans. La vitrine reprend le thème institutionnel Nuit Malagasy et Soleil d’Éveil.

Les quatre applications sont réalisées sur mocks jusqu’à la validation des écrans et parcours par le porteur du projet. Voir la [décision et les consignes frontend](../university-management-docs/25_Strategie_frontend_mocks_et_integration.md).

## Démarrage

À la racine de ce dépôt, installer les dépendances avec `npm install`, puis lancer les trois portails avec `npm run dev`. Ils s’ouvrent à la même adresse :

| Portail | Adresse |
| --- | --- |
| Administration | <http://localhost:5173/> |
| Enseignant | <http://localhost:5173/portail-enseignant/> |
| Étudiant | <http://localhost:5173/portail-etudiant/> |

Les données de démonstration ne sont partagées entre les portails qu’avec cette commande et ces adresses, car le navigateur sépare le stockage local par port. Les ports 5173, 5174 et 5175 doivent être libres. Ctrl+C arrête les trois serveurs.

Chaque application peut aussi être lancée seule. La vitrine se lance toujours à part.

| Application | Commande | Port |
| --- | --- | --- |
| Administration | `npm run dev:admin` | 5173 |
| Étudiant | `npm run dev:student` | 5174 |
| Enseignant | `npm run dev:teacher` | 5175 |
| Vitrine | `npm run dev:public` | 5176 |

`npm run typecheck` vérifie le TypeScript, `npm test` exécute Vitest et `npm run build` produit les quatre applications dans leurs dossiers `dist`. Les dépendances sont centralisées à la racine pour fonctionner sur le volume Windows décrit dans le suivi frontend, qui ne permet pas les liens des workspaces npm.

Les liens de la vitrine vers les écrans de connexion se configurent avec `VITE_ADMIN_PORTAL_URL`, `VITE_STUDENT_PORTAL_URL` et `VITE_TEACHER_PORTAL_URL`. En l’absence de configuration, ils pointent vers les adresses ouvertes par `npm run dev`.

## Premier parcours admin sur mocks

Lancer `npm run dev:admin` et ouvrir [l’écran de connexion](http://localhost:5173/connexion). Le bouton **Administration** remplit le formulaire avec un compte fictif qui peut gérer les utilisateurs. **Direction · lecture seule** remplit le formulaire avec un compte de consultation. Ces boutons laissent le formulaire à valider pour permettre de tester la connexion.

| Écran | Route |
| --- | --- |
| Connexion simulée | `/connexion` (`/login` redirige vers cette page) |
| Tableau de bord | `/` |
| Annuaire des comptes | `/utilisateurs` |
| Création en dialogue | `/utilisateurs/nouveau` |
| Fiche et attribution d’un rôle | `/utilisateurs/:id` |
| Modification | `/utilisateurs/:id/modifier` |

La session est conservée dans l’onglet. Les comptes, les modifications et les rôles sont enregistrés dans le stockage local du navigateur. Le profil administrateur permet de restaurer les données d’origine. Les invitations et le réglage 2FA sont simulés.

### Rôles et matrice

L’entrée [Rôles et permissions](http://localhost:5173/roles) donne accès au catalogue, à la création et à la fiche d’un rôle. Le catalogue affiche les permissions et les comptes associés. Un nouveau rôle commence sans droits. Désactiver un rôle conserve ses attributions et suspend ses droits simulés.

La [matrice](http://localhost:5173/roles/matrice) reprend le template Stitch. Filtrez par catégorie ou sélectionnez un rôle, puis enregistrez ou annulez vos modifications. Les rôles actifs alimentent les formulaires d’attribution. Le rôle Administrateur est protégé et le profil Direction de départ peut consulter les rôles et la matrice en lecture seule.

Les pages sont dans `apps/admin-web/src/pages/roles`. Les mocks et les composants des rôles sont dans `apps/admin-web/src/features/roles`. Le bouton de réinitialisation du profil restaure également les rôles et permissions.

### Sessions et journal d’audit

Dans l’admin, cliquez sur **Comptes et sécurité** pour afficher les utilisateurs, les rôles, les sessions et l’audit. **Scolarité** regroupe les étudiants et les facultés. **Pédagogie** regroupe l’emploi du temps, les notes et les examens.

| Écran | Route |
| --- | --- |
| Sessions utilisateurs | `/sessions` |
| Sessions d’un compte | `/utilisateurs/:id/sessions` |
| Mes sessions, depuis le profil | `/profil/sessions` |
| Journal d’audit global | `/audit` |
| Journal d’activité d’un compte | `/utilisateurs/:id/activite` |

La gestion des sessions reprend le template Stitch des sessions actives. Filtrez par compte, rôle, appareil ou statut, puis confirmez la révocation. La révocation en lot préserve la session utilisée. Le journal reprend les templates d’audit global et d’activité par compte, avec filtres, détail des événements et export CSV des résultats filtrés.

Les connexions, déconnexions, révocations et changements de comptes, rôles et permissions alimentent le journal de démonstration. Les sessions et les événements sont stockés dans le navigateur avec des adresses IP fictives. Le profil Administrateur peut réinitialiser ces données.

### Paramètres et référentiels

Le sous-menu **Administration** ouvre les [paramètres système](http://localhost:5173/parametres) et les [référentiels](http://localhost:5173/referentiels). Les paramètres modifiables couvrent l’identité de l’établissement, le domaine officiel, le fuseau horaire et trois préférences d’alerte. L’année académique, le SSO et la sauvegarde sont présentés en aperçu. Dans les six référentiels, les entrées peuvent être recherchées, ajoutées, modifiées, désactivées et réactivées. Leur code reste stable après création.

Les valeurs sont persistées dans le stockage local de la démonstration et les changements sont consignés dans le journal d’audit. Les droits de consultation et de modification sont disponibles dans la matrice. Le profil Administrateur permet de réinitialiser les valeurs.

### Numérotation automatique et feature flags

Le menu **Administration** contient aussi la [numérotation automatique](http://localhost:5173/numerotation) et les [feature flags](http://localhost:5173/feature-flags). Les séquences permettent de configurer le préfixe, le masque, l’état et le cycle de remise à zéro. L’aperçu calcule le prochain numéro. La simulation avance le compteur local et conserve les identifiants réservés, y compris après une remise à zéro manuelle.

Les feature flags permettent de créer une clé par environnement, de sélectionner une cible et de changer son état. **Production** et **Staging** sont des étiquettes de la démonstration. Les changements sont conservés dans le navigateur et inscrits au journal d’audit. Les droits de consultation et de modification figurent dans la matrice.

### Jobs, intégrations et maintenance

Dans **Administration**, [Jobs et intégrations](http://localhost:5173/jobs-integrations) affiche les tâches planifiées, leurs exécutions et les connecteurs de démonstration. La relance de la tâche de sauvegarde ajoute un point de restauration incrémentiel dans [Maintenance et sauvegardes](http://localhost:5173/maintenance).

La maintenance permet de créer des sauvegardes simulées, de filtrer l’historique, de télécharger des manifestes JSON de démonstration et de tester un point de restauration. Le mode maintenance et les nettoyages modifient l’état du mock. Les résultats sont persistés localement et les actions sont inscrites au journal d’audit simulé.

### Workflows et politiques de rétention

Le menu **Administration** contient les [workflows](http://localhost:5173/workflows) et les [politiques de rétention](http://localhost:5173/retention). Les workflows permettent de créer un circuit, de choisir ses rôles, de configurer les délais et les transitions et de dupliquer une étape intermédiaire. La duplication insère une étape dans le parcours et lui transmet les transitions sortantes.

Les politiques de rétention définissent les durées et l’archivage, l’anonymisation ou la suppression après approbation. La simulation estime le nombre d’éléments fictifs concernés et conserve son résultat dans l’historique de la règle. Les modifications et simulations sont consignées dans le journal d’audit local.

### Gestion des étudiants

Dans **Scolarité**, la [liste des étudiants](http://localhost:5173/etudiants) permet de chercher un dossier et de combiner les filtres d’année académique, de faculté, de statut étudiant et de statut d’inscription. La [fiche détaillée de Léa Moreau](http://localhost:5173/etudiants/ETU-2401848) illustre les coordonnées, l’historique des inscriptions, les notes, l’assiduité et les pièces de démonstration. Les filtres sont conservés au retour à la liste.

Le droit de consultation des dossiers étudiants donne accès aux deux écrans. Les profils, inscriptions, notes, relevés d’assiduité et documents sont fictifs.

### Inscription annuelle et historique académique

Sous **Scolarité**, l’[inscription annuelle](http://localhost:5173/inscriptions-annuelles) permet de choisir l’année, la formation, le niveau, la classe, la vague et le groupe. La confirmation complète un dossier en attente ou réserve une place sur une nouvelle année, avec un seul dossier d’inscription par étudiant et par année dans la démonstration.

L’[historique académique](http://localhost:5173/historique-academique) rassemble les admissions, inscriptions et validations dans une chronologie filtrable par année. La fiche étudiante ouvre ces écrans sur le dossier courant. Les inscriptions validées sont conservées dans le navigateur et inscrites au journal d’audit local.

### Création, modification et import des dossiers étudiants

Le menu **Scolarité → Étudiants** ouvre le formulaire de création et la fiche permet de modifier les données administratives. Un nouveau dossier reçoit un matricule de démonstration et une inscription en attente. L’[import CSV](http://localhost:5173/etudiants/import) propose un modèle UTF-8, la correspondance des colonnes, la validation des données et un rapport par ligne. Les lignes valides rejoignent la même liste que les créations manuelles. Les changements sont conservés dans le navigateur et le profil permet une remise à zéro.

## Analyse du projet

La documentation définit 16 modules fonctionnels et quatre applications frontend. Le backend FastAPI organise les fonctionnalités en 13 contextes métier. Son routeur v1 expose notamment l’identité, les paramètres, la structure académique, les inscriptions, les enseignants, les emplois du temps, la présence, les examens, la finance, les documents, la communication et les statistiques. Le contexte `assessment` est présent dans l’arborescence. Le routeur principal examiné n’expose pas de route dédiée à ce contexte ni de route publique pour le site vitrine. Les applications de cette refonte présentent des données d’exemple. Les formulaires de démonstration n’appellent pas le backend.

| Périmètre des docs | Traduction dans la refonte |
| --- | --- |
| Module 1, site institutionnel | Accueil React par sections, formations, admissions, vie du campus, actualités et accès aux portails |
| Modules 2 et 16, identité et administration | Écran de connexion, profil et apparence, navigation et composants de formulaire |
| Modules 3 à 7, dossiers et référentiels académiques | Liste des étudiants filtrable, triable et paginée, détail en dialogue, facultés et cours d’exemple |
| Modules 8 à 11, emplois du temps, présences, notes et examens | Aperçus des activités dans les portails, indicateurs, états et listes de cours |
| Modules 12 et 13, paiements et documents | Composants de formulaires et d’états, aperçu de la demande de document |
| Modules 14 et 15, communication et tableaux de bord | Annonces d’exemple, dialogue de rédaction, cartes KPI et indicateurs |

Références du projet • [architecture technique](../university-management-docs/02_Architecture_technique_globale.md) · [suivi des sprints frontend](../university-management-docs/SPRINTS_FRONTEND.md) · [routeur v1](../university-management-backend/app/api/v1/router.py)

## Organisation des sources

Chaque écran accessible par une route a un fichier dédié dans `apps/<application>/src/pages`. `App.tsx` déclare les routes, les pages, les layouts et les providers de l’application. Les pages assemblent les composants. Les layouts définissent la structure commune et la navigation. Les formulaires réutilisés, les modèles et les mocks restent près de leur domaine. Les sections de la vitrine restent des composants de `HomePage.tsx`.

Exemples · [Connexion admin](apps/admin-web/src/pages/LoginPage.tsx) · [Fiche utilisateur](apps/admin-web/src/pages/accounts/AccountDetailPage.tsx) · [Tableau de bord étudiant](apps/student-web/src/pages/DashboardPage.tsx) · [Accueil vitrine](apps/public-web/src/pages/HomePage.tsx)

## Système de composants

Les styles et variables de Campus Moderne se trouvent dans [packages/ui/src/styles](packages/ui/src/styles). Les portails importent la même feuille et les mêmes composants React. Le thème clair, sombre ou système se règle dans le profil. La barre latérale flottante est remplacée par une navigation basse sur petit écran.

Les composants se trouvent dans [packages/ui/src/components](packages/ui/src/components).

| Dossier | Exemples |
| --- | --- |
| [actions](packages/ui/src/components/actions) | `Button`, `ActionMenu` |
| [forms](packages/ui/src/components/forms) | `Input`, `Select`, `Textarea`, `FileInput` |
| [feedback](packages/ui/src/components/feedback) | `Dialog`, `Alert`, `Toast`, `Spinner` |
| [data-display](packages/ui/src/components/data-display) | `Badge`, `DataTable`, `Avatar`, `Metric` |
| [surfaces](packages/ui/src/components/surfaces) | `Card`, `Panel`, `PageHeader` |
| [navigation](packages/ui/src/components/navigation) | `Tabs`, `Breadcrumb` |

Dans les applications, importez les composants via le [point d’entrée public](packages/ui/src/index.ts), par exemple `import { Button, Input } from "@university/ui"`.

Le [catalogue admin](http://localhost:5173/composants) couvre les boutons, statuts, cartes, champs, choix multiples, fichiers, curseurs, onglets, accordéons, dialogues, infobulles, notifications, états de chargement, avatars et graphiques. Les 108 fichiers HTML Stitch servent de références de design. Les écrans de la refonte illustrent les composants communs et les trois tableaux de bord.

Sources du design • [Campus Moderne](../templates/stitch_plateforme_de_gestion/campus_moderne/DESIGN.md) · [barre latérale](../templates/stitch_plateforme_de_gestion/menu_lateral/DESIGN.md) · [catalogue Stitch](../templates/stitch_plateforme_de_gestion/uniportail_composants_variants/code.html) · [vitrine](../templates/site-vitrine/index.html)
