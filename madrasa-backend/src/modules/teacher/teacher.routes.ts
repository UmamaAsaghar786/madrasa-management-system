import { FastifyPluginAsync } from "fastify";
import { teacherController } from "./teacher.controller";
import { verifyAuth, requireRole } from "../../middlewares/auth.middleware";
import { CreateTeacherBody, UpdateTeacherBody, UpdateTeacherStatusBody, TeacherParams, TeacherQuery } from "./teacher.schema";

const teacherRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.addHook("onRequest", verifyAuth);

  fastify.get("/", {
    onRequest: [requireRole("admin", "qari")],
    schema: { tags: ["2. Teachers (Qaris)"], querystring: TeacherQuery, security: [{ bearerAuth: [] }] },
    handler: teacherController.list,
  });

  fastify.get("/:id", {
    onRequest: [requireRole("admin", "qari")],
    schema: { tags: ["2. Teachers (Qaris)"], params: TeacherParams, security: [{ bearerAuth: [] }] },
    handler: teacherController.getById,
  });

  fastify.post("/", {
    onRequest: [requireRole("admin")],
    schema: { tags: ["2. Teachers (Qaris)"], body: CreateTeacherBody, security: [{ bearerAuth: [] }] },
    handler: teacherController.create,
  });

  fastify.patch("/:id", {
    onRequest: [requireRole("admin")],
    schema: { tags: ["2. Teachers (Qaris)"], params: TeacherParams, body: UpdateTeacherBody, security: [{ bearerAuth: [] }] },
    handler: teacherController.update,
  });

  fastify.patch("/:id/status", {
    onRequest: [requireRole("admin")],
    schema: { tags: ["2. Teachers (Qaris)"], params: TeacherParams, body: UpdateTeacherStatusBody, security: [{ bearerAuth: [] }] },
    handler: teacherController.updateStatus,
  });

  fastify.delete("/:id", {
    onRequest: [requireRole("admin")],
    schema: { tags: ["2. Teachers (Qaris)"], params: TeacherParams, security: [{ bearerAuth: [] }] },
    handler: teacherController.remove,
  });
};

export default teacherRoutes;