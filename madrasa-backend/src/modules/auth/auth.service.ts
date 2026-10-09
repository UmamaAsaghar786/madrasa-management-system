import { authRepository } from "./auth.repository";
import { otpService } from "../otp/otp.service";
import { hashPassword, verifyPassword } from "../../core/security/hashing";
import { generateAccessToken, verifyToken } from "../../core/security/jwt";
import { UnauthorizedError, NotFoundError } from "../../core/errors/AppError";

export const authService = {
  async findUserByEmail(email: string) {
    const user = await authRepository.findByEmail(email);
    if (!user) throw new NotFoundError("User not found");
    return user;
  },

  // Seeds the hardcoded admin on first boot if not already present
  async ensureSeedAdmin() {
    const existing = await authRepository.findByEmail("umamaasghar786@gmail.com");
    if (existing) return existing;
    const passwordHash = await hashPassword("admin123");
    const [admin] = await authRepository.insert({
      fullName: "Umama Asghar",
      email: "umamaasghar786@gmail.com",
      passwordHash,
    });
    console.log("✅ Seeded default admin:", admin.email);
    return admin;
  },

  // Direct login verification
  async login(email: string, password: string) {
    const user = await authRepository.findByEmail(email);
    if (!user) throw new UnauthorizedError("Invalid email or password");

    const isValid = await verifyPassword(user.passwordHash, password);
    if (!isValid) throw new UnauthorizedError("Invalid email or password");

    return user;
  },

  // Step 2: verify OTP for OTP-based login if required
  async completeLoginWithOtp(email: string, code: string) {
    const user = await authRepository.findByEmail(email);
    if (!user) throw new UnauthorizedError("Invalid request");

    await otpService.verify(user.id, code, "login");
    return user;
  },

  async forgotPassword(email: string) {
    const user = await authRepository.findByEmail(email);
    if (!user) throw new NotFoundError("یہ ای میل رجسٹرڈ نہیں");
    await otpService.generateAndSend(user.id, user.email!, "password_reset");
    return { email: user.email };
  },

  async verifyResetOtp(fastify: any, email: string, code: string) {
    const user = await authRepository.findByEmail(email);
    if (!user) throw new UnauthorizedError("Invalid request");
    await otpService.verify(user.id, code, "password_reset");
    // short-lived (15 min) reset token proving OTP was verified
    return generateAccessToken(fastify, { id: user.id, email: user.email!, role: "reset" });
  },

  async resetPassword(email: string, resetToken: string, newPassword: string, fastify: any) {
    const user = await authRepository.findByEmail(email);
    if (!user) throw new NotFoundError("User not found");
    const payload = verifyToken(fastify, resetToken);
    if (payload.email !== email) throw new UnauthorizedError("Invalid reset token");
    const passwordHash = await hashPassword(newPassword);
    await authRepository.updatePassword(user.id, passwordHash);
    return true;
  },
};