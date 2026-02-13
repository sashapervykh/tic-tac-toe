import eslint from "@eslint/js";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";
import vitest from "@vitest/eslint-plugin";

export default defineConfig([
  eslint.configs.recommended,
  ...tseslint.configs.recommended,

  {
    files: ["**/*.{js,ts}"],
    ignores: ["**/*.js", "dist/**/*", "node_modules/**/*"],
  },
  {
    files: ["src/**/*.test.{js,ts}"],
    ...vitest.configs.recommended,
  },
]);
