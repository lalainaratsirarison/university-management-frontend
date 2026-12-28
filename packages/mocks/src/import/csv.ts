type CsvRow = { line: number; cells: string[] };
export interface CsvFile { headers: string[]; rows: CsvRow[] }

function delimiter(input: string) {
  let quoted = false;
  let commas = 0;
  let semicolons = 0;
  for (const char of input) {
    if (char === '"') quoted = !quoted;
    if (quoted) continue;
    if (char === "\n" || char === "\r") {
      if (commas || semicolons) break;
      continue;
    }
    if (char === ",") commas++;
    if (char === ";") semicolons++;
  }
  return semicolons >= commas ? ";" : ",";
}

export function parseCsv(raw: string): CsvFile {
  const input = raw.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  const separator = delimiter(input);
  const rows: CsvRow[] = [];
  let cells: string[] = [];
  let field = "";
  let quoted = false;
  let closed = false;
  let line = 1;
  let start = 1;

  function finishField() {
    cells.push(field);
    field = "";
    closed = false;
  }
  function finishRow() {
    finishField();
    if (cells.some((cell) => cell.trim()) || cells.length > 1) rows.push({ line: start, cells });
    cells = [];
  }

  for (let index = 0; index < input.length; index++) {
    const char = input[index];
    if (quoted) {
      if (char === '"' && input[index + 1] === '"') { field += '"'; index++; }
      else if (char === '"') { quoted = false; closed = true; }
      else { field += char; if (char === "\n") line++; }
    } else if (char === separator) finishField();
    else if (char === "\n") { finishRow(); start = ++line; }
    else if (char === '"' && !closed && field === "") quoted = true;
    else if (closed && char === " ") continue;
    else if (char === '"' || closed) throw new Error("Guillemets mal placés à la ligne " + line + ".");
    else field += char;
  }
  if (quoted) throw new Error("Un champ entre guillemets est incomplet à la ligne " + start + ".");
  finishRow();
  const [header, ...data] = rows;
  if (!header || !data.length) throw new Error("Ajoutez un en-tête et au moins une ligne de données.");
  const headers = header.cells.map((cell) => cell.trim());
  if (headers.some((cell) => !cell)) throw new Error("Donnez un nom à chaque colonne de l’en-tête.");
  return { headers, rows: data };
}
