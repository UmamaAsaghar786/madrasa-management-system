import { FastifyPluginAsync } from "fastify";
import { studentController } from "./student.controller";
import { verifyAuth, requireRole } from "../../middlewares/auth.middleware";
import { CreateStudentBody, StudentParams, StudentQuery } from "./student.schema";

const studentRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.addHook("onRequest", verifyAuth);

  fastify.get("/", { onRequest: [requireRole("admin", "qari")], schema: { tags: ["1. Students"], querystring: StudentQuery, security: [{ bearerAuth: [] }] }, handler: studentController.list });
  fastify.get("/:id", { onRequest: [requireRole("admin", "qari")], schema: { tags: ["1. Students"], params: StudentParams, security: [{ bearerAuth: [] }] }, handler: studentController.getById });
  fastify.post("/", { onRequest: [requireRole("admin")], schema: { tags: ["1. Students"], body: CreateStudentBody, security: [{ bearerAuth: [] }] }, handler: studentController.create });
  fastify.patch("/:id", { onRequest: [requireRole("admin")], schema: { tags: ["1. Students"], params: StudentParams, security: [{ bearerAuth: [] }] }, handler: studentController.update });
  fastify.delete("/:id", { onRequest: [requireRole("admin")], schema: { tags: ["1. Students"], params: StudentParams, security: [{ bearerAuth: [] }] }, handler: studentController.remove });
};

export default studentRoutes;