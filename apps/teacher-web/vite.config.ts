import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  base: process.env.PORTAL_BASE ?? "/",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@university/ui": path.resolve(__dirname, "../../packages/ui/src"),
      "@university/hooks": path.resolve(__dirname, "../../packages/hooks/src"),
      "@university/utils": path.resolve(__dirname, "../../packages/utils/src"),
      "@university/types": path.resolve(__dirname, "../../packages/types/src"),
      "@university/mocks": path.resolve(__dirname, "../../packages/mocks/src"),
      "@university/api-client": path.resolve(__dirname, "../../packages/api-client/src"),
    },
  },
  server: {
    // Les polices sont installées à la racine du dépôt.
    fs: { allow: [path.resolve(__dirname, "../..")] },
    port: 5175,
    strictPort: true,
    // Le rechargement à chaud contourne le relais de l’admin.
    hmr: { clientPort: 5175 },
    proxy: {
      "/api": {
        target: "http://localhost:8000",
        changeOrigin: true,
      },
    },
  },
});