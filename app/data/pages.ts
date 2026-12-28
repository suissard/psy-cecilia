/** Titre et description de chaque page : ce que Google affiche dans ses résultats. */
export type Page = { path: string; titre: string; description: string; nom: string };

export const pages: Page[] = [
  {
    path: "/",
    nom: "Accueil",
    titre: "Psychologue à Saint-Nazaire et Carquefou | Cécilia Chefgros",
    description:
      "Cécilia Chefgros, psychologue à Saint-Nazaire et Carquefou (44). Enfants, adolescents, adultes, familles, EMDR. Séance d’1 h à 50 €. Tél. 07 70 05 26 26.",
  },
  {
    path: "/psychologue-saint-nazaire/",
    nom: "Cabinet de Saint-Nazaire",
    titre: "Psychologue à Saint-Nazaire (44600) | Cécilia Chefgros",
    description:
      "Psychologue au 30 rue Claude Bernard à Saint-Nazaire : enfants, adolescents, adultes et familles. EMDR, séance d’1 h à 50 €. Rendez-vous au 07 70 05 26 26.",
  },
  {
    path: "/psychologue-carquefou/",
    nom: "Cabinet de Carquefou",
    titre: "Psychologue à Carquefou (44470) | Cécilia Chefgros",
    description:
      "Psychologue à la Maison médicale de la Madeleine à Carquefou, près de Nantes : enfants, adolescents, adultes, familles. Séance à 50 €. Tél. 07 70 05 26 26.",
  },
  {
    path: "/psychologue-enfant-adolescent/",
    nom: "Enfants et adolescents",
    titre: "Psychologue pour enfant et adolescent, Saint-Nazaire et Carquefou",
    description:
      "Angoisse scolaire, colères, sommeil, séparation, deuil : consultations pour enfants et adolescents à Saint-Nazaire et Carquefou. Séance d’1 h à 50 €.",
  },
  {
    path: "/parentalite-famille/",
    nom: "Parents et familles",
    titre: "Parentalité et famille : psychologue, Saint-Nazaire et Carquefou",
    description:
      "Épuisement parental, tensions à la maison, communication difficile : un accompagnement des parents et des familles à Saint-Nazaire et Carquefou.",
  },
  {
    path: "/psychologue-adulte/",
    nom: "Adultes",
    titre: "Psychologue pour adulte : anxiété, stress | Saint-Nazaire, Carquefou",
    description:
      "Anxiété, surcharge mentale, estime de soi, transition de vie : consultations pour adultes à Saint-Nazaire et Carquefou. Séance d’1 h à 50 €.",
  },
  {
    path: "/emdr/",
    nom: "EMDR",
    titre: "EMDR à Saint-Nazaire et Carquefou | Cécilia Chefgros, psychologue",
    description:
      "Comprendre l’EMDR : pour qui, comment se passe une séance, à quoi s’attendre. Avec une psychologue à Saint-Nazaire et Carquefou (Loire-Atlantique).",
  },
  {
    path: "/tarifs-mon-soutien-psy/",
    nom: "Tarifs et remboursement",
    titre: "Tarif et remboursement Mon soutien psy | Cécilia Chefgros",
    description:
      "Psychologue conventionnée CPAM pour Mon soutien psy. Séance à 50 € : 60 % Assurance Maladie, 40 % mutuelle, 12 séances par an, sans ordonnance.",
  },
  {
    path: "/mentions-legales/",
    nom: "Mentions légales",
    titre: "Mentions légales | Cécilia Chefgros, psychologue",
    description: "Mentions légales du site de Cécilia Chefgros, psychologue à Saint-Nazaire et Carquefou.",
  },
  {
    path: "/confidentialite/",
    nom: "Confidentialité",
    titre: "Politique de confidentialité | Cécilia Chefgros, psychologue",
    description: "Données personnelles, secret professionnel et cookies sur le site de Cécilia Chefgros, psychologue.",
  },
];

export const page = (path: string) => pages.find((p) => p.path === path)!;
