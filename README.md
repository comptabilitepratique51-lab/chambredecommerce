# CCI Mitidja-Blida — Site web de la Chambre de Commerce et d'Industrie de Blida

Site web officiel de la **Chambre de Commerce et d'Industrie Mitidja-Blida (CCI Mitidja-Blida)**, chambre de wilaya relevant de la Chambre Algérienne de Commerce et d'Industrie (CACI), sous la tutelle du ministère chargé du commerce (décret exécutif n° 22-83 du 26 février 2022).

> « Connecter. Développer. Représenter. » — Le réseau des entreprises qui créent l'avenir en Mitidja-Blida.

## Aperçu du site

| Page | Contenu |
| --- | --- |
| `index.html` | Accueil : diaporama (3 messages clés), chiffres, accès rapides, qui sommes-nous, mission, les 5 engagements, services, formation à la une, tarifs d'adhésion, actualités, brochures, FAQ |
| `pages/missions.html` | Notre mission détaillée, publics ciblés, les **5 engagements** en détail (Business Connect, rencontres acheteurs–fournisseurs, Business Challenges, visites d'entreprises, Conseil des Entreprises de Blida), catalogue des formations avec filtres |
| `pages/adhesion.html` | Tarifs (1 000 DA personne physique / 3 000 DA personne morale), étapes, les **9 avantages**, dossier à fournir (check-list interactive), formulaire officiel 2026 (PDF / Word / Google Docs) |
| `pages/certificat-origine.html` | Certificat d'origine & de fabrication, processus en 4 étapes, documents requis (check-list interactive), légalisation des documents commerciaux et invitations professionnelles |
| `pages/actualites.html` | Actualités, programme Business Connect et agenda des rendez-vous |
| `pages/inscription.html` | Formulaire d'inscription aux formations (pré-sélection via `?formation_key=…`), avec détail dynamique de la formation choisie |
| `pages/contact.html` | Coordonnées, carte de Blida et formulaire de contact (pré-sujet via `?sujet=…`) |
| `404.html` | Page d'erreur personnalisée |

## Site trilingue — Français / العربية / English 🇩🇿🇫🇷🇬🇧

Le site est disponible en **3 langues** : français (par défaut), arabe et anglais.

- **Sélecteur de langue** FR / العربية / EN dans la barre supérieure (sur toutes les pages) ; le choix est mémorisé dans le navigateur et peut aussi être forcé par l'URL (`?lang=ar`, `?lang=en`, `?lang=fr`). Sans choix explicite, la langue du navigateur est détectée automatiquement.
- **Version arabe** : traduction complète en arabe moderne et mise en page **RTL** (droite à gauche) avec les polices Noto Kufi Arabic / Noto Naskh Arabic.
- **Traductions** : le dictionnaire se trouve dans `assets/js/i18n.js` (les clés sont les textes français d'origine). Les formations et actualités traduisent leurs champs `*_ar` / `*_en` dans `assets/js/data.js`.
- **Pour ajouter/modifier un texte** : écrivez le texte en français dans le HTML, puis ajoutez l'entrée correspondante (ar + en) dans `assets/js/i18n.js`. Les messages générés en JavaScript (toasts, validations) passent par les clés `ui` du même fichier.

## Les 5 missions / engagements mis en avant

1. **Business Connect** — connecter les entreprises qui ont des besoins avec celles qui ont les solutions.
2. **Rencontres acheteurs – fournisseurs** — rendez-vous B2B pour favoriser les contrats locaux.
3. **Business Challenges** — un défi concret présenté par une entreprise, des solutions apportées par le réseau.
4. **Visites d'entreprises** — découvrir les réussites locales et partager les bonnes pratiques.
5. **Conseil des Entreprises de Blida** — recueillir les préoccupations des entreprises et les porter auprès des autorités : être la voix des entreprises.

## Coordonnées (telles qu'affichées sur le site)

- **Adresse :** 35, Cité Mouloud Sidi Abdelkader, Blida, Algérie
- **Tél/Fax :** 020 49 18 28 · **Mobile :** 0661 61 32 05
- **Emails :** ccimitidja.20@gmail.com · Cci-mitidja@caci.dz
- **Facebook :** page officielle CCI Mitidja-Blida

## Structure du projet

```
index.html                  Accueil
pages/
  missions.html             Missions, engagements & formations
  adhesion.html             Adhésion, tarifs & dossier
  certificat-origine.html   Certificats & légalisations
  actualites.html           Actualités & agenda
  inscription.html          Inscription aux formations
  contact.html              Contact & carte
assets/
  css/style.css             Design system (vert institutionnel, doré, crème)
  js/data.js                Données modifiables : formations & actualités (FR/AR/EN)
  js/i18n.js                Dictionnaire de traduction FR → AR / EN
  js/main.js                Navigation, diaporama, filtres, formulaires, langues…
  images/                   Photos (Atlas blidéen, rencontre B2B), favicon
404.html
```

Aucun outil de build : HTML/CSS/JS statique, prêt à déployer tel quel.

## Lancer le site en local

```bash
# depuis la racine du dépôt, au choix :
python3 -m http.server 8000
# ou
npx serve .
```

Puis ouvrez `http://localhost:8000`.

## Déployer

Le site est compatible avec tous les hébergeurs statiques :

- **Cloudflare Pages** (comme le site actuel `ccimitidjablida.pages.dev`) : connecter le dépôt, *Root directory* = racine, aucun *build command*.
- **GitHub Pages** : pousser sur `main` puis activer Pages sur la branche (racine du dépôt).
- **Netlify / Vercel** : *publish directory* = racine, aucun build.

## Personnaliser le contenu

- **Formations & actualités** : modifiez `assets/js/data.js` — le catalogue (accueil, missions, inscription) et les actualités se mettent à jour automatiquement partout.
- **Tarifs, textes, coordonnées** : modifiez directement les fichiers HTML de `pages/` (et `index.html`).
- **Formulaire d'adhésion téléchargeable** : les boutons pointent actuellement vers les documents officiels hébergés sur l'ancien site (`ccimitidjablida.pages.dev/docs/…`). Pensez à déposer vos PDF/Word dans ce dépôt (ex. `assets/docs/`) et à mettre à jour les liens dans `pages/adhesion.html`.
- **Logo officiel** : remplacez le monogramme SVG (`assets/images/favicon.svg` et le logo injecté dans `assets/js/main.js`) par le logo officiel de la Chambre si vous en avez un (JPEG/PNG dans `assets/images/`).

## Formulaires (contact & inscription)

Les formulaires fonctionnent **sans backend** : validation côté navigateur, génération d'une référence de suivi (`CCI-2026-XXXX`), conservation locale de la demande, puis envoi en un clic via un email pré-rempli vers `ccimitidja.20@gmail.com`.

Pour un traitement automatique des demandes en production, branchez les formulaires (`#contact-form`, `#inscription-form` dans `assets/js/main.js`) sur votre service habituel : Formspree, Web3Forms, une API interne, etc. — le point d'entrée est la fonction de soumission dans `main.js`.

## Technologies

HTML5 sémantique, CSS moderne (variables, grilles responsives, animations douces), JavaScript vanilla — aucune dépendance. Typographies Google Fonts (Archivo + Inter) avec replis système hors-ligne. Accessible (ARIA sur le menu et les FAQ, navigation au clavier, respect de `prefers-reduced-motion`).

---

© CCI Mitidja-Blida — Chambre de Commerce et d'Industrie de la wilaya de Blida.
