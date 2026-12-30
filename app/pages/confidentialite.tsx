import { PageInterieure } from "../components/Blocs.tsx";
import { seo } from "../data/seo.ts";
import { site } from "../data/site.ts";

export const meta = () => seo("/confidentialite/");

export default function Confidentialite() {
  return (
    <PageInterieure nom="Confidentialité" titre="Politique de confidentialité" contact={false}>
      <h2>Sur ce site</h2>
      <p>
        Aucun formulaire, aucune mesure d’audience, aucun cookie publicitaire. Les polices et les images sont hébergées
        avec le site.
      </p>
      {site.hebergeur && (
        <p>
          {site.hebergeur.donnees} selon <a href={site.hebergeur.reglesDonnees}>ses propres règles</a>.
        </p>
      )}
      <p>
        Les cartes des cabinets viennent de Google Maps et restent désactivées : rien n’est envoyé à Google tant que vous
        ne cliquez pas sur « Activer la carte » ou sur un lien d’itinéraire. Google reçoit alors votre adresse IP et des informations techniques sur votre navigateur, selon{" "}
        <a href="https://policies.google.com/privacy?hl=fr">ses propres règles</a>.
      </p>
      <h2>Quand vous me contactez</h2>
      <p>
        Les informations transmises par téléphone, SMS ou e-mail servent uniquement à répondre à votre demande et à
        organiser vos rendez-vous, dans le respect du secret professionnel. Les SMS et les e-mails ne sont pas des
        canaux sécurisés : évitez d’y écrire des détails de santé, nous en parlerons de vive voix.
      </p>
      <h2>Vos droits</h2>
      <p>
        Vous pouvez demander l’accès à vos données, leur rectification ou leur suppression à{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>. Vous pouvez aussi saisir la{" "}
        <a href="https://www.cnil.fr/fr/plaintes">CNIL</a>.
      </p>
    </PageInterieure>
  );
}
