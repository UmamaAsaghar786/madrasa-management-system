import { db } from '../../db/client';
import { students, guardianships, guardians } from '../../db/schema';
import { eq, and, ilike, or, sql, SQL } from 'drizzle-orm';

export interface studentListFilters{
    classId?: string,
    status?: string,
    search?: string
}

export const studentRepository = {
    async list(filters: studentListFilters, limit:number, offset:number, sortDir: "asc" | "desc"){
        
    },

    async count(filters: studentListFilters){

    },

    async findById(id: string){

    },

    async findByCode(studentCode: string){

    },

    async findGuardianships(studentId: string){

    },

    async create(data: any){

    },

    async updateById(id:string, data:any){

    },

    async remove(id: string){

    }
}