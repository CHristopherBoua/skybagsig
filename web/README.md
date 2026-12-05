# Sky Baggage Signature

Maquette interactive d'un service premium de bagages aériens : achat de kilos supplémentaires, revente de franchises et suivi des bagages.

> **Démonstration uniquement.** Aucune compagnie aérienne n'est reliée, aucun paiement n'est effectué, aucun message n'est envoyé. Les tarifs, réservations et étapes de suivi sont simulés.

## Démarrage

Prérequis : Node.js 22.22.2 ou plus (22.x), ou 24.15 ou plus (`engines` de `package.json`, `.nvmrc` à la racine du dépôt) : Vitest 5, jsdom 31 et axe-core l'exigent. Sous Windows, lancer les commandes depuis un chemin dont la lettre de lecteur est en majuscule (`C:\...`) : depuis `c:\...` (Git Bash, certains terminaux d'éditeur), Vitest échoue avec « Vitest failed to find the current suite » sans exécuter aucun test. `nvm use` choisit automatiquement cette version, y compris depuis `web/`. Avec fnm, lancer `fnm use` depuis la racine du dépôt : il ne cherche pas le `.nvmrc` dans les dossiers parents.

```bash
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

| Commande                | Rôle                                                              |
| ----------------------- | ----------------------------------------------------------------- |
| `npm run dev`           | Serveur de développement (Turbopack)                              |
| `npm run build`         | Build de production                                               |
| `npm run start`         | Sert le build de production                                       |
| `npm run lint`          | ESLint                                                            |
| `npm test`              | Tests unitaires et de composants (Vitest), une exécution          |
| `npm run test:watch`    | Vitest en mode surveillance                                       |
| `npm run test:coverage` | Tests unitaires avec rapport de couverture (v8) dans `coverage/`  |
| `npm run test:e2e`      | Tests E2E et accessibilité (Playwright + axe-core)                |

## Tests

### Unitaires et composants

Vitest, Testing Library (React 19) et jsdom. Les fichiers `*.test.ts(x)` se placent à côté du code (`src/`) ou dans `tests/unit/`. Configuration : `vitest.config.mts`, initialisation : `tests/setup.ts`.

### E2E, captures et accessibilité

Playwright lance lui-même le build de production (`npm run build && npm run start`) sur le port **3103** par défaut (`playwright.config.ts`, `webServer`). Trois projets : `mobile-375`, `tablet-768`, `desktop-1440`. Les tests sont dans `tests/e2e/`.

| Variable            | Rôle                                                                                                                                              |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `E2E_PORT`          | Port du serveur de test (défaut `3103`). À changer si plusieurs worktrees lancent les tests en même temps : `E2E_PORT=3141 npm run test:e2e`.     |
| `E2E_REUSE_SERVER`  | `1` pour réutiliser un serveur déjà lancé sur ce port, sinon Playwright en démarre un neuf. Jamais pris en compte en CI. À éviter : le serveur existant peut servir un autre code que celui du worktree. Si le port est déjà pris, Playwright s'arrête et suggère `reuseExistingServer: true` : ne modifiez pas la config, changez `E2E_PORT` ou définissez `E2E_REUSE_SERVER=1`. |

Première installation, une seule fois, pour télécharger le navigateur (sous Linux, ajouter `--with-deps`) :

```bash
npx playwright install chromium
```

`tests/e2e/accueil.spec.ts` vérifie, à chaque largeur : le titre de la page, l'absence de violation axe-core (WCAG 2 A et AA) et une capture pleine page de l'accueil, avec une tolérance stricte (`threshold: 0.02`, `maxDiffPixelRatio: 0.001`) pour qu'un changement de couleur modéré soit détecté. Les captures de référence sont versionnées dans `tests/e2e/__screenshots__/` ; elles servent de contrôle de non-régression visuelle. Pour les régénérer après un changement d'affichage voulu :

```bash
npx playwright test --update-snapshots
```

Les rapports (`playwright-report/`, `test-results/`, `coverage/`) ne sont pas versionnés.

**Captures par plateforme.** Le nom d'une capture contient la plateforme (`accueil-desktop-1440-win32.png`, `-linux.png`, `-darwin.png`). Chaque plateforme a ses références, car le rendu des polices diffère. Seules les références Windows existent ; une plateforme sans références fait échouer le test de capture. C'est pourquoi la CI lance les E2E sur `windows-latest` (voir la section Intégration continue).

**Ce que les captures couvrent.** Elles sont prises avec `reducedMotion: "reduce"` (rendu « animations réduites »), animations CSS figées et apparitions Motion forcées à leur état final. Conséquences : le carrousel de la bannière reste sur la première diapositive et le bandeau de destinations est figé ; la photo de « L'expérience Signature » apparaît comme un bloc vide. Le carrousel, cette photo et le rendu animé ne sont donc **pas couverts** par la non-régression visuelle.

**Poids.** Les trois captures pleine page pèsent environ 8 Mo (PNG sans perte, 1440, 768 et 375 px de large pour 6 000 à 10 000 px de haut). Une recompression sans perte ne gagne que 7 % ; réduire davantage obligerait à perdre de la fidélité (palette, hauteur limitée). Chaque régénération ajoute donc ce poids à l'historique Git. Git LFS est une option, à décider par `tech-lead` (hors de cette PR).

**Violations axe connues.** `tests/e2e/accueil.spec.ts` peut tolérer temporairement des violations (`VIOLATIONS_CONNUES`, au besoin limitées à une largeur), chacune avec son issue de suivi. La liste est vide depuis la correction de #32 : toute violation fait échouer le test. Une violation tolérée qui n'apparaît plus fait aussi échouer le test : il faut alors retirer l'entrée.

### Couverture

`npm run test:coverage` produit le rapport v8 et applique des seuils (`vitest.config.mts`). La Definition of Done demande 70 % sur le code nouveau ou modifié ; la base actuelle n'est qu'à environ 3 % de `src/`, donc un seuil global de 70 % ferait échouer toute la suite. La règle retenue :

- **Seuils par fichier, sur les fichiers testés** : un composant qui a un test garde au moins son niveau de couverture actuel (cliquet) ; la valeur ne doit que monter.
- **Plancher global bas** (cliquet sur l'état actuel) : empêche que la couverture globale recule.
- **Tout fichier nouveau ou modifié** doit être ajouté à `coverage.thresholds` avec au moins 70 %, et les valeurs des fichiers existants relevées dès qu'elles progressent. La CI applique ces seuils (`npm run test:coverage`) mais ne contrôle pas automatiquement le diff : l'ajout des fichiers modifiés à `coverage.thresholds` reste vérifié en revue.

## Intégration continue

Le workflow `.github/workflows/web.yml` s'exécute sur chaque PR et sur chaque push vers `main` qui touche `web/`, `.nvmrc` ou le workflow lui-même. Un job par contrôle, tous indépendants, sans secret, avec `permissions: contents: read`. Node vient de `.nvmrc` (22.22.2), l'installation se fait par `npm ci --ignore-scripts` (aucun paquet du verrou n'a de script d'installation hors `fsevents`, optionnel sur macOS), les actions sont épinglées par SHA de commit.

| Job                       | Commande                                                          |
| ------------------------- | ----------------------------------------------------------------- |
| Audit npm                 | `npm audit --audit-level=high` puis `npm audit signatures`        |
| Lint                      | `npm run lint`, puis `i18n:check` et `check:colors` s'ils existent |
| Types                     | `npx tsc --noEmit`                                                |
| Tests unitaires           | `npm run test:coverage` (seuils de `vitest.config.mts`)           |
| Build                     | `npm run build`                                                   |
| E2E et accessibilité      | `npm run test:e2e` sur `windows-latest` (Playwright, axe-core)    |
| Scan de secrets           | gitleaks (binaire épinglé et vérifié par SHA-256), tout l'historique |

Choix et pièges :

- **E2E sur Windows.** Les captures de référence n'existent que pour `win32`. Plutôt que de les régénérer en CI (`--update-snapshots` ferait passer n'importe quel rendu) ou de produire des références Linux non relues, la CI lance les E2E sur le runner Windows, qui compare aux références déjà versionnées et validées. Inconvénient : minutes Windows facturées plus cher sur un dépôt privé. Si le rendu du runner diffère de celui des postes de développement, le test de capture échoue : il faut alors régénérer les références, relues, sur ce rendu. Une migration vers Linux demandera de générer et de relire des références `-linux.png` dans une PR dédiée (par exemple dans l'image officielle Playwright).
- **`E2E_REUSE_SERVER` ignoré en CI.** `playwright.config.ts` n'honore `reuseExistingServer` que si `CI` est absent ; GitHub définit `CI=true`. `forbidOnly` est aussi actif.
- **Lint.** La CI exige un lint propre et n'a aucune dérogation. Le job Lint échoue tant que les problèmes de `src/app/page.tsx` ne sont pas corrigés (issue #12) : fusionner #12 avant cette PR, ou accepter un job rouge jusque-là.
- **Filtre de chemins.** Une PR qui ne touche pas `web/` ne lance pas le workflow. Si les jobs deviennent des vérifications requises (protection de branche), une PR sans changement dans `web/` restera « en attente » : prévoir alors un job de synthèse sans filtre de chemins.
- **Protection de branche recommandée sur `main`** (réglage à faire par le propriétaire du dépôt) : PR obligatoire, vérifications requises (Audit npm, Lint, Types, Tests unitaires et couverture, Build, E2E et accessibilité, Scan de secrets), branche à jour avant fusion, interdiction du push direct.
- **Dependabot** (`.github/dependabot.yml`) : `npm` dans `web/` et `github-actions`, chaque semaine, avec un délai de 7 jours après publication d'une version.

## Métadonnées et partage

- Icônes et image de partage via les conventions de fichiers Next dans `src/app/` : `icon.png` (favicon, pictogramme du logo), `apple-icon.png` (écran d'accueil iOS), `opengraph-image.jpg` (aperçu WhatsApp, Facebook, LinkedIn, X ; 1200×630, tiré de `public/logo.jpeg`).
- En production, définir `NEXT_PUBLIC_SITE_URL` (ex. `https://www.mon-domaine.com`) : sinon l'URL de l'image de partage pointe vers `http://localhost:3000` et les aperçus ne s'affichent pas.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) + React 19 + TypeScript
- Tailwind CSS 4 (importé) et CSS maison dans `src/app/globals.css`
- [Motion](https://motion.dev) (Framer Motion) pour les animations
- [react-select](https://react-select.com) et [react-day-picker](https://daypicker.dev) pour les listes déroulantes et le calendrier
- Polices via `next/font` : Cormorant Garamond (titres) et Manrope (texte)

## Le site

L'application tient sur une seule page (`src/app/page.tsx`) : le site vitrine, dont la vue active dépend de `state.siteTab` (accueil, bagages en plus, revente, suivi, partenaires, à propos, aide, contact, comment ça marche).

L'état (onglet actif, recherche, sélection, étape de suivi) est conservé dans `sessionStorage` sous la clé `sky-baggage-signature-demo-2`.

Les anciens aperçus de l'application mobile et de l'espace agent ne font plus partie du site. Ils sont archivés dans [`../archive/maquette-preview-02/`](../archive/maquette-preview-02/README.md), et la maquette complète reste consultable via l'étiquette Git `maquette-preview-02`.

## Structure

```
public/
  couverture.jpeg      Logo horizontal d'origine
  brand-logo.jpg       Logo recadré utilisé dans l'interface (issu de couverture.jpeg)
  logo.jpeg            Affiche illustrée (page « À propos »)
  image1.jpg           Bannière slide 1 : avion au-dessus des nuages
  image3.jpg           Bannière slide 2 : valises dans un salon d'aéroport
  image2.jpg           Bannière slide 3 : bagage sur tapis, trajet de suivi
src/
  app/
    layout.tsx         Polices, métadonnées
    page.tsx           Vues du site et état de la démo
    globals.css        Styles (le thème du site est limité à #siteRoot)
  components/
    Brand.tsx          Logo
    SiteHeader.tsx     Navbar flottante : menus déroulants, langue, CTA, menu mobile, barre de progression
    HeroCarousel.tsx   Bannière plein écran en carousel (3 slides, parallaxe scroll + souris)
    SignatureShowcase.tsx  Section « L'expérience Signature » : photo + bloc doré + chiffre clé, 3 avantages, signature animée
    ServiceShowcase.tsx    « Nos services » : bandeau doré + 3 cartes photo qui le chevauchent (icône, bouton biseauté)
    FaqStats.tsx       FAQ en accordéon + photo + bandeau doré de 4 chiffres ; exporte FAQS (aussi utilisé par la page Aide)
    AppPromo.tsx       Section « Application mobile » : 4 atouts numérotés, badges stores, téléphone avec l'écran d'accueil de l'app
    StoreBadges.tsx    Badges Google Play / App Store (section app + footer), sans lien pour l'instant
    Newsletter.tsx     Formulaire newsletter du footer : validation e-mail côté client, aucun envoi (pas de backend)
    Select.tsx         Liste déroulante (react-select), thème clair ou sombre doré (site), groupes d'options
    DatePicker.tsx     Sélecteur de date (react-day-picker, français, jours passés désactivés), valeur au format yyyy-MM-dd
    Reveal.tsx         Reveal (apparition au scroll) et CountUp (compteur animé)
    QRCode.tsx         QR code de démonstration
```

## Design du site

Direction : luxe sombre, bleu nuit et or.

- **Couleurs** : variables CSS déclarées sur `#siteRoot` (`--ink`, `--navy`, `--text`, `--text-dim`, `--gold-light`…). Le thème est limité à `#siteRoot`.
- **Animations** :
  - transition entre les pages (`AnimatePresence`) ;
  - apparition des sections au scroll ;
  - parallaxe de la bannière ;
  - barre de progression du scroll ;
  - compteurs, marquee des destinations, timeline de suivi animée.
- **Accessibilité** : `MotionConfig reducedMotion="user"` et `prefers-reduced-motion` coupent les animations ; les menus et le carousel se pilotent au clavier (Échap, flèches) avec un focus visible.

### Bannière

Mise en page « split » : texte sur fond bleu nuit à gauche, photo de la slide à droite (coin bas-gauche très arrondi), formes organiques dorées (haut-gauche avec trame de points, bas-droite) et grille de points. Les photos défilent en fondu avec un zoom lent ; le texte de chaque slide apparaît en cascade.

| Slide | Image        | Cadrage (`focus`) |
| ----- | ------------ | ----------------- |
| 1     | `image1.jpg` | `95% center`      |
| 2     | `image3.jpg` | `92% center`      |
| 3     | `image2.jpg` | `94% center`      |

`focus` (dans `SLIDES`, `HeroCarousel.tsx`) est la `background-position` qui garde le sujet visible dans le panneau photo. Sous 900px, la photo passe au-dessus du texte.

## Limites connues

- La langue anglaise est affichée comme « Bientôt disponible » : aucune traduction n'existe.
- `npm run lint` remonte des erreurs préexistantes dans `src/app/page.tsx` (apostrophes non échappées dans le JSX, `setState` dans un `useEffect` d'hydratation), corrigées par l'issue #12 ; la CI reste rouge sur le lint tant qu'elle n'est pas fusionnée.
- Seules les captures de référence Windows (`-win32`) existent ; Linux et macOS devront générer les leurs, et la CI exécute les E2E sur Windows pour cette raison.
