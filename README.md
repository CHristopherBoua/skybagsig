# Sky Baggage Signature

Service premium de bagages aériens : achat de kilos supplémentaires, revente de franchises bagage entre voyageurs et suivi des bagages.

> **État actuel : maquette.** Seul le site web existe, sous forme de démonstration interactive. Aucune compagnie aérienne n'est reliée, aucun paiement n'est effectué. Le backend, la base de données et l'application mobile restent à construire.

## Surfaces

| Surface | Public | Technologie | Dossier | État |
|---|---|---|---|---|
| Site | Voyageurs, partenaires | Next.js 16 | [`web/`](web/) | Maquette |
| Application mobile | Voyageurs | Flutter | `mobile/` | À créer |
| Espace agent | Agents aéroport (scan, suivi) | Next.js et Flutter | `web/`, `mobile/` | Maquette |
| API | Toutes les surfaces | Python, FastAPI | `backend/` | À créer |
| Base de données | — | PostgreSQL | `backend/` (migrations) | À créer |

## Stack

- **Web** : Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Motion
- **Mobile** : Flutter (Dart)
- **Backend** : Python 3.12+, FastAPI, Pydantic v2, SQLAlchemy 2, Alembic
- **Base de données** : PostgreSQL

## Démarrage

Seul le site web se lance pour l'instant. Prérequis : Node.js 20+.

```bash
cd web
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000). Détails dans [web/README.md](web/README.md).

## Structure

```
.claude/agents/     Équipe d'agents de développement
.github/            Modèles d'issue et de pull request
docs/               Règles de travail : tâches, Definition of Done, ADR
web/                Site Next.js (maquette)
mobile/             Application Flutter (à venir)
backend/            API Python et migrations (à venir)
```

## Équipe

Le projet s'appuie sur des agents Claude Code définis dans [`.claude/agents/`](.claude/agents/). Chacun a le profil d'un senior avec plus de 10 ans d'expérience.

| Agent | Rôle | Modifie le code |
|---|---|---|
| `tech-lead` | Architecture, découpage, contrats d'API, décision de livraison | Non |
| `frontend-nextjs` | Site web Next.js | Oui |
| `mobile-flutter` | Application mobile Flutter | Oui |
| `backend-python` | API FastAPI et logique métier | Oui |
| `database-postgres` | Schéma, migrations, performance, RGPD | Oui |
| `devops-sre` | Docker, CI/CD, déploiement, observabilité | Oui |
| `code-reviewer` | Relecture des modifications | Non |
| `qa-engineer` | Stratégie et écriture des tests | Oui (tests) |
| `security-engineer` | Revue de sécurité, menaces, conformité | Non |
| `pentester` | Tests d'intrusion sur les environnements locaux et de recette uniquement | Non |

Exemple d'utilisation dans Claude Code : « utilise `tech-lead` pour planifier l'API d'achat de kilos ».

## Gestion des tâches

Les tâches sont suivies dans les issues GitHub, avec le modèle [`.github/ISSUE_TEMPLATE/tache.md`](.github/ISSUE_TEMPLATE/tache.md). Cycle de vie :

```
Backlog → Prête → En cours → En revue → En test → Terminée → Livrée
```

Détail des statuts, branches et rôles : [docs/workflow-taches.md](docs/workflow-taches.md).

## Quand une tâche est-elle terminée ?

Les règles sont dans [docs/definition-of-done.md](docs/definition-of-done.md). Elles définissent trois niveaux :

1. **Prête** : la tâche a un objectif, des critères d'acceptation vérifiables et un responsable.
2. **Terminée** : code vérifié, tests passants, revue faite, validation QA, documentation à jour.
3. **Livrable** : CI verte, aucune vulnérabilité critique ou haute, retour arrière prévu, accord du `tech-lead`.

Une tâche qui ne remplit pas un critère n'est pas terminée.

## Licence

Voir [LICENSE](LICENSE).
