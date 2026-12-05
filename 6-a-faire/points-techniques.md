# Points techniques à traiter avant la mise en ligne

## À corriger dans le code

1. **Tarif visiteur.** Les données structurées JSON-LD de la page annoncent une inscription à
   1 000 MAD hors taxes, et le tarif est également affiché dans la carte visiteur et dans les
   informations pratiques. Ce tarif n'est pas confirmé par l'organisateur. Le retirer des trois
   endroits tant qu'il n'est pas validé.

2. **Image de partage social.** La balise `og:image` pointe vers
   `https://beautypharmaexpo.com/og-bpne-2027.jpg`, qui n'existe pas. Soit produire le visuel
   1200 x 630 à partir de la couverture officielle, soit retirer la balise. Une balise qui pointe
   vers un fichier absent dégrade l'aperçu sur LinkedIn et WhatsApp.

3. **Formulaires.** Les trois formulaires de la maquette, visiteur, exposant et partenaire, sont
   en simulation et n'envoient rien. Prévoir l'envoi côté serveur, la validation, un message de
   confirmation et le stockage conforme à la loi 09-08. La mention de consentement est déjà
   rédigée dans la maquette.

4. **Insight Tag LinkedIn.** Il n'est pas posé. Sans lui, impossible de savoir quels clics
   publicitaires aboutissent à une demande de dossier. Trente minutes de travail, à faire avant la
   prochaine campagne.

5. **Mentions de crédit photo.** La légende sous la grille des univers et la ligne de crédits du
   pied de page indiquent encore que les photographies viennent d'Unsplash. Ce n'est plus vrai
   pour les univers, l'événement et les exposants. Seules les trois photographies du Centre
   Culturel du Sacré-Cœur gardent leurs crédits Flickr et Wikimedia, qui doivent rester affichés.

## À vérifier à la recette

- Rendu à 360, 390, 430, 768, 834, 1024, 1280 et 1440 px. La maquette livrée ne déborde à aucune
  de ces largeurs.
- Contraste de l'or sur fond clair : utiliser `#7E6527` et non `#BA9D63`, qui tombe à 2,1 pour 1.
- `prefers-reduced-motion` : les animations doivent se couper.
- Chaque bouton, chaque ancre et chaque onglet de la modale doivent fonctionner au clavier.
- Poids de la page : la maquette embarque polices et photographies en base64 pour être ouvrable
  au double-clic. En production, servir les fichiers séparément, en WebP ou AVIF, avec `loading="lazy"`.

## À demander au graphiste

- L'export PDF du dossier `DP BEAUTY PHARMA_171126`, pour vérifier les corps, les interlignes et
  les marges.
- Le logo en SVG ou en PNG détouré. Les fichiers fournis ici sont détourés depuis la couverture
  LinkedIn, suffisants pour une maquette, pas pour une production.
- La confirmation de la serif italique de la signature.
- Les valeurs officielles des tons clairs, ivoire et papier, absents de tous ses documents.
