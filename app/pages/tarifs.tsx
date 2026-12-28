import { PageInterieure, Questions } from "../components/Blocs.tsx";
import { seo } from "../data/seo.ts";

export const meta = () => seo("/tarifs-mon-soutien-psy/");

// Règles vérifiées le 27/12/2026 sur ameli.fr et service-public.gouv.fr (pages du 03/12/2026).
export default function Tarifs() {
  return (
    <PageInterieure
      nom="Tarifs et remboursement"
      titre="Tarif et remboursement des séances"
      chapeau="La séance d’1 heure coûte 50 €, à Saint-Nazaire comme à Carquefou ou par téléphone/visio. Je suis conventionnée par la CPAM pour le dispositif Mon soutien psy, qui permet sa prise en charge."
      objet="Question sur le remboursement"
    >
      <h2>Ce qui vous est remboursé</h2>
      <p>Pour une séance dans le cadre de Mon soutien psy :</p>
      <table>
        <tbody>
          <tr><th scope="row">Vous réglez la séance</th><td>50 €</td></tr>
          <tr><th scope="row">L’Assurance Maladie rembourse 60 %</th><td>30 €</td></tr>
          <tr><th scope="row">Votre complémentaire santé rembourse 40 %</th><td>20 €</td></tr>
        </tbody>
      </table>
      <p>
        Le remboursement de 40 % concerne les contrats « responsables », soit la plupart des mutuelles. Sans
        complémentaire, il vous reste 20 € par séance.
      </p>
      <p>
        Vous n’avancez pas les frais si vous bénéficiez de la Complémentaire santé solidaire ou de l’aide médicale
        d’État, d'une affection longue durée (ALD), ou à partir du 6<sup>e</sup> mois de grossesse, ou pour des soins liés à un accident du travail.
      </p>

      <h2>Qui peut en bénéficier ?</h2>
      <ul>
        <li>Toute personne à partir de 3 ans, pour une souffrance psychique légère à modérée.</li>
        <li>Sans ordonnance : vous pouvez prendre rendez-vous directement.</li>
        <li>Pour un mineur, avec l’accord des parents.</li>
        <li>Jusqu’à 12 séances par année civile, premier entretien compris.</li>
      </ul>

            <p>
        Les règles complètes sont sur{" "}
        <a href="https://www.ameli.fr/assure/remboursements/rembourse/remboursement-seance-psychologue-mon-soutien-psy">
          le site de l’Assurance Maladie
        </a>
        .
      </p>
    </PageInterieure>
  );
}
