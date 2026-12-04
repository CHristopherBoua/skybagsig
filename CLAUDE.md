# Sky Baggage Signature

Lire [README.md](README.md) pour le projet, [docs/workflow-taches.md](docs/workflow-taches.md) pour le cycle des tâches.

Le [cahier des charges](docs/cahier-des-charges.md) est la référence fonctionnelle. La stack est fixée par l'[ADR 0001](docs/adr/0001-stack-technique.md) : Next.js, React Native (Expo), NestJS, PostgreSQL.

## Règle de fin de tâche

Une tâche n'est terminée que si tous les critères applicables de [docs/definition-of-done.md](docs/definition-of-done.md) sont remplis. Avant de déclarer une tâche finie :

1. Relire la DoD : critères communs, critères de la stack, critères du type de tâche.
2. Lancer réellement les commandes de vérification et rapporter leur résultat, échecs compris.
3. Lister chaque critère non rempli ou non vérifiable. Ne jamais l'omettre.

Une tâche avec un critère non rempli reste « En cours ». Il n'existe pas de « terminé à 90 % ».

## Choix du modèle

Choisir le modèle selon la complexité et le risque de la tâche, pas selon l'agent.

| Modèle | Alias | Pour quelles tâches |
|---|---|---|
| Claude Opus 5.5 | `opus` | Tâches complexes ou à risque : architecture, conception d'API, schéma et migrations, paiement, authentification, droits, concurrence, revue de code, sécurité, pentest, bug difficile à diagnostiquer, refactoring sur plusieurs fichiers |
| Claude Sonnet 5.5 | `sonnet` | Tâches courantes et bien cadrées : composant ou écran à partir d'une maquette, endpoint simple sur un modèle existant, écriture de tests, CI, Docker, correction de bug localisé |
| Claude Haiku 5.5 | `haiku` | Tâches légères et mécaniques : faute de frappe, texte, renommage, mise en forme, mise à jour de documentation simple |

Modèle par défaut de chaque agent, fixé dans le champ `model` de `.claude/agents/*.md` :

- `opus` : `tech-lead`, `backend-nestjs`, `database-postgres`, `code-reviewer`, `security-engineer`, `pentester`
- `sonnet` : `ui-ux-designer`, `frontend-nextjs`, `mobile-expo`, `qa-engineer`, `devops-sre`

Règles :

- Une tâche d'un agent `sonnet` qui touche au paiement, à l'authentification, aux droits ou aux données personnelles passe sur `opus`. Le préciser au lancement de l'agent (paramètre `model`).
- Une tâche légère d'un agent `opus` peut passer sur `sonnet` ou `haiku`.
- En cas de doute, prendre `opus`. Une erreur coûte plus cher que le modèle.
- Après deux échecs sur la même tâche avec `sonnet`, reprendre avec `opus`.

## Règles permanentes

- Ne jamais travailler directement sur `main`.
- Next.js 16 : lire `web/node_modules/next/dist/docs/` avant d'utiliser une API Next. Voir `web/AGENTS.md`.
- Aucun secret dans le dépôt.
- Aucun montant en flottant.
- Ne jamais inventer une règle commerciale encore ouverte (section H du cahier des charges : prix, commissions, devises, remboursements…). La rendre paramétrable et la signaler.
