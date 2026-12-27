import { Link } from "react-router";
import { PageInterieure, Questions } from "../components/Blocs.tsx";
import { seo } from "../data/seo.ts";

const path = "/parentalite-famille/";
export const meta = () => seo(path);

export default function Parentalite() {
  return (
    <PageInterieure
      nom="Parents et familles"
      titre="Accompagnement des parents et des familles"
      chapeau="Demander de l’aide n’est pas un échec de parent. À Saint-Nazaire et Carquefou, je vous aide à comprendre ce qui se joue à la maison et à retrouver du calme."
      objet="Demande de rendez-vous parents ou famille"
    >
      <h2>Les situations dont nous pouvons parler</h2>
      <ul>
        <li>l’épuisement parental, le sentiment de ne plus savoir comment faire ;</li>
        <li>les tensions, les cris, les conversations qui tournent en rond ;</li>
        <li>une séparation, une recomposition familiale, l’arrivée d’un enfant ;</li>
        <li>les devoirs et l’école devenus un sujet de conflit quotidien.</li>
      </ul>

      <h2>Qui vient à la séance ?</h2>
      <p>
        Un parent seul, les deux, ou la famille avec les enfants : il n’y a pas de règle. Nous choisissons lors du
        premier appel, et cela peut changer d’une séance à l’autre.
      </p>

      <h2>Ce que nous faisons pendant une heure</h2>
      <p>
        Chacun raconte la situation comme il la vit, sans arbitre ni coupable. Nous cherchons ce que les émotions
        signalent, puis un ou deux changements concrets à essayer à la maison avant la fois suivante.
      </p>
      <p>
        Si votre enfant traverse aussi une difficulté qui lui est propre, un suivi individuel est possible : voir la
        page <Link to="/psychologue-enfant-adolescent/">enfants et adolescents</Link>.
      </p>

      <h2>Vos questions</h2>
      <Questions
        liste={[
          {
            q: "L’autre parent ne veut pas venir, est-ce utile quand même ?",
            r: <p>Oui. Quand une personne change sa façon de réagir, les échanges changent souvent autour d’elle.</p>,
          },
          {
            q: "Êtes-vous là pour juger notre éducation ?",
            r: <p>Non. Je ne donne pas de note. Je vous aide à comprendre ce qui se passe et à choisir ce qui convient à votre famille.</p>,
          },
        ]}
      />
    </PageInterieure>
  );
}
