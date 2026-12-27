import { PageInterieure } from "../components/Blocs.tsx";
import { seo } from "../data/seo.ts";
import { adresse, cabinets, site } from "../data/site.ts";

export const meta = () => seo("/mentions-legales/");

export default function MentionsLegales() {
  return (
    <PageInterieure nom="Mentions légales" titre="Mentions légales" contact={false}>
      <h2>Éditrice et responsable de la publication</h2>
      <p>
        {site.nom}, psychologue
        {site.statutJuridique && <><br />{site.statutJuridique}</>}
        {site.siret && <><br />SIRET {site.siret}</>}
        {site.rpps && <><br />RPPS {site.rpps}</>}
      </p>
      <p>
        {cabinets.map((c) => (
          <span key={c.slug}>{adresse(c)}<br /></span>
        ))}
        <a href={`tel:${site.telephoneLien}`}>{site.telephone}</a>
        <br />
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
      {site.hebergeur && (<><h2>Hébergement</h2><p>{site.hebergeur}</p></>)}
      <h2>Informations de santé</h2>
      <p>Les textes de ce site informent. Ils ne remplacent pas une consultation ni un avis médical.</p>
    </PageInterieure>
  );
}
