import { Bouton } from "./Bouton.tsx";
import { lienSms, site } from "../data/site.ts";

export function Telephone() {
  return (
    <svg className="icone" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.6 3.5 9 3l2 5-2.300 1.700a13 13 0 0 0 5.600 5.600L16 13l5 2-.5 2.400A3.300 3.300 0 0 1 17 20C10 19.500 4.500 14 4 7a3.300 3.300 0 0 1 2.600-3.500Z" />
    </svg>
  );
}

export function BoutonsContact({ objet, lieu }: { objet?: string; lieu?: string }) {
  return (
    <div className="boutons">
      <Bouton plein href={`tel:${site.telephoneLien}`}>
        <Telephone />
        Appeler le {site.telephone}
      </Bouton>
      <Bouton href={lienSms(lieu)}>Envoyer un SMS</Bouton>
      <Bouton href={`mailto:${site.email}${objet ? `?subject=${encodeURIComponent(objet)}` : ""}`}>
        Écrire un e-mail
      </Bouton>
    </div>
  );
}

export function AppelContact({
  titre = "Prendre rendez-vous",
  objet,
  lieu,
}: {
  titre?: string;
  objet?: string;
  lieu?: string;
}) {
  return (
    <section className="appel" id="contact">
      <div className="cadre">
        <h2>{titre}</h2>
        <p>Laissez-moi un message ou envoyez-moi un SMS (il est pré-rempli, vous n’avez qu’à le compléter) en me précisant :</p>
        <ul className="fleurs">
          <li>votre demande ;</li>
          <li>le lieu de consultation (Saint-Nazaire, Carquefou ou par téléphone) ;</li>
          <li>vos disponibilités horaires entre 10 h et 19 h.</li>
        </ul>
        <BoutonsContact objet={objet} lieu={lieu} />
      </div>
    </section>
  );
}

export function BarreMobile() {
  return (
    <div className="barre-mobile">
      <Bouton plein href={`tel:${site.telephoneLien}`}>
        <Telephone />
        Appeler
      </Bouton>
      <Bouton href={lienSms()}>SMS</Bouton>
      <Bouton href={`mailto:${site.email}`}>E-mail</Bouton>
    </div>
  );
}
