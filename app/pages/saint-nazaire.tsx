import { Link } from "react-router";
import { PageCabinet } from "../components/PageCabinet.tsx";
import { seo } from "../data/seo.ts";
import { cabinets } from "../data/site.ts";

const [saintNazaire, carquefou] = cabinets;
export const meta = () => seo(saintNazaire.path, [saintNazaire]);

export default function SaintNazaire() {
  return (
    <PageCabinet
      cabinet={saintNazaire}
      autre={carquefou}
      chapeau="Mon cabinet principal est au 30 rue Claude Bernard. Je vous y reçois pour un enfant, un adolescent, vous-même ou toute la famille."
    >
      <h2>Consulter à Saint-Nazaire et sur la presqu’île</h2>
      <p>
        Le cabinet accueille les habitants de Saint-Nazaire et des communes voisines : Pornichet, La Baule-Escoublac,
        Trignac, Montoir-de-Bretagne ou Saint-André-des-Eaux.
      </p>
      <p>
        On y vient pour une difficulté à l’école, une période de tension à la maison, une anxiété qui s’installe ou un
        événement qui ne passe pas. Dans ce dernier cas, <Link to="/emdr/">l’EMDR</Link> peut être une piste ; nous en
        parlons avant de commencer.
      </p>
    </PageCabinet>
  );
}
