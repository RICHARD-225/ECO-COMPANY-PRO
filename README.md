# ECO-COMPANY SARL — site web

Site vitrine d'ECO-COMPANY SARL (Engineering and Construction Company, Bouaké — Côte d'Ivoire).
Pages : Accueil, À propos, Services, Réalisations, Contact.

## Démarrer

```bash
npm install
npm run dev       # développement — http://localhost:5173
npm run build     # version de production dans dist/
npm run preview   # prévisualiser la version de production
```

## Activer la réception des demandes de devis

1. Créer une clé gratuite sur [web3forms.com](https://web3forms.com) avec l'adresse eco.company.sarl@gmail.com.
2. Copier `.env.example` en `.env` et renseigner `VITE_WEB3FORMS_ACCESS_KEY=...` (ou la définir dans l'hébergeur).
3. Reconstruire le site (`npm run build`).

Sans clé, le formulaire valide les champs puis propose d'envoyer la demande pré-remplie par email ou WhatsApp : aucun faux message de succès n'est affiché.

## Remplacer les photos

Les photos actuelles sont provisoires. Pour les remplacer :

1. Déposer les nouveaux fichiers dans `ECO_COMPANY_ASSETS_ORGANISES/` (les originaux ne sont jamais modifiés).
2. Déclarer chaque image dans `scripts/optimize-images.mjs` (`IMAGES`) puis lancer `npm run images` (ffmpeg requis pour la vidéo).
3. Renseigner le texte alternatif et la nature du visuel dans `src/content/media.ts`.
4. Compléter les fiches de `src/content/projects.ts` (lieu, année, maître d'ouvrage) uniquement avec des informations confirmées.

## Déploiement

Le dossier `dist/` est un site statique. Les fichiers `public/_redirects` (Netlify) et `vercel.json` (Vercel) assurent le bon fonctionnement des URL directes (`/services`, `/contact`…).
