import { FastifyRequest, FastifyReply } from "fastify";
import { authService } from "./auth.service";
import { generateAccessToken, generateRefreshToken } from "../../core/security/jwt";
import { success } from "../../core/http/response";
import {
  LoginBodyType,
  VerifyLoginOtpBodyType,
  ForgotPasswordBodyType,
  VerifyResetOtpBodyType,
  ResetPasswordBodyType,
} from "./auth.schema";

export const authController = {
  async login(request: FastifyRequest<{ Body: LoginBodyType }>, reply: FastifyReply) {
    const user = await authService.login(request.body.email, request.body.password);

    const payload = { id: user.id, email: user.email!, role: (user as any).role ?? "admin" };
    const accessToken = generateAccessToken(request.server, payload);
    const refreshToken = generateRefreshToken(request.server, payload);

    // Refresh token → httpOnly cookie (not readable by JS, protects against XSS theft)
    reply.setCookie("refresh_token", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });

    // Access token → returned in JSON body, client stores it (sessionStorage/localStorage)
    return success(reply, { accessToken, user: payload });
  },

  async verifyOtp(request: FastifyRequest<{ Body: VerifyLoginOtpBodyType }>, reply: FastifyReply) {
    const user = await authService.completeLoginWithOtp(request.body.email, request.body.code);

    const payload = { id: user.id, email: user.email!, role: (user as any).role ?? "admin" };
    const accessToken = generateAccessToken(request.server, payload);
    const refreshToken = generateRefreshToken(request.server, payload);

    reply.setCookie("refresh_token", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });

    return success(reply, { accessToken, user: payload });
  },

  async forgotPassword(request: FastifyRequest<{ Body: ForgotPasswordBodyType }>, reply: FastifyReply) {
    const result = await authService.forgotPassword(request.body.email);
    return success(reply, result);
  },

  async verifyResetOtp(request: FastifyRequest<{ Body: VerifyResetOtpBodyType }>, reply: FastifyReply) {
    const resetToken = await authService.verifyResetOtp(request.server, request.body.email, request.body.code);
    return success(reply, { resetToken });
  },

  async resetPassword(request: FastifyRequest<{ Body: ResetPasswordBodyType }>, reply: FastifyReply) {
    await authService.resetPassword(request.body.email, request.body.resetToken, request.body.newPassword, request.server);
    return success(reply, { message: "Password reset successful" });
  },
};