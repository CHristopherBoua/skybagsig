# Jetons de design Signature

Source unique des couleurs, typographies, espacements, rayons, ombres et animations du site Sky Baggage Signature. Fichier de code : [`web/src/styles/tokens.css`](../../web/src/styles/tokens.css). Décision : ADR 0003 (jetons du design system). Tâche : #9, lot 1.

Statut : proposition à valider par le client (voir « Écarts avec la maquette »). Les jetons ne sont pas encore appliqués : l'import dans `globals.css` et la migration des couleurs en dur sont la tâche 11 (#18).

## 1. Principes

- **Deux niveaux.** Les *primitives* sont des valeurs brutes (bloc `@theme static` de Tailwind 4, qui génère aussi les utilitaires `bg-navy-900`, `rounded-lg`, `ease-signature`…). Les *jetons sémantiques* (`--surface`, `--text`, `--accent`…) donnent un rôle à une primitive et sont redéfinis par ambiance. Les composants n'emploient que les jetons sémantiques.
- **Deux ambiances.** `nuit` pour les pages vitrines, `ivoire` pour la lecture et les formulaires. L'ambiance est posée par un `<div data-ambiance="nuit|ivoire">` dans le layout de chaque groupe de routes (ADR 0003). Sans attribut, la valeur par défaut est `nuit`.
- **Une seule source de couleur.** `tokens.css` est le seul fichier où une couleur littérale est autorisée. Toute nouvelle couleur passe par le designer et une mesure de contraste.
- **Marque.** Seuls trois codes viennent du client (cahier des charges, section B) : `#081F32`, `#C7A362`, `#F7F4EF`. Tous les autres échelons sont dérivés par le designer et seront recalés sur le dossier d'identité visuelle à réception. Les polices Cormorant Garamond et Manrope sont provisoires jusqu'à ce dossier. Pictogrammes : aucun n'est inventé ici.

## 2. Règles d'usage

1. **Le doré `#C7A362` (`--color-gold-500`) est réservé** aux fonds nuit, aux aplats (fond de bouton signature, formes décoratives, filets) et au décor. Sur ivoire il mesure 2,16:1 : interdit pour du texte, une icône porteuse de sens ou un filet qui doit être perçu.
2. **Sur fond ivoire, tout texte ou icône doré utilise `--accent-on-surface`**, qui vaut `--color-gold-700` (`#7F6228`, 5,20:1). Les composants écrivent `--accent-on-surface` et non une primitive : l'ambiance choisit la bonne valeur.
3. **Texte sur aplat doré** : `--text-on-accent` (bleu foncé), jamais de l'ivoire ni du blanc.
4. **Bordure de composant** (champ, case, sélecteur) : `--line-strong` (3:1 minimum). `--line` et `--line-soft` sont décoratifs (séparateurs, cadres de cartes) et ne doivent pas être la seule marque d'un composant interactif.
5. **Focus** : `--focus`, anneau de 2 px au moins avec un décalage, jamais supprimé. Il est doré en nuit, bleu foncé en ivoire.
6. **Statut** : une couleur (`--danger`, `--success`, `--warning`) n'est jamais seule : l'accompagner d'une icône ou d'un texte.
7. **Animations** : utiliser `--duration-*`, `--ease-*` et `--motion-distance`, jamais de valeur numérique. Elles basculent d'elles-mêmes avec `prefers-reduced-motion` (section 5).
8. **Polices** : `font-serif` (titres, Cormorant Garamond) et `font-sans` (texte, Manrope). Elles s'appuient sur `--font-display` et `--font-body` posées par `next/font` dans `layout.tsx` ; ces deux noms ne sont donc pas redéfinis dans `@theme`.
9. Les logos tiers (badges des stores) restent des fichiers SVG et ne passent pas par les jetons.

## 3. Primitives

### Couleurs

| Jeton | Valeur | Rôle |
|---|---|---|
| `--color-navy-950` | `#051521` | Fond en creux (ambiance nuit), dérivé |
| `--color-navy-900` | `#081F32` | **Bleu foncé de marque** : fond nuit, texte ivoire |
| `--color-navy-800` | `#0E2A42` | Cartes et surfaces relevées en nuit, dérivé |
| `--color-navy-700` | `#16384F` | Survol de surface relevée, dérivé |
| `--color-gold-200` | `#EBDDBD` | Reflet clair, décor, dérivé |
| `--color-gold-300` | `#E1CFA3` | Survol du doré en nuit, dérivé |
| `--color-gold-500` | `#C7A362` | **Doré de marque** : aplats et décor, texte sur nuit uniquement |
| `--color-gold-600` | `#A5833F` | Survol de l'aplat doré en ivoire, dérivé |
| `--color-gold-700` | `#7F6228` | **Doré foncé** : texte et icônes dorés sur ivoire, dérivé |
| `--color-ivory-25` | `#FCFAF7` | Cartes en ambiance ivoire, dérivé |
| `--color-ivory-50` | `#F7F4EF` | **Ivoire de marque** : fond ivoire, texte sur nuit |
| `--color-ivory-100` | `#EFE9DF` | Surface en creux en ivoire, dérivé |
| `--color-ivory-200` | `#E3DACB` | Décor, dérivé |
| `--color-slate-300` | `#A9B6C2` | Texte secondaire en nuit |
| `--color-slate-400` | `#8A9AA9` | Texte indicatif de champ en nuit |
| `--color-slate-500` | `#6B7C8D` | Bordure de composant, les deux ambiances |
| `--color-slate-600` | `#5A6A79` | Texte indicatif de champ en ivoire |
| `--color-slate-700` | `#4A5B6B` | Texte secondaire en ivoire |
| `--color-danger-300` / `-700` | `#F2A38F` / `#A12B1F` | Erreur sur nuit / sur ivoire (proposition) |
| `--color-success-300` / `-700` | `#7FCFA6` / `#1F6B4A` | Succès sur nuit / sur ivoire (proposition) |
| `--color-warning-300` / `-700` | `#E9C98A` / `#8A5A00` | Alerte sur nuit / sur ivoire (proposition) |

### Typographie

| Jeton | Valeur | Usage |
|---|---|---|
| `--font-serif` | Cormorant Garamond, Georgia, serif | Titres (provisoire) |
| `--font-sans` | Manrope, system-ui, sans-serif | Texte, interface (provisoire) |
| `--font-weight-regular` / `medium` / `semibold` / `bold` | 400 / 500 / 600 / 700 | Cormorant n'est chargée qu'en 400, 500 et 600 |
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
| `--container-page` / `--container-prose` | 73,75 rem (1 180 px) / 42,5 rem | Largeur de page / de texte courant |
| `--radius-xs` / `sm` / `md` / `lg` / `xl` / `pill` | 4 / 8 / 12 / 16 / 22 px / pilule | Étiquettes, champs, cartes, grandes cartes, pilule flottante, boutons |
| `--shadow-night-sm` / `md` / `lg` | noir 25 %, 35 %, 45 % | Ombres sur fond nuit |
| `--shadow-ivory-sm` / `md` / `lg` | bleu foncé 6 à 16 % | Ombres sur fond ivoire |
| `--shadow-gold-glow` / `-hover` | doré 28 % / 40 % | Halo du bouton signature |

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
| `--surface-overlay` | Voile derrière un menu ou une boîte de dialogue | navy-950 à 80 % | navy-900 à 50 % |
| `--text` | Texte principal | ivory-50 | navy-900 |
| `--text-muted` | Texte secondaire | slate-300 | slate-700 |
| `--text-on-accent` | Texte posé sur un aplat doré | navy-900 | navy-900 |
| `--text-placeholder` | Texte indicatif de champ | slate-400 | slate-600 |
| `--accent` | Aplat doré (fond de bouton, forme) | gold-500 | gold-500 |
| `--accent-hover` | Aplat doré au survol | gold-300 | gold-600 |
| `--accent-on-surface` | Texte, icône ou surtitre doré | gold-500 | **gold-700** |
| `--link` / `--link-hover` | Liens | gold-500 / gold-300 | gold-700 / navy-900 |
| `--line` | Filet décoratif | doré 25 % | navy-900 à 14 % |
| `--line-soft` | Filet discret | ivoire 10 % | navy-900 à 8 % |
| `--line-strong` | Bordure de composant (3:1) | slate-500 | slate-500 |
| `--focus` | Anneau de focus | gold-500 | navy-900 |
| `--danger` / `--success` / `--warning` | Messages d'état | niveaux 300 | niveaux 700 |
| `--shadow-sm` / `md` / `lg` | Ombres de l'ambiance | night | ivory |

Les mêmes jetons sont exposés en utilitaires Tailwind : `bg-surface`, `bg-surface-raised`, `text-content`, `text-content-muted`, `text-accent-text`, `bg-accent`, `text-on-accent`, `border-line`, `border-line-strong`, `ring-focus`, `text-danger`, `shadow-raised-md`, etc.

## 5. Mouvement réduit

Sous `@media (prefers-reduced-motion: reduce)`, `tokens.css` redéfinit sur `:root` : `--duration-instant`, `--duration-fast`, `--duration-base`, `--duration-slow` et `--duration-count` passent à 0 ms ; `--duration-reveal` passe à 150 ms et `--motion-distance` à 0 px. Les apparitions au défilement deviennent donc un simple fondu, sans déplacement ; le compteur affiche directement sa valeur. Tout composant qui lit ces jetons est conforme sans code supplémentaire. Une animation qui n'utilise pas ces jetons (boucle continue, défilement automatique) doit être arrêtée par sa propre règle `prefers-reduced-motion`.

## 6. Contrastes mesurés

Méthode : formule WCAG 2.x (luminance relative, `(L1 + 0,05) / (L2 + 0,05)`), calculée par [`docs/design/mesurer-contraste.js`](mesurer-contraste.js), qui lit les valeurs dans `tokens.css`, résout les jetons et fond les couleurs translucides sur leur fond. Commande : `node docs/design/mesurer-contraste.js web/src/styles/tokens.css`. Seuils : 4,5:1 pour le texte, 3:1 pour le grand texte et les composants d'interface (WCAG 1.4.3 et 1.4.11). Les filets décoratifs (`--line`, `--line-soft`) sont exemptés et ne sont pas mesurés.

Les couples ci-dessous sont ceux réellement prévus : surface, carte et zone en creux de chaque ambiance.

### Ambiance nuit

| Couple | Texte | Fond | Rapport | Seuil | Résultat |
|---|---|---|---|---|---|
| Texte courant | `#F7F4EF` | `#081F32` | 15,28:1 | 4,50:1 | AA |
| Texte courant sur carte | `#F7F4EF` | `#0E2A42` | 13,40:1 | 4,50:1 | AA |
| Texte courant sur zone en creux | `#F7F4EF` | `#051521` | 16,85:1 | 4,50:1 | AA |
| Texte secondaire | `#A9B6C2` | `#081F32` | 8,11:1 | 4,50:1 | AA |
| Texte secondaire sur carte | `#A9B6C2` | `#0E2A42` | 7,11:1 | 4,50:1 | AA |
| Texte secondaire sur zone en creux | `#A9B6C2` | `#051521` | 8,94:1 | 4,50:1 | AA |
| Surtitre / texte accentué (--accent-on-surface) | `#C7A362` | `#081F32` | 7,06:1 | 4,50:1 | AA |
| Texte accentué sur carte | `#C7A362` | `#0E2A42` | 6,19:1 | 4,50:1 | AA |
| Lien (--link) | `#C7A362` | `#081F32` | 7,06:1 | 4,50:1 | AA |
| Lien survolé (--link-hover) | `#E1CFA3` | `#081F32` | 10,90:1 | 4,50:1 | AA |
| Texte du bouton signature (--text-on-accent sur --accent) | `#081F32` | `#C7A362` | 7,06:1 | 4,50:1 | AA |
| Texte du bouton signature survolé | `#081F32` | `#E1CFA3` | 10,90:1 | 4,50:1 | AA |
| Texte indicatif de champ (--text-placeholder) | `#8A9AA9` | `#0E2A42` | 5,09:1 | 4,50:1 | AA |
| Message d'erreur (--danger) | `#F2A38F` | `#081F32` | 8,31:1 | 4,50:1 | AA |
| Message d'erreur sur carte | `#F2A38F` | `#0E2A42` | 7,29:1 | 4,50:1 | AA |
| Message de succès (--success) | `#7FCFA6` | `#081F32` | 9,09:1 | 4,50:1 | AA |
| Message d'alerte (--warning) | `#E9C98A` | `#081F32` | 10,53:1 | 4,50:1 | AA |
| Bordure de champ / case (--line-strong), composant | `#6B7C8D` | `#0E2A42` | 3,43:1 | 3,00:1 | AA |
| Bordure de champ sur fond de page | `#6B7C8D` | `#081F32` | 3,91:1 | 3,00:1 | AA |
| Anneau de focus (--focus), composant | `#C7A362` | `#081F32` | 7,06:1 | 3,00:1 | AA |
| Anneau de focus sur carte | `#C7A362` | `#0E2A42` | 6,19:1 | 3,00:1 | AA |
| Aplat doré (--accent) contre la surface, bouton signature | `#C7A362` | `#081F32` | 7,06:1 | 3,00:1 | AA |
| Aplat doré contre la carte | `#C7A362` | `#0E2A42` | 6,19:1 | 3,00:1 | AA |

### Ambiance ivoire

| Couple | Texte | Fond | Rapport | Seuil | Résultat |
|---|---|---|---|---|---|
| Texte courant | `#081F32` | `#F7F4EF` | 15,28:1 | 4,50:1 | AA |
| Texte courant sur carte | `#081F32` | `#FCFAF7` | 16,09:1 | 4,50:1 | AA |
| Texte courant sur zone en creux | `#081F32` | `#EFE9DF` | 13,89:1 | 4,50:1 | AA |
| Texte secondaire | `#4A5B6B` | `#F7F4EF` | 6,38:1 | 4,50:1 | AA |
| Texte secondaire sur carte | `#4A5B6B` | `#FCFAF7` | 6,72:1 | 4,50:1 | AA |
| Texte secondaire sur zone en creux | `#4A5B6B` | `#EFE9DF` | 5,80:1 | 4,50:1 | AA |
| Surtitre / texte accentué (--accent-on-surface) | `#7F6228` | `#F7F4EF` | 5,20:1 | 4,50:1 | AA |
| Texte accentué sur carte | `#7F6228` | `#FCFAF7` | 5,48:1 | 4,50:1 | AA |
| Lien (--link) | `#7F6228` | `#F7F4EF` | 5,20:1 | 4,50:1 | AA |
| Lien survolé (--link-hover) | `#081F32` | `#F7F4EF` | 15,28:1 | 4,50:1 | AA |
| Texte du bouton signature (--text-on-accent sur --accent) | `#081F32` | `#C7A362` | 7,06:1 | 4,50:1 | AA |
| Texte du bouton signature survolé | `#081F32` | `#A5833F` | 4,73:1 | 4,50:1 | AA |
| Texte indicatif de champ (--text-placeholder) | `#5A6A79` | `#FCFAF7` | 5,34:1 | 4,50:1 | AA |
| Message d'erreur (--danger) | `#A12B1F` | `#F7F4EF` | 6,64:1 | 4,50:1 | AA |
| Message d'erreur sur carte | `#A12B1F` | `#FCFAF7` | 7,00:1 | 4,50:1 | AA |
| Message de succès (--success) | `#1F6B4A` | `#F7F4EF` | 5,87:1 | 4,50:1 | AA |
| Message d'alerte (--warning) | `#8A5A00` | `#F7F4EF` | 5,40:1 | 4,50:1 | AA |
| Bordure de champ / case (--line-strong), composant | `#6B7C8D` | `#FCFAF7` | 4,12:1 | 3,00:1 | AA |
| Bordure de champ sur fond de page | `#6B7C8D` | `#F7F4EF` | 3,91:1 | 3,00:1 | AA |
| Anneau de focus (--focus), composant | `#081F32` | `#F7F4EF` | 15,28:1 | 3,00:1 | AA |
| Anneau de focus sur carte | `#081F32` | `#FCFAF7` | 16,09:1 | 3,00:1 | AA |
| Aplat doré (--accent) contre la surface, bouton signature | `#C7A362` | `#F7F4EF` | 2,16:1 | 3,00:1 | **Échec** |
| Aplat doré contre la carte | `#C7A362` | `#FCFAF7` | 2,28:1 | 3,00:1 | **Échec** |

### Une réserve : l'aplat doré sur ivoire

Le contour d'un bouton signature doré (`#C7A362`) sur ivoire ne mesure que 2,16:1 (2,28:1 sur carte), sous les 3:1 de la règle sur les composants d'interface. Le bouton reste identifiable par son libellé (bleu foncé sur doré, 7,06:1) et par son focus, mais son contour seul ne suffit pas. Deux options à trancher avec le client : (a) accepter le doré en aplat avec libellé, en ajoutant une bordure `--line-strong` si le bouton est le seul repère de l'action ; (b) en ambiance ivoire, bouton principal en bleu foncé avec texte ivoire et doré réservé au décor. Cette réserve est listée parmi les décisions à valider.

### Références de marque

| Couple | Texte | Fond | Rapport |
|---|---|---|---|
| Doré de marque #C7A362 sur ivoire #F7F4EF (interdit en texte) | `#C7A362` | `#F7F4EF` | 2,16:1 |
| Doré de marque sur carte ivoire | `#C7A362` | `#FCFAF7` | 2,28:1 |
| Doré foncé sur ivoire | `#7F6228` | `#F7F4EF` | 5,20:1 |
| Doré foncé sur carte ivoire | `#7F6228` | `#FCFAF7` | 5,48:1 |
| Ivoire sur bleu foncé | `#F7F4EF` | `#081F32` | 15,28:1 |
| Bleu foncé sur doré | `#081F32` | `#C7A362` | 7,06:1 |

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
| 8 | Dégradé du bouton | `#E1B870` vers `#B59352` | aplat `#C7A362`, survol `#E1CFA3` | Plus de dégradé doré à deux teintes : aplat de marque |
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
3. Doré foncé `#7F6228` pour le texte doré sur ivoire (ligne 12), et le choix du bouton principal en ivoire (réserve de la section 6).
4. Couleurs d'erreur, de succès et d'alerte (ligne 15).
5. Corps de texte à 16 px et plancher à 12 px (lignes 17 à 19).
6. Dossier d'identité visuelle à fournir : polices et pictogrammes définitifs, échelons de couleur exacts.

## 8. Ce qui reste hors de cette tâche

- Import de `tokens.css` dans `globals.css` et remplacement des couleurs en dur : tâche 11 (#18).
- Composants (bouton, carte, champ, étiquette, accordéon) : tâches 7 et 8.
- Contrôle automatique des couleurs littérales hors de `tokens.css` : `check:colors`, voir le plan du lot 1.
- Extraction vers `packages/design-tokens` au démarrage de `mobile/` (ADR 0003).
