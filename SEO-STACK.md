# SEO landing site: stack and approach

A reusable playbook for building small, fast, multi-page marketing sites that rank. It's based on roomplanner.shop, the landing site for an iPhone app.

**The idea in one line:** write pages in React, ship them as plain HTML, and let a keyword CSV control every page's title and H1. The build fails if a page drifts from the CSV.

---

## 1. Stack

| Layer | Choice | Why it helps SEO |
|---|---|---|
| Templates | **React 19**, `renderToStaticMarkup` at build time | Components for the developer, plain HTML for the crawler. No hydration and no React shipped to the browser. |
| Build / dev | **Vite 8** (`appType: "mpa"`) plus a ~75-line custom SSG script | Hashed CSS/JS, fast dev server, no framework lock-in. |
| Client JS | One small vanilla `script.js` (carousels, sliders, reveal animations) | Tiny JS keeps Core Web Vitals (LCP, INP) green. Content never depends on JS. |
| Styles | One plain `styles.css` | One render-blocking request with a hashed name, cached forever. |
| Hosting | Any static host (`dist/` folder) | HTML straight from a CDN gives a fast TTFB, and there's no server to break. |

Dependencies: `react` and `react-dom`; dev dependency: `vite`. That's it.

**Why not Next.js or Astro?** Either would work. This setup is smaller, needs no adapter and no runtime, and you control every byte of the `<head>`. Use Astro if you'd rather not maintain the build script.

---

## 2. Project structure

```
keywords.csv                ← semantic core, the source of truth for title/H1
vite.config.js              ← dev server renders pages on request, like the build does
scripts/
  build.mjs                 ← client build → SSR build → render every route → sitemap → SEO check
  seo-check.mjs             ← checks the built HTML against the CSV (fails the build)
src/
  entry-server.jsx          ← finds pages with import.meta.glob, renderRoute(path)
  csv.js / keywords.js      ← parse the CSV; cluster(n) returns { title, h1, main, keywords }
  site.js                   ← site URL, brand, store links, list of pages (nav, footer, related links)
  schema.js                 ← JSON-LD builders
  components/
    Document.jsx            ← <html>, the whole <head>, header, footer
    ui.jsx, sections.jsx    ← shared blocks (hero, FAQ, CTA, related pages…)
  pages/*.jsx               ← one file = one URL
  client/                   ← main.js (entry), script.js, styles.css
public/                     ← images, favicon, robots.txt, manifest (copied as-is)
```

### One file per page

```jsx
import { cluster } from "../keywords.js"
const seo = cluster(4)                         // row group "page = 4" in the CSV

export const meta = {
  path: "/living-room-planner/",
  csvPage: 4,                                  // links the page to its cluster for the SEO check
  title: seo.title,                            // straight from the CSV
  description: "…70–160 chars, contains the main keyword…",
  crumb: "Living room planner",
  schema: innerPageSchema({ … }),
}
export default function Page() { return <h1>{seo.h1}</h1> /* … */ }
```

Adding a file to `src/pages/` adds a page, a sitemap entry and an SEO check for it.

---

## 3. The build (`npm run build`)

1. **Client build:** Vite bundles `src/client/main.js` into hashed CSS/JS and copies `public/`.
2. **SSR build:** Vite compiles `entry-server.jsx` for Node.
3. **Render:** every route is written to `dist/<path>/index.html`, plus `404.html`.
4. **Sitemap:** `sitemap.xml` with `<lastmod>` and **image entries** taken from the `<img src>` tags on each page. Pages marked `noindex` are left out.
5. **SEO check:** compares the built HTML with the CSV. Errors exit with code 1, so a broken page never gets deployed.

Trailing-slash URLs everywhere (`/page/`), so every page is `/page/index.html` on any static host and there are no redirect chains.

---

## 4. Keyword CSV (semantic core)

`;`-separated, in the project root:

```
page;main_keyword;cluster;keyword;volume;Title;H1
1;room planner software;room planner software;room planner;12100;<Title>;<H1>
1;room planner software;room planner software;3d room planner;2900;;
2;free room planner;free room planner;free room planner;1600;<Title>;<H1>
```

- **One cluster = one page = one search intent.** Don't make two pages target the same intent, or they'll compete with each other.
- Fill in Title and H1 on one row of each cluster.
- SEO people edit the CSV, developers rebuild, and nobody hard-codes titles.

### What `seo-check.mjs` enforces

**Errors (build fails):**
- a cluster has no page, or no Title or H1
- a page's `<title>` or `<h1>` differs from the CSV
- a page doesn't have exactly one `<h1>`
- two pages share a title or description

**Warnings:**
- main keyword missing from the title, H1 or meta description
- title over 60 characters; description outside 70–160 characters
- a cluster keyword (with its volume) that appears nowhere on the page, which tells you which content to write next

The console prints keyword coverage and monthly search volume for every page.

---

## 5. On-page SEO built into `Document.jsx`

Every page gets these automatically:

- `<title>`, `<meta name="description">`, `<html lang>`
- `<meta name="robots" content="index, follow, max-image-preview:large">` (or `noindex, follow`)
- `<link rel="canonical">` with an absolute URL
- Open Graph and Twitter cards (1200×630 OG image, alt text)
- `apple-itunes-app` smart banner, for app landing pages
- favicon set, apple-touch-icon, `site.webmanifest`, `theme-color`
- **JSON-LD** in one `@graph`, escaped so a `</script>` inside it can't break the page:
  - `Organization` and `WebSite` (home)
  - `MobileApplication` / `SoftwareApplication` with `Offer` (prices from `site.js`)
  - `WebPage` and `BreadcrumbList` (Home › Hub › Page) on every inner page
  - `FAQPage`, built from the same array that renders the visible FAQ, so the two always match
  - `Article` on guide pages

---

## 6. Content and internal-link architecture

- **Hub and spoke:** a hub page (`/room-planners/`) links to its spoke pages (living room, bedroom, kitchen…). Each spoke links back to the hub and to its siblings. Breadcrumbs and BreadcrumbList follow the same tree.
- **Template pages from data:** similar pages (one per room type) come from one component (`RoomPage.jsx`) plus a data file (`rooms.js`). Each page still gets **unique** steps, tips, layouts, FAQ and images. Don't publish near-duplicate pages.
- **Related pages** block at the bottom of every page, plus a footer grouped by topic, so every page is two clicks from the home page.
- One `<h1>`, then a logical `h2`/`h3` order. Sections have `id`s you can link to.
- A visible FAQ on every page targets "People also ask" queries.
- Make claims about the product only if the product really does it. Don't copy competitors' text, images or brand names; borrowing their page structure is fine.

---

## 7. Performance (Core Web Vitals)

- No framework JS on the client. One small script, loaded as a module.
- Images: `.webp`, explicit `width`/`height` (no layout shift), `loading="lazy"` below the fold, and `<link rel="preload" as="image" fetchpriority="high">` for the hero image (`meta.preloadImage`).
- Fonts: `preconnect`, then Google Fonts loaded **without blocking rendering** (`rel=preload` + `onload` swap, `<noscript>` fallback), with `display=swap`.
- Carousels fade their edges with gradient overlays, not `mask-image`, because masks over moving content stutter on iOS Safari.
- Animations respect `prefers-reduced-motion`. Content is visible without JS; only the reveal effect needs it.
- Inline SVG for icons; SVG for QR codes and decoration.

---

## 8. Crawling and indexing

`public/robots.txt`:

```
User-agent: *
Allow: /

# AI search / assistant crawlers: allowed, so the site can be cited in AI answers
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Perplexity-User
Allow: /

# AI model training: opted out (doesn't affect Google, Bing or AI search)
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
User-agent: Applebot-Extended
Disallow: /

Sitemap: https://example.com/sitemap.xml
```

A bot listed in a named group follows **only** that group. Deleting the training block lets those bots fall back to `*` (allowed), so opting out needs an explicit `Disallow`.

Also: a real `404.html` (the dev server returns status 404 too), and `noindex, follow` on utility pages.

---

## 9. Conversion blocks that don't hurt SEO

- App Store button plus a QR code (desktop only, hidden at ≤900px) in the hero and in the final CTA of every page, as one reusable `StoreCta` component.
- Social proof (stats, testimonial carousel) as real HTML text, which crawlers can read.

---

## 10. Starting a new project from this

1. Copy `vite.config.js`, `scripts/`, `src/entry-server.jsx`, `src/csv.js`, `src/keywords.js`, `src/schema.js`, `src/components/Document.jsx`.
2. Put your keyword CSV in the root (same columns). Group keywords into clusters, **one per intent**. Write a Title (≤60 characters, main keyword near the start) and an H1 for each.
3. Edit `site.js`: domain, brand, links, prices, page list. Set `SITE_URL` in `build.mjs`.
4. Make one `src/pages/*.jsx` per cluster with `csvPage` set. Run `npm run build` until there are **no errors**, then work through the warnings by writing real content for the missing keywords.
5. Update `robots.txt`, the OG image (1200×630), favicons and the manifest.
6. Deploy `dist/`. Submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools.

### Pre-launch checklist

- [ ] `npm run build` passes, with every title ≤60 characters and every description 70–160 characters
- [ ] Each page targets one intent and has a unique title, description and H1
- [ ] Canonical URLs are absolute and use the production domain
- [ ] JSON-LD validates (Google Rich Results Test)
- [ ] Lighthouse: Performance and SEO ≥ 95 on mobile
- [ ] Every page is reachable through internal links (hub, related pages, footer)
- [ ] Images have meaningful `alt`, sizes and lazy loading
- [ ] `robots.txt` and `sitemap.xml` are live; the site is verified in Search Console
