import type { MetaDescriptor } from "react-router";
import { page } from "./pages.ts";
import { cabinets, site, type Cabinet } from "./site.ts";

const id = (hash: string) => `${site.url ?? ""}/#${hash}`;

const adresseSchema = (c: Cabinet) => ({
  "@type": "PostalAddress",
  streetAddress: c.lieu ? `${c.lieu}, ${c.rue}` : c.rue,
  postalCode: c.codePostal,
  addressLocality: c.ville,
  addressRegion: "Pays de la Loire",
  addressCountry: "FR",
});

const cabinetSchema = (c: Cabinet) => ({
  // Le type « Psychologist » n'existe pas dans schema.org : MedicalBusiness est
  // le plus précis qui soit exact. Un établissement distinct par cabinet.
  "@type": "MedicalBusiness",
  "@id": id(c.slug),
  name: `${site.nom}, psychologue à ${c.ville}`,
  ...(site.url && { url: site.url + c.path, image: `${site.url}/partage.png` }),
  telephone: site.telephoneLien,
  email: site.email,
  priceRange: "50 €",
  address: adresseSchema(c),
  geo: { "@type": "GeoCoordinates", latitude: c.geo.lat, longitude: c.geo.lng },
  ...(c.horairesSchema && { openingHours: c.horairesSchema }),
  ...(c.ficheGoogle && { hasMap: c.ficheGoogle }),
  areaServed: [c.ville, ...c.communesProches].map((name) => ({ "@type": "City", name })),
  employee: { "@id": id("cecilia") },
});

const personneSchema = {
  "@type": "Person",
  "@id": id("cecilia"),
  name: site.nom,
  jobTitle: "Psychologue",
  address: adresseSchema(cabinets.find((c) => c.principal)!),
  telephone: site.telephoneLien,
  ...(site.url && { url: site.url }),
  ...(site.url && site.portrait && { image: site.url + site.portrait }),
  ...(site.profils.length > 0 && { sameAs: site.profils }),
  knowsAbout: ["EMDR", "Parentalité", "Difficultés scolaires", "Sophrologie", "Art-thérapie"],
};

/** Balises <head> d'une page. `lieux` : cabinets à décrire à Google sur cette page. */
export function seo(path: string, lieux: Cabinet[] = cabinets): MetaDescriptor[] {
  const p = page(path);
  const graph: object[] = [personneSchema, ...lieux.map(cabinetSchema)];
  if (site.url && path !== "/") {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: p.nom, item: site.url + path },
      ],
    });
  }
  return [
    { title: p.titre },
    { name: "description", content: p.description },
    { property: "og:title", content: p.titre },
    { property: "og:description", content: p.description },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "fr_FR" },
    ...(site.url
      ? [
          { tagName: "link", rel: "canonical", href: site.url + path },
          { property: "og:url", content: site.url + path },
          { property: "og:image", content: `${site.url}/partage.png` },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : []),
    { "script:ld+json": { "@context": "https://schema.org", "@graph": graph } },
  ];
}
