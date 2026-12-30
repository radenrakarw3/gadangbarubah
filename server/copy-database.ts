/**
 * Salin semua data dari database lama (Neon) ke Postgres Railway.
 *
 *   SOURCE_DATABASE_URL=<database lama> DATABASE_URL=<database baru> npm run db:copy
 *
 * Database lama hanya dibaca. Isi database baru DIGANTI, jadi script berhenti kalau
 * sudah ada reservasi atau inquiry di sana, kecuali dijalankan dengan `-- --replace`.
 */
import "dotenv/config";
import pg from "pg";
import { SCHEMA_SQL } from "./schema-sql";

// Tanggal disalin sebagai teks apa adanya supaya tidak bergeser zona waktu
for (const oid of [1082, 1114, 1184]) pg.types.setTypeParser(oid, (value) => value);

// Urutan mengikuti relasi antar-tabel. Session login sengaja tidak disalin.
const TABLES = [
  "users",
  "menu_categories",
  "menu_items",
  "reservations",
  "catering_inquiries",
  "campaigns",
  "whats_on_articles",
  "uploaded_files",
  "site_media_assets",
  "site_texts",
];

async function columnsOf(client: pg.PoolClient, table: string): Promise<string[]> {
  const { rows } = await client.query(
    `SELECT column_name FROM information_schema.columns
     WHERE table_schema = 'public' AND table_name = $1 ORDER BY ordinal_position`,
    [table],
  );
  return rows.map((row) => row.column_name);
}

async function countOf(client: pg.PoolClient, table: string): Promise<number> {
  const { rows } = await client.query(`SELECT COUNT(*)::int AS n FROM "${table}"`);
  return rows[0].n;
}

async function main() {
  const sourceUrl = process.env.SOURCE_DATABASE_URL?.trim();
  const targetUrl = process.env.DATABASE_URL?.trim();
  if (!sourceUrl || !targetUrl) throw new Error("Isi SOURCE_DATABASE_URL dan DATABASE_URL");
  const [sourceAt, targetAt] = [new URL(sourceUrl), new URL(targetUrl)];
  if (sourceAt.host === targetAt.host && sourceAt.pathname === targetAt.pathname) {
    throw new Error("Database lama dan baru sama");
  }

  const sourcePool = new pg.Pool({ connectionString: sourceUrl, max: 1 });
  const targetPool = new pg.Pool({ connectionString: targetUrl, max: 1 });
  const source = await sourcePool.connect();
  const target = await targetPool.connect();

  try {
    await source.query("BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY");
    await target.query(SCHEMA_SQL);

    if (!process.argv.includes("--replace")) {
      const existing =
        (await countOf(target, "reservations")) + (await countOf(target, "catering_inquiries"));
      if (existing > 0) {
        throw new Error(
          `Database baru sudah berisi ${existing} reservasi/inquiry. Pakai --replace hanya kalau data itu boleh hilang.`,
        );
      }
    }

    await target.query("BEGIN");
    await target.query(`TRUNCATE ${TABLES.map((t) => `"${t}"`).join(", ")}`);

    for (const table of TABLES) {
      const sourceColumns = await columnsOf(source, table);
      if (sourceColumns.length === 0) {
        console.log(`- ${table}: tidak ada di database lama, dilewati`);
        continue;
      }
      const targetColumns = new Set(await columnsOf(target, table));
      const columns = sourceColumns.filter((column) => targetColumns.has(column));
      const skipped = sourceColumns.filter((column) => !targetColumns.has(column));
      if (skipped.length) console.warn(`  ! ${table}: kolom tidak disalin: ${skipped.join(", ")}`);

      const list = columns.map((column) => `"${column}"`).join(", ");
      const holes = columns.map((_, index) => `$${index + 1}`).join(", ");
      const { rows } = await source.query(`SELECT ${list} FROM "${table}"`);
      for (const row of rows) {
        await target.query(
          `INSERT INTO "${table}" (${list}) VALUES (${holes})`,
          columns.map((column) => row[column]),
        );
      }

      const [before, after] = [await countOf(source, table), await countOf(target, table)];
      if (before !== after) throw new Error(`${table}: lama ${before} baris, baru ${after} baris`);
      console.log(`- ${table}: ${after} baris`);
    }

    await target.query("COMMIT");
    console.log("Selesai. Semua jumlah baris cocok.");
  } catch (error) {
    await target.query("ROLLBACK").catch(() => {});
    throw error;
  } finally {
    await source.query("ROLLBACK").catch(() => {});
    source.release();
    target.release();
    await sourcePool.end();
    await targetPool.end();
  }
}

main().catch((error) => {
  console.error("Gagal menyalin data:", error instanceof Error ? error.message : error);
  process.exit(1);
});
