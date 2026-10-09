import { defineConfig } from "drizzle-kit";
import "dotenv/config";

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",        // ← this line is required and must be exactly this
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});