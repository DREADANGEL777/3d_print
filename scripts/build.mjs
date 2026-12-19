// npm run build:
//   1. Vite client build (hashed CSS/JS, copies public/)
//   2. Vite SSR build of src/entry-server.jsx
//   3. render every route → dist/<path>/index.html, plus 404.html
//   4. sitemap.xml
//   5. SEO check against the keyword CSV (exit 1 on errors)
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";
import { seoCheck } from "./seo-check.mjs";

const SITE_URL = "https://fergoti.shop";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrOut = path.join(root, ".ssr-build");

// 1. Client build
await build({ root, logLevel: "warn" });

// 2. SSR build
await build({
  root,
  logLevel: "warn",
  build: {
    ssr: true,
    outDir: ssrOut,
    emptyOutDir: true,
    copyPublicDir: false,
    manifest: false,
    rollupOptions: { input: path.join(root, "src/entry-server.jsx"), output: { entryFileNames: "entry-server.mjs" } },
  },
});

// Hashed asset names from the client manifest.
const manifestFile = path.join(dist, ".vite", "manifest.json");
const manifest = JSON.parse(await fs.readFile(manifestFile, "utf8"));
const entry = manifest["src/client/main.js"];
if (!entry) throw new Error("Client manifest has no entry for src/client/main.js");
const assets = { css: (entry.css || []).map((file) => `/${file}`), js: [`/${entry.file}`] };
await fs.rm(path.join(dist, ".vite"), { recursive: true, force: true });

// 3. Render
const server = await import(pathToFileURL(path.join(ssrOut, "entry-server.mjs")));
const outFile = (route) => path.join(dist, route, "index.html");

console.log("\nPages (CSV page → path → title):");
for (const route of server.routes) {
  const { status, html } = server.renderRoute(route.path, assets);
  if (status !== 200) throw new Error(`${route.path} rendered with status ${status}`);
  await fs.mkdir(path.dirname(outFile(route.path)), { recursive: true });
  await fs.writeFile(outFile(route.path), html, "utf8");
  console.log(`  ${String(route.csvPage ?? "-").padStart(2)} ${route.path} → ${route.title}`);
}
await fs.writeFile(path.join(dist, "404.html"), server.renderNotFound(assets), "utf8");

// 4. Sitemap (indexable pages only)
const today = new Date().toISOString().slice(0, 10);
const urls = server.routes
  .filter((route) => !route.noindex)
  .map((route) => `  <url><loc>${SITE_URL}${route.path}</loc><lastmod>${today}</lastmod></url>`);
await fs.writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
  "utf8",
);

// Clean up
await fs.rm(ssrOut, { recursive: true, force: true });
async function removeDsStore(dir) {
  for (const item of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) await removeDsStore(full);
    else if (item.name === ".DS_Store") await fs.rm(full);
  }
}
await removeDsStore(dist);

// 5. SEO check
const { errors } = await seoCheck({ root, dist, routes: server.routes });
if (errors > 0) {
  console.error(`\nBuild failed: ${errors} SEO error(s).`);
  process.exit(1);
}
console.log(`\nBuilt ${server.routes.length} pages + 404.html → dist/`);
