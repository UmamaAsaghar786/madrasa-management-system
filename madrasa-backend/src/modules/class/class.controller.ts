import { FastifyRequest, FastifyReply } from "fastify";
import { classService } from "./class.service";
import { success } from "../../core/http/response";
import { CreateClassBodyType, UpdateClassBodyType } from "./class.schema";

export const classController = {
  async list(request: FastifyRequest<{ Querystring: any }>, reply: FastifyReply) {
    return success(reply, await classService.list(request.query));
  },
  async getById(request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) {
    return success(reply, await classService.getById(request.params.id));
  },
  async create(request: FastifyRequest<{ Body: CreateClassBodyType }>, reply: FastifyReply) {
    return success(reply, await classService.create(request.body), 201);
  },
  async update(request: FastifyRequest<{ Params: { id: string }; Body: UpdateClassBodyType }>, reply: FastifyReply) {
    return success(reply, await classService.update(request.params.id, request.body));
  },
  async remove(request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) {
    return success(reply, await classService.remove(request.params.id));
  },
};