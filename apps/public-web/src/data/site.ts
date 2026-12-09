/**
 * Données de démonstration du site vitrine.
 * À remplacer par la Public API (FastAPI) quand les endpoints seront prêts —
 * la structure imite volontairement les entités documentées (Formation, Article, Event).
 * Aucune donnée sensible ici ; contenu purement public.
 */

export type Domaine = "DROIT" | "INFORMATIQUE" | "TOURISME" | "GESTION";
export type Diplome = "LICENCE" | "MASTER";

export interface Formation {
  id: string;
  code: string;
  slug: string;
  nom: string;
  domaine: Domaine;
  diplome: Diplome;
  description: string;
  objectifs: string[];
  conditions: string[];
  debouches: string[];
  duree: string;
  modalite: string;
  capacite: number;
}

export const DOMAINES: { key: Domaine; label: string; description: string; color: string; icon: string }[] = [
  { key: "DROIT", label: "Droit", description: "Droit privé, droit public, sciences criminelles", color: "bg-primary-800", icon: "scale" },
  { key: "INFORMATIQUE", label: "Informatique", description: "Génie logiciel, réseaux, data & intelligence artificielle", color: "bg-info", icon: "cpu" },
  { key: "TOURISME", label: "Tourisme", description: "Tourisme durable, hôtellerie, gestion culturelle", color: "bg-accent-500", icon: "compass" },
  { key: "GESTION", label: "Gestion", description: "Management, finance, entrepreneuriat", color: "bg-success", icon: "briefcase" },
];

export const formations: Formation[] = [
  {
    id: "f-droit-l",
    code: "DR-L1",
    slug: "droit/licence",
    nom: "Licence en Droit",
    domaine: "DROIT",
    diplome: "LICENCE",
    description:
      "Une formation fondamentale en droit privé et public, conjuguant rigueur juridique et ouverture sur les réalités malgaches et internationales.",
    objectifs: [
      "Maîtriser les fondements du droit civil, pénal et administratif",
      "Développer l'analyse et l'argumentation juridiques",
      "Préparer la pratique en cabinet, entreprise ou administration",
    ],
    conditions: ["Baccalauréat (toutes séries)", "Dossier de candidature complet", "Entretien de motivation"],
    debouches: ["Clerc d'huissier", "Juriste d'entreprise", "Assistant notarial", "Administration publique"],
    duree: "3 ans (6 semestres)",
    modalite: "Présentiel",
    capacite: 60,
  },
  {
    id: "f-droit-m",
    code: "DR-M2",
    slug: "droit/master",
    nom: "Master en Droit des Affaires",
    domaine: "DROIT",
    diplome: "MASTER",
    description:
      "Une spécialisation avancée en droit des affaires et du numérique, tournée vers les carrières de conseil et d'entreprise.",
    objectifs: [
      "Approfondir le droit des sociétés, des contrats et de la fiscalité",
      "Traiter les enjeux juridiques du numérique et de la data",
      "Conduire une recherche appliquée de niveau master",
    ],
    conditions: ["Licence en droit ou équivalent", "Dossier + entretien spécialisé"],
    debouches: ["Juriste corporate", "Conseil fiscal", "Compliance officer"],
    duree: "2 ans (4 semestres)",
    modalite: "Présentiel",
    capacite: 25,
  },
  {
    id: "f-info-l",
    code: "INF-L1",
    slug: "informatique/licence",
    nom: "Licence en Informatique",
    domaine: "INFORMATIQUE",
    diplome: "LICENCE",
    description:
      "Développement logiciel, réseaux et bases de données : une base solide, orientée pratique et projets réels dès la première année.",
    objectifs: [
      "Programmer en Python, Java et JavaScript",
      "Concevoir et sécuriser des applications web",
      "Administrer réseaux et bases de données",
    ],
    conditions: ["Baccalauréat scientifique (C, D ou équivalent)", "Dossier + test de logique"],
    debouches: ["Développeur web", "Technicien réseau", "Analyste programmeur"],
    duree: "3 ans (6 semestres)",
    modalite: "Présentiel",
    capacite: 80,
  },
  {
    id: "f-info-m",
    code: "INF-M2",
    slug: "informatique/master",
    nom: "Master en Génie Logiciel & Data",
    domaine: "INFORMATIQUE",
    diplome: "MASTER",
    description:
      "Architecture logicielle, cloud, intelligence artificielle : former des ingénieurs capables de concevoir les systèmes numériques de demain.",
    objectifs: [
      "Architecturer des applications distribuées et cloud-native",
      "Appliquer le machine learning à des données réelles",
      "Encadrer des projets logiciels de bout en bout",
    ],
    conditions: ["Licence en informatique ou équivalent", "Dossier + entretien technique"],
    debouches: ["Ingénieur logiciel", "Data scientist", "DevOps", "Architecte cloud"],
    duree: "2 ans (4 semestres)",
    modalite: "Présentiel",
    capacite: 30,
  },
  {
    id: "f-tour-l",
    code: "TUR-L1",
    slug: "tourisme/licence",
    nom: "Licence en Tourisme",
    domaine: "TOURISME",
    diplome: "LICENCE",
    description:
      "Tourisme durable, culture et hospitalité : valoriser le patrimoine malgache avec professionnalisme et éthique.",
    objectifs: [
      "Comprendre l'écosystème touristique national et régional",
      "Maîtriser l'accueil, la logistique et la médiation culturelle",
      "Promouvoir un tourisme responsable",
    ],
    conditions: ["Baccalauréat (toutes séries)", "Dossier + entretien de motivation"],
    debouches: ["Agent de voyages", "Chargé de mission culturelle", "Guide-conférencier"],
    duree: "3 ans (6 semestres)",
    modalite: "Présentiel",
    capacite: 50,
  },
  {
    id: "f-tour-m",
    code: "TUR-M2",
    slug: "tourisme/master",
    nom: "Master en Gestion du Tourisme Durable",
    domaine: "TOURISME",
    diplome: "MASTER",
    description:
      "Stratégie, écotourisme et gestion de destinations : pour diriger des structures touristiques innovantes et durables.",
    objectifs: [
      "Élaborer des stratégies de destination durable",
      "Piloter la performance et le marketing territorial",
      "Manager des équipes pluriculturelles",
    ],
    conditions: ["Licence en tourisme ou gestion", "Dossier + entretien"],
    debouches: ["Directeur d'agence", "Chef de projet écotourisme", "Consultant en tourisme"],
    duree: "2 ans (4 semestres)",
    modalite: "Présentiel",
    capacite: 20,
  },
  {
    id: "f-ges-l",
    code: "GES-L1",
    slug: "gestion/licence",
    nom: "Licence en Gestion",
    domaine: "GESTION",
    diplome: "LICENCE",
    description:
      "Comptabilité, finance et management : les fondamentaux de l'entreprise, adaptés au contexte économique malgache et régional.",
    objectifs: [
      "Maîtriser la comptabilité et la finance d'entreprise",
      "Piloter les fonctions commerciales et humaines",
      "Développer l'esprit entrepreneurial",
    ],
    conditions: ["Baccalauréat (toutes séries)", "Dossier + test de logique"],
    debouches: ["Comptable", "Assistant manager", "Chargé de clientèle"],
    duree: "3 ans (6 semestres)",
    modalite: "Présentiel",
    capacite: 80,
  },
  {
    id: "f-ges-m",
    code: "GES-M2",
    slug: "gestion/master",
    nom: "Master en Management & Entrepreneuriat",
    domaine: "GESTION",
    diplome: "MASTER",
    description:
      "Stratégie, finance et création d'entreprise : pour diriger, transformer et entreprendre dans un monde en mutation.",
    objectifs: [
      "Élaborer des stratégies de croissance",
      "Structurer et financer une création d'entreprise",
      "Manager la performance et le changement",
    ],
    conditions: ["Licence en gestion, économie ou équivalent", "Dossier + entretien"],
    debouches: ["Chef de projet", "Entrepreneur", "Consultant en gestion"],
    duree: "2 ans (4 semestres)",
    modalite: "Présentiel",
    capacite: 30,
  },
];

export function getFormation(slug: string) {
  return formations.find((f) => f.slug === slug);
}

export const valeurs = [
  { titre: "Excellence académique", description: "Des enseignements exigeants, évalués en continu, pour des diplômes qui ont du sens." },
  { titre: "Intégrité", description: "L'honnêteté intellectuelle et la transparence guident chaque décision, du jury au bulletin." },
  { titre: "Innovation", description: "Le numérique et les méthodes actives transforment les apprentissages, pas seulement les outils." },
  { titre: "Ancrage national, ouverture mondiale", description: "Fier d'être malgache, ouvert sur l'océan Indien et le monde." },
];

export const stats = [
  { value: "4", label: "Domaines de formation" },
  { value: "8+", label: "Filières Licence & Master" },
  { value: "94%", label: "Insertion professionnelle" },
  { value: "1:15", label: "Ratio enseignant / étudiant" },
];

export const pourquoiInedit = [
  { title: "Encadrement rapproché", description: "Des petits groupes et un tutorat individualisé : personne ne se perd dans la masse.", icon: "users" },
  { title: "Projets réels dès le 1er semestre", description: "On apprend en produisant : cas d'entreprise, moot courts, sites web, plans de gestion.", icon: "rocket" },
  { title: "Numérique par défaut", description: "Portail étudiant, notes en ligne, emplois du temps temps réel : une université connectée.", icon: "monitor" },
  { title: "Diplômes adaptés au marché", description: "Les maquettes sont co-construites avec les entreprises et institutions partenaires.", icon: "award" },
];

export interface Article {
  id: string;
  titre: string;
  slug: string;
  extrait: string;
  date: string;
  categorie: string;
  auteur: string;
  featured?: boolean;
  contenu: string[];
}

export const articles: Article[] = [
  {
    id: "a1",
    titre: "Rentrée académique 2025 : les inscriptions sont ouvertes",
    slug: "rentree-2025-inscriptions-ouvertes",
    extrait: "Candidatures en ligne, nouveaux parcours, bourses au mérite : tout ce qu'il faut savoir pour nous rejoindre cette année.",
    date: "2025-09-01",
    categorie: "Institution",
    auteur: "Service Communication",
    featured: true,
    contenu: [
      "L'INEDIT Université ouvre ses inscriptions pour la rentrée académique 2025. Les candidatures se font exclusivement en ligne, via le portail dédié, en moins de 15 minutes.",
      "Quatre domaines sont proposés : Droit, Informatique, Tourisme et Gestion, chacun décliné en Licence et Master. Les candidats peuvent suivre l'état de leur dossier en temps réel grâce à leur compte candidat.",
      "Cette année, l'université renforce son dispositif de bourses au mérite et lance deux nouvelles spécialités de master en génie logiciel et en gestion du tourisme durable.",
    ],
  },
  {
    id: "a2",
    titre: "Les étudiants en informatique primés au hackathon national",
    slug: "hackathon-national-prix",
    extrait: "L'équipe de l'INEDIT décroche le premier prix du hackathon national avec une plateforme d'alerte citoyenne.",
    date: "2025-08-14",
    categorie: "Vie étudiante",
    auteur: "Club Informatique",
    contenu: [
      "Face à 24 équipes venues de tout le pays, les étudiants de Master Génie Logiciel ont convaincu le jury avec une plateforme d'alerte citoyenne pensée pour les zones à connectivité limitée.",
      "Le projet, développé en 48 heures, fonctionne en mode hors-ligne avec synchronisation différée — un vrai besoin terrain. Il sera incubé au sein de l'université l'année prochaine.",
    ],
  },
  {
    id: "a3",
    titre: "Nouveau partenariat avec la chambre de commerce",
    slug: "partenariat-chambre-commerce",
    extrait: "Stages, alternance et insertion : un accord renforce le pont entre les enseignements et l'entreprise.",
    date: "2025-07-02",
    categorie: "Partenariat",
    auteur: "Direction des études",
    contenu: [
      "Cet accord ouvre des stages garantis pour les étudiants en gestion et droit, ainsi qu'un programme de mentors animé par des chefs d'entreprise.",
      "Les maquettes pédagogiques seront revues chaque année avec la chambre pour rester alignées sur les besoins réels du marché.",
    ],
  },
  {
    id: "a4",
    titre: "Semaine de l'innovation : 3 jours d'ateliers et de conférences",
    slug: "semaine-innovation-2025",
    extrait: "Intelligence artificielle, entrepreneuriat et droit du numérique au programme de cette édition exceptionnelle.",
    date: "2025-06-10",
    categorie: "Événement",
    auteur: "Service Communication",
    contenu: [
      "Pendant trois jours, enseignants-chercheurs, professionnels et étudiants animeront ateliers et conférences ouverts à tous.",
      "Le clou de l'édition : un atelier d'IA appliquée aux langues malgaches, coordonné par le département informatique.",
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export const evenements = [
  { date: "15 OCT", titre: "Journée portes ouvertes", lieu: "Campus principal — 9h à 17h", type: "Admission" },
  { date: "22 OCT", titre: "Conférence : droit du numérique", lieu: "Amphithéâtre A — 15h", type: "Conférence" },
  { date: "05 NOV", titre: "Hackathon INEDIT #4", lieu: "Laboratoire Info — 48h non-stop", type: "Concours" },
  { date: "12 NOV", titre: "Forum entreprises", lieu: "Hall central — toute la journée", type: "Recrutement" },
];

export const galerie = [
  { titre: "Amphithéâtre flambant neuf", classe: "from-primary-800 to-primary-600", span: "sm:col-span-2 sm:row-span-2" },
  { titre: "Laboratoire informatique", classe: "from-info to-primary-700", span: "" },
  { titre: "Bibliothèque universitaire", classe: "from-accent-500 to-accent-700", span: "" },
  { titre: "Espace de vie étudiante", classe: "from-success to-info", span: "" },
  { titre: "Moot court — salle de plaidoirie", classe: "from-primary-700 to-slate-800", span: "" },
];

export const contactInfo = {
  adresse: "Lot II J, Antananarivo, Madagascar",
  telephone: "+261 34 00 000 00",
  email: "contact@inedit.mg",
  horaires: "Lundi – Vendredi : 8h – 17h | Samedi : 8h – 12h",
};
