import { db } from "../../db/client";
import { otpCodes } from "../../db/schema";
import { eq, and, gt, isNull, desc } from "drizzle-orm";

export const otpRepository = {
  insert(userId: string, codeHash: string, purpose: "login" | "password_reset", expiresAt: Date) {
    return db.insert(otpCodes).values({ userId, codeHash, purpose, expiresAt }).returning();
  },

  findActiveByUser(userId: string, purpose: "login" | "password_reset") {
    return db.query.otpCodes.findFirst({
      where: and(
        eq(otpCodes.userId, userId),
        eq(otpCodes.purpose, purpose),
        isNull(otpCodes.usedAt),
        gt(otpCodes.expiresAt, new Date())
      ),
      orderBy: (o, { desc }) => desc(o.createdAt),
    });
  },

  markUsed(id: string) {
    return db.update(otpCodes).set({ usedAt: new Date() }).where(eq(otpCodes.id, id)).returning();
  },

  incrementAttempts(id: string, currentCount: number) {
    return db.update(otpCodes).set({ attemptCount: currentCount + 1 }).where(eq(otpCodes.id, id)).returning();
  },
};