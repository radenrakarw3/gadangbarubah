/**
 * Salin semua data dari database lama (Neon) ke Postgres Railway.
 *
 *   SOURCE_DATABASE_URL=<database lama> DATABASE_URL=<database baru> npm run db:copy
 *
 * Database lama hanya dibaca. Tanpa opsi, isi database baru DIGANTI, jadi script berhenti
 * kalau sudah ada reservasi atau inquiry di sana. Dua pilihan untuk keadaan itu:
 *   -- --merge    tambahkan data lama; semua data baru dipertahankan
 *   -- --replace  buang data baru
 */
import "dotenv/config";
import pg from "pg";
import { SCHEMA_SQL } from "./schema-sql";

/**
 * Password bawaan ketiga akun ini pernah tersimpan di repo publik, jadi tidak ikut disalin.
 * Nilai "!" (LOCKED_PASSWORD di seed-accounts.ts) tidak bisa dipakai login sampai password baru diisi.
 */
const DEFAULT_ACCOUNTS = new Set(["admin", "reservasi_cikarang", "reservasi_bintaro"]);

/** Contoh dari menu-seed.ts dan whats-on-seed.ts. Hanya ini yang boleh diganti data lama. */
const SAMPLE_DISHES = ["Tunjang Hotplate", "Dendeng Bakar", "Rendang Daging", "Ayam Pop", "Gulai Kambing", "Dendeng Balado", "Es Tebak", "Nasi Tumpeng", "Menu Saji Gadang"];
const SAMPLE_ARTICLES = ["rendang-gadang-barubah-warisan-rasa-minang", "tips-memilih-paket-katering-acara-kantor", "cara-reservasi-meja-vip-room", "suasana-outlet-cikarang-bintaro"];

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

/**
 * Mode gabung: buang contoh menu dan artikel yang belum pernah diubah, lalu petakan akun dan
 * kategori yang sudah ada di database baru supaya relasinya tetap benar.
 */
async function prepareMerge(source: pg.PoolClient, target: pg.PoolClient) {
  await target.query('DELETE FROM "menu_items" WHERE "created_at" = "updated_at" AND "name_id" = ANY($1)', [SAMPLE_DISHES]);
  await target.query(
    'DELETE FROM "whats_on_articles" WHERE "created_at" = "updated_at" AND "image_path" IS NULL AND "slug" = ANY($1)',
    [SAMPLE_ARTICLES],
  );
  const idMap = new Map<string, string>();
  for (const [table, natural] of [["users", "username"], ["menu_categories", "slug"]]) {
    const old = await source.query(`SELECT "id", "${natural}" AS k FROM "${table}"`);
    const now = await target.query(`SELECT "id", "${natural}" AS k FROM "${table}"`);
    const byKey = new Map(now.rows.map((row) => [row.k, row.id]));
    for (const row of old.rows) if (byKey.has(row.k)) idMap.set(row.id, byKey.get(row.k));
  }
  return idMap;
}

const RELATION_COLUMNS = new Set(["category_id", "created_by", "updated_by"]);

async function countOf(client: pg.PoolClient, table: string): Promise<number> {
  const { rows } = await client.query(`SELECT COUNT(*)::int AS n FROM "${table}"`);
  return rows[0].n;
}

async function main() {
  const sourceUrl = (process.env.SOURCE_DATABASE_URL ||
    (process.env.RAILWAY_DATABASE_URL ? process.env.DATABASE_URL : undefined))?.trim();
  const targetUrl = (process.env.RAILWAY_DATABASE_URL || process.env.DATABASE_URL)?.trim();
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

    const merge = process.argv.includes("--merge");
    if (!merge && !process.argv.includes("--replace")) {
      const existing =
        (await countOf(target, "reservations")) + (await countOf(target, "catering_inquiries"));
      if (existing > 0) {
        throw new Error(
          `Database baru sudah berisi ${existing} reservasi/inquiry. Pakai --merge untuk mempertahankannya, atau --replace kalau data itu boleh hilang.`,
        );
      }
    }

    await target.query("BEGIN");
    if (!merge) await target.query(`TRUNCATE ${TABLES.map((t) => `"${t}"`).join(", ")}`);
    const idMap = merge ? await prepareMerge(source, target) : new Map<string, string>();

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
      if (table === "users") {
        for (const row of rows) if (DEFAULT_ACCOUNTS.has(row.username)) row.password = "!";
      }
      let added = 0;
      for (const row of rows) {
        const result = await target.query(
          `INSERT INTO "${table}" (${list}) VALUES (${holes})${merge ? " ON CONFLICT DO NOTHING" : ""}`,
          columns.map((column) =>
            RELATION_COLUMNS.has(column) ? (idMap.get(row[column]) ?? row[column]) : row[column],
          ),
        );
        added += result.rowCount ?? 0;
      }

      if (table === "whats_on_articles") {
        for (const row of rows) console.log(`    artikel: ${row.title_id} (${String(row.content_id).length} huruf)`);
      }

      if (merge) {
        console.log(`- ${table}: ${added} ditambahkan, ${rows.length - added} sudah ada`);
        continue;
      }

      const [before, after] = [await countOf(source, table), await countOf(target, table)];
      if (before !== after) throw new Error(`${table}: lama ${before} baris, baru ${after} baris`);
      console.log(`- ${table}: ${after} baris`);
    }

    await target.query("COMMIT");
    console.log(merge ? "Selesai. Data lama digabung." : "Selesai. Semua jumlah baris cocok.");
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
