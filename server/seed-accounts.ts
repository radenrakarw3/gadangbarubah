import { eq } from "drizzle-orm";
import * as bcrypt from "bcrypt";
import { users, type AdminRole } from "@shared/schema";
import { requireDb } from "./db";

const MIN_PASSWORD = 12;

const ACCOUNTS: { username: string; role: AdminRole; env: string }[] = [
  { username: "admin", role: "admin_main", env: "SEED_ADMIN_PASSWORD" },
  { username: "reservasi_cikarang", role: "admin_cikarang", env: "SEED_PASSWORD_ADMIN_CIKARANG" },
  { username: "reservasi_bintaro", role: "admin_bintaro", env: "SEED_PASSWORD_ADMIN_BINTARO" },
];

/** Buat akun awal dari Railway Variables saat server menyala. Akun yang sudah ada tidak pernah diubah. */
export async function seedAccounts(): Promise<void> {
  for (const { username, role, env } of ACCOUNTS) {
    try {
      const [existing] = await requireDb()
        .select({ id: users.id })
        .from(users)
        .where(eq(users.username, username))
        .limit(1);
      if (existing) continue;

      const password = process.env[env]?.trim();
      if (!password) {
        console.warn(`[akun] ${username} belum ada. Isi ${env} di Railway Variables.`);
        continue;
      }
      if (password.length < MIN_PASSWORD) {
        console.warn(`[akun] ${username} belum dibuat: ${env} kurang dari ${MIN_PASSWORD} karakter.`);
        continue;
      }
      await requireDb()
        .insert(users)
        .values({ username, password: await bcrypt.hash(password, 12), role, failedAttempts: 0 })
        .onConflictDoNothing();
      console.log(`[akun] ${username} dibuat`);
    } catch (error) {
      console.error(`[akun] ${username} gagal dibuat:`, error);
    }
  }
}
