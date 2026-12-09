# Restaurant Bunker : site one-page (React)

Vite + React 19 + TypeScript + Tailwind CSS v4 + structure shadcn/ui.

## Commandes
```bash
pnpm install     # installer les dépendances
pnpm dev         # lancer en local : http://localhost:5173
pnpm build       # compiler le site : dist/index.html, un seul fichier autonome
```

## Où modifier quoi
| Quoi | Fichier |
|---|---|
| Menu, prix, événements, photos, lien WhatsApp, réseaux | `src/data/bunker.ts` |
| Textes et sections de la page | `src/App.tsx` |
| Couleurs et polices (thème shadcn) | `src/index.css` |
| Aperçu WhatsApp (Open Graph), titre | `index.html` |

## Composants
- `src/components/ui/minimalist-spotlight-hero-with-kinetic-typography.tsx` : hero (titre animé mot par mot, halo qui suit la souris)
- `src/components/ui/layout-grid.tsx` : galerie (une photo touchée s'agrandit)
- `src/demos/` : démos d'origine des deux composants

`src/components/ui/` est le dossier par défaut de shadcn (voir `components.json`) :
la commande `pnpm dlx shadcn@latest add <composant>` y ajoute les composants, et
les imports `@/components/ui/...` des composants copiés s'appuient sur ce chemin.

## Notes techniques
- TypeScript 5.9 (et non 7) : TypeScript 7 n'a pas de version pour Android/Termux.
- `layout-grid.tsx` adapté : sans `next/image` (projet Vite) et `React.ReactNode` au lieu de `JSX.Element` (React 19).
- Photos temporaires Wikimedia Commons (crédits dans le pied de page) : à remplacer dans `PHOTOS` et `MENU`.
