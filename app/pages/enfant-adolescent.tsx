import { Link } from "react-router";
import { PageInterieure, Questions } from "../components/Blocs.tsx";
import { seo } from "../data/seo.ts";

const path = "/psychologue-enfant-adolescent/";
export const meta = () => seo(path);

export default function EnfantAdolescent() {
  return (
    <PageInterieure
      nom="Enfants et adolescents"
      titre="Psychologue pour enfants et adolescents"
      chapeau="Un enfant dit rarement « je vais mal ». Il dort moins bien, se met en colère, a mal au ventre avant l’école. À Saint-Nazaire et Carquefou, je l’aide à mettre des mots dessus."
      objet="Demande de rendez-vous pour un enfant ou un adolescent"
    >
      <h2>Quand prendre rendez-vous ?</h2>
      <p>Quand un changement dure, revient ou vous inquiète. Les motifs les plus courants :</p>
      <ul>
        <li>difficultés ou angoisses scolaires, manque de confiance en soi ;</li>
        <li>colères intenses, peurs, tristesse, troubles du sommeil ;</li>
        <li>relations difficiles à l’école ou dans la fratrie ;</li>
        <li>déménagement, séparation des parents, deuil.</li>
      </ul>
      <p>Vous n’avez pas besoin d’être sûrs qu’il y a un problème. Un premier échange sert aussi à faire le tri.</p>

      <h2>Comment se passe la séance avec un enfant ?</h2>
      <p>
        Nous décidons ensemble, au téléphone, qui vient la première fois : l’enfant avec ses parents, ou les parents
        d’abord. La séance dure une heure et avance à son rythme.
      </p>
      <p>
        Parler n’est pas la seule voie. Selon l’âge, le dessin et la couleur (Art-thérapie évolutive®) ou des exercices
        de respiration (sophrologie) permettent d’exprimer ce qui ne sort pas avec des mots. Après un événement
        marquant, <Link to="/emdr/">l’EMDR</Link> peut aussi être envisagée.
      </p>

      <h2>Et avec un adolescent ?</h2>
      <p>
        Un adolescent a besoin d’un espace à lui. Ce qu’il confie reste confidentiel ; les parents sont associés aux
        grandes lignes du suivi, et prévenus si sa sécurité est en jeu.
      </p>

      <h2>Vos questions</h2>
      <Questions
        liste={[
          {
            q: "Comment expliquer à mon enfant qu’il va voir une psychologue ?",
            r: <p>Avec des mots simples : « C’est quelqu’un qui aide les enfants à comprendre ce qu’ils ressentent. On y va pour parler, dessiner, et tu n’es pas obligé de tout dire. » Mieux vaut éviter de le présenter comme une punition.</p>,
          },
          {
            q: "Mon adolescent refuse de venir, que faire ?",
            r: <p>Vous pouvez venir sans lui dans un premier temps. Un rendez-vous de parents aide souvent à débloquer la situation. Voir aussi <Link to="/parentalite-famille/">l’accompagnement des parents</Link>.</p>,
          },
          {
            q: "Les séances sont-elles remboursées pour un enfant ?",
            r: <p>Mon soutien psy est ouvert dès 3 ans, avec l’accord des parents. <Link to="/tarifs-mon-soutien-psy/">Voir les conditions</Link></p>,
          },
        ]}
      />
    </PageInterieure>
  );
}
