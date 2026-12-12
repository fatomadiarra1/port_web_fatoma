# Portfolio — Fatoma Diarra
React + Vite + TypeScript (strict) + Tailwind CSS v4 · hébergement Vercel.

## Démarrage
```bash
npm install
npm run dev
```
Personnalisez le contenu dans `src/data/profile.ts`.

## Déploiement (Vercel)
1. Pousser le dépôt sur GitHub, l'importer dans Vercel.
2. Renseigner les variables de `.env.example` (sans préfixe `VITE_`), séparément pour Production et Preview.
3. Dans GitHub : activer Secret Scanning, Push Protection, Dependabot alerts et Code scanning.
4. Avant chaque publication : `npm run audit:deps && npm run build`.

## Sécurité
En-têtes et CSP dans `vercel.json` ; formulaire validé côté serveur dans `api/contact.ts`. Voir `SECURITY.md`.

## CV et Turnstile
- **CV :** remplacez `public/cv-fatoma-diarra.pdf` (actuellement un PDF d'exemple) par votre CV. Évitez d'y publier téléphone ou adresse personnelle.
- **Turnstile :** créez un widget sur le tableau de bord Cloudflare, puis renseignez `VITE_TURNSTILE_SITE_KEY` (publique) et `TURNSTILE_SECRET_KEY` (secrète, sans préfixe `VITE_`). Sans clé secrète, l'API refuse les envois (fail closed). Pour tester en local, utilisez les clés de test Cloudflare.
