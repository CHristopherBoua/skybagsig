# ADR 0003 — Jetons du design system « Signature »

- **Statut :** acceptée
- **Date :** 4 décembre 2026
- **Référence :** cahier des charges, sections B et H (fidélité visuelle) ; ADR 0001 ; issue #2

## Contexte

L'identité du client est bleu foncé `#081F32`, doré `#C7A362` et ivoire `#F7F4EF`. La maquette utilise d'autres valeurs (`#060f1a`, `#0b1a2b`, `#b59352`, `#e1b870`, `#01162a`) et environ 250 couleurs littérales dans `globals.css` (136 hexadécimales, 116 `rgb` ou `rgba`). L'issue #2 demande deux ambiances (nuit pour les pages vitrines, ivoire pour la lecture et les formulaires) et interdit toute couleur en dur. Le doré sur ivoire mesure 2,16:1, sous le seuil AA. Le mobile Expo réutilisera ces jetons plus tard.

## Options

1. Variables CSS et `@theme` de Tailwind 4 dans `web/src/styles/tokens.css`.
2. Paquet `packages/design-tokens` (JSON, compilé en CSS et en TypeScript par Style Dictionary).
3. Objets TypeScript et CSS-in-JS.

## Décision

Option 1, sur deux niveaux :
- primitives dans `@theme` (couleurs, espacements, rayons, ombres, animations, polices) ;
- jetons sémantiques redéfinis sous `[data-ambiance="nuit"]` et `[data-ambiance="ivoire"]`.

L'ambiance est posée par les layouts des groupes de routes `(nuit)` et `(ivoire)` sous `app/[locale]/`, jamais par `:root:has()` ni par un attribut global modifié par page, à cause des routes conservées par Activity (`web/node_modules/next/dist/docs/01-app/02-guides/preserving-ui-state.md`).

Le doré `#C7A362` reste réservé aux fonds nuit et aux éléments décoratifs. Sur fond ivoire, il n'est jamais la limite ni l'indicateur d'un composant interactif (2,16:1, sous le seuil de 3:1). Une variante foncée validée AA est obligatoire pour tout texte ou icône doré sur fond ivoire. Un contrôle automatique interdit les couleurs littérales hors de `tokens.css`.

## Conséquences

- Pas de monorepo ni d'étape de compilation supplémentaire pendant la phase « site d'abord ».
- **Déclencheur de révision :** au démarrage de `mobile/`, extraire les primitives vers `packages/design-tokens` (JSON comme source). La séparation entre primitives et sémantiques rend l'extraction mécanique.
- Les logos de tiers (badges des stores) sont des fichiers SVG dans `public/` et ne passent pas par les jetons.
- Toute nouvelle couleur passe par `ui-ux-designer` et une mesure de contraste.
- L'écart avec la marque (doré foncé sur ivoire) doit être validé par le client (section B : « toute modification importante de l'apparence… sera présentée pour validation »).
