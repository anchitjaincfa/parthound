import { coverageConfigDefaults, defineConfig } from "vitest/config";
import tsconfigPaths from "vite-tsconfig-paths";
export default defineConfig({
  plugins: [tsconfigPaths()],
  esbuild: { jsx: "automatic" },
  test: {
    environment: "jsdom",
    setupFiles: ["tests/setup/vitest.setup.ts"],
    include: ["tests/unit/**/*.test.{ts,tsx}", "tests/contract/**/*.contract.test.{ts,tsx}"],
    exclude: ["tests/e2e/**"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json-summary", "html"],
      include: [
        "lib/**/*.{ts,tsx}",
        "src/**/*.{ts,tsx}",
        "features/**/*.{ts,tsx}",
        "app/**/lib/**/*.{ts,tsx}"
      ],
      exclude: [
        ...coverageConfigDefaults.exclude,
        "**/*.d.ts",
        "**/*.{test,spec}.{ts,tsx}",
        "**/*.stories.{ts,tsx}"
      ],
      thresholds: { lines: 80, functions: 80, branches: 75, statements: 80 }
    }
  }
});
