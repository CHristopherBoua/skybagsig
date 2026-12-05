# Composants de structure Signature

Spécification des éléments présents sur toutes les pages du site : lien d'évitement, en-tête et menu mobile, sélecteur de langue, en-tête de page avec fil d'Ariane, section, pied de page (newsletter et badges des stores) et bandeau de cookies. Tâche : #14, lot 1 (issue parente #2). Implémentation : #19 (sélecteur et langue), #24 (en-tête), #25 (en-tête de page, section, fil d'Ariane), #26 (pied de page), #27 (cookies).

Statut : proposition à valider par le client (voir section 13). Ce document est une spécification : il ne contient pas de code de composant. Les noms de jetons viennent de [`web/src/styles/tokens.css`](../../web/src/styles/tokens.css) et de [`jetons.md`](jetons.md) ; les contrastes sont mesurés par [`mesurer-contraste.js`](mesurer-contraste.js) (code de sortie 0, 155 couples).

## Sommaire

1. Principes communs
2. Jetons à ajouter
3. Lien d'évitement
4. En-tête, barre de progression et menu mobile
5. Sélecteur de langue
6. En-tête de page « Signature » et fil d'Ariane
7. Section et courbes de séparation
8. Pied de page, newsletter et badges des stores
9. Bandeau de cookies et panneau de préférences
10. Contrastes mesurés
11. Clés de traduction et textes français de référence
12. Critères d'acceptation testables
13. Écarts avec la maquette, décisions à valider, questions client

---

## 1. Principes communs

### 1.1 Ambiance des éléments de structure

L'ambiance (`nuit` ou `ivoire`) est posée par le layout du groupe de routes (ADR 0003). Les éléments de structure se comportent ainsi :

| Élément | Ambiance | Raison |
|---|---|---|
| Lien d'évitement, en-tête (pilule), pied de page, bandeau de cookies | **Nuit en permanence**, posée par `data-ambiance="nuit"` sur l'élément lui-même | Le doré `#C7A362` reste utilisable (7,06:1 sur `#081F32`) pour l'entrée active, la barre de progression et le focus, sans la règle « pas de doré sur ivoire ». Les contrastes se mesurent une seule fois. Les éléments encadrent la page comme une enveloppe de marque. |
| En-tête de page, section, fil d'Ariane | Celle de la page (`nuit` ou `ivoire`) | Ils portent le contenu que le visiteur lit. |

Un attribut `data-ambiance="nuit"` posé sur un élément re-résout tous les jetons sémantiques dans cet élément (les variables CSS se redéfinissent par héritage). `color-scheme: dark` s'applique donc aussi aux contrôles natifs (case à cocher, champ) du pied de page. Cet attribut ne se pose que sur ces quatre éléments, jamais sur une page entière (ADR 0003).

Conséquence visible, à valider (section 13, D1) : sur une page ivoire, l'en-tête et le pied de page restent bleu nuit. L'alternative « pilule ivoire » a été écartée : le doré de l'entrée active et de la barre de progression y tomberait à 2,16:1 et il faudrait redéfinir chaque état.

### 1.2 Un seul appel à l'action principal par page

Le bouton signature (`--signature-*`) est réservé au contenu de la page (issue #2). L'en-tête, le pied de page et le bandeau de cookies n'en contiennent pas : leurs boutons sont de variante **secondaire** (contour), dont la définition de référence est reprise ici (tableau 1.3) en attendant la spécification du composant Bouton (tâche 8 du lot 1 ; en cas d'écart, elle prévaut et ce document est aligné).

### 1.3 Bouton secondaire dans une surface nuit (Connexion, cookies, newsletter)

| État | Fond | Bordure (1 px) | Libellé |
|---|---|---|---|
| Repos | transparent | `--line-strong` | `--text` |
| Survol | `--surface-hover` | `--text-muted` | `--text` |
| Focus visible | comme le repos ou le survol, plus anneau de 2 px `--focus`, décalage de 2 px | | |
| Actif (appuyé) | `--surface-sunken` | `--text-muted` | `--text` |
| Désactivé | transparent, opacité 0,5 | `--line-strong` | `--text` ; `aria-disabled="true"` (reste focusable) ; curseur `not-allowed` |
| Chargement | libellé conservé, indicateur à gauche, `aria-busy="true"`, clic ignoré | | |

Pourquoi la bordure passe à `--text-muted` au survol : `--line-strong` sur `--surface-hover` ne fait que 2,86:1 (usage interdit de `jetons.md`). `--text-muted` sur `--surface-hover` mesure 5,93:1.

Taille : hauteur 44 px (`min-h-11`) sur 375 px et dans les menus, 40 px (`min-h-10`) dans la barre de bureau. Rayon `--radius-pill`. Texte `text-sm`, graisse 600. Le libellé peut passer sur deux lignes (`white-space: normal`, hauteur minimale conservée) sauf dans la barre de bureau (`nowrap`, voir 4.7).

### 1.4 Focus visible

- Anneau `outline: 2px solid var(--focus)` avec `outline-offset: 2px`, jamais supprimé, jamais remplacé par une simple ombre. Jeton `--focus` : doré en nuit (6,03:1 au pire sur la pilule, 7,06:1 sur `--surface`), bleu nuit en ivoire (15,28:1).
- L'anneau doit toujours reposer sur la surface de l'élément et non sur la page derrière. Les contrôles d'une pilule sont donc à plus de 4 px du bord de la pilule (anneau 2 px plus décalage 2 px). Le lien d'évitement, qui n'a pas de conteneur, porte un anneau **intérieur** : `outline-offset: -4px`.
- Défilement sous l'en-tête fixe (WCAG 2.4.11, focus non masqué) : `scroll-padding-top` de `--size-header` plus 16 px sur la racine. Tant que le bandeau de cookies est affiché, `scroll-padding-bottom` vaut sa hauteur plus 16 px (valeur publiée par le bandeau dans `--cookie-banner-h`).

### 1.5 Cibles tactiles

WCAG 2.2 AA (2.5.8) exige 24 px au minimum. Le projet vise 44 px sur 375 px et 768 px (`--size-tap`), 40 px minimum sur bureau pour les éléments denses de la barre. Un lien en ligne dans une phrase est exempté.

### 1.6 Textes 30 % plus longs

Règles valables pour tous les composants ; chaque composant précise ses exceptions.

| Élément | Règle |
|---|---|
| Libellé de navigation, de bouton, de pastille | Aucune troncature (`text-overflow: ellipsis` interdit). Retour à la ligne autorisé, sauf dans la barre de bureau qui passe au menu mobile avant de déborder (4.7). |
| Titre `h1` de page | Retour à la ligne, `text-wrap: balance`, `hyphens: auto` (l'attribut `lang` de la page est obligatoire), `overflow-wrap: break-word`. Jusqu'à 4 lignes à 375 px. |
| Paragraphe, étiquette de case, message d'erreur | Retour à la ligne, hauteur libre, aucune hauteur fixe. |
| Mot unique plus long que la ligne | `overflow-wrap: anywhere` en dernier recours, jamais de défilement horizontal. |
| Budget de caractères | Chaque clé de la section 11 donne le maximum du français, puis le budget ×1,3. Une chaîne d'essai à ×1,3 (portugais provisoire ou chaîne de remplissage) est utilisée en test à 375, 768 et 1440 px. |

### 1.7 Mouvement

Durées et courbes : jetons `--duration-*`, `--ease-signature`, `--motion-distance` uniquement. Sous `prefers-reduced-motion: reduce`, ces jetons basculent d'eux-mêmes (`tokens.css`, section 3) : transitions à 0 ms, aucun déplacement, apparitions en fondu de 150 ms. Aucun composant de ce document ne doit employer `duration-300` ou une valeur numérique (elle ne serait pas réduite).

### 1.8 Ordre du document et des tabulations

Ordre du DOM, identique à l'ordre visuel de lecture sauf mention :

1. Lien d'évitement.
2. Bandeau de cookies (région). Seulement tant qu'aucun choix n'est enregistré.
3. En-tête (`<header>`).
4. `<main id="contenu" tabindex="-1">` : fil d'Ariane et en-tête de page, puis contenu.
5. Pied de page (`<footer>`).

Le bandeau est placé avant l'en-tête pour que l'utilisateur au clavier et au lecteur d'écran puisse faire son choix sans traverser toute la page, et le lien d'évitement le saute. Il est visuellement en bas à gauche : cet écart entre ordre visuel et ordre de focus est assumé, car le bandeau est une région indépendante (WCAG 2.4.3 reste respecté : l'ordre est logique). Alternative écartée : bandeau en fin de DOM, atteint après 40 à 60 tabulations.

Nombre de tabulations jusqu'à la pastille FR (constat : 32 sur l'en-tête actuel) : lien d'évitement (1), logo (2), Accueil (3), Réserver (4), Revendre (5), Suivi (6), Assistance (7), pastille FR (8). Sans la revente (option désactivée) : 7. Première visite, avec le bandeau : 12. Sur 375 px, menu fermé : lien d'évitement, logo, Menu.

Repères (landmarks), un seul de chaque : `header` (banner), `nav` « Navigation principale », `main`, `footer` (contentinfo), deux `nav` dans le pied de page (« Pied de page : navigation » et « Informations légales »), `nav` « Fil d'Ariane », région « Vos choix sur les cookies ». Le sélecteur de langue est un `role="group"`, pas un `nav`.

### 1.9 Titre du document

Chaque route a un `<title>` unique : `{Titre de page} | Sky Baggage Signature`. Constat de l'en-tête actuel : les onglets Aide et Contact portaient le même titre. L'entrée de menu « Assistance » couvre FAQ et contact : ce sont deux routes, avec deux titres (« Questions fréquentes | … » et « Contact | … »), et l'entrée de menu reste active sur les deux (4.5).

---

## 2. Jetons à ajouter

`tokens.css` ne définit pas encore ces valeurs. Je ne les ajoute pas dans cette tâche (spécification seule) : proposition à intégrer par la tâche d'implémentation, avec ce document comme justification. Toutes les couleurs sont déjà mesurées (section 10).

| Jeton proposé | Valeur | Ambiance | Usage |
|---|---|---|---|
| `--surface-nav` | `rgb(5 21 33 / 0.9)` (navy-950 à 90 %) | nuit | Fond de la pilule d'en-tête au repos. Dérivé de `--surface-sunken`. |
| `--surface-nav-scrolled` | `rgb(5 21 33 / 0.95)` | nuit | Fond de la pilule après 40 px de défilement. |
| `--accent-wash` | `rgb(199 163 98 / 0.14)` | nuit et ivoire | Aplat de la forme dorée en coin sous du texte. Plafonné à 14 % : au-delà, le texte doré en ivoire passe sous 4,5:1. |
| `--size-header` | `5.5rem` | commun | Hauteur réservée à l'en-tête (pilule plus marges), base du `scroll-padding-top`. |
| `--size-tap` | `2.75rem` (44 px) | commun | Taille minimale d'une cible tactile. |
| `--container-header` | `80rem` | commun | Largeur maximale de la pilule d'en-tête et de la zone du pied de page. Plus large que `--container-page` (73,75 rem) : la barre complète en portugais tient dans 1248 px (4.7). |
| `--z-header`, `--z-cookie`, `--z-skip` | `50`, `55`, `70` | commun | Empilement : lien d'évitement au-dessus de tout, bandeau au-dessus de l'en-tête. |

Aucune autre couleur n'est introduite. Les pictogrammes (avion, compte, menu) attendent le dossier d'identité visuelle du client : tant qu'il manque, l'icône de menu est dessinée en deux traits (comme la maquette), aucun pictogramme n'est inventé pour « Mon compte ».

---

## 3. Lien d'évitement

**Rôle.** Permettre au clavier de passer l'en-tête et le bandeau.

**Anatomie.** Un lien « Aller au contenu principal » vers `#contenu`.

| Aspect | Spécification |
|---|---|
| Repos | Hors écran (`sr-only` avec `focus:not-sr-only`), premier élément focusable de la page. |
| Focus | Apparaît en haut à gauche (`top: 12px; left: 12px`), pilule `--surface-raised`, bordure 1 px `--line`, libellé `--text` en `text-sm`/600, rayon `--radius-pill`, ombre `--elevation-md`, hauteur 44 px, z-index `--z-skip`. Anneau intérieur (1.4). Ambiance nuit. |
| Activation | Entrée : déplace le focus sur `<main id="contenu" tabindex="-1">` (sans contour sur `main`, qui n'est pas un contrôle). Le défilement tient compte du `scroll-padding-top`. |
| Hover, actif, désactivé | Survol : fond `--surface-hover`. Actif : `--surface-sunken`. Désactivé : sans objet. |
| Responsive | Identique à 375, 768 et 1440. |

Lecteur d'écran : annoncé comme lien, « Aller au contenu principal ». Texte traduit (11).

---

## 4. En-tête (`SiteHeader`)

### 4.1 Rôle

Présent sur toutes les pages. Donne le menu du cahier des charges (Accueil, Réserver, Revendre mes kilos, Suivi, Assistance), le choix de la langue et l'accès au compte, dans la pilule flottante Signature, avec la barre de progression de lecture.

### 4.2 Anatomie (de gauche à droite sur bureau)

```
shell (sticky, transparent, z-header, hauteur --size-header, ne capte pas les clics)
└─ pilule (--surface-nav, flou d'arrière-plan, bordure --line, rayon --radius-lg, ombre --elevation-md, data-ambiance="nuit")
   ├─ barre de progression (bord haut intérieur, 2 px, --accent-strong)
   ├─ logo (lien vers l'accueil)
   ├─ bouton Menu (visible sous 1280 px seulement)
   └─ zone repliable #menu-principal
      ├─ <nav aria-label="Navigation principale"> : 5 liens
      ├─ sélecteur de langue (section 5)
      └─ Connexion ou Mon compte
```

Un seul DOM pour les cinq liens et le sélecteur : la zone repliable devient un panneau sous 1280 px et une rangée à partir de 1280 px. Pas de seconde navigation dupliquée pour le mobile (constat : l'en-tête actuel avait deux `nav`, donc deux jeux de tabulations).

### 4.3 Entrées du menu

Liens simples (`<a>` via `Link`), **sans menu déroulant** : le menu du cahier des charges n'a que cinq entrées de premier niveau, et les sous-menus (Recherche, Offres, Mes annonces, FAQ, Contact…) sont des onglets de page, pas des éléments de l'en-tête. Le constat `aria-haspopup="true"` disparaît avec les menus déroulants ; si un jour une entrée porte un sous-menu, le motif est « disclosure » (bouton `aria-expanded` + `aria-controls`, liste de liens, sans `role="menu"` ni `aria-haspopup`).

| Ordre | Libellé FR (clé) | Route | Visible si |
|---|---|---|---|
| 1 | Accueil (`nav.home`) | `/[locale]` | toujours |
| 2 | Réserver (`nav.book`) | route « Réserver » de `routes.ts` | toujours |
| 3 | Revendre mes kilos (`nav.resale`) | route « Revendre » | `NEXT_PUBLIC_FEATURE_RESALE` différent de `false` |
| 4 | Suivi (`nav.track`) | route « Suivi » | toujours |
| 5 | Assistance (`nav.help`) | route « Assistance » | toujours |

Les slugs viennent de `web/src/lib/routes.ts` (ADR 0002), jamais écrits dans le composant. Entrée masquée : elle est retirée du DOM (pas seulement cachée), la rangée se resserre, aucun trou. L'état « désactivé » n'existe pas pour une entrée de menu : une fonction coupée disparaît (Q10).

Les entrées « Mes voyages » et « Profil » du cahier des charges apparaissent avec la connexion (lot 4) : elles sont dans la page de compte, pas dans cette barre. L'espace agents, les partenaires et l'administration ont leur propre en-tête (hors lot 1).

### 4.4 Connexion ou Mon compte

- Bouton secondaire (1.3), rendu comme **lien** (`<a>`) vers `/[locale]/login` tant que l'authentification n'existe pas : c'est une navigation.
- Libellé `account.login` (« Connexion »). Le libellé `account.myAccount` (« Mon compte ») est prévu pour le lot 4 : le lien pointe alors vers la page de compte, sans menu déroulant (les sous-pages Compte, Notifications, Langue, Préférences s'y trouvent).
- Pas de pictogramme dans le lot 1 (dossier d'identité en attente).
- Largeur minimale réservée pour le plus long des deux libellés, afin d'éviter le saut de mise en page au passage de « Connexion » à « Mon compte » (le temps que la session soit connue, le libellé de repli reste « Connexion »).
- Ce bouton **n'est pas** le bouton signature. La maquette actuelle mettait « Réserver mes kilos » en doré dans l'en-tête : il est retiré (D2).

### 4.5 États

**Lien du menu (bureau).**

| État | Spécification |
|---|---|
| Repos | Libellé `--text`, `text-sm`/500, fond transparent, rayon `--radius-md`, hauteur 40 px, marge intérieure horizontale 12 px. |
| Survol | Fond `--surface-hover`. Texte inchangé. |
| Focus visible | Anneau 1.4. |
| Actif (appuyé) | Fond `--surface-sunken`. |
| **Page courante** | `aria-current="page"` quand l'URL est exactement celle de l'entrée. Marqueur : soulignement de 2 px `--accent-strong`, décalage 6 px, **et** graisse 700. Jamais la couleur seule. |
| **Section courante** | `aria-current="true"` quand la page est une sous-page de l'entrée (par exemple Assistance sur la page Contact) ; même marqueur visuel. |
| Désactivé | Sans objet (4.3). |
| Ouvert | Sans objet pour les liens. |

**Bouton Menu (sous 1280 px).**

| État | Spécification |
|---|---|
| Repos | 44 × 44 px, rayon `--radius-md`, bordure 1 px `--line-strong`, deux traits de 2 px `--text`. `aria-label="Menu"` (libellé constant, voir 11), `aria-expanded="false"`, `aria-controls="menu-principal"`. |
| Survol | Fond `--surface-hover`. |
| Focus visible | Anneau 1.4. |
| Actif | Fond `--surface-sunken`. |
| Ouvert | `aria-expanded="true"`, les deux traits forment une croix (transition `--duration-fast`, `--ease-signature`). Le libellé ne change pas : l'état est porté par `aria-expanded`. |
| Désactivé | Sans objet. |

**Pilule.**

| État | Spécification |
|---|---|
| En haut de page | Fond `--surface-nav`, hauteur 56 px (375) ou 64 px (768 et plus), marge au-dessus 12 px (375) ou 16 px. |
| Défilé (plus de 40 px) | Fond `--surface-nav-scrolled`, hauteur 56 px, marge au-dessus 8 px. Transition `--duration-slow`, `--ease-signature`. |
| Chargement | Sans objet : l'en-tête est rendu côté serveur. Seul le libellé Connexion / Mon compte est asynchrone (4.4). |
| Hors ligne | Aucun traitement : les liens sont des navigations du navigateur. |
| Droits insuffisants | Sans objet : l'en-tête est public. |

**Barre de progression de lecture.** Bord supérieur intérieur de la pilule (et non plus le haut de la fenêtre, voir D3 : sur une page ivoire, une barre dorée de 2 px contre l'ivoire mesurerait 2,16:1), 2 px, `--accent-strong`, origine à gauche, `aria-hidden="true"` (la position de lecture est déjà portée par le défilement natif). Mouvement normal : lissage par ressort de la maquette. Sous `prefers-reduced-motion: reduce` : **aucun lissage ni transition**, la largeur suit le défilement une pour une. Hors défilement, invisible (largeur nulle).

### 4.6 Menu mobile (panneau repliable)

- Motif **disclosure** : le bouton Menu précède le panneau dans le DOM ; ouvrir le menu ne déplace pas le focus ; la touche Tab entre dans le panneau, dont les éléments suivent l'ordre visuel.
- Le panneau n'est **pas modal** (pas de `role="dialog"`, pas de piège du focus, pas d'arrière-plan inerte). Il s'ouvre en développant la pilule vers le bas.
- Contenu, dans cet ordre : cinq liens (48 px de haut, `text-base`/500, séparés par un filet `--line-soft`), le sélecteur de langue précédé de son titre visible « Langue » (`lang.groupLabel`), le bouton Connexion en pleine largeur (48 px).
- Hauteur maximale : `100dvh` moins la marge haute de l'en-tête et 16 px ; au-delà (paysage 375 px de haut), défilement interne (`overflow-y: auto`, `overscroll-behavior: contain`).
- Ouverture : `--duration-base`, hauteur et opacité ; sous mouvement réduit, apparition immédiate.

**Fermeture** (le focus ne se perd jamais) :

| Déclencheur | Résultat |
|---|---|
| Touche Échap, focus dans l'en-tête | Le panneau se ferme et le focus revient au bouton Menu. |
| Clic sur le bouton Menu | Ferme, le focus reste sur le bouton. |
| Navigation (changement d'URL) | Ferme. La page suivante se charge normalement. |
| Clic ou toucher hors de la pilule | Ferme, sans déplacer le focus. |
| Le focus quitte l'en-tête (Tab depuis le dernier élément, Maj+Tab depuis le bouton) | Ferme. Sinon le panneau resterait ouvert par-dessus un contenu qui prend le focus sans qu'on le voie (WCAG 2.4.11). |
| Passage à 1280 px et plus (rotation, redimensionnement) | Ferme et rend l'affichage de bureau. |

### 4.7 Comportement responsive

| Largeur | Affichage |
|---|---|
| 375 px | Pilule de 351 px (marges de 12 px). Logo compact à gauche, bouton Menu 44 px à droite. Tout le reste dans le panneau (4.6). Le sélecteur de langue est donc accessible en deux touches (Menu, puis FR/EN/ES/PT) : le constat « masqué à 375 px » est levé. |
| 768 px | Identique à 375 px, pilule de 736 px. Le panneau se limite à la largeur du contenu : cinq liens en colonne à gauche, langue et Connexion à droite (deux colonnes), pour ne pas étirer des liens sur 700 px. |
| 1280 px et plus (dont 1440 px) | Barre complète sur une ligne : logo, cinq liens, sélecteur, Connexion. Pilule de 1248 px au plus (`--container-header` moins les marges) centrée. |

Pourquoi 1280 px et non les 1040 px de la maquette : estimation arithmétique du pire cas (portugais, +30 % de texte, `text-sm`, marges de 12 px) : logo 160 px, liens 600 px, sélecteur 174 px, Connexion 170 px, marges et espaces 104 px, soit environ 1210 px, pour 1248 px disponibles à 1280 px. En français, environ 1070 px. **Mesure à confirmer en recette** avec des chaînes portugaises réelles ; si le test déborde à 1280 px, relever le seuil à 1360 px (changement d'un point de rupture, rien d'autre). Règle : dans la barre de bureau, `nowrap` partout, aucune troncature ; c'est le point de rupture qui protège la mise en page, pas une coupure de texte.

Texte du logo : le logo est un fichier d'image avec un texte alternatif (« Sky Baggage Signature », clé `header.home`), c'est la seule image portant du texte ; elle reste fournie par le client (Brand), conforme à la règle « pas de texte dans une image » pour un logotype.

### 4.8 Clavier et lecteur d'écran

| Élément | Rôle et nom | Clavier |
|---|---|---|
| `<header>` | banner | |
| Logo | lien « Sky Baggage Signature, accueil » | Entrée |
| Bouton Menu | bouton « Menu », `aria-expanded`, `aria-controls` | Entrée ou Espace ouvre/ferme ; Échap ferme |
| `<nav>` | navigation « Navigation principale » | Tab entre les liens (pas de flèches : ce n'est pas un menu d'application) |
| Lien courant | « Suivi, page courante » | |
| Groupe de langue | groupe « Choisir la langue » | Tab entre les 4 liens |
| Connexion | lien « Connexion » | |

Ordre de tabulation, bureau : logo, cinq liens, quatre pastilles, Connexion. Mobile, panneau fermé : logo, Menu ; ouvert : logo, Menu, cinq liens, quatre pastilles, Connexion. Les éléments d'un panneau fermé ne sont pas focusables (`hidden`, pas seulement `opacity: 0`).

---

## 5. Sélecteur de langue (`LanguageSwitcher`)

### 5.1 Rôle

Changer de langue à tout moment sur la même page. Le choix est mémorisé (cookie `NEXT_LOCALE`, ADR 0002, comportement de l'issue #19).

### 5.2 Anatomie

Un groupe de quatre liens en pastilles : **FR · EN · ES · PT**, sans drapeau (une langue n'est pas un pays), dans une capsule de 1 px `--line` (décorative), rayon `--radius-pill`, remplissage 4 px.

```
<div role="group" aria-label="Choisir la langue">
  <a href="/fr/…" hreflang="fr" lang="fr" aria-label="Français" aria-current="true">FR</a>
  <a href="/en/…" hreflang="en" lang="en" aria-label="English">EN</a>
  <a href="/es/…" hreflang="es" lang="es" aria-label="Español">ES</a>
  <a href="/pt/…" hreflang="pt" lang="pt" aria-label="Português">PT</a>
</div>
```

- Nom accessible : le nom de la langue **dans cette langue** (`lang.fr` = « Français », `lang.en` = « English », `lang.es` = « Español », `lang.pt` = « Português »). Ces quatre noms ne sont jamais traduits : ils sont identiques dans les quatre fichiers de messages. Chaque nom commence par le code affiché, ce qui respecte l'étiquette dans le nom (WCAG 2.5.3).
- La destination est la même page dans l'autre langue (même chemin, même requête et même ancre), jamais l'accueil.
- La pastille de la langue en cours est un lien comme les autres, avec `aria-current="true"` (garde la même suite de tabulations), sans autre sémantique de bouton.

### 5.3 États

| État | Apparence |
|---|---|
| Repos (autre langue) | Code `--text-muted`, `text-sm`/600, capitales, fond transparent, rayon `--radius-pill`, 40 × 40 px (bureau) ou 48 × 48 px (panneau). |
| Survol | Fond `--surface-hover`, code `--text`. |
| Focus visible | Anneau 1.4. |
| Actif (appuyé) | Fond `--surface-sunken`. |
| **Langue courante** | Fond `--accent-strong` (doré en nuit), code `--text-on-accent-strong` (bleu nuit, 7,06:1), graisse 700. Distingue par la forme pleine et la graisse, pas par la seule teinte. `aria-current="true"`. |
| Navigation en cours | Pastille cliquée : fond `--surface-hover`, `aria-busy="true"` sur le groupe. Pas d'indicateur animé. |
| Désactivé | **Sans objet** : une langue non livrée n'est pas affichée (pas de lien mort). Si une langue est retirée par configuration, la pastille disparaît. |
| Ouvert, chargement, erreur, vide | Sans objet : le composant n'ouvre rien. |
| Hors ligne | Le navigateur gère l'échec de navigation ; le cookie n'est écrit qu'au clic. |

### 5.4 Responsive

| Largeur | Affichage |
|---|---|
| 375 et 768 px | Dans le panneau du menu, sous le titre « Langue » : quatre pastilles de 48 px en rangée (environ 210 px de large, tient dans 319 px). |
| 1280 px et plus | Dans la barre, entre Assistance et Connexion ; capsule d'environ 174 px. |

Plus long en traduction : les pastilles portent des codes de deux lettres, donc aucun risque. Seul le titre « Langue » (panneau) peut s'allonger : il passe à la ligne.

### 5.5 Lecteur d'écran

Le groupe est annoncé « Choisir la langue, groupe ». Chaque lien porte son propre `lang`, de sorte que « Español » est prononcé en espagnol. Après un changement de langue, la nouvelle page se charge : `<html lang>` change, le titre est dans la nouvelle langue ; le focus part en tête de document comme pour toute navigation. Pas de message en direct ajouté.

---

## 6. En-tête de page « Signature » (`PageHeader`) et fil d'Ariane (`Breadcrumb`)

### 6.1 Rôle

Ouvre chaque page intérieure : version courte de la bannière d'accueil. Pose le titre `h1` de la page et sa position dans le site.

### 6.2 Anatomie

```
<div>  (ambiance de la page, zone `--surface`)
├─ forme dorée en coin (décor, aria-hidden, --accent-wash, motif de points)
├─ fil d'Ariane            (nav aria-label="Fil d'Ariane")
├─ surtitre                (capitales espacées, --accent-on-surface)
├─ <h1> titre serif avec accent doré en italique
└─ introduction            (<p>, --text-muted, facultative)
```

| Élément | Spécification |
|---|---|
| Surtitre | `text-xs` (12 px), graisse 700, capitales, `--tracking-eyebrow` (0,16 em), `--accent-on-surface`. Une ligne, ou deux au plus. Facultatif (par défaut « Sky Baggage Signature », comme la maquette, sans traduction : c'est un nom propre). |
| Titre | `h1`, `font-serif`, `text-4xl` (36 à 56 px), `--leading-tight`, `--text`, largeur maximale 22 ch ou 820 px. Un `h1` par page. |
| Accent | Fin de phrase en `<em>`, italique, `--accent-on-surface` (doré `#C7A362` en nuit, `#7F6228` en ivoire). L'italique n'est pas la seule marque : c'est une décoration, le sens ne dépend pas de la teinte. Dans le fichier de messages, la clé porte la balise riche `<accent>…</accent>` (« Vos bagages. <accent>Notre signature.</accent> ») pour que le traducteur déplace l'accent selon la langue ; la balise est interprétée par un rendu sûr, jamais injectée comme HTML. |
| Introduction | `text-lg`, `--text-muted`, `max-w-reading` (42,5 rem). |
| Forme dorée | Forme organique à motif de points, aplat `--accent-wash` (14 %), coin supérieur droit, 160 px à 375 px, 280 px à 768 px, 420 px à 1440 px, rognée par le bord (`overflow: hidden`), `pointer-events: none`, `aria-hidden="true"`. Statique sauf apparition (fondu). |
| Espacement | Marges haute et basse `--space-section` divisé de moitié (`py-12` à 375, `py-16` à 768, `py-20` à 1440), côtés `--space-gutter`, contenu limité à `--container-page`. |

Règle de lisibilité : le texte (courant, secondaire, doré) est mesuré sur la forme à 14 % (section 10). **Interdit** : poser un en-tête de page sur la zone en creux ivoire avec du texte doré : le surtitre mesure 4,33:1 sur la forme à 14 % posée sur `--surface-sunken` ivoire. L'en-tête de page se pose donc toujours sur `--surface`.

### 6.3 Fil d'Ariane

- `<nav aria-label="Fil d'Ariane">` contenant une `<ol>`. Premier élément : « Accueil » (`breadcrumb.home`).
- Séparateurs : un chevron dessiné en CSS (`aria-hidden`), pas de caractère dans le texte lu.
- Dernier élément : texte non cliquable, `aria-current="page"`, graisse 600, `--text`.
- Éléments précédents : liens, `--text-muted`, **soulignés en permanence** (le lien ne se distingue pas par la seule teinte), survol `--text` ; texte `text-sm`.
- Profondeur maximale prévue : 3 niveaux. Au-delà de 375 px, retour à la ligne ; le dernier élément se coupe au mot (`overflow-wrap: anywhere`), jamais de point de suspension, jamais de défilement horizontal.
- Cibles : hauteur 44 px (375 et 768 px), 32 px à 1440 px, par marge intérieure verticale.

| État du lien | Spécification |
|---|---|
| Repos | `--text-muted`, souligné |
| Survol | `--text`, souligné épais (2 px) |
| Focus visible | Anneau 1.4 |
| Actif | `--text`, sans décalage |
| Courant | Pas un lien, `aria-current="page"` |
| Désactivé, ouvert, chargement | Sans objet |

### 6.4 États de l'en-tête de page

| État | Comportement |
|---|---|
| Normal | Ci-dessus. |
| Sans introduction, sans surtitre | La zone se resserre ; le fil d'Ariane et le titre restent. |
| Chargement | Le titre est connu à la génération de la page : pas d'état de chargement. Une page dont le titre dépend de données (futur) utilise un titre générique tant que la donnée est absente, jamais un squelette qui change le `h1`. |
| Erreur, vide, hors ligne, droits insuffisants | Portés par le contenu de la page (`EmptyState`, `ErrorState`), pas par l'en-tête. Pour les pages 404 et d'erreur, l'en-tête reçoit un titre propre (« Page introuvable », « Une erreur est survenue ») et le fil d'Ariane se limite à « Accueil ». |

### 6.5 Responsive et animation

- 375 px : titre à 36 px, jusqu'à 4 lignes en portugais ; introduction pleine largeur ; forme de 160 px rognée à droite, texte au-dessus (z-index) et lisible grâce au plafond de 14 %.
- 768 px : titre à environ 38 px (`clamp`), introduction sur 42,5 rem.
- 1440 px : titre à 56 px, une à deux lignes, forme de 420 px.
- Apparition : le composant `Reveal` existant (montée de `--motion-distance`, durée `--duration-reveal`). Mouvement réduit : fondu seul de 150 ms.

### 6.6 Clavier et lecteur d'écran

Aucun contrôle focusable autre que les liens du fil d'Ariane. Le `h1` n'est pas focusable. À la navigation entre deux pages, le focus part en tête de document (comportement de Next) ; le titre du document change (1.9). Ordre de tabulation : liens du fil d'Ariane, de gauche à droite, puis le contenu de la page.

---

## 7. Section (`Section`) et courbes de séparation

### 7.1 Rôle

Conteneur de bande verticale de contenu, avec le rythme de la maquette et les courbes qui enchaînent deux bandes.

### 7.2 Anatomie et propriétés

| Propriété | Valeurs | Défaut |
|---|---|---|
| `tone` | `base` (`--surface`), `raised` (`--surface-raised`), `sunken` (`--surface-sunken`) | `base` |
| `curve` | `none`, `top`, `bottom`, `both` : courbe au bord haut et/ou bas | `none` |
| `rule` | filet ondulé doré le long de la courbe : oui ou non | oui avec une courbe |
| `labelledBy` | identifiant du titre de la section | `<section>` sans nom si aucun titre |

- Balise `<section aria-labelledby>` s'il y a un titre, sinon `<div>`. Pas de repère inutile : une `<section>` sans nom n'est pas un repère.
- Contenu limité à `--container-page`, gouttières `--space-gutter`, marges verticales `--space-section` (64 à 112 px).
- La courbe est un SVG (`aria-hidden="true"`, `focusable="false"`, `pointer-events: none`) placé au bord haut de la section qui la porte, de la couleur de cette section (`fill: currentColor`) ; la bande précédente apparaît derrière. Hauteur : 40 px (375), 64 px (768), 80 px (1440). `preserveAspectRatio="none"`, `viewBox="0 0 1440 80"`, tracé de référence : `M0 80V44C240 4 480 4 720 44S1200 84 1440 44V80Z`. Filet ondulé : le même tracé ouvert, trait de 1,5 px `--line`, `vector-effect: non-scaling-stroke`.
- Sur une page ivoire, la courbe entre `--surface` et `--surface-sunken` est décorative (rapport des deux fonds proche de 1,1:1) : aucune information n'est portée par la courbe, c'est le texte qui structure. Le filet doré `--line` n'est qu'un décor et n'est jamais porteur de sens.

### 7.3 États

| État | Comportement |
|---|---|
| Normal | Ci-dessus. |
| Vide, erreur, chargement | Un état de page se traite par `EmptyState` / `ErrorState` **dans** la section ; la section elle-même ne change pas. |
| Survol, focus, actif, désactivé, ouvert | Sans objet : la section n'est pas interactive. |
| Apparition | `Reveal`, fondu seul sous mouvement réduit. |

### 7.4 Responsive

Une colonne à 375 px, grilles décidées par les pages. La courbe se réduit en hauteur (7.2) mais garde son tracé. Aucune largeur fixe ; le SVG occupe 100 % de la largeur sans débordement horizontal (`overflow-x: clip` sur la section).

### 7.5 Clavier

Aucune tabulation propre. Le titre porté par `labelledBy` est un `h2` (jamais un `h1` : un seul par page, celui de `PageHeader`).

---

## 8. Pied de page (`SiteFooter`), newsletter et badges des stores

### 8.1 Rôle

Informations légales, navigation de secours, applications mobiles et newsletter, en bas de chaque page.

### 8.2 Anatomie

```
<footer data-ambiance="nuit">  (--surface-sunken, courbe haute avec filet ondulé)
├─ bande « Une question ? » (facultative, voir D4) : texte + lien « Contactez-nous »
├─ colonne Marque : logo, description, badges des stores
├─ colonne Navigation  (<nav aria-label="Pied de page : navigation">)
├─ colonne Informations légales (<nav aria-label="Informations légales">)
├─ colonne Newsletter
└─ ligne basse : © année Sky Baggage Signature. Tous droits réservés.
```

Ordre du DOM = ordre visuel dans les trois mises en page : Marque, Navigation, Informations légales, Newsletter.

| Colonne | Contenu |
|---|---|
| Marque | Logo (`Brand`), description (`footer.brandText`), badges des stores (8.4). Titre `h2` visible « Applications mobiles » devant les badges (`footer.appsTitle`). |
| Navigation | `h2` « Navigation » ; les cinq entrées du menu (avec le même masquage de la revente), plus « Contact ». |
| Informations légales | `h2` « Informations légales » ; liens vers `Mentions légales`, `Conditions générales`, `Politique de confidentialité`, `Politique cookies` (routes `/[locale]/legal/…`), puis **« Gérer les cookies »**, qui est un `<button type="button">` stylé en lien (il ouvre le panneau, il ne navigue pas) et placé en dernier. |
| Newsletter | `h2` « Newsletter », phrase d'accroche, formulaire (8.3). |

Les liens et le bouton « Gérer les cookies » ont la même apparence : `--text-muted`, `text-sm`, soulignement au survol et au focus, hauteur 44 px à 375 px et 768 px (32 px à 1440 px). Survol : `--text`, souligné. Focus visible : anneau 1.4.

### 8.3 Newsletter

Utilise `Field` et la case à cocher (tâche 16 du lot 1). Pas de requête, pas de stockage : le formulaire est côté client (#26). Le message de succès dit la vérité sur l'absence de back-end.

```
<form noValidate>
  ┌ Adresse e-mail (label visible)          [champ type=email, autocomplete=email]
  │ message d'erreur ou aide                 (aria-describedby)
  ├ [ ] J'accepte de recevoir la newsletter… (case NON cochée par défaut)
  │ message d'erreur de la case              (aria-describedby)
  │ Lire la politique de confidentialité     (lien, hors du label)
  └ [S'abonner]   (bouton secondaire, 1.3)
</form>
```

Détails :

- Le libellé « Adresse e-mail » est **visible**, au-dessus du champ (la maquette le masquait). Champ : fond `--surface-raised`, bordure `--line-strong` (3,43:1 au pire sur `--surface-raised`, 4,31:1 sur le fond du pied de page), texte `--text`, texte indicatif `--text-placeholder` (5,09:1), hauteur 44 px.
- La case à cocher fait 24 px dans une cible de 44 px, bordure `--line-strong`, coche `--accent-strong` avec `--text-on-accent-strong`. Son libellé se lit entier, sur plusieurs lignes ; cliquer le libellé coche la case. Le lien « Lire la politique de confidentialité » est **hors** du libellé (un lien dans un libellé de case se déclenche par erreur) et référencé par `aria-describedby`.
- Validation à l'envoi (pas pendant la frappe). Un message à la fois par champ ; le premier champ invalide reçoit le focus ; `aria-invalid="true"`, `aria-describedby` vers le message. Pas de résumé d'erreurs (deux champs).
- Un message d'erreur combine icône, texte et couleur `--danger` (8,31:1 sur la zone du pied de page). La couleur n'est jamais seule.

| État | Comportement |
|---|---|
| Repos | Champ vide, case décochée, bouton actif (jamais désactivé d'avance : un bouton grisé n'explique rien). |
| Survol, focus visible, actif | Champ : bordure `--text-muted` au survol, anneau 1.4 au focus. Case : fond `--surface-hover` au survol. Bouton : tableau 1.3. |
| Erreur d'adresse | Message `newsletter.errorEmail` ou `newsletter.errorEmailEmpty`, focus sur le champ. |
| Erreur de consentement | Adresse valide, case décochée : message `newsletter.errorConsent` relié à la case, focus sur la case ; rien n'est enregistré. |
| Succès | Le formulaire est remplacé par un bloc `role="status"` : « Merci de votre intérêt. L'inscription n'est pas encore ouverte : votre adresse n'a pas été enregistrée. Aucune donnée n'a été conservée ni envoyée. » Le focus passe sur ce bloc (`tabindex="-1"`). Aucun écran de remerciement trompeur. |
| Chargement | Prévu pour la version avec back-end : le bouton garde son libellé, `aria-busy="true"`, indicateur, clic ignoré. Pas affiché aujourd'hui (aucun appel). |
| Hors ligne ou erreur serveur | Prévu pour la version avec back-end : message `role="alert"` « L'inscription a échoué. Réessayez plus tard. », saisie conservée. Pas affiché aujourd'hui. |
| Désactivé | Sans objet. |
| Vide | Sans objet. |

Question client Q6 : afficher ce formulaire tant que rien n'est enregistré, ou le masquer ? La spécification suit l'issue #26 (le montrer, en disant clairement qu'il n'enregistre rien). Si le client préfère le masquer, la colonne disparaît et le pied de page passe à trois colonnes.

Le texte de consentement est un texte de **traitement de données personnelles** : il passe en relecture par `security-engineer` et le conseil juridique (issue #26). Le texte français ci-dessous est une référence, pas une validation.

### 8.4 Badges des stores (`StoreBadges`)

Deux badges, Google Play et App Store, **désactivés** tant que les applications ne sont pas publiées (option de configuration à prévoir par #26 pour les activer avec une URL).

| Aspect | Spécification |
|---|---|
| Structure désactivée | `<a role="link" aria-disabled="true" tabindex="0">` sans `href`, contenu : icône SVG de la marque, légende vivante (« Disponible sur » / « Télécharger sur »), nom du store. La légende est du texte vivant, pas une image (règle « pas de texte dans une image »). Nom accessible : « Google Play, bientôt disponible ». |
| Apparence désactivée | Fond `--surface-raised`, bordure 1 px `--line`, rayon `--radius-md`, hauteur 48 px, largeur minimale 160 px ; contenu à 60 % d'opacité (les composants inactifs sont exemptés de contraste, WCAG 1.4.3). |
| Mention « Bientôt disponible » | **Hors** du badge atténué, sous chacun, en texte plein `--text-muted` `text-xs`/600 (8,94:1 sur le fond du pied de page), de sorte que la mention reste lisible (texte réel, soumis au contraste). |
| Survol | Aucun changement (pas de promesse d'action) ; curseur `not-allowed`. |
| Focus visible | Anneau 1.4 (le badge est atteignable au clavier, comme le demande l'issue #26, pour que le lecteur d'écran annonce « bientôt disponible »). |
| Activation (Entrée, clic) | Sans effet, pas de navigation, pas de message. |
| **Version activée** (URL configurée) | `<a href target="_blank" rel="noopener noreferrer">`, opacité 100 %, mention « Bientôt disponible » retirée, nom « Télécharger sur Google Play (nouvel onglet) ». Survol : bordure `--text-muted`. |
| Logos des stores | Fichiers SVG dans `public/` (ADR 0003, règle 13), pas de couleur en dur dans les composants. Les badges officiels, localisés et conformes aux règles de marque d'Apple et de Google, dépendent de la question Q11 : tant que la réponse manque, le composant utilise l'icône et le texte vivant décrits ici. |
| Mise en page | Deux badges de 160 px et un espace de 12 px font 332 px, plus que les 319 px utiles à 375 px : ils sont empilés à 375 px et côte à côte à partir de 768 px. |

### 8.5 Responsive

| Largeur | Mise en page |
|---|---|
| 375 px | Une colonne, dans l'ordre du DOM. Cibles de 44 px. Marges `--space-gutter` (16 px). Courbe haute de 40 px. |
| 768 px | Grille de 2 colonnes (Marque et Navigation ; Informations légales et Newsletter). |
| 1440 px | Grille de 4 colonnes `1,3fr 1fr 1fr 1,4fr` dans `--container-header`, ligne basse sur toute la largeur. |

Plus long en traduction : titres de colonne et liens passent à la ligne (jusqu'à 3 lignes à 375 px) ; aucune hauteur fixe ; « Politique de confidentialité » (PT : « Política de privacidade ») reste dans 1 à 2 lignes à 1440 px dans une colonne de 220 px.

### 8.6 Clavier et lecteur d'écran

Ordre : logo (si lien), badges (2), liens de navigation, liens légaux, « Gérer les cookies », champ, case, lien de confidentialité, « S'abonner ». Le pied de page est le repère `contentinfo`. L'année du copyright vient d'une constante de génération, pas d'un appel à la date pendant le rendu (à vérifier dans la documentation de Cache Components avant implémentation). Le texte « Maquette interactive · réservations et suivi simulés » est retiré (DoD : aucun texte de démonstration sur une fonction devenue réelle).

---

## 9. Bandeau de cookies (`CookieBanner`) et panneau de préférences

### 9.1 Rôle

Informer et recueillir le choix sans bloquer la navigation, puis permettre de le modifier à tout moment (issue #27). Cette spécification définit l'apparence et le comportement ; le cadre juridique (RGPD, ARTCI, CDP), la durée de conservation du choix et le texte exact relèvent de la revue de sécurité et du conseil juridique (question Q5).

### 9.2 Anatomie du bandeau

```
<section aria-labelledby="cookie-titre">  (région nommée, ambiance nuit, --surface-raised)
├─ <h2 id="cookie-titre"> Vos choix sur les cookies
├─ <p> texte (2 à 4 lignes) + lien « Lire la politique cookies »
└─ [Accepter] [Refuser] [Personnaliser]    trois boutons de même poids
```

- Pilule : rayon `--radius-lg` (comme la barre de navigation, voir D5), fond `--surface-raised` **opaque**, bordure 1 px `--line`, ombre `--elevation-lg`, z-index `--z-cookie`.
- **Non bloquant** : pas de voile (`--surface-overlay` n'est pas utilisé), pas d'`aria-modal`, pas de piège du focus, la page reste défilable et cliquable autour. Pas d'`role="dialog"` ni `alertdialog`.
- **Trois boutons de même poids** : même variante secondaire (1.3), même hauteur (44 px), même largeur (colonnes égales), même graisse, même couleur de bordure. Aucun n'est doré, rempli ou plus grand. Ordre : Accepter, Refuser, Personnaliser.
- Le lien « Lire la politique cookies » est un lien `--link` souligné vers `/[locale]/legal/…` (la route de la politique cookies).

### 9.3 Position et responsive

| Largeur | Position et taille |
|---|---|
| 375 px | Bas de l'écran, 12 px de chaque côté et 12 px du bas (plus `env(safe-area-inset-bottom)`), pleine largeur utile (351 px). Boutons **empilés**, 44 px chacun, séparés de 8 px (les trois libellés ne tiennent pas côte à côte à 319 px de largeur intérieure, en particulier « Personnalizar »). Hauteur maximale `calc(100dvh - 24px)`, défilement interne si besoin. Hauteur typique d'environ 330 px (près de la moitié d'un écran de 667 px) : le texte du bandeau est volontairement court (11). |
| 768 px | Bas gauche, 16 px des bords, largeur 28 rem (448 px). Boutons en trois colonnes égales. |
| 1440 px | Bas gauche, 24 px des bords, largeur 28 rem. Boutons en trois colonnes égales. |

Le bandeau publie sa hauteur dans `--cookie-banner-h` pour le `scroll-padding-bottom` (1.4) et, tant qu'il est présent, le contenu en bas de page reste accessible (marge inférieure de la page non nécessaire : le défilement permet de dépasser le bandeau).

### 9.4 États du bandeau

| État | Comportement |
|---|---|
| Premier affichage | Fixe, sans décalage de mise en page. Apparition : fondu et montée de `--motion-distance` en `--duration-base` ; mouvement réduit : apparition immédiate. Aucune annonce vocale automatique, aucun déplacement du focus. |
| Boutons | Repos, survol, focus visible, actif, désactivé : tableau 1.3. Les boutons ne sont jamais désactivés. |
| Après Accepter ou Refuser | Le bandeau disparaît, le choix est enregistré (valeur, date, version de la politique). Le focus (s'il était dans le bandeau) passe sur `<main>`. Une zone `role="status"` invisible annonce « Vos choix sont enregistrés. » |
| Échap dans le bandeau | **Sans effet** : une fermeture sans choix vaudrait un choix implicite. |
| Chargement | Le bandeau est rendu côté client uniquement après lecture du choix enregistré, pour ne pas clignoter chez un visiteur qui a déjà choisi ; aucun squelette. |
| Erreur de stockage (cookies bloqués) | Le choix ne peut pas être conservé : le bandeau se ferme pour la session et réapparaît à la visite suivante. Aucun message. |
| Version de politique modifiée | Le bandeau réapparaît (comportement de #27). |
| Hors ligne | Sans effet : tout est côté client. |
| Droits insuffisants, vide | Sans objet. |

### 9.5 Panneau de préférences (Personnaliser, Gérer les cookies)

- **Même carte**, le contenu du bandeau est remplacé par le panneau (pas de fenêtre superposée, pas de voile). Ouvert depuis « Gérer les cookies » du pied de page lorsque le bandeau n'est plus affiché, la carte se rouvre au même emplacement.
- À l'ouverture par une action de l'utilisateur, le focus passe sur le titre du panneau (`h2`, `tabindex="-1"`), annoncé comme région « Préférences de cookies ».
- Hauteur maximale : `calc(100dvh - 24px)`, défilement interne à 375 px.

Contenu, trois catégories, chacune avec titre, description et commutateur :

| Catégorie | État initial | Commutateur |
|---|---|---|
| Nécessaires | Toujours actifs | Verrouillé « Toujours actifs » : texte, pas de commutateur ; la description cite le cookie de langue (`NEXT_LOCALE`, 12 mois). |
| Mesure d'audience | Désactivée | `<input type="checkbox" role="switch">` |
| Marketing | Désactivé | `<input type="checkbox" role="switch">` |

Commutateur : piste 48 × 28 px dans une cible de 44 px de haut, bordure 2 px `--line-strong` (3,43:1 sur `--surface-raised`), bouton rond. Désactivé : piste vide, bouton `--line-strong`, texte « Désactivé » visible. Activé : piste `--accent-strong`, bouton `--surface-sunken` (7,06:1 contre la piste), texte « Activé » visible. L'état est porté par le **texte** et la position du bouton, pas par la couleur seule. Le texte de l'état est dans le libellé du commutateur.

Actions du panneau, trois boutons de même poids (1.3), empilés à 375 px : « Enregistrer mes choix », « Tout refuser », « Tout accepter ». Un lien-bouton « Retour » (depuis le bandeau) ou « Fermer » (depuis le pied de page, après un choix existant) ferme le panneau sans enregistrer.

| État du panneau | Comportement |
|---|---|
| Premier choix, Échap | Revient au bandeau (rien n'est enregistré), focus sur « Personnaliser ». |
| Choix existant (ouvert par « Gérer les cookies »), Échap | Ferme sans modifier, focus sur « Gérer les cookies ». |
| Enregistrer | Enregistre, ferme, focus sur « Gérer les cookies » si c'est lui qui a ouvert, sinon sur `<main>` ; annonce « Vos choix sont enregistrés. » |
| Cases | État initial = choix enregistré (ou tout désactivé hors nécessaires, à la première fois). |
| Chargement, erreur, vide, droits | Sans objet. |

### 9.6 Clavier et lecteur d'écran

- Région nommée par son titre (« Vos choix sur les cookies »), atteignable dans la liste des repères.
- Tabulations : lien d'évitement, puis Accepter, Refuser, Personnaliser, lien de politique (4 arrêts, avant l'en-tête).
- Le focus n'est jamais capturé de force à l'apparition. Pas de piège : Tab sort du bandeau vers l'en-tête.
- Sous 400 % de zoom (équivalent d'un écran de 320 px), le bandeau reste utilisable : défilement interne, aucune perte de contenu.

---

## 10. Contrastes mesurés

Mesures produites par `node docs/design/mesurer-contraste.js` (WCAG 2.x, luminance relative). Seuils : 4,5:1 pour le texte, 3:1 pour les limites et indicateurs de composants et le focus. Résultat : **155 couples prévus, 0 sous le seuil** (code de sortie 0). `node docs/design/mesurer-contraste.js --markdown` produit tous les tableaux.

Le script a été étendu pour cette tâche avec 35 couples composites (fond translucide posé sur un fond variable, forme dorée à 14 % sous du texte). Les autres couples, déjà dans `jetons.md`, sont repris ici pour les composants de structure.

### 10.1 Pilule d'en-tête (nuit, `--surface-nav` à 90 % sur le fond le plus clair, ivoire `#FCFAF7`, fond obtenu `#1E2C36`)

| Couple | Premier plan | Fond | Rapport | Seuil |
|---|---|---|---|---|
| Lien du menu, texte (`--text`) | `#F7F4EF` | `#1E2C36` | 13,05:1 | 4,5 |
| Pastille de langue, texte (`--text-muted`) | `#A9B6C2` | `#1E2C36` | 6,92:1 | 4,5 |
| Texte doré (`--accent-on-surface`) | `#C7A362` | `#1E2C36` | 6,03:1 | 4,5 |
| Texte indicatif (`--text-placeholder`) | `#8A9AA9` | `#1E2C36` | 4,96:1 | 4,5 |
| Bordure de Connexion et du bouton Menu (`--line-strong`) | `#6B7C8D` | `#1E2C36` | 3,34:1 | 3 |
| Soulignement de l'entrée active, barre de progression (`--accent-strong`) | `#C7A362` | `#1E2C36` | 6,03:1 | 3 |
| Anneau de focus (`--focus`) | `#C7A362` | `#1E2C36` | 6,03:1 | 3 |
| Texte courant, pilule défilée à 95 % | `#F7F4EF` | `#11202C` | 15,05:1 | 4,5 |
| Texte secondaire, pilule défilée à 95 % | `#A9B6C2` | `#11202C` | 7,99:1 | 4,5 |

Sur ivoire `#F7F4EF` (au lieu de `#FCFAF7`), le fond devient `#1D2B36` : mêmes couples, 13,15:1, 6,98:1, 6,08:1, 5,00:1, 3,36:1. Sur une page nuit (`#081F32`) ou une photo sombre, le fond est plus sombre et les rapports sont plus élevés. Sur une photo plus claire que `#FCFAF7`, le fond `--surface-nav` à 90 % reste la garantie : un flou d'arrière-plan s'y ajoute, mais le contraste ne dépend pas de lui.

### 10.2 Éléments posés sur une surface nuit (pied de page, bandeau, panneau)

| Couple | Fond | Rapport | Seuil |
|---|---|---|---|
| Texte `--text` `#F7F4EF` | pied de page `#051521` | 16,85:1 | 4,5 |
| | carte du bandeau `#0E2A42` | 13,40:1 | 4,5 |
| Texte secondaire `--text-muted` `#A9B6C2` | pied de page `#051521` | 8,94:1 | 4,5 |
| | carte du bandeau `#0E2A42` | 7,11:1 | 4,5 |
| | carte survolée `#16384F` | 5,93:1 | 4,5 |
| Titre de colonne, lien (`--accent-on-surface`, `--link`) `#C7A362` | pied de page `#051521` | 7,79:1 | 4,5 |
| | carte du bandeau `#0E2A42` | 6,19:1 | 4,5 |
| Lien survolé (`--link-hover`) `#E1CFA3` | pied de page `#051521` | 12,02:1 | 4,5 |
| Texte indicatif du champ (`--text-placeholder`) `#8A9AA9` | carte `#0E2A42` | 5,09:1 | 4,5 |
| Message d'erreur (`--danger`) `#F2A38F` | pied de page `#051521` | 9,17:1 | 4,5 |
| | carte du bandeau `#0E2A42` | 7,29:1 | 4,5 |
| Bordure de champ, case, commutateur, bouton secondaire (`--line-strong`) `#6B7C8D` | pied de page `#051521` | 4,31:1 | 3 |
| | carte du bandeau `#0E2A42` | 3,43:1 | 3 |
| Libellé sur indicateur d'état (`--text-on-accent-strong`) `#081F32` | pastille de langue courante, coche, piste activée `#C7A362` | 7,06:1 | 4,5 |
| Piste activée (`--accent-strong`) | carte `#0E2A42` | 6,19:1 | 3 |
| Anneau de focus (`--focus`) | pied de page `#051521` | 7,79:1 | 3 |
| | carte du bandeau `#0E2A42` | 6,19:1 | 3 |
| | carte survolée `#16384F` | 5,16:1 | 3 |

### 10.3 En-tête de page et fil d'Ariane (ambiances de la page)

| Couple | Ambiance | Fond | Rapport | Seuil |
|---|---|---|---|---|
| Titre `--text` | ivoire | `#F7F4EF` | 15,28:1 | 4,5 |
| | nuit | `#081F32` | 15,28:1 | 4,5 |
| Fil d'Ariane et introduction `--text-muted` | ivoire | `#F7F4EF` | 6,38:1 | 4,5 |
| | nuit | `#081F32` | 8,11:1 | 4,5 |
| Surtitre et accent de titre (`--accent-on-surface`) | ivoire (`#7F6228`) | `#F7F4EF` | 5,20:1 | 4,5 |
| | nuit (`#C7A362`) | `#081F32` | 7,06:1 | 4,5 |
| Texte `--text` sur forme dorée à 14 % | ivoire (fond obtenu `#F0E9DB`) | | 13,86:1 | 4,5 |
| | nuit (`#233139`) | | 12,14:1 | 4,5 |
| Texte secondaire sur forme dorée à 14 % | ivoire | `#F0E9DB` | 5,79:1 | 4,5 |
| | nuit | `#233139` | 6,44:1 | 4,5 |
| Surtitre et accent de titre sur forme dorée à 14 % | ivoire | `#F0E9DB` | 4,72:1 | 4,5 |
| | nuit | `#233139` | 5,61:1 | 4,5 |
| **Interdit** : surtitre doré sur forme à 14 % posée sur la zone en creux ivoire | ivoire | `#E9DFCE` | **4,33:1** | 4,5 |

Le plafond de 14 % est le résultat de cette mesure : à 14 %, le doré foncé `#7F6228` tient 4,72:1 sur la forme sur ivoire ; à 20 % ou plus, la marge disparaît.

### 10.4 Références de marque (rappel)

| Couple | Rapport |
|---|---|
| Doré `#C7A362` sur ivoire `#F7F4EF` (interdit en texte et en limite de composant) | 2,16:1 |
| Doré foncé `#7F6228` sur ivoire | 5,20:1 |
| Ivoire sur bleu nuit | 15,28:1 |
| Doré sur bleu nuit | 7,06:1 |

### 10.5 Non porteur de contraste

- Badges des stores désactivés : composants inactifs, exemptés ; la mention « Bientôt disponible » est du texte plein mesuré (`--text-muted` sur `#051521`, 8,94:1).
- Capsule du sélecteur de langue, courbes, filet ondulé, bordure de la pilule : décor (`--line`, `--line-soft`), jamais seule marque d'un contrôle.
- Logo : fourni par le client.

---

## 11. Clés de traduction et textes français de référence

Clés proposées pour `web/src/i18n/messages/<langue>.json` (ADR 0002 : le français est la référence, parité des clés vérifiée en CI). Les noms d'espaces de noms sont une proposition ; l'implémentation peut les ajuster tant que chaque chaîne ci-dessous existe en FR, EN, ES et PT. **Budget** = maximum français en caractères (espaces compris) multiplié par 1,3 pour les autres langues. Les traductions EN, ES et PT sont provisoires jusqu'à validation du client (question Q1).

### 11.1 Lien d'évitement, en-tête, langue

| Clé | Texte français | Budget (FR → ×1,3) |
|---|---|---|
| `a11y.skipToContent` | Aller au contenu principal | 26 → 34 |
| `header.home` | Sky Baggage Signature, accueil | 30 → 39 |
| `header.menu` | Menu | 4 → 8 |
| `header.navLabel` | Navigation principale | 21 → 28 |
| `nav.home` | Accueil | 7 → 10 |
| `nav.book` | Réserver | 8 → 11 |
| `nav.resale` | Revendre mes kilos | 18 → 24 |
| `nav.track` | Suivi | 5 → 7 |
| `nav.help` | Assistance | 10 → 13 |
| `account.login` | Connexion | 9 → 12 |
| `account.myAccount` | Mon compte | 10 → 13 |
| `lang.groupLabel` | Choisir la langue (libellé du groupe ; titre visible du panneau : « Langue ») | 17 → 22 |
| `lang.title` | Langue | 6 → 8 |
| `lang.fr`, `lang.en`, `lang.es`, `lang.pt` | Français, English, Español, Português (identiques dans les 4 langues) | — |

### 11.2 En-tête de page, fil d'Ariane, section

| Clé | Texte français |
|---|---|
| `breadcrumb.label` | Fil d'Ariane |
| `breadcrumb.home` | Accueil |
| `pageHeader.defaultEyebrow` | Sky Baggage Signature (nom propre, non traduit) |
| `pageHeader.<page>.title` | Titre avec balise `<accent>…</accent>` (exemple : « Suivez votre <accent>bagage.</accent> ») |
| `pageHeader.<page>.eyebrow`, `.intro` | Définis par chaque page |

Titre : 60 caractères au plus en français, 78 en portugais. Surtitre : 28 caractères au plus (une ligne à 375 px en capitales espacées) ; au-delà, passage à deux lignes, sans troncature.

### 11.3 Pied de page, newsletter, stores

| Clé | Texte français |
|---|---|
| `footer.brandText` | Des services premium de bagages aériens : des kilos en plus, la revente et le suivi de vos bagages, dans une seule expérience. (texte de la maquette, à valider) |
| `footer.navLabel` | Pied de page : navigation |
| `footer.navTitle` | Navigation |
| `footer.nav.contact` | Contact |
| `footer.legalLabel` | Informations légales |
| `footer.legalTitle` | Informations légales |
| `footer.legal.notice` | Mentions légales |
| `footer.legal.terms` | Conditions générales |
| `footer.legal.privacy` | Politique de confidentialité |
| `footer.legal.cookies` | Politique cookies |
| `footer.legal.manageCookies` | Gérer les cookies |
| `footer.appsTitle` | Applications mobiles |
| `footer.newsletterTitle` | Newsletter |
| `footer.copyright` | © {year} Sky Baggage Signature. Tous droits réservés. |
| `newsletter.intro` | Nouveautés, destinations et offres en avant-première. |
| `newsletter.emailLabel` | Adresse e-mail |
| `newsletter.emailPlaceholder` | nom@exemple.com |
| `newsletter.consent` | J'accepte de recevoir la newsletter de Sky Baggage Signature par e-mail. Je peux me désinscrire à tout moment. |
| `newsletter.privacyLink` | Lire la politique de confidentialité |
| `newsletter.submit` | S'abonner |
| `newsletter.errorEmailEmpty` | Saisissez votre adresse e-mail. |
| `newsletter.errorEmail` | Saisissez une adresse e-mail valide, par exemple nom@exemple.com. |
| `newsletter.errorConsent` | Cochez la case pour accepter de recevoir la newsletter. |
| `newsletter.successTitle` | Merci de votre intérêt. |
| `newsletter.successBody` | L'inscription n'est pas encore ouverte : votre adresse n'a pas été enregistrée. Aucune donnée n'a été conservée ni envoyée. |
| `newsletter.errorNetwork` (prévu, version avec back-end) | L'inscription a échoué. Réessayez plus tard. |
| `stores.comingSoon` | Bientôt disponible |
| `stores.googlePlay.caption` / `.name` | Disponible sur / Google Play |
| `stores.appStore.caption` / `.name` | Télécharger sur / App Store |
| `stores.disabledName` | {store}, bientôt disponible |
| `stores.enabledName` | {caption} {store} (nouvel onglet) |

### 11.4 Cookies

Les textes sont des références de design ; ils seront relus avec la tâche 20 (revue sécurité et juridique, question Q5).

| Clé | Texte français |
|---|---|
| `cookies.title` | Vos choix sur les cookies |
| `cookies.body` | Ce site utilise des cookies nécessaires à son fonctionnement, par exemple pour mémoriser votre langue. Avec votre accord, nous pourrons aussi mesurer l'audience et personnaliser nos contenus. |
| `cookies.policyLink` | Lire la politique cookies |
| `cookies.accept` | Accepter |
| `cookies.reject` | Refuser |
| `cookies.customize` | Personnaliser |
| `cookies.panel.title` | Préférences de cookies |
| `cookies.panel.intro` | Choisissez les catégories que vous autorisez. Vous pouvez modifier ce choix à tout moment avec « Gérer les cookies », en bas de page. |
| `cookies.necessary.title` | Nécessaires |
| `cookies.necessary.status` | Toujours actifs |
| `cookies.necessary.desc` | Indispensables au fonctionnement du site. Ils mémorisent par exemple votre langue (cookie NEXT_LOCALE, 12 mois). |
| `cookies.analytics.title` | Mesure d'audience |
| `cookies.analytics.desc` | Nous aide à comprendre comment le site est utilisé, de façon agrégée. Aucun outil de mesure n'est actif à ce jour. |
| `cookies.marketing.title` | Marketing |
| `cookies.marketing.desc` | Sert à personnaliser les contenus et les offres. Aucun service marketing n'est actif à ce jour. |
| `cookies.switchOn` / `cookies.switchOff` | Activé / Désactivé |
| `cookies.save` | Enregistrer mes choix |
| `cookies.rejectAll` | Tout refuser |
| `cookies.acceptAll` | Tout accepter |
| `cookies.back` / `cookies.close` | Retour / Fermer |
| `cookies.saved` | Vos choix sont enregistrés. |

Les mentions « Aucun outil … n'est actif à ce jour » doivent être retirées ou modifiées dès qu'un outil d'audience ou de marketing est branché.

---

## 12. Critères d'acceptation testables

Chaque ligne est vérifiable par un test automatisé (Playwright, axe-core, Vitest) ou par une mesure de rendu. Les largeurs 375, 768 et 1440 px s'appliquent à toutes les lignes visuelles ; langues FR, EN, ES, PT et chaîne d'essai à ×1,3 pour toutes les lignes de texte.

### 12.1 Pour #24 (en-tête) et #19 (sélecteur)

| Réf. | Critère |
|---|---|
| H1 | Le premier élément focusable de chaque page est le lien d'évitement ; son activation place le focus sur `main#contenu`. |
| H2 | À 1440 px, la suite de tabulations depuis le chargement est : lien d'évitement, logo, Accueil, Réserver, Revendre mes kilos, Suivi, Assistance, FR, EN, ES, PT, Connexion. Avec `NEXT_PUBLIC_FEATURE_RESALE=false`, « Revendre mes kilos » est absent du DOM et le reste est inchangé. |
| H3 | Sur la page Suivi, le lien Suivi porte `aria-current="page"` ; sur une sous-page d'Assistance (Contact), le lien Assistance porte `aria-current="true"` ; aucun autre lien n'est courant. Le marqueur visuel (soulignement) est présent dans les deux cas. |
| H4 | Aucun élément de l'en-tête n'a `aria-haspopup`, `role="menu"` ni `role="menuitem"`. |
| H5 | À 375 px, le menu est fermé au chargement ; le bouton « Menu » (nom accessible constant) a `aria-expanded="false"` et `aria-controls` ; les liens du panneau ne sont pas focusables. |
| H6 | À 375 px, après ouverture : tous les liens, les quatre pastilles et Connexion sont visibles et atteignables ; chaque cible mesure au moins 44 × 44 px. |
| H7 | Échap avec le focus dans le panneau ferme le menu et remet le focus sur le bouton Menu. Le panneau se ferme après une navigation, après un clic extérieur et quand le focus sort de l'en-tête. |
| H8 | À 1280 px et plus, le bouton Menu est masqué (`display: none`), la barre complète s'affiche sur une seule ligne sans retour à la ligne ni débordement, y compris avec les textes ×1,3. De 375 à 1279 px, le panneau est utilisé. |
| H9 | Les libellés et `aria-label` de l'en-tête sont tous issus des clés de la section 11 ; aucun texte français en dur, vérifié en changeant de langue. |
| H10 | `prefers-reduced-motion: reduce` : aucune transition de transform, de hauteur ou d'opacité mesurable sur la barre, la pilule, le panneau ; la barre de progression suit le défilement sans lissage. |
| H11 | Sur une page ivoire et sur une page nuit, la pilule garde `--surface-nav` et tous les contrastes du tableau 10.1 sont respectés (axe-core : aucune violation `color-contrast`). |
| H12 | Le titre du document est unique pour chaque route, dont Assistance (FAQ) et Contact. |
| H13 | Il n'y a qu'un `header`, qu'un `nav` « Navigation principale » dans l'en-tête, et jamais deux jeux de liens dans le DOM. |
| L1 | Le sélecteur est un `role="group"` nommé ; chaque pastille est un `<a>` avec `lang`, `hreflang` et le nom accessible « Français », « English », « Español », « Português ». Aucune image de drapeau. |
| L2 | La pastille de la langue courante a `aria-current="true"`, un fond plein et une graisse différente : visible en niveaux de gris. |
| L3 | La destination d'une pastille conserve le chemin, la requête et l'ancre de la page. |
| L4 | À 375 px, le sélecteur est visible une fois le menu ouvert (il n'est plus masqué), et ses quatre pastilles tiennent sur une ligne. |

### 12.2 Pour #25 (en-tête de page, section, fil d'Ariane)

| Réf. | Critère |
|---|---|
| P1 | Chaque page intérieure a un seul `h1`, le titre serif ; l'accent est un `<em>` en `--accent-on-surface` ; la forme dorée est `aria-hidden`. |
| P2 | Le fil d'Ariane est un `nav` nommé contenant une `ol` ; le dernier élément n'est pas un lien et porte `aria-current="page"` ; les liens sont soulignés au repos. |
| P3 | Avec un titre de 78 caractères à 375 px, le titre passe sur 4 lignes au plus, sans débordement horizontal ni troncature. |
| P4 | Le contraste du surtitre doré sur la forme est conforme (axe-core sur nuit et ivoire) ; un en-tête de page n'est jamais posé sur `--surface-sunken` ivoire. |
| P5 | La section n'expose aucun repère sans nom ; la courbe est `aria-hidden` ; aucun défilement horizontal de la page à 375 px. |
| P6 | Sous mouvement réduit, les apparitions sont un fondu de 150 ms sans déplacement. |

### 12.3 Pour #26 (pied de page)

| Réf. | Critère |
|---|---|
| F1 | Le pied de page est le seul `contentinfo`, avec deux `nav` nommés, dans l'ambiance nuit sur les pages nuit **et** ivoire. |
| F2 | Il contient les liens Mentions légales, Conditions générales, Politique de confidentialité, Politique cookies, et un **bouton** « Gérer les cookies » après eux. |
| F3 | Les badges des stores ont `aria-disabled="true"`, pas d'`href`, sont atteignables au clavier, et leur nom accessible contient « bientôt disponible » ; la mention visible n'est pas dans une image ; Entrée et clic n'ont aucun effet. |
| F4 | Adresse valide, case décochée : envoi refusé, message d'erreur relié à la case par `aria-describedby`, focus sur la case, aucune requête réseau, aucune écriture dans `localStorage` ni cookie. |
| F5 | Adresse invalide : `aria-invalid="true"` sur le champ, message relié, focus sur le champ. |
| F6 | Adresse valide et case cochée : un bloc `role="status"` indique qu'aucune adresse n'est enregistrée ; aucune requête, aucun stockage. |
| F7 | À 375 px et en 4 langues, le pied de page n'a aucun défilement horizontal et aucune troncature ; les liens mesurent au moins 44 px de haut. |
| F8 | La case à cocher est décochée au chargement ; le lien de confidentialité n'est pas dans le libellé. |
| F9 | Le texte « Maquette interactive … simulés » est absent. |

### 12.4 Pour #27 (bandeau de cookies)

| Réf. | Critère |
|---|---|
| C1 | Première visite : la région « Vos choix sur les cookies » existe, est fixe en bas à gauche à 768 et 1440 px et en bas pleine largeur à 375 px, sans voile ; la page reste défilable et ses liens cliquables. |
| C2 | Les trois boutons ont la même largeur, la même hauteur (au moins 44 px), les mêmes styles de bordure, de fond et de graisse (comparaison des styles calculés). |
| C3 | À l'apparition, `document.activeElement` ne change pas ; Échap ne retire pas le bandeau. |
| C4 | Le bandeau est avant l'en-tête dans le DOM : lien d'évitement, puis 4 arrêts (Accepter, Refuser, Personnaliser, politique) avant le logo. |
| C5 | « Personnaliser » affiche trois catégories ; Nécessaires est « Toujours actifs » et cite `NEXT_LOCALE` ; Mesure d'audience et Marketing sont désactivés ; l'état de chaque commutateur est aussi écrit en texte. |
| C6 | Dans le panneau, Échap revient au bandeau (premier choix) ou ferme le panneau (choix existant) sans rien enregistrer, et le focus est restitué comme décrit en 9.5. |
| C7 | Après un choix, le focus ne tombe pas sur `body` ; un message `role="status"` annonce l'enregistrement. |
| C8 | Aucun des états du bandeau n'utilise une valeur de durée numérique : sous mouvement réduit, l'apparition est immédiate. |
| C9 | À 375 px, avec le portugais et 400 % de zoom, aucune action n'est masquée : défilement interne du bandeau. |
| C10 | axe-core : aucune violation sur le bandeau et sur le panneau, en nuit et en ivoire. |

---

## 13. Écarts avec la maquette, décisions à valider, questions client

### 13.1 Écarts avec la maquette de référence

| # | Élément | Maquette | Spécification | Raison |
|---|---|---|---|---|
| E1 | Menu | Deux menus déroulants (Voyageurs, Entreprise) et Aide | Cinq liens du cahier des charges | Cahier des charges, section « Menu » ; supprime `aria-haspopup`. |
| E2 | Bouton de l'en-tête | « Réserver mes kilos », doré | Connexion, secondaire | Un seul appel à l'action principal par page (#2). |
| E3 | Langue | Bouton avec drapeau et menu, français seul | Quatre pastilles sans drapeau | #2 et #19. |
| E4 | Mobile | Menu mobile sans sélecteur, seuil 1040 px | Panneau avec sélecteur, seuil 1280 px | Constat « masqué à 375 px » ; texte ×1,3. |
| E5 | Barre de progression | Haut de la fenêtre, dégradé doré | Bord haut intérieur de la pilule, aplat `--accent-strong` | Sur page ivoire, le doré contre l'ivoire ferait 2,16:1. |
| E6 | Pilule | Verre à 55 % puis 85 %, bordure blanche | Fond `--surface-nav` à 90 % puis 95 %, bordure `--line` | Garantit le contraste sur tout fond. |
| E7 | Liens du pied de page | Boutons | Vrais liens | Navigation par URL (#2). |
| E8 | Pied de page | Bande « Une question ? Parlons de votre voyage », colonnes À propos, Navigation, Liens utiles, newsletter, ligne « Maquette interactive … » | Colonnes Marque, Navigation, Informations légales, Newsletter ; mention de maquette retirée ; bande facultative (D4) ; mention « France · Côte d'Ivoire · International » retirée (elle n'est pas dans le cahier des charges) | #26, DoD. |
| E9 | Newsletter | Champ masqué par un libellé invisible, pas de consentement | Libellé visible, case de consentement, message véridique | #26. |
| E10 | Badges | Cartes statiques sans mention | Désactivés avec « Bientôt disponible » | #26. |
| E11 | En-tête de page | Surtitre gris, titre sans accent, fond lumineux diffus | Surtitre doré, accent doré italique, forme à points en coin, fil d'Ariane | Direction design de #2. |
| E12 | Tailles | Navigation 15 px, corps 14 à 15 px | Navigation 14 px (`text-sm`), panneau 16 px | Échelle des jetons. |
| E13 | Pilule d'en-tête sur page ivoire | N'existe pas (site tout nuit) | Reste bleu nuit | D1. |

### 13.2 Décisions de design à valider par le client

- **D1.** En-tête, pied de page et bandeau restent bleu nuit sur les pages ivoire (section 1.1). Nouveauté visible pour le client.
- **D2.** « Réserver mes kilos » retiré de l'en-tête, remplacé par Connexion en bouton secondaire.
- **D3.** Barre de progression déplacée à l'intérieur de la pilule.
- **D4.** La bande « Une question ? Parlons de votre voyage » du pied de page est conservée comme **bande de texte avec un lien « Contactez-nous »** (pas un bouton), ou retirée. Recommandation : la conserver en lien, car c'est un élément de la marque ; décision au client.
- **D5.** « Pilule » désigne le rayon `--radius-lg` (16 px) de la barre actuelle, repris par le bandeau. Une vraie pilule à bords complètement arrondis ne convient pas à un bloc de texte de plusieurs lignes.
- **D6.** Doré foncé `#7F6228` pour le texte doré sur ivoire (déjà dans la liste de `jetons.md`) : visible ici dans le surtitre, l'accent des titres et les liens des pages ivoire.

### 13.3 Questions pour le client

- **Q1** (traductions) : EN, ES et PT de ce document sont à fournir ou valider, notamment le texte du bandeau de cookies, du consentement et de la newsletter.
- **Q5** (cookies) : outils d'audience ou marketing prévus, durée de conservation du choix, cadre juridique (RGPD, ARTCI, CDP). Les descriptions des catégories disent aujourd'hui qu'aucun outil n'est actif.
- **Q6** (newsletter) : afficher le formulaire tant qu'aucune inscription n'est enregistrée, ou le masquer.
- **Q10** (revente) : visibilité de « Revendre mes kilos » au lancement.
- **Q11** (stores) : badges officiels, langues, règles de marque. En attendant : icône plus texte vivant.
- **Nouvelle question.** Le client souhaite-t-il conserver, dans l'en-tête, un accès rapide à « Réserver » plus visible que les autres liens ? Sans cela, « Réserver » est un lien du menu, comme les quatre autres, et l'appel à l'action est celui de la page.

### 13.4 Points ouverts, non tranchés ici

- Mesure réelle du seuil de 1280 px en portugais (estimation arithmétique seulement, 4.7).
- Mécanisme de stockage du choix de cookies, durée et version de politique : choix technique et juridique de #27 et de la revue de sécurité.
- Pictogrammes (compte, menu) et logo définitif : dossier d'identité visuelle du client (Q8).
- Intégration du bouton secondaire avec la spécification du composant Bouton (tâche 8) : à aligner si elle diffère du tableau 1.3.
- Validation par `qa-engineer` et `code-reviewer` : non faite (spécification, pas de code).
