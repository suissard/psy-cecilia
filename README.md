# Site de Cécilia Chefgros, psychologue

React, React Router et Vite. Chaque page est générée en HTML statique.

```bash
npm install
npm run dev      # développement
npm run build    # génère build/client et liste les informations manquantes
npm run preview  # vérifie le résultat
```

- Coordonnées, horaires, photo, domaine : `app/data/site.ts`
- Titres et descriptions Google : `app/data/pages.ts`
- Textes : `app/pages/`

Mise en ligne : publier le contenu de `build/client` chez n'importe quel hébergeur statique, avec `404.html` comme page d'erreur.

`index.html` à la racine est l'ancien site, gardé pour référence. Il n'est pas publié.
