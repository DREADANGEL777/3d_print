// Compares the built HTML with the keyword CSV.
// Errors fail the build; warnings tell you which copy to write next.
// Called by scripts/build.mjs after rendering.
import fs from "node:fs/promises";
import path from "node:path";
import { parseClusters } from "../src/csv.js";

const CSV_FILE = "fergoti_clusters_with_blog.csv";

const decode = (text) =>
  text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");

const stripTags = (html) => decode(html.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

// "3D-друк" and "3д друк" should match: lower-case, Latin d → д after 3, punctuation → spaces.
const norm = (text) =>
  text
    .toLowerCase()
    .replace(/3d/g, "3д")
    .replace(/[’ʼ`']/g, "'")
    .replace(/[^\p{L}\p{N}']+/gu, " ")
    .trim();

function parsePage(html) {
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "").trim();
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "").trim();
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => stripTags(m[1]));
  const body = html.match(/<body[^>]*>([\s\S]*)<\/body>/)?.[1] ?? "";
  // The keyword pills list the cluster's queries verbatim; leave them out so the
  // check reports keywords that real copy doesn't cover yet.
  const copy = body.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<ul class="keyword-pills"[\s\S]*?<\/ul>/g, " ");
  const ids = [...body.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const imgsWithoutAlt = [...body.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]).filter((tag) => !/\salt="/.test(tag));
  const imgsWithoutSize = [...body.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]).filter((tag) => !/\swidth="/.test(tag) || !/\sheight="/.test(tag));
  const links = [...body.matchAll(/<a\b[^>]*\shref="(\/[^"#?]*)/g)].map((m) => m[1]);
  return { title, description, h1s, text: norm(stripTags(copy)), ids, imgsWithoutAlt, imgsWithoutSize, links };
}

export async function seoCheck({ root, dist, routes }) {
  const clusters = parseClusters(await fs.readFile(path.join(root, CSV_FILE), "utf8"));
  let errors = 0;
  let warnings = 0;
  const error = (where, message) => (errors++, console.error(`  ✗ ${where}: ${message}`));
  const warn = (where, message) => (warnings++, console.warn(`  ! ${where}: ${message}`));

  console.log(`\nSEO check against ${CSV_FILE}:`);

  for (const [page, entry] of Object.entries(clusters)) {
    if (!entry.title || !entry.h1) error(`cluster ${page}`, "no Title or H1 in the CSV");
    if (!routes.some((route) => String(route.csvPage) === page)) error(`cluster ${page}`, `no page has csvPage: ${page}`);
  }

  const seenTitles = new Map();
  const seenDescriptions = new Map();
  const knownPaths = new Set(routes.map((route) => route.path));

  for (const route of routes) {
    const file = path.join(dist, route.path, "index.html");
    const page = parsePage(await fs.readFile(file, "utf8"));
    const where = route.path;

    if (page.h1s.length !== 1) error(where, `has ${page.h1s.length} <h1> elements, needs exactly one`);
    if (!page.title) error(where, "no <title>");
    if (!page.description) error(where, "no meta description");
    if (seenTitles.has(page.title)) error(where, `same title as ${seenTitles.get(page.title)}`);
    if (seenDescriptions.has(page.description)) error(where, `same description as ${seenDescriptions.get(page.description)}`);
    seenTitles.set(page.title, where);
    seenDescriptions.set(page.description, where);

    const dupIds = page.ids.filter((id, index) => page.ids.indexOf(id) !== index);
    if (dupIds.length) error(where, `duplicate ids: ${[...new Set(dupIds)].join(", ")}`);
    if (page.imgsWithoutAlt.length) error(where, `${page.imgsWithoutAlt.length} <img> without alt`);
    if (page.imgsWithoutSize.length) warn(where, `${page.imgsWithoutSize.length} <img> without width/height`);
    for (const link of new Set(page.links)) {
      const target = link.endsWith("/") ? link : null;
      if (target && !knownPaths.has(target)) error(where, `internal link to unknown page ${link}`);
    }

    if (page.title.length > 60) warn(where, `title is ${page.title.length} characters (aim for ≤ 60)`);
    if (page.description.length < 70 || page.description.length > 160) warn(where, `description is ${page.description.length} characters (aim for 70–160)`);

    if (!(route.csvPage > 0)) continue;
    const entry = clusters[String(route.csvPage)];
    if (!entry) {
      error(where, `csvPage ${route.csvPage} is not in the CSV`);
      continue;
    }
    if (page.title !== entry.title) error(where, `title "${page.title}" ≠ CSV "${entry.title}"`);
    if (page.h1s[0] !== undefined && page.h1s[0] !== entry.h1) error(where, `h1 "${page.h1s[0]}" ≠ CSV "${entry.h1}"`);

    const main = norm(entry.mainKeyword);
    for (const [field, value] of [["title", page.title], ["H1", page.h1s[0] ?? ""], ["description", page.description]]) {
      if (!norm(value).includes(main)) warn(where, `main keyword "${entry.mainKeyword}" not in the ${field}`);
    }

    const missing = entry.keywords.filter((item) => !page.text.includes(norm(item.keyword)));
    const total = entry.keywords.reduce((sum, item) => sum + item.volume, 0);
    const covered = total - missing.reduce((sum, item) => sum + item.volume, 0);
    console.log(`  ${where}: ${entry.keywords.length - missing.length}/${entry.keywords.length} keywords in the copy, ${covered}/${total} monthly searches`);
    for (const item of missing) warn(where, `keyword not found on page: "${item.keyword}" (${item.volume}/mo)`);
  }

  console.log(`\nSEO check: ${errors} error(s), ${warnings} warning(s).`);
  return { errors, warnings };
}
