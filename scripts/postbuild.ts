// Après le build : page 404, sitemap, robots.txt, et rappel des informations manquantes.
import { copyFileSync, cpSync, rmSync, writeFileSync } from "node:fs";
import { pages } from "../app/data/pages.ts";
import { base, cabinets, site } from "../app/data/site.ts";

const out = "build/client";
if (base !== "/") {
  // React Router range les pages dans le dossier du site, mais GitHub Pages ajoute déjà ce dossier à l'adresse.
  cpSync(out + base, out, { recursive: true });
  rmSync(`${out}/${base.split("/")[1]}`, { recursive: true });
}
copyFileSync(`${out}/404/index.html`, `${out}/404.html`);
rmSync(`${out}/404`, { recursive: true });
rmSync(`${out}/__spa-fallback.html`, { force: true });

let robots = "User-agent: *\nAllow: /\n";
if (site.url) {
  const urls = pages.map((p) => `  <url><loc>${site.url}${p.path}</loc></url>`).join("\n");
  writeFileSync(
    `${out}/sitemap.xml`,
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  robots += `\nSitemap: ${site.url}/sitemap.xml\n`;
}
writeFileSync(`${out}/robots.txt`, robots);

const manque = [
  !site.url && "url du site (sans elle : ni sitemap, ni URL canonique, ni image de partage)",
  !site.rpps && "numéro RPPS",
  !site.siret && "SIRET (mention obligatoire)",
  !site.statutJuridique && "statut juridique (mention obligatoire)",
  !site.siege && "adresse du siège (mention obligatoire)",
  !site.hebergeur && "hébergeur (mention obligatoire)",
  site.hebergeur && !site.hebergeur.telephone && "téléphone de l'hébergeur (mention obligatoire)",
  ...cabinets.flatMap((c) => [
    !c.horaires && `horaires de ${c.ville}`,
    !c.acces && `accès de ${c.ville} (parking, étage, PMR)`,
    !c.ficheGoogle && `fiche Google de ${c.ville}`,
  ]),
].filter(Boolean);
if (manque.length) console.warn(`\nÀ compléter dans app/data/site.ts :\n- ${manque.join("\n- ")}\n`);
