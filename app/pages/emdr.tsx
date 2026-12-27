import { Link } from "react-router";
import { PageInterieure, Questions } from "../components/Blocs.tsx";
import { seo } from "../data/seo.ts";

export const meta = () => seo("/emdr/");

export default function Emdr() {
  return (
    <PageInterieure
      nom="EMDR"
      titre="EMDR à Saint-Nazaire et Carquefou"
      chapeau="Certains souvenirs ne s’effacent pas : ils reviennent, intacts, dans le corps ou la nuit. L’EMDR aide à en apaiser la charge émotionnelle."
      objet="Question sur l’EMDR"
    >
      <h2>Qu’est-ce que l’EMDR ?</h2>
      <p>
        L’EMDR, de l’anglais <span lang="en">Eye Movement Desensitization and Reprocessing</span>, signifie
        désensibilisation et retraitement par les mouvements oculaires. Vous évoquez brièvement un souvenir pendant que
        la psychologue guide des mouvements des yeux ou d’autres stimulations alternées. Le souvenir reste, mais il
        fait moins mal.
      </p>
      <p>
        L’Organisation mondiale de la santé la recommande pour le trouble de stress post-traumatique, chez l’adulte
        comme chez l’enfant.
      </p>

      <h2>Dans quelles situations ?</h2>
      <ul>
        <li>après un accident, une agression, un deuil brutal ;</li>
        <li>quand une peur persiste sans que la raison suffise à la calmer ;</li>
        <li>quand un événement ancien déclenche encore stress ou réactions fortes.</li>
      </ul>
      <p>
        Les adultes, les adolescents et les enfants peuvent être concernés. L’EMDR ne convient pas à toutes les
        situations : nous en discutons toujours avant.
      </p>

      <h2>Comment se déroule le travail ?</h2>
      <ol>
        <li>Nous faisons connaissance et retraçons votre histoire.</li>
        <li>Vous apprenez des façons de vous apaiser, utilisables à tout moment.</li>
        <li>Nous travaillons un souvenir précis, par courtes séquences, en nous arrêtant quand vous le demandez.</li>
        <li>Nous vérifions, à la séance suivante, ce qui a changé.</li>
      </ol>

      <h2>Vos questions</h2>
      <Questions
        liste={[
          {
            q: "Vais-je devoir tout raconter ?",
            r: <p>Non. Il n’est pas nécessaire de décrire l’événement en détail pour travailler dessus.</p>,
          },
          {
            q: "Est-ce de l’hypnose ?",
            r: <p>Non. Vous restez pleinement conscient et vous pouvez interrompre l’exercice quand vous voulez.</p>,
          },
          {
            q: "Est-ce fatigant ?",
            r: <p>Certaines personnes se sentent fatiguées ou plus sensibles après la séance. Mieux vaut prévoir un moment calme ensuite.</p>,
          },
        ]}
      />
      <p>
        Pour les enfants, voir aussi la page <Link to="/psychologue-enfant-adolescent/">enfants et adolescents</Link>.
      </p>
    </PageInterieure>
  );
}
