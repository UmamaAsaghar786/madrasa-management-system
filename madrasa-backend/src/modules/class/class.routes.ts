import { FastifyPluginAsync } from "fastify";
import { classController } from "./class.controller";
import { verifyAuth, requireRole } from "../../middlewares/auth.middleware";
import { CreateClassBody, UpdateClassBody, ClassParams, ClassQuery } from "./class.schema";

const classRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.addHook("onRequest", verifyAuth);

  fastify.get("/", { onRequest: [requireRole("admin", "qari")], schema: { tags: ["3. Classes"], querystring: ClassQuery, security: [{ bearerAuth: [] }] }, handler: classController.list });
  fastify.get("/:id", { onRequest: [requireRole("admin", "qari")], schema: { tags: ["3. Classes"], params: ClassParams, security: [{ bearerAuth: [] }] }, handler: classController.getById });
  fastify.post("/", { onRequest: [requireRole("admin")], schema: { tags: ["3. Classes"], body: CreateClassBody, security: [{ bearerAuth: [] }] }, handler: classController.create });
  fastify.patch("/:id", { onRequest: [requireRole("admin")], schema: { tags: ["3. Classes"], params: ClassParams, body: UpdateClassBody, security: [{ bearerAuth: [] }] }, handler: classController.update });
  fastify.delete("/:id", { onRequest: [requireRole("admin")], schema: { tags: ["3. Classes"], params: ClassParams, security: [{ bearerAuth: [] }] }, handler: classController.remove });
};

export default classRoutes;