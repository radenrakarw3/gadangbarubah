/** Titik koma dipakai karena Excel berbahasa Indonesia memisahkan kolom dengan titik koma. */
export function downloadCsv(filename: string, header: string[], rows: (string | number | null | undefined)[][]) {
  const cell = (value: string | number | null | undefined) => {
    const text = String(value ?? "");
    // Nomor HP ditulis sebagai teks supaya angka 0 di depan tidak hilang
    if (/^0\d+$/.test(text)) return `"=""${text}"""`;
    // Isian pelanggan yang mirip rumus tidak boleh dijalankan Excel
    const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
    return `"${safe.replace(/"/g, '""')}"`;
  };
  const body = [header, ...rows].map((row) => row.map(cell).join(";")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF" + body], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
