import { Type, Static } from '@sinclair/typebox'; 
import { Static as ParserStatic } from '@sinclair/typebox/parser';

export const CreateTeacherBody = Type.Object({
  fullName: Type.String(),
  email: Type.String({ format: "email" }),
  contactNumber: Type.String(),
  cnic: Type.String(),
  islamicEducation: Type.Optional(Type.String()),
  dateOfBirth: Type.String({ format: "date" }),
  gender: Type.Union([Type.Literal("male"), Type.Literal("female")]),
  nationality: Type.String(),
  dateOfJoining: Type.Optional(Type.String({ format: "date" })),
  classId: Type.Optional(Type.String({ format: "uuid" })),
  currentAddress: Type.Optional(Type.String()),
  permanentAddress: Type.Optional(Type.String()),
  monthlySalary: Type.Optional(Type.String()),
});
export type CreateTeacherBodyType = Static<typeof CreateTeacherBody>;

export const UpdateTeacherBody = Type.Partial(CreateTeacherBody);
export type UpdateTeacherBodyType = Static<typeof UpdateTeacherBody>;

export const UpdateTeacherStatusBody = Type.Object({
  status: Type.Union([Type.Literal("active"), Type.Literal("inactive"), Type.Literal("suspend")]),
});
export type UpdateTeacherStatusBodyType = Static<typeof UpdateTeacherStatusBody>;

export const TeacherParams = Type.Object({ id: Type.String({ format: "uuid" }) });

export const TeacherQuery = Type.Object({
  page: Type.Optional(Type.Integer({ minimum: 1, default: 1 })),
  limit: Type.Optional(Type.Integer({ minimum: 1, maximum: 100, default: 20 })),
  status: Type.Optional(Type.String()),
  search: Type.Optional(Type.String()),
});
export type TeacherQueryType = Static<typeof TeacherQuery>;

export const TeacherResponse = Type.Object({
    fullName: Type.String(),
    contactNumber: Type.String(),
    cnic: Type.String(),
    islamicEducation: Type.Optional(Type.String()),
    status: Type.String(),
})