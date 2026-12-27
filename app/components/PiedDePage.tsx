import { Link } from "react-router";
import { pages } from "../data/pages.ts";
import { cabinets, site } from "../data/site.ts";

export function PiedDePage() {
  return (
    <footer className="pied">
      <div className="cadre">
        <p className="urgence">
          Ce cabinet n’assure pas les urgences. En cas de détresse ou d’idées suicidaires, appelez le{" "}
          <a href="tel:3114">3114</a> (gratuit, 24 h/24, 7 j/7). En cas de danger immédiat, le <a href="tel:15">15</a>{" "}
          ou le <a href="tel:112">112</a>.
        </p>
        <div className="pied-colonnes">
          {cabinets.map((c) => (
            <address key={c.slug}>
              <strong>{c.ville}</strong>
              {c.lieu && <span>{c.lieu}</span>}
              <span>{c.rue}</span>
              <span>
                {c.codePostal} {c.ville}
              </span>
            </address>
          ))}
          <address>
            <strong>{site.nom}</strong>
            <a href={`tel:${site.telephoneLien}`}>{site.telephone}</a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            {site.rpps && <span>RPPS {site.rpps}</span>}
          </address>
          <nav aria-label="Toutes les pages">
            {pages.map((p) => (
              <Link key={p.path} to={p.path}>
                {p.nom}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
