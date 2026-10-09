import { Type, Static } from "@sinclair/typebox";

export const RequestOtpBody = Type.Object({ email: Type.String({ format: "email" }) });
export type RequestOtpBodyType = Static<typeof RequestOtpBody>;

export const VerifyOtpBody = Type.Object({
  email: Type.String({ format: "email" }),
  code: Type.String({ minLength: 6, maxLength: 6 }),
});
export type VerifyOtpBodyType = Static<typeof VerifyOtpBody>;