/** Drizzle membungkus error Postgres, jadi kode aslinya bisa berada di `cause`. */
export function dbErrorCode(error: unknown): string | undefined {
  const e = error as { code?: string; cause?: { code?: string } } | undefined;
  return e?.code ?? e?.cause?.code;
}

/** true kalau kegagalan berasal dari database atau koneksinya, bukan dari input pengguna. */
export function isDatabaseError(error: unknown): boolean {
  const e = error as { name?: string; message?: string; query?: string } | undefined;
  return Boolean(
    e?.query !== undefined ||
      dbErrorCode(error) ||
      /connect|connection|ECONN|DATABASE_URL/i.test(e?.message ?? ""),
  );
}

/** Pesan yang aman ditampilkan ke pengguna; detail database hanya masuk ke log server. */
export function userMessage(error: any, fallback: string): string {
  const issue = (error?.issues ?? error?.errors)?.[0]?.message;
  if (issue) return issue;
  if (!error || isDatabaseError(error)) return fallback;
  return error.message || fallback;
}
