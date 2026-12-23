# Site de la CCI Mitidja-Blida

Site statique (HTML, CSS, JavaScript) en français, arabe (RTL) et anglais. Aucune compilation.

```bash
python3 -m http.server 8000   # puis http://localhost:8000
```

## Avant la mise en ligne

Copier depuis le site actuel, en gardant les mêmes noms :

- `images/logo.jpeg`
- `images/formation-excel-avance-nov-2026.jpeg`
- `images/photo-ccib-1.jpeg`, `photo-ccib-2.jpeg`, `photo-ccib-4.jpeg`
- `docs/formulaire-adhesion-cci-mitidja-blida.pdf` et `.docx`

Tant qu'ils manquent, le site les charge depuis `https://ccimitidjablida.pages.dev/`.
**Si ce nouveau site remplace l'ancien à la même adresse, cette copie est obligatoire.**

## Modifier les textes

Français : `index.html`. Arabe et anglais : `assets/js/i18n.js` (même clé `data-i18n`).

## Formulaires

Ils ouvrent la messagerie du visiteur avec un email pré-rempli vers `ccimitidja.20@gmail.com`.
Pour un envoi direct, il faudra brancher un service de formulaires ou un serveur.

Police : Cairo (licence OFL, `assets/fonts/LICENSE-Cairo.txt`).
