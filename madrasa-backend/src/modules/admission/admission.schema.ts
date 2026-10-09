import { Type, Static } from "@sinclair/typebox";

export const DocumentUploadMeta = Type.Object({
  documentType: Type.Union([
    Type.Literal("birth_certificate"),
    Type.Literal("student_photo"),
    Type.Literal("guardian_cnic"),
  ]),
  fileUrl: Type.String(), // URL/path returned by your file-upload step, sent here as metadata only
  fileName: Type.Optional(Type.String()),
});
export type DocumentUploadMetaType = Static<typeof DocumentUploadMeta>;

export const CreateAdmissionBody = Type.Object({
  studentName: Type.String(),
  fatherName: Type.String(),
  motherName: Type.String(),
  dateOfBirth: Type.String({ format: "date" }),
  gender: Type.Union([Type.Literal("male"), Type.Literal("female")]),
  nationality: Type.String(),
  darja: Type.Union([Type.Literal("hifz"), Type.Literal("nazra")]),

  guardianName: Type.String(),
  guardianRelation: Type.Optional(Type.String()),
  guardianCnic: Type.Optional(Type.String()),
  primaryContactPhone: Type.String(),
  emergencyContact: Type.Optional(Type.String()),

  previousSchool: Type.Optional(Type.String()),
  lastClass: Type.Optional(Type.String()),

  currentAddress: Type.Optional(Type.String()),
  permanentAddress: Type.Optional(Type.String()),
  city: Type.Optional(Type.String()),
  country: Type.Optional(Type.String()),

  documents: Type.Optional(Type.Array(DocumentUploadMeta)),
});
export type CreateAdmissionBodyType = Static<typeof CreateAdmissionBody>;

export const DecideAdmissionBody = Type.Object({
  decision: Type.Union([Type.Literal("approved"), Type.Literal("rejected")]),
  decisionNote: Type.String(),
});
export type DecideAdmissionBodyType = Static<typeof DecideAdmissionBody>;

export const AdmissionParams = Type.Object({ id: Type.String({ format: "uuid" }) });

export const AdmissionQuery = Type.Object({
  status: Type.Optional(Type.Union([Type.Literal("pending"), Type.Literal("approved"), Type.Literal("rejected")])),
  page: Type.Optional(Type.Integer({ minimum: 1, default: 1 })),
  limit: Type.Optional(Type.Integer({ minimum: 1, maximum: 100, default: 20 })),
});
