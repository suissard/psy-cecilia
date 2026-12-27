import { site } from "../data/site.ts";

export function Telephone() {
  return (
    <svg className="icone" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.6 3.5 9 3l2 5-2.300 1.700a13 13 0 0 0 5.600 5.600L16 13l5 2-.5 2.400A3.300 3.300 0 0 1 17 20C10 19.500 4.500 14 4 7a3.300 3.300 0 0 1 2.600-3.500Z" />
    </svg>
  );
}

export function BoutonsContact({ objet }: { objet?: string }) {
  return (
    <div className="boutons">
      <a className="bouton plein" href={`tel:${site.telephoneLien}`}>
        <Telephone />
        Appeler le {site.telephone}
      </a>
      <a className="bouton" href={`mailto:${site.email}${objet ? `?subject=${encodeURIComponent(objet)}` : ""}`}>
        Écrire un e-mail
      </a>
    </div>
  );
}

export function AppelContact({ titre = "Prendre rendez-vous", objet }: { titre?: string; objet?: string }) {
  return (
    <section className="appel" id="contact">
      <div className="cadre">
        <h2>{titre}</h2>
        <p>
          Laissez-moi un message ou envoyez-moi un SMS en me précisant :
          <li>votre demande
            </li>
          <li>le lieu de consultation (St Nazaire, Carquefou ou par téléphone).
            </li>
            <li>vos disponibilités horaires entre 10h et 19h.
            </li>
        </p>
        <BoutonsContact objet={objet} />
      </div>
    </section>
  );
}

export function BarreMobile() {
  return (
    <div className="barre-mobile">
      <a className="bouton plein" href={`tel:${site.telephoneLien}`}>
        <Telephone />
        Appeler
      </a>
      <a className="bouton" href={`mailto:${site.email}`}>
        Écrire
      </a>
    </div>
  );
}
