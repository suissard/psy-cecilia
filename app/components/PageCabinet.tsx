import type { ReactNode } from "react";
import { Link } from "react-router";
import type { Cabinet } from "../data/site.ts";
import { Carte, InfosCabinet, PageInterieure, PourQui } from "./Blocs.tsx";

export function PageCabinet({
  cabinet: c,
  autre,
  chapeau,
  children,
}: {
  cabinet: Cabinet;
  autre: Cabinet;
  chapeau: string;
  children: ReactNode;
}) {
  return (
    <PageInterieure
      nom={`Cabinet de ${c.ville}`}
      titre={`Psychologue à ${c.ville}`}
      chapeau={chapeau}
      objet={`Demande de rendez-vous à ${c.ville}`}
      lieu={c.ville}
    >
      <h2>Venir au cabinet</h2>
      <InfosCabinet cabinet={c} />
      <Carte cabinet={c} />
      {children}
      <h2>Qui peut consulter ?</h2>
      <PourQui />
      <p>
        {autre.principal ? `Mon cabinet principal est à ${autre.ville}` : `Je reçois aussi à ${autre.ville}`} : <Link to={autre.path}>voir le cabinet de {autre.ville}</Link>.
      </p>
    </PageInterieure>
  );
}
