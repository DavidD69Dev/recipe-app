// src/test-connection.js
import { database } from "./config/database.js";

async function testConnection() {
  try {
    const res = await database.execute("SELECT 1"); // ✅ execute() et non query()
    console.log("✅ Connected to DB:", res);
  } catch (err) {
    console.error("❌ DB connection failed:", err);
  }
}

testConnection();
