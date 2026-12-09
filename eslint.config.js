// Configuration ESLint 9 (flat config) — monorepo frontend INEDIT
import tseslint from "typescript-eslint";

export default [
  { ignores: ["**/dist/**", "**/node_modules/**", "scripts/**"] },
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: {
        // Environnement navigateur
        window: "readonly", document: "readonly", localStorage: "readonly",
        navigator: "readonly", console: "readonly", fetch: "readonly",
        // Vitest
        describe: "readonly", it: "readonly", expect: "readonly", vi: "readonly",
        beforeEach: "readonly", afterEach: "readonly", test: "readonly",
      },
    },
    rules: {
      // Sécurité : interdire les APIs à risque d'injection
      "no-implicit-coercion": "error",
      eqeqeq: ["error", "smart"],
      "no-eval": "error",
      "no-new-func": "error",
      "no-console": ["warn", { allow: ["warn", "error"] }],
      "prefer-const": "error",
      "no-var": "error",
    },
  },
];
