import { FastifyPluginAsync } from "fastify";
import { otpController } from "./otp.controller";
import { RequestOtpBody } from "./otp.schema";

const otpRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.post("/resend", { schema: { tags: ["0. Auth"], body: RequestOtpBody }, handler: otpController.resend });
};

export default otpRoutes;