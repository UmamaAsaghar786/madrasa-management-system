import { scrypt, randomBytes, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const scryptAsync = promisify(scrypt);

export async function hashPassword(plain: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const derivedKey = (await scryptAsync(plain, salt, 64)) as Buffer;
  return `${salt}:${derivedKey.toString("hex")}`;
}

export async function verifyPassword(storedHash: string, plain: string): Promise<boolean> {
  if (!storedHash || !storedHash.includes(":")) {
    return false;
  }
  const [salt, originalHash] = storedHash.split(":");
  if (!salt || !originalHash) return false;
  const originalHashBuffer = Buffer.from(originalHash, "hex");
  const derivedKey = (await scryptAsync(plain, salt, 64)) as Buffer;
  if (originalHashBuffer.length !== derivedKey.length) {
    return false;
  }
  return timingSafeEqual(originalHashBuffer, derivedKey);
}