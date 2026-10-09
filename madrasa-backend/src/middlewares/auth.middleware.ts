import { FastifyRequest, FastifyReply } from "fastify";
import { ForbiddenError } from "../core/errors/AppError";

// Delegates to the fastify.authenticate decorator registered by jwt.plugin.ts
export async function verifyAuth(request: FastifyRequest, reply: FastifyReply) {
  await request.server.authenticate(request, reply);
}

export function requireRole(...allowedRoles: string[]) {
  return async (request: FastifyRequest) => {
    const user = request.user as { role: string };
    if (!user || !allowedRoles.includes(user.role)) {
      throw new ForbiddenError(`Requires role: ${allowedRoles.join(" or ")}`);
    }
  };
}