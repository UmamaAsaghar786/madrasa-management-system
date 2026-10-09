import {Type, Static} from "@sinclair/typebox";
import { uuid } from "drizzle-orm/gel-core";
import { format } from "path";

// student.schema.ts — the schema AND its derived type live together, one file, no duplication

export const CreateStudentBody = Type.Object({      //Defines an expected object structure for the incoming request data.This is the shape for POST /students's body.
    rollNumber: Type.String(),
    studentCode: Type.String(),
    admissionYear: Type.Integer(),
    fullName: Type.String(),
    fatherName: Type.String(),
    motherName: Type.String(),
    dob: Type.String({format: 'date'}),
    gender: Type.Union([Type.Literal('male'), Type.Literal('Female')]),       //Type.Union is a function used to define a value that can be one of several different types defined in this array validate using TypeScript's Union Type (using the | operator).
    nationality: Type.String(),
    darja: Type.Union([ Type.Literal('hifz'), Type.Literal('nazra')]),
    dateOfAdmission: Type.String({format: 'date'}),
    status: Type.Union([Type.Literal('active'), Type.Literal('inactive'), Type.Literal('suspend')]),
    classId: Type.Optional(Type.String({format : "uuid"})),                   //Type.Optional(...) means this key can be entirely absent from the request — if present, it must be a string formatted as a UUID.
    permanentQariId: Type.Optional(Type.String({format: 'uuid'})),
    contactNumber: Type.Optional(Type.String()),
    emergencyContact: Type.Optional(Type.String()),
    currentAddress: Type.String(),
    permanentAddress: Type.String(),
    city: Type.String(),
    country: Type.String()
})

// compile time only, disappears after compilation, and is used strictly for development. The TypeScript compiler removes all type declarations during build.
export type StudentBodyType = Static<typeof CreateStudentBody>;                    //Static is a utility type used to extract a TypeScript type from a runtime TypeBox schema. It bridges the gap between runtime validation and compile-time type safety. Use export const when exporting data, objects, functions, or classes.Use export type when exporting blueprints, shapes, or validation definitions for your development environment.const creates a value: It exists when your code runs in the browser or Node.js.type creates a compile-time design: It only exists during development for type-checking and disappears completely after compilation.

export const UpdateStudentBody = Type.Partial(CreateStudentBody);                  //Type.Partial() takes an existing object schema and makes all of its properties optional
export type UpdateStudentBodyType = Static<typeof UpdateStudentBody>;

export const UpdateStudentBodyStatus = Type.Object({
    status: Type.Union([Type.Literal('active'), Type.Literal('inactive'), Type.Literal('suspend')])
})

export type UpdateStudentBodyStatusType = Static <typeof UpdateStudentBodyStatus>


export const StudentParams = Type.Object({
    id: Type.String( {format: 'uuid'}),
})

export const StudentQuery = Type.Object({
    // Pagination (page, limit): Controls how many records are returned at once and which page the user is viewing.
    page: Type.Optional( Type.Integer({ minimum: 1, default: 1})),
    limit: Type.Optional( Type.Integer({ minimum:1, maximum:100, default:20})),  //Defaults to 20 records per page, capped at a maximum of 100

    // Filtering (status, classId): Filters down the student list based on specific criteria.
    status: Type.Optional(Type.String()),                                        //Use Loose Type.String() when: The values are dynamic and come from a user-generated list or a database table that changes constantly
    classId: Type.Optional(Type.String({ format: 'uuid'})),

    // Searching (search): Allows text-based lookup (e.g., searching for a student's name or email).
    search: Type.Optional(Type.String()),

    // Sorting (sortBy, sortDir): Determines the order in which records are displayed.
    sortBy: Type.Optional(Type.String({ default: 'createdAt'})),
    sortDir: Type.Optional(Type.Union( [Type.Literal('asc'), Type.Literal('desc')], {default: 'desc'}))
})
export type StudentQueryType = Static<typeof StudentQuery>;

export const StudentResponse = Type.Object({
    id: Type.String(),
    rollNumber: Type.String(),
    fullName: Type.String(),
    status: Type.String(),
    darja: Type.String(),
    classId: Type.Union([Type.String(), Type.Null()])
})
