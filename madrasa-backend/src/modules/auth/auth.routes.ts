import { FastifyPluginAsync } from "fastify";
import { authController } from "./auth.controller";
import {
  LoginBody,
  VerifyLoginOtpBody,
  ForgotPasswordBody,
  VerifyResetOtpBody,
  ResetPasswordBody,
} from "./auth.schema";

const authRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.post("/login", { schema: { tags: ["0. Auth"], body: LoginBody }, handler: authController.login });
  fastify.post("/verify-otp", { schema: { tags: ["0. Auth"], body: VerifyLoginOtpBody }, handler: authController.verifyOtp });
  fastify.post("/forgot-password", { schema: { tags: ["0. Auth"], body: ForgotPasswordBody }, handler: authController.forgotPassword });
  fastify.post("/verify-reset-otp", { schema: { tags: ["0. Auth"], body: VerifyResetOtpBody }, handler: authController.verifyResetOtp });
  fastify.post("/reset-password", { schema: { tags: ["0. Auth"], body: ResetPasswordBody }, handler: authController.resetPassword });
};

export default authRoutes;