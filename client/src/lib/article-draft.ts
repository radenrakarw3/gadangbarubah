/** Draf artikel di perangkat admin, supaya tulisan aman saat halaman tertutup atau server gangguan. */
const key = (articleId?: string) => `gb-draf-artikel:${articleId ?? "baru"}`;

export function readArticleDraft<T extends object>(articleId?: string): Partial<T> | null {
  try {
    const raw = localStorage.getItem(key(articleId));
    const value = raw ? JSON.parse(raw) : null;
    return value && typeof value === "object" ? value : null;
  } catch {
    return null;
  }
}

export function writeArticleDraft(form: object, articleId?: string) {
  try {
    localStorage.setItem(key(articleId), JSON.stringify(form));
  } catch {
    /* penyimpanan browser penuh atau diblokir */
  }
}

export function clearArticleDraft(articleId?: string) {
  try {
    localStorage.removeItem(key(articleId));
  } catch {
    /* tidak apa-apa */
  }
}
