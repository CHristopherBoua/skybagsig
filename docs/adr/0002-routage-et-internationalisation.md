# ADR 0002 — Routage par langue et internationalisation du site

- **Statut :** acceptée
- **Date :** 4 décembre 2026
- **Référence :** cahier des charges, section A (Langues) ; issue #2 ; ADR 0001

## Contexte

Le cahier des charges impose quatre langues (FR, EN, ES, PT) sur le site, les formulaires, les erreurs, les confirmations et l'aide, avec un choix mémorisé et modifiable à tout moment. La maquette `web/` tient sur une seule page (`src/app/page.tsx`) avec un état client `siteTab` : pas d'URL par page, pas de bouton Retour, français seul.

Le projet tourne sur Next.js 16.4.6 et React 19.3, avec `cacheComponents: true`. Conséquences documentées dans `web/node_modules/next/dist/docs/` (chemins donnés depuis ce dossier) :
- `middleware` est renommé `proxy` (`01-app/03-api-reference/03-file-conventions/middleware.md`, `01-app/03-api-reference/03-file-conventions/proxy.md`) ;
- `next/root-params` (v16.3+) expose les segments placés avant la mise en page racine aux Server Components (`01-app/03-api-reference/04-functions/next-root-params.md`) ;
- avec Cache Components, `generateStaticParams` doit renvoyer au moins une valeur et `dynamicParams` n'est pas disponible (`01-app/03-api-reference/04-functions/generate-static-params.md`, `01-app/03-api-reference/03-file-conventions/02-route-segment-config/dynamicParams.md`).

## Options

1. **Solution native de Next** : segment `app/[locale]`, `proxy.ts` pour la langue par défaut, dictionnaires JSON chargés côté serveur, `next/root-params`, petit provider client.
   - Pour : aucune dépendance, suit exactement la doc de la version installée, compatible avec Cache Components, JSON réutilisable par Expo.
   - Contre : interpolation et pluriels à écrire (une centaine de lignes, sur `Intl`), pas d'outil d'extraction des textes.
2. **next-intl 4.x** : dépendances pairs compatibles (`next ^16`, `react ^19`), messages ICU, outillage mûr.
   - Contre : son intégration avec `cacheComponents` et `next/root-params` n'est pas décrite dans la doc locale ; elle ajoute sa propre couche de proxy et de configuration de requête, donc un risque de comportement non vérifiable.
3. **Autres bibliothèques citées par la doc** (next-international, paraglide-next, lingui, tolgee…) : mêmes réserves que l'option 2, et moins de recul.

Pour les URL :
- a. préfixe de langue et slugs identiques en anglais (`/fr/book`) ;
- b. slugs traduits (`/fr/reserver`, `/es/reservar`) ;
- c. domaine par langue.

## Décision

- Option 1.
- URL avec préfixe de langue (`/fr/...`), sans domaine par langue : décision définitive.
- Slugs identiques dans toutes les langues, en anglais (option a), pour le lancement. Le passage aux slugs traduits (option b) dépend de la réponse du client à la question Q3 ; il ne change que les valeurs de `web/src/lib/routes.ts` et ne remet pas en cause cette ADR (voir « Points ouverts »).
- Langues `fr`, `en`, `es`, `pt` ; `fr` par défaut.
- Choix de la langue, dans l'ordre : préfixe de l'URL > cookie `NEXT_LOCALE` (écrit uniquement par le sélecteur ; `Path=/`, `SameSite=Lax`, `Secure` en production, durée de 12 mois) > `Accept-Language` > `fr`.
- Le proxy ne fait que rediriger les URL sans préfixe ; il ne fait aucune réécriture et ne lit aucune donnée personnelle.
- Textes dans `web/src/i18n/messages/<langue>.json`, français comme référence, parité des clés vérifiée en CI.
- Slugs centralisés dans `web/src/lib/routes.ts`, `typedRoutes` activé.

## Conséquences

- Chaque page a une URL propre, partageable, dans sa langue ; le bouton Retour fonctionne.
- Une langue inconnue (`/de/...`) renvoie une 404 via `hasLocale()` et `notFound()`.
- Le site exige un serveur Node (proxy) : pas d'export statique. C'est cohérent avec l'hébergement VPS Docker de l'ADR 0001.
- Les composants client ne lisent pas `next/root-params` ; ils reçoivent leurs textes par le provider.
- Les slugs traduits (option b) restent possibles plus tard sans toucher aux pages, via `routes.ts` et des réécritures.
- Le cookie de langue est un cookie de préférence demandé par l'utilisateur. Il ne dépend pas du consentement, ce que doit confirmer la revue de `security-engineer` et du conseil juridique.
- À réexaminer si les besoins de messages ICU complexes (genres, sélections imbriquées) deviennent importants : migration vers next-intl, en conservant le format JSON.

## Points ouverts

- **Slugs des URL :** le choix entre des slugs identiques dans toutes les langues (`/fr/book`, `/es/book`) et des slugs traduits (`/fr/reserver`, `/es/reservar`) attend la réponse du client à la question Q3 de l'issue #2. Ce choix ne bloque pas la mise en place du routage : les slugs sont centralisés dans `web/src/lib/routes.ts`.
- **Routes des issues #3 à #6 :** les chemins cités dans ces issues sont des libellés fonctionnels, pas des URL. Les slugs réels sont ceux de `web/src/lib/routes.ts`. Le `tech-lead` aligne les tableaux et les critères d'acceptation de chaque issue sur la réponse à Q3, ou sur l'option a si Q3 reste sans réponse, au plus tard quand l'issue passe au statut « Prête ».
