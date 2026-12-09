import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@university/ui": path.resolve(__dirname, "packages/ui/src"),
      "@university/hooks": path.resolve(__dirname, "packages/hooks/src"),
      "@university/utils": path.resolve(__dirname, "packages/utils/src"),
      "@university/types": path.resolve(__dirname, "packages/types/src"),
      "@university/api-client": path.resolve(__dirname, "packages/api-client/src"),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./tests/setup.ts"],
    include: ["**/*.test.{ts,tsx}"],
  },
});
