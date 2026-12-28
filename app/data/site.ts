/**
 * Toutes les informations du cabinet sont ici.
 * `null` = information à fournir : elle n'est pas affichée sur le site,
 * et `npm run build` rappelle ce qui manque.
 */

export type Cabinet = {
  slug: "saint-nazaire" | "carquefou";
  path: string;
  ville: string;
  principal: boolean;
  lieu: string | null;
  rue: string;
  codePostal: string;
  geo: { lat: number; lng: number };
  /** Format affiché, ex. "Lundi et mardi, 9 h – 19 h" */
  horaires: string | null;
  /** Format schema.org, ex. ["Mo,Tu 09:00-19:00"] */
  horairesSchema: string[] | null;
  /** Étage, code, parking, accès PMR… */
  acces: string | null;
  /** Lien de la fiche Google Business Profile */
  ficheGoogle: string | null;
  communesProches: string[];
};

export const site = {
  /**
   * Adresse du site, sans / final. Les liens et les images en dépendent :
   * avec un domaine, ex. "https://www.exemple.fr", il suffit de changer cette ligne.
   */
  url: "https://suissard.github.io/psy-cecilia" as string | null,
  nom: "Cécilia Chefgros",
  telephone: "07 70 05 26 26",
  telephoneLien: "+33770052626",
  email: "chefgros.cecilia@gmail.com",
  /** Photo transmise à Google (le portrait de l'accueil est cecilia-chefgros.webp) */
  portrait: "/cecilia-chefgros.jpg",
  rpps: "10008677246" as string | null,
  siret: "753 641 828 00029" as string | null,
  /** Ex. "Entrepreneur individuel (EI)" */
  statutJuridique: "Entrepreneur individuel (EI), micro-entreprise" as string | null,
  /** Adresse déclarée à l'INSEE, celle du SIRET */
  siege: "30 rue Claude Bernard, 44600 Saint-Nazaire" as string | null,
  hebergeur: "GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis" as string | null,
  /** Profils officiels (annuaire santé, Doctolib, LinkedIn…) */
  profils: [] as string[],
};

/** Dossier où le site est publié : "/psy-cecilia/" sur GitHub Pages, "/" avec un domaine. */
export const base = site.url ? new URL(site.url).pathname.replace(/\/*$/, "/") : "/";

/** Adresse d'un fichier de public/, ex. fichier("arbre.svg") */
export const fichier = (nom: string) => base + nom;

export const cabinets: Cabinet[] = [
  {
    slug: "saint-nazaire",
    path: "/psychologue-saint-nazaire/",
    ville: "Saint-Nazaire",
    principal: true,
    lieu: null,
    rue: "30 rue Claude Bernard",
    codePostal: "44600",
    geo: { lat: 47.258249, lng: -2.231901 },
    horaires: "Mardi, jeudi et vendredi: 10 h – 19 h",
    horairesSchema: ["Tu,Th,Fr 10:00-19:00"],
    acces: null,
    ficheGoogle: null,
    communesProches: ["Pornichet", "La Baule-Escoublac", "Trignac", "Montoir-de-Bretagne", "Saint-André-des-Eaux"],
  },
  {
    slug: "carquefou",
    path: "/psychologue-carquefou/",
    ville: "Carquefou",
    principal: false,
    lieu: "Maison médicale de la Madeleine",
    rue: "6 avenue de l’Arquebusier",
    codePostal: "44470",
    geo: { lat: 47.277642, lng: -1.48628 },
    horaires: "Mercredi: 10 h – 19 h",
    horairesSchema: ["We 10:00-19:00"],
    acces: null,
    ficheGoogle: null,
    communesProches: ["Sainte-Luce-sur-Loire", "Thouaré-sur-Loire", "La Chapelle-sur-Erdre", "Sucé-sur-Erdre", "Nantes"],
  },
];

export const adresse = (c: Cabinet) =>
  [c.lieu, c.rue, `${c.codePostal} ${c.ville}`].filter(Boolean).join(", ");

const lieuGoogle = (c: Cabinet) => encodeURIComponent(`${c.rue}, ${c.codePostal} ${c.ville}`);

export const itineraire = (c: Cabinet) =>
  `https://www.google.com/maps/dir/?api=1&destination=${lieuGoogle(c)}`;

export const carteGoogle = (c: Cabinet) =>
  `https://maps.google.com/maps?q=${lieuGoogle(c)}&hl=fr&z=15&output=embed`;

/** SMS pré-rempli : la personne complète chaque ligne avant d'envoyer. */
export const lienSms = (lieu?: string) => {
  const message = [
    "Bonjour, je souhaite prendre rendez-vous.",
    "Ma demande : ",
    lieu ? `Lieu souhaité : ${lieu}` : "Lieu souhaité (Saint-Nazaire, Carquefou ou par téléphone) : ",
    "Mes disponibilités (entre 10 h et 19 h) : ",
  ].join("\n");
  // « ?& » : iPhone et Android n'attendent pas le même séparateur, cette forme convient aux deux.
  return `sms:${site.telephoneLien}?&body=${encodeURIComponent(message)}`;
};
