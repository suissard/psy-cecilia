import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { fichier, site } from "../data/site.ts";
import { Bouton } from "./Bouton.tsx";
import { Telephone } from "./Contact.tsx";

const liens = [
  ["/psychologue-enfant-adolescent/", "Enfants et ados"],
  ["/parentalite-famille/", "Familles"],
  ["/psychologue-adulte/", "Adultes"],
  ["/emdr/", "EMDR"],
  ["/tarifs-mon-soutien-psy/", "Tarifs"],
  ["/psychologue-saint-nazaire/", "Saint-Nazaire"],
  ["/psychologue-carquefou/", "Carquefou"],
] as const;

export function EnTete() {
  const [ouvert, setOuvert] = useState(false);
  const bouton = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();

  useEffect(() => setOuvert(false), [pathname]);
  useEffect(() => {
    if (!ouvert) return;
    const fermer = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOuvert(false);
      bouton.current?.focus();
    };
    document.addEventListener("keydown", fermer);
    return () => document.removeEventListener("keydown", fermer);
  }, [ouvert]);

  return (
    <header className="entete">
      <div className="cadre">
        <Link to="/" className="marque">
          <img src={fichier("favicon.svg")} alt="" width="40" height="40" />
          <span>
            <strong>{site.nom}</strong>
            <span>Psychologue</span>
          </span>
        </Link>
        <Bouton
          ref={bouton}
          enveloppe="menu"
          aria-expanded={ouvert}
          aria-controls="navigation"
          onClick={() => setOuvert(!ouvert)}
        >
          {ouvert ? "Fermer" : "Menu"}
        </Bouton>
        <nav id="navigation" aria-label="Navigation principale" className={ouvert ? "ouvert" : undefined}>
          {liens.map(([to, nom]) => (
            <NavLink key={to} to={to}>
              {nom}
            </NavLink>
          ))}
        </nav>
        <Bouton plein enveloppe="tel" href={`tel:${site.telephoneLien}`}>
          <Telephone />
          {site.telephone}
        </Bouton>
      </div>
    </header>
  );
}
