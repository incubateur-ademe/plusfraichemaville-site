import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL(".", import.meta.url)) },
  },
  test: {
    environment: "node",
    setupFiles: ["src/tests/setup.ts"],
    include: ["src/**/tests/**/*.test.{ts,tsx}"],
    // Remet les implémentations des mocks à zéro avant chaque test, pour que les tests restent indépendants.
    mockReset: true,
  },
});
