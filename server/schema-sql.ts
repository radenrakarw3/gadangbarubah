/**
 * Struktur tabel, selaras dengan shared/schema.ts. Dijalankan saat server start.
 * Semua perintah memakai IF NOT EXISTS, jadi aman di database baru maupun yang sudah berisi.
 */
export const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS "users" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"username" text NOT NULL,
	"password" text NOT NULL,
	"role" varchar(20) DEFAULT 'admin_main' NOT NULL,
	"failed_attempts" integer DEFAULT 0 NOT NULL,
	"locked_until" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "users_username_unique" UNIQUE("username")
);

CREATE TABLE IF NOT EXISTS "menu_categories" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name_id" text NOT NULL,
	"name_en" text NOT NULL,
	"slug" varchar(80) NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "menu_categories_slug_unique" UNIQUE("slug")
);

CREATE TABLE IF NOT EXISTS "session" (
	"sid" varchar PRIMARY KEY NOT NULL,
	"sess" json NOT NULL,
	"expire" timestamp (6) NOT NULL
);

CREATE TABLE IF NOT EXISTS "reservations" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"nama_lengkap" text NOT NULL,
	"no_whatsapp" text NOT NULL,
	"email" text,
	"outlet" varchar(80),
	"tanggal_reservasi" date NOT NULL,
	"waktu_reservasi" varchar(5) NOT NULL,
	"jumlah_tamu" integer NOT NULL,
	"tipe_meja" varchar(20) DEFAULT 'reguler' NOT NULL,
	"catatan" text,
	"status" varchar(20) DEFAULT 'pending' NOT NULL,
	"confirmed_at" timestamp,
	"arrived_at" timestamp,
	"dining_at" timestamp,
	"completed_at" timestamp,
	"cancelled_at" timestamp,
	"customer_notify_ok" boolean,
	"customer_notify_error" text,
	"customer_notify_at" timestamp,
	"staff_notify_ok" boolean,
	"staff_notify_error" text,
	"staff_notify_at" timestamp,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "catering_inquiries" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"nama" text NOT NULL,
	"no_whatsapp" text NOT NULL,
	"email" text,
	"tanggal_event" text NOT NULL,
	"event_detail" text NOT NULL,
	"lokasi_event" text NOT NULL,
	"tipe_layanan" varchar(40) NOT NULL,
	"pax" integer NOT NULL,
	"source" varchar(20) DEFAULT 'acara' NOT NULL,
	"status" varchar(20) DEFAULT 'pending' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "whats_on_articles" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"slug" varchar(120) NOT NULL,
	"title_id" text NOT NULL,
	"title_en" text NOT NULL,
	"excerpt_id" text NOT NULL,
	"excerpt_en" text NOT NULL,
	"content_id" text NOT NULL,
	"content_en" text NOT NULL,
	"category_id" text NOT NULL,
	"category_en" text NOT NULL,
	"image_path" text,
	"published_at" date NOT NULL,
	"is_published" boolean DEFAULT true NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "whats_on_articles_slug_unique" UNIQUE("slug")
);

CREATE TABLE IF NOT EXISTS "uploaded_files" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"mime_type" varchar(80) NOT NULL,
	"size" integer NOT NULL,
	"data" "bytea" NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "site_media_assets" (
	"key" varchar(80) PRIMARY KEY NOT NULL,
	"image_path" text NOT NULL,
	"label" text NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "campaigns" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" text NOT NULL,
	"image_path" text NOT NULL,
	"status" varchar(10) DEFAULT 'inactive' NOT NULL,
	"valid_from" timestamp NOT NULL,
	"valid_until" timestamp NOT NULL,
	"view_count" integer DEFAULT 0 NOT NULL,
	"created_by" varchar NOT NULL REFERENCES "users"("id"),
	"created_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "menu_items" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"category_id" varchar NOT NULL REFERENCES "menu_categories"("id"),
	"name_id" text NOT NULL,
	"name_en" text NOT NULL,
	"description_id" text NOT NULL,
	"description_en" text NOT NULL,
	"image_path" text NOT NULL,
	"tag" varchar(40),
	"is_featured" boolean DEFAULT false NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "site_texts" (
	"key" varchar(120) PRIMARY KEY NOT NULL,
	"value_id" text NOT NULL,
	"value_en" text NOT NULL,
	"updated_by" varchar REFERENCES "users"("id") ON DELETE SET NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "seed_runs" (
	"name" varchar(80) PRIMARY KEY NOT NULL,
	"applied_at" timestamp DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS "session_expire_idx" ON "session" ("expire");

CREATE INDEX IF NOT EXISTS "reservations_outlet_date_idx" ON "reservations" ("outlet", "tanggal_reservasi");
`;
