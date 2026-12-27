import type { Config } from "@react-router/dev/config";
import { pages } from "./app/data/pages.ts";
import { base } from "./app/data/site.ts";

// Aucun serveur : chaque page est générée en HTML complet au moment du build.
export default {
  ssr: false,
  basename: base,
  prerender: [...pages.map((p) => p.path), "/404/"],
} satisfies Config;
