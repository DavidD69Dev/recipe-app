// src/migrate.js
import { database } from "./config/database.js";

async function migrate() {
  try {
    // Crée la table si elle n'existe pas
    await database.execute(`
      CREATE TABLE IF NOT EXISTS "favorites" (
        "id" serial PRIMARY KEY NOT NULL,
        "user_id" text NOT NULL,
        "recipe_id" integer NOT NULL,
        "title" text NOT NULL,
        "image" text,
        "cook_time" text,
        "servings" text,
        "created_at" timestamp DEFAULT now()
      );
    `);

    console.log("✅ Table 'favorites' ready!");
  } catch (err) {
    console.error("❌ Migration failed:", err);
  }
}

migrate();
