# Beauty Pharma Nutri Expo 2027, dossier de reprise du site

Casablanca, 30 novembre 2026 · EASYCOM
Contact projet : Dr Haitam Bechchari, directeur commercial et marketing

---

## Ce que contient ce dossier

| Dossier | Contenu |
|---|---|
| `1-maquette/index.html` | La maquette validée, à ouvrir au double-clic. Autonome : polices et photographies embarquées, aucune connexion requise. |
| `2-charte/` | Palette officielle en CSS et en JSON, règles de typographie, fichiers de police sous licence, logo et éléments de marque. |
| `3-photos/` | Les photographies aux formats exacts du site, et leurs originaux en pleine définition. |
| `4-contenus/` | Tous les textes du site, section par section, mot pour mot. |
| `5-apercus/` | Rendus de référence en 1440 px et en 390 px. |
| `6-a-faire/` | Les points techniques et éditoriaux à traiter avant la mise en ligne. |

---

## L'événement

Première édition. **Samedi 23 janvier 2027, Centre Culturel du Sacré-Cœur, Casablanca.**
Plateforme BtoB réunissant dermocosmétique, nutraceutique, longévité et innovation en santé.
Public : laboratoires, pharmaciens et parapharmaciens, dermatologues, médecins esthétiques,
nutritionnistes, distributeurs, institutions.

---

## L'état de la maquette

La structure, l'ordre des sections, les textes, les menus, les formulaires, les animations et le
responsive sont ceux de la version validée par la direction. **Ils ne doivent pas être modifiés.**

Trois choses seulement ont été mises à jour par rapport à cette version validée :

1. **Les couleurs**, alignées sur les valeurs relevées au pixel sur les fichiers du graphiste.
2. **Les polices**, remplacées par Figtree, la police du dossier InDesign officiel.
3. **Les photographies**, remplacées par la série fournie par l'organisateur.

---

## Architecture du site

Une seule page, neuf sections dans cet ordre :

1. En-tête fixe avec navigation et bouton S'inscrire
2. Accueil, avec la couverture officielle, le verrouillage, le médaillon et le compte à rebours
3. Participer à l'édition 2027, trois parcours
4. L'événement
5. Les univers, quatre blocs
6. Le programme, cinq axes
7. Exposants
8. Partenaires fondateurs
9. Un lieu d'exception et informations pratiques, puis pied de page

Trois parcours distincts, chacun avec son formulaire dans une fenêtre à trois onglets :
**S'inscrire**, **Exposer**, **Devenir partenaire fondateur**.

---

## Où va chaque photographie

Dans le code de la maquette, les images portent encore leurs noms d'origine. Correspondance :

| Emplacement sur le site | Clé dans le code | Fichier livré | Définition | Format attendu |
|---|---|---|---|---|
| Univers Beauty | `serumsOr` | `univers-beauty.jpg` | 1000 x 1249 | 4/5 |
| Univers Nutrition | `agrumes` | `univers-nutrition.jpg` | 696 x 870 | 4/5 |
| Univers Longévité | `portrait` | `univers-longevite.jpg` | 696 x 870 | 4/5 |
| Univers Innovation | `microscope` | `univers-innovation.jpg` | 696 x 870 | 4/5 |
| Carte Je viens en visiteur | `visiteur` | `carte-visiteur.jpg` | 500 x 162 | 405 x 208 |
| Carte J'expose mes solutions | `serums` | `carte-exposant.jpg` | 500 x 162 | 405 x 208 |
| Carte Je deviens partenaire fondateur | `feuille` | `carte-partenaire.jpg` | 482 x 162 | 405 x 208 |
| L'événement, image haute | `peau` | `evenement-image-haute.jpg` | 752 x 941 | 4/5 |
| L'événement, vignette | `capsules` | `evenement-vignette.jpg` | 1200 x 900 | 4/3 |
| Exposants, fond pleine largeur, et vignette Événement | `labo` | `exposants-plein-ecran.jpg` | 1600 x 900 | 16/9 |
| Accueil, fond | couverture officielle | `2-charte/logos/couverture-officielle.jpg` | 2048 x 1467 | 7/5 |
| Lieu : façade, nef et vitrail | `facade`, `nef`, `vitrail` | photographies réelles du Centre Culturel, créditées | — | — |

La clé `visiteur` a été ajoutée au code. Dans la version d'origine, la carte Visiteur et l'univers
Innovation partageaient la même image ; elles sont désormais indépendantes. C'est la seule
modification apportée au code en dehors des couleurs, des polices et des photographies.

### Définitions à relever

Trois images sont livrées en définition insuffisante pour leur emplacement :
`carte-visiteur.jpg`, `carte-exposant.jpg` et `carte-partenaire.jpg` font 500 x 162 pixels alors
que leur cadre s'affiche en 405 x 208, soit 810 x 416 sur un écran à haute densité. Elles sont
donc agrandies et paraissent molles. **À refaire en 1200 x 620 avant la mise en ligne.**

Les quatre images des univers, en 696 x 870, conviennent en affichage standard mais seraient
meilleures en 1000 x 1250 pour les écrans à haute densité.

Les originaux en pleine définition sont dans `3-photos/originaux/`, pour tout recadrage ultérieur.

## La règle à ne pas perdre de vue

La direction artistique vient des fichiers du graphiste, pas d'un goût personnel. Chaque couleur de
`2-charte/palette.css` porte son origine en commentaire : « mesuré » si elle a été relevée sur un
fichier officiel, « dérivé » sinon. Les valeurs dérivées doivent être validées par le graphiste
avant la mise en ligne. Celles qui manquent encore sont listées dans `6-a-faire/`.

L'or est un accent, jamais un fond. Sur la couverture officielle, sept pixels sur cent soixante-dix-neuf
mille sont dorés.

---

## En production

La maquette embarque tout en base64 pour être ouvrable sans serveur. En production, servir les
fichiers séparément : polices en woff2 avec `font-display: swap`, photographies en WebP ou AVIF avec
`loading="lazy"` et des tailles responsives. La page doit rester sous deux secondes de premier
affichage sur une connexion mobile marocaine.

## Formulaire et intégrations

Le formulaire enregistre chaque demande dans un classeur Google Sheets distinct (**Visiteurs**,
**Exposants**, **Partenaires**) et envoie la notification à l’adresse email dédiée à ce
formulaire, puis ouvre WhatsApp avec un message prérempli. La procédure de configuration du
Google Apps Script et des variables d’environnement est décrite dans `INTEGRATIONS.md`.

