
import { drizzle } from "drizzle-orm/mysql2";
import { migrate } from "drizzle-orm/mysql2/migrator";
import { createPool } from "mysql2/promise";
import * as schema from "./schema";
import { fileURLToPath } from "node:url";

export async function runMigrations() {
  const url = process.env.DATABASE_URL;

  if (!url) {
    throw new Error("DATABASE_URL is required");
  }

  const pool = createPool({
    uri: url,
    allowPublicKeyRetrieval: true,
  });

  try {
    await migrate(drizzle(pool, { schema, mode: "default" }), {
      migrationsFolder: fileURLToPath(
        new URL("../../drizzle", import.meta.url)
      ),
    });

    console.log("Database migration completed successfully.");
  } finally {
    await pool.end();
  }
}

// Jalankan migrasi hanya ketika file dieksekusi langsung.
if (import.meta.main) {
  runMigrations().catch((error) => {
    console.error("Migration failed:", error);
    process.exit(1);
  });
}
