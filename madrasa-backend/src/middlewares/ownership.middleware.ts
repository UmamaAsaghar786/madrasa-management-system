import { FastifyRequest } from "fastify";
import { ForbiddenError } from "../core/errors/AppError";

// Generic ownership check factory — pass a function that fetches the resource's owner id
export function requireOwnership(getOwnerId: (request: FastifyRequest) => Promise<string | null>) {
  return async (request: FastifyRequest) => {
    const user = request.user as { id: string; role: string };
    if (user.role === "admin") return; // admin bypasses ownership checks

    const ownerId = await getOwnerId(request);
    if (ownerId !== user.id) {
      throw new ForbiddenError("You do not have access to this resource");
    }
  };
}