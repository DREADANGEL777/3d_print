// Every file in src/pages/ is a route: it exports `meta` and a default component.
// Used by the build (scripts/build.mjs) and by the dev server (vite.config.js).
import { renderToStaticMarkup } from "react-dom/server";
import Document, { FONT_MARKER, FONT_URL } from "./components/Document.jsx";

const modules = import.meta.glob("./pages/**/*.jsx", { eager: true });

const pages = Object.entries(modules).map(([file, mod]) => {
  if (!mod.meta || !mod.default) throw new Error(`${file}: a page must export meta and a default component`);
  return { file, meta: mod.meta, Page: mod.default };
});

const notFound = pages.find((page) => page.meta.notFound);
if (!notFound) throw new Error("src/pages: a page with meta.notFound is required");

// Sorted by CSV page number, so build output and the sitemap follow the CSV.
export const routes = pages
  .filter((page) => !page.meta.notFound)
  .sort((a, b) => (a.meta.csvPage ?? 99) - (b.meta.csvPage ?? 99) || a.meta.path.localeCompare(b.meta.path))
  .map(({ meta }) => ({ path: meta.path, csvPage: meta.csvPage, title: meta.title, noindex: Boolean(meta.noindex) }));

const byPath = new Map();
for (const page of pages) {
  if (page.meta.notFound) continue;
  if (!/^\/(.+\/)?$/.test(page.meta.path)) throw new Error(`${page.file}: meta.path must start and end with "/"`);
  if (byPath.has(page.meta.path)) throw new Error(`${page.file}: duplicate path ${page.meta.path}`);
  byPath.set(page.meta.path, page);
}

const FONT_HTML =
  `<link rel="preload" as="style" href="${FONT_URL}" onload="this.onload=null;this.rel='stylesheet'"/>` +
  `<noscript><link rel="stylesheet" href="${FONT_URL}"/></noscript>`;

function render({ meta, Page }, assets) {
  const html = renderToStaticMarkup(
    <Document meta={meta} assets={assets}>
      <Page />
    </Document>,
  );
  return "<!doctype html>" + html.replace(FONT_MARKER, FONT_HTML);
}

// assets: { css: string[], js: string[] }
export function renderRoute(url, assets) {
  const path = url.split(/[?#]/)[0].replace(/\/?$/, "/");
  const page = byPath.get(path);
  if (page) return { status: 200, html: render(page, assets) };
  return { status: 404, html: render(notFound, assets) };
}

export function renderNotFound(assets) {
  return render(notFound, assets);
}
