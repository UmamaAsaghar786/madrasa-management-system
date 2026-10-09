import { FastifyPluginAsync } from "fastify";
import { leaveController } from "./leave.controller";
import { verifyAuth, requireRole } from "../../middlewares/auth.middleware";
import { CreateStudentLeaveBody, DecideLeaveBody, LeaveParams, LeaveQuery } from "./leave.schema";

const leaveRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.addHook("onRequest", verifyAuth);

  fastify.get("/", { onRequest: [requireRole("admin", "qari")], schema: { tags: ["6. Leave Management"], querystring: LeaveQuery, security: [{ bearerAuth: [] }] }, handler: leaveController.list });
  fastify.post("/", { onRequest: [requireRole("admin", "qari", "parent")], schema: { tags: ["6. Leave Management"], body: CreateStudentLeaveBody, security: [{ bearerAuth: [] }] }, handler: leaveController.create });
  fastify.patch("/:id/decide", { onRequest: [requireRole("admin", "qari")], schema: { tags: ["6. Leave Management"], params: LeaveParams, body: DecideLeaveBody, security: [{ bearerAuth: [] }] }, handler: leaveController.decide });
};

export default leaveRoutes;