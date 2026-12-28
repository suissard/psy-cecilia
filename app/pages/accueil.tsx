import { Link } from "react-router";
import { BoutonsContact, AppelContact } from "../components/Contact.tsx";
import { Adresse, Carte, PourQui, Questions } from "../components/Blocs.tsx";
import { seo } from "../data/seo.ts";
import { cabinets, fichier, itineraire } from "../data/site.ts";

export const meta = () => seo("/");

export default function Accueil() {
  return (
    <>
      <section className="hero">
        <div className="cadre">
          <div className="hero-texte">
            <h1>
              <span className="nom">Cécilia Chefgros</span> <span className="fonction">Psychologue</span>{" "}
              <span className="lieux">à Saint-Nazaire et Carquefou</span>
            </h1>
            <ul className="fleurs recus" aria-label="Personnes reçues">
              <li>
                <Link to="/psychologue-adulte/">Adultes</Link>
              </li>
              <li>
                <Link to="/psychologue-enfant-adolescent/">Enfants</Link>
              </li>
              <li>
                <Link to="/psychologue-enfant-adolescent/">Adolescents</Link>
              </li>
            </ul>
            <p className="chapeau">
              Je propose des consultations individuelles ou familiales pour 
              Comprendre nos Émotions, nos Besoins et prendre Soin de nos Relations avec l’Intelligence du Cœur
            </p>
            <BoutonsContact />
            <p className="tarif-court">
              Psychologue conventionnée par la CPAM pour le dispositif Mon soutien psy. Séance d’1 heure à 50 €.{" "}
              <Link to="/tarifs-mon-soutien-psy/">Voir le remboursement</Link>
            </p>
          </div>
          <div className="arbre">
            <img src={fichier("arbre.svg")} alt="" width="650" height="665" />
            <img
              className="portrait"
              src={fichier("cecilia-chefgros.webp")}
              alt="Cécilia Chefgros, psychologue"
              width="640"
              height="640"
              fetchPriority="high"
            />
            <img src={fichier("feuillage.svg")} alt="" width="650" height="665" />
          </div>
        </div>
      </section>

      <section className="sol" aria-label="Les deux cabinets">
        <div className="cadre">
          {cabinets.map((c) => (
            <div key={c.slug}>
              <h2>{c.ville}</h2>
              <Adresse cabinet={c} />
              {c.horaires && <p>{c.horaires}</p>}
              <p className="liens">
                <Link to={c.path}>Voir le cabinet<span className="sr"> de {c.ville}</span></Link>
                <a href={itineraire(c)} target="_blank" rel="noopener">
                  Itinéraire<span className="sr"> vers {c.ville}</span>
                </a>
              </p>
              <Carte cabinet={c} />
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="cadre">
          <h2>Pour qui et pour quelles situations ?</h2>

          <PourQui />
        </div>
      </section>

      <section className="section creme">
        <div className="cadre presentation">
          <div>
            <h2>Qui suis-je ?</h2>
            <p>
              Psychologue familiale, j’accompagne la scolarité et la parentalité. Je vous accueille avec simplicité,
              dans un lieu où chacun, peut déposer ce qu’il traverse et mettre des mots sur ses émotions.
            </p>
            <p>
              Depuis plus de quinze ans, mon parcours s’est enrichi d’outils complémentaires : l’EMDR, la sophrologie,
              l’Art-thérapie évolutive® et les Fleurs de Bach®. Je vous les propose quand ils vous conviennent.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="cadre approches">
          <div>
            <h2>EMDR : quand un souvenir pèse encore</h2>
            <p>
              L’EMDR aide à apaiser la charge émotionnelle d’un événement difficile, d’une peur persistante ou d’un choc
              resté bloqué. L’Organisation mondiale de la santé la recommande pour le stress post-traumatique.
            </p>
            <p>
              <Link to="/emdr/">Comprendre le déroulement d’une séance d’EMDR</Link>
            </p>
          </div>
          <dl>
            <dt>Sophrologie</dt>
            <dd>Des exercices simples de respiration et de détente, pour relâcher la pression et mieux dormir.</dd>
            <dt>Art-thérapie évolutive®</dt>
            <dd>La couleur, le dessin ou la création libre, pour exprimer ce qui est difficile à dire avec des mots.</dd>
            <dt>Fleurs de Bach®</dt>
            <dd>
              Des élixirs floraux, proposés en accompagnement du quotidien. Leur efficacité n’est pas établie
              scientifiquement ; ils ne remplacent ni un traitement ni un suivi.
            </dd>
          </dl>
        </div>
      </section>

      <section className="section creme">
        <div className="cadre">
          <h2>Comment se passe la première séance ?</h2>
          <ol className="etapes">
            <li>
              <h3>Un premier échange</h3>
              <p>Vous m’appelez ou m’écrivez, vous m’expliquez brièvement votre demande et choisissez le cabinet.</p>
            </li>
            <li>
              <h3>Une heure d’écoute</h3>
              <p>Nous faisons le point sur ce que vous vivez et choisissons ensemble la façon de travailler.</p>
            </li>
            <li>
              <h3>Des repères pour la suite</h3>
              <p>Vous repartez avec des pistes concrètes. Le rythme du suivi reste libre et adapté à vos besoins.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="cadre texte">
          <h2>Questions fréquentes</h2>
          <Questions
            liste={[
              {
                q: "Les séances sont-elles remboursées ?",
                r: (
                  <p>
                    Oui, je suis conventionnée par la CPAM pour le dispositif Mon soutien psy. La séance coûte 50 € : l’Assurance Maladie rembourse 60 % et votre
                    complémentaire santé 40 %, pour 12 séances par an.{" "}
                    <Link to="/tarifs-mon-soutien-psy/">Vérifier les conditions</Link>
                  </p>
                ),
              },
              {
                q: "Faut-il une ordonnance pour consulter ?",
                r: <p>Non. Vous pouvez prendre rendez-vous directement, y compris avec Mon soutien psy.</p>,
              },
              {
                q: "Faut-il venir seul ou en famille la première fois ?",
                r: (
                  <p>
                    Cela dépend de votre situation et de l’âge de l’enfant. Nous en parlons lors du premier appel, pour
                    que vous veniez dans les meilleures conditions.
                  </p>
                ),
              },

              {
                q: "Dois-je savoir dessiner pour l’art-thérapie évolutive® ?",
                r: <p>Pas du tout. Il n’y a ni recherche esthétique ni jugement : les couleurs et le trait servent à exprimer un ressenti.</p>,
              },
            ]}
          />
        </div>
      </section>

      <AppelContact />
    </>
  );
}
