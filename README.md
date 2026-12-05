# Sky Baggage Signature

Service premium de bagages aériens : achat de kilos de bagages supplémentaires, revente des kilos inutilisés, identification des bagages par QR code et suivi de leur acheminement. Le service ne vend ni billets ni valises.

> **État actuel : maquette.** Seul le site web existe, sous forme de démonstration interactive où tout est simulé. Le back-end, la base de données, l'application mobile, l'administration et l'espace agents restent à construire.

## Références

- [Cahier des charges v1.2](docs/cahier-des-charges.md) : périmètre fonctionnel, sécurité, hébergement, planning (105 jours), recette.
- [ADR 0001 — Stack technique](docs/adr/0001-stack-technique.md) : choix de la stack.
- [ADR 0002 — Routage par langue et internationalisation](docs/adr/0002-routage-et-internationalisation.md) : URL par langue, choix de la langue, textes et slugs.
- [ADR 0003 — Jetons du design system](docs/adr/0003-jetons-de-design.md) : couleurs, espacements et ambiances, en CSS.

## Périmètre

- **8 pays :** Côte d'Ivoire, Ghana, Burkina Faso, Sénégal, Libéria, Cameroun, Angola, Guinée équatoriale. Les aéroports seront validés avant activation.
- **4 langues :** français, anglais, espagnol, portugais.
- **7 profils :** visiteur, acheteur, vendeur, agent, partenaire, support, administrateur.
- **Offres :** Économique 12 ou 23 kg, Business 18 ou 32 kg, avec une assurance bagage de 5 € par acheteur.

## Supports

| Support | Technologie | Dossier | État |
|---|---|---|---|
| Site responsive | Next.js 16 | [`web/`](web/) | Maquette |
| Applications iOS et Android | React Native (Expo) | `mobile/` | À créer |
| Interface agents (`agents.`) | Next.js | `web/` | Maquette partielle |
| Espace partenaires | Next.js | `web/` | À créer |
| Administration (`admin.`) | Next.js | `web/` | À créer |
| API (`api.`) | NestJS | `backend/` | À créer |
| Base de données | PostgreSQL (Prisma) | `backend/` | À créer |

## Stack

- **Web :** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4
- **Mobile :** React Native avec Expo, TypeScript, une seule base de code pour iOS et Android
- **Back-end :** Node.js, NestJS, TypeScript, API REST documentée en OpenAPI, Prisma, BullMQ et Redis
- **Base de données :** PostgreSQL
- **Intégrations :** Stripe (paiement), FCM (push), Twilio (SMS, WhatsApp), SendGrid (e-mail)
- **Hébergement :** VPS de production et de recette, Docker, Nginx, Cloudflare, GitHub Actions

Identité visuelle : bleu foncé `#081F32`, doré `#C7A362`, ivoire `#F7F4EF`.

## Démarrage

Seul le site web se lance pour l'instant. Prérequis : Node.js 22.22.2+ (ou 24.15+), voir `.nvmrc`.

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
docs/               Cahier des charges, ADR, Definition of Done, workflow des tâches
web/                Site, administration, espaces agents et partenaires (Next.js)
mobile/             Applications iOS et Android (Expo, à venir)
backend/            API NestJS et migrations Prisma (à venir)
```

## Équipe

Le projet s'appuie sur des agents Claude Code définis dans [`.claude/agents/`](.claude/agents/). Chacun a le profil d'un senior avec plus de 10 ans d'expérience.

| Agent | Rôle | Modifie le code | Modèle |
|---|---|---|---|
| `tech-lead` | Architecture, découpage, contrats d'API, ADR, décision de livraison | Non | `opus` |
| `ui-ux-designer` | Écrans et états, design system, parcours, accessibilité | Oui (tokens, composants) | `sonnet` |
| `frontend-nextjs` | Site, administration, espaces agents et partenaires | Oui | `sonnet` |
| `mobile-expo` | Applications iOS et Android | Oui | `sonnet` |
| `backend-nestjs` | API, logique métier, Stripe, Twilio, SendGrid, FCM | Oui | `opus` |
| `database-postgres` | Schéma, migrations, concurrence, données personnelles | Oui | `opus` |
| `devops-sre` | Docker, CI/CD, VPS, Cloudflare, sauvegardes, supervision | Oui | `sonnet` |
| `code-reviewer` | Relecture des modifications | Non | `opus` |
| `qa-engineer` | Tests automatisés et recette | Oui (tests) | `sonnet` |
| `security-engineer` | Revue de sécurité, menaces, conformité | Non | `opus` |
| `pentester` | Tests d'intrusion, en local et en recette uniquement | Non | `opus` |

Le choix du modèle selon la complexité de la tâche est décrit dans [CLAUDE.md](CLAUDE.md).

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
