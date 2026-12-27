import { index, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("pages/accueil.tsx"),
  route("psychologue-saint-nazaire", "pages/saint-nazaire.tsx"),
  route("psychologue-carquefou", "pages/carquefou.tsx"),
  route("psychologue-enfant-adolescent", "pages/enfant-adolescent.tsx"),
  route("parentalite-famille", "pages/parentalite.tsx"),
  route("psychologue-adulte", "pages/adulte.tsx"),
  route("emdr", "pages/emdr.tsx"),
  route("tarifs-mon-soutien-psy", "pages/tarifs.tsx"),
  route("mentions-legales", "pages/mentions-legales.tsx"),
  route("confidentialite", "pages/confidentialite.tsx"),
  route("404", "pages/introuvable.tsx"),
] satisfies RouteConfig;
