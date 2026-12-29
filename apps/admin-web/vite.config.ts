import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

const portals = {
  "/portail-etudiant/": "http://localhost:5174",
  "/portail-enseignant/": "http://localhost:5175",
};

// Sans barre finale, l’adresse d’un portail échappe au relais et ouvre l’admin.
function redirectPortalsWithoutSlash(): Plugin {
  return {
    name: "redirect-portals-without-slash",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const [pathname, ...query] = (req.url ?? "").split("?");
        if (!(`${pathname}/` in portals)) return next();
        res.writeHead(302, { Location: [`${pathname}/`, ...query].join("?") });
        res.end();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), redirectPortalsWithoutSlash()],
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
    port: 5173,
    strictPort: true,
    proxy: {
      ...portals,
      "/api": {
        target: "http://localhost:8000",
        changeOrigin: true,
      },
    },
  },
});