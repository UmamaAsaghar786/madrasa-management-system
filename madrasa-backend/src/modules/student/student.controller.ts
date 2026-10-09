import { FastifyRequest, FastifyReply } from "fastify";
import { studentService } from "./student.service";
import { success } from "../../core/http/response";
import { StudentBodyType, StudentQueryType } from "./student.schema";

export const studentController = {
  async list(request: FastifyRequest<{ Querystring: StudentQueryType }>, reply: FastifyReply) {
    const q = request.query;
    const result = await studentService.list({
      page: Number(q.page) || 1, limit: Number(q.limit) || 20,
      status: q.status, 
      classId: q.classId, 
      search: q.search,
      sortDir: q.sortDir || "desc",
    });
    return success(reply, result);
  },
  async getById(request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) {
    return success(reply, await studentService.findById(request.params.id));
  },
  async create(request: FastifyRequest<{ Body: StudentBodyType }>, reply: FastifyReply) {
    return success(reply, await studentService.create(request.body), 201);
  },
  async update(request: FastifyRequest<{ Params: { id: string }; Body: Partial<StudentBodyType> }>, reply: FastifyReply) {
    return success(reply, await studentService.update(request.params.id, request.body));
  },
  async remove(request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) {
    return success(reply, await studentService.remove(request.params.id));
  },
};