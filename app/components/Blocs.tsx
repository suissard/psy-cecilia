import { useState, type ReactNode } from "react";
import { Link } from "react-router";
import { adresse, carteGoogle, itineraire, lienSms, site, type Cabinet } from "../data/site.ts";
import { Bouton } from "./Bouton.tsx";
import { AppelContact, BoutonsContact } from "./Contact.tsx";

/** Gabarit commun aux pages intérieures. */
export function PageInterieure({
  nom,
  titre,
  chapeau,
  children,
  objet,
  lieu,
  contact = true,
}: {
  nom: string;
  titre: string;
  chapeau?: ReactNode;
  children: ReactNode;
  objet?: string;
  /** Cabinet déjà indiqué dans le SMS pré-rempli */
  lieu?: string;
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
          {contact && <BoutonsContact objet={objet} lieu={lieu} />}
        </div>
      </div>
      <div className="cadre texte section">{children}</div>
      {contact && <AppelContact objet={objet} lieu={lieu} />}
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

export function Adresse({ cabinet: c }: { cabinet: Cabinet }) {
  return (
    <address>
      {c.lieu && <span>{c.lieu}</span>}
      <span>{c.rue}</span>
      <span>
        {c.codePostal} {c.ville}
      </span>
    </address>
  );
}

const prendreFocus = (el: HTMLIFrameElement | null) => el?.focus({ preventScroll: true });

/** Google Maps : rien n'est demandé à Google tant que la personne n'active pas la carte. */
export function Carte({ cabinet: c }: { cabinet: Cabinet }) {
  const [active, setActive] = useState(false);
  if (!active) {
    return (
      <div className="carte carte-inactive">
        <p>Pour voir le plan et préparer votre itinéraire, activez la carte. Google recevra alors votre adresse IP.</p>
        <Bouton onClick={() => setActive(true)}>
          Activer la carte<span className="sr"> du cabinet de {c.ville}</span>
        </Bouton>
      </div>
    );
  }
  return (
    <iframe
      ref={prendreFocus}
      className="carte"
      title={`Carte Google : ${adresse(c)}`}
      src={carteGoogle(c)}
      allowFullScreen
    />
  );
}

export function InfosCabinet({ cabinet: c }: { cabinet: Cabinet }) {
  return (
    <dl className="infos">
      <dt>Adresse</dt>
      <dd>
        <Adresse cabinet={c} />
        <a href={itineraire(c)} target="_blank" rel="noopener">
          Itinéraire vers le cabinet de {c.ville}
        </a>
      </dd>
      <dt>Rendez-vous</dt>
      <dd>
        Uniquement sur rendez-vous, au <a href={`tel:${site.telephoneLien}`}>{site.telephone}</a>, par{" "}
        <a href={lienSms(c.ville)}>SMS</a> ou par{" "}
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
      <dt>Convention</dt>
      <dd>Psychologue conventionnée par la CPAM pour le dispositif Mon soutien psy</dd>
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
