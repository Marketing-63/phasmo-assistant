# Phasmo Assistant

PWA mobile en React, TypeScript et Tailwind CSS pour aider les joueurs de Phasmophobia à identifier l'entité pendant une partie.

## Fonctionnalités

- Journal sombre mobile first
- Nouvelle partie et reprise via `localStorage`
- 3 onglets en partie : preuves, comportements, analyse
- Filtrage des entités par preuves confirmées ou exclues
- Score indicatif par entité selon preuves et comportements observés
- Suggestions de tests utiles pendant la partie
- Manifest, icônes et service worker pour une utilisation hors ligne après premier chargement

## Développement

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Déploiement Vercel

Vercel détecte automatiquement Vite. La configuration `vercel.json` définit :

- `npm run build` comme commande de build
- `dist` comme dossier de sortie
- une réécriture SPA vers `index.html`

Après avoir poussé le dépôt sur GitHub, importer le projet dans Vercel et conserver les réglages par défaut.
