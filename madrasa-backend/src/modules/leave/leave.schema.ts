import { Type, Static } from "@sinclair/typebox";

export const CreateStudentLeaveBody = Type.Object({
  studentId: Type.String({ format: "uuid" }),
  requestedStartDate: Type.String({ format: "date" }),
  requestedEndDate: Type.String({ format: "date" }),
  reason: Type.String(),
});
export type CreateStudentLeaveBodyType = Static<typeof CreateStudentLeaveBody>;

export const DecideLeaveBody = Type.Object({
  decision: Type.Union([Type.Literal("approved"), Type.Literal("rejected")]),
  remarks: Type.Optional(Type.String()),
});
export type DecideLeaveBodyType = Static<typeof DecideLeaveBody>;

export const LeaveParams = Type.Object({ id: Type.String({ format: "uuid" }) });

export const LeaveQuery = Type.Object({
  type: Type.Optional(Type.Union([Type.Literal("student"), Type.Literal("teacher")], { default: "student" })),
  status: Type.Optional(Type.String()),
  page: Type.Optional(Type.Integer({ minimum: 1, default: 1 })),
  limit: Type.Optional(Type.Integer({ minimum: 1, maximum: 100, default: 20 })),
});

