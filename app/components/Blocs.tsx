import { useState, type ReactNode } from "react";
import { Link } from "react-router";
import { adresse, itineraire, site, type Cabinet } from "../data/site.ts";
import { AppelContact, BoutonsContact } from "./Contact.tsx";

/** Gabarit commun aux pages intérieures. */
export function PageInterieure({
  nom,
  titre,
  chapeau,
  children,
  objet,
  contact = true,
}: {
  nom: string;
  titre: string;
  chapeau?: ReactNode;
  children: ReactNode;
  objet?: string;
  contact?: boolean;
}) {
  return (
    <>
      <div className="ouverture">
        <div className="cadre">
          <nav aria-label="Fil d’Ariane" className="ariane">
            <Link to="/">Accueil</Link> <span aria-hidden="true">/</span> <span aria-current="page">{nom}</span>
          </nav>
          <h1>{titre}</h1>
          {chapeau && <p className="chapeau">{chapeau}</p>}
          {contact && <BoutonsContact objet={objet} />}
        </div>
      </div>
      <div className="cadre texte section">{children}</div>
      {contact && <AppelContact objet={objet} />}
    </>
  );
}

export type Question = { q: string; r: ReactNode };

export function Questions({ liste }: { liste: Question[] }) {
  return (
    <div className="questions">
      {liste.map(({ q, r }) => (
        <details key={q}>
          <summary>{q}</summary>
          <div>{r}</div>
        </details>
      ))}
    </div>
  );
}

/** La carte Google (et ses cookies) ne se charge qu'à la demande du visiteur. */
export function Carte({ cabinet }: { cabinet: Cabinet }) {
  const [visible, setVisible] = useState(false);
  const q = encodeURIComponent(`${cabinet.rue}, ${cabinet.codePostal} ${cabinet.ville}`);
  if (visible)
    return (
      <iframe
        className="carte"
        title={`Carte : ${adresse(cabinet)}`}
        src={`https://maps.google.com/maps?q=${q}&z=15&output=embed`}
      />
    );
  return (
    <div className="carte">
      <button type="button" className="bouton" onClick={() => setVisible(true)}>
        Afficher la carte
      </button>
      <p>La carte est fournie par Google, qui peut déposer des cookies.</p>
    </div>
  );
}

export function InfosCabinet({ cabinet: c }: { cabinet: Cabinet }) {
  return (
    <dl className="infos">
      <dt>Adresse</dt>
      <dd>
        {adresse(c)}
        <br />
        <a href={itineraire(c)} target="_blank" rel="noopener">
          Itinéraire vers le cabinet de {c.ville}
        </a>
      </dd>
      <dt>Rendez-vous</dt>
      <dd>
        Uniquement sur rendez-vous, au <a href={`tel:${site.telephoneLien}`}>{site.telephone}</a> ou par{" "}
        <a href={`mailto:${site.email}`}>e-mail</a>
      </dd>
      {c.horaires && (
        <>
          <dt>Horaires</dt>
          <dd>{c.horaires}</dd>
        </>
      )}
      {c.acces && (
        <>
          <dt>Accès</dt>
          <dd>{c.acces}</dd>
        </>
      )}
      <dt>Tarif</dt>
      <dd>
        50 € la séance d’1 heure, <Link to="/tarifs-mon-soutien-psy/">remboursement selon conditions</Link>
      </dd>
    </dl>
  );
}

export function PourQui() {
  return (
    <ul className="publics">
      <li>
        <h3>
          <Link to="/psychologue-enfant-adolescent/">Enfants et adolescents</Link>
        </h3>
        <p>Angoisse scolaire, manque de confiance, colères, peurs, sommeil, relations difficiles à l’école ou entre frères et sœurs.</p>
      </li>
      <li>
        <h3>
          <Link to="/parentalite-famille/">Parents et familles</Link>
        </h3>
        <p>Épuisement parental, tensions, incompréhensions, séparation, envie de retrouver un climat plus serein à la maison.</p>
      </li>
      <li>
        <h3>
          <Link to="/psychologue-adulte/">Adultes</Link>
        </h3>
        <p>Stress, anxiété, surcharge mentale, arrêt maladie, événement marquant, estime de soi, période de doute, de transition ou de deuil.</p>
      </li>
    </ul>
  );
}
