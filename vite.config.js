import { defineConfig } from "vite";

// In dev the stylesheet is passed as a real <link>, so pages never flash
// unstyled HTML. main.js still imports it, which keeps CSS hot reload working.
const DEV_ASSETS = { css: ["/src/client/styles.css"], js: ["/@vite/client", "/src/client/main.js"] };

// Renders pages on every request with the same code the build uses.
function pagesDevServer() {
  return {
    name: "pages-dev-server",
    configureServer(server) {
      // Runs after Vite's own middlewares (modules, public/ files).
      return () => {
        server.middlewares.use(async (req, res, next) => {
          if (req.method !== "GET" || !(req.headers.accept || "").includes("text/html")) return next();
          try {
            const { renderRoute } = await server.ssrLoadModule("/src/entry-server.jsx");
            const { status, html } = renderRoute(req.originalUrl || req.url, DEV_ASSETS);
            res.statusCode = status;
            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.end(html);
          } catch (error) {
            server.ssrFixStacktrace(error);
            next(error);
          }
        });
      };
    },
    // Pages are rendered on the server only, so a change to them needs a full reload.
    handleHotUpdate({ file, server }) {
      const normalized = file.replace(/\\/g, "/");
      if (normalized.endsWith(".csv") || (normalized.includes("/src/") && !normalized.includes("/src/client/"))) {
        server.ws.send({ type: "full-reload" });
        return [];
      }
    },
  };
}

export default defineConfig({
  appType: "custom",
  plugins: [pagesDevServer()],
  esbuild: { jsx: "automatic" },
  build: {
    manifest: true,
    // three.js (the 3D viewer) is one lazy chunk of ~580 KB (~150 KB gzipped);
    // pages themselves load only main.js (~6 KB).
    chunkSizeWarningLimit: 650,
    rollupOptions: { input: "src/client/main.js" },
  },
});
