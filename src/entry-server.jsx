import { renderToStaticMarkup } from "react-dom/server";
import { HomePage, ClusterPage, BlogArticlePage } from "./pages.jsx";
import Document from "./components/Document.jsx";
import { cluster } from "./keywords.js";
import { homeMeta, pageMeta, blogArticles } from "./site.js";

const routes = Object.fromEntries(Object.entries(pageMeta).map(([page, meta]) => [meta.slug, Number(page)]));
const articles = Object.fromEntries(blogArticles.map((article) => [article.slug, article]));

export function renderRoute(pathname = "/") {
  const path = pathname.replace(/^\//, "").replace(/\/$/, "");
  if (!path) return "<!doctype html>" + renderToStaticMarkup(<Document meta={homeMeta}><HomePage /></Document>);
  if (path.startsWith("blog/") && articles[path.slice("blog/".length)]) {
    const article = articles[path.slice("blog/".length)];
    const meta = { slug: `blog/${article.slug}`, title: `${article.title} | Fergoti`, h1: article.h1, description: article.description };
    return "<!doctype html>" + renderToStaticMarkup(<Document meta={meta} page keywords={[]}><BlogArticlePage article={article} /></Document>);
  }
  const page = routes[path];
  if (!page) return "<!doctype html>" + renderToStaticMarkup(<Document meta={homeMeta}><HomePage /></Document>);
  const meta = pageMeta[page];
  return "<!doctype html>" + renderToStaticMarkup(<Document meta={meta} page={page} keywords={cluster(page).keywords}><ClusterPage page={page} /></Document>);
}

