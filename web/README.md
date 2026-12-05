# Sky Baggage Signature

Maquette interactive d'un service premium de bagages aériens : achat de kilos supplémentaires, revente de franchises et suivi des bagages.

> **Démonstration uniquement.** Aucune compagnie aérienne n'est reliée, aucun paiement n'est effectué, aucun message n'est envoyé. Les tarifs, réservations et étapes de suivi sont simulés.

## Démarrage

Prérequis : Node.js 20+.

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

Playwright lance lui-même le build de production (`npm run build && npm run start`) sur le port **3103** (`playwright.config.ts`, `webServer`) ; un serveur déjà présent sur ce port est réutilisé hors CI. Trois projets : `mobile-375`, `tablet-768`, `desktop-1440`. Les tests sont dans `tests/e2e/`.

Première installation, une seule fois, pour télécharger le navigateur (sous Linux, ajouter `--with-deps`) :

```bash
npx playwright install chromium
```

`tests/e2e/accueil.spec.ts` vérifie, à chaque largeur : le titre de la page, l'absence de violation axe-core (WCAG 2 A et AA) et une capture pleine page de l'accueil. Les captures de référence sont versionnées dans `tests/e2e/__screenshots__/` ; elles servent de contrôle de non-régression visuelle. Pour les régénérer après un changement d'affichage voulu :

```bash
npx playwright test --update-snapshots
```

Les rapports (`playwright-report/`, `test-results/`, `coverage/`) ne sont pas versionnés. Les captures dépendent du rendu du navigateur : les régénérer sur la même plateforme que celle qui les compare (la CI devra en tenir compte).

## Métadonnées et partage

- Icônes et image de partage via les conventions de fichiers Next dans `src/app/` : `icon.png` (favicon, pictogramme du logo), `apple-icon.png` (écran d'accueil iOS), `opengraph-image.jpg` (aperçu WhatsApp, Facebook, LinkedIn, X ; 1200×630, tiré de `public/logo.jpeg`).
- En production, définir `NEXT_PUBLIC_SITE_URL` (ex. `https://www.mon-domaine.com`) : sinon l'URL de l'image de partage pointe vers `http://localhost:3000` et les aperçus ne s'affichent pas.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) + React 19 + TypeScript
- Tailwind CSS 4 (importé) et CSS maison dans `src/app/globals.css`
- [Motion](https://motion.dev) (Framer Motion) pour les animations
- [react-select](https://react-select.com) et [react-day-picker](https://daypicker.dev) pour les listes déroulantes et le calendrier
- Polices via `next/font` : Cormorant Garamond (titres) et Manrope (texte)

## Les trois modes

L'application tient sur une seule page (`src/app/page.tsx`) et bascule entre trois vues selon `state.mode` :

| Mode    | Contenu                                                                                |
| ------- | -------------------------------------------------------------------------------------- |
| `site`  | Site vitrine : accueil, bagages en plus, revente, suivi, partenaires, à propos, aide   |
| `app`   | Aperçu de l'application mobile voyageur                                                |
| `agent` | Espace agent (scan et mise à jour du suivi)                                            |

L'état (onglet actif, recherche, sélection, étape de suivi) est conservé dans `sessionStorage` sous la clé `sky-baggage-signature-demo-2`.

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
    page.tsx           Vues site / app / agent et état de la démo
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
    Select.tsx         Liste déroulante (react-select), thème clair (app/agent) ou sombre doré (site), groupes d'options
    DatePicker.tsx     Sélecteur de date (react-day-picker, français, jours passés désactivés), valeur au format yyyy-MM-dd
    Reveal.tsx         Reveal (apparition au scroll) et CountUp (compteur animé)
    PreviewBar.tsx     Sélecteur de mode (actuellement non affiché)
    QRCode.tsx         QR code de démonstration
```

## Design du site

Direction : luxe sombre, bleu nuit et or.

- **Couleurs** : variables CSS déclarées sur `#siteRoot` (`--ink`, `--navy`, `--text`, `--text-dim`, `--gold-light`…). Le thème est limité à `#siteRoot` pour ne pas modifier les modes `app` et `agent`, qui partagent certaines classes (`.btn`, `.field`, `.tag`…).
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
- `npm run lint` remonte des erreurs préexistantes dans `src/app/page.tsx` (apostrophes non échappées dans le JSX, `setState` dans un `useEffect` d'hydratation).
- Les captures de référence ne sont validées que sur la plateforme où elles ont été générées (Windows, Chromium) ; voir la section Tests.
