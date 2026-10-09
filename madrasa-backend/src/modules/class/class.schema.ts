import { Type, Static } from "@sinclair/typebox";

export const CreateClassBody = Type.Object({
  name: Type.String(),
  teacherId: Type.Optional(Type.String({ format: "uuid" })), // maps to permanentQariId assignment
  createdAt: Type.String({format: 'date'}),
  status: Type.Union([Type.Literal('active'), Type.Literal('inactive')])
});
export type CreateClassBodyType = Static<typeof CreateClassBody>;

export const UpdateClassBody = Type.Object({
  name: Type.Optional(Type.String()),
  teacherId: Type.Optional(Type.String({ format: "uuid" })),
  status: Type.Optional(Type.Union([Type.Literal("active"), Type.Literal("inactive")])),
});
export type UpdateClassBodyType = Static<typeof UpdateClassBody>;

export const ClassParams = Type.Object({ id: Type.String({ format: "uuid" }) });

export const ClassQuery = Type.Object({
  status: Type.Optional(Type.String()),
  search: Type.Optional(Type.String()),
});

export const ClassResponse = Type.Object({
    name: Type.String(),
    createdAt: Type.String({format: 'date'}),
    status: Type.String()
})