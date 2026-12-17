
require("dotenv").config();

const fs = require("fs");
const path = require("path");
const pool = require("./db");

const migrations = [
  "schema.sql",
  "users.sql",
  "orders.sql",
  "coupons.sql",
  "payments.sql",
  "support.sql",
  "security.sql"
];

async function migrate() {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    for (const file of migrations) {
      const sql = fs.readFileSync(
        path.join(__dirname, file),
        "utf8"
      );

      await client.query(sql);
      console.log(`Executed: ${file}`);
    }

    await client.query("COMMIT");
    console.log("Database migration completed.");
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Migration failed:", error.message);
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }
}

migrate();
