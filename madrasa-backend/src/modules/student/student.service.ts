import { studentRepository } from './student.repository';
import { StudentBodyType } from './student.schema';
import { ConflictError, NotFoundError } from '../../core/errors/AppError';
import { PaginatedResult } from '../../core/http/pagination';

interface ListParams {
    page:number, limit:number, status?: string, classId?:string, search?: string, sortDir: "asc" | "desc";
}
export const studentService = {
    async list(params: ListParams): Promise<PaginatedResult<any>> {
        const offset = (params.page - 1) * params.limit;
        const [data, totalStudent] = await Promise.all([
            studentRepository.list(params, params.limit, offset, params.sortDir),
            studentRepository.count(params),
        ]);
        const total = totalStudent[0].count;    // Why [0]? When PostgreSQL runs a COUNT(*) query, it always returns an array containing one row with an object inside it, like this: [{ count: 150 }].Writing totalResult[0].count grabs the first row ([0]) and extracts the numeric .count property (e.g., 150).
        return {
            data, 
            pagination: { page: params.limit, limit: params.limit, total, totalPages: Math.ceil(total / params.limit)}
        }
    },

    async findById(id: string){
        const student = await studentRepository.findById(id);
        if(!student) throw new NotFoundError("Student not Found");

        const guardianships = await studentRepository.findGuardianships(id);
        return { ...student, guardianships};
    },

    async create(data: StudentBodyType){
        const existing = await studentRepository.findByCode(data.studentCode);
        if(existing) throw new ConflictError("Code/Data already exist") // // business rule lives HERE, not in repository
        const [row] = await studentRepository.create(data);
        return row;
    },

    async update(id: string, data: Partial<StudentBodyType>){
        const [row] = await studentRepository.updateById(id, data);
        if(!row) throw new NotFoundError("Student Record not Found");
        return row;
    },

    async remove(id: string){
        const deleted = await studentRepository.remove(id);
        if(!deleted) throw new NotFoundError("Student Record not Found");
        return {deleted: true};
    }
}