import "dotenv/config";

export const env = {
  DATABASE_URL: process.env.DATABASE_URL || "postgresql://postgres:1234@localhost:5432/madrasa_db",
  PORT: Number(process.env.PORT) || 4000,
  JWT_SECRET: process.env.JWT_SECRET || "madrasa-secret-jwt-key-2025-secure-token",
  EMAIL_USER: process.env.EMAIL_USER || "umamaasghar786@gmail.com",
  EMAIL_PASS: process.env.EMAIL_PASS || "xdod avdv zein qwyh",
  NODE_ENV: process.env.NODE_ENV || "development",
};
