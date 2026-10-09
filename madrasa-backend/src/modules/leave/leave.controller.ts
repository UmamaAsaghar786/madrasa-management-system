import { FastifyRequest, FastifyReply } from "fastify";
import { leaveService } from "./leave.service";
import { success } from "../../core/http/response";
import { CreateStudentLeaveBodyType, DecideLeaveBodyType } from "./leave.schema";
import { getAuthUser } from "../../core/security/jwt";

export const leaveController = {
  async list(request: FastifyRequest<{ Querystring: any }>, reply: FastifyReply) {
    const q = request.query;
    const result = await leaveService.list({
      type: q.type || "student",
      status: q.status,
      page: Number(q.page) || 1,
      limit: Number(q.limit) || 20,
    });
    return success(reply, result);
  },

  async create(request: FastifyRequest<{ Body: CreateStudentLeaveBodyType }>, reply: FastifyReply) {
    const user = getAuthUser(request);
    return success(reply, await leaveService.createStudentLeave(request.body, user.userId), 201);
  },

  async decide(request: FastifyRequest<{ Params: { id: string }; Body: DecideLeaveBodyType }>, reply: FastifyReply) {
    const user = getAuthUser(request);
    return success(reply, await leaveService.decide(request.params.id, request.body.decision, request.body.remarks, user));
  },
};