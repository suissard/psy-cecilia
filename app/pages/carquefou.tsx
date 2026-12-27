import { Link } from "react-router";
import { PageCabinet } from "../components/PageCabinet.tsx";
import { seo } from "../data/seo.ts";
import { cabinets } from "../data/site.ts";

const [saintNazaire, carquefou] = cabinets;
export const meta = () => seo(carquefou.path, [carquefou]);

export default function Carquefou() {
  return (
    <PageCabinet
      cabinet={carquefou}
      autre={saintNazaire}
      chapeau="Je vous reçois à la Maison médicale de la Madeleine, au nord-est de Nantes, avec ou sans vos enfants."
    >
      <h2>Consulter à Carquefou, près de Nantes</h2>
      <p>
        Le cabinet est installé dans une maison médicale. Il convient aux familles de Carquefou comme à celles de
        Sainte-Luce-sur-Loire, Thouaré-sur-Loire, La Chapelle-sur-Erdre, Sucé-sur-Erdre ou de l’est nantais.
      </p>
      <p>
        Scolarité, relations parents-enfants, stress, passage difficile : vous pouvez prendre rendez-vous sans
        ordonnance. Les conditions de remboursement sont détaillées sur la page{" "}
        <Link to="/tarifs-mon-soutien-psy/">tarifs et Mon soutien psy</Link>.
      </p>
    </PageCabinet>
  );
}
