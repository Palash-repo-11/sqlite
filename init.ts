import db from "./db";

function initDB() {
    try {
        db.prepare(`
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `).run();

        console.log("✅ Database initialized & tables created");
    } catch (error) {
        console.error("❌ DB initialization failed", error);
        process.exit(1);
    }
}
initDB()