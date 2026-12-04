# ADR 0001 — Stack technique

- **Statut :** acceptée
- **Date :** 4 décembre 2026
- **Référence :** [cahier des charges](../cahier-des-charges.md), section E.1

## Contexte

Le cahier des charges v1.2 fixe la stack de référence : PostgreSQL, Next.js pour le web, React Native (Expo) pour le mobile, Node.js (NestJS) pour le back-end, avec Python et Rust en options. Une première version de l'équipe d'agents supposait Flutter et Python. Il faut un seul choix, appliqué par toute l'équipe.

## Décision

On suit le cahier des charges.

| Couche | Choix |
|---|---|
| Base de données | PostgreSQL |
| Web (site, administration, espace agents, espace partenaires) | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 |
| Mobile iOS et Android | React Native avec Expo, TypeScript, une seule base de code |
| Back-end | Node.js, NestJS, TypeScript, API REST documentée en OpenAPI |
| Accès aux données | Prisma (schéma, migrations, client typé) ; SQL brut paramétré pour les verrous et requêtes critiques |
| Tâches asynchrones | BullMQ et Redis, pour les notifications et le traitement des webhooks |
| Paiement | Stripe (cartes, Apple Pay, Google Pay, Klarna selon éligibilité) |
| Notifications | FCM (push), Twilio (SMS, WhatsApp Business), SendGrid (e-mail) |
| Hébergement | VPS (production et recette séparées), Docker, Nginx, Cloudflare |
| Code et CI/CD | GitHub, GitHub Actions |

Organisation du dépôt :

```
web/       Next.js
mobile/    Expo
backend/   NestJS et migrations Prisma
packages/  Code partagé si besoin (client d'API généré depuis l'OpenAPI)
```

## Conséquences

- TypeScript sur toutes les couches : un même développeur peut passer du back au web ou au mobile, et les types de l'API sont générés une seule fois depuis l'OpenAPI.
- Prisma ne génère pas de migration inverse. Chaque migration a donc un script de retour arrière écrit et testé (voir la Definition of Done).
- Les options Python (FastAPI, Django) et Rust (Axum) du cahier des charges ne sont pas retenues. Elles pourront servir plus tard à un service séparé, par exemple de l'analyse de données, via un nouvel ADR.
- L'identité visuelle de référence est celle du cahier des charges : bleu foncé `#081F32`, doré `#C7A362`, ivoire `#F7F4EF`. Elle remplace le bleu `#01162a` de la maquette actuelle.
