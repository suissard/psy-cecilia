import { useState, type ReactNode } from "react";
import { Link } from "react-router";
import { adresse, fichier, itineraire, site, type Cabinet } from "../data/site.ts";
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

/** Aperçu local de la carte ; Google Maps (et ses cookies) ne se charge qu'au clic. */
export function Carte({ cabinet: c }: { cabinet: Cabinet }) {
  const [active, setActive] = useState(false);
  const q = encodeURIComponent(`${c.rue}, ${c.codePostal} ${c.ville}`);
  if (active)
    return (
      <iframe
        className="carte"
        title={`Carte Google : ${adresse(c)}`}
        src={`https://maps.google.com/maps?q=${q}&z=15&output=embed`}
      />
    );
  return (
    <button type="button" className="carte" onClick={() => setActive(true)}>
      <img src={fichier(`carte-${c.slug}.webp`)} alt="" width="1000" height="500" loading="lazy" />
      <svg viewBox="0 0 24 32" aria-hidden="true">
        <path d="M12 0a12 12 0 0 1 12 12c0 8-12 20-12 20S0 20 0 12A12 12 0 0 1 12 0Z" />
        <circle cx="12" cy="12" r="4.5" />
      </svg>
      <span className="carte-action">
        Activer Google Maps<span className="sr"> pour le cabinet de {c.ville}</span>
      </span>
      <span className="carte-source">© IGN</span>
    </button>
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
