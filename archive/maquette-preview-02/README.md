# Archive : maquette « Preview 02 »

Cette archive conserve les deux vues retirées du site public par la tâche #11 : l'aperçu de l'application mobile voyageur (`app`) et l'espace agent (`agent`), ainsi que la barre de sélection de mode (`PreviewBar`).

Elle est conservée à titre de référence pour les écrans futurs de l'application mobile et de l'interface agents. Elle n'est ni compilée ni analysée par le linter : elle vit hors de `web/`.

## Origine

- Étiquette Git annotée : `maquette-preview-02`
- Commit : `ff6e0a9` (dernier commit de `main` contenant les trois modes `site`, `app` et `agent`)

## Contenu

| Fichier | Contenu |
| --- | --- |
| `vues-app-agent.tsx` | Fonctions des vues `appHome`, `appBuy`, `appSell`, `appTrack`, `appTrips`, `appProfile`, `renderApp`, `renderAgent`, et le rendu racine à trois conteneurs, extraits de `web/src/app/page.tsx`. Fragment non compilable seul. |
| `PreviewBar.tsx` | Composant du sélecteur de mode (non affiché dans la maquette finale). |
| `styles-app-agent.css` | CSS propre à ces vues extrait de `web/src/app/globals.css` : `.hide`, `.previewbar`, `.app-*`, `.phone`, `.mobile-*`, `.agent*`, `.scanbox`, `.card`, etc. |

## Relire la maquette complète

```bash
git checkout maquette-preview-02
cd web
npm ci
npm run dev
```

Ouvrir http://localhost:3000. Les trois modes étaient pilotés par `state.mode` (`site`, `app`, `agent`) ; la barre `PreviewBar` n'était pas affichée, le mode se changeait via l'état stocké dans `sessionStorage` (clé `sky-baggage-signature-demo-2`).

Pour afficher le mode application ou agent, taper dans la console du navigateur, puis recharger la page :

```js
sessionStorage.setItem("sky-baggage-signature-demo-2", JSON.stringify({ mode: "app" })) // ou "agent"
```

`readStoredState` fusionne cette valeur avec l'état par défaut. Pour revenir au site : remplacer `"app"` par `"site"`, ou fermer l'onglet.

Pour revenir au code actuel : `git checkout main`.
