# Audit du site de Cécilia Chefgros

Audit du fichier `index.html` d'origine, le 27 décembre 2026. « Fait » : corrigé dans la version React.

## À régler en premier

| Constat | Conséquence | État |
|---|---|---|
| **Adresse de Carquefou.** « 6 rue des Arquebusiers » n'existe pas dans la Base Adresse Nationale, qui connaît « 6 avenue de l'Arquebusier ». Des annuaires y placent déjà des thérapeutes. | Patients égarés, et Google relie mal le site, la fiche et les annuaires. | Corrigé et confirmé |
| **Photo cassée.** Elle pointe vers un lien Discord temporaire, déjà expiré (erreur 404). | Le visage de la praticienne, premier élément de confiance, n'apparaît pas. | Fait : portrait hébergé avec le site |
| **« Remboursé » sans précision.** L'Assurance Maladie rembourse 60 %, la complémentaire 40 %, pour 12 séances par an, sous conditions, et seulement chez une psychologue conventionnée. | Promesse trompeuse, déception après la séance. | Page dédiée faite. **Convention à confirmer** |
| **Mentions légales « à compléter »** (SIRET, statut, hébergeur). | Obligation légale non remplie, visible du public. | **Informations à fournir** |
| **Aucun horaire.** | Information très recherchée, et utile à Google. | **À fournir** |

## Référencement

| Constat | État |
|---|---|
| Une seule page pour deux villes, trois publics et l'EMDR : aucune page ne répond précisément à « psychologue Carquefou » ou « psychologue enfant Saint-Nazaire ». | Fait : 8 pages ciblées, plus 2 pages légales |
| Données structurées invalides : le type `Psychologist` n'existe pas sur schema.org, et un seul établissement portait deux adresses. | Fait : un établissement par cabinet, relié à la praticienne, avec coordonnées GPS |
| Ni URL canonique, ni sitemap, ni robots.txt, ni image de partage. | Fait, actif dès que le domaine est renseigné |
| Tailwind chargé par CDN, outil prévu pour le développement : styles calculés dans le navigateur, affichage retardé. | Fait : HTML complet généré à l'avance (environ 6 Ko compressé pour l'accueil), CSS et police hébergés sur place |

React seul enverrait une page vide que Google doit exécuter. Ici, chaque page est générée en HTML au moment du build : son contenu est lisible sans JavaScript.

## Expérience et interface

| Constat | État |
|---|---|
| Les adresses n'arrivent qu'en septième section. | Fait : sous le titre, dès l'accueil |
| Tout est en cartes arrondies sur fonds dégradés : rien ne ressort. | Fait : mise en page plus sobre, l'arbre fleuri devient le seul élément fort |
| Texte souvent en 12 à 14 px, blanc sur terracotta clair (contraste d'environ 3,8 pour 4,5 requis). | Fait : texte à 18 px, terracotta assombri, police Atkinson Hyperlegible conçue pour la lisibilité |
| Fenêtres légales sans gestion du focus clavier. | Fait : vraies pages |
| Aucune consigne en cas d'urgence. | Fait : 3114, 15 et 112 en pied de page |

Conservé, car c'était bon : le ton, l'appel direct sans plateforme, la barre « Appeler / Écrire » sur mobile, les couleurs.

## Confidentialité

- La politique de confidentialité ne mentionnait pas les cartes Google. **Fait** : elle indique que Google reçoit l'adresse IP du visiteur. Test du 27 décembre 2026 dans un navigateur vierge : aucun cookie déposé.
- Les polices venaient des serveurs de Google. **Fait** : hébergées avec le site.
- L'adresse Gmail reçoit des informations de santé. **Conseillé** : une adresse au nom du domaine, ou une messagerie sécurisée de santé.

## Déontologie

- Les Fleurs de Bach étaient présentées au même niveau que l'EMDR. Leur efficacité n'est pas démontrée ; le site le dit désormais. **À valider par Cécilia.**
- La formation EMDR n'est pas précisée. L'indiquer (organisme, niveau) rassure et distingue.
- Ne pas publier de témoignages de patients.

## Être trouvée : ce qui reste à faire hors du site

Par ordre d'effet attendu. Aucun site ne garantit une position dans Google.

1. **Créer une fiche Google Business Profile par cabinet, en commençant par Saint-Nazaire, le cabinet principal.** C'est elle qui alimente la carte affichée au-dessus des résultats. Catégorie « Psychologue », horaires, photos du lieu, lien vers la page du cabinet correspondant.
2. **Choisir un domaine**, le renseigner dans `app/data/site.ts`, puis déclarer le site dans Google Search Console et y envoyer `sitemap.xml`.
3. **Figurer dans l'annuaire Mon soutien psy** de l'Assurance Maladie, si la convention est signée.
4. **Utiliser partout les mêmes nom, adresse et téléphone** : Pages Jaunes, annuaires de santé, maison médicale.
5. **Obtenir des liens locaux** : site de la maison médicale, mairies, écoles et associations de parents, confrères et médecins.
6. **Étoffer les pages avec l'expérience réelle de Cécilia** : parcours, formations, accès, photos des cabinets. C'est ce que les concurrents ne peuvent pas copier.
7. **Plus tard**, un article par trimestre sur une question entendue en consultation (« refus scolaire : que faire ? »).

À éviter : une page par commune voisine avec un texte identique. Google les traite comme du contenu trompeur.

## Textes à relire par Cécilia

Les pages publics, EMDR et tarifs développent les textes d'origine. Elles parlent à la première personne : elle doit valider ce qui décrit sa pratique, notamment le déroulement de l'EMDR, la confidentialité avec les adolescents et la venue des parents sans l'enfant.

## Sources

- [Mon soutien psy, Assurance Maladie](https://www.ameli.fr/assure/remboursements/rembourse/remboursement-seance-psychologue-mon-soutien-psy) (3 décembre 2026)
- [Prise en charge d'un psychologue, Service Public](https://www.service-public.gouv.fr/particuliers/vosdroits/F34917?lang=fr) (vérifié le 3 décembre 2026). La loi 2026 prévoit de généraliser le tiers payant ; décret attendu, page à mettre à jour ensuite.
- [Annuaire doqi, thérapeutes à Carquefou](https://www.doqi.fr/psychotherapeutes/carquefou-44470)
