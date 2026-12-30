import "dotenv/config";
import pg from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "@shared/schema";
import { isProduction } from "./env";
import { SCHEMA_SQL } from "./schema-sql";

/**
 * RAILWAY_DATABASE_URL (Postgres Railway) didahulukan. Di production, DATABASE_URL masih menyimpan
 * alamat database lama supaya datanya bisa disalin; lihat docs/pindah-ke-railway.md.
 */
const databaseUrl = (process.env.RAILWAY_DATABASE_URL || process.env.DATABASE_URL)?.trim();

if (!databaseUrl) {
  if (isProduction()) {
    throw new Error("DATABASE_URL must be set. Did you forget to provision a database?");
  }
  console.warn(
    "[dev] DATABASE_URL tidak di-set — fitur database/API tidak aktif sampai .env diisi",
  );
}

/** Postgres biasa (Railway). Dipakai bersama oleh Drizzle dan session store. */
export const pool = databaseUrl
  ? new pg.Pool({
      connectionString: databaseUrl,
      max: 10,
      connectionTimeoutMillis: 10_000,
      idleTimeoutMillis: 30_000,
    })
  : null;

// Koneksi idle yang putus tidak boleh mematikan server
pool?.on("error", (error) => {
  console.error("[db] koneksi idle terputus:", error.message);
});

export const db = pool ? drizzle(pool, { schema }) : null;

export function requireDb() {
  if (!db) {
    throw new Error("DATABASE_URL must be set. Tambahkan connection string Postgres ke file .env");
  }
  return db;
}

/** Buat tabel yang belum ada. Aman dijalankan berulang; tidak mengubah tabel yang sudah ada. */
export async function ensureSchema(): Promise<void> {
  if (!pool) return;
  // Jaringan privat Railway bisa belum siap beberapa detik setelah kontainer menyala
  for (let attempt = 1; ; attempt++) {
    try {
      await pool.query(SCHEMA_SQL);
      return;
    } catch (error) {
      if (attempt === 5) throw error;
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  }
}

export async function isDatabaseHealthy(): Promise<boolean> {
  if (!pool) return false;
  try {
    await pool.query("SELECT 1");
    return true;
  } catch (error) {
    console.error("[db] health check gagal:", error);
    return false;
  }
}
