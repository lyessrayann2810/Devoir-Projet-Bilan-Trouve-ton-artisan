# Trouve ton artisan ! — Projet React

Plateforme front (React) permettant de rechercher des artisans en Auvergne‑Rhône‑Alpes et de les contacter via un formulaire.

## Prérequis
- Node.js 18+ recommandé
- (Optionnel) Maildev pour tester l’envoi d’e-mail en local

## Installation
```bash
npm install
```

## Lancer le front
```bash
npm run dev
```
Puis ouvrir l’URL indiquée (par défaut http://localhost:5173).

## Lancer l’API mail locale (optionnel)
Cette API sert uniquement en développement pour envoyer les messages vers Maildev.

1) Lancer Maildev (exemple) :
```bash
# si tu as maildev installé globalement
maildev
# UI : http://localhost:1080
# SMTP : localhost:1025
```

2) Lancer l’API :
```bash
npm run server
```
API par défaut : http://localhost:5174

> Si l’API n’est pas lancée, le formulaire bascule automatiquement sur un `mailto:` (ouverture du logiciel de messagerie).

## Données
Les données sont provisoires et viennent du fichier :
- `src/data/artisans.json`

## Pages
- Accueil : étapes + “artisans du mois”
- Liste artisans : par catégorie et/ou recherche (nom, spécialité, ville)
- Fiche artisan : infos + formulaire de contact + lien site web (si présent)
- Pages légales : placeholders
- 404 : page introuvable (router)

## Styles
- Bootstrap 5
- Sass (`src/styles/main.scss`)
- Palette utilisée (variables CSS) : `#f1f8fc`, `#0074c7`, `#00497c`, `#384050`, accents `#cd2c2e`, `#82b864`
