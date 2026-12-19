import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { spawn } from "node:child_process";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// The semantic core is committed as a generated JS snapshot so Cloudflare's
// Linux build does not depend on Windows-only PowerShell or Excel tooling.
const { keywordClusters: groups } = await import(pathToFileURL(path.join(root, "src/generated-keywords.js")));

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd: root, stdio: "inherit", shell: process.platform === "win32" });
    child.on("exit", code => code === 0 ? resolve() : reject(new Error(`${command} exited with ${code}`)));
  });
}

await run("npx", ["vite", "build"]);
await run("npx", ["vite", "build", "--ssr", "src/entry-server.jsx", "--outDir", "dist/server"]);
const dist = path.join(root, "dist");
async function findFile(directory, fileName) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isFile() && entry.name === fileName) return fullPath;
    if (entry.isDirectory()) {
      const found = await findFile(fullPath, fileName);
      if (found) return found;
    }
  }
  return null;
}
const serverRoot = path.join(dist, "server");
const serverEntry = (await findFile(serverRoot, "entry-server.js")) || (await findFile(serverRoot, "entry-server.mjs")) || (await findFile(serverRoot, "entry-server.cjs"));
if (!serverEntry) throw new Error("SSR build did not produce an entry-server module in dist/server.");
const server = await import(pathToFileURL(serverEntry));
const assets = path.join(dist, "assets");
const cssFile = (await fs.readdir(assets)).find(name => name.endsWith(".css"));
if (cssFile) await fs.copyFile(path.join(assets, cssFile), path.join(assets, "index.css"));
const jsFile = (await fs.readdir(assets)).find(name => name.startsWith("index-") && name.endsWith(".js"));
if (jsFile) await fs.copyFile(path.join(assets, jsFile), path.join(assets, "index.js"));

const siteData = await import(pathToFileURL(path.join(root, "src/site.js")));
const meta = siteData.pageMeta;
const blogArticles = siteData.blogArticles;
for (const [page, source] of Object.entries(groups)) {
  if (!meta[page] || meta[page].title !== source.title || meta[page].h1 !== source.h1) {
    throw new Error(`SEO source mismatch for CSV cluster ${page}: update src/site.js or the CSV Title/H1 columns.`);
  }
}
const routes = ["/"];
await fs.writeFile(path.join(dist, "index.html"), server.renderRoute("/"), "utf8");
for (const item of Object.values(meta)) {
  const route = `/${item.slug}/`;
  routes.push(route);
  const target = path.join(dist, item.slug, "index.html");
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, server.renderRoute(route), "utf8");
}
for (const article of blogArticles) {
  const route = `/blog/${article.slug}/`;
  routes.push(route);
  const target = path.join(dist, "blog", article.slug, "index.html");
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, server.renderRoute(route), "utf8");
}
await fs.writeFile(path.join(dist, "404.html"), server.renderRoute("/"), "utf8");
const today = new Date().toISOString().slice(0, 10);
await fs.writeFile(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(route => `<url><loc>https://fergoti.shop${route}</loc><lastmod>${today}</lastmod></url>`).join("")}</urlset>`, "utf8");
await fs.writeFile(path.join(dist, "robots.txt"), "User-agent: *\nAllow: /\n\nSitemap: https://fergoti.shop/sitemap.xml\n", "utf8");
await fs.rm(path.join(dist, "server"), { recursive: true, force: true });

for (const route of routes) {
  const file = route === "/" ? path.join(dist, "index.html") : path.join(dist, route, "index.html");
  const html = await fs.readFile(file, "utf8");
  if ((html.match(/<h1[ >]/g) || []).length !== 1) throw new Error(`SEO check failed: ${route} must contain exactly one h1`);
  if (!/<title>[^<]+<\/title>/.test(html)) throw new Error(`SEO check failed: ${route} has no title`);
}
console.log(`Generated ${routes.length} SEO pages from ${Object.keys(groups).length} CSV clusters.`);

