import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: { tsconfigPaths: true },
  test: {
    environment: "jsdom",
    setupFiles: ["./tests/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}", "tests/unit/**/*.test.{ts,tsx}"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      reportsDirectory: "./coverage",
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/**/*.test.{ts,tsx}", "src/types/**"],
      // Seuils en cliquet : la Definition of Done exige 70 % sur le code nouveau, mais la base n'est
      // qu'à ~3 % de src/ ; un seuil global de 70 % bloquerait toute la suite. Voir web/README.md.
      thresholds: {
        // Plancher global (état actuel arrondi à l'inférieur) : la couverture globale ne doit pas reculer.
        statements: 3,
        branches: 4,
        functions: 1,
        lines: 3,
        // Fichiers testés : seuil par fichier. Ajouter tout fichier nouveau ou modifié avec au moins 70 %.
        "src/components/Newsletter.tsx": { statements: 90, branches: 90, functions: 90, lines: 90 },
      },
    },
  },
});
