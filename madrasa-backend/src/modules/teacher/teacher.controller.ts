// The controller extracts parameters from the HTTP request, and the service accepts those cleaned parameters to execute the business logic.

import { FastifyRequest, FastifyReply } from "fastify";
import { teacherService } from "./teacher.service";
import { success } from "../../core/http/response";
import { CreateTeacherBodyType, UpdateTeacherBodyType, UpdateTeacherStatusBodyType, TeacherQueryType } from "./teacher.schema";

export const teacherController = {
    // FastifyRequest is a Fastify type that represents the incoming HTTP request.
    //     Fastify creates a request object containing things such as:
    // request
    // ├── params
    // ├── query
    // ├── body
    // ├── headers
    // └── ...
    // So you can access:
    // request.params
    // request.query
    // request.body
    // request.headers
    // FastifyReply represents the outgoing HTTP response.
    async list(request: FastifyRequest<{ Querystring: TeacherQueryType }>, reply: FastifyReply) {  //This defines the incoming request type.
        // request.query is now fully typed as TeacherQueryType!
        const result = await teacherService.list(request.query);
        return success(reply, result);       //reply is a Fastify response object.You pass it to:success(reply, result) so the response helper can send the HTTP response.
    },

    async getById(request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) {  //This function will perform operations that take time, so automatically return a Promise and allow me to use the await keyword inside it
        return success(reply, await teacherService.getById(request.params.id));
    },

    async create(request: FastifyRequest<{ Body: CreateTeacherBodyType }>, reply: FastifyReply) {
        return success(reply, await teacherService.create(request.body), 201);                 // await: "Pause the execution of this specific function right here and wait until the database finishes fetching the data before moving on to the next line."
    },

    async update(request: FastifyRequest<{ Params: { id: string }; Body: UpdateTeacherBodyType }>, reply: FastifyReply) {   // In TypeScript, the angle brackets < > are called Generics. When you write < { Params: { id: string }; Body: UpdateTeacherBodyType } >, you are telling TypeScript:"Hey TypeScript, customize the FastifyRequest template for this specific function. Tell it that request.params will contain an id string, and request.body will match our UpdateTeacherBodyType structure."
        return success(reply, await teacherService.update(request.params.id, request.body));
    },

    async updateStatus(request: FastifyRequest<{ Params: { id: string }; Body: UpdateTeacherStatusBodyType }>, reply: FastifyReply) {
        return success(reply, await teacherService.updateStatus(request.params.id, request.body.status));
    },

    async remove(request: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) {
        return success(reply, await teacherService.remove(request.params.id));
    },
};