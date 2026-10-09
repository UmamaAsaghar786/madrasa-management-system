import { FastifyReply } from "fastify";

export function success<T>(reply: FastifyReply, data: T, statusCode = 200) {
  return reply.status(statusCode).send({
    success: true,
    data,
  });
}

export function failure(reply: FastifyReply, statusCode = 500, code = "INTERNAL_ERROR", message = "An error occurred") {
  return reply.status(statusCode).send({
    success: false,
    error: {
      code,
      message,
    },
  });
}
