import { renderToStaticMarkup } from "react-dom/server";
import { HomePage, ClusterPage } from "./pages.jsx";
import Document from "./components/Document.jsx";
import { cluster } from "./keywords.js";
import { homeMeta, pageMeta } from "./site.js";

const routes = Object.fromEntries(Object.entries(pageMeta).map(([page, meta]) => [meta.slug, Number(page)]));

export function renderRoute(pathname = "/") {
  const path = pathname.replace(/^\//, "").replace(/\/$/, "");
  if (!path) return "<!doctype html>" + renderToStaticMarkup(<Document meta={homeMeta}><HomePage /></Document>);
  const page = routes[path];
  if (!page) return "<!doctype html>" + renderToStaticMarkup(<Document meta={homeMeta}><HomePage /></Document>);
  const meta = pageMeta[page];
  return "<!doctype html>" + renderToStaticMarkup(<Document meta={meta} page={page} keywords={cluster(page).keywords}><ClusterPage page={page} /></Document>);
}

