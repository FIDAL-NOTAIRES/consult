# CONSULT

Application interne FIDAL Notaires Paris : transformer le recueil d'un premier
rendez-vous (transcription Plaud) en note interne ou note client.

Ce dépôt contient le **squelette** : navigation complète (matières → types →
recueil → note) et une fonction serverless de génération de note en *stub*.
Les contenus (questionnaires de recueil, gabarits de note) restent à construire,
type par type, dans `src/data/referentiel.js` et `api/generate-note.js`.

Stack : React + Vite (comme REDPAR) · fonction serverless Vercel `api/`.

## Développement local

```bash
npm install
npm run dev
```

L'app tourne sans clé (la fonction renvoie une note factice). Pour tester la
génération réelle en local, créer un fichier `.env` (voir `.env.example`).

## Structure

```
api/generate-note.js        Fonction serverless (appel API Anthropic, stub)
src/data/referentiel.js     Taxonomie matières / types — SOURCE UNIQUE des contenus
src/components/             Header, Breadcrumb, cartes
src/screens/               Home, MatiereTypes, Chooser, SuccessionEntry, Recueil, Note
src/index.css              Charte FIDAL v2.2 (bandeau calé sur REDPAR)
```

## Déploiement Vercel (checklist)

1. Pousser ce dossier dans un dépôt de l'organisation **FIDAL-NOTAIRES** sur GitHub.
2. Sur Vercel : **Add New… → Project → Import** le dépôt.
3. Framework détecté : **Vite**. Build `npm run build`, output `dist` (valeurs par défaut, rien à changer).
4. **Settings → Environment Variables** : ajouter `ANTHROPIC_API_KEY` (la vraie clé, jamais dans le code).
5. **Deploy**. Le dossier `api/` est automatiquement servi en fonctions serverless.

La clé API ne vit que côté serveur : le navigateur appelle `/api/generate-note`,
qui appelle l'API Anthropic. Elle n'est jamais exposée au client.
