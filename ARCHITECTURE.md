# Architecture and approaches

How roomplanner.shop is built, and the decisions behind it, written so the same setup can be reused for another site. It's a multi-page marketing site for a mobile app: about 15 pages, fast, SEO-first, with a few motion effects.

For the SEO side (keyword CSV, meta tags, JSON-LD, robots.txt, launch checklist), see [SEO-STACK.md](SEO-STACK.md). This document covers the code: how pages are built, how components and client scripts are organised, how images are prepared, and the lessons learned along the way.

---

## 1. Principles

1. **Static HTML, no hydration.** React renders every page to HTML at build time (`renderToStaticMarkup`). No React ships to the browser. All content is readable without JavaScript.
2. **One small vanilla script for behaviour.** Carousels, sliders, the mobile menu and reveal effects are added on top of finished HTML (progressive enhancement). If the script fails, the page still works.
3. **Data drives pages.** Titles and H1s come from a keyword CSV, similar pages come from a data file plus one template, and lists (nav, footer, related pages) come from one page registry.
4. **The build is the guard.** It fails when a page drifts from the CSV, so a broken page never reaches production.
5. **Few dependencies.** Runtime: `react`, `react-dom` (build time only). Dev: `vite`. Everything else is a small script in the repo.
6. **Shared blocks take props; pages don't fork them.** When one page needs different images or copy in a shared section, add an optional prop with the old behaviour as its default. Don't overwrite shared assets.

---

## 2. Big picture

```
                 ┌──────────── keyword CSV (root) ────────────┐
                 │ page; main_keyword; cluster; keyword;      │
                 │ volume; Title; H1                          │
                 └───────────────┬────────────────────────────┘
                                 │ cluster(n) → { title, h1, keywords }
src/pages/*.jsx  ── meta + JSX ──┤
src/rooms.js     ── page data ───┤
src/site.js      ── page list ───┤
                                 ▼
                 src/entry-server.jsx  (glob pages → routes, renderRoute)
                                 │
          ┌──────────────────────┴───────────────────────┐
          ▼                                              ▼
   npm run dev                                    npm run build
   Vite middleware renders                        1. Vite client build (hashed CSS/JS, copies public/)
   the page on every request                      2. Vite SSR build of entry-server
   (same code as the build)                       3. render every route → dist/<path>/index.html, 404.html
                                                  4. sitemap.xml
                                                  5. SEO check against the CSV (exit 1 on errors)
```

The browser gets: one HTML file per URL, one hashed CSS file, one hashed JS module (~6 KB), images.

---

## 3. Project layout

```
<keywords>.csv              semantic core; Title and H1 for each page (see SEO-STACK.md)
vite.config.js              MPA config + dev middleware that renders pages like the build
scripts/
  build.mjs                 client build → SSR build → render → sitemap → SEO check
  seo-check.mjs             compares built HTML with the CSV
src/
  entry-server.jsx          import.meta.glob("./pages/*.jsx") → routes; renderRoute(path, assets)
  csv.js                    parseClusters(text): plain JS, used by Vite and by Node scripts
  keywords.js               cluster(n): throws if the cluster or its Title/H1 is missing
  site.js                   SITE_URL, brand, store links, PAGES (label + blurb per URL)
  schema.js                 JSON-LD builders (Organization, WebSite, App, WebPage, Breadcrumbs, FAQ, Article)
  rooms.js                  data for the template pages (one object per room page)
  components/
    Document.jsx            <html>, the whole <head>, header + mobile menu, footer
    ui.jsx                  small building blocks: PageHero, SectionHead, CardGrid, CompareTable,
                            Faq, RelatedPages, FinalCta, StoreCta, Prose, Breadcrumbs
    sections.jsx            big reusable sections: FloorPlanSection, PlanViews, ToolsSection,
                            RoomExamples, HowItWorks, FurnitureMarquee, ScreensSection, Reviews…
    RoomPage.jsx            template for data-driven pages (fed by rooms.js)
  pages/*.jsx               one file per URL
  client/
    main.js                 entry: imports styles.css and script.js
    script.js               all client behaviour (~330 lines, no dependencies)
    styles.css              all styles (one file, sections in comments)
public/                     copied as-is: images, video, favicon, robots.txt, manifest
```

---

## 4. Pages

### One file = one URL

Each file in `src/pages/` exports `meta` and a default component. Adding a file adds a page, a sitemap entry and an SEO check.

```jsx
// CSV cluster 2: "floor planner" (+ the cluster's other keywords, for reference)
import { cluster } from "../keywords.js"
import { innerPageSchema } from "../schema.js"

const path = "/floor-planner/"
const crumb = "Floor planner"
const seo = cluster(2)                    // CSV rows with page = 2
const title = seo.title
const description = "70–160 characters with the main keyword…"

const FAQ = [{ q: "…", a: "…" }]          // one array → visible FAQ and FAQPage JSON-LD

export const meta = {
  path,                                   // always with a trailing slash
  csvPage: 2,                             // links the page to its cluster for the SEO check
  crumb,
  title,
  description,
  schema: innerPageSchema({ path, title, description, crumb, faqItems: FAQ }),
  // optional: noindex, preloadImage, image (OG), ogTitle, ogType, updated
}

export default function FloorPlanner() {
  return (
    <>
      <PageHero crumb={crumb} title={seo.h1} lead="…" visual={/* hero image */} />
      {/* sections… */}
      <Faq items={FAQ} />
      <RelatedPages current={path} paths={["/", "/room-planners/"]} />
      <FinalCta title="…" />
    </>
  )
}
```

Routes are sorted by `csvPage`, so build output and the sitemap follow the CSV order.

### Typical inner page, top to bottom

`PageHero` (breadcrumbs, pill, H1 from the CSV, lead, App Store CTA, visual) → 3–6 sections, alternating white and grey (`alt`) → `Prose` (long-form tips with internal links) → `Faq` → `RelatedPages` → `FinalCta`.

### Adding a page: checklist

1. Add the cluster to the CSV with a Title and H1.
2. **If you insert the cluster in the middle, every later `page` number shifts.** Update every `cluster(n)` and `csvPage` (page files and `rooms.js`), or each page silently gets its neighbour's title. The build log prints `n /path → title` for every page; read it after any CSV change.
3. Create `src/pages/<Name>.jsx` with `meta.csvPage`.
4. Register the URL in `PAGES` in `site.js` (label = main keyword as link text, plus a blurb). That feeds `RelatedPages` and the footer.
5. Link it: the footer group in `Document.jsx`, the `RelatedPages` lists of 2–3 related pages, and in-text links from pages on the same topic. The header nav is kept short on purpose (5 items).
6. `npm run build`: no errors, then fix "keyword not found on page" warnings by writing real copy that uses those phrases.

### Data-driven template pages

Similar pages (living room, bedroom, kitchen, bathroom, office) are one component, `RoomPage.jsx`, plus one object each in `rooms.js`. Each page file is then three lines:

```jsx
import { roomPage } from "../components/RoomPage.jsx"
const { meta, Page } = roomPage("living-room")
export { meta }; export default Page
```

Every object still carries **unique** content (steps, tips, FAQ, images, before/after makeover, 2D/3D plan) so the pages aren't near-duplicates. A hub page (`/room-planners/`) lists all of them from the same array.

---

## 5. Components

### Document.jsx: the shell

- Builds the entire `<head>`: title, description, robots, canonical, OG/Twitter, icons, manifest, `apple-itunes-app`, fonts, CSS, JSON-LD.
- Header with desktop nav and a mobile menu button (hidden until the script shows it, so there's never a button that does nothing without JS).
- Footer groups built from `PAGES`, so labels stay consistent everywhere.
- Back-to-top button.

### Props with defaults, not forks

Shared sections take optional props whose defaults keep the original behaviour, so other pages don't change:

| Component | Override props | Used for |
|---|---|---|
| `FloorPlanSection` | `plan2d`, `plan3d` (`{src, alt, w, h}`), copy props | each room page shows its own 2D/3D screenshots |
| `ToolsSection` | `tools` (`[file, name, text][]`), `dir` | one page uses its own before/after images from `tools/software/` |
| `RoomExamples` | `items` | different example sets per page |
| `HowItWorks` | `exampleItems`, `fullBleed` | full-width carousel on some pages |
| `PlanViews` | `plan2d`, `plan3d`, `steps`, `cta` | the 2D/3D switch, shared by two pages |

**Full-width carousels:** render the carousel *outside* `.container` but inside the `<section>`.

### CSS-only interactions

The 2D/3D switch (`PlanViews`) is two hidden radio inputs plus `<label>`s. CSS (`#plan-view-3d:checked ~ .views__stage …`) swaps the images. It works without JS and is keyboard accessible (`:focus-visible` styles on the label). Because the CSS targets the radio ids, use it once per page.

---

## 6. Client script (`script.js`)

Rules that every behaviour follows:

- **Hooks are `data-*` attributes** (`data-ba`, `data-room-examples`, `data-reviews`, `data-menu-btn`, `data-to-top`, `data-hero-video`…). Classes are for styling; data attributes are for behaviour.
- **Each feature is `if (element) { … }`**, so one script serves every page.
- **Without JS the content is all there.** For example, the tool filter shows every tool, and the carousel items are a static row.
- **`prefers-reduced-motion`** turns off auto-motion and shows a finished state (e.g. a still frame instead of the hero video).

### Patterns worth reusing

**Template cloning.** A `<template id="tool-comparison-template">` holds the before/after slider markup once. The script clones it into every `.tool` card and fills it from `data-before` / `data-after`. That keeps the HTML small and the slider identical everywhere.

**Reveal on scroll.** An `IntersectionObserver` (threshold 0.15) adds a class to cards, steps and FAQ items. CSS animates `translate` and `opacity`, not `transform`, so the reveal never fights hover transforms. (Headless screenshots of far-down cards look empty until they're scrolled into view; that's expected.)

**Infinite carousels (marquee), hard-won iOS lessons:**

1. **Animate each item, not one wide track.** iOS Safari paints a very wide moving track in tiles that are often not ready in time (blank or flickering cards). Each item gets its own animation and wraps around once it leaves the edge.
2. **Use the Web Animations API, not `requestAnimationFrame`.** WAAPI runs on the compositor at the display's frame rate. A rAF loop only ran as often as the page could render, about 5 fps next to a playing video on iPhone.
3. **Never use `direction: "reverse"` for a left-to-right row.** It stuttered on iOS. Write explicit mirrored keyframes instead, and mirror the start offset: `currentTime = (reversed ? 1 - progress : progress) * duration`.
4. **Fade the edges with gradient overlays (`::before`/`::after`), not `mask-image`.** A mask over moving content is re-rendered every frame and stutters on iOS. The overlay colour is a CSS variable (`--fade-color`), overridden per section background (`.section--alt …`).
5. **Don't lazy-load images inside an auto-moving row.** A lazy image that starts loading mid-animation pops in on iOS. Load eagerly with `fetchPriority="low"`, which also stops React from adding a preload for them (see §8).

---

## 7. Styles (`styles.css`)

- One file, about 2,600 lines, split by `/* Section */` comments in page order (type, buttons, nav, hero, sections, cards, carousels, FAQ, footer, then page-specific additions).
- Design tokens as custom properties in `:root` (`--bg`, `--bg2`, `--text`, `--muted`, `--accent`, `--line`, `--radius`, `--shadow`, dark-hero colours).
- BEM-like class names (`plan__card--3d`, `views__img--2d`). Modifiers for variants (`section--alt`, `section--flush`, `cards--4`).
- Breakpoints: `900px` (phone layout and mobile menu), `901–1100px` (tight desktop nav), `520px` (small phones).
- Tables sit in a focusable `.table-wrap` that scrolls sideways on phones, so the page itself never scrolls horizontally.
- No header `backdrop-filter` blur on phones (≤900px): it's expensive on iOS while scrolling.

---

## 8. Build and dev-server details

### Dev server without a flash of unstyled content

The Vite middleware renders the page with `ssrLoadModule` on each request. It passes the stylesheet as a real `<link>` in the head (`css: ["/src/client/styles.css"]`). Without that, CSS only arrives once `main.js` has run and injected it, so every page load flashed bare HTML. `main.js` still imports the CSS, which keeps hot reload working.

To test on a phone: `npm run dev -- --host`, then open `http://<computer's LAN IP>:5173`.

### React 19 gotchas in static rendering

- **Automatic image preloads.** React adds `<link rel="preload">` for every `<img>` that isn't `loading="lazy"` or `fetchPriority="low"`. Mark below-the-fold images lazy and decorative ones low, or the head fills with preloads that compete with the hero image.
- **Hero image:** `fetchPriority="high"` on the `<img>` is enough (React preloads it). Use `meta.preloadImage` only for things React can't see, like a video poster.
- **Inline event handlers can't be rendered.** The non-blocking font link (`onload="this.rel='stylesheet'"`) is a marker `<meta>` in JSX, replaced with raw HTML after rendering.
- **JSON-LD:** serialize with `JSON.stringify(data).replace(/</g, "\\u003c")` so a `</script>` in the data can't close the tag.

### Output

- Trailing-slash URLs (`/page/` → `dist/page/index.html`): works on any static host with no redirects.
- `404.html`; the dev server also returns status 404 for unknown paths.
- `.DS_Store` files are removed from `dist/`.
- `sitemap.xml` lists the indexable pages with `<lastmod>` (no image entries).

---

## 9. Images

### Formats, sizes, naming

- WebP everywhere, with explicit `width`/`height` on every `<img>`, so there's no layout shift.
- Typical widths: hero illustration 900 px; before/after photos 1000–1200 px (about 1.7:1); app screenshots cropped from the simulator; furniture cut-outs 320 px.
- Budget: hero 50–120 KB, before/after 40–60 KB each (foliage and outdoor photos run larger). Quality 74–84.
- Folders by role: `app/` (screenshots, heroes, plans), `rooms/` (makeovers), `tools/`, `objects/`, `small-rooms/`, `ai-tools/`.
- New images for one page go under **new names**. Never overwrite a file that other pages use; grep `src/` for the filename first.

### Hero illustrations: a consistent concept

All inner-page heroes share one style, so the site looks like one product:

> Photorealistic **isometric 3D render** (30° from above), cut out on a transparent background. White matte walls, light oak floors, a warm Scandinavian palette (white, oak, beige, sage), and **violet (#7B61FF) accents** only on dimension lines and outlines. Soft studio light from the top left. No people, no logos, no phone frame, no background scene.

Each page varies the subject to match its topic: a room rising from a phone (free planner), a whole apartment cutaway (room planners), a plan turning from 2D into 3D (floor planner), one room in three stages of software (interior design software).

**Prompt tips:**
- Ask for a **plain pure black background and no glow under the model**, so it can be cut out cleanly.
- Generators garble text. Keep labels short, or ask for "no text at all".
- Landscape 4:3, at least 1800 × 1350 px.

### Cutting a render out of a black background

Brightness becomes alpha, the solid model is made fully opaque, and colours are un-premultiplied so soft edges keep their hue. Then crop to the content, resize and save.

```python
from PIL import Image
import numpy as np
from scipy import ndimage as nd

a = np.asarray(Image.open(src).convert("RGB")).astype(np.float32)
v = nd.median_filter(a.max(2), 3)                       # brightness, JPEG noise removed
alpha = np.clip((v - LOW) / RAMP, 0, 1)                 # LOW: just above the background/haze level
solid = v > LOW + 12                                    # the lit model
lab, n = nd.label(solid)
sizes = nd.sum(solid, lab, range(1, n + 1))
model = np.isin(lab, 1 + np.flatnonzero(sizes > 5000))  # big pieces only, no specks
model = nd.binary_erosion(nd.binary_fill_holes(model), iterations=1)  # dark details inside stay opaque
alpha = np.maximum(alpha, nd.gaussian_filter(model.astype(np.float32), 0.7))
alpha[model] = 1
rgb = np.clip(a / np.maximum(alpha[..., None], 1e-3), 0, 255)          # un-premultiply against black
img = Image.fromarray(np.dstack([rgb, alpha * 255]).astype(np.uint8), "RGBA")
# crop to alpha > 0.05 (+4 px), resize to 900 px wide, save WEBP quality 80, alpha_quality 85
```

How to choose `LOW`: sample the brightness (`max(R,G,B)`) of empty background areas and of the faintest part you want to keep (glass, thin lines). Set `LOW` between the two. A glow you want gone sits below `LOW`; dimension lines and labels are much brighter and stay. Always preview the result on the real hero colour before shipping.

### App screenshots (iPhone simulator, 1206 × 2622)

- Crop to the part that tells the story (the plan, the 3D view), not the whole phone.
- Cover app chrome (toolbar buttons) by pasting clean background from elsewhere in the same screenshot through a feathered mask.
- If a plan is too tall for the frame, widen the canvas with synthetic grid copied from an empty area, matching the grid period exactly or seams show.

---

## 10. Content rules

- **No prices on the site.** They differ by country and change. Say "free download, then weekly/monthly/yearly plans; the App Store shows the price in your country". JSON-LD lists only the free download as an `Offer`.
- **No invented testimonials, ratings or stats.** Social proof must be real.
- **Don't copy competitors' text, images or brand.** Borrowing page structure is fine.
- **Only claim what the product does.** Soften anything unverified ("usually", "some tools") or leave it out.
- One search intent per page. Unique copy for every templated page.
- Text for before/after blocks describes what's actually in the images.

---

## 11. QA before shipping

`npm run build` must pass. Then serve `dist/` (`python3 -m http.server 8765` in `dist/`) and check each page in headless Chrome (`--remote-debugging-port`) at 390 px and 1280 px:

- console errors and exceptions, failed requests and HTTP ≥ 400
- broken images (`complete && naturalWidth === 0`)
- horizontal overflow: `scrollWidth > clientWidth`, ignoring carousels and decorative glows
- exactly one `<h1>`, no duplicate ids, every `<img>` has `alt`, internal links resolve
- screenshots of changed sections; scroll first, because of the reveal effect

On a real iPhone, check carousels (both directions), the hero video, the mobile menu and the before/after sliders.

---

## 12. Reusing this for another app

1. Copy `vite.config.js`, `scripts/`, `src/entry-server.jsx`, `src/csv.js`, `src/keywords.js`, `src/schema.js`, `src/components/`, `src/client/`, and the `package.json` scripts and dependencies.
2. Replace `site.js` (domain, brand, store link, app id, `PAGES`) and `SITE_URL` in `scripts/build.mjs`.
3. Put the new keyword CSV in the root; one cluster per page with Title and H1.
4. Delete the old `src/pages/*`, `rooms.js` and `RoomPage.jsx` (or adapt them as your template pages), and write pages cluster by cluster.
5. Restyle through the tokens in `:root`, then the hero and section styles. Drop the sections and scripts you don't use. Each script block is independent, keyed by its `data-*` hook.
6. Replace images, the OG image (1200 × 630), favicons, the manifest and `robots.txt`.
7. Build until there are no errors, run the QA pass, deploy `dist/` to any static host, and submit the sitemap in Search Console.
