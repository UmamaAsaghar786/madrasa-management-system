import { db } from "../../db/client";
import { users } from "../../db/schema";
import { eq } from "drizzle-orm";

export const authRepository = {
  findByEmail(email: string) {
    return db.query.users.findFirst({ where: eq(users.email, email) });
  },
  insert(data: any) {
    return db.insert(users).values(data).returning();
  },
  updatePassword(id: string, passwordHash: string) {
    return db.update(users).set({ passwordHash }).where(eq(users.id, id)).returning();
  },
};