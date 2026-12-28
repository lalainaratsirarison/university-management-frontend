export function downloadCsv(filename: string, rows: readonly (readonly string[])[]) {
  function cell(value: string) {
    const safe = /^[\s]*[=+@-]/u.test(value) ? "'" + value : value;
    return '"' + safe.replaceAll('"', '""') + '"';
  }
  const csv = rows.map((row) => row.map(cell).join(";")).join("\r\n");
  const link = document.createElement("a");
  const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
  link.href = url;
  link.download = filename;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 0);
}
