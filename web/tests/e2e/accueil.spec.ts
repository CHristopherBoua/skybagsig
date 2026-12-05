import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const TITRE = "Sky Baggage Signature — Premium Baggage Experience";

/**
 * Rend visible tout le contenu sans dépendre du défilement : les sections de l'accueil apparaissent
 * via Motion (opacité 0 en style inline tant qu'elles n'ont pas été vues). On force leur état final
 * et on fige les animations CSS infinies (défilement des destinations) pour une capture déterministe.
 */
async function figerPourCapture(page: Page) {
  // Charge les images différées (lazy) hors écran avant la capture pleine page.
  await page.evaluate(async () => {
    const imgs = Array.from(document.images);
    imgs.forEach((img) => (img.loading = "eager"));
    await Promise.all(imgs.map((img) => img.decode().catch(() => undefined)));
  });
  await page.addStyleTag({
    content: `
      [style*="opacity: 0"] { opacity: 1 !important; transform: none !important; }
      *, *::before, *::after { animation: none !important; transition: none !important; }
    `,
  });
}

/**
 * Violations axe déjà présentes avant l'outillage, suivies dans l'issue #32.
 * `projets` limite l'entrée aux largeurs concernées ; absent = toutes les largeurs.
 * Toute autre violation fait échouer le test, et une entrée qui n'apparaît plus aussi :
 * dans ce cas, la retirer de la liste (voir #32).
 */
const VIOLATIONS_CONNUES: { cle: string; projets?: string[] }[] = [
  { cle: "aria-prohibited-attr|.marquee" },
  { cle: "label-content-name-mismatch|.lang", projets: ["desktop-1440"] },
];

test.describe("Accueil", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(TITRE);
    // L'accueil est rendu côté client après hydratation : attendre le pied de page.
    await expect(page.getByLabel("Adresse e-mail")).toBeAttached({ timeout: 20_000 });
    await page.evaluate(() => document.fonts.ready);
  });

  test("affiche le titre de la page", async ({ page }) => {
    await expect(page).toHaveTitle(TITRE);
    await expect(page.locator("#siteRoot")).toBeVisible();
  });

  test("n'a aucune nouvelle violation d'accessibilité axe (WCAG A et AA ; connues : #32)", async ({ page }, testInfo) => {
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    const trouvees = violations.flatMap((v) =>
      v.nodes.map((n) => ({ cle: `${v.id}|${n.target.join(" ")}`, impact: v.impact, aide: v.helpUrl })),
    );
    const attendues = VIOLATIONS_CONNUES.filter((c) => !c.projets || c.projets.includes(testInfo.project.name)).map(
      (c) => c.cle,
    );
    const nouvelles = trouvees.filter((t) => !attendues.includes(t.cle));
    expect(nouvelles, JSON.stringify(nouvelles, null, 2)).toEqual([]);
    const disparues = attendues.filter((cle) => !trouvees.some((t) => t.cle === cle));
    expect(
      disparues,
      `Violation(s) connue(s) disparue(s) : retirer l'entrée de VIOLATIONS_CONNUES (voir #32).`,
    ).toEqual([]);
  });

  // Référence de non-régression visuelle pour les tâches #11 (palette) et #16 (routage).
  test("correspond à la capture de référence", async ({ page }) => {
    await figerPourCapture(page);
    await expect(page).toHaveScreenshot("accueil.png", {
      fullPage: true,
      // Les animations sont figées par figerPourCapture ; "disabled" annulerait les apparitions Motion.
      animations: "allow",
      timeout: 30_000,
    });
  });
});
