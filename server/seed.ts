import "dotenv/config";
import { requireDb } from "./db";
import { users } from "@shared/schema";
import * as bcrypt from "bcrypt";

async function seed() {
  console.log("🌱 Starting database seed...");

  try {
    const existingUsers = await requireDb().select().from(users);

    if (existingUsers.length > 0) {
      console.log("⚠️  Users already exist. Skipping seed.");
      console.log(`Found ${existingUsers.length} existing users`);
      return;
    }

    const plainPassword = process.env.SEED_ADMIN_PASSWORD?.trim();
    if (!plainPassword || plainPassword.length < 12) {
      throw new Error("Isi SEED_ADMIN_PASSWORD (minimal 12 karakter) sebelum menjalankan seed");
    }
    const adminPassword = await bcrypt.hash(plainPassword, 12);
    await requireDb()
      .insert(users)
      .values({
        username: "admin",
        password: adminPassword,
        role: "admin_main",
        failedAttempts: 0,
      })
      .returning();

    console.log("✅ Created admin user");
    console.log("   Username: admin");
    console.log("\n🎉 Database seed completed successfully!");
  } catch (error) {
    console.error("❌ Seed failed:", error);
    throw error;
  }
}

seed()
  .then(() => {
    console.log("\n✨ Seed script finished");
    process.exit(0);
  })
  .catch((error) => {
    console.error("\n💥 Seed script failed:", error);
    process.exit(1);
  });
