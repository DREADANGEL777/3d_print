import { keywordClusters } from "./generated-keywords.js";

export function cluster(page) {
  const result = keywordClusters[String(page)];
  if (!result) throw new Error(`Unknown keyword cluster: ${page}`);
  return result;
}

