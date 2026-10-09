import { FastifyRequest, FastifyReply } from "fastify";
import { authService } from "../auth/auth.service";
import { otpService } from "./otp.service";
import { success } from "../../core/http/response";
import { RequestOtpBodyType } from "./otp.schema";

export const otpController = {
  async resend(request: FastifyRequest<{ Body: RequestOtpBodyType }>, reply: FastifyReply) {
    const user = await authService.findUserByEmail(request.body.email);
    await otpService.generateAndSend(user.id, user.email!, "login");
    return success(reply, { message: "OTP sent" });
  },
};