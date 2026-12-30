import csvText from "../fergoti-semantic-core-meta.csv?raw";
import { parseClusters } from "./csv.js";

export const CSV_FILE = "fergoti-semantic-core-meta.csv";

const clusters = parseClusters(csvText);

// cluster(n) → { page, mainKeyword, cluster, title, h1, description, keywords: string[] }
// Throws when the cluster or any of its meta fields is missing, so a page can
// never silently render without SEO data.
export function cluster(page) {
  const entry = clusters[String(page)];
  if (!entry) throw new Error(`${CSV_FILE}: cluster ${page} not found`);
  for (const field of ["title", "h1", "description"]) {
    if (!entry[field]) throw new Error(`${CSV_FILE}: cluster ${page} has no ${field}`);
  }
  return { ...entry, keywords: entry.keywords.map((item) => item.keyword) };
}
