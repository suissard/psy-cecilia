import { PageInterieure } from "../components/Blocs.tsx";
import { seo } from "../data/seo.ts";
import { adresse, cabinets, site } from "../data/site.ts";

export const meta = () => seo("/mentions-legales/");

export default function MentionsLegales() {
  return (
    <PageInterieure nom="Mentions légales" titre="Mentions légales" contact={false}>
      <h2>Éditrice du site</h2>
      <p>
        {site.url && <>Le site {site.url.replace("https://", "")} est édité par :<br /></>}
        <strong>{site.nom}</strong>, psychologue
        {site.statutJuridique && <><br />{site.statutJuridique}</>}
        {site.siret && <><br />SIRET : {site.siret}</>}
        {site.siege && <><br />Siège : {site.siege}</>}
      </p>
      <p>
        Directrice de la publication : {site.nom}
        <br />
        Téléphone : <a href={`tel:${site.telephoneLien}`}>{site.telephone}</a>
        <br />
        E-mail : <a href={`mailto:${site.email}`}>{site.email}</a>
      </p>
      <p>
        Cabinets :
        {cabinets.map((c) => (
          <span key={c.slug}><br />{adresse(c)}</span>
        ))}
      </p>

      {site.hebergeur && (
        <>
          <h2>Hébergement du site</h2>
          <p>
            {site.hebergeur.nom}
            <br />
            {site.hebergeur.adresse}
            {site.hebergeur.telephone && <><br />Téléphone : {site.hebergeur.telephone}</>}
            {site.hebergeur.contact && (
              <><br />Contact : <a href={site.hebergeur.contact}>{site.hebergeur.contact.replace("https://", "")}</a></>
            )}
          </p>
        </>
      )}

      <h2>Activité et réglementation</h2>
      <p>
        Psychologue, titre protégé par l’article 44 de la loi n° 85-772 du 25 juillet 1985.
        {site.rpps && <><br />Numéro RPPS : {site.rpps}</>}
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        Ce site relève de la législation française et internationale sur le droit d’auteur et la propriété
        intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les photographies et les
        illustrations. Toute reproduction, totale ou partielle, sans autorisation expresse est interdite.
      </p>
    </PageInterieure>
  );
}
