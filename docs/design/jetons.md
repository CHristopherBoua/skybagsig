# Jetons de design Signature

Source unique des couleurs, typographies, espacements, rayons, ombres et animations du site Sky Baggage Signature. Fichier de code : [`web/src/styles/tokens.css`](../../web/src/styles/tokens.css). Décision : ADR 0003 (jetons du design system). Tâche : #9, lot 1.

Composants de structure (en-tête, pied de page, bandeau de cookies…) : [`composants-structure.md`](composants-structure.md).

Statut : proposition à valider par le client (voir « Écarts avec la maquette »). Les jetons ne sont pas encore appliqués : l'import dans `globals.css` et la migration des couleurs en dur sont la tâche 11 (#18).

## 1. Principes

- **Deux niveaux.** Les *primitives* sont des valeurs brutes (bloc `@theme static` de Tailwind 4, qui génère aussi les utilitaires `bg-navy-900`, `rounded-lg`, `ease-signature`…). Les *jetons sémantiques* (`--surface`, `--text`, `--accent`…) donnent un rôle à une primitive et sont redéfinis par ambiance. Les composants n'emploient que les jetons sémantiques.
- **Deux ambiances.** `nuit` pour les pages vitrines, `ivoire` pour la lecture et les formulaires. L'ambiance est posée par un `<div data-ambiance="nuit|ivoire">` dans le layout de chaque groupe de routes (ADR 0003). Sans attribut, la valeur par défaut est `nuit`.
- **Une seule source de couleur.** `tokens.css` est le seul fichier où une couleur littérale est autorisée. Toute nouvelle couleur passe par le designer et une mesure de contraste.
- **Marque.** Seuls trois codes viennent du client (cahier des charges, section B) : `#081F32`, `#C7A362`, `#F7F4EF`. Tous les autres échelons sont dérivés par le designer et seront recalés sur le dossier d'identité visuelle à réception. Les polices Cormorant Garamond et Manrope sont provisoires jusqu'à ce dossier. Pictogrammes : aucun n'est inventé ici.

## 2. Règles d'usage

1. **Le doré `#C7A362` (`--color-gold-500`) est réservé** aux fonds nuit et au décor (formes, filets non porteurs de sens). Sur ivoire il mesure 2,16:1 : en ivoire, jamais en texte, en icône porteuse de sens, ni comme limite ou indicateur d'un composant. La seule exception est l'avion et le filet du bouton signature, posés sur un aplat bleu nuit (7,06:1).
2. **Doré sur fond ivoire : `--accent-on-surface`** (`--color-gold-700`, `#7F6228`, 5,20:1 sur la surface, 4,73:1 sur la zone en creux). Il est réservé aux surtitres, aux liens, aux accents en italique des titres et aux icônes. Le texte courant reste en `--text` (bleu nuit). Les composants écrivent `--accent-on-surface` et non une primitive : l'ambiance choisit la bonne valeur.
3. **Bouton signature : `--signature-*`.** Le bouton s'inverse selon l'ambiance (décision de design du 5 décembre 2026, à valider par le client) :

   | Ambiance | Fond (`--signature-bg`) | Libellé (`--signature-text`) | Avion et filet (`--signature-icon`) | Survol (`--signature-bg-hover`) |
   |---|---|---|---|---|
   | Nuit | doré `#C7A362` | bleu nuit `#081F32` | bleu nuit | doré clair `#E1CFA3` |
   | Ivoire | bleu nuit `#081F32` | ivoire `#F7F4EF` | doré `#C7A362` | bleu `#0E2A42` |

   L'ombre est portée par jeton, sans que le composant lise l'ambiance : `--signature-shadow` et `--signature-shadow-hover` (utilitaires `shadow-signature` et `hover:shadow-signature-hover`) valent le halo doré `--shadow-gold-glow` en nuit, et `--shadow-ivory-sm` puis `--shadow-ivory-md` en ivoire (pas de halo doré autour d'un aplat bleu nuit). Un composant n'écrit jamais `shadow-gold-glow`.
4. **Texte sur aplat doré décoratif** : `--text-on-accent` (bleu nuit), jamais de l'ivoire ni du blanc. `--accent` est un aplat décoratif ; en ivoire il ne porte ni un état ni la limite d'un composant, et n'est pas interactif : `--accent-hover` y vaut `--accent` (pas de survol doré). Une puce ou une étiquette cliquable en ivoire utilise `--accent-strong` ou `--signature-*`.
5. **Indicateur d'état : `--accent-strong`** (case cochée, onglet actif, barre de progression, jour sélectionné du `DatePicker`, étape en cours). Il vaut le doré en nuit et le bleu nuit en ivoire (3:1 minimum contre la surface), avec `--text-on-accent-strong` pour le libellé qu'il porte. **`--accent` n'est jamais seul porteur d'un état en ivoire.**
6. **Bordure de composant** (champ, case, sélecteur) : `--line-strong` (3:1 minimum). `--line` et `--line-soft` sont décoratifs (séparateurs, cadres de cartes) et ne doivent pas être la seule marque d'un composant interactif.
7. **Focus** : `--focus`, anneau de 2 px au moins avec un décalage, jamais supprimé. Il est doré en nuit, bleu foncé en ivoire.
8. **Carte survolée : `--surface-hover`.** Texte, texte secondaire, texte doré et lien y sont mesurés. Ni champ ni texte indicatif ne se placent dans une carte dont le fond change au survol : en nuit, la bordure de champ y ferait 2,86:1 et le texte indicatif 4,25:1. N'utiliser `--color-navy-700` comme fond que par `--surface-hover`.
9. **Statut** : une couleur (`--danger`, `--success`, `--warning`) n'est jamais seule : l'accompagner d'une icône ou d'un texte.
10. **Animations** : utiliser `--duration-*`, `--ease-*` et `--motion-distance`, jamais de valeur numérique. Tailwind 4 n'a pas d'utilitaire `duration-base` : écrire `duration-(--duration-base)`, `delay-(--duration-fast)`, `translate-y-(--motion-distance)`. `duration-300` n'est pas réduit par `prefers-reduced-motion`. `ease-signature` existe. Les jetons basculent d'eux-mêmes (section 5).
11. **Polices** : `font-serif` (titres, Cormorant Garamond) et `font-sans` (texte, Manrope). Elles s'appuient sur `--font-display` et `--font-body` posées par `next/font` dans `layout.tsx` ; ces deux noms ne sont donc pas redéfinis dans `@theme`.
12. **Largeur de texte** : `max-w-reading`. `max-w-prose` est un utilitaire statique de Tailwind (65ch) qui ne lit pas le thème.
13. Les logos tiers (badges des stores) restent des fichiers SVG et ne passent pas par les jetons.

## 3. Primitives

### Couleurs

| Jeton | Valeur | Rôle |
|---|---|---|
| `--color-navy-950` | `#051521` | Fond en creux (ambiance nuit), dérivé |
| `--color-navy-900` | `#081F32` | **Bleu foncé de marque** : fond nuit, texte ivoire |
| `--color-navy-800` | `#0E2A42` | Cartes et surfaces relevées en nuit, dérivé |
| `--color-navy-700` | `#16384F` | Fond de carte survolée en nuit (`--surface-hover`) uniquement, dérivé |
| `--color-gold-200` | `#EBDDBD` | Reflet clair, décor, dérivé |
| `--color-gold-300` | `#E1CFA3` | Survol du doré en nuit, dérivé |
| `--color-gold-500` | `#C7A362` | **Doré de marque** : fond du bouton en nuit, décor, texte sur nuit ; avion et filet du bouton en ivoire |
| `--color-gold-700` | `#7F6228` | **Doré foncé** : surtitres, liens, accents de titres et icônes dorés sur ivoire, dérivé |
| `--color-ivory-25` | `#FCFAF7` | Cartes en ambiance ivoire, dérivé |
| `--color-ivory-50` | `#F7F4EF` | **Ivoire de marque** : fond ivoire, texte sur nuit |
| `--color-ivory-100` | `#EFE9DF` | Surface en creux en ivoire, dérivé |
| `--color-ivory-200` | `#E3DACB` | Décor, dérivé |
| `--color-steel-300` | `#A9B6C2` | Texte secondaire en nuit |
| `--color-steel-400` | `#8A9AA9` | Texte indicatif de champ en nuit |
| `--color-steel-500` | `#6B7C8D` | Bordure de composant, les deux ambiances |
| `--color-steel-600` | `#5A6A79` | Texte indicatif de champ en ivoire |
| `--color-steel-700` | `#4A5B6B` | Texte secondaire en ivoire |
| `--color-danger-300` / `-700` | `#F2A38F` / `#A12B1F` | Erreur sur nuit / sur ivoire (proposition) |
| `--color-success-300` / `-700` | `#7FCFA6` / `#1F6B4A` | Succès sur nuit / sur ivoire (proposition) |
| `--color-warning-300` / `-700` | `#E9C98A` / `#8A5A00` | Alerte sur nuit / sur ivoire (proposition) |

Les gris portent le nom `steel` pour ne pas se mêler à la palette `slate` de Tailwind, qui reste celle de Tailwind.

### Typographie

| Jeton | Valeur | Usage |
|---|---|---|
| `--font-serif` | Cormorant Garamond, Georgia, serif | Titres (provisoire) |
| `--font-sans` | Manrope, system-ui, sans-serif | Texte, interface (provisoire) |
| `--font-weight-regular` / `medium` / `semibold` / `bold` | 400 / 500 / 600 / 700 | Cormorant n'est chargée qu'en 400, 500 et 600 |
| `--text-*`, `--radius-*` | remis à zéro | Seuls les échelons de ces tableaux existent : pas de `text-5xl`, de `rounded-2xl` ni de `rounded-3xl`. `rounded` sans suffixe disparaît aussi (la variable `--radius` de compatibilité est effacée). `rounded-sm` à `rounded-xl` prennent les valeurs du projet, pas celles de Tailwind (sm 8 px au lieu de 4, md 12 au lieu de 6, lg 16 au lieu de 8, xl 22 au lieu de 12) : ne pas recopier un exemple Tailwind tel quel |
| `--text-xs` | 0,75 rem (12 px), interligne 1,5 | Surtitre, mentions |
| `--text-sm` | 0,875 rem (14 px), 1,5 | Libellés, aide, tags |
| `--text-base` | 1 rem (16 px), 1,6 | Corps de texte |
| `--text-lg` | 1,125 rem (18 px), 1,55 | Texte d'introduction |
| `--text-xl` | 1,5 rem (24 px), 1,3 | Titre de carte |
| `--text-2xl` | 1,875 rem (30 px), 1,2 | Titre de section (mobile) |
| `--text-3xl` | de 1,75 à 2,5 rem, 1,15 | Titre de section |
| `--text-4xl` | de 2,25 à 3,5 rem, 1,05 | Titre de page |
| `--tracking-eyebrow` | 0,16 em | Surtitre en capitales, graisse 700 |
| `--tracking-title` | 0,01 em | Titres serif |
| `--leading-tight` / `snug` / `normal` | 1,15 / 1,3 / 1,6 | Interlignages libres |

### Espacements, rayons, ombres

| Jeton | Valeur | Usage |
|---|---|---|
| `--spacing` | 0,25 rem | Base de 4 px : `p-4` = 16 px |
| `--space-section` | de 4 à 7 rem | Espace vertical entre sections |
| `--space-gutter` | de 1 à 1,5 rem | Marge latérale de page |
| `--container-page` / `--container-reading` | 73,75 rem (1 180 px) / 42,5 rem | Largeur de page (`max-w-page`) / de texte courant (`max-w-reading`) |
| `--radius-xs` / `sm` / `md` / `lg` / `xl` / `pill` | 4 / 8 / 12 / 16 / 22 px / pilule | Étiquettes, champs, cartes, grandes cartes, pilule flottante, boutons |
| `--shadow-night-sm` / `md` / `lg` | noir 25 %, 35 %, 45 % | Ombres brutes sur fond nuit |
| `--shadow-ivory-sm` / `md` / `lg` | bleu foncé 6 à 16 % | Ombres brutes sur fond ivoire |
| `--shadow-gold-glow` / `-hover` | doré 28 % / 40 % | Halo brut du bouton signature en nuit, lu par `--signature-shadow` |

### Animations

| Jeton | Valeur | Usage |
|---|---|---|
| `--duration-instant` | 100 ms | Retour d'état immédiat |
| `--duration-fast` | 200 ms | Survol de bordure et d'ombre |
| `--duration-base` | 300 ms | Survol de bouton, de carte |
| `--duration-slow` | 500 ms | Transitions de panneau |
| `--duration-reveal` | 800 ms | Apparition au défilement (composant `Reveal`) |
| `--duration-count` | 1 600 ms | Compteur animé |
| `--motion-distance` | 24 px | Décalage des apparitions |
| `--ease-signature` | `cubic-bezier(0.22, 1, 0.36, 1)` | Courbe de la maquette, mouvements d'entrée |
| `--ease-standard` / `--ease-in` / `--ease-out` | courbes Material | Transitions d'état |

## 4. Jetons sémantiques

| Jeton | Rôle | Nuit | Ivoire |
|---|---|---|---|
| `--surface` | Fond de page | navy-900 | ivory-50 |
| `--surface-raised` | Carte, panneau, champ | navy-800 | ivory-25 |
| `--surface-sunken` | Zone en creux, pied de page | navy-950 | ivory-100 |
| `--surface-hover` | Carte survolée (voir règle 8) | navy-700 | ivory-100 |
| `--surface-overlay` | Voile derrière un menu ou une boîte de dialogue | navy-950 à 80 % | navy-900 à 50 % |
| `--text` | Texte principal | ivory-50 | navy-900 |
| `--text-muted` | Texte secondaire | steel-300 | steel-700 |
| `--text-on-accent` | Texte posé sur un aplat doré | navy-900 | navy-900 |
| `--text-placeholder` | Texte indicatif de champ | steel-400 | steel-600 |
| `--accent` | Aplat doré décoratif (forme) | gold-500 | gold-500 (décor seulement) |
| `--accent-hover` | Aplat doré au survol | gold-300 | = `--accent` (non interactif) |
| `--accent-strong` | Indicateur d'état d'un composant (règle 5) | gold-500 | **navy-900** |
| `--text-on-accent-strong` | Libellé posé sur `--accent-strong` | navy-900 | ivory-50 |
| `--signature-bg` / `--signature-bg-hover` | Fond du bouton signature, au repos et au survol | gold-500 / gold-300 | **navy-900 / navy-800** |
| `--signature-text` | Libellé du bouton signature | navy-900 | **ivory-50** |
| `--signature-shadow` / `--signature-shadow-hover` | Ombre du bouton signature | halo doré | ombre ivoire sm / md |
| `--signature-icon` | Avion et filet du bouton signature | navy-900 | **gold-500** |
| `--accent-on-surface` | Surtitre, lien, accent de titre et icône dorés | gold-500 | **gold-700** |
| `--link` / `--link-hover` | Liens | gold-500 / gold-300 | gold-700 / navy-900 |
| `--line` | Filet décoratif | doré 25 % | navy-900 à 14 % |
| `--line-soft` | Filet discret | ivoire 10 % | navy-900 à 8 % |
| `--line-strong` | Bordure de composant (3:1) | steel-500 | steel-500 |
| `--focus` | Anneau de focus | gold-500 | navy-900 |
| `--danger` / `--success` / `--warning` | Messages d'état | niveaux 300 | niveaux 700 |
| `--elevation-sm` / `md` / `lg` | Ombres de l'ambiance | night | ivory |

Les jetons sémantiques de couleur sont exposés en utilitaires Tailwind : `bg-surface`, `bg-surface-raised`, `bg-surface-hover`, `text-content`, `text-content-muted`, `text-placeholder`, `text-accent-text`, `bg-accent`, `bg-accent-strong`, `text-on-accent-strong`, `bg-signature`, `hover:bg-signature-hover`, `shadow-signature`, `hover:shadow-signature-hover`, `text-on-signature`, `text-signature-icon`, `text-link`, `hover:text-link-hover`, `text-on-accent`, `border-line`, `border-line-strong`, `ring-focus`, `text-danger`, et les ombres `shadow-raised-sm|md|lg`. Les ombres sémantiques se nomment `--elevation-*` (et non `--shadow-*`) pour ne pas entrer en conflit avec `shadow-md` de Tailwind. Les durées s'emploient en `duration-(--duration-base)` (règle 10). Tous ces utilitaires ont été vérifiés en compilant `tokens.css` avec Tailwind 4.3.3.

## 5. Mouvement réduit

Sous `@media (prefers-reduced-motion: reduce)`, `tokens.css` redéfinit sur `:root` : `--duration-instant`, `--duration-fast`, `--duration-base`, `--duration-slow` et `--duration-count` passent à 0 ms ; `--duration-reveal` passe à 150 ms et `--motion-distance` à 0 px. Les apparitions au défilement deviennent donc un simple fondu, sans déplacement ; le compteur affiche directement sa valeur. Tout composant qui lit ces jetons est conforme sans code supplémentaire. Une animation qui n'utilise pas ces jetons (boucle continue, défilement automatique) doit être arrêtée par sa propre règle `prefers-reduced-motion`.

## 6. Contrastes mesurés

Méthode : formule WCAG 2.x (luminance relative, `(L1 + 0,05) / (L2 + 0,05)`), calculée par [`docs/design/mesurer-contraste.js`](mesurer-contraste.js), qui lit les valeurs dans `tokens.css`, résout les jetons et fond les couleurs translucides sur leur fond. Commande : `node docs/design/mesurer-contraste.js web/src/styles/tokens.css` (option `--markdown` : les tableaux ci-dessous). Le script sort avec le code 1 si un couple prévu passe sous son seuil.

Seuils : 4,5:1 pour le texte, 3:1 pour les composants d'interface et les éléments graphiques (WCAG 1.4.3 et 1.4.11). Les filets décoratifs (`--line`, `--line-soft`) sont exemptés et ne sont pas mesurés. Un bouton à libellé n'a pas à opposer sa limite au fond (*Understanding 1.4.11*) ; il le fait ici quand même, par construction : le fond du bouton signature est mesuré contre la surface, la carte et la zone en creux.

Tous les couples prévus (texte sur surface, carte, zone en creux et carte survolée ; survols de liens et de bouton ; indicateur d'état ; bordure ; focus) passent. Aucun usage prévu n'échoue. Les usages interdits, mesurés pour mémoire, sont à la fin.

### Ambiance nuit

| Couple | Premier plan | Fond | Rapport | Seuil | Résultat |
|---|---|---|---|---|---|
| Texte courant sur surface | `#F7F4EF` | `#081F32` | 15,28:1 | 4,50:1 | AA |
| Texte courant sur carte | `#F7F4EF` | `#0E2A42` | 13,40:1 | 4,50:1 | AA |
| Texte courant sur zone en creux | `#F7F4EF` | `#051521` | 16,85:1 | 4,50:1 | AA |
| Texte courant sur carte survolée | `#F7F4EF` | `#16384F` | 11,18:1 | 4,50:1 | AA |
| Texte secondaire sur surface | `#A9B6C2` | `#081F32` | 8,11:1 | 4,50:1 | AA |
| Texte secondaire sur carte | `#A9B6C2` | `#0E2A42` | 7,11:1 | 4,50:1 | AA |
| Texte secondaire sur zone en creux | `#A9B6C2` | `#051521` | 8,94:1 | 4,50:1 | AA |
| Texte secondaire sur carte survolée | `#A9B6C2` | `#16384F` | 5,93:1 | 4,50:1 | AA |
| Texte, surtitre ou icône dorés (--accent-on-surface) sur surface | `#C7A362` | `#081F32` | 7,06:1 | 4,50:1 | AA |
| Texte, surtitre ou icône dorés (--accent-on-surface) sur carte | `#C7A362` | `#0E2A42` | 6,19:1 | 4,50:1 | AA |
| Texte, surtitre ou icône dorés (--accent-on-surface) sur zone en creux | `#C7A362` | `#051521` | 7,79:1 | 4,50:1 | AA |
| Texte, surtitre ou icône dorés (--accent-on-surface) sur carte survolée | `#C7A362` | `#16384F` | 5,16:1 | 4,50:1 | AA |
| Lien (--link) sur surface | `#C7A362` | `#081F32` | 7,06:1 | 4,50:1 | AA |
| Lien (--link) sur carte | `#C7A362` | `#0E2A42` | 6,19:1 | 4,50:1 | AA |
| Lien (--link) sur zone en creux | `#C7A362` | `#051521` | 7,79:1 | 4,50:1 | AA |
| Lien (--link) sur carte survolée | `#C7A362` | `#16384F` | 5,16:1 | 4,50:1 | AA |
| Lien survolé (--link-hover) sur surface | `#E1CFA3` | `#081F32` | 10,90:1 | 4,50:1 | AA |
| Lien survolé (--link-hover) sur carte | `#E1CFA3` | `#0E2A42` | 9,56:1 | 4,50:1 | AA |
| Lien survolé (--link-hover) sur zone en creux | `#E1CFA3` | `#051521` | 12,02:1 | 4,50:1 | AA |
| Lien survolé (--link-hover) sur carte survolée | `#E1CFA3` | `#16384F` | 7,97:1 | 4,50:1 | AA |
| Texte indicatif de champ (--text-placeholder) sur surface | `#8A9AA9` | `#081F32` | 5,81:1 | 4,50:1 | AA |
| Texte indicatif de champ (--text-placeholder) sur carte | `#8A9AA9` | `#0E2A42` | 5,09:1 | 4,50:1 | AA |
| Texte indicatif de champ (--text-placeholder) sur zone en creux | `#8A9AA9` | `#051521` | 6,41:1 | 4,50:1 | AA |
| Message d'erreur (--danger) sur surface | `#F2A38F` | `#081F32` | 8,31:1 | 4,50:1 | AA |
| Message d'erreur (--danger) sur carte | `#F2A38F` | `#0E2A42` | 7,29:1 | 4,50:1 | AA |
| Message d'erreur (--danger) sur zone en creux | `#F2A38F` | `#051521` | 9,17:1 | 4,50:1 | AA |
| Message d'erreur (--danger) sur carte survolée | `#F2A38F` | `#16384F` | 6,08:1 | 4,50:1 | AA |
| Message de succès (--success) sur surface | `#7FCFA6` | `#081F32` | 9,09:1 | 4,50:1 | AA |
| Message de succès (--success) sur carte | `#7FCFA6` | `#0E2A42` | 7,96:1 | 4,50:1 | AA |
| Message de succès (--success) sur zone en creux | `#7FCFA6` | `#051521` | 10,02:1 | 4,50:1 | AA |
| Message de succès (--success) sur carte survolée | `#7FCFA6` | `#16384F` | 6,64:1 | 4,50:1 | AA |
| Message d'alerte (--warning) sur surface | `#E9C98A` | `#081F32` | 10,53:1 | 4,50:1 | AA |
| Message d'alerte (--warning) sur carte | `#E9C98A` | `#0E2A42` | 9,23:1 | 4,50:1 | AA |
| Message d'alerte (--warning) sur zone en creux | `#E9C98A` | `#051521` | 11,61:1 | 4,50:1 | AA |
| Message d'alerte (--warning) sur carte survolée | `#E9C98A` | `#16384F` | 7,70:1 | 4,50:1 | AA |
| Libellé du bouton signature (--signature-text) | `#081F32` | `#C7A362` | 7,06:1 | 4,50:1 | AA |
| Libellé du bouton signature survolé | `#081F32` | `#E1CFA3` | 10,90:1 | 4,50:1 | AA |
| Avion et filet du bouton signature (--signature-icon), graphique | `#081F32` | `#C7A362` | 7,06:1 | 3,00:1 | AA |
| Avion et filet du bouton signature survolé | `#081F32` | `#E1CFA3` | 10,90:1 | 3,00:1 | AA |
| Texte sur aplat doré décoratif (--text-on-accent) | `#081F32` | `#C7A362` | 7,06:1 | 4,50:1 | AA |
| Texte sur aplat doré décoratif survolé | `#081F32` | `#E1CFA3` | 10,90:1 | 4,50:1 | AA |
| Libellé sur indicateur d'état (--text-on-accent-strong) | `#081F32` | `#C7A362` | 7,06:1 | 4,50:1 | AA |
| Aplat du bouton signature (--signature-bg) sur surface | `#C7A362` | `#081F32` | 7,06:1 | 3,00:1 | AA |
| Aplat du bouton signature (--signature-bg) sur carte | `#C7A362` | `#0E2A42` | 6,19:1 | 3,00:1 | AA |
| Aplat du bouton signature (--signature-bg) sur zone en creux | `#C7A362` | `#051521` | 7,79:1 | 3,00:1 | AA |
| Aplat du bouton signature (--signature-bg) sur carte survolée | `#C7A362` | `#16384F` | 5,16:1 | 3,00:1 | AA |
| Aplat du bouton signature survolé (--signature-bg-hover) sur surface | `#E1CFA3` | `#081F32` | 10,90:1 | 3,00:1 | AA |
| Aplat du bouton signature survolé (--signature-bg-hover) sur carte | `#E1CFA3` | `#0E2A42` | 9,56:1 | 3,00:1 | AA |
| Aplat du bouton signature survolé (--signature-bg-hover) sur zone en creux | `#E1CFA3` | `#051521` | 12,02:1 | 3,00:1 | AA |
| Indicateur d'état (--accent-strong) contre sur surface | `#C7A362` | `#081F32` | 7,06:1 | 3,00:1 | AA |
| Indicateur d'état (--accent-strong) contre sur carte | `#C7A362` | `#0E2A42` | 6,19:1 | 3,00:1 | AA |
| Indicateur d'état (--accent-strong) contre sur zone en creux | `#C7A362` | `#051521` | 7,79:1 | 3,00:1 | AA |
| Indicateur d'état (--accent-strong) contre sur carte survolée | `#C7A362` | `#16384F` | 5,16:1 | 3,00:1 | AA |
| Bordure de champ ou de case (--line-strong) sur surface | `#6B7C8D` | `#081F32` | 3,91:1 | 3,00:1 | AA |
| Bordure de champ ou de case (--line-strong) sur carte | `#6B7C8D` | `#0E2A42` | 3,43:1 | 3,00:1 | AA |
| Bordure de champ ou de case (--line-strong) sur zone en creux | `#6B7C8D` | `#051521` | 4,31:1 | 3,00:1 | AA |
| Anneau de focus (--focus) sur surface | `#C7A362` | `#081F32` | 7,06:1 | 3,00:1 | AA |
| Anneau de focus (--focus) sur carte | `#C7A362` | `#0E2A42` | 6,19:1 | 3,00:1 | AA |
| Anneau de focus (--focus) sur zone en creux | `#C7A362` | `#051521` | 7,79:1 | 3,00:1 | AA |
| Anneau de focus (--focus) sur carte survolée | `#C7A362` | `#16384F` | 5,16:1 | 3,00:1 | AA |

### Ambiance ivoire

| Couple | Premier plan | Fond | Rapport | Seuil | Résultat |
|---|---|---|---|---|---|
| Texte courant sur surface | `#081F32` | `#F7F4EF` | 15,28:1 | 4,50:1 | AA |
| Texte courant sur carte | `#081F32` | `#FCFAF7` | 16,09:1 | 4,50:1 | AA |
| Texte courant sur zone en creux | `#081F32` | `#EFE9DF` | 13,89:1 | 4,50:1 | AA |
| Texte courant sur carte survolée | `#081F32` | `#EFE9DF` | 13,89:1 | 4,50:1 | AA |
| Texte secondaire sur surface | `#4A5B6B` | `#F7F4EF` | 6,38:1 | 4,50:1 | AA |
| Texte secondaire sur carte | `#4A5B6B` | `#FCFAF7` | 6,72:1 | 4,50:1 | AA |
| Texte secondaire sur zone en creux | `#4A5B6B` | `#EFE9DF` | 5,80:1 | 4,50:1 | AA |
| Texte secondaire sur carte survolée | `#4A5B6B` | `#EFE9DF` | 5,80:1 | 4,50:1 | AA |
| Texte, surtitre ou icône dorés (--accent-on-surface) sur surface | `#7F6228` | `#F7F4EF` | 5,20:1 | 4,50:1 | AA |
| Texte, surtitre ou icône dorés (--accent-on-surface) sur carte | `#7F6228` | `#FCFAF7` | 5,48:1 | 4,50:1 | AA |
| Texte, surtitre ou icône dorés (--accent-on-surface) sur zone en creux | `#7F6228` | `#EFE9DF` | 4,73:1 | 4,50:1 | AA |
| Texte, surtitre ou icône dorés (--accent-on-surface) sur carte survolée | `#7F6228` | `#EFE9DF` | 4,73:1 | 4,50:1 | AA |
| Lien (--link) sur surface | `#7F6228` | `#F7F4EF` | 5,20:1 | 4,50:1 | AA |
| Lien (--link) sur carte | `#7F6228` | `#FCFAF7` | 5,48:1 | 4,50:1 | AA |
| Lien (--link) sur zone en creux | `#7F6228` | `#EFE9DF` | 4,73:1 | 4,50:1 | AA |
| Lien (--link) sur carte survolée | `#7F6228` | `#EFE9DF` | 4,73:1 | 4,50:1 | AA |
| Lien survolé (--link-hover) sur surface | `#081F32` | `#F7F4EF` | 15,28:1 | 4,50:1 | AA |
| Lien survolé (--link-hover) sur carte | `#081F32` | `#FCFAF7` | 16,09:1 | 4,50:1 | AA |
| Lien survolé (--link-hover) sur zone en creux | `#081F32` | `#EFE9DF` | 13,89:1 | 4,50:1 | AA |
| Lien survolé (--link-hover) sur carte survolée | `#081F32` | `#EFE9DF` | 13,89:1 | 4,50:1 | AA |
| Texte indicatif de champ (--text-placeholder) sur surface | `#5A6A79` | `#F7F4EF` | 5,07:1 | 4,50:1 | AA |
| Texte indicatif de champ (--text-placeholder) sur carte | `#5A6A79` | `#FCFAF7` | 5,34:1 | 4,50:1 | AA |
| Texte indicatif de champ (--text-placeholder) sur zone en creux | `#5A6A79` | `#EFE9DF` | 4,61:1 | 4,50:1 | AA |
| Message d'erreur (--danger) sur surface | `#A12B1F` | `#F7F4EF` | 6,64:1 | 4,50:1 | AA |
| Message d'erreur (--danger) sur carte | `#A12B1F` | `#FCFAF7` | 7,00:1 | 4,50:1 | AA |
| Message d'erreur (--danger) sur zone en creux | `#A12B1F` | `#EFE9DF` | 6,04:1 | 4,50:1 | AA |
| Message d'erreur (--danger) sur carte survolée | `#A12B1F` | `#EFE9DF` | 6,04:1 | 4,50:1 | AA |
| Message de succès (--success) sur surface | `#1F6B4A` | `#F7F4EF` | 5,87:1 | 4,50:1 | AA |
| Message de succès (--success) sur carte | `#1F6B4A` | `#FCFAF7` | 6,18:1 | 4,50:1 | AA |
| Message de succès (--success) sur zone en creux | `#1F6B4A` | `#EFE9DF` | 5,33:1 | 4,50:1 | AA |
| Message de succès (--success) sur carte survolée | `#1F6B4A` | `#EFE9DF` | 5,33:1 | 4,50:1 | AA |
| Message d'alerte (--warning) sur surface | `#8A5A00` | `#F7F4EF` | 5,40:1 | 4,50:1 | AA |
| Message d'alerte (--warning) sur carte | `#8A5A00` | `#FCFAF7` | 5,69:1 | 4,50:1 | AA |
| Message d'alerte (--warning) sur zone en creux | `#8A5A00` | `#EFE9DF` | 4,91:1 | 4,50:1 | AA |
| Message d'alerte (--warning) sur carte survolée | `#8A5A00` | `#EFE9DF` | 4,91:1 | 4,50:1 | AA |
| Libellé du bouton signature (--signature-text) | `#F7F4EF` | `#081F32` | 15,28:1 | 4,50:1 | AA |
| Libellé du bouton signature survolé | `#F7F4EF` | `#0E2A42` | 13,40:1 | 4,50:1 | AA |
| Avion et filet du bouton signature (--signature-icon), graphique | `#C7A362` | `#081F32` | 7,06:1 | 3,00:1 | AA |
| Avion et filet du bouton signature survolé | `#C7A362` | `#0E2A42` | 6,19:1 | 3,00:1 | AA |
| Texte sur aplat doré décoratif (--text-on-accent) | `#081F32` | `#C7A362` | 7,06:1 | 4,50:1 | AA |
| Texte sur aplat doré décoratif survolé | `#081F32` | `#C7A362` | 7,06:1 | 4,50:1 | AA |
| Libellé sur indicateur d'état (--text-on-accent-strong) | `#F7F4EF` | `#081F32` | 15,28:1 | 4,50:1 | AA |
| Aplat du bouton signature (--signature-bg) sur surface | `#081F32` | `#F7F4EF` | 15,28:1 | 3,00:1 | AA |
| Aplat du bouton signature (--signature-bg) sur carte | `#081F32` | `#FCFAF7` | 16,09:1 | 3,00:1 | AA |
| Aplat du bouton signature (--signature-bg) sur zone en creux | `#081F32` | `#EFE9DF` | 13,89:1 | 3,00:1 | AA |
| Aplat du bouton signature (--signature-bg) sur carte survolée | `#081F32` | `#EFE9DF` | 13,89:1 | 3,00:1 | AA |
| Aplat du bouton signature survolé (--signature-bg-hover) sur surface | `#0E2A42` | `#F7F4EF` | 13,40:1 | 3,00:1 | AA |
| Aplat du bouton signature survolé (--signature-bg-hover) sur carte | `#0E2A42` | `#FCFAF7` | 14,11:1 | 3,00:1 | AA |
| Aplat du bouton signature survolé (--signature-bg-hover) sur zone en creux | `#0E2A42` | `#EFE9DF` | 12,17:1 | 3,00:1 | AA |
| Indicateur d'état (--accent-strong) contre sur surface | `#081F32` | `#F7F4EF` | 15,28:1 | 3,00:1 | AA |
| Indicateur d'état (--accent-strong) contre sur carte | `#081F32` | `#FCFAF7` | 16,09:1 | 3,00:1 | AA |
| Indicateur d'état (--accent-strong) contre sur zone en creux | `#081F32` | `#EFE9DF` | 13,89:1 | 3,00:1 | AA |
| Indicateur d'état (--accent-strong) contre sur carte survolée | `#081F32` | `#EFE9DF` | 13,89:1 | 3,00:1 | AA |
| Bordure de champ ou de case (--line-strong) sur surface | `#6B7C8D` | `#F7F4EF` | 3,91:1 | 3,00:1 | AA |
| Bordure de champ ou de case (--line-strong) sur carte | `#6B7C8D` | `#FCFAF7` | 4,12:1 | 3,00:1 | AA |
| Bordure de champ ou de case (--line-strong) sur zone en creux | `#6B7C8D` | `#EFE9DF` | 3,55:1 | 3,00:1 | AA |
| Anneau de focus (--focus) sur surface | `#081F32` | `#F7F4EF` | 15,28:1 | 3,00:1 | AA |
| Anneau de focus (--focus) sur carte | `#081F32` | `#FCFAF7` | 16,09:1 | 3,00:1 | AA |
| Anneau de focus (--focus) sur zone en creux | `#081F32` | `#EFE9DF` | 13,89:1 | 3,00:1 | AA |
| Anneau de focus (--focus) sur carte survolée | `#081F32` | `#EFE9DF` | 13,89:1 | 3,00:1 | AA |

### Usages interdits (non prévus)

Ces valeurs justifient les règles 1, 5 et 8. Elles ne comptent pas dans le code de sortie.

| Couple | Ambiance | Premier plan | Fond | Rapport | Seuil |
|---|---|---|---|---|---|
| Aplat doré #C7A362 en ivoire comme limite ou indicateur | ivoire | `#C7A362` | `#F7F4EF` | 2,16:1 | 3,00:1 |
| Aplat doré #C7A362 en ivoire sur carte | ivoire | `#C7A362` | `#FCFAF7` | 2,28:1 | 3,00:1 |
| Bordure de champ sur carte survolée | nuit | `#6B7C8D` | `#16384F` | 2,86:1 | 3,00:1 |
| Texte indicatif sur carte survolée | nuit | `#8A9AA9` | `#16384F` | 4,25:1 | 4,50:1 |

### Références de marque

| Couple | Premier plan | Fond | Rapport |
|---|---|---|---|
| Doré de marque #C7A362 sur ivoire #F7F4EF (interdit en texte) | `#C7A362` | `#F7F4EF` | 2,16:1 |
| Doré de marque sur carte ivoire | `#C7A362` | `#FCFAF7` | 2,28:1 |
| Doré foncé sur ivoire | `#7F6228` | `#F7F4EF` | 5,20:1 |
| Doré foncé sur carte ivoire | `#7F6228` | `#FCFAF7` | 5,48:1 |
| Ivoire sur bleu nuit | `#F7F4EF` | `#081F32` | 15,28:1 |
| Bleu nuit sur doré | `#081F32` | `#C7A362` | 7,06:1 |
| Doré sur bleu nuit | `#C7A362` | `#081F32` | 7,06:1 |

### Réponse à la réserve sur l'aplat doré en ivoire

L'aplat doré `#C7A362` ne mesure que 2,16:1 contre l'ivoire (2,28:1 sur carte). Décision de design du 5 décembre 2026 : en ivoire, le bouton signature devient bleu nuit avec libellé ivoire, avion et filet dorés (règle 3) ; le doré n'y sert plus de limite de composant. Pour les états (case cochée, onglet actif, jour sélectionné), `--accent-strong` vaut le bleu nuit en ivoire (règle 5). Il n'y a donc plus de couple prévu sous son seuil. Ces décisions seront présentées au client (cahier des charges, section B).

## 7. Écarts avec la maquette actuelle

Comparaison entre les couleurs et valeurs de `web/src/app/globals.css` (thème `#siteRoot`) et les jetons. À valider par le client avant application (cahier des charges, section B : toute modification importante de l'apparence est présentée pour validation).

### Couleurs

| # | Élément | Maquette | Jetons | Raison |
|---|---|---|---|---|
| 1 | Fond de page nuit | `#060F1A` (`--ink`) | `#081F32` | Bleu foncé de la marque, section B |
| 2 | Surface de carte nuit | `#0B1A2B` (`--navy`), `#102438` (`--navy-2`) | `#0E2A42` | Une seule surface relevée dérivée du bleu de marque |
| 3 | Doré de marque | `#B59352` (`--gold`) | `#C7A362` | Doré de la marque, section B |
| 4 | Doré clair des titres et accents sur nuit | `#E1B870` (`--gold-light`) | `#C7A362` (`--accent-on-surface`) | Un seul doré sur nuit : les accents deviennent un peu plus sobres (10,35:1 devient 7,06:1, AA conservé) |
| 5 | Texte principal sur nuit | `#F4EFE6` | `#F7F4EF` | Ivoire de marque |
| 6 | Texte secondaire sur nuit | `#A8B3BF` | `#A9B6C2` | Écart imperceptible, aligné sur l'échelle (9,04:1 devient 8,11:1) |
| 7 | Filets sur nuit | `rgba(225,184,112,0.16)` | doré `#C7A362` à 25 % | Filet doré légèrement plus visible |
| 8 | Dégradé du bouton | `#E1B870` vers `#B59352` | nuit : aplat `#C7A362`, survol `#E1CFA3` ; ivoire : aplat `#081F32`, libellé ivoire, avion et filet `#C7A362` | Plus de dégradé doré à deux teintes ; en ivoire le doré ne tient pas 3:1, le bouton s'inverse (règle 3) |
| 9 | Texte sur bouton doré | `#060F1A` | `#081F32` | Bleu foncé de marque |
| 10 | Sélection de texte | fond `#E1B870` | fond doré de marque | Cohérence avec la ligne 4 |
| 11 | Fond des pages de lecture et formulaires | Thème nuit partout sur le site ; blanc `#FFF`, `#F7F9FB` et gris froids (`--bg-light`, `--border` `#E2E7EC`) seulement dans l'espace application et les champs clairs | ivoire `#F7F4EF`, cartes `#FCFAF7` | **Nouveauté visible** : la maquette du site est entièrement nuit. Les pages de lecture et de formulaires (réservation, suivi, aide, mentions) passent à l'ambiance ivoire, chaude. À valider en priorité |
| 12 | Texte doré sur fond clair (champs et espace application) | `#B59352` sur blanc, 2,89:1 | `#7F6228` sur ivoire, 5,20:1 | Corrige un contraste insuffisant ; le doré devient plus brun sur ivoire |
| 13 | Texte secondaire sur fond clair | `#6C7B8A` (4,34:1), `#6D7D8E` (4,22:1), `#8A97A3` (2,98:1), `#7A8794` (3,67:1) sur blanc | `#4A5B6B`, 6,38:1 | Corrige des contrastes insuffisants ; texte secondaire plus foncé |
| 14 | Bleu des textes de l'espace application | `#183148` (`--dark-blue`) | `#081F32` | Bleu foncé de marque |
| 15 | Couleurs d'erreur | `#F2A38F` (un seul usage) | `#F2A38F` en nuit, `#A12B1F` en ivoire | Les couleurs d'erreur, de succès et d'alerte ne figurent pas dans le dossier d'identité : proposition à valider |

Les gris, blancs et noirs littéraux restants de `globals.css` (`#FFF` 43 fois, `#4B5D6E`, `#000`, etc.) seront remplacés par le jeton sémantique le plus proche lors de la tâche 11, avec la liste des écarts correspondante.

### Typographie

| # | Élément | Maquette | Jetons |
|---|---|---|---|
| 16 | Polices | Cormorant Garamond et Manrope | Inchangées (provisoires, jusqu'au dossier d'identité) |
| 17 | Corps de texte | 14,5 à 15 px | 16 px : texte un peu plus grand |
| 18 | Surtitre | 11 px, 1,5 px d'espacement | 12 px, 0,16 em (soit 1,9 px) : plancher de lisibilité |
| 19 | Textes de 9,5 à 11,5 px | Présents | Aucun sous 12 px |
| 20 | Titre de page | 36 à 56 px | 36 à 56 px : inchangé |
| 21 | Tailles intermédiaires (12,5, 13,5, 14,5, 17, 19…) | De nombreuses valeurs | 8 échelons : arrondis à l'échelon le plus proche |

### Rayons, ombres, animations

| # | Élément | Maquette | Jetons |
|---|---|---|---|
| 22 | Rayons | 2, 4, 6, 8, 10, 12, 14, 16, 18, 22 px et 999 px | 4, 8, 12, 16, 22 px et pilule : valeurs intermédiaires arrondies (variation d'au plus 2 px) |
| 23 | Ombres | Une dizaine de valeurs noires et bleutées | 3 niveaux par ambiance, plus un halo doré |
| 24 | Durées | 0,25 à 0,8 s dispersées | 6 durées nommées ; `Reveal` 0,8 s et compteur 1,6 s inchangés |
| 25 | Courbe | `cubic-bezier(0.22, 1, 0.36, 1)` | Inchangée (`--ease-signature`) |
| 26 | Mouvement réduit | Règles ponctuelles par composant | Jetons de durée à 0 ms et fondu seul : comportement uniforme |

### Décisions à valider par le client

1. Passage des pages de lecture et de formulaires à l'ambiance ivoire (ligne 11).
2. Doré de marque `#C7A362` en remplacement des deux dorés de la maquette, `#B59352` et `#E1B870` (lignes 3, 4, 8).
3. Doré foncé `#7F6228` pour le texte doré sur ivoire (ligne 12), limité aux surtitres, liens, accents de titres et icônes ; bouton signature bleu nuit avec avion et filet dorés en ivoire (ligne 8, règle 3 ; question Q2 de #2). Décisions prises par l'équipe le 5 décembre 2026, à valider.
4. Couleurs d'erreur, de succès et d'alerte (ligne 15).
5. Corps de texte à 16 px et plancher à 12 px (lignes 17 à 19).
6. Dossier d'identité visuelle à fournir : polices et pictogrammes définitifs, échelons de couleur exacts.

## 8. Intégration (tâche 11, #18) et reste hors de cette tâche

### Conflits à résoudre à l'import de `tokens.css` dans `globals.css`

Vérifiés en compilant `globals.css` de `main` avec `tokens.css` inséré après `@import "tailwindcss"`. Trois conflits, à traiter dans la tâche #18 avant de poser les ambiances :

1. **Familles de police.** Le bloc `@theme inline` de `globals.css` (l. 17-25) déclare `--font-sans: var(--font-geist-sans)` et `--font-mono`, et Tailwind en déduit `--default-font-family`. Il l'emporte sur `tokens.css` : `.font-sans` donne `var(--font-geist-sans)`, une variable qui n'existe pas (le layout pose `--font-display` et `--font-body`), et Manrope est perdue au profit de la police système. Résolution : retirer `--font-sans` et `--font-mono` (et `--font-geist-*`) du `@theme inline` de `globals.css`. Les familles viennent alors de `tokens.css`.
2. **Variables homonymes de `#siteRoot`.** `#siteRoot` (l. 107-118) redéfinit `--text` (`#f4efe6`), `--line` et `--line-soft`, qui portent le même nom que les jetons sémantiques. Un `#siteRoot` placé dans un `<div data-ambiance="ivoire">` donne du texte ivoire sur ivoire (1,04:1). Résolution : avant de poser les ambiances, supprimer ces trois variables de `#siteRoot` (et migrer ses usages vers `--text`, `--line`, `--line-soft` des jetons), ou les renommer (`--legacy-text`) le temps de la migration. Les autres variables de `#siteRoot` (`--ink`, `--navy`, `--gold-soft`, `--ease`…) sont sans conflit mais disparaissent avec la migration des couleurs en dur.
3. **`color-scheme`.** `tokens.css` pose `color-scheme: dark` sur `:root` (valeur par défaut). Il s'applique donc à tout le document : sur une page ivoire, la barre de défilement du document et les contrôles natifs hors du `<div>` d'ambiance restent sombres. Résolution : à l'import, poser l'ambiance sur `<body>` ou `<html>` (`data-ambiance` sur `<html>` redéfinit `color-scheme` pour tout le document), ou retirer `color-scheme` de `:root` pour ne le garder que sur `[data-ambiance]`. La seconde option est à préférer si l'ambiance reste sur un `<div>`.

Ordre d'import : `@import "tailwindcss";` puis `@import "../styles/tokens.css";`.

### Reste hors de cette tâche

- Import de `tokens.css` dans `globals.css` et remplacement des couleurs en dur : tâche 11 (#18).
- Composants (bouton, carte, champ, étiquette, accordéon) : tâches 7 et 8 ; le bouton applique les jetons `--signature-*` (tâche 8, #15).
- Contrôle automatique des couleurs littérales hors de `tokens.css` : `check:colors`, voir le plan du lot 1.
- Extraction vers `packages/design-tokens` au démarrage de `mobile/` (ADR 0003).
