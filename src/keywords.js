import csvText from "../fergoti_clusters_with_blog.csv?raw";
import { parseClusters } from "./csv.js";

export const CSV_FILE = "fergoti_clusters_with_blog.csv";

const clusters = parseClusters(csvText);

// cluster(n) → { page, mainKeyword, cluster, title, h1, keywords: string[] }
// Throws when the cluster, its Title or its H1 is missing, so a page can never
// silently render without SEO data.
export function cluster(page) {
  const entry = clusters[String(page)];
  if (!entry) throw new Error(`${CSV_FILE}: cluster ${page} not found`);
  if (!entry.title || !entry.h1) throw new Error(`${CSV_FILE}: cluster ${page} has no Title or H1`);
  return { ...entry, keywords: entry.keywords.map((item) => item.keyword) };
}
