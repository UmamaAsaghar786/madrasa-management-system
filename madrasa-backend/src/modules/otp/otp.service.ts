import { otpRepository } from "./otp.repository";
import { hashPassword, verifyPassword } from "../../core/security/hashing";
import { emailService } from "../../services/email.service";
import { TooManyRequestsError, UnauthorizedError } from "../../core/errors/AppError";
import { randomInt } from "node:crypto";

const OTP_EXPIRY_MINUTES = 10;
const MAX_ATTEMPTS = 5;

export const otpService = {
  async generateAndSend(userId: string, email: string, purpose: "login" | "password_reset") {
    const code = randomInt(100000, 999999).toString(); // 6-digit code
    const codeHash = await hashPassword(code); // reuse the same scrypt hashing — OTP never stored in plain text
    const expiresAt = new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000);

    await otpRepository.insert(userId, codeHash, purpose, expiresAt);
    await emailService.sendOtpEmail(email, code);
  },

  async verify(userId: string, submittedCode: string, purpose: "login" | "password_reset") {
    const record = await otpRepository.findActiveByUser(userId, purpose);
    if (!record) throw new UnauthorizedError("No active OTP found or it has expired");

    if (record.attemptCount >= MAX_ATTEMPTS) {
      throw new TooManyRequestsError("Too many incorrect attempts — request a new code");
    }

    const isValid = await verifyPassword(record.codeHash, submittedCode);
    if (!isValid) {
      await otpRepository.incrementAttempts(record.id, record.attemptCount);
      throw new UnauthorizedError("Invalid verification code");
    }

    await otpRepository.markUsed(record.id);
    return true;
  },
};