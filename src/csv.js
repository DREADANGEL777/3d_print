// Plain JS (no Vite features), so both the site and Node scripts can use it.
// The keyword CSV has the columns:
//   page,main_keyword,cluster,keyword,volume,Title,H1
// Separator `,` or `;` (detected from the header); "quoted" cells may contain it.
// Title and H1 are filled in on one row of each cluster.

function splitLine(line, sep) {
  const cells = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') (cell += '"'), i++;
      else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === sep) cells.push(cell), (cell = "");
    else cell += ch;
  }
  cells.push(cell);
  return cells.map((value) => value.trim());
}

export function parseClusters(text) {
  const lines = text.replace(/^\uFEFF/, "").split(/\r?\n/).filter((line) => line.trim());
  const sep = lines[0].includes(";") ? ";" : ",";
  const header = splitLine(lines.shift(), sep);
  const col = (name) => {
    const index = header.indexOf(name);
    if (index === -1) throw new Error(`Keyword CSV: column "${name}" is missing`);
    return index;
  };
  const c = {
    page: col("page"),
    main: col("main_keyword"),
    cluster: col("cluster"),
    keyword: col("keyword"),
    volume: col("volume"),
    title: col("Title"),
    h1: col("H1"),
  };

  const clusters = {};
  for (const line of lines) {
    const cells = splitLine(line, sep);
    const page = cells[c.page];
    if (!page) continue;
    const entry = (clusters[page] ||= {
      page: Number(page),
      mainKeyword: cells[c.main],
      cluster: cells[c.cluster],
      title: "",
      h1: "",
      keywords: [],
    });
    if (cells[c.title]) entry.title = cells[c.title];
    if (cells[c.h1]) entry.h1 = cells[c.h1];
    if (cells[c.keyword]) entry.keywords.push({ keyword: cells[c.keyword], volume: Number(cells[c.volume]) || 0 });
  }
  return clusters;
}
