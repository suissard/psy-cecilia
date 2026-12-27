import "@fontsource-variable/atkinson-hyperlegible-next/wght.css";
import fontUrl from "@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2?url";
import "./styles.css";
import type { ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation } from "react-router";
import { base, fichier } from "./data/site.ts";
import { EnTete } from "./components/EnTete.tsx";
import { PiedDePage } from "./components/PiedDePage.tsx";
import { BarreMobile } from "./components/Contact.tsx";

export function Layout({ children }: { children: ReactNode }) {
  // La page 404 est servie à n'importe quelle adresse : elle reste en HTML pur.
  const statique = useLocation().pathname.startsWith("/404");
  return (
    <html lang="fr">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#e4f0f2" />
        <link rel="icon" href={fichier("favicon.svg")} type="image/svg+xml" />
        <link rel="preload" href={fontUrl} as="font" type="font/woff2" crossOrigin="anonymous" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        {!statique && <ScrollRestoration />}
        {!statique && <Scripts />}
      </body>
    </html>
  );
}

export default function App() {
  return (
    <>
      <a className="evitement" href="#contenu">
        Aller au contenu
      </a>
      <EnTete />
      <main id="contenu" tabIndex={-1}>
        <Outlet />
      </main>
      <PiedDePage />
      <BarreMobile />
    </>
  );
}

export function ErrorBoundary() {
  return (
    <main className="cadre texte section">
      <h1>Cette page ne s’affiche pas</h1>
      <p>
        <a href={base}>Revenir à l’accueil</a>, ou appelez le <a href="tel:+33770052626">07 70 05 26 26</a>.
      </p>
    </main>
  );
}
