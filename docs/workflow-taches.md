# Gestion des tâches

## Cycle de vie

Chaque tâche passe par ces statuts, dans cet ordre :

| Statut | Signification | Pour passer au suivant |
|---|---|---|
| Backlog | Idée ou besoin noté | Rédiger la fiche avec le modèle ci-dessous |
| Prête | Critères de la Definition of Ready remplis | Un agent la prend |
| En cours | Développement sur une branche dédiée | Critères « Code » et « Tests » de la DoD remplis |
| En revue | PR ouverte, relue par `code-reviewer` (et `security-engineer` si besoin) | Aucun constat bloquant ou important ouvert |
| En test | `qa-engineer` vérifie les critères d'acceptation | Tous validés |
| Terminée | Toute la [Definition of Done](definition-of-done.md) est remplie | Fusion dans `main` |
| Livrée | En production, critères « Livrable » remplis | — |

Un retour en arrière est normal : un constat en revue ou un échec en test renvoie la tâche « En cours ».

## Où suivre les tâches

Les tâches vivent dans les issues GitHub du dépôt, avec un tableau GitHub Projects qui reprend les statuts ci-dessus. Le modèle d'issue est dans `.github/ISSUE_TEMPLATE/tache.md`.

Étiquettes :
- périmètre : `web`, `mobile`, `backend`, `db`, `infra`
- type : `fonctionnalité`, `bug`, `refactoring`, `sécurité`, `dette`
- priorité : `P0` (bloquant), `P1`, `P2`, `P3`

## Branches et PR

- Une branche par tâche : `<type>/<numéro>-<description-courte>`. Exemple : `feat/12-achat-kilos-api`.
- La PR référence l'issue (`Closes #12`) et coche la DoD dans sa description.
- Pas de fusion sans CI verte et sans revue.

## Rôle des agents

1. `tech-lead` rédige ou valide la fiche et vérifie qu'elle est prête.
2. `ui-ux-designer` spécifie l'écran et ses états si la tâche a une interface.
3. L'agent de développement (`frontend-nextjs`, `mobile-expo`, `backend-nestjs`, `database-postgres`, `devops-sre`) réalise la tâche.
4. `code-reviewer` relit. `security-engineer` relit si la tâche touche à l'authentification, aux paiements, aux données personnelles ou aux droits.
5. `qa-engineer` valide les critères d'acceptation.
6. `pentester` teste la recette avant une livraison sensible.
7. `tech-lead` déclare la version livrable.
