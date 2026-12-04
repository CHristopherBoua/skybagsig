# Règles de fin de tâche

Ce document fixe quand une tâche est **prête**, **terminée** et **livrable**. Il s'applique à toute l'équipe, humains et agents. Une tâche qui ne remplit pas un critère n'est pas terminée. Il n'existe pas de « terminé à 90 % ».

Trois niveaux :

| Niveau | Question | Qui décide |
|---|---|---|
| Prête (DoR) | Peut-on commencer ? | `tech-lead` |
| Terminée (DoD) | Le travail est-il fini et vérifié ? | Auteur, puis `code-reviewer` et `qa-engineer` |
| Livrable | Peut-on mettre en production ? | `tech-lead`, après `security-engineer` et `devops-sre` |

---

## 1. Prête à démarrer (Definition of Ready)

On ne commence pas une tâche sans :

- [ ] Un objectif clair en une ou deux phrases, du point de vue de l'utilisateur.
- [ ] Des critères d'acceptation vérifiables, au format « Étant donné… Quand… Alors… ».
- [ ] Le périmètre : ce qui est inclus et ce qui ne l'est pas.
- [ ] Les dépendances identifiées : contrat d'API, migration, maquette, autre tâche.
- [ ] Un agent responsable désigné.
- [ ] Une taille raisonnable : livrable en 2 jours au plus. Sinon, découper.

---

## 2. Terminée (Definition of Done)

### 2.1 Critères communs, toutes stacks

**Fonctionnel**
- [ ] Tous les critères d'acceptation sont remplis et démontrés.
- [ ] Les cas d'erreur sont gérés : entrée invalide, réseau coupé, droits insuffisants, état vide.
- [ ] Aucun texte de démonstration (« simulation », « démo ») ne reste sur une fonctionnalité devenue réelle.

**Code**
- [ ] Le code compile et passe le linter et le typage, sans nouvel avertissement.
- [ ] Pas de code mort, de `console.log` / `print` de debug, ni de `TODO` sans ticket associé.
- [ ] Pas de secret, de clé ou de mot de passe dans le code ou dans le dépôt.
- [ ] Les nouvelles variables d'environnement sont ajoutées à `.env.example`, avec un commentaire.

**Tests**
- [ ] Les tests automatisés couvrent le comportement nouveau ou corrigé.
- [ ] Un bug corrigé a un test qui échouait avant la correction.
- [ ] Toute la suite de tests passe, en local et en CI.
- [ ] Couverture du code modifié : 80 % minimum côté backend, 70 % côté web et mobile.

**Revue**
- [ ] `code-reviewer` a relu le diff. Aucun constat `bloquant` ou `important` n'est ouvert.
- [ ] Pour toute tâche qui touche à l'authentification, aux paiements, aux données personnelles ou aux droits : `security-engineer` a relu. Aucun constat `critique` ou `haute` n'est ouvert.
- [ ] `qa-engineer` a validé les critères d'acceptation.

**Documentation**
- [ ] Le README du dossier concerné est à jour si le démarrage, les commandes ou la structure changent.
- [ ] Une décision d'architecture a son ADR dans `docs/adr/`.
- [ ] L'API modifiée a son contrat OpenAPI à jour.

**Git**
- [ ] Le travail est sur une branche dédiée, jamais directement sur `main`.
- [ ] Les messages de commit décrivent le pourquoi.
- [ ] La branche est à jour avec `main` et la CI est verte.

### 2.2 Critères par stack

**Web, Next.js (`web/`)**
- [ ] `npm run lint`, `npx tsc --noEmit` et `npm run build` passent.
- [ ] Les API Next utilisées ont été vérifiées dans `web/node_modules/next/dist/docs/`.
- [ ] Affichage vérifié à 375 px, 768 px et 1440 px.
- [ ] Accessibilité : navigation au clavier, focus visible, labels, contraste AA. Aucune erreur axe-core.
- [ ] `prefers-reduced-motion` respecté pour toute nouvelle animation.
- [ ] Aucun secret dans une variable `NEXT_PUBLIC_*`.
- [ ] Pas de régression Lighthouse sous 90 en performance et accessibilité sur les pages touchées.

**Tous les supports (site, application, administration, espace agents)**
- [ ] Textes disponibles en français, anglais, espagnol et portugais, y compris erreurs, confirmations et notifications. Aucun texte en dur.
- [ ] Identité visuelle du cahier des charges respectée : `#081F32`, `#C7A362`, `#F7F4EF`, tokens de `ui-ux-designer`.

**Mobile, React Native Expo (`mobile/`)**
- [ ] `npx tsc --noEmit`, `npm run lint` et `npm test` passent ; `npx expo-doctor` sans erreur.
- [ ] Testé sur Android et iOS (émulateur au minimum).
- [ ] États chargement, vide, erreur et hors ligne présents sur chaque nouvel écran.
- [ ] Jetons stockés dans `expo-secure-store` uniquement ; aucun secret dans le bundle ni dans `app.config`.

**Back-end, NestJS (`backend/`)**
- [ ] `npm run lint`, `npx tsc --noEmit` et `npm test` passent.
- [ ] Chaque endpoint a des tests : cas nominal, entrée invalide (400), non authentifié (401), interdit (403), absent (404), conflit (409) si possible.
- [ ] Le contrôle de rôle et de propriété est fait côté serveur, sur chaque endpoint.
- [ ] Chaque DTO est validé (`ValidationPipe` avec `whitelist` et `forbidNonWhitelisted`).
- [ ] Les opérations d'argent, de réservation et de notification sont transactionnelles et idempotentes.
- [ ] Aucun montant en nombre flottant : entiers en centimes avec devise.
- [ ] OpenAPI régénérée.
- [ ] Les logs ne contiennent ni donnée personnelle ni secret.

**Base de données, PostgreSQL (Prisma)**
- [ ] La migration Prisma a un script de retour arrière : appliquer, revenir, puis réappliquer, testés.
- [ ] Les contraintes sont en base : `NOT NULL`, `CHECK`, `UNIQUE`, clés étrangères.
- [ ] Chaque nouvel index est justifié par une requête, avec `EXPLAIN ANALYZE` en appui.
- [ ] Une migration qui supprime ou transforme des données a un plan de sauvegarde et de retour arrière écrit.

### 2.3 Critères par type de tâche

| Type | En plus des critères communs |
|---|---|
| Fonctionnalité | Démonstration du parcours complet de bout en bout |
| Correction de bug | Test de non-régression ; cause racine décrite dans la PR |
| Refactoring | Aucun changement de comportement ; tests existants inchangés et verts |
| Migration de données | Testée sur une copie de données réalistes ; durée mesurée |
| Sécurité | Correction vérifiée par `pentester` ou par un test qui reproduit l'attaque |

---

## 3. Livrable (prêt pour la production)

Une version est livrable quand toutes ses tâches sont terminées, et que :

- [ ] La CI est verte sur `main` : lint, types, tests, build, scans de sécurité.
- [ ] `npm audit` sur `web/`, `backend/` et `mobile/` : aucune vulnérabilité critique ou haute non traitée.
- [ ] Aucun secret détecté par gitleaks.
- [ ] Les tests E2E des parcours critiques passent en recette : achat de kilos, revente, suivi, scan agent.
- [ ] `pentester` a testé la recette pour toute version qui ajoute de l'authentification, du paiement ou un nouveau rôle. Aucune vulnérabilité critique ou haute ouverte.
- [ ] Les migrations ont été jouées en recette sans erreur.
- [ ] La procédure de retour arrière est écrite et testée.
- [ ] Le monitoring est en place : health checks, logs, alertes sur les erreurs.
- [ ] Les variables de production sont définies, dont `NEXT_PUBLIC_SITE_URL`.
- [ ] Les notes de version sont rédigées : nouveautés, corrections, actions manuelles éventuelles.
- [ ] Le `tech-lead` donne son accord écrit.

Pour une application mobile, en plus :
- [ ] Build release signé, obfuscation activée.
- [ ] Testé sur appareil réel Android et iOS.
- [ ] Fiches stores, captures et politique de confidentialité à jour.

---

## 4. Ce qui bloque une livraison, sans exception

- Un test qui échoue, ou un test désactivé pour faire passer la CI.
- Une vulnérabilité critique ou haute ouverte.
- Un secret dans le dépôt.
- Une migration non réversible sans plan validé.
- Un endpoint sans contrôle d'autorisation.
- Un paiement réel branché alors que l'interface affiche encore « démonstration ».
