import Database from "better-sqlite3";

let db: Database.Database;

try {
  db = new Database("db.sqlite");

  // simple health check
  db.prepare("SELECT 1").get();

  console.log("✅ Database connected successfully");
} catch (error) {
  console.error("❌ Database connection failed", error);
  process.exit(1); // stop app if DB fails
}

export default db;