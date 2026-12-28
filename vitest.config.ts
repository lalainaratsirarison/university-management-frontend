import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@university/ui": fileURLToPath(new URL("./packages/ui/src", import.meta.url)),
      "@university/mocks": fileURLToPath(new URL("./packages/mocks/src", import.meta.url)),
      "@university/utils": fileURLToPath(new URL("./packages/utils/src", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./tests/setup.ts"],
    include: ["packages/**/*.test.{ts,tsx}", "apps/admin-web/src/**/*.test.tsx"],
  },
});
