import { FastifyPluginAsync } from "fastify";
import { admissionController } from "./admission.controller";
import { verifyAuth, requireRole } from "../../middlewares/auth.middleware";
import { CreateAdmissionBody, DecideAdmissionBody, AdmissionParams, AdmissionQuery } from "./admission.schema";

const admissionRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.addHook("onRequest", verifyAuth);

  // status query param drives the three UI screens: ?status=pending | approved | rejected
  fastify.get("/", { onRequest: [requireRole("admin")], schema: { tags: ["8. Admissions"], querystring: AdmissionQuery, security: [{ bearerAuth: [] }] }, handler: admissionController.list });
  fastify.get("/:id", { onRequest: [requireRole("admin")], schema: { tags: ["8. Admissions"], params: AdmissionParams, security: [{ bearerAuth: [] }] }, handler: admissionController.getById });
  fastify.post("/", { schema: { tags: ["8. Admissions"], body: CreateAdmissionBody }, handler: admissionController.create }); // public — parents submit without login
  fastify.patch("/:id/decide", { onRequest: [requireRole("admin")], schema: { tags: ["8. Admissions"], params: AdmissionParams, body: DecideAdmissionBody, security: [{ bearerAuth: [] }] }, handler: admissionController.decide });
};

export default admissionRoutes;