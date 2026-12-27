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
      <p>
        Seule exception : les cartes des cabinets, fournies par Google Maps. Quand elles s’affichent, Google reçoit votre
        adresse IP et des informations techniques sur votre navigateur, selon{" "}
        <a href="https://policies.google.com/privacy?hl=fr">ses propres règles</a>.
      </p>
      <h2>Quand vous me contactez</h2>
      <p>
        Les informations transmises par téléphone, SMS ou e-mail servent uniquement à répondre à votre demande et à
        organiser vos rendez-vous, dans le respect du secret professionnel. Un e-mail n’est pas un canal sécurisé :
        évitez d’y écrire des détails de santé, nous en parlerons de vive voix.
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
