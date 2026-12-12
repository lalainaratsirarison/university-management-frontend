import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@university/ui": path.resolve(process.cwd(), "packages/ui/src"),
      "@university/hooks": path.resolve(process.cwd(), "packages/hooks/src"),
      "@university/utils": path.resolve(process.cwd(), "packages/utils/src"),
      "@university/types": path.resolve(process.cwd(), "packages/types/src"),
      "@university/api-client": path.resolve(process.cwd(), "packages/api-client/src"),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./tests/setup.ts"],
    include: ["**/*.test.{ts,tsx}"],
  },
});
