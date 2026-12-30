import "dotenv/config";
import { eq } from "drizzle-orm";
import * as bcrypt from "bcrypt";
import { requireDb } from "./db";
import { users } from "@shared/schema";

const OUTLET_STAFF = [
  {
    username: "reservasi_cikarang",
    role: "admin_cikarang" as const,
  },
  {
    username: "reservasi_bintaro",
    role: "admin_bintaro" as const,
  },
];

async function seedOutletStaff() {
  console.log("🌱 Seeding akun staff reservasi per outlet...");

  for (const staff of OUTLET_STAFF) {
    const [existing] = await requireDb()
      .select()
      .from(users)
      .where(eq(users.username, staff.username))
      .limit(1);

    if (existing) {
      console.log(`  ⏭️  ${staff.username} sudah ada (role: ${existing.role})`);
      continue;
    }

    const envKey = `SEED_PASSWORD_${staff.role.toUpperCase()}`;
    const password = process.env[envKey]?.trim();
    if (!password || password.length < 12) {
      throw new Error(`Isi ${envKey} (minimal 12 karakter) sebelum menjalankan seed`);
    }
    const hashed = await bcrypt.hash(password, 12);

    await requireDb().insert(users).values({
      username: staff.username,
      password: hashed,
      role: staff.role,
      failedAttempts: 0,
    });

    console.log(`  ✅ Dibuat: ${staff.username} (${staff.role})`);
    console.log(`     Login: /kelola-reservasi/${staff.role === "admin_cikarang" ? "cikarang" : "bintaro"}`);
  }

  console.log("\n✨ Seed staff reservasi selesai");
}

seedOutletStaff()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("❌ Seed staff gagal:", err);
    process.exit(1);
  });
