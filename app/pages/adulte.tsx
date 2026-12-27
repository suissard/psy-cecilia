import { Link } from "react-router";
import { PageInterieure, Questions } from "../components/Blocs.tsx";
import { seo } from "../data/seo.ts";

const path = "/psychologue-adulte/";
export const meta = () => seo(path);

export default function Adulte() {
  return (
    <PageInterieure
      nom="Adultes"
      titre="Consultation psychologique pour adultes"
      chapeau="Vous tenez, mais cela vous coûte de plus en plus. Je vous propose une heure pour poser les choses, à Saint-Nazaire ou à Carquefou."
      objet="Demande de rendez-vous adulte"
    >
      <h2>Ce qui amène à consulter</h2>
      <ul>
        <li>stress, anxiété, surcharge mentale, fatigue émotionnelle ;</li>
        <li>un événement difficile ou un souvenir qui revient ;</li>
        <li>une mauvaise estime de soi, une période de doute ;</li>
        <li>une rupture, un deuil, un changement de travail ou de vie ;</li>
        <li>le besoin d’un temps pour soi, pour y voir plus clair.</li>
      </ul>

      <h2>Comment nous travaillons</h2>
      <p>
        La première séance sert à comprendre ce que vous vivez et ce que vous attendez. Ensuite, l’échange reste au
        centre. Nous pouvons y ajouter des exercices de sophrologie pour le stress et le sommeil, ou{" "}
        <Link to="/emdr/">l’EMDR</Link> si un événement passé continue d’agir sur votre quotidien.
      </p>
      <p>Vous pouvez arrêter ou espacer les séances quand vous le souhaitez.</p>

      <h2>Vos questions</h2>
      <Questions
        liste={[
          {
            q: "Combien de séances faut-il prévoir ?",
            r: <p>Cela dépend de votre demande. Nous faisons le point régulièrement, et vous restez libre du rythme.</p>,
          },
          {
            q: "Quelle différence avec un psychiatre ?",
            r: <p>Le psychiatre est médecin : il peut poser un diagnostic médical et prescrire un traitement. La psychologue ne prescrit pas de médicaments. Les deux suivis peuvent se compléter, et je vous oriente si votre situation le demande.</p>,
          },
        ]}
      />
    </PageInterieure>
  );
}
