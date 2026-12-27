import { PageInterieure, PourQui } from "../components/Blocs.tsx";

export const meta = () => [{ title: "Page introuvable | Cécilia Chefgros" }, { name: "robots", content: "noindex" }];

export default function Introuvable() {
  return (
    <PageInterieure nom="Page introuvable" titre="Cette page n’existe pas" chapeau="L’adresse a peut-être changé. Voici où aller, ou appelez-moi directement.">
      <PourQui />
    </PageInterieure>
  );
}
