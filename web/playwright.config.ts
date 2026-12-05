import { defineConfig } from "@playwright/test";

// Port propre aux tests E2E ; E2E_PORT permet d'en changer (plusieurs worktrees en parallèle).
const PORT = Number(process.env.E2E_PORT ?? 3103);

export default defineConfig({
  testDir: "./tests/e2e",
  outputDir: "./test-results",
  snapshotPathTemplate: "{testDir}/__screenshots__/{testFilePath}/{arg}-{projectName}-{platform}{ext}",
  reporter: [["list"], ["html", { open: "never", outputFolder: "playwright-report" }]],
  timeout: 60_000,
  fullyParallel: false,
  workers: 1, // captures pleine page lourdes : en parallèle, elles deviennent instables sous charge
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  expect: {
    timeout: 10_000,
    // Tolérance stricte : avec le seuil par pixel par défaut (0,2) et 1 % de pixels, un changement de
    // couleur modéré (doré #e1b870 vers #C7A362, par exemple) passait inaperçu. threshold 0,02 détecte
    // un écart de teinte faible ; 0,1 % de pixels absorbe l'anticrénelage des polices.
    toHaveScreenshot: { animations: "allow", threshold: 0.02, maxDiffPixelRatio: 0.001 },
  },
  use: {
    baseURL: `http://localhost:${PORT}`,
    reducedMotion: "reduce",
    trace: "retain-on-failure",
  },
  // Test sur le build de production, comme le recommande la doc Next.
  webServer: {
    command: `npm run build && npm run start -- --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    // Jamais en CI ; hors CI, uniquement sur demande explicite : un serveur oublié testerait un autre code.
    reuseExistingServer: !process.env.CI && process.env.E2E_REUSE_SERVER === "1",
    timeout: 300_000,
  },
  projects: [
    { name: "mobile-375", use: { viewport: { width: 375, height: 812 } } },
    { name: "tablet-768", use: { viewport: { width: 768, height: 1024 } } },
    { name: "desktop-1440", use: { viewport: { width: 1440, height: 900 } } },
  ],
});
