const fs = require("fs");
const path = require("path");
const { Client } = require("pg");

async function main() {
    const DATABASE_URL = process.env.DATABASE_URL;
    if (!DATABASE_URL) {
        console.error("DATABASE_URL is required for migrations");
        process.exit(1);
    }

    const migrationPath = path.join(__dirname, "..", "migrations", "001_create_items.sql");
    const sql = fs.readFileSync(migrationPath, "utf8");

    const client = new Client({connectionString: DATABASE_URL});
    await client.connect();

    try {
        console.log("Running migration: 001_create_items.sql");
        await client.query(sql);
        console.log("Migration complete.");
    } finally {
        await client.end();
    }
}

main().catch((err) => {
    console.error("Migration failed", err);
    process.exit(1);
});