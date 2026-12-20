# Onystic Lumière

Site vitrine : communication animale, bébés & enfants, défunts, soins énergétiques, cartomancie.
Le contenu est modifiable par Marine depuis **Pages CMS** (app.pagescms.org), sans toucher au code.

## Comment ça marche

1. Marine modifie un texte, une photo ou un tarif dans Pages CMS et clique sur « Enregistrer ».
2. Pages CMS enregistre la modification dans ce dépôt GitHub.
3. GitHub reconstruit et publie le site automatiquement (1 à 2 minutes).

## Organisation du dépôt

```
src/
  _data/accueil.json     contenu de la page d'accueil (modifiable dans le CMS)
  _data/site.json        réglages : liens d'agenda et d'avis, e-mail, réseaux, pied de page
  services/*.md          les 5 pages de services (modifiables dans le CMS)
  _includes/             gabarits : menu, pied de page, mise en page des services
  index.njk              gabarit de la page d'accueil
  mentions-legales.njk   mentions légales et CGV (modifiées dans le code)
  merci.njk              page affichée après l'envoi du formulaire
  style.css, avis.js     design et chargement des avis
  images/                toutes les photos
.pages.yml               ce que Marine voit et peut modifier dans Pages CMS
eleventy.config.js       configuration du générateur de site
.github/workflows/       publication automatique
```

## Mise en place (une seule fois)

1. Copier le contenu de ce dossier à la racine du dépôt GitHub, **en remplaçant** les anciens fichiers.
2. Placer toutes les images de l'ancien dossier `images/` dans `src/images/`.
3. GitHub > Settings > Pages > Source : choisir **GitHub Actions**.
4. Remplacer `VOTRE_ACCESS_KEY_ICI` dans `src/_data/site.json` par la clé gratuite de web3forms.com (avec l'e-mail de Marine).
5. Vérifier dans l'onglet Actions que « Publier le site » passe au vert, puis ouvrir le site.
6. Connecter le dépôt à Pages CMS (app.pagescms.org) avec le compte GitHub de Marine.

## Tester sur son ordinateur (facultatif)

```bash
npm install
npm start
```

Puis ouvrir l'adresse indiquée (http://localhost:8080).

## Ce que Marine ne peut pas modifier seule

- Les mentions légales et les CGV (`src/mentions-legales.njk`).
- La structure et le design des pages (`src/_includes/`, `style.css`).
