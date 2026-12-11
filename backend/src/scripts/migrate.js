import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import pool from "../config/database.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const migrationsPath = path.join(__dirname, "../../migrations");

const runMigrations = async () => {
    const client = await pool.connect();

    try {
        await client.query(`
            CREATE TABLE IF NOT EXISTS schema_migrations (
                id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                filename VARCHAR(255) NOT NULL UNIQUE,
                applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
            );
        `);

        const files = fs
            .readdirSync(migrationsPath)
            .filter(
                (file) =>
                    file.endsWith(".sql") &&
                    file !== "0_schema_migrations.sql"
            )
            .sort((a, b) => {
                const numA = parseInt(a.match(/^\d+/)?.[0] || "0");
                const numB = parseInt(b.match(/^\d+/)?.[0] || "0");

                return numA - numB;
            });

        const { rows } = await client.query(
            "SELECT filename FROM schema_migrations"
        );

        const appliedMigrations = new Set(
            rows.map((row) => row.filename)
        );

        for (const file of files) {
            if (appliedMigrations.has(file)) {
                console.log(`⏭️  Skipping ${file}`);
                continue;
            }

            const sql = fs.readFileSync(
                path.join(migrationsPath, file),
                "utf8"
            );

            console.log(`🚀 Running ${file}`);

            await client.query("BEGIN");

            try {
                await client.query(sql);

                await client.query(
                    `INSERT INTO schema_migrations (filename)
                     VALUES ($1)`,
                    [file]
                );

                await client.query("COMMIT");

                console.log(`✅ Completed ${file}`);
            } catch (error) {
                await client.query("ROLLBACK");
                throw error;
            }
        }

        console.log("🎉 Database migrations completed successfully");
    } catch (error) {
        console.error("❌ Migration failed:", error.message);
        process.exitCode = 1;
    } finally {
        client.release();
        await pool.end();
    }
};

runMigrations();