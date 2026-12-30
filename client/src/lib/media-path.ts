/** Path upload disk lama (ephemeral di Railway) — biasanya hilang setelah redeploy. */
export function isEphemeralDiskImagePath(imagePath: string | null | undefined): boolean {
  return Boolean(imagePath?.startsWith("/uploads/"));
}

/** Foto unggahan di database atau gambar bawaan artikel di public/artikel. */
export function isPersistedFilePath(imagePath: string | null | undefined): boolean {
  return Boolean(imagePath && /^\/(api\/files|artikel)\//.test(imagePath));
}
